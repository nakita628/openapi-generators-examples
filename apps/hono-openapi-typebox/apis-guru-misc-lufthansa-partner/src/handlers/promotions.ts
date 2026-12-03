import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const promotionsHandler = new Hono().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  describeRoute({
    description: 'Retrieve a best price offer given an origin and destination.',
    operationId: 'Price Offers',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Price Offers',
    tags: ['Promotions'],
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ origin: Type.String(), destination: Type.String() })),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        departureDate: Type.String(),
        returnDate: Type.String(),
        service: Type.Optional(Type.String({ default: 'amadeusBestPrice' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
