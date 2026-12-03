import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type(
                type({
                  'Id?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('SKU Binding ID.'),
                  'IsActive?': type('boolean').describe('Defines if the SKU binding is active.'),
                  'LastUpdateDate?': type('string').describe(
                    'Date when the SKU binding was updated for the last time, in UTC format.',
                  ),
                  'SalesPolicy?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Sales policy ID.'),
                  'SellerId?': type('string').describe(
                    'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                  ),
                  'SellerSkuId?': type('string').describe('SKU seller ID.'),
                  'StockKeepingUnitId?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('SKU ID in the VTEX marketplace.'),
                }).describe('Object with information about an SKU Binding.'),
              )
                .array()
                .describe('Array containing objects with information about each SKU Binding.'),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get SKU Bindings by SKU ID',
    tags: ['SKU Bindings'],
  }),
  validator('param', type({ skuId: 'string' })),
  validator('header', type({ 'content-type': 'string', accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
