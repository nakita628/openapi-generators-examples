import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/estimate',
    sValidator(
      'query',
      type({ 'amount?': 'string', 'currency_from?': 'string', 'currency_to?': 'string' }),
    ),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/min-amount',
    sValidator('query', type({ 'currency_from?': 'string', 'currency_to?': 'string' })),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/',
    sValidator(
      'query',
      type({
        'limit?': 'string',
        'page?': 'string',
        'sortBy?': 'string',
        'orderBy?': 'string',
        'dateFrom?': 'string',
        'dateTo?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment/:id/update-merchant-estimate',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/:payment_id',
    sValidator('param', type({ payment_id: 'string' })),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payout/:withdrawals-id/verify',
    sValidator('param', type({ 'withdrawals-id': 'string' })),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    sValidator('json', type({ 'verification_code?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner',
    sValidator(
      'query',
      type({ 'id?': 'string', 'offset?': 'string', 'limit?': 'string', 'order?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/balance/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/sub-partner/transfer/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/sub-partner/transfers',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'status?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'order?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions',
    sValidator(
      'query',
      type({
        'status?': 'string',
        'subscription_plan_id?': 'string',
        'is_active?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans',
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans/:plan-id',
    sValidator('param', type({ 'plan-id': 'string' })),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/plans/:plan-id',
    sValidator('param', type({ 'plan-id': 'string' })),
    sValidator(
      'json',
      type({
        'amount?': 'number',
        'currency?': 'string',
        'interval_day?': 'number',
        'title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:sub_id',
    sValidator('param', type({ sub_id: 'string' })),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/subscriptions/:sub_id', sValidator('param', type({ sub_id: 'string' })), (c) => { throw new Error('Not implemented') })
