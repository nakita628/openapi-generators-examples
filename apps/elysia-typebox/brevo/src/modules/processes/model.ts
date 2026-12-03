import { t, type UnwrapSchema } from 'elysia'

export const ProcessesModel = {
  getProcessesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 50, default: 10 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getProcessesResponse200: t.Object({
    count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 198,
      description: 'Total number of processes available on your account',
    }),
    processes: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 217,
          description: 'Unique identifier of the process',
        }),
        name: t.UnionEnum(
          [
            'IMPORTUSER',
            'SEARCH_EXPORT_USERS',
            'TRANS-CALC',
            'TRANS-GLOBAL-CALC',
            'CAMPAIGN_PROCESSING',
            'LIST_EXPORT',
            'CONTACT_EXPORT',
          ],
          { example: 'IMPORTUSER', description: 'Name/type of the process', default: undefined },
        ),
        status: t.UnionEnum(['queued', 'processing', 'completed', 'failed', 'cancelled'], {
          example: 'completed',
          description: 'Current status of the process',
          default: undefined,
        }),
        info: t.Optional(
          t.Object(
            {
              import: t.Optional(
                t.Object(
                  {
                    invalid_emails: t.Optional(
                      t.Union([
                        t.String({
                          description:
                            'URL to CSV file containing invalid email addresses, or null if none',
                        }),
                        t.Null(),
                      ]),
                    ),
                    duplicate_contact_id: t.Optional(
                      t.Union([
                        t.String({
                          description:
                            'URL to CSV file containing duplicate contact IDs, or null if none',
                        }),
                        t.Null(),
                      ]),
                    ),
                    duplicate_ext_id: t.Optional(
                      t.Union([
                        t.String({
                          description:
                            'URL to CSV file containing duplicate external IDs, or null if none',
                        }),
                        t.Null(),
                      ]),
                    ),
                    duplicate_email_id: t.Optional(
                      t.Union([
                        t.String({
                          description:
                            'URL to CSV file containing duplicate email IDs, or null if none',
                        }),
                        t.Null(),
                      ]),
                    ),
                    duplicate_phone_id: t.Optional(
                      t.Union([
                        t.String({
                          description:
                            'URL to CSV file containing duplicate phone numbers, or null if none',
                        }),
                        t.Null(),
                      ]),
                    ),
                    duplicate_whatsapp_id: t.Optional(
                      t.Union([
                        t.String({
                          description:
                            'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                        }),
                        t.Null(),
                      ]),
                    ),
                    duplicate_landline_number_id: t.Optional(
                      t.Union([
                        t.String({
                          description:
                            'URL to CSV file containing duplicate landline numbers, or null if none',
                        }),
                        t.Null(),
                      ]),
                    ),
                  },
                  { description: 'Import process details with URLs to CSV reports' },
                ),
              ),
            },
            {
              description:
                'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
            },
          ),
        ),
        export_url: t.Optional(
          t.String({
            format: 'url',
            example:
              'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
            description:
              'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
          }),
        ),
      }),
      { description: 'List of background processes on your account' },
    ),
  }),
  getProcessesResponse400: t.Object({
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
  getProcessParams: t.Object({
    processId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProcessResponse200: t.Object({
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 217,
      description: 'Unique identifier of the process',
    }),
    name: t.UnionEnum(
      [
        'IMPORTUSER',
        'SEARCH_EXPORT_USERS',
        'TRANS-CALC',
        'TRANS-GLOBAL-CALC',
        'CAMPAIGN_PROCESSING',
        'LIST_EXPORT',
        'CONTACT_EXPORT',
      ],
      { example: 'IMPORTUSER', description: 'Name/type of the process', default: undefined },
    ),
    status: t.UnionEnum(['queued', 'processing', 'completed', 'failed', 'cancelled'], {
      example: 'completed',
      description: 'Current status of the process',
      default: undefined,
    }),
    info: t.Optional(
      t.Object(
        {
          import: t.Optional(
            t.Object(
              {
                invalid_emails: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'URL to CSV file containing invalid email addresses, or null if none',
                    }),
                    t.Null(),
                  ]),
                ),
                duplicate_contact_id: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'URL to CSV file containing duplicate contact IDs, or null if none',
                    }),
                    t.Null(),
                  ]),
                ),
                duplicate_ext_id: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'URL to CSV file containing duplicate external IDs, or null if none',
                    }),
                    t.Null(),
                  ]),
                ),
                duplicate_email_id: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'URL to CSV file containing duplicate email IDs, or null if none',
                    }),
                    t.Null(),
                  ]),
                ),
                duplicate_phone_id: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'URL to CSV file containing duplicate phone numbers, or null if none',
                    }),
                    t.Null(),
                  ]),
                ),
                duplicate_whatsapp_id: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                    }),
                    t.Null(),
                  ]),
                ),
                duplicate_landline_number_id: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'URL to CSV file containing duplicate landline numbers, or null if none',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'Import process details with URLs to CSV reports' },
            ),
          ),
        },
        {
          description:
            'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
        },
      ),
    ),
    export_url: t.Optional(
      t.String({
        format: 'url',
        example:
          'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
        description:
          'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
      }),
    ),
  }),
  getProcessResponse400: t.Object({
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

export type ProcessesModel = {
  [k in keyof typeof ProcessesModel]: UnwrapSchema<(typeof ProcessesModel)[k]>
}
