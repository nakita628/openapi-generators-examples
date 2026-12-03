import { t, type UnwrapSchema } from 'elysia'

export const GetreplicationconfigurationModel = {
  GetReplicationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetReplicationConfigurationBody: t.Object({
    sourceServerID: t.String({
      pattern: '^s-[0-9a-zA-Z]{17}$',
      minLength: 19,
      maxLength: 19,
      description: 'Request to get Replication Configuration by Source Server ID.',
    }),
  }),
} as const

export type GetreplicationconfigurationModel = {
  [k in keyof typeof GetreplicationconfigurationModel]: UnwrapSchema<
    (typeof GetreplicationconfigurationModel)[k]
  >
}
