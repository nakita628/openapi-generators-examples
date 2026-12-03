import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const vXHandler = new Hono()
  .get(
    '/vX/reference/ipos',
    tbValidator(
      'query',
      Type.Object({
        ticker: Type.Optional(Type.String()),
        us_code: Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        listing_date: Type.Optional(Type.String({ format: 'date' })),
        ipo_status: Type.Optional(
          Type.Union([
            Type.Literal('direct_listing_process'),
            Type.Literal('history'),
            Type.Literal('new'),
            Type.Literal('pending'),
            Type.Literal('postponed'),
            Type.Literal('rumor'),
            Type.Literal('withdrawn'),
          ]),
        ),
        'listing_date.gte': Type.Optional(Type.String({ format: 'date' })),
        'listing_date.gt': Type.Optional(Type.String({ format: 'date' })),
        'listing_date.lte': Type.Optional(Type.String({ format: 'date' })),
        'listing_date.lt': Type.Optional(Type.String({ format: 'date' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['desc'],
            default: 'desc',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('listing_date'),
              Type.Literal('ticker'),
              Type.Literal('last_updated'),
              Type.Literal('security_type'),
              Type.Literal('issuer_name'),
              Type.Literal('currency_code'),
              Type.Literal('isin'),
              Type.Literal('us_code'),
              Type.Literal('final_issue_price'),
              Type.Literal('min_shares_offered'),
              Type.Literal('max_shares_offered'),
              Type.Literal('lowest_offer_price'),
              Type.Literal('highest_offer_price'),
              Type.Literal('total_offer_size'),
              Type.Literal('shares_outstanding'),
              Type.Literal('primary_exchange'),
              Type.Literal('lot_size'),
              Type.Literal('security_description'),
              Type.Literal('ipo_status'),
              Type.Literal('announced_date'),
            ],
            { examples: ['listing_date'], default: 'listing_date' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vX/reference/tickers/:id/events',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ types: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
