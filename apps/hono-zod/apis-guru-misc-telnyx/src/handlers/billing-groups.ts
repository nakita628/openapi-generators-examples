import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NewBillingGroupSchema, UpdateBillingGroupSchema } from '../components'

export const billingGroupsHandler = new Hono()
  .get(
    '/billing_groups',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/billing_groups', sValidator('json', NewBillingGroupSchema), (c) => { throw new Error('Not implemented') })
  .get('/billing_groups/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/billing_groups/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/billing_groups/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UpdateBillingGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
