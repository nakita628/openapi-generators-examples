import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.nullable(
                v.partial(
                  v.object({
                    restaurants: v.pipe(
                      v.array(RestaurantDeliveryFeesSchema),
                      v.description(
                        'Collection of restaurants for which delivery fees were found.',
                      ),
                    ),
                  }),
                ),
              ),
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
  validator('param', v.object({ tenant: v.string() })),
  validator(
    'query',
    v.object({
      restaurantIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(200),
      ),
      deliveryTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      zone: v.optional(v.string()),
      latlong: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
          v.length(2),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
