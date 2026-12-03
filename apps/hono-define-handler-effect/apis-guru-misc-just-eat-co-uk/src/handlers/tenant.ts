import { Hono } from 'hono'
import {
  postTenantOrdersOrderIdQueriesAttempteddeliveryHandler,
  postTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorderHandler,
} from '../routes'

export const tenantHandler = new Hono()
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery',
    postTenantOrdersOrderIdQueriesAttempteddeliveryHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery/resolution/redeliverorder',
    postTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorderHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
