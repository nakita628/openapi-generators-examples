import { t, type UnwrapSchema } from 'elysia'

export const AccountModel = {
  DeregisterAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeregisterOrganizationAdminAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeregisterOrganizationAdminAccountBody: t.Object({
    adminAccountId: t.Optional(
      t.String({
        pattern: '^[0-9]{12}$',
        minLength: 12,
        maxLength: 12,
        description: ' The identifier for the administrator account. ',
      }),
    ),
  }),
  GetAccountStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetOrganizationAdminAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterAccountBody: t.Object({
    kmsKey: t.Optional(
      t.String({
        pattern: '^arn:.*:kms:.*|DEFAULT',
        minLength: 7,
        maxLength: 2048,
        description: ' The KMS key details. ',
      }),
    ),
    delegatedAdminAccount: t.Optional(
      t.String({
        pattern: '^[0-9]{12}$',
        minLength: 12,
        maxLength: 12,
        description: ' The delegated administrator account for Audit Manager. ',
      }),
    ),
  }),
  RegisterOrganizationAdminAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterOrganizationAdminAccountBody: t.Object({
    adminAccountId: t.String({
      pattern: '^[0-9]{12}$',
      minLength: 12,
      maxLength: 12,
      description: ' The identifier for the delegated administrator account. ',
    }),
  }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
