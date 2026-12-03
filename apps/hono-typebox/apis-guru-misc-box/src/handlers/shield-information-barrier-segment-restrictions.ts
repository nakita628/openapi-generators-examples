import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ShieldInformationBarrierBaseSchema } from '../components'

export const shieldInformationBarrierSegmentRestrictionsHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_restrictions',
    tbValidator(
      'query',
      Type.Object({
        shield_information_barrier_segment_id: Type.String(),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barrier_segment_restrictions',
    tbValidator(
      'json',
      Type.Object({
        restricted_segment: Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description:
                  'The ID reference of the restricted\nshield information barrier segment.',
                examples: ['1910967'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('shield_information_barrier_segment', {
                description: 'The type of the restricted shield\ninformation barrier segment.',
                examples: ['shield_information_barrier_segment'],
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the restricted\nshield information barrier segment.',
          },
        ),
        shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema),
        shield_information_barrier_segment: Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description:
                  'The ID reference of the requesting\nshield information barrier segment.',
                examples: ['1910967'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('shield_information_barrier_segment', {
                description: 'The type of the shield barrier segment for this member.',
                examples: ['shield_information_barrier_segment'],
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the requested\nshield information barrier segment.',
          },
        ),
        type: Type.Literal('shield_information_barrier_segment_restriction', {
          description: 'The type of the shield barrier segment\nrestriction for this member.',
          examples: ['shield_information_barrier_segment_restriction'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    tbValidator(
      'param',
      Type.Object({ shield_information_barrier_segment_restriction_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    tbValidator(
      'param',
      Type.Object({ shield_information_barrier_segment_restriction_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
