import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ShieldInformationBarrierBaseSchema } from '../components'

export const shieldInformationBarrierSegmentRestrictionsHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_restrictions',
    sValidator(
      'query',
      type({
        shield_information_barrier_segment_id: 'string',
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
    '/shield_information_barrier_segment_restrictions',
    sValidator(
      'json',
      type({
        restricted_segment: type({
          'id?': type('string').describe(
            'The ID reference of the restricted\nshield information barrier segment.',
          ),
          'type?': type("'shield_information_barrier_segment'").describe(
            'The type of the restricted shield\ninformation barrier segment.',
          ),
        }).describe('The `type` and `id` of the restricted\nshield information barrier segment.'),
        'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
        shield_information_barrier_segment: type({
          'id?': type('string').describe(
            'The ID reference of the requesting\nshield information barrier segment.',
          ),
          'type?': type("'shield_information_barrier_segment'").describe(
            'The type of the shield barrier segment for this member.',
          ),
        }).describe('The `type` and `id` of the requested\nshield information barrier segment.'),
        type: type("'shield_information_barrier_segment_restriction'").describe(
          'The type of the shield barrier segment\nrestriction for this member.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    sValidator('param', type({ shield_information_barrier_segment_restriction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    sValidator('param', type({ shield_information_barrier_segment_restriction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
