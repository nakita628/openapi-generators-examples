import { Hono } from 'hono'
import {
  postSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdHandler,
  getSkuBindingPvtSkusellerAdminHandler,
  postSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler,
  postSkuBindingPvtSkusellerChangenotificationSkuIdHandler,
  postSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdHandler,
  postSkuBindingPvtSkusellerInsertionHandler,
  getSkuBindingPvtSkusellerListBysellerIdSellerIdHandler,
  getSkuBindingPvtSkusellerPagedSelleridSellerIdHandler,
  postSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdHandler,
  getSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler,
  putSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler,
} from '../routes'

export const skuBindingHandler = new Hono()
  .post(
    '/sku-binding/pvt/skuseller/activate/:sellerId/:skuSellerId',
    postSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sku-binding/pvt/skuseller/admin',
    getSkuBindingPvtSkusellerAdminHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sku-binding/pvt/skuseller/changenotification/:sellerId/:sellerSkuId',
    postSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sku-binding/pvt/skuseller/changenotification/:skuId',
    postSkuBindingPvtSkusellerChangenotificationSkuIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sku-binding/pvt/skuseller/inactivate/:sellerId/:skuSellerId',
    postSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sku-binding/pvt/skuseller/insertion',
    postSkuBindingPvtSkusellerInsertionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sku-binding/pvt/skuseller/list/bysellerId/:sellerId',
    getSkuBindingPvtSkusellerListBysellerIdSellerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sku-binding/pvt/skuseller/paged/sellerid/:sellerId',
    getSkuBindingPvtSkusellerPagedSelleridSellerIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sku-binding/pvt/skuseller/remove/:sellerId/:sellerSkuId',
    postSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sku-binding/pvt/skuseller/:sellerId/:sellerSkuId',
    getSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sku-binding/pvt/skuseller/:sellerId/:sellerSkuId',
    putSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
