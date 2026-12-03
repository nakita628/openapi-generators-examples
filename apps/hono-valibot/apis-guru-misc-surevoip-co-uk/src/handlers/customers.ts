import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const customersHandler = new Hono()
  .get('/customers', (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:account',
    sValidator(
      'param',
      v.object({
        account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements',
    sValidator(
      'param',
      v.object({
        account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements/:announcement_id',
    sValidator('param', v.object({ announcement_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/customers/:account/announcements/:announcement_id', (c) => { throw new Error('Not implemented') })
