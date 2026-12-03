import { t, type UnwrapSchema } from 'elysia'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
} from '../../components/schemas'

export const ShieldInformationBarrierSegmentRestrictionsModel = {
  get_shield_information_barrier_segment_restrictionsQuery: t.Object({
    shield_information_barrier_segment_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_shield_information_barrier_segment_restrictionsResponse200: t.Object({
    entries: t.Optional(t.Array(ShieldInformationBarrierSegmentRestrictionSchema)),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
      }),
    ),
    next_marker: t.Optional(
      t.String({
        example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
        description: 'The marker for the start of the next page of results.',
      }),
    ),
  }),
  post_shield_information_barrier_segment_restrictionsBody: t.Object({
    restricted_segment: t.Object(
      {
        id: t.Optional(
          t.String({
            example: '1910967',
            description: 'The ID reference of the restricted\nshield information barrier segment.',
          }),
        ),
        type: t.Optional(
          t.Literal('shield_information_barrier_segment', {
            example: 'shield_information_barrier_segment',
            description: 'The type of the restricted shield\ninformation barrier segment.',
          }),
        ),
      },
      { description: 'The `type` and `id` of the restricted\nshield information barrier segment.' },
    ),
    shield_information_barrier: t.Optional(ShieldInformationBarrierBaseSchema),
    shield_information_barrier_segment: t.Object(
      {
        id: t.Optional(
          t.String({
            example: '1910967',
            description: 'The ID reference of the requesting\nshield information barrier segment.',
          }),
        ),
        type: t.Optional(
          t.Literal('shield_information_barrier_segment', {
            example: 'shield_information_barrier_segment',
            description: 'The type of the shield barrier segment for this member.',
          }),
        ),
      },
      { description: 'The `type` and `id` of the requested\nshield information barrier segment.' },
    ),
    type: t.Literal('shield_information_barrier_segment_restriction', {
      example: 'shield_information_barrier_segment_restriction',
      description: 'The type of the shield barrier segment\nrestriction for this member.',
    }),
  }),
  get_shield_information_barrier_segment_restrictions_idParams: t.Object({
    shield_information_barrier_segment_restriction_id: t.String(),
  }),
  delete_shield_information_barrier_segment_restrictions_idParams: t.Object({
    shield_information_barrier_segment_restriction_id: t.String(),
  }),
} as const

export type ShieldInformationBarrierSegmentRestrictionsModel = {
  [k in keyof typeof ShieldInformationBarrierSegmentRestrictionsModel]: UnwrapSchema<
    (typeof ShieldInformationBarrierSegmentRestrictionsModel)[k]
  >
}
