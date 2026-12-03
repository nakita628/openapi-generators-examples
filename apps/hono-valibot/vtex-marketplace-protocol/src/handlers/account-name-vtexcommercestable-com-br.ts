import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EnqueueNewOrderRequestSchema, UpdateOrderStatusRequestSchema } from '../components'

export const accountNameVtexcommercestableComBrHandler = new Hono()
  .post(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders',
    sValidator('param', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'query',
      v.object({
        an: v.optional(v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] }))),
        affiliateId: v.pipe(v.string(), v.metadata({ examples: ['MKP'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', EnqueueNewOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders/status',
    sValidator('param', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'query',
      v.partial(v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', UpdateOrderStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
