import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { GetPricesRequestObjectSchema, Response2Schema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(Response2Schema)),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accountName: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'x-vtex-api-appkey': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
        ),
        'x-vtex-api-apptoken': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetPricesRequestObjectSchema)),
  (c) => { throw new Error('Not implemented') },
)
