import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const skuBindingHandler = new Hono()
  .post(
    '/sku-binding/pvt/skuseller/activate/:sellerId/:skuSellerId',
    sValidator('param', type({ sellerId: 'string', skuSellerId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/admin',
    sValidator(
      'query',
      type({
        'sellerId?': 'string',
        'skuId?': 'string',
        'sellerSkuId?': 'string',
        'isActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'size?': 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/changenotification/:sellerId/:sellerSkuId',
    sValidator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/changenotification/:skuId',
    sValidator('param', type({ skuId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/inactivate/:sellerId/:skuSellerId',
    sValidator('param', type({ sellerId: 'string', skuSellerId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/insertion',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        IsActive: type('boolean').describe('Defines if the SKU binding is active.'),
        SellerId: type('string').describe(
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        ),
        SellerStockKeepingUnitId: type('string').describe('SKU seller ID.'),
        StockKeepingUnitId: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('SKU ID in the marketplace.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/list/bysellerId/:sellerId',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/paged/sellerid/:sellerId',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('query', type({ page: 'string', size: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/remove/:sellerId/:sellerSkuId',
    sValidator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/:sellerId/:sellerSkuId',
    sValidator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sku-binding/pvt/skuseller/:sellerId/:sellerSkuId',
    sValidator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        StockKeepingUnitId: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('SKU ID in the marketplace.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
