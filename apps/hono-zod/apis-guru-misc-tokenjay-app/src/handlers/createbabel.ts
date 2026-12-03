import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const createbabelHandler = new Hono().get(
  '/createbabel/:address',
  sValidator('param', z.object({ address: z.string() })),
  sValidator(
    'query',
    z.object({
      tokenId: z.string(),
      ergAmount: z.coerce.bigint().pipe(z.int64()),
      tokenAmount: z.coerce.bigint().pipe(z.int64()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
