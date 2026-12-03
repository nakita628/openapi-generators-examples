import { t, type UnwrapSchema } from 'elysia'

export const ActionResizeclusterModel = {
  GET_ResizeClusterQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    ClusterType: t.Optional(t.String({ maxLength: 2147483647 })),
    NodeType: t.Optional(t.String({ maxLength: 2147483647 })),
    NumberOfNodes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Classic: t.Optional(t.Boolean()),
    ReservedNodeId: t.Optional(t.String({ maxLength: 2147483647 })),
    TargetReservedNodeOfferingId: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('ResizeCluster'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ResizeClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResizeClusterQuery: t.Object({
    Action: t.Literal('ResizeCluster'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ResizeClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResizeclusterModel = {
  [k in keyof typeof ActionResizeclusterModel]: UnwrapSchema<(typeof ActionResizeclusterModel)[k]>
}
