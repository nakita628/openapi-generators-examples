import { t, type UnwrapSchema } from 'elysia'

export const UpdatesourceserverreplicationtypeModel = {
  UpdateSourceServerReplicationTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSourceServerReplicationTypeBody: t.Object({
    replicationType: t.UnionEnum(['AGENT_BASED', 'SNAPSHOT_SHIPPING'], {
      description: 'Replication type to which to update source server.',
      default: undefined,
    }),
    sourceServerID: t.String({
      pattern: '^s-[0-9a-zA-Z]{17}$',
      minLength: 19,
      maxLength: 19,
      description: 'ID of source server on which to update replication type.',
    }),
  }),
} as const

export type UpdatesourceserverreplicationtypeModel = {
  [k in keyof typeof UpdatesourceserverreplicationtypeModel]: UnwrapSchema<
    (typeof UpdatesourceserverreplicationtypeModel)[k]
  >
}
