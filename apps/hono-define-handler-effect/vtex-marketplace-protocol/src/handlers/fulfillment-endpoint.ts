import { Hono } from 'hono'
import {
  postFulfillmentEndpointPvtOrderFormsSimulationHandler,
  postFulfillmentEndpointPvtOrdersHandler,
  postFulfillmentEndpointPvtOrdersOrderIdCancelHandler,
  postFulfillmentEndpointPvtOrdersSellerOrderIdFulfillHandler,
} from '../routes'

export const fulfillmentEndpointHandler = new Hono()
  .post(
    '/:fulfillmentEndpoint/pvt/orderForms/simulation',
    postFulfillmentEndpointPvtOrderFormsSimulationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders',
    postFulfillmentEndpointPvtOrdersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:orderId/cancel',
    postFulfillmentEndpointPvtOrdersOrderIdCancelHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:sellerOrderId/fulfill',
    postFulfillmentEndpointPvtOrdersSellerOrderIdFulfillHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
