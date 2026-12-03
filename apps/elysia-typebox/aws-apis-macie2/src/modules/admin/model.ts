import { t, type UnwrapSchema } from 'elysia'

export const AdminModel = {
  DescribeOrganizationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateOrganizationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateOrganizationConfigurationBody: t.Object({
    autoEnable: t.Boolean({
      description:
        'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
    }),
  }),
  ListOrganizationAdminAccountsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    nextToken: t.Optional(t.String()),
  }),
  ListOrganizationAdminAccountsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  EnableOrganizationAdminAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  EnableOrganizationAdminAccountBody: t.Object({
    adminAccountId: t.String({
      description:
        'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
    }),
    clientToken: t.Optional(
      t.String({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
    ),
  }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
