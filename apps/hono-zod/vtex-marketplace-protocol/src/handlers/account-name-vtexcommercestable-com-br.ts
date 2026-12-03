import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EnqueueNewOrderRequestSchema, UpdateOrderStatusRequestSchema } from '../components'

export const accountNameVtexcommercestableComBrHandler = new Hono()
  .post(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders',
    sValidator('param', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'query',
      z.object({
        an: z
          .string()
          .meta({ examples: ['apiexamples'] })
          .exactOptional(),
        affiliateId: z.string().meta({ examples: ['MKP'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', EnqueueNewOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders/status',
    sValidator('param', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'query',
      z.object({
        an: z
          .string()
          .meta({ examples: ['apiexamples'] })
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
    sValidator('json', UpdateOrderStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
