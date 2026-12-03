import { t, type UnwrapSchema } from 'elysia'
import { UpdateReplicationSetActionSchema } from '../../components/schemas'

export const UpdatereplicationsetModel = {
  UpdateReplicationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateReplicationSetBody: t.Object({
    actions: t.Array(UpdateReplicationSetActionSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'An action to add or delete a Region.',
    }),
    arn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
      description: "The Amazon Resource Name (ARN) of the replication set you're updating.",
    }),
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        description:
          'A token that ensures that the operation is called only once with the specified details.',
      }),
    ),
  }),
} as const

export type UpdatereplicationsetModel = {
  [k in keyof typeof UpdatereplicationsetModel]: UnwrapSchema<(typeof UpdatereplicationsetModel)[k]>
}
