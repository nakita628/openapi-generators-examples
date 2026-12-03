import { t, type UnwrapSchema } from 'elysia'

export const ActionFailoverglobalreplicationgroupModel = {
  GET_FailoverGlobalReplicationGroupQuery: t.Object({
    GlobalReplicationGroupId: t.String(),
    PrimaryRegion: t.String(),
    PrimaryReplicationGroupId: t.String(),
    Action: t.Literal('FailoverGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_FailoverGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_FailoverGlobalReplicationGroupQuery: t.Object({
    Action: t.Literal('FailoverGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_FailoverGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionFailoverglobalreplicationgroupModel = {
  [k in keyof typeof ActionFailoverglobalreplicationgroupModel]: UnwrapSchema<
    (typeof ActionFailoverglobalreplicationgroupModel)[k]
  >
}
