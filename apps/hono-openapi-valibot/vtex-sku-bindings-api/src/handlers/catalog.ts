import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        Id: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('SKU Binding ID.'),
                        ),
                        IsActive: v.pipe(
                          v.boolean(),
                          v.description('Defines if the SKU binding is active.'),
                        ),
                        LastUpdateDate: v.pipe(
                          v.string(),
                          v.description(
                            'Date when the SKU binding was updated for the last time, in UTC format.',
                          ),
                        ),
                        SalesPolicy: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('Sales policy ID.'),
                        ),
                        SellerId: v.pipe(
                          v.string(),
                          v.description(
                            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                          ),
                        ),
                        SellerSkuId: v.pipe(v.string(), v.description('SKU seller ID.')),
                        StockKeepingUnitId: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('SKU ID in the VTEX marketplace.'),
                        ),
                      }),
                    ),
                    v.description('Object with information about an SKU Binding.'),
                    v.metadata({
                      examples: [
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
                  ),
                ),
                v.description('Array containing objects with information about each SKU Binding.'),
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
  validator('param', v.object({ skuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  validator(
    'header',
    v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
