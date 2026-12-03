import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletenetworkaclModel = {
  GET_DeleteNetworkAclQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    NetworkAclId: t.String(),
    Action: t.Literal('DeleteNetworkAcl'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteNetworkAclHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteNetworkAclQuery: t.Object({
    Action: t.Literal('DeleteNetworkAcl'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteNetworkAclHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletenetworkaclModel = {
  [k in keyof typeof ActionDeletenetworkaclModel]: UnwrapSchema<
    (typeof ActionDeletenetworkaclModel)[k]
  >
}
