import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormatEnumSchema } from '../components'

export const cryptocurrenciesHandler = new Hono().get(
  '/cryptocurrencies',
  sValidator(
    'query',
    z.object({
      symbol: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      currency_base: z.string().exactOptional(),
      currency_quote: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
