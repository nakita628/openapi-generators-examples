import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const skuBindingHandler = new Hono()
  .post(
    '/sku-binding/pvt/skuseller/activate/:sellerId/:skuSellerId',
    sValidator(
      'param',
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
        skuSellerId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/admin',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/changenotification/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/changenotification/:skuId',
    sValidator('param', v.object({ skuId: v.pipe(v.string(), v.metadata({ examples: ['10'] })) })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/inactivate/:sellerId/:skuSellerId',
    sValidator(
      'param',
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
        skuSellerId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/insertion',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/list/bysellerId/:sellerId',
    sValidator(
      'param',
      v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/paged/sellerid/:sellerId',
    sValidator(
      'param',
      v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        size: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sku-binding/pvt/skuseller/remove/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sku-binding/pvt/skuseller/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sku-binding/pvt/skuseller/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        StockKeepingUnitId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('SKU ID in the marketplace.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
