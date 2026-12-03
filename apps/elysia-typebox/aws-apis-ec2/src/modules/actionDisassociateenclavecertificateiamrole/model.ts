import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociateenclavecertificateiamroleModel = {
  GET_DisassociateEnclaveCertificateIamRoleQuery: t.Object({
    CertificateArn: t.String(),
    RoleArn: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisassociateEnclaveCertificateIamRole'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisassociateEnclaveCertificateIamRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateEnclaveCertificateIamRoleQuery: t.Object({
    Action: t.Literal('DisassociateEnclaveCertificateIamRole'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisassociateEnclaveCertificateIamRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociateenclavecertificateiamroleModel = {
  [k in keyof typeof ActionDisassociateenclavecertificateiamroleModel]: UnwrapSchema<
    (typeof ActionDisassociateenclavecertificateiamroleModel)[k]
  >
}
