import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pressReleasesHandler = new Hono().get(
  '/press_releases',
  sValidator(
    'query',
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      timezone: z.string().exactOptional(),
      language: z.string().exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(2n).exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
