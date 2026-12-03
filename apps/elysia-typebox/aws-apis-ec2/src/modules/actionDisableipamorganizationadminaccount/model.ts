import { t, type UnwrapSchema } from 'elysia'

export const ActionDisableipamorganizationadminaccountModel = {
  GET_DisableIpamOrganizationAdminAccountQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    DelegatedAdminAccountId: t.String(),
    Action: t.Literal('DisableIpamOrganizationAdminAccount'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableIpamOrganizationAdminAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableIpamOrganizationAdminAccountQuery: t.Object({
    Action: t.Literal('DisableIpamOrganizationAdminAccount'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableIpamOrganizationAdminAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisableipamorganizationadminaccountModel = {
  [k in keyof typeof ActionDisableipamorganizationadminaccountModel]: UnwrapSchema<
    (typeof ActionDisableipamorganizationadminaccountModel)[k]
  >
}
