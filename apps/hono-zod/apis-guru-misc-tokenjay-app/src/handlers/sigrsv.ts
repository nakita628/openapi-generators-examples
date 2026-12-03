import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sigrsvHandler = new Hono()
  .get(
    '/sigrsv/exchange/',
    sValidator(
      'query',
      z.object({
        amount: z.coerce.bigint().pipe(z.int64()),
        address: z.string(),
        checkRate: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        executionFee: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sigrsv/exchange/:amount/info',
    sValidator('param', z.object({ amount: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sigrsv/price', (c) => { throw new Error('Not implemented') })
