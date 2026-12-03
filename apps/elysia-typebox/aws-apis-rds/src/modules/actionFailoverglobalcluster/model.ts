import { t, type UnwrapSchema } from 'elysia'

export const ActionFailoverglobalclusterModel = {
  GET_FailoverGlobalClusterQuery: t.Object({
    GlobalClusterIdentifier: t.String({
      pattern: '[A-Za-z][0-9A-Za-z-:._]*',
      minLength: 1,
      maxLength: 255,
    }),
    TargetDbClusterIdentifier: t.String({
      pattern: '[A-Za-z][0-9A-Za-z-:._]*',
      minLength: 1,
      maxLength: 255,
    }),
    Action: t.Literal('FailoverGlobalCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_FailoverGlobalClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_FailoverGlobalClusterQuery: t.Object({
    Action: t.Literal('FailoverGlobalCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_FailoverGlobalClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionFailoverglobalclusterModel = {
  [k in keyof typeof ActionFailoverglobalclusterModel]: UnwrapSchema<
    (typeof ActionFailoverglobalclusterModel)[k]
  >
}
