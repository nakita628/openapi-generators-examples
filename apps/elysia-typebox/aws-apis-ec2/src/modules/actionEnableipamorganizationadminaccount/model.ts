import { t, type UnwrapSchema } from 'elysia'

export const ActionEnableipamorganizationadminaccountModel = {
  GET_EnableIpamOrganizationAdminAccountQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    DelegatedAdminAccountId: t.String(),
    Action: t.Literal('EnableIpamOrganizationAdminAccount'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_EnableIpamOrganizationAdminAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableIpamOrganizationAdminAccountQuery: t.Object({
    Action: t.Literal('EnableIpamOrganizationAdminAccount'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_EnableIpamOrganizationAdminAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnableipamorganizationadminaccountModel = {
  [k in keyof typeof ActionEnableipamorganizationadminaccountModel]: UnwrapSchema<
    (typeof ActionEnableipamorganizationadminaccountModel)[k]
  >
}
