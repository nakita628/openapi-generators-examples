import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const derivedHandler = new Hono()
  .get(
    '/derived/holdingSummary',
    sValidator(
      'query',
      v.partial(
        v.object({ accountIds: v.string(), classificationType: v.string(), include: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/derived/networth',
    sValidator(
      'query',
      v.partial(
        v.object({
          accountIds: v.string(),
          container: v.string(),
          fromDate: v.string(),
          include: v.string(),
          interval: v.string(),
          skip: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          toDate: v.string(),
          top: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/derived/transactionSummary',
    sValidator(
      'query',
      v.object({
        accountId: v.optional(v.string()),
        categoryId: v.optional(v.string()),
        categoryType: v.optional(v.string()),
        fromDate: v.optional(v.string()),
        groupBy: v.string(),
        include: v.optional(v.string()),
        includeUserCategory: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        interval: v.optional(v.string()),
        toDate: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
