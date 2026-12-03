import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EnqueueNewOrderRequestSchema, UpdateOrderStatusRequestSchema } from '../components'

export const accountNameVtexcommercestableComBrHandler = new Hono()
  .post(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders',
    sValidator('param', type({ accountName: 'string' })),
    sValidator('query', type({ 'an?': 'string', affiliateId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', EnqueueNewOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders/status',
    sValidator('param', type({ accountName: 'string' })),
    sValidator('query', type({ 'an?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', UpdateOrderStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
