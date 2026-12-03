import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SendTransacSmsSchema } from '../components'

export const transactionalSmsHandler = new Hono()
  .post('/transactionalSMS/send', sValidator('json', SendTransacSmsSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactionalSMS/sms', sValidator('json', SendTransacSmsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/transactionalSMS/statistics/aggregatedReport',
    sValidator(
      'query',
      v.partial(
        v.object({
          startDate: v.string(),
          endDate: v.string(),
          days: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          tag: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactionalSMS/statistics/events',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          '50',
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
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
        days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        phoneNumber: v.optional(v.string()),
        event: v.optional(
          v.picklist([
            'bounces',
            'hardBounces',
            'softBounces',
            'delivered',
            'sent',
            'accepted',
            'unsubscription',
            'replies',
            'blocked',
            'rejected',
            'skipped',
          ]),
        ),
        tags: v.optional(v.string()),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactionalSMS/statistics/reports',
    sValidator(
      'query',
      v.object({
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        tag: v.optional(v.string()),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactionalSMS/templates',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          '50',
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
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
