import { t, type UnwrapSchema } from 'elysia'

export const ActionBacktrackdbclusterModel = {
  GET_BacktrackDBClusterQuery: t.Object({
    DBClusterIdentifier: t.String(),
    BacktrackTo: t.Date(),
    Force: t.Optional(t.Boolean()),
    UseEarliestTimeOnPointInTimeUnavailable: t.Optional(t.Boolean()),
    Action: t.Literal('BacktrackDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_BacktrackDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_BacktrackDBClusterQuery: t.Object({
    Action: t.Literal('BacktrackDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_BacktrackDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionBacktrackdbclusterModel = {
  [k in keyof typeof ActionBacktrackdbclusterModel]: UnwrapSchema<
    (typeof ActionBacktrackdbclusterModel)[k]
  >
}
