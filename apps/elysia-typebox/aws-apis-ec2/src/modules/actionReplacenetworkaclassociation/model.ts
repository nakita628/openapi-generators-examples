import { t, type UnwrapSchema } from 'elysia'

export const ActionReplacenetworkaclassociationModel = {
  GET_ReplaceNetworkAclAssociationQuery: t.Object({
    AssociationId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    NetworkAclId: t.String(),
    Action: t.Literal('ReplaceNetworkAclAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ReplaceNetworkAclAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReplaceNetworkAclAssociationQuery: t.Object({
    Action: t.Literal('ReplaceNetworkAclAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ReplaceNetworkAclAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReplacenetworkaclassociationModel = {
  [k in keyof typeof ActionReplacenetworkaclassociationModel]: UnwrapSchema<
    (typeof ActionReplacenetworkaclassociationModel)[k]
  >
}
