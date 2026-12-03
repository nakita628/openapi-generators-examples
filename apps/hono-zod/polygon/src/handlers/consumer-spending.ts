import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const consumerSpendingHandler = new Hono()
  .get(
    '/consumer-spending/eu/v1/merchant-aggregates',
    sValidator(
      'query',
      z.object({
        transaction_date: z.string().exactOptional(),
        'transaction_date.gt': z.string().exactOptional(),
        'transaction_date.gte': z.string().exactOptional(),
        'transaction_date.lt': z.string().exactOptional(),
        'transaction_date.lte': z.string().exactOptional(),
        name: z.string().exactOptional(),
        'name.any_of': z.string().exactOptional(),
        'name.gt': z.string().exactOptional(),
        'name.gte': z.string().exactOptional(),
        'name.lt': z.string().exactOptional(),
        'name.lte': z.string().exactOptional(),
        user_country: z.enum(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown']).exactOptional(),
        'user_country.any_of': z
          .enum(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown'])
          .exactOptional(),
        channel: z.enum(['online', 'offline', 'bnpl']).exactOptional(),
        'channel.any_of': z.enum(['online', 'offline', 'bnpl']).exactOptional(),
        consumer_type: z
          .enum(['consumer_credit', 'consumer_debit', 'open_banking'])
          .exactOptional(),
        'consumer_type.any_of': z
          .enum(['consumer_credit', 'consumer_debit', 'open_banking'])
          .exactOptional(),
        parent_name: z.string().exactOptional(),
        'parent_name.any_of': z.string().exactOptional(),
        'parent_name.gt': z.string().exactOptional(),
        'parent_name.gte': z.string().exactOptional(),
        'parent_name.lt': z.string().exactOptional(),
        'parent_name.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('transaction_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer-spending/eu/v1/merchant-hierarchy',
    sValidator(
      'query',
      z.object({
        lookup_name: z.string().exactOptional(),
        'lookup_name.any_of': z.string().exactOptional(),
        'lookup_name.gt': z.string().exactOptional(),
        'lookup_name.gte': z.string().exactOptional(),
        'lookup_name.lt': z.string().exactOptional(),
        'lookup_name.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        listing_status: z.enum(['public', 'private']).exactOptional(),
        'listing_status.any_of': z.enum(['public', 'private']).exactOptional(),
        active_from: z.string().exactOptional(),
        'active_from.gt': z.string().exactOptional(),
        'active_from.gte': z.string().exactOptional(),
        'active_from.lt': z.string().exactOptional(),
        'active_from.lte': z.string().exactOptional(),
        active_to: z.string().exactOptional(),
        'active_to.gt': z.string().exactOptional(),
        'active_to.gte': z.string().exactOptional(),
        'active_to.lt': z.string().exactOptional(),
        'active_to.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('lookup_name.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
