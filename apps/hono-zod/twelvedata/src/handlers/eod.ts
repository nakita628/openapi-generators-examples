import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypeEnumSchema } from '../components'

export const eodHandler = new Hono().get(
  '/eod',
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
      type: TypeEnumSchema.exactOptional(),
      date: z.string().exactOptional(),
      prepost: z.stringbool().default(false).exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
