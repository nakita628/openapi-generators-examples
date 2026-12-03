import { t, type UnwrapSchema } from 'elysia'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  UserBaseSchema,
} from '../../components/schemas'

export const ShieldInformationBarrierSegmentMembersModel = {
  get_shield_information_barrier_segment_membersQuery: t.Object({
    shield_information_barrier_segment_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_shield_information_barrier_segment_membersResponse200: t.Object({
    entries: t.Optional(t.Array(ShieldInformationBarrierSegmentMemberSchema)),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that value\nexceeded the maximum value\nallowed. The maximum value varies by API.',
      }),
    ),
    next_marker: t.Optional(
      t.String({
        example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
        description: 'The marker for the start of the next page of results.',
      }),
    ),
  }),
  post_shield_information_barrier_segment_membersBody: t.Object({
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
    type: t.Optional(
      t.Literal('shield_information_barrier_segment_member', {
        example: 'shield_information_barrier_segment_member',
        description: '-| A type of the shield barrier segment member.',
      }),
    ),
    user: t.Intersect([UserBaseSchema, t.Unknown()]),
  }),
  get_shield_information_barrier_segment_members_idParams: t.Object({
    shield_information_barrier_segment_member_id: t.String(),
  }),
  delete_shield_information_barrier_segment_members_idParams: t.Object({
    shield_information_barrier_segment_member_id: t.String(),
  }),
} as const

export type ShieldInformationBarrierSegmentMembersModel = {
  [k in keyof typeof ShieldInformationBarrierSegmentMembersModel]: UnwrapSchema<
    (typeof ShieldInformationBarrierSegmentMembersModel)[k]
  >
}
