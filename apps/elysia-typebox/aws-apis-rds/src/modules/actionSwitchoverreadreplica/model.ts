import { t, type UnwrapSchema } from 'elysia'

export const ActionSwitchoverreadreplicaModel = {
  GET_SwitchoverReadReplicaQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    Action: t.Literal('SwitchoverReadReplica'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_SwitchoverReadReplicaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SwitchoverReadReplicaQuery: t.Object({
    Action: t.Literal('SwitchoverReadReplica'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_SwitchoverReadReplicaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSwitchoverreadreplicaModel = {
  [k in keyof typeof ActionSwitchoverreadreplicaModel]: UnwrapSchema<
    (typeof ActionSwitchoverreadreplicaModel)[k]
  >
}
