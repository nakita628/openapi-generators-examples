import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const consumerSpendingHandler = new Hono()
  .get(
    '/consumer-spending/eu/v1/merchant-aggregates',
    sValidator(
      'query',
      type({
        'transaction_date?': 'string',
        'transaction_date.gt?': 'string',
        'transaction_date.gte?': 'string',
        'transaction_date.lt?': 'string',
        'transaction_date.lte?': 'string',
        'name?': 'string',
        'name.any_of?': 'string',
        'name.gt?': 'string',
        'name.gte?': 'string',
        'name.lt?': 'string',
        'name.lte?': 'string',
        'user_country?': "'UK' | 'DE' | 'FR' | 'ES' | 'IT' | 'AT' | 'unknown'",
        'user_country.any_of?': "'UK' | 'DE' | 'FR' | 'ES' | 'IT' | 'AT' | 'unknown'",
        'channel?': "'online' | 'offline' | 'bnpl'",
        'channel.any_of?': "'online' | 'offline' | 'bnpl'",
        'consumer_type?': "'consumer_credit' | 'consumer_debit' | 'open_banking'",
        'consumer_type.any_of?': "'consumer_credit' | 'consumer_debit' | 'open_banking'",
        'parent_name?': 'string',
        'parent_name.any_of?': 'string',
        'parent_name.gt?': 'string',
        'parent_name.gte?': 'string',
        'parent_name.lt?': 'string',
        'parent_name.lte?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 5000'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer-spending/eu/v1/merchant-hierarchy',
    sValidator(
      'query',
      type({
        'lookup_name?': 'string',
        'lookup_name.any_of?': 'string',
        'lookup_name.gt?': 'string',
        'lookup_name.gte?': 'string',
        'lookup_name.lt?': 'string',
        'lookup_name.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'listing_status?': "'public' | 'private'",
        'listing_status.any_of?': "'public' | 'private'",
        'active_from?': 'string',
        'active_from.gt?': 'string',
        'active_from.gte?': 'string',
        'active_from.lt?': 'string',
        'active_from.lte?': 'string',
        'active_to?': 'string',
        'active_to.gt?': 'string',
        'active_to.gte?': 'string',
        'active_to.lt?': 'string',
        'active_to.lte?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
