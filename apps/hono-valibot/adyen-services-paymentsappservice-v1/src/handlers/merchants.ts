import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BoardingTokenRequestSchema } from '../components'

export const merchantsHandler = new Hono()
  .post(
    '/merchants/:merchantId/generatePaymentsAppBoardingToken',
    sValidator('param', v.object({ merchantId: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator('json', BoardingTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentsApps',
    sValidator('param', v.object({ merchantId: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'query',
      v.object({
        statuses: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentsApps/:installationId/revoke',
    sValidator(
      'param',
      v.object({
        merchantId: v.pipe(v.string(), v.minCodePoints(1)),
        installationId: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/stores/:storeId/generatePaymentsAppBoardingToken',
    sValidator(
      'param',
      v.object({
        merchantId: v.pipe(v.string(), v.minCodePoints(1)),
        storeId: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    sValidator('json', BoardingTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:storeId/paymentsApps',
    sValidator(
      'param',
      v.object({
        merchantId: v.pipe(v.string(), v.minCodePoints(1)),
        storeId: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        statuses: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
