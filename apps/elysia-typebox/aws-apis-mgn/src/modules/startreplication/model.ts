import { t, type UnwrapSchema } from 'elysia'

export const StartreplicationModel = {
  StartReplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartReplicationBody: t.Object({
    sourceServerID: t.String({
      pattern: '^s-[0-9a-zA-Z]{17}$',
      minLength: 19,
      maxLength: 19,
      description: 'ID of source server on which to start replication.',
    }),
  }),
} as const

export type StartreplicationModel = {
  [k in keyof typeof StartreplicationModel]: UnwrapSchema<(typeof StartreplicationModel)[k]>
}
