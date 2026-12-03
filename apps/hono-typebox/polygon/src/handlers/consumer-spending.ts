import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const consumerSpendingHandler = new Hono()
  .get(
    '/consumer-spending/eu/v1/merchant-aggregates',
    tbValidator(
      'query',
      Type.Object({
        transaction_date: Type.Optional(Type.String()),
        'transaction_date.gt': Type.Optional(Type.String()),
        'transaction_date.gte': Type.Optional(Type.String()),
        'transaction_date.lt': Type.Optional(Type.String()),
        'transaction_date.lte': Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        'name.any_of': Type.Optional(Type.String()),
        'name.gt': Type.Optional(Type.String()),
        'name.gte': Type.Optional(Type.String()),
        'name.lt': Type.Optional(Type.String()),
        'name.lte': Type.Optional(Type.String()),
        user_country: Type.Optional(
          Type.Union([
            Type.Literal('UK'),
            Type.Literal('DE'),
            Type.Literal('FR'),
            Type.Literal('ES'),
            Type.Literal('IT'),
            Type.Literal('AT'),
            Type.Literal('unknown'),
          ]),
        ),
        'user_country.any_of': Type.Optional(
          Type.Union([
            Type.Literal('UK'),
            Type.Literal('DE'),
            Type.Literal('FR'),
            Type.Literal('ES'),
            Type.Literal('IT'),
            Type.Literal('AT'),
            Type.Literal('unknown'),
          ]),
        ),
        channel: Type.Optional(
          Type.Union([Type.Literal('online'), Type.Literal('offline'), Type.Literal('bnpl')]),
        ),
        'channel.any_of': Type.Optional(
          Type.Union([Type.Literal('online'), Type.Literal('offline'), Type.Literal('bnpl')]),
        ),
        consumer_type: Type.Optional(
          Type.Union([
            Type.Literal('consumer_credit'),
            Type.Literal('consumer_debit'),
            Type.Literal('open_banking'),
          ]),
        ),
        'consumer_type.any_of': Type.Optional(
          Type.Union([
            Type.Literal('consumer_credit'),
            Type.Literal('consumer_debit'),
            Type.Literal('open_banking'),
          ]),
        ),
        parent_name: Type.Optional(Type.String()),
        'parent_name.any_of': Type.Optional(Type.String()),
        'parent_name.gt': Type.Optional(Type.String()),
        'parent_name.gte': Type.Optional(Type.String()),
        'parent_name.lt': Type.Optional(Type.String()),
        'parent_name.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 5000,
              () => 'must be <= 5000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'transaction_date.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer-spending/eu/v1/merchant-hierarchy',
    tbValidator(
      'query',
      Type.Object({
        lookup_name: Type.Optional(Type.String()),
        'lookup_name.any_of': Type.Optional(Type.String()),
        'lookup_name.gt': Type.Optional(Type.String()),
        'lookup_name.gte': Type.Optional(Type.String()),
        'lookup_name.lt': Type.Optional(Type.String()),
        'lookup_name.lte': Type.Optional(Type.String()),
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        listing_status: Type.Optional(
          Type.Union([Type.Literal('public'), Type.Literal('private')]),
        ),
        'listing_status.any_of': Type.Optional(
          Type.Union([Type.Literal('public'), Type.Literal('private')]),
        ),
        active_from: Type.Optional(Type.String()),
        'active_from.gt': Type.Optional(Type.String()),
        'active_from.gte': Type.Optional(Type.String()),
        'active_from.lt': Type.Optional(Type.String()),
        'active_from.lte': Type.Optional(Type.String()),
        active_to: Type.Optional(Type.String()),
        'active_to.gt': Type.Optional(Type.String()),
        'active_to.gte': Type.Optional(Type.String()),
        'active_to.lt': Type.Optional(Type.String()),
        'active_to.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'lookup_name.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
