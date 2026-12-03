import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyclusterdbrevisionModel = {
  GET_ModifyClusterDbRevisionQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    RevisionTarget: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('ModifyClusterDbRevision'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyClusterDbRevisionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyClusterDbRevisionQuery: t.Object({
    Action: t.Literal('ModifyClusterDbRevision'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyClusterDbRevisionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyclusterdbrevisionModel = {
  [k in keyof typeof ActionModifyclusterdbrevisionModel]: UnwrapSchema<
    (typeof ActionModifyclusterdbrevisionModel)[k]
  >
}
