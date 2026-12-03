import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ShieldInformationBarrierBaseSchema, UserBaseSchema } from '../components'

export const shieldInformationBarrierSegmentMembersHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_members',
    sValidator(
      'query',
      z.object({
        shield_information_barrier_segment_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barrier_segment_members',
    sValidator(
      'json',
      z.object({
        shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
        shield_information_barrier_segment: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID reference of the\nrequesting shield information barrier segment.',
                examples: ['432554'],
              })
              .exactOptional(),
            type: z
              .literal('shield_information_barrier_segment')
              .meta({
                description: 'The type of the shield barrier segment for this member.',
                examples: ['shield_information_barrier_segment'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The `type` and `id` of the\nrequested shield information barrier segment.',
          }),
        type: z
          .literal('shield_information_barrier_segment_member')
          .meta({
            description: '-| A type of the shield barrier segment member.',
            examples: ['shield_information_barrier_segment_member'],
          })
          .exactOptional(),
        user: z.intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description:
                'The `type` and `id` of the requested shield information barrier segment Member.',
            }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    sValidator('param', z.object({ shield_information_barrier_segment_member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    sValidator('param', z.object({ shield_information_barrier_segment_member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
