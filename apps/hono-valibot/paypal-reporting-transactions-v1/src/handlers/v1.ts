import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/reporting/transactions',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(19))),
        transaction_type: v.optional(v.string()),
        transaction_status: v.optional(v.string()),
        transaction_amount: v.optional(v.string()),
        transaction_currency: v.optional(v.string()),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(64),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(64),
        ),
        payment_instrument_type: v.optional(v.string()),
        store_id: v.optional(v.string()),
        terminal_id: v.optional(v.string()),
        fields: v.optional(v.string(), 'transaction_info'),
        balance_affecting_records_only: v.optional(v.string(), 'Y'),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/balances',
    sValidator(
      'query',
      v.partial(
        v.object({
          as_of_time: v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(64),
          ),
          currency_code: v.pipe(v.string(), v.codePoints(3)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
