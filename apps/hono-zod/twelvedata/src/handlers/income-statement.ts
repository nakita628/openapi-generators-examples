import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PeriodEnumSchema } from '../components'

export const incomeStatementHandler = new Hono()
  .get(
    '/income_statement',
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
        period: PeriodEnumSchema.exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        outputsize: z.coerce.bigint().pipe(z.int64()).default(6n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/income_statement/consolidated',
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
        period: PeriodEnumSchema.exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        outputsize: z.coerce.bigint().pipe(z.int64()).default(6n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
