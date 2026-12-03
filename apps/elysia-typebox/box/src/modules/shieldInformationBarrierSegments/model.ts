import { t, type UnwrapSchema } from 'elysia'
import { ShieldInformationBarrierBaseSchema } from '../../components/schemas'

export const ShieldInformationBarrierSegmentsModel = {
  get_shield_information_barrier_segments_idParams: t.Object({
    shield_information_barrier_segment_id: t.String(),
  }),
  put_shield_information_barrier_segments_idParams: t.Object({
    shield_information_barrier_segment_id: t.String(),
  }),
  put_shield_information_barrier_segments_idBody: t.Object(
    {
      name: t.Optional(
        t.String({
          pattern: '\\S+',
          example: 'Investment Banking',
          description: 'The updated name for the shield information barrier segment.',
        }),
      ),
      description: t.Optional(
        t.Union([
          t.String({
            example:
              "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
            description: 'The updated description for\nthe shield information barrier segment.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
    },
  ),
  delete_shield_information_barrier_segments_idParams: t.Object({
    shield_information_barrier_segment_id: t.String(),
  }),
  get_shield_information_barrier_segmentsQuery: t.Object({
    shield_information_barrier_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  post_shield_information_barrier_segmentsBody: t.Object({
    shield_information_barrier: ShieldInformationBarrierBaseSchema,
    name: t.String({
      example: 'Investment Banking',
      description: 'Name of the shield information barrier segment.',
    }),
    description: t.Optional(
      t.String({
        example:
          "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
        description: 'Description of the shield information barrier segment.',
      }),
    ),
  }),
} as const

export type ShieldInformationBarrierSegmentsModel = {
  [k in keyof typeof ShieldInformationBarrierSegmentsModel]: UnwrapSchema<
    (typeof ShieldInformationBarrierSegmentsModel)[k]
  >
}
