import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getCatalogPvtSkusellersSkuIdHandler = defineHandler({
  param: z.object({ skuId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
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
          SalesPolicy: z.int32().meta({ description: 'Sales policy ID.' }).exactOptional(),
          SellerId: z
            .string()
            .meta({
              description:
                'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
            })
            .exactOptional(),
          SellerSkuId: z.string().meta({ description: 'SKU seller ID.' }).exactOptional(),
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
    .meta({ description: 'Array containing objects with information about each SKU Binding.' }),
})

export const postSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
    skuSellerId: z.string().meta({ examples: ['71'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSkuBindingPvtSkusellerAdminHandler = defineHandler({
  query: z.object({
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
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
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
          description: 'Date when the SKU binding was updated for the last time, in UTC format.',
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
})

export const postSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler = defineHandler(
  {
    param: z.object({
      sellerId: z.string().meta({ examples: ['101'] }),
      sellerSkuId: z.string().meta({ examples: ['1'] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  },
)

export const postSkuBindingPvtSkusellerChangenotificationSkuIdHandler = defineHandler({
  param: z.object({ skuId: z.string().meta({ examples: ['10'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
    skuSellerId: z.string().meta({ examples: ['71'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postSkuBindingPvtSkusellerInsertionHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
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
})

export const getSkuBindingPvtSkusellerListBysellerIdSellerIdHandler = defineHandler({
  param: z.object({ sellerId: z.string().meta({ examples: ['vtxkfj7352'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(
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
})

export const getSkuBindingPvtSkusellerPagedSelleridSellerIdHandler = defineHandler({
  param: z.object({ sellerId: z.string().meta({ examples: ['vtxkfj7352'] }) }),
  query: z.object({
    page: z.string().meta({ examples: ['1'] }),
    size: z.string().meta({ examples: ['2'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(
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
})

export const postSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
    sellerSkuId: z.string().meta({ examples: ['71'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().meta({ examples: ['101'] }),
    sellerSkuId: z.string().meta({ examples: ['1'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      IsActive: z.boolean().meta({ description: 'Defines if the SKU binding is active.' }),
      IsPersisted: z.boolean().meta({ description: 'Defines if the seller is persisted.' }),
      IsRemoved: z.boolean().meta({ description: 'Defines if the seller is removed.' }),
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
      StockKeepingUnitId: z.int32().meta({ description: 'SKU ID in the VTEX marketplace.' }),
      UpdateDate: z
        .string()
        .meta({
          description: 'Date when the SKU binding was updated for the last time, in UTC format.',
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
})

export const putSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: z.object({
    sellerId: z.string().meta({ examples: ['101'] }),
    sellerSkuId: z.string().meta({ examples: ['1'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    StockKeepingUnitId: z
      .int32()
      .meta({ description: 'SKU ID in the marketplace.', examples: [1] }),
  }),
})
