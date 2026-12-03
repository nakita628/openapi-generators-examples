import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociateglobalreplicationgroupModel = {
  GET_DisassociateGlobalReplicationGroupQuery: t.Object({
    GlobalReplicationGroupId: t.String(),
    ReplicationGroupId: t.String(),
    ReplicationGroupRegion: t.String(),
    Action: t.Literal('DisassociateGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DisassociateGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateGlobalReplicationGroupQuery: t.Object({
    Action: t.Literal('DisassociateGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DisassociateGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociateglobalreplicationgroupModel = {
  [k in keyof typeof ActionDisassociateglobalreplicationgroupModel]: UnwrapSchema<
    (typeof ActionDisassociateglobalreplicationgroupModel)[k]
  >
}
