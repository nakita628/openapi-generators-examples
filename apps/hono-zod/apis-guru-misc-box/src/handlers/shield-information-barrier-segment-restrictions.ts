import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ShieldInformationBarrierBaseSchema } from '../components'

export const shieldInformationBarrierSegmentRestrictionsHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_restrictions',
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
    '/shield_information_barrier_segment_restrictions',
    sValidator(
      'json',
      z.object({
        restricted_segment: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID reference of the restricted\nshield information barrier segment.',
                examples: ['1910967'],
              })
              .exactOptional(),
            type: z
              .literal('shield_information_barrier_segment')
              .meta({
                description: 'The type of the restricted shield\ninformation barrier segment.',
                examples: ['shield_information_barrier_segment'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The `type` and `id` of the restricted\nshield information barrier segment.',
          }),
        shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
        shield_information_barrier_segment: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID reference of the requesting\nshield information barrier segment.',
                examples: ['1910967'],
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
              'The `type` and `id` of the requested\nshield information barrier segment.',
          }),
        type: z
          .literal('shield_information_barrier_segment_restriction')
          .meta({
            description: 'The type of the shield barrier segment\nrestriction for this member.',
            examples: ['shield_information_barrier_segment_restriction'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    sValidator(
      'param',
      z.object({ shield_information_barrier_segment_restriction_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    sValidator(
      'param',
      z.object({ shield_information_barrier_segment_restriction_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
