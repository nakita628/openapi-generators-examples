import { t, type UnwrapSchema } from 'elysia'
import { RegionMapInputValueSchema, TagValueSchema } from '../../components/schemas'

export const CreatereplicationsetModel = {
  CreateReplicationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateReplicationSetBody: t.Object({
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        description:
          'A token that ensures that the operation is called only once with the specified details.',
      }),
    ),
    regions: t.Record(t.String(), RegionMapInputValueSchema, {
      minProperties: 1,
      maxProperties: 3,
      description:
        'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'A list of tags to add to the replication set.',
      }),
    ),
  }),
} as const

export type CreatereplicationsetModel = {
  [k in keyof typeof CreatereplicationsetModel]: UnwrapSchema<(typeof CreatereplicationsetModel)[k]>
}
