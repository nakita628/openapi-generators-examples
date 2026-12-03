import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const consumerSpendingHandler = new Hono()
  .get(
    '/consumer-spending/eu/v1/merchant-aggregates',
    sValidator(
      'query',
      v.object({
        transaction_date: v.optional(v.string()),
        'transaction_date.gt': v.optional(v.string()),
        'transaction_date.gte': v.optional(v.string()),
        'transaction_date.lt': v.optional(v.string()),
        'transaction_date.lte': v.optional(v.string()),
        name: v.optional(v.string()),
        'name.any_of': v.optional(v.string()),
        'name.gt': v.optional(v.string()),
        'name.gte': v.optional(v.string()),
        'name.lt': v.optional(v.string()),
        'name.lte': v.optional(v.string()),
        user_country: v.optional(v.picklist(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown'])),
        'user_country.any_of': v.optional(
          v.picklist(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown']),
        ),
        channel: v.optional(v.picklist(['online', 'offline', 'bnpl'])),
        'channel.any_of': v.optional(v.picklist(['online', 'offline', 'bnpl'])),
        consumer_type: v.optional(
          v.picklist(['consumer_credit', 'consumer_debit', 'open_banking']),
        ),
        'consumer_type.any_of': v.optional(
          v.picklist(['consumer_credit', 'consumer_debit', 'open_banking']),
        ),
        parent_name: v.optional(v.string()),
        'parent_name.any_of': v.optional(v.string()),
        'parent_name.gt': v.optional(v.string()),
        'parent_name.gte': v.optional(v.string()),
        'parent_name.lt': v.optional(v.string()),
        'parent_name.lte': v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'transaction_date.desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer-spending/eu/v1/merchant-hierarchy',
    sValidator(
      'query',
      v.object({
        lookup_name: v.optional(v.string()),
        'lookup_name.any_of': v.optional(v.string()),
        'lookup_name.gt': v.optional(v.string()),
        'lookup_name.gte': v.optional(v.string()),
        'lookup_name.lt': v.optional(v.string()),
        'lookup_name.lte': v.optional(v.string()),
        ticker: v.optional(v.string()),
        'ticker.any_of': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.gte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        listing_status: v.optional(v.picklist(['public', 'private'])),
        'listing_status.any_of': v.optional(v.picklist(['public', 'private'])),
        active_from: v.optional(v.string()),
        'active_from.gt': v.optional(v.string()),
        'active_from.gte': v.optional(v.string()),
        'active_from.lt': v.optional(v.string()),
        'active_from.lte': v.optional(v.string()),
        active_to: v.optional(v.string()),
        'active_to.gt': v.optional(v.string()),
        'active_to.gte': v.optional(v.string()),
        'active_to.lt': v.optional(v.string()),
        'active_to.lte': v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'lookup_name.asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
