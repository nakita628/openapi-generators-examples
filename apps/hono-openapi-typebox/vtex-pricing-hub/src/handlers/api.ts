import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetPricesRequestObjectSchema, Response2Schema } from '../components'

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

export const apiHandler = new Hono().post(
  '/api/pricing-hub/prices',
  describeRoute({
    deprecated: false,
    description:
      'This route retrieves and applies prices for the items that are passed in the request. Pricing Hub will select the pricing method that will be used for each item and will fetch their respective price from the selected pricing method. \r\n\r\n>ℹ️ > This feature is in closed beta, available only for selected customers. If you have any questions, contact our [Support](https://support.vtex.com/hc/en-us/requests). ',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              items: [
                {
                  costPrice: 750,
                  index: 0,
                  listPrice: 2500,
                  price: 1875,
                  priceTable: '1',
                  priceValidUntil: '2022-03-24T14:57:19Z',
                  skuId: '14',
                },
                {
                  costPrice: 200,
                  index: 0,
                  listPrice: 200,
                  price: 200,
                  priceTable: '1',
                  priceValidUntil: '2022-03-04T20:00:18Z',
                  skuId: '14',
                },
              ],
            },
            schema: resolver(toStandardSchemaV1(Response2Schema)),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Prices',
    tags: ['Pricing Hub Prices'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        'x-vtex-api-appkey': Type.Optional(Type.String({ default: '{{X-VTEX-API-AppKey}}' })),
        'x-vtex-api-apptoken': Type.Optional(Type.String({ default: '{{X-VTEX-API-AppToken}}' })),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetPricesRequestObjectSchema)),
  (c) => { throw new Error('Not implemented') },
)
