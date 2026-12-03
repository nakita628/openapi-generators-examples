import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ShieldInformationBarrierBaseSchema, UserBaseSchema } from '../components'

export const shieldInformationBarrierSegmentMembersHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_members',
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
    '/shield_information_barrier_segment_members',
    tbValidator(
      'json',
      Type.Object({
        shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema),
        shield_information_barrier_segment: Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description:
                  'The ID reference of the\nrequesting shield information barrier segment.',
                examples: ['432554'],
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
              'The `type` and `id` of the\nrequested shield information barrier segment.',
          },
        ),
        type: Type.Optional(
          Type.Literal('shield_information_barrier_segment_member', {
            description: '-| A type of the shield barrier segment member.',
            examples: ['shield_information_barrier_segment_member'],
          }),
        ),
        user: Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description:
              'The `type` and `id` of the requested shield information barrier segment Member.',
          }),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    tbValidator(
      'param',
      Type.Object({ shield_information_barrier_segment_member_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    tbValidator(
      'param',
      Type.Object({ shield_information_barrier_segment_member_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
