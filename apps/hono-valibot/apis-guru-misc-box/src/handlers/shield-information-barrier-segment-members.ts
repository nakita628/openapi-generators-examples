import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ShieldInformationBarrierBaseSchema, UserBaseSchema } from '../components'

export const shieldInformationBarrierSegmentMembersHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_members',
    sValidator(
      'query',
      v.object({
        shield_information_barrier_segment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barrier_segment_members',
    sValidator(
      'json',
      v.object({
        shield_information_barrier: v.optional(ShieldInformationBarrierBaseSchema),
        shield_information_barrier_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the\nrequesting shield information barrier segment.',
                ),
                v.metadata({ examples: ['432554'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the shield barrier segment for this member.'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the\nrequested shield information barrier segment.',
          ),
        ),
        type: v.optional(
          v.pipe(
            v.literal('shield_information_barrier_segment_member'),
            v.description('-| A type of the shield barrier segment member.'),
            v.metadata({ examples: ['shield_information_barrier_segment_member'] }),
          ),
        ),
        user: v.intersect([
          UserBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'The `type` and `id` of the requested shield information barrier segment Member.',
            ),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    sValidator('param', v.object({ shield_information_barrier_segment_member_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    sValidator('param', v.object({ shield_information_barrier_segment_member_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
