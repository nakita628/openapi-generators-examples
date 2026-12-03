import { t, type UnwrapSchema } from 'elysia'

export const AdminAdminaccountidModel = {
  DisableOrganizationAdminAccountQuery: t.Object({ adminAccountId: t.String() }),
  DisableOrganizationAdminAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AdminAdminaccountidModel = {
  [k in keyof typeof AdminAdminaccountidModel]: UnwrapSchema<(typeof AdminAdminaccountidModel)[k]>
}
