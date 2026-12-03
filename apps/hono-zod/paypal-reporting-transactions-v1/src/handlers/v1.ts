import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/reporting/transactions',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().min(17).max(19).exactOptional(),
        transaction_type: z.string().exactOptional(),
        transaction_status: z.string().exactOptional(),
        transaction_amount: z.string().exactOptional(),
        transaction_currency: z.string().exactOptional(),
        start_date: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64),
        end_date: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64),
        payment_instrument_type: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        terminal_id: z.string().exactOptional(),
        fields: z.string().default('transaction_info').exactOptional(),
        balance_affecting_records_only: z.string().default('Y').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2147483647),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/balances',
    sValidator(
      'query',
      z.object({
        as_of_time: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64)
          .exactOptional(),
        currency_code: z.string().length(3).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
