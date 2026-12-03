import { t, type UnwrapSchema } from 'elysia'

export const ActionCreateglobalclusterModel = {
  GET_CreateGlobalClusterQuery: t.Object({
    GlobalClusterIdentifier: t.String({
      pattern: '[A-Za-z][0-9A-Za-z-:._]*',
      minLength: 1,
      maxLength: 255,
    }),
    SourceDBClusterIdentifier: t.Optional(t.String()),
    Engine: t.Optional(t.String()),
    EngineVersion: t.Optional(t.String()),
    DeletionProtection: t.Optional(t.Boolean()),
    DatabaseName: t.Optional(t.String()),
    StorageEncrypted: t.Optional(t.Boolean()),
    Action: t.Literal('CreateGlobalCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CreateGlobalClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateGlobalClusterQuery: t.Object({
    Action: t.Literal('CreateGlobalCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CreateGlobalClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateglobalclusterModel = {
  [k in keyof typeof ActionCreateglobalclusterModel]: UnwrapSchema<
    (typeof ActionCreateglobalclusterModel)[k]
  >
}
