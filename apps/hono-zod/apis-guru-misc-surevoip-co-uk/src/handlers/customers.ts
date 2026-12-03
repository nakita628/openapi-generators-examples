import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const customersHandler = new Hono()
  .get('/customers', (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:account',
    sValidator(
      'param',
      z.object({
        account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements',
    sValidator(
      'param',
      z.object({
        account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements/:announcement_id',
    sValidator('param', z.object({ announcement_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/customers/:account/announcements/:announcement_id', (c) => { throw new Error('Not implemented') })
