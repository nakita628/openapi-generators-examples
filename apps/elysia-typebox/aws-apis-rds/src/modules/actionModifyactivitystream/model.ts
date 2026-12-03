import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyactivitystreamModel = {
  GET_ModifyActivityStreamQuery: t.Object({
    ResourceArn: t.Optional(t.String()),
    AuditPolicyState: t.Optional(t.UnionEnum(['locked', 'unlocked'], { default: undefined })),
    Action: t.Literal('ModifyActivityStream'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyActivityStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyActivityStreamQuery: t.Object({
    Action: t.Literal('ModifyActivityStream'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyActivityStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyactivitystreamModel = {
  [k in keyof typeof ActionModifyactivitystreamModel]: UnwrapSchema<
    (typeof ActionModifyactivitystreamModel)[k]
  >
}
