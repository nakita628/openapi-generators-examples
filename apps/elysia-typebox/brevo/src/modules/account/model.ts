import { t, type UnwrapSchema } from 'elysia'

export const AccountModel = {
  getAccountResponse200: t.Intersect([
    t.Intersect([
      t.Object({
        organization_id: t.String({
          example: '5fa2b8c123456789abcdef01',
          description: 'Unique identifier for the organization',
        }),
        user_id: t.Integer({
          maximum: 9007199254740991,
          example: 1234567,
          description: 'Unique identifier for the user',
        }),
        enterprise: t.Boolean({
          example: false,
          description: 'Indicates if the account has enterprise features',
        }),
        companyName: t.String({
          example: 'Acme Marketing Corp',
          description: 'Name of the company',
        }),
        email: t.String({
          format: 'email',
          example: 'michael.davis@example.com',
          description: 'Login Email',
        }),
        firstName: t.String({ example: 'Michael', description: 'First Name' }),
        lastName: t.String({ example: 'Davis', description: 'Last Name' }),
      }),
      t.Object({
        address: t.Optional(
          t.Object(
            {
              city: t.String({ example: 'New York', description: 'City information' }),
              country: t.String({ example: 'United States', description: 'Country information' }),
              street: t.String({ example: '456 Business Ave', description: 'Street information' }),
              zipCode: t.String({ example: '10001', description: 'Zip Code information' }),
            },
            { description: 'Address informations' },
          ),
        ),
      }),
    ]),
    t.Object({
      marketingAutomation: t.Optional(
        t.Object({
          enabled: t.Boolean({
            example: false,
            description:
              'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
          }),
          key: t.Optional(
            t.String({
              example: 'ma8k2x9v4h7p3d6f1c5e8b2a',
              description: 'Marketing Automation Tracker ID',
            }),
          ),
        }),
      ),
      plan: t.Array(
        t.Object({
          credits: t.Number({
            format: 'float',
            example: 250,
            description: 'Remaining credits of the user',
          }),
          creditsType: t.Literal('sendLimit', {
            example: 'sendLimit',
            description:
              'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
          }),
          endDate: t.Optional(
            t.String({
              example: '1753826567',
              description:
                'Date of the period from which the plan will end\n(Unix timestamp format)',
            }),
          ),
          startDate: t.Optional(
            t.String({
              example: '1751234567',
              description:
                'Date of the period from which the plan will start\n(Unix timestamp format)',
            }),
          ),
          type: t.UnionEnum(['payAsYouGo', 'free', 'subscription', 'sms'], {
            example: 'subscription',
            description: 'Displays the plan type of the user',
            default: undefined,
          }),
        }),
        { description: 'Information about your plans and credits' },
      ),
      planVerticals: t.Optional(
        t.Array(
          t.Object({
            planCategory: t.UnionEnum(['Marketing', 'Chat', 'CRM'], {
              example: 'Marketing',
              description: 'Category of the plan',
              default: undefined,
            }),
            planType: t.String({
              example: 'free',
              description: 'Type of plan within the category',
            }),
            name: t.String({ example: 'Free', description: 'Name of the plan' }),
            status: t.UnionEnum(['active', 'inactive'], {
              example: 'active',
              description: 'Current status of the plan',
              default: undefined,
            }),
            startDate: t.Optional(
              t.String({ example: '1751234567', description: 'Plan start date (Unix timestamp)' }),
            ),
            endDate: t.Optional(
              t.String({ example: '1753826567', description: 'Plan end date (Unix timestamp)' }),
            ),
            users: t.Optional(
              t.Object(
                {
                  purchasedSeats: t.String({
                    example: '1',
                    description: 'Number of purchased user seats',
                  }),
                  usedSeats: t.String({ example: '1', description: 'Number of used user seats' }),
                },
                { description: 'User seat information for the plan' },
              ),
            ),
            credits: t.Optional(
              t.String({
                example: '250',
                description:
                  'Credits allocated for this plan category (optional, may not be present for all plan categories)',
              }),
            ),
          }),
          { description: 'Detailed information about different plan categories' },
        ),
      ),
      relay: t.Object(
        {
          data: t.Object(
            {
              port: t.Integer({
                maximum: 9007199254740991,
                example: 587,
                description: 'Port used for SMTP Relay',
              }),
              relay: t.String({
                example: 'smtp-relay.brevo.com',
                description: 'URL of the SMTP Relay',
              }),
              userName: t.String({
                format: 'email',
                example: 'michael.davis@example.com',
                description: 'Email to use as login on transactional platform',
              }),
            },
            { description: 'Data regarding the transactional email account' },
          ),
          enabled: t.Boolean({
            example: true,
            description:
              'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
          }),
        },
        { description: 'Information about your transactional email account' },
      ),
    }),
  ]),
  getAccountResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
