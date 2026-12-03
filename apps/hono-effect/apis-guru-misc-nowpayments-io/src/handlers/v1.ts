import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/estimate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3999.5000'] })),
          currency_from: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['usd'] }),
          ),
          currency_to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['btc'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/min-amount',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency_from: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eth'] }),
          ),
          currency_to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['trx'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          sortBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['created_at'] }),
          ),
          orderBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['asc'] })),
          dateFrom: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01'] }),
          ),
          dateTo: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment/:id/update-merchant-estimate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/:payment_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payout/:withdrawals-id/verify',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'withdrawals-id': Schema.String.annotate({ jsonSchemaExamples: ['5000000191'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verification_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['111'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          order: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['DESC'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/balance/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/transfer/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/transfers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['111'] })),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CREATED'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          order: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ASC'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PARTIALLY_PAID'] }),
          ),
          subscription_plan_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
          ),
          is_active: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans/:plan-id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'plan-id': Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/plans/:plan-id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'plan-id': Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
          interval_day: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test plan'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:sub_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sub_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/subscriptions/:sub_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sub_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
