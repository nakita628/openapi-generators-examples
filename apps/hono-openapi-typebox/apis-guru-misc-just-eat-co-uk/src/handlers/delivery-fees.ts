import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RestaurantDeliveryFeesSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Union([
                  Type.Object({
                    restaurants: Type.Optional(
                      Type.Array(RestaurantDeliveryFeesSchema, {
                        description:
                          'Collection of restaurants for which delivery fees were found.',
                      }),
                    ),
                  }),
                  Type.Null(),
                ]),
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
  validator('param', toStandardSchemaV1(Type.Object({ tenant: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        restaurantIds: Type.Array(Type.String(), { maxItems: 200 }),
        deliveryTime: Type.String({ format: 'date-time' }),
        zone: Type.Optional(Type.String()),
        latlong: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { minItems: 2, maxItems: 2 },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
