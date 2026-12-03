import { t, type UnwrapSchema } from 'elysia'

export const UpdatedeletionprotectionModel = {
  UpdateDeletionProtectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDeletionProtectionBody: t.Object({
    arn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
      description: 'The Amazon Resource Name (ARN) of the replication set to update.',
    }),
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        description:
          'A token that ensures that the operation is called only once with the specified details.',
      }),
    ),
    deletionProtected: t.Boolean({
      description: 'Specifies if deletion protection is turned on or off in your account. ',
    }),
  }),
} as const

export type UpdatedeletionprotectionModel = {
  [k in keyof typeof UpdatedeletionprotectionModel]: UnwrapSchema<
    (typeof UpdatedeletionprotectionModel)[k]
  >
}
