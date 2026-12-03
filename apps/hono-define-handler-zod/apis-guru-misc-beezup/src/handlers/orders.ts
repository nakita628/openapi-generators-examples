import { Hono } from 'hono'
import {
  postOrdersV3BatchesChangeOrdersHandler,
  postOrdersV3BatchesChangeOrdersChangeOrderTypeHandler,
  postOrdersV3BatchesClearMerchantOrderInfosHandler,
  postOrdersV3BatchesSetMerchantOrderInfosHandler,
  postOrdersV3HarvestHandler,
  postOrdersV3ListFullHandler,
  postOrdersV3ListLightHandler,
  getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeHandler,
  getOrdersV3StatusHandler,
  postOrdersV3MarketplaceTechnicalCodeAccountIdHarvestHandler,
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler,
  headOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler,
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoHandler,
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestHandler,
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryHandler,
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDHandler,
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoHandler,
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeHandler,
} from '../routes'

export const ordersHandler = new Hono()
  .post(
    '/orders/v3/batches/changeOrders',
    postOrdersV3BatchesChangeOrdersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/v3/batches/changeOrders/:changeOrderType',
    postOrdersV3BatchesChangeOrdersChangeOrderTypeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/v3/batches/clearMerchantOrderInfos',
    postOrdersV3BatchesClearMerchantOrderInfosHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/v3/batches/setMerchantOrderInfos',
    postOrdersV3BatchesSetMerchantOrderInfosHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/v3/harvest',
    postOrdersV3HarvestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/v3/list/full',
    postOrdersV3ListFullHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/v3/list/light',
    postOrdersV3ListLightHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orders/v3/lov/orderManagementReadyMarketplaceBusinessCode',
    getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/orders/v3/status',
    getOrdersV3StatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/harvest',
    postOrdersV3MarketplaceTechnicalCodeAccountIdHarvestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .on(
    'HEAD',
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    headOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/clearMerchantOrderInfo',
    postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/harvest',
    postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history',
    getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history/:orderChangeExecutionUUID',
    getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/setMerchantOrderInfo',
    postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/:changeOrderType',
    postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
