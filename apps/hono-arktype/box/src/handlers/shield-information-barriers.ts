import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EnterpriseBaseSchema } from '../components'

export const shieldInformationBarriersHandler = new Hono()
  .get(
    '/shield_information_barriers/:shield_information_barrier_id',
    sValidator('param', type({ shield_information_barrier_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers/change_status',
    sValidator(
      'json',
      type({
        id: type('string').describe('The ID of the shield information barrier.'),
        status: type("'pending' | 'disabled'").describe(
          'The desired status for the shield information barrier.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barriers',
    sValidator(
      'query',
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers',
    sValidator(
      'json',
      type({
        enterprise: EnterpriseBaseSchema.describe(
          'The `type` and `id` of enterprise this barrier is under.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
