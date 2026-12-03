import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormatEnumSchema } from '../components'

export const cryptocurrencyExchangesHandler = new Hono().get(
  '/cryptocurrency_exchanges',
  sValidator(
    'query',
    z.object({
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
