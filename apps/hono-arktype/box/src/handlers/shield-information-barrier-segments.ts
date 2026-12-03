import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ShieldInformationBarrierBaseSchema } from '../components'

export const shieldInformationBarrierSegmentsHandler = new Hono()
  .get(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    sValidator('param', type({ shield_information_barrier_segment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    sValidator('param', type({ shield_information_barrier_segment_id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .and(/\S+/)
          .describe('The updated name for the shield information barrier segment.'),
        'description?': type('string | null').describe(
          'The updated description for\nthe shield information barrier segment.',
        ),
      }).describe(
        "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    sValidator('param', type({ shield_information_barrier_segment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segments',
    sValidator(
      'query',
      type({
        shield_information_barrier_id: 'string',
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
    '/shield_information_barrier_segments',
    sValidator(
      'json',
      type({
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        name: type('string').describe('Name of the shield information barrier segment.'),
        'description?': type('string').describe(
          'Description of the shield information barrier segment.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
