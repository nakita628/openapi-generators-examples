import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/estimate',
    sValidator(
      'query',
      z.object({
        amount: z
          .string()
          .meta({ examples: ['3999.5000'] })
          .exactOptional(),
        currency_from: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        currency_to: z
          .string()
          .meta({ examples: ['btc'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-key': z
          .string()
          .meta({ examples: ['{{your_api_key}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/min-amount',
    sValidator(
      'query',
      z.object({
        currency_from: z
          .string()
          .meta({ examples: ['eth'] })
          .exactOptional(),
        currency_to: z
          .string()
          .meta({ examples: ['trx'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-key': z
          .string()
          .meta({ examples: ['{{your_api_key}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/',
    sValidator(
      'query',
      z.object({
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['created_at'] })
          .exactOptional(),
        orderBy: z
          .string()
          .meta({ examples: ['asc'] })
          .exactOptional(),
        dateFrom: z
          .string()
          .meta({ examples: ['2020-01-01'] })
          .exactOptional(),
        dateTo: z
          .string()
          .meta({ examples: ['2021-01-01'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-key': z
          .string()
          .meta({ examples: ['{{your_api_key}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment/:id/update-merchant-estimate',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-key': z
          .string()
          .meta({ examples: ['{{your_api_key}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/:payment_id',
    sValidator('param', z.object({ payment_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-key': z
          .string()
          .meta({ examples: ['{{your_api_key}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payout/:withdrawals-id/verify',
    sValidator(
      'param',
      z.object({ 'withdrawals-id': z.string().meta({ examples: ['5000000191'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-key': z
          .string()
          .meta({ examples: ['{{your_api_key}}'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        verification_code: z
          .string()
          .meta({ examples: ['123456'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner',
    sValidator(
      'query',
      z.object({
        id: z
          .string()
          .meta({ examples: ['111'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        order: z
          .string()
          .meta({ examples: ['DESC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/balance/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-key': z
          .string()
          .meta({ examples: ['{{your_api_key}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/sub-partner/transfer/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/sub-partner/transfers',
    sValidator(
      'query',
      z.object({
        id: z
          .string()
          .meta({ examples: ['111'] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['CREATED'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        order: z
          .string()
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions',
    sValidator(
      'query',
      z.object({
        status: z
          .string()
          .meta({ examples: ['PARTIALLY_PAID'] })
          .exactOptional(),
        subscription_plan_id: z
          .string()
          .meta({ examples: ['111394288'] })
          .exactOptional(),
        is_active: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-key': z
          .string()
          .meta({ examples: ['{{your_api_key}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans',
    sValidator(
      'query',
      z.object({
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['3'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-api-key': z
          .string()
          .meta({ examples: ['{{your_api_key}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans/:plan-id',
    sValidator('param', z.object({ 'plan-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-key': z
          .string()
          .meta({ examples: ['{{your_api_key}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/plans/:plan-id',
    sValidator('param', z.object({ 'plan-id': z.string() })),
    sValidator(
      'json',
      z.object({
        amount: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        interval_day: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['test plan'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:sub_id',
    sValidator('param', z.object({ sub_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-api-key': z
          .string()
          .meta({ examples: ['{{your_api_key}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/subscriptions/:sub_id',
    sValidator('param', z.object({ sub_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
