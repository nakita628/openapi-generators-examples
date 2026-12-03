import { Hono } from 'hono'
import {
  postAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersHandler,
  putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatusHandler,
} from '../routes'

export const accountNameVtexcommercestableComBrHandler = new Hono()
  .post(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders',
    postAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders/status',
    putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatusHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
