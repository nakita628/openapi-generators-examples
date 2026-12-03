import { t, type UnwrapSchema } from 'elysia'
import { ConfigureShardSchema } from '../../components/schemas'

export const ActionIncreasereplicacountModel = {
  GET_IncreaseReplicaCountQuery: t.Object({
    ReplicationGroupId: t.String(),
    NewReplicaCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ReplicaConfiguration: t.Optional(t.Array(t.Intersect([ConfigureShardSchema, t.Unknown()]))),
    ApplyImmediately: t.Boolean(),
    Action: t.Literal('IncreaseReplicaCount'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_IncreaseReplicaCountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_IncreaseReplicaCountQuery: t.Object({
    Action: t.Literal('IncreaseReplicaCount'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_IncreaseReplicaCountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionIncreasereplicacountModel = {
  [k in keyof typeof ActionIncreasereplicacountModel]: UnwrapSchema<
    (typeof ActionIncreasereplicacountModel)[k]
  >
}
