import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const vXHandler = new Hono()
  .get(
    '/vX/reference/ipos',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        us_code: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        listing_date: z.iso.date().exactOptional(),
        ipo_status: z
          .enum([
            'direct_listing_process',
            'history',
            'new',
            'pending',
            'postponed',
            'rumor',
            'withdrawn',
          ])
          .exactOptional(),
        'listing_date.gte': z.iso.date().exactOptional(),
        'listing_date.gt': z.iso.date().exactOptional(),
        'listing_date.lte': z.iso.date().exactOptional(),
        'listing_date.lt': z.iso.date().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['desc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum([
            'listing_date',
            'ticker',
            'last_updated',
            'security_type',
            'issuer_name',
            'currency_code',
            'isin',
            'us_code',
            'final_issue_price',
            'min_shares_offered',
            'max_shares_offered',
            'lowest_offer_price',
            'highest_offer_price',
            'total_offer_size',
            'shares_outstanding',
            'primary_exchange',
            'lot_size',
            'security_description',
            'ipo_status',
            'announced_date',
          ])
          .default('listing_date')
          .meta({ examples: ['listing_date'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vX/reference/tickers/:id/events',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ types: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
