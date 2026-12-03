import { t, type UnwrapSchema } from 'elysia'

export const ActionRemovefromglobalclusterModel = {
  GET_RemoveFromGlobalClusterQuery: t.Object({
    GlobalClusterIdentifier: t.Optional(t.String()),
    DbClusterIdentifier: t.Optional(t.String()),
    Action: t.Literal('RemoveFromGlobalCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RemoveFromGlobalClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RemoveFromGlobalClusterQuery: t.Object({
    Action: t.Literal('RemoveFromGlobalCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RemoveFromGlobalClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRemovefromglobalclusterModel = {
  [k in keyof typeof ActionRemovefromglobalclusterModel]: UnwrapSchema<
    (typeof ActionRemovefromglobalclusterModel)[k]
  >
}
