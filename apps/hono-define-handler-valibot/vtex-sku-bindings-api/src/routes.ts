import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getCatalogPvtSkusellersSkuIdHandler = defineHandler({
  param: v.object({ skuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            Id: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('SKU Binding ID.'),
            ),
            IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
            LastUpdateDate: v.pipe(
              v.string(),
              v.description(
                'Date when the SKU binding was updated for the last time, in UTC format.',
              ),
            ),
            SalesPolicy: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
})

export const postSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdHandler = defineHandler({
  param: v.object({
    sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
    skuSellerId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSkuBindingPvtSkusellerAdminHandler = defineHandler({
  query: v.partial(
    v.object({
      sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
      skuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
      isActive: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      size: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    }),
  ),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
        IsPersisted: v.pipe(v.boolean(), v.description('Defines if the seller is persisted.')),
        IsRemoved: v.pipe(v.boolean(), v.description('Defines if the seller is removed.')),
        RequestedUpdateDate: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Date when an SKU binding update was requested for the last time, in UTC format.',
          ),
        ),
        SellerId: v.pipe(
          v.string(),
          v.description(
            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          ),
        ),
        SellerStockKeepingUnitId: v.pipe(
          v.string(),
          v.description("SKU ID in the seller's store."),
        ),
        SkuSellerId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('SKU Binding ID.'),
        ),
        StockKeepingUnitId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('SKU ID in the VTEX marketplace.'),
        ),
        UpdateDate: v.pipe(
          v.string(),
          v.description('Date when the SKU binding was updated for the last time, in UTC format.'),
        ),
      }),
    ),
    v.metadata({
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
})

export const postSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler = defineHandler(
  {
    param: v.object({
      sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
      sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  },
)

export const postSkuBindingPvtSkusellerChangenotificationSkuIdHandler = defineHandler({
  param: v.object({ skuId: v.pipe(v.string(), v.metadata({ examples: ['10'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdHandler = defineHandler({
  param: v.object({
    sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
    skuSellerId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postSkuBindingPvtSkusellerInsertionHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
    SellerId: v.pipe(
      v.string(),
      v.description(
        'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      ),
    ),
    SellerStockKeepingUnitId: v.pipe(v.string(), v.description('SKU seller ID.')),
    StockKeepingUnitId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('SKU ID in the marketplace.'),
    ),
  }),
})

export const getSkuBindingPvtSkusellerListBysellerIdSellerIdHandler = defineHandler({
  param: v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(
    v.pipe(
      v.partial(
        v.object({
          FreightCommissionPercentage: v.pipe(
            v.nullable(v.number()),
            v.description(
              'The percentage that must be filled in as agreed between the marketplace and the seller.',
            ),
          ),
          IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
          ProductCommissionPercentage: v.pipe(
            v.nullable(v.number()),
            v.description(
              'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            ),
          ),
          SellerId: v.pipe(
            v.string(),
            v.description(
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
            ),
          ),
          SellerStockKeepingUnitId: v.pipe(
            v.string(),
            v.description("SKU ID in the seller's store."),
          ),
          StockKeepingUnitId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('SKU ID in the marketplace.'),
          ),
        }),
      ),
      v.metadata({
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
})

export const getSkuBindingPvtSkusellerPagedSelleridSellerIdHandler = defineHandler({
  param: v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })) }),
  query: v.object({
    page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    size: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.array(
    v.pipe(
      v.partial(
        v.object({
          FreightCommissionPercentage: v.pipe(
            v.nullable(v.number()),
            v.description(
              'The percentage that must be filled in as agreed between the marketplace and the seller.',
            ),
          ),
          IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
          ProductCommissionPercentage: v.pipe(
            v.nullable(v.number()),
            v.description(
              'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            ),
          ),
          SellerId: v.pipe(
            v.string(),
            v.description(
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
            ),
          ),
          SellerStockKeepingUnitId: v.pipe(
            v.string(),
            v.description("SKU ID in the seller's store."),
          ),
          StockKeepingUnitId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('SKU ID in the marketplace.'),
          ),
        }),
      ),
      v.metadata({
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
})

export const postSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdHandler = defineHandler({
  param: v.object({
    sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
    sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: v.object({
    sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
    sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: v.pipe(
    v.object({
      IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
      IsPersisted: v.pipe(v.boolean(), v.description('Defines if the seller is persisted.')),
      IsRemoved: v.pipe(v.boolean(), v.description('Defines if the seller is removed.')),
      RequestedUpdateDate: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Date when an SKU binding update was requested for the last time, in UTC format.',
        ),
      ),
      SellerId: v.pipe(
        v.string(),
        v.description(
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        ),
      ),
      SellerStockKeepingUnitId: v.pipe(v.string(), v.description('SKU seller ID.')),
      SkuSellerId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("SKU ID in the seller's store."),
      ),
      StockKeepingUnitId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('SKU ID in the VTEX marketplace.'),
      ),
      UpdateDate: v.pipe(
        v.string(),
        v.description('Date when the SKU binding was updated for the last time, in UTC format.'),
      ),
    }),
    v.metadata({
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
})

export const putSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: v.object({
    sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
    sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    StockKeepingUnitId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('SKU ID in the marketplace.'),
      v.metadata({ examples: [1] }),
    ),
  }),
})
