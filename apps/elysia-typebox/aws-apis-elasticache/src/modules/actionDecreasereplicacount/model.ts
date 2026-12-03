import { t, type UnwrapSchema } from 'elysia'
import { ConfigureShardSchema } from '../../components/schemas'

export const ActionDecreasereplicacountModel = {
  GET_DecreaseReplicaCountQuery: t.Object({
    ReplicationGroupId: t.String(),
    NewReplicaCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ReplicaConfiguration: t.Optional(t.Array(t.Intersect([ConfigureShardSchema, t.Unknown()]))),
    ReplicasToRemove: t.Optional(t.Array(t.String())),
    ApplyImmediately: t.Boolean(),
    Action: t.Literal('DecreaseReplicaCount'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DecreaseReplicaCountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DecreaseReplicaCountQuery: t.Object({
    Action: t.Literal('DecreaseReplicaCount'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DecreaseReplicaCountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDecreasereplicacountModel = {
  [k in keyof typeof ActionDecreasereplicacountModel]: UnwrapSchema<
    (typeof ActionDecreasereplicacountModel)[k]
  >
}
