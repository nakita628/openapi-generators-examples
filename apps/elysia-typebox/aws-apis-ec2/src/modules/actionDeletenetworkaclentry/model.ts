import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletenetworkaclentryModel = {
  GET_DeleteNetworkAclEntryQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Egress: t.Boolean(),
    NetworkAclId: t.String(),
    RuleNumber: t.Integer({ maximum: 9007199254740991 }),
    Action: t.Literal('DeleteNetworkAclEntry'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteNetworkAclEntryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteNetworkAclEntryQuery: t.Object({
    Action: t.Literal('DeleteNetworkAclEntry'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteNetworkAclEntryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletenetworkaclentryModel = {
  [k in keyof typeof ActionDeletenetworkaclentryModel]: UnwrapSchema<
    (typeof ActionDeletenetworkaclentryModel)[k]
  >
}
