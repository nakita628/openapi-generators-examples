import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyglobalclusterModel = {
  GET_ModifyGlobalClusterQuery: t.Object({
    GlobalClusterIdentifier: t.String({
      pattern: '[A-Za-z][0-9A-Za-z-:._]*',
      minLength: 1,
      maxLength: 255,
    }),
    NewGlobalClusterIdentifier: t.Optional(
      t.String({ pattern: '[A-Za-z][0-9A-Za-z-:._]*', minLength: 1, maxLength: 255 }),
    ),
    DeletionProtection: t.Optional(t.Boolean()),
    EngineVersion: t.Optional(t.String()),
    AllowMajorVersionUpgrade: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyGlobalCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyGlobalClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyGlobalClusterQuery: t.Object({
    Action: t.Literal('ModifyGlobalCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyGlobalClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyglobalclusterModel = {
  [k in keyof typeof ActionModifyglobalclusterModel]: UnwrapSchema<
    (typeof ActionModifyglobalclusterModel)[k]
  >
}
