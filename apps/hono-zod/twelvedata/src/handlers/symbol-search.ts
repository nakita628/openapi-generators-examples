import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const symbolSearchHandler = new Hono().get(
  '/symbol_search',
  sValidator(
    'query',
    z.object({
      symbol: z.string(),
      outputsize: z.coerce.bigint().pipe(z.int64().max(120n)).default(30n).exactOptional(),
      show_plan: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
