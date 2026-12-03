import { t, type UnwrapSchema } from 'elysia'

export const ActionStartactivitystreamModel = {
  GET_StartActivityStreamQuery: t.Object({
    ResourceArn: t.String(),
    Mode: t.UnionEnum(['sync', 'async'], { default: undefined }),
    KmsKeyId: t.String(),
    ApplyImmediately: t.Optional(t.Boolean()),
    EngineNativeAuditFieldsIncluded: t.Optional(t.Boolean()),
    Action: t.Literal('StartActivityStream'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_StartActivityStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartActivityStreamQuery: t.Object({
    Action: t.Literal('StartActivityStream'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_StartActivityStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartactivitystreamModel = {
  [k in keyof typeof ActionStartactivitystreamModel]: UnwrapSchema<
    (typeof ActionStartactivitystreamModel)[k]
  >
}
