import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z
                .array(
                  z
                    .object({
                      Id: z.int32().meta({ description: 'SKU Binding ID.' }).exactOptional(),
                      IsActive: z
                        .boolean()
                        .meta({ description: 'Defines if the SKU binding is active.' })
                        .exactOptional(),
                      LastUpdateDate: z
                        .string()
                        .meta({
                          description:
                            'Date when the SKU binding was updated for the last time, in UTC format.',
                        })
                        .exactOptional(),
                      SalesPolicy: z
                        .int32()
                        .meta({ description: 'Sales policy ID.' })
                        .exactOptional(),
                      SellerId: z
                        .string()
                        .meta({
                          description:
                            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                        })
                        .exactOptional(),
                      SellerSkuId: z
                        .string()
                        .meta({ description: 'SKU seller ID.' })
                        .exactOptional(),
                      StockKeepingUnitId: z
                        .int32()
                        .meta({ description: 'SKU ID in the VTEX marketplace.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Object with information about an SKU Binding.',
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
                )
                .meta({
                  description: 'Array containing objects with information about each SKU Binding.',
                }),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get SKU Bindings by SKU ID',
    tags: ['SKU Bindings'],
  }),
  validator('param', z.object({ skuId: z.string().meta({ examples: ['1'] }) })),
  validator(
    'header',
    z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
