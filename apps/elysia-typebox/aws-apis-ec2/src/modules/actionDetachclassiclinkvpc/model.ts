import { t, type UnwrapSchema } from 'elysia'

export const ActionDetachclassiclinkvpcModel = {
  GET_DetachClassicLinkVpcQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceId: t.String(),
    VpcId: t.String(),
    Action: t.Literal('DetachClassicLinkVpc'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DetachClassicLinkVpcHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetachClassicLinkVpcQuery: t.Object({
    Action: t.Literal('DetachClassicLinkVpc'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DetachClassicLinkVpcHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetachclassiclinkvpcModel = {
  [k in keyof typeof ActionDetachclassiclinkvpcModel]: UnwrapSchema<
    (typeof ActionDetachclassiclinkvpcModel)[k]
  >
}
