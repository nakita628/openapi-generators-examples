import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const skuBindingHandler = new Hono()
  .post(
    '/sku-binding/pvt/skuseller/activate/:sellerId/:skuSellerId',
    sValidator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
        skuSellerId: z.string().meta({ examples: ['71'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ skuId: z.string().meta({ examples: ['10'] }) })),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
        skuSellerId: z.string().meta({ examples: ['71'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ sellerId: z.string().meta({ examples: ['vtxkfj7352'] }) })),
    sValidator(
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
    sValidator('param', z.object({ sellerId: z.string().meta({ examples: ['vtxkfj7352'] }) })),
    sValidator(
      'query',
      z.object({
        page: z.string().meta({ examples: ['1'] }),
        size: z.string().meta({ examples: ['2'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['vtxkfj7352'] }),
        sellerSkuId: z.string().meta({ examples: ['71'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        StockKeepingUnitId: z
          .int32()
          .meta({ description: 'SKU ID in the marketplace.', examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
