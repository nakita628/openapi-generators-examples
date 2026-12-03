import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const edgarFilingsHandler = new Hono().get(
  '/edgar_filings/archive',
  sValidator(
    'query',
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      form_type: z.string().exactOptional(),
      filled_from: z.string().exactOptional(),
      filled_to: z.string().exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      page_size: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
