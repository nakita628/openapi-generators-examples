import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RestaurantDeliveryFeesSchema } from '../components'

export const deliveryFeesHandler = new Hono().get(
  '/delivery-fees/:tenant',
  describeRoute({
    description:
      'Retrieve delivery fees for many restaurants. Returns fees and minimum order values required for delivery orders.',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              flatRate: {
                summary: 'Single fee, with and without minimum order value',
                value: {
                  restaurants: [
                    {
                      bands: [{ fee: 250, minimumAmount: 1000 }],
                      minimumOrderValue: 1000,
                      restaurantId: '1234',
                    },
                    {
                      bands: [{ fee: 100, minimumAmount: 0 }],
                      minimumOrderValue: 0,
                      restaurantId: '5678',
                    },
                  ],
                },
              },
              flatRateWithFreeTier: {
                summary: 'Single fee with minimum order value, and free delivery threshold',
                value: {
                  restaurants: [
                    {
                      bands: [
                        { fee: 250, minimumAmount: 1000 },
                        { fee: 0, minimumAmount: 2000 },
                      ],
                      minimumOrderValue: 1000,
                      restaurantId: '1234',
                    },
                  ],
                },
              },
              threeTier: {
                summary: 'No minimum order value, three pricing tiers',
                value: {
                  restaurants: [
                    {
                      bands: [
                        { fee: 250, minimumAmount: 0 },
                        { fee: 100, minimumAmount: 10 },
                        { fee: 0, minimumAmount: 2000 },
                      ],
                      minimumOrderValue: 0,
                      restaurantId: '1234',
                    },
                  ],
                },
              },
            },
            schema: resolver(
              z
                .object({
                  restaurants: z
                    .array(RestaurantDeliveryFeesSchema)
                    .meta({
                      description: 'Collection of restaurants for which delivery fees were found.',
                    })
                    .exactOptional(),
                })
                .nullable(),
            ),
          },
        },
        description: 'Success',
      },
      '400': { description: 'Bad request' },
      '404': { description: 'Not found' },
    },
    summary: 'Get restaurant delivery fees',
    tags: ['DeliveryFee', 'publicly-accessible'],
  }),
  validator('param', z.object({ tenant: z.string() })),
  validator(
    'query',
    z.object({
      restaurantIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(200),
      ),
      deliveryTime: z.iso.datetime({ offset: true }),
      zone: z.string().exactOptional(),
      latlong: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            )
            .length(2),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
