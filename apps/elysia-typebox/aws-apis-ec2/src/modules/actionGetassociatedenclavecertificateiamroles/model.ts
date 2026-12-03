import { t, type UnwrapSchema } from 'elysia'

export const ActionGetassociatedenclavecertificateiamrolesModel = {
  GET_GetAssociatedEnclaveCertificateIamRolesQuery: t.Object({
    CertificateArn: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetAssociatedEnclaveCertificateIamRoles'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetAssociatedEnclaveCertificateIamRolesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetAssociatedEnclaveCertificateIamRolesQuery: t.Object({
    Action: t.Literal('GetAssociatedEnclaveCertificateIamRoles'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetAssociatedEnclaveCertificateIamRolesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetassociatedenclavecertificateiamrolesModel = {
  [k in keyof typeof ActionGetassociatedenclavecertificateiamrolesModel]: UnwrapSchema<
    (typeof ActionGetassociatedenclavecertificateiamrolesModel)[k]
  >
}
