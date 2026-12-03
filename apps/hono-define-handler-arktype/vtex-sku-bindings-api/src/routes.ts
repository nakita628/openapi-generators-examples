import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getCatalogPvtSkusellersSkuIdHandler = defineHandler({
  param: { '~standard': type({ skuId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'SKU Binding ID.',
        ),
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
      .describe('Array containing objects with information about each SKU Binding.')['~standard'],
  },
})

export const postSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string', skuSellerId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSkuBindingPvtSkusellerAdminHandler = defineHandler({
  query: {
    '~standard': type({
      'sellerId?': 'string',
      'skuId?': 'string',
      'sellerSkuId?': 'string',
      'isActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'size?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'IsActive?': type('boolean').describe('Defines if the SKU binding is active.'),
      'IsPersisted?': type('boolean').describe('Defines if the seller is persisted.'),
      'IsRemoved?': type('boolean').describe('Defines if the seller is removed.'),
      'RequestedUpdateDate?': type('string | null').describe(
        'Date when an SKU binding update was requested for the last time, in UTC format.',
      ),
      'SellerId?': type('string').describe(
        'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      ),
      'SellerStockKeepingUnitId?': type('string').describe("SKU ID in the seller's store."),
      'SkuSellerId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'SKU Binding ID.',
      ),
      'StockKeepingUnitId?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('SKU ID in the VTEX marketplace.'),
      'UpdateDate?': type('string').describe(
        'Date when the SKU binding was updated for the last time, in UTC format.',
      ),
    })['~standard'],
  },
})

export const postSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler = defineHandler(
  {
    param: { '~standard': type({ sellerId: 'string', sellerSkuId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  },
)

export const postSkuBindingPvtSkusellerChangenotificationSkuIdHandler = defineHandler({
  param: { '~standard': type({ skuId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string', skuSellerId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postSkuBindingPvtSkusellerInsertionHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      IsActive: type('boolean').describe('Defines if the SKU binding is active.'),
      SellerId: type('string').describe(
        'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      ),
      SellerStockKeepingUnitId: type('string').describe('SKU seller ID.'),
      StockKeepingUnitId: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('SKU ID in the marketplace.'),
    })['~standard'],
  },
})

export const getSkuBindingPvtSkusellerListBysellerIdSellerIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'FreightCommissionPercentage?': type('number | null').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller.',
        ),
        'IsActive?': type('boolean').describe('Defines if the SKU binding is active.'),
        'ProductCommissionPercentage?': type('number | null').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'SellerId?': type('string').describe(
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        ),
        'SellerStockKeepingUnitId?': type('string').describe("SKU ID in the seller's store."),
        'StockKeepingUnitId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('SKU ID in the marketplace.'),
      }),
    ).array()['~standard'],
  },
})

export const getSkuBindingPvtSkusellerPagedSelleridSellerIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string' })['~standard'] },
  query: { '~standard': type({ page: 'string', size: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'FreightCommissionPercentage?': type('number | null').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller.',
        ),
        'IsActive?': type('boolean').describe('Defines if the SKU binding is active.'),
        'ProductCommissionPercentage?': type('number | null').describe(
          'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        ),
        'SellerId?': type('string').describe(
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        ),
        'SellerStockKeepingUnitId?': type('string').describe("SKU ID in the seller's store."),
        'StockKeepingUnitId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('SKU ID in the marketplace.'),
      }),
    ).array()['~standard'],
  },
})

export const postSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string', sellerSkuId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string', sellerSkuId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      IsActive: type('boolean').describe('Defines if the SKU binding is active.'),
      IsPersisted: type('boolean').describe('Defines if the seller is persisted.'),
      IsRemoved: type('boolean').describe('Defines if the seller is removed.'),
      RequestedUpdateDate: type('string | null').describe(
        'Date when an SKU binding update was requested for the last time, in UTC format.',
      ),
      SellerId: type('string').describe(
        'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      ),
      SellerStockKeepingUnitId: type('string').describe('SKU seller ID.'),
      SkuSellerId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        "SKU ID in the seller's store.",
      ),
      StockKeepingUnitId: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('SKU ID in the VTEX marketplace.'),
      UpdateDate: type('string').describe(
        'Date when the SKU binding was updated for the last time, in UTC format.',
      ),
    })['~standard'],
  },
})

export const putSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: { '~standard': type({ sellerId: 'string', sellerSkuId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      StockKeepingUnitId: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('SKU ID in the marketplace.'),
    })['~standard'],
  },
})
