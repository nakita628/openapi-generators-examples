import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const catalogHandler = new Hono().get(
  '/catalog/pvt/skusellers/:skuId',
  describeRoute({
    deprecated: false,
    description:
      'Retrieves SKU Bindings details by SKU ID.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 48,\r\n        "SellerId": "cosmetics1",\r\n        "StockKeepingUnitId": 1,\r\n        "SellerSkuId": "42",\r\n        "IsActive": true,\r\n        "LastUpdateDate": "2020-10-21T19:13:00.657",\r\n        "SalesPolicy": 0\r\n    }\r\n]\r\n```',
    operationId: 'GetbySkuId',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        description: 'SKU Binding ID.',
                      }),
                    ),
                    IsActive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines if the SKU binding is active.',
                      }),
                    ),
                    LastUpdateDate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Date when the SKU binding was updated for the last time, in UTC format.',
                      }),
                    ),
                    SalesPolicy: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        description: 'Sales policy ID.',
                      }),
                    ),
                    SellerId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                      }),
                    ),
                    SellerSkuId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'SKU seller ID.' }),
                    ),
                    StockKeepingUnitId: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        description: 'SKU ID in the VTEX marketplace.',
                      }),
                    ),
                  }).annotate({
                    description: 'Object with information about an SKU Binding.',
                    jsonSchemaExamples: [
                      [
                        {
                          Id: 48,
                          IsActive: true,
                          LastUpdateDate: '2020-10-21T19:13:00.657',
                          SalesPolicy: 0,
                          SellerId: 'cosmetics1',
                          SellerSkuId: '42',
                          StockKeepingUnitId: 1,
                        },
                      ],
                    ],
                  }),
                ).annotate({
                  description: 'Array containing objects with information about each SKU Binding.',
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get SKU Bindings by SKU ID',
    tags: ['SKU Bindings'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ skuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
