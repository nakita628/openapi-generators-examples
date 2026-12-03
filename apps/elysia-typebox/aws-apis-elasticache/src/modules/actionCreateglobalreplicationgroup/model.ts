import { t, type UnwrapSchema } from 'elysia'

export const ActionCreateglobalreplicationgroupModel = {
  GET_CreateGlobalReplicationGroupQuery: t.Object({
    GlobalReplicationGroupIdSuffix: t.String(),
    GlobalReplicationGroupDescription: t.Optional(t.String()),
    PrimaryReplicationGroupId: t.String(),
    Action: t.Literal('CreateGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_CreateGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateGlobalReplicationGroupQuery: t.Object({
    Action: t.Literal('CreateGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_CreateGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateglobalreplicationgroupModel = {
  [k in keyof typeof ActionCreateglobalreplicationgroupModel]: UnwrapSchema<
    (typeof ActionCreateglobalreplicationgroupModel)[k]
  >
}
