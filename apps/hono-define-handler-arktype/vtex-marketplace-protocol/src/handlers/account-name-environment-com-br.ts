import { Hono } from 'hono'
import {
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersHandler,
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfillHandler,
} from '../routes'

export const accountNameEnvironmentComBrHandler = new Hono()
  .post(
    '/:accountName.:environment.com.br/api/fulfillment/pvt/orders',
    postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:accountName.:environment.com.br/api/fulfillment/pvt/orders/:orderId/fulfill',
    postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfillHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
