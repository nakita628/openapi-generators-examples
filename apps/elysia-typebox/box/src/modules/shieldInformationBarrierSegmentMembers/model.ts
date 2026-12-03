import { t, type UnwrapSchema } from 'elysia'
import { ShieldInformationBarrierBaseSchema, UserBaseSchema } from '../../components/schemas'

export const ShieldInformationBarrierSegmentMembersModel = {
  get_shield_information_barrier_segment_members_idParams: t.Object({
    shield_information_barrier_segment_member_id: t.String(),
  }),
  delete_shield_information_barrier_segment_members_idParams: t.Object({
    shield_information_barrier_segment_member_id: t.String(),
  }),
  get_shield_information_barrier_segment_membersQuery: t.Object({
    shield_information_barrier_segment_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  post_shield_information_barrier_segment_membersBody: t.Object({
    type: t.Optional(
      t.Literal('shield_information_barrier_segment_member', {
        example: 'shield_information_barrier_segment_member',
        description: 'A type of the shield barrier segment member.',
      }),
    ),
    shield_information_barrier: t.Optional(ShieldInformationBarrierBaseSchema),
    shield_information_barrier_segment: t.Object(
      {
        id: t.Optional(
          t.String({
            example: '432554',
            description: 'The ID reference of the\nrequesting shield information barrier segment.',
          }),
        ),
        type: t.Optional(
          t.Literal('shield_information_barrier_segment', {
            example: 'shield_information_barrier_segment',
            description: 'The type of the shield barrier segment for this member.',
          }),
        ),
      },
      { description: 'The `type` and `id` of the\nrequested shield information barrier segment.' },
    ),
    user: UserBaseSchema,
  }),
} as const

export type ShieldInformationBarrierSegmentMembersModel = {
  [k in keyof typeof ShieldInformationBarrierSegmentMembersModel]: UnwrapSchema<
    (typeof ShieldInformationBarrierSegmentMembersModel)[k]
  >
}
