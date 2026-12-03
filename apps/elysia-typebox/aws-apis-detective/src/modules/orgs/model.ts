import { t, type UnwrapSchema } from 'elysia'

export const OrgsModel = {
  DescribeOrganizationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeOrganizationConfigurationBody: t.Object({
    GraphArn: t.String({
      pattern: '^arn:aws[-\\w]{0,10}?:detective:[-\\w]{2,20}?:\\d{12}?:graph:[abcdef\\d]{32}?$',
      description: 'The ARN of the organization behavior graph.',
    }),
  }),
  DisableOrganizationAdminAccountHeaders: t.Object({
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
    AccountId: t.String({
      pattern: '^[0-9]+$',
      minLength: 12,
      maxLength: 12,
      description:
        'The Amazon Web Services account identifier of the account to designate as the Detective administrator account for the organization.',
    }),
  }),
  ListOrganizationAdminAccountsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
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
  ListOrganizationAdminAccountsBody: t.Object({
    NextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 200,
        description: 'The maximum number of results to return.',
      }),
    ),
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
    GraphArn: t.String({
      pattern: '^arn:aws[-\\w]{0,10}?:detective:[-\\w]{2,20}?:\\d{12}?:graph:[abcdef\\d]{32}?$',
      description: 'The ARN of the organization behavior graph.',
    }),
    AutoEnable: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
      }),
    ),
  }),
} as const

export type OrgsModel = { [k in keyof typeof OrgsModel]: UnwrapSchema<(typeof OrgsModel)[k]> }
