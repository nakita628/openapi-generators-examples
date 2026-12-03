import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociateenclavecertificateiamroleModel = {
  GET_AssociateEnclaveCertificateIamRoleQuery: t.Object({
    CertificateArn: t.String(),
    RoleArn: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AssociateEnclaveCertificateIamRole'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateEnclaveCertificateIamRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateEnclaveCertificateIamRoleQuery: t.Object({
    Action: t.Literal('AssociateEnclaveCertificateIamRole'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateEnclaveCertificateIamRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociateenclavecertificateiamroleModel = {
  [k in keyof typeof ActionAssociateenclavecertificateiamroleModel]: UnwrapSchema<
    (typeof ActionAssociateenclavecertificateiamroleModel)[k]
  >
}
