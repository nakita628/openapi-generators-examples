import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const skuBindingHandler = new Hono()
  .post(
    '/sku-binding/pvt/skuseller/activate/:sellerId/:skuSellerId',
    describeRoute({
      deprecated: false,
      description:
        'Changes the status of an SKU Binding to active, setting `isActive` to `true`.\r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/activate/{sellerId}/{skuSellerId}`.',
      operationId: 'ActivateSKUBinding',
      responses: { '200': { description: 'OK' } },
      summary: 'Activate SKU Binding',
      tags: ['SKU Bindings'],
    }),
    validator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
        skuSellerId: z.string().meta({ examples: ['71'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/admin',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves SKU Bindings administrative information using optional query params `sellerId`, `skuId`, `sellerSkuId` and `IsActive` to filter results and `size` to restrict the amount of results. \r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/admin`.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "IsPersisted": true,\r\n        "IsRemoved": false,\r\n        "SkuSellerId": 1,\r\n        "UpdateDate": "2019-12-04T01:56:00.673Z",\r\n        "RequestedUpdateDate": null,\r\n        "SellerStockKeepingUnitId": "12",\r\n        "SellerId": "cosmetics1",\r\n        "StockKeepingUnitId": 25,\r\n        "IsActive": true\r\n    }\r\n]\r\n```',
      operationId: 'Getpagedadmin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    IsActive: z
                      .boolean()
                      .meta({ description: 'Defines if the SKU binding is active.' })
                      .exactOptional(),
                    IsPersisted: z
                      .boolean()
                      .meta({ description: 'Defines if the seller is persisted.' })
                      .exactOptional(),
                    IsRemoved: z
                      .boolean()
                      .meta({ description: 'Defines if the seller is removed.' })
                      .exactOptional(),
                    RequestedUpdateDate: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Date when an SKU binding update was requested for the last time, in UTC format.',
                      })
                      .exactOptional(),
                    SellerId: z
                      .string()
                      .meta({
                        description:
                          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                      })
                      .exactOptional(),
                    SellerStockKeepingUnitId: z
                      .string()
                      .meta({ description: "SKU ID in the seller's store." })
                      .exactOptional(),
                    SkuSellerId: z.int32().meta({ description: 'SKU Binding ID.' }).exactOptional(),
                    StockKeepingUnitId: z
                      .int32()
                      .meta({ description: 'SKU ID in the VTEX marketplace.' })
                      .exactOptional(),
                    UpdateDate: z
                      .string()
                      .meta({
                        description:
                          'Date when the SKU binding was updated for the last time, in UTC format.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      [
                        {
                          IsActive: true,
                          IsPersisted: true,
                          IsRemoved: false,
                          RequestedUpdateDate: null,
                          SellerId: 'vtxkfj7352',
                          SellerStockKeepingUnitId: '71',
                          SkuSellerId: 102,
                          StockKeepingUnitId: 1,
                          UpdateDate: '2021-04-12T20:06:59.413Z',
                        },
                      ],
                    ],
                  }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU Bindings information',
      tags: ['SKU Bindings'],
    }),
    validator(
      'query',
      z.object({
        sellerId: z
          .string()
          .meta({ examples: ['vtxkfj7352'] })
          .exactOptional(),
        skuId: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        sellerSkuId: z
          .string()
          .meta({ examples: ['71'] })
          .exactOptional(),
        isActive: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        size: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/changenotification/:sellerId/:sellerSkuId',
    describeRoute({
      deprecated: false,
      description:
        "The seller is responsible for suggesting new SKUs to be sold in the VTEX marketplace and also for informing the marketplace about changes in their SKUs that already exist in the marketplace. Both actions start with a catalog notification, which is made by this request.\n\nWith this notification, the seller is telling the marketplace that something has changed about a specific SKU, like price or inventory, or that this is a new SKU that the seller would like to offer to the marketplace.\n\nThere are two information expected by the marketplace in this request: the `sellerId`, which identifies the seller, and the `sellerSkuId`, which identifies the binding of the seller with the SKU.\n\nBoth information are passed through the request URL. The body of the request should be empty.\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/changenotification/{sellerId}/{sellerSkuId}`.\r\n\r\n## Example\r\n\r\nLet's say your seller has the ID `123` in the marketplace and you want to inform the marketplace that has been a change in the SKU with ID `700`.\r\n\r\nIn this case, you would have to replace the `sellerId` parameter with the value `123` and the `skuId` parameter with the value `700`. The URL of the request would be the following.\r\n\r\n```\r\nhttps://{{accountName}}.vtexcommercestable.com.br/api/sku-binding/pvt/skuseller/changenotification/123/700\r\n```\r\n\r\n## Response codes\r\n\r\nThe following response codes are possible for this request.\r\n* 200: the SKU whose ID was informed in the URL already exists in the marketplace and was found. The marketplace can now proceed with a fulfillment simulation in order to get updated information about this SKU's inventory and price.\r\n* 403: Failure in the authentication.\r\n* 404: the SKU was not found in the marketplace. The body of the response, in this case, should follow this format: \"Seller StockKeepingUnit `{{skuId}}` not found for this seller id `{{sellerId}}`. This means that the seller can now proceed with sending an offer to the marketplace in order to suggest that this SKU is sold there.\r\n* 429: Failure due to too many requests.",
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Change Notification with Seller ID and Seller SKU ID',
      tags: ['SKU Bindings'],
    }),
    validator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/changenotification/:skuId',
    describeRoute({
      deprecated: false,
      description:
        'The seller is responsible for suggesting new SKUs to be sold in the VTEX marketplace and also for informing the marketplace about changes in their SKUs that already exist in the marketplace. Both actions start with a catalog notification, which is made by this request.\n\nWith this notification, the seller is telling the marketplace that something has changed about a specific SKU, like price or inventory, or that this is a new SKU that the seller would like to offer to the marketplace.\n\nThe body of the request should be empty.\r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/changenotification/{skuId}`.',
      operationId: 'ChangeNotification',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Change Notification with SKU ID',
      tags: ['SKU Bindings'],
    }),
    validator('param', z.object({ skuId: z.string().meta({ examples: ['10'] }) })),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/inactivate/:sellerId/:skuSellerId',
    describeRoute({
      deprecated: false,
      description:
        'Changes the status of an SKU Binding to inactive, setting `isActive` to `false`.\r\n\r\n  > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/inactivate/{sellerId}/{skuSellerId}`.',
      operationId: 'DeactivateSKUBinding',
      responses: { '200': { description: 'OK' } },
      summary: 'Deactivate SKU Binding',
      tags: ['SKU Bindings'],
    }),
    validator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
        skuSellerId: z.string().meta({ examples: ['71'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/insertion',
    describeRoute({
      deprecated: false,
      description:
        "Creates an SKU Binding, associating a seller's SKU with a marketplace's SKU.\r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/insertion`.",
      operationId: 'InsertSKUBinding',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'Bad Request' },
        '409': { description: 'Conflict' },
      },
      summary: 'Insert SKU Binding',
      tags: ['SKU Bindings'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        IsActive: z.boolean().meta({ description: 'Defines if the SKU binding is active.' }),
        SellerId: z
          .string()
          .meta({
            description:
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          }),
        SellerStockKeepingUnitId: z.string().meta({ description: 'SKU seller ID.' }),
        StockKeepingUnitId: z.int32().meta({ description: 'SKU ID in the marketplace.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/list/bysellerId/:sellerId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a list of SKU Bindings given a specific Seller ID. \r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/list/bysellerId/{sellerId}`.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "SellerStockKeepingUnitId": "24",\r\n        "FreightCommissionPercentage": null,\r\n        "ProductCommissionPercentage": null,\r\n        "SellerId": "vtxkfj7352",\r\n        "StockKeepingUnitId": 121,\r\n        "IsActive": true\r\n    }\r\n]\r\n```',
      operationId: 'GetallbySellerId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z
                    .object({
                      FreightCommissionPercentage: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'The percentage that must be filled in as agreed between the marketplace and the seller.',
                        })
                        .exactOptional(),
                      IsActive: z
                        .boolean()
                        .meta({ description: 'Defines if the SKU binding is active.' })
                        .exactOptional(),
                      ProductCommissionPercentage: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                        })
                        .exactOptional(),
                      SellerId: z
                        .string()
                        .meta({
                          description:
                            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                        })
                        .exactOptional(),
                      SellerStockKeepingUnitId: z
                        .string()
                        .meta({ description: "SKU ID in the seller's store." })
                        .exactOptional(),
                      StockKeepingUnitId: z
                        .int32()
                        .meta({ description: 'SKU ID in the marketplace.' })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          FreightCommissionPercentage: null,
                          IsActive: true,
                          ProductCommissionPercentage: null,
                          SellerId: 'vtxkfj7352',
                          SellerStockKeepingUnitId: '24',
                          StockKeepingUnitId: 121,
                        },
                      ],
                    }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all SKU Bindings by Seller ID',
      tags: ['SKU Bindings'],
    }),
    validator('param', z.object({ sellerId: z.string().meta({ examples: ['vtxkfj7352'] }) })),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/paged/sellerid/:sellerId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a paged list of SKU Bindings given a specific Seller ID. \r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/paged/sellerid/{sellerId}`.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "SellerId": "vtxkfj7352",\r\n        "StockKeepingUnitId": 121,\r\n        "SellerStockKeepingUnitId": "24",\r\n        "IsActive": true,\r\n        "FreightCommissionPercentage": null,\r\n        "ProductCommissionPercentage": null\r\n    },\r\n    {\r\n        "SellerId": "vtxkfj7352",\r\n        "StockKeepingUnitId": 14,\r\n        "SellerStockKeepingUnitId": "60",\r\n        "IsActive": true,\r\n        "FreightCommissionPercentage": null,\r\n        "ProductCommissionPercentage": null\r\n    }\r\n]\r\n```',
      operationId: 'GetpagedbySellerId',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  FreightCommissionPercentage: null,
                  IsActive: true,
                  ProductCommissionPercentage: null,
                  SellerId: 'vtxkfj7352',
                  SellerStockKeepingUnitId: '24',
                  StockKeepingUnitId: 121,
                },
                {
                  FreightCommissionPercentage: null,
                  IsActive: true,
                  ProductCommissionPercentage: null,
                  SellerId: 'vtxkfj7352',
                  SellerStockKeepingUnitId: '60',
                  StockKeepingUnitId: 14,
                },
              ],
              schema: resolver(
                z.array(
                  z
                    .object({
                      FreightCommissionPercentage: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'The percentage that must be filled in as agreed between the marketplace and the seller.',
                        })
                        .exactOptional(),
                      IsActive: z
                        .boolean()
                        .meta({ description: 'Defines if the SKU binding is active.' })
                        .exactOptional(),
                      ProductCommissionPercentage: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                        })
                        .exactOptional(),
                      SellerId: z
                        .string()
                        .meta({
                          description:
                            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                        })
                        .exactOptional(),
                      SellerStockKeepingUnitId: z
                        .string()
                        .meta({ description: "SKU ID in the seller's store." })
                        .exactOptional(),
                      StockKeepingUnitId: z
                        .int32()
                        .meta({ description: 'SKU ID in the marketplace.' })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          FreightCommissionPercentage: null,
                          IsActive: true,
                          ProductCommissionPercentage: null,
                          SellerId: 'vtxkfj7352',
                          SellerStockKeepingUnitId: '24',
                          StockKeepingUnitId: 121,
                        },
                      ],
                    }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get paged SKU Bindings by Seller ID',
      tags: ['SKU Bindings'],
    }),
    validator('param', z.object({ sellerId: z.string().meta({ examples: ['vtxkfj7352'] }) })),
    validator(
      'query',
      z.object({
        page: z.string().meta({ examples: ['1'] }),
        size: z.string().meta({ examples: ['2'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/remove/:sellerId/:sellerSkuId',
    describeRoute({
      deprecated: false,
      description:
        "Remove a seller's SKU binding, given the Seller ID and the SKU ID in the seller's store.\r\n\r\n  > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/remove/{sellerId}/{sellerSkuId}`.",
      operationId: 'DeleteSKUsellerassociation',
      responses: { '200': { description: 'OK' } },
      summary: "Remove a seller's SKU Binding",
      tags: ['SKU Bindings'],
    }),
    validator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
        sellerSkuId: z.string().meta({ examples: ['71'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/:sellerId/:sellerSkuId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves the details of a seller\'s SKU given a seller ID and the SKU ID in the seller\'s store. \r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/{sellerId}/{sellerSkuId}`.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "IsPersisted": true,\r\n    "IsRemoved": false,\r\n    "SkuSellerId": 102,\r\n    "UpdateDate": "2021-04-12T20:06:59.413Z",\r\n    "RequestedUpdateDate": null,\r\n    "SellerStockKeepingUnitId": "71",\r\n    "SellerId": "vtxkfj7352",\r\n    "StockKeepingUnitId": 1,\r\n    "IsActive": true\r\n}\r\n```',
      operationId: 'GetSKUseller',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    IsActive: z
                      .boolean()
                      .meta({ description: 'Defines if the SKU binding is active.' }),
                    IsPersisted: z
                      .boolean()
                      .meta({ description: 'Defines if the seller is persisted.' }),
                    IsRemoved: z
                      .boolean()
                      .meta({ description: 'Defines if the seller is removed.' }),
                    RequestedUpdateDate: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Date when an SKU binding update was requested for the last time, in UTC format.',
                      }),
                    SellerId: z
                      .string()
                      .meta({
                        description:
                          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                      }),
                    SellerStockKeepingUnitId: z.string().meta({ description: 'SKU seller ID.' }),
                    SkuSellerId: z.int32().meta({ description: "SKU ID in the seller's store." }),
                    StockKeepingUnitId: z
                      .int32()
                      .meta({ description: 'SKU ID in the VTEX marketplace.' }),
                    UpdateDate: z
                      .string()
                      .meta({
                        description:
                          'Date when the SKU binding was updated for the last time, in UTC format.',
                      }),
                  })
                  .meta({
                    examples: [
                      {
                        IsActive: true,
                        IsPersisted: true,
                        IsRemoved: false,
                        RequestedUpdateDate: null,
                        SellerId: 'myseller',
                        SellerStockKeepingUnitId: '502',
                        SkuSellerId: 799,
                        StockKeepingUnitId: 50,
                        UpdateDate: '2018-10-11T04:52:42.1',
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get details of a seller's SKU",
      tags: ['SKU Bindings'],
    }),
    validator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sku-binding/pvt/skuseller/:sellerId/:sellerSkuId',
    describeRoute({
      deprecated: false,
      description:
        'Associates a seller\'s SKU to another marketplace SKU.\r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/{sellerId}/{sellerSkuId}`.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "StockKeepingUnitId": 1\r\n}\r\n```',
      operationId: 'Bindtoanothersku',
      responses: { '204': { description: 'No Content' } },
      summary: "Bind a seller's SKU to another SKU",
      tags: ['SKU Bindings'],
    }),
    validator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        StockKeepingUnitId: z
          .int32()
          .meta({ description: 'SKU ID in the marketplace.', examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
