import { t, type UnwrapSchema } from 'elysia'

export const ActionAttachclassiclinkvpcModel = {
  GET_AttachClassicLinkVpcQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    SecurityGroupId: t.Array(t.String()),
    InstanceId: t.String(),
    VpcId: t.String(),
    Action: t.Literal('AttachClassicLinkVpc'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AttachClassicLinkVpcHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AttachClassicLinkVpcQuery: t.Object({
    Action: t.Literal('AttachClassicLinkVpc'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AttachClassicLinkVpcHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAttachclassiclinkvpcModel = {
  [k in keyof typeof ActionAttachclassiclinkvpcModel]: UnwrapSchema<
    (typeof ActionAttachclassiclinkvpcModel)[k]
  >
}
