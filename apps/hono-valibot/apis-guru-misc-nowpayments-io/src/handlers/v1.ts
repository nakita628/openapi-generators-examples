import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/estimate',
    sValidator(
      'query',
      v.partial(
        v.object({
          amount: v.pipe(v.string(), v.metadata({ examples: ['3999.5000'] })),
          currency_from: v.pipe(v.string(), v.metadata({ examples: ['usd'] })),
          currency_to: v.pipe(v.string(), v.metadata({ examples: ['btc'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-api-key': v.pipe(v.string(), v.metadata({ examples: ['{{your_api_key}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/min-amount',
    sValidator(
      'query',
      v.partial(
        v.object({
          currency_from: v.pipe(v.string(), v.metadata({ examples: ['eth'] })),
          currency_to: v.pipe(v.string(), v.metadata({ examples: ['trx'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-api-key': v.pipe(v.string(), v.metadata({ examples: ['{{your_api_key}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          page: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          sortBy: v.pipe(v.string(), v.metadata({ examples: ['created_at'] })),
          orderBy: v.pipe(v.string(), v.metadata({ examples: ['asc'] })),
          dateFrom: v.pipe(v.string(), v.metadata({ examples: ['2020-01-01'] })),
          dateTo: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-api-key': v.pipe(v.string(), v.metadata({ examples: ['{{your_api_key}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment/:id/update-merchant-estimate',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-api-key': v.pipe(v.string(), v.metadata({ examples: ['{{your_api_key}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/:payment_id',
    sValidator('param', v.object({ payment_id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-api-key': v.pipe(v.string(), v.metadata({ examples: ['{{your_api_key}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payout/:withdrawals-id/verify',
    sValidator(
      'param',
      v.object({ 'withdrawals-id': v.pipe(v.string(), v.metadata({ examples: ['5000000191'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-api-key': v.pipe(v.string(), v.metadata({ examples: ['{{your_api_key}}'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({ verification_code: v.pipe(v.string(), v.metadata({ examples: ['123456'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['111'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          order: v.pipe(v.string(), v.metadata({ examples: ['DESC'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/balance/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-api-key': v.pipe(v.string(), v.metadata({ examples: ['{{your_api_key}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/sub-partner/transfer/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/sub-partner/transfers',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['111'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['CREATED'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          order: v.pipe(v.string(), v.metadata({ examples: ['ASC'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions',
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.metadata({ examples: ['PARTIALLY_PAID'] })),
          subscription_plan_id: v.pipe(v.string(), v.metadata({ examples: ['111394288'] })),
          is_active: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-api-key': v.pipe(v.string(), v.metadata({ examples: ['{{your_api_key}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-api-key': v.pipe(v.string(), v.metadata({ examples: ['{{your_api_key}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans/:plan-id',
    sValidator('param', v.object({ 'plan-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-api-key': v.pipe(v.string(), v.metadata({ examples: ['{{your_api_key}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/plans/:plan-id',
    sValidator('param', v.object({ 'plan-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          amount: v.pipe(v.number(), v.metadata({ examples: [2] })),
          currency: v.pipe(v.string(), v.metadata({ examples: ['usd'] })),
          interval_day: v.pipe(v.number(), v.metadata({ examples: [1] })),
          title: v.pipe(v.string(), v.metadata({ examples: ['test plan'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:sub_id',
    sValidator('param', v.object({ sub_id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-api-key': v.pipe(v.string(), v.metadata({ examples: ['{{your_api_key}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/subscriptions/:sub_id',
    sValidator('param', v.object({ sub_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
