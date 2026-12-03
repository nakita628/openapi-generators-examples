import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteglobalclusterModel = {
  GET_DeleteGlobalClusterQuery: t.Object({
    GlobalClusterIdentifier: t.String({
      pattern: '[A-Za-z][0-9A-Za-z-:._]*',
      minLength: 1,
      maxLength: 255,
    }),
    Action: t.Literal('DeleteGlobalCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteGlobalClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteGlobalClusterQuery: t.Object({
    Action: t.Literal('DeleteGlobalCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteGlobalClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteglobalclusterModel = {
  [k in keyof typeof ActionDeleteglobalclusterModel]: UnwrapSchema<
    (typeof ActionDeleteglobalclusterModel)[k]
  >
}
