import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/estimate',
    tbValidator(
      'query',
      Type.Object({
        amount: Type.Optional(Type.String({ examples: ['3999.5000'] })),
        currency_from: Type.Optional(Type.String({ examples: ['usd'] })),
        currency_to: Type.Optional(Type.String({ examples: ['btc'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-api-key': Type.Optional(Type.String({ examples: ['{{your_api_key}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/min-amount',
    tbValidator(
      'query',
      Type.Object({
        currency_from: Type.Optional(Type.String({ examples: ['eth'] })),
        currency_to: Type.Optional(Type.String({ examples: ['trx'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-api-key': Type.Optional(Type.String({ examples: ['{{your_api_key}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String({ examples: ['10'] })),
        page: Type.Optional(Type.String({ examples: ['0'] })),
        sortBy: Type.Optional(Type.String({ examples: ['created_at'] })),
        orderBy: Type.Optional(Type.String({ examples: ['asc'] })),
        dateFrom: Type.Optional(Type.String({ examples: ['2020-01-01'] })),
        dateTo: Type.Optional(Type.String({ examples: ['2021-01-01'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-api-key': Type.Optional(Type.String({ examples: ['{{your_api_key}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment/:id/update-merchant-estimate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-api-key': Type.Optional(Type.String({ examples: ['{{your_api_key}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/:payment_id',
    tbValidator('param', Type.Object({ payment_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-api-key': Type.Optional(Type.String({ examples: ['{{your_api_key}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payout/:withdrawals-id/verify',
    tbValidator(
      'param',
      Type.Object({ 'withdrawals-id': Type.String({ examples: ['5000000191'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-api-key': Type.Optional(Type.String({ examples: ['{{your_api_key}}'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object({ verification_code: Type.Optional(Type.String({ examples: ['123456'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String({ examples: ['111'] })),
        offset: Type.Optional(Type.String({ examples: ['0'] })),
        limit: Type.Optional(Type.String({ examples: ['10'] })),
        order: Type.Optional(Type.String({ examples: ['DESC'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/balance/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-api-key': Type.Optional(Type.String({ examples: ['{{your_api_key}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/transfer/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/transfers',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String({ examples: ['111'] })),
        status: Type.Optional(Type.String({ examples: ['CREATED'] })),
        limit: Type.Optional(Type.String({ examples: ['10'] })),
        offset: Type.Optional(Type.String({ examples: ['0'] })),
        order: Type.Optional(Type.String({ examples: ['ASC'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ examples: ['PARTIALLY_PAID'] })),
        subscription_plan_id: Type.Optional(Type.String({ examples: ['111394288'] })),
        is_active: Type.Optional(Type.String({ examples: ['false'] })),
        limit: Type.Optional(Type.String({ examples: ['10'] })),
        offset: Type.Optional(Type.String({ examples: ['0'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-api-key': Type.Optional(Type.String({ examples: ['{{your_api_key}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String({ examples: ['10'] })),
        offset: Type.Optional(Type.String({ examples: ['3'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-api-key': Type.Optional(Type.String({ examples: ['{{your_api_key}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans/:plan-id',
    tbValidator('param', Type.Object({ 'plan-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-api-key': Type.Optional(Type.String({ examples: ['{{your_api_key}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/plans/:plan-id',
    tbValidator('param', Type.Object({ 'plan-id': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        amount: Type.Optional(Type.Number({ examples: [2] })),
        currency: Type.Optional(Type.String({ examples: ['usd'] })),
        interval_day: Type.Optional(Type.Number({ examples: [1] })),
        title: Type.Optional(Type.String({ examples: ['test plan'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:sub_id',
    tbValidator('param', Type.Object({ sub_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-api-key': Type.Optional(Type.String({ examples: ['{{your_api_key}}'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/subscriptions/:sub_id',
    tbValidator('param', Type.Object({ sub_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
