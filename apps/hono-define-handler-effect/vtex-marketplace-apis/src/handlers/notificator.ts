import { Hono } from 'hono'
import {
  postNotificatorSellerIdChangenotificationSkuIdInventoryHandler,
  postNotificatorSellerIdChangenotificationSkuIdPriceHandler,
} from '../routes'

export const notificatorHandler = new Hono()
  .post(
    '/notificator/:sellerId/changenotification/:skuId/inventory',
    postNotificatorSellerIdChangenotificationSkuIdInventoryHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/notificator/:sellerId/changenotification/:skuId/price',
    postNotificatorSellerIdChangenotificationSkuIdPriceHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
