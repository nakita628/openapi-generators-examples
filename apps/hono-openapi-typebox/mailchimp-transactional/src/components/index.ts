import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ApiKeySchema = Type.Object(
  {
    key: Type.String({
      description: 'A valid Mandrill API key',
      examples: ['ONzNrsmbtNXoIKyfPmjnig'],
    }),
  },
  {
    ref: 'ApiKey',
    additionalProperties: false,
    description: 'API key field included in request bodies.',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig' }],
  },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const ErrorSchema = Type.Object(
  {
    status: Type.String({ description: 'Status of the response, typically "error"' }),
    code: Type.Integer({ description: 'Numeric error code' }),
    name: Type.String({ description: 'Machine-friendly error name' }),
    message: Type.String({ description: 'Human-readable error message' }),
  },
  {
    ref: 'Error',
    additionalProperties: false,
    description: 'Standard error payload returned on API errors.',
    examples: [
      {
        status: 'error',
        code: -100,
        name: 'GeneralError',
        message: 'An unknown error occurred processing your request. Please try again later.',
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const ExportNotFoundErrorSchema = ErrorSchema

export type ExportNotFoundError = Static<typeof ExportNotFoundErrorSchema>

export const IPInvalidCustomDnsErrorSchema = ErrorSchema

export type IPInvalidCustomDnsError = Static<typeof IPInvalidCustomDnsErrorSchema>

export const IPInvalidDeletePoolErrorSchema = ErrorSchema

export type IPInvalidDeletePoolError = Static<typeof IPInvalidDeletePoolErrorSchema>

export const IPInvalidEmptyDefaultPoolErrorSchema = ErrorSchema

export type IPInvalidEmptyDefaultPoolError = Static<typeof IPInvalidEmptyDefaultPoolErrorSchema>

export const IPNotFoundErrorSchema = ErrorSchema

export type IPNotFoundError = Static<typeof IPNotFoundErrorSchema>

export const IPOrPoolNotFoundErrorSchema = ErrorSchema

export type IPOrPoolNotFoundError = Static<typeof IPOrPoolNotFoundErrorSchema>

export const IPPoolNotFoundErrorSchema = ErrorSchema

export type IPPoolNotFoundError = Static<typeof IPPoolNotFoundErrorSchema>

export const InboundDomainNotFoundErrorSchema = ErrorSchema

export type InboundDomainNotFoundError = Static<typeof InboundDomainNotFoundErrorSchema>

export const InboundRouteNotFoundErrorSchema = ErrorSchema

export type InboundRouteNotFoundError = Static<typeof InboundRouteNotFoundErrorSchema>

export const InvalidKeyErrorSchema = Type.Intersect(
  [
    ErrorSchema,
    Type.Object({
      name: Type.Optional(Type.Literal('Invalid_Key')),
      code: Type.Optional(Type.Literal(401)),
    }),
  ],
  {
    ref: 'InvalidKeyError',
    description: 'The provided API key is not valid or is missing.',
    examples: [{ status: 'error', code: 401, name: 'Invalid_Key', message: 'Invalid API key' }],
  },
)

export type InvalidKeyError = Static<typeof InvalidKeyErrorSchema>

export const MctemplateInvalidVersionErrorSchema = ErrorSchema

export type MctemplateInvalidVersionError = Static<typeof MctemplateInvalidVersionErrorSchema>

export const MctemplateNotFoundErrorSchema = ErrorSchema

export type MctemplateNotFoundError = Static<typeof MctemplateNotFoundErrorSchema>

export const MessageNotFoundErrorSchema = ErrorSchema

export type MessageNotFoundError = Static<typeof MessageNotFoundErrorSchema>

export const MessageServiceUnavailableErrorSchema = ErrorSchema

export type MessageServiceUnavailableError = Static<typeof MessageServiceUnavailableErrorSchema>

export const MessageSmsSubaccountNotFoundErrorSchema = ErrorSchema

export type MessageSmsSubaccountNotFoundError = Static<
  typeof MessageSmsSubaccountNotFoundErrorSchema
>

export const MessageSubaccountNotFoundErrorSchema = ErrorSchema

export type MessageSubaccountNotFoundError = Static<typeof MessageSubaccountNotFoundErrorSchema>

export const MessageTemplateOrSubaccountNotFoundErrorSchema = ErrorSchema

export type MessageTemplateOrSubaccountNotFoundError = Static<
  typeof MessageTemplateOrSubaccountNotFoundErrorSchema
>

export const MetadataNotFoundErrorSchema = ErrorSchema

export type MetadataNotFoundError = Static<typeof MetadataNotFoundErrorSchema>

export const PaymentRequiredErrorSchema = Type.Intersect(
  [
    ErrorSchema,
    Type.Object({
      name: Type.Optional(Type.Literal('PaymentRequired')),
      code: Type.Optional(Type.Literal(10)),
    }),
  ],
  {
    ref: 'PaymentRequiredError',
    description:
      'The account does not have the required paid plan or billing status to perform this action.',
    examples: [
      {
        status: 'error',
        code: 10,
        name: 'PaymentRequired',
        message: 'Email scheduling is only available for accounts with a positive balance.',
      },
    ],
  },
)

export type PaymentRequiredError = Static<typeof PaymentRequiredErrorSchema>

export const RejectEmailNotFoundErrorSchema = ErrorSchema

export type RejectEmailNotFoundError = Static<typeof RejectEmailNotFoundErrorSchema>

export const RejectPhoneNotFoundErrorSchema = ErrorSchema

export type RejectPhoneNotFoundError = Static<typeof RejectPhoneNotFoundErrorSchema>

export const RejectSubaccountNotFoundErrorSchema = ErrorSchema

export type RejectSubaccountNotFoundError = Static<typeof RejectSubaccountNotFoundErrorSchema>

export const RequestLimitExceededErrorSchema = Type.Intersect(
  [
    ErrorSchema,
    Type.Object({
      name: Type.Optional(Type.Literal('RequestLimitExceeded')),
      code: Type.Optional(Type.Literal(429)),
    }),
  ],
  {
    ref: 'RequestLimitExceededError',
    description: 'The request has been rate-limited. Slow down and retry after a brief delay.',
    examples: [
      {
        status: 'error',
        code: 429,
        name: 'RequestLimitExceeded',
        message: 'Too Many Requests attempted recently',
      },
    ],
  },
)

export type RequestLimitExceededError = Static<typeof RequestLimitExceededErrorSchema>

export const SenderCannotDeleteVerifiedErrorSchema = ErrorSchema

export type SenderCannotDeleteVerifiedError = Static<typeof SenderCannotDeleteVerifiedErrorSchema>

export const SenderDomainNotFoundErrorSchema = ErrorSchema

export type SenderDomainNotFoundError = Static<typeof SenderDomainNotFoundErrorSchema>

export const SenderNotFoundErrorSchema = ErrorSchema

export type SenderNotFoundError = Static<typeof SenderNotFoundErrorSchema>

export const ServerErrorSchema = ErrorSchema

export type ServerError = Static<typeof ServerErrorSchema>

export const SubaccountNotFoundErrorSchema = ErrorSchema

export type SubaccountNotFoundError = Static<typeof SubaccountNotFoundErrorSchema>

export const TagInvalidNameErrorSchema = ErrorSchema

export type TagInvalidNameError = Static<typeof TagInvalidNameErrorSchema>

export const TemplateInvalidDataErrorSchema = ErrorSchema

export type TemplateInvalidDataError = Static<typeof TemplateInvalidDataErrorSchema>

export const TemplateNotFoundErrorSchema = ErrorSchema

export type TemplateNotFoundError = Static<typeof TemplateNotFoundErrorSchema>

export const UrlCannotDeleteVerifiedErrorSchema = ErrorSchema

export type UrlCannotDeleteVerifiedError = Static<typeof UrlCannotDeleteVerifiedErrorSchema>

export const UrlInvalidDomainErrorSchema = ErrorSchema

export type UrlInvalidDomainError = Static<typeof UrlInvalidDomainErrorSchema>

export const UrlNotFoundErrorSchema = ErrorSchema

export type UrlNotFoundError = Static<typeof UrlNotFoundErrorSchema>

export const ValidationErrorSchema = Type.Intersect(
  [ErrorSchema, Type.Object({ name: Type.Optional(Type.Literal('ValidationError')) })],
  {
    ref: 'ValidationError',
    description: 'One or more request parameters failed validation.',
    examples: [
      {
        status: 'error',
        code: -2,
        name: 'ValidationError',
        message: 'Validation error: {\\"email\\":\\"Not a valid email address\\"}',
      },
    ],
  },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const WebhookNotFoundErrorSchema = ErrorSchema

export type WebhookNotFoundError = Static<typeof WebhookNotFoundErrorSchema>

export const MergeVarSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Merge variable name (case-insensitive, may not start with _)',
        examples: ['merge1'],
      }),
    ),
    content: Type.Optional(
      Type.String({
        description: 'Content value for the merge variable',
        examples: ['merge1 content'],
      }),
    ),
  },
  { ref: 'MergeVar', description: 'Merge variable for template content injection' },
)

export type MergeVar = Static<typeof MergeVarSchema>

export const SenderSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        format: 'email',
        description: "The sender's email address",
        examples: ['sender.example@mandrillapp.com'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC timestamp when first seen',
        examples: ['2013-01-01 15:30:27'],
      }),
    ),
    sent: Type.Optional(Type.Integer({ description: 'Total messages sent by this sender' })),
    hard_bounces: Type.Optional(
      Type.Integer({ description: 'Total number of hard bounces by this sender' }),
    ),
    soft_bounces: Type.Optional(
      Type.Integer({ description: 'Total number of soft bounces by this sender' }),
    ),
    rejects: Type.Optional(
      Type.Integer({ description: 'Total number of rejected messages by this sender' }),
    ),
    complaints: Type.Optional(
      Type.Integer({ description: 'Total number of spam complaints for this sender' }),
    ),
    unsubs: Type.Optional(
      Type.Integer({ description: 'Total number of unsubscribe requests for this sender' }),
    ),
    opens: Type.Optional(
      Type.Integer({
        description: 'Total number of times messages by this sender have been opened',
      }),
    ),
    clicks: Type.Optional(
      Type.Integer({ description: 'Total number of tracked URL clicks by this sender' }),
    ),
    unique_clicks: Type.Optional(
      Type.Integer({ description: 'Number of unique clicks for emails sent by this sender' }),
    ),
    unique_opens: Type.Optional(
      Type.Integer({ description: 'Number of unique opens for emails sent by this sender' }),
    ),
  },
  { ref: 'Sender', description: 'Information about a sending address used by the account.' },
)

export type Sender = Static<typeof SenderSchema>

export const StatsWindowSchema = Type.Object(
  {
    sent: Type.Optional(Type.Integer({ description: 'Number of emails sent' })),
    hard_bounces: Type.Optional(
      Type.Integer({ description: 'Number of emails that hard bounced' }),
    ),
    soft_bounces: Type.Optional(
      Type.Integer({ description: 'Number of emails that soft bounced' }),
    ),
    rejects: Type.Optional(Type.Integer({ description: 'Number of emails rejected' })),
    complaints: Type.Optional(Type.Integer({ description: 'Number of spam complaints' })),
    unsubs: Type.Optional(Type.Integer({ description: 'Number of unsubscribe requests' })),
    opens: Type.Optional(Type.Integer({ description: 'Number of times emails were opened' })),
    unique_opens: Type.Optional(Type.Integer({ description: 'Number of unique opens' })),
    clicks: Type.Optional(Type.Integer({ description: 'Number of tracked URL clicks' })),
    unique_clicks: Type.Optional(Type.Integer({ description: 'Number of unique clicks' })),
  },
  {
    ref: 'StatsWindow',
    additionalProperties: false,
    description: 'Aggregate sending statistics for a time window',
  },
)

export type StatsWindow = Static<typeof StatsWindowSchema>

export const AllowlistsAddRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        email: Type.String({
          format: 'email',
          description: 'An email address to add to the allowlist',
          examples: ['user@example.com'],
        }),
        comment: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'An optional description of why the email was added to the allowlist',
            examples: ['Internal support address'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'AllowlistsAddRequest',
    description: 'Request payload for adding an email to the allowlist',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        email: 'user@example.com',
        comment: 'Internal support address',
      },
    ],
  },
)

export type AllowlistsAddRequest = Static<typeof AllowlistsAddRequestSchema>

export const AllowlistsAddResponseSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description: 'The email address you provided',
      examples: ['user@example.com'],
    }),
    added: Type.Boolean({ description: 'Whether the operation succeeded', examples: [true] }),
  },
  {
    ref: 'AllowlistsAddResponse',
    additionalProperties: false,
    description: 'Response for adding an email to the allowlist',
    examples: [{ email: 'user@example.com', added: true }],
  },
)

export type AllowlistsAddResponse = Static<typeof AllowlistsAddResponseSchema>

export const AllowlistsDeleteRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        email: Type.String({
          format: 'email',
          description: 'The email address to remove from the allowlist',
          examples: ['user@example.com'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'AllowlistsDeleteRequest',
    description: 'Request payload for removing an email from the allowlist',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user@example.com' }],
  },
)

export type AllowlistsDeleteRequest = Static<typeof AllowlistsDeleteRequestSchema>

export const AllowlistsDeleteResponseSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description: 'The email address that was removed from the allowlist',
      examples: ['user@example.com'],
    }),
    deleted: Type.Boolean({
      description: 'Whether the address was deleted successfully',
      examples: [true],
    }),
  },
  {
    ref: 'AllowlistsDeleteResponse',
    additionalProperties: false,
    description: 'Response for removing an email from the allowlist',
    examples: [{ email: 'user@example.com', deleted: true }],
  },
)

export type AllowlistsDeleteResponse = Static<typeof AllowlistsDeleteResponseSchema>

export const AllowlistsListRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        email: Type.Optional(
          Type.String({
            description: 'An optional email address or prefix to search by',
            examples: ['user'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'AllowlistsListRequest',
    description: 'Request payload for retrieving the allowlist',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user' }],
  },
)

export type AllowlistsListRequest = Static<typeof AllowlistsListRequestSchema>

export const AllowlistsListResponseSchema = Type.Array(
  Type.Object(
    {
      email: Type.String({
        format: 'email',
        description: 'The email address that is allowlisted',
        examples: ['user@example.com'],
      }),
      detail: Type.String({
        description: 'A description of why the email was allowlisted',
        examples: ['Internal support address'],
      }),
      created_at: Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        description: 'When the email was added to the allowlist',
        examples: ['2013-01-01 15:30:32'],
      }),
    },
    { additionalProperties: false },
  ),
  {
    ref: 'AllowlistsListResponse',
    description: 'Response containing up to 1000 allowlist entries',
    examples: [
      [
        {
          email: 'user@example.com',
          detail: 'Internal support address',
          created_at: '2013-01-01 15:30:32',
        },
        {
          email: 'support@example.com',
          detail: 'Customer support address',
          created_at: '2013-01-02 10:15:45',
        },
      ],
    ],
  },
)

export type AllowlistsListResponse = Static<typeof AllowlistsListResponseSchema>

export const ExportsActivityRequestSchema = Type.Object(
  {
    key: ApiKeySchema,
    notify_email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Optional email address to notify when the export job has finished',
        examples: ['admin@example.com'],
      }),
    ),
    date_from: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        description: 'Start date as a UTC string in YYYY-MM-DD HH:MM:SS format',
        examples: ['2013-01-01 12:53:01'],
      }),
    ),
    date_to: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        description: 'End date as a UTC string in YYYY-MM-DD HH:MM:SS format',
        examples: ['2013-01-06 13:42:18'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ description: 'A tag name', examples: ['example-tag'] }), {
        description:
          'Array of tag names to narrow the export to; will match messages that contain ANY of the tags',
        examples: [['example-tag']],
      }),
    ),
    senders: Type.Optional(
      Type.Array(
        Type.String({
          format: 'email',
          description: 'A sender email address',
          examples: ['test@example.com'],
        }),
        {
          description: 'Array of sender email addresses to narrow the export to',
          examples: [['test@example.com']],
        },
      ),
    ),
    states: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('sent'),
            Type.Literal('rejected'),
            Type.Literal('bounced'),
            Type.Literal('soft-bounced'),
            Type.Literal('spam'),
            Type.Literal('unsub'),
          ],
          { description: 'A message state' },
        ),
        {
          description:
            'Array of message states to narrow the export to; messages with ANY of the states will be included',
          examples: [['sent']],
        },
      ),
    ),
    api_keys: Type.Optional(
      Type.Array(
        Type.String({
          description: 'An API key associated with your account',
          examples: ['ONzNrsmbtNXoIKyfPmjnig'],
        }),
        {
          description:
            'Array of API keys to narrow the export to; messages sent with ANY of the keys will be included',
          examples: [['ONzNrsmbtNXoIKyfPmjnig']],
        },
      ),
    ),
  },
  {
    ref: 'ExportsActivityRequest',
    description: 'Request parameters for exporting activity history with optional filters',
  },
)

export type ExportsActivityRequest = Static<typeof ExportsActivityRequestSchema>

export const ExportSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d+$',
      description: 'Unique identifier for this export job',
      examples: ['2013-01-01 12:20:28.13842'],
    }),
    created_at: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      description: 'Date and time the export job was created in UTC YYYY-MM-DD HH:MM:SS format',
      examples: ['2013-01-01 12:30:28'],
    }),
    type: Type.Union(
      [
        Type.Literal('reject'),
        Type.Literal('whitelist'),
        Type.Literal('allowlist'),
        Type.Literal('activity'),
      ],
      { description: 'Type of export job', examples: ['reject'] },
    ),
    finished_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
          description:
            'Date and time the export job finished in UTC YYYY-MM-DD HH:MM:SS format, or null if not finished',
          examples: ['2013-01-01 12:35:28'],
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Union(
      [
        Type.Literal('waiting'),
        Type.Literal('working'),
        Type.Literal('complete'),
        Type.Literal('error'),
      ],
      { description: 'Current state of the export job', examples: ['waiting'] },
    ),
    result_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'URL to download the export results when job is complete, or null if not ready',
          examples: ['https://example.com/export-results.zip'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Export',
    description: 'Export job information including status and download URL when complete',
  },
)

export type Export = Static<typeof ExportSchema>

export const ExportsActivityResponseSchema = ExportSchema

export type ExportsActivityResponse = Static<typeof ExportsActivityResponseSchema>

export const ExportsAllowlistRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        notify_email: Type.Optional(
          Type.String({
            format: 'email',
            description: 'Optional email address to notify when the export job has finished',
            examples: ['admin@example.com'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'ExportsAllowlistRequest',
    description: 'Request payload for exporting the rejection allowlist',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
  },
)

export type ExportsAllowlistRequest = Static<typeof ExportsAllowlistRequestSchema>

export const ExportsAllowlistResponseSchema = ExportSchema

export type ExportsAllowlistResponse = Static<typeof ExportsAllowlistResponseSchema>

export const ExportsInfoRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        id: Type.String({
          description: 'Export job identifier',
          examples: ['2013-01-01 12:20:28.13842'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'ExportsInfoRequest',
    description: 'Request payload for retrieving export job information',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: '2013-01-01 12:20:28.13842' }],
  },
)

export type ExportsInfoRequest = Static<typeof ExportsInfoRequestSchema>

export const ExportsInfoResponseSchema = ExportSchema

export type ExportsInfoResponse = Static<typeof ExportsInfoResponseSchema>

export const ExportsListRequestSchema = ApiKeySchema

export type ExportsListRequest = Static<typeof ExportsListRequestSchema>

export const ExportsListResponseSchema = Type.Array(ExportSchema, {
  ref: 'ExportsListResponse',
  description: 'List of export jobs for the account',
})

export type ExportsListResponse = Static<typeof ExportsListResponseSchema>

export const ExportsRejectsRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        notify_email: Type.Optional(
          Type.String({
            format: 'email',
            description: 'Optional email address to notify when the export job has finished',
            examples: ['admin@example.com'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'ExportsRejectsRequest',
    description: 'Request payload for exporting the rejection blacklist',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
  },
)

export type ExportsRejectsRequest = Static<typeof ExportsRejectsRequestSchema>

export const ExportsRejectsResponseSchema = ExportSchema

export type ExportsRejectsResponse = Static<typeof ExportsRejectsResponseSchema>

export const ExportsWhitelistRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        notify_email: Type.Optional(
          Type.String({
            format: 'email',
            description: 'Optional email address to notify when the export job has finished',
            examples: ['admin@example.com'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'ExportsWhitelistRequest',
    description: 'Request payload for exporting the rejection allowlist (legacy endpoint)',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' }],
  },
)

export type ExportsWhitelistRequest = Static<typeof ExportsWhitelistRequestSchema>

export const ExportsWhitelistResponseSchema = ExportSchema

export type ExportsWhitelistResponse = Static<typeof ExportsWhitelistResponseSchema>

export const IPsCancelWarmupRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      { ip: Type.String({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }) },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IPsCancelWarmupRequest',
    description: 'Request payload for cancelling the warmup process for a dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  },
)

export type IPsCancelWarmupRequest = Static<typeof IPsCancelWarmupRequestSchema>

export const IPsWarmupStatusSchema = Type.Object(
  {
    warming_up: Type.Boolean({
      description: 'Whether the IP is currently in warmup mode',
      examples: [true],
    }),
    start_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The start time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
          examples: ['2013-03-01 12:00:01'],
        }),
        Type.Null(),
      ]),
    ),
    end_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The end date and time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
          examples: ['2013-03-31 12:00:01'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IPsWarmupStatus',
    description: "Information about an IP's warmup status and schedule",
    examples: [
      { warming_up: true, start_at: '2013-03-01 12:00:01', end_at: '2013-03-31 12:00:01' },
    ],
  },
)

export type IPsWarmupStatus = Static<typeof IPsWarmupStatusSchema>

export const IPSchema = Type.Object(
  {
    ip: Type.String({
      format: 'ipv4',
      description: 'The IP address (IPv4)',
      examples: ['127.0.0.1'],
    }),
    created_at: Type.String({
      description:
        'The date and time that the dedicated IP was created as a UTC string in YYYY-MM-DD HH:MM:SS format',
      examples: ['2013-01-01 15:50:21'],
    }),
    pool: Type.String({
      description: 'The name of the pool that this dedicated IP belongs to',
      examples: ['Main Pool'],
    }),
    domain: Type.String({
      description: 'The domain name (reverse DNS) of this dedicated IP',
      examples: ['mail1.example.mandrillapp.com'],
    }),
    custom_dns: Type.Object(
      {
        enabled: Type.Boolean({
          description: 'Whether custom DNS has been configured for this IP',
          examples: [true],
        }),
        valid: Type.Boolean({
          description: "Whether the IP's custom DNS is currently valid",
          examples: [true],
        }),
        error: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "If the IP's custom DNS is invalid, this will include details about the error",
              examples: [null],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: "Information about the IP's custom DNS configuration" },
    ),
    warmup: IPsWarmupStatusSchema,
  },
  {
    ref: 'IP',
    description:
      'Information about a dedicated IP address including warmup status and custom DNS configuration',
    examples: [
      {
        ip: '127.0.0.1',
        created_at: '2013-01-01 15:50:21',
        pool: 'Main Pool',
        domain: 'mail1.example.mandrillapp.com',
        custom_dns: { enabled: true, valid: true, error: null },
        warmup: {
          warming_up: true,
          start_at: '2013-03-01 12:00:01',
          end_at: '2013-03-31 12:00:01',
        },
      },
    ],
  },
)

export type IP = Static<typeof IPSchema>

export const IPsCancelWarmupResponseSchema = IPSchema

export type IPsCancelWarmupResponse = Static<typeof IPsCancelWarmupResponseSchema>

export const IPsCheckCustomDnsRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        ip: Type.String({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }),
        domain: Type.String({ description: 'The domain name to test', examples: ['example.com'] }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IPsCheckCustomDnsRequest',
    description:
      'Request payload for testing whether a domain name is valid for use as the custom reverse DNS for a dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', domain: 'example.com' }],
  },
)

export type IPsCheckCustomDnsRequest = Static<typeof IPsCheckCustomDnsRequestSchema>

export const IPsCheckCustomDnsResponseSchema = Type.Object(
  {
    valid: Type.Boolean({
      description:
        'Whether the domain name has a correctly-configured A record pointing to the IP address',
      examples: [true],
    }),
    error: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "If valid is false, this will contain details about why the domain's A record is incorrect",
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IPsCheckCustomDnsResponse',
    description: 'Validation results for custom DNS domain configuration',
    examples: [{ valid: true, error: null }],
  },
)

export type IPsCheckCustomDnsResponse = Static<typeof IPsCheckCustomDnsResponseSchema>

export const IPsCreatePoolRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        pool: Type.String({ description: 'The name of a pool to create', examples: ['New Pool'] }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IPsCreatePoolRequest',
    description: 'Request payload for creating a dedicated IP pool',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'New Pool' }],
  },
)

export type IPsCreatePoolRequest = Static<typeof IPsCreatePoolRequestSchema>

export const IPsPoolSchema = Type.Object(
  {
    name: Type.String({ description: "This pool's name", examples: ['Main Pool'] }),
    created_at: Type.String({
      description:
        'The date and time that this pool was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS format',
      examples: ['2013-01-01 12:15:12'],
    }),
    ips: Type.Array(IPSchema, { description: 'The dedicated IPs in this pool' }),
  },
  {
    ref: 'IPsPool',
    description: 'Information about a dedicated IP pool including all IPs in the pool',
    examples: [
      {
        name: 'Main Pool',
        created_at: '2013-01-01 12:15:12',
        ips: [
          {
            ip: '127.0.0.1',
            created_at: '2013-01-01 15:50:21',
            pool: 'Main Pool',
            domain: 'mail1.example.mandrillapp.com',
            custom_dns: { enabled: true, valid: true, error: null },
            warmup: { warming_up: false, start_at: null, end_at: null },
          },
        ],
      },
    ],
  },
)

export type IPsPool = Static<typeof IPsPoolSchema>

export const IPsCreatePoolResponseSchema = IPsPoolSchema

export type IPsCreatePoolResponse = Static<typeof IPsCreatePoolResponseSchema>

export const IPsDeletePoolRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        pool: Type.String({ description: 'The name of a pool to delete', examples: ['Main Pool'] }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IPsDeletePoolRequest',
    description: 'Request payload for deleting a dedicated IP pool',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'Main Pool' }],
  },
)

export type IPsDeletePoolRequest = Static<typeof IPsDeletePoolRequestSchema>

export const IPsDeletePoolResponseSchema = Type.Object(
  {
    pool: Type.String({
      description: 'The name of the pool that was deleted',
      examples: ['Test Pool'],
    }),
    deleted: Type.Boolean({
      description: 'Whether the pool was successfully deleted',
      examples: [true],
    }),
  },
  {
    ref: 'IPsDeletePoolResponse',
    description: 'Response for dedicated IP pool deletion operation',
    examples: [{ pool: 'Test Pool', deleted: true }],
  },
)

export type IPsDeletePoolResponse = Static<typeof IPsDeletePoolResponseSchema>

export const IPsDeleteRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        ip: Type.String({
          description: 'The dedicated IP to remove from your account',
          examples: ['127.0.0.1'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IPsDeleteRequest',
    description: 'Request payload for deleting a dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  },
)

export type IPsDeleteRequest = Static<typeof IPsDeleteRequestSchema>

export const IPsDeleteResponseSchema = Type.Object(
  {
    ip: Type.String({ description: 'The IP address that was deleted', examples: ['127.0.0.1'] }),
    deleted: Type.Boolean({
      description: 'Whether the IP was successfully deleted',
      examples: [true],
    }),
  },
  {
    ref: 'IPsDeleteResponse',
    description: 'Response for dedicated IP deletion operation',
    examples: [{ ip: '127.0.0.1', deleted: true }],
  },
)

export type IPsDeleteResponse = Static<typeof IPsDeleteResponseSchema>

export const IPsInfoRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      { ip: Type.String({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }) },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IPsInfoRequest',
    description: 'Request payload for retrieving information about a single dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  },
)

export type IPsInfoRequest = Static<typeof IPsInfoRequestSchema>

export const IPsInfoResponseSchema = IPSchema

export type IPsInfoResponse = Static<typeof IPsInfoResponseSchema>

export const IPsListPoolsRequestSchema = ApiKeySchema

export type IPsListPoolsRequest = Static<typeof IPsListPoolsRequestSchema>

export const IPsListPoolsResponseSchema = Type.Array(IPsPoolSchema, {
  ref: 'IPsListPoolsResponse',
  description: 'Array of dedicated IP pool information',
})

export type IPsListPoolsResponse = Static<typeof IPsListPoolsResponseSchema>

export const IPsListRequestSchema = ApiKeySchema

export type IPsListRequest = Static<typeof IPsListRequestSchema>

export const IPsListResponseSchema = Type.Array(IPSchema, {
  ref: 'IPsListResponse',
  description: 'Array of dedicated IP information',
})

export type IPsListResponse = Static<typeof IPsListResponseSchema>

export const IPsPoolInfoRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      { pool: Type.String({ description: 'A pool name', examples: ['Main Pool'] }) },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IPsPoolInfoRequest',
    description: 'Request payload for describing a single dedicated IP pool',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'Main Pool' }],
  },
)

export type IPsPoolInfoRequest = Static<typeof IPsPoolInfoRequestSchema>

export const IPsPoolInfoResponseSchema = IPsPoolSchema

export type IPsPoolInfoResponse = Static<typeof IPsPoolInfoResponseSchema>

export const IPsProvisionRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        warmup: Type.Optional(
          Type.Boolean({
            description: 'Whether to enable warmup mode for the IP',
            examples: [false],
          }),
        ),
        pool: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The ID of the pool to add the dedicated IP to, or null to use your account's default pool",
              examples: ['Main Pool'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IPsProvisionRequest',
    description: 'Request payload for provisioning an additional dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', warmup: false, pool: 'Main Pool' }],
  },
)

export type IPsProvisionRequest = Static<typeof IPsProvisionRequestSchema>

export const IPsProvisionResponseSchema = Type.Object(
  {
    requested_at: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?$',
      description:
        'The date and time that the request was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS[.fraction] format',
      examples: ['2013-01-01 01:52:21.123456'],
    }),
  },
  {
    ref: 'IPsProvisionResponse',
    description: 'Response for dedicated IP provisioning request',
    examples: [{ requested_at: '2013-01-01 01:52:21.123456' }],
  },
)

export type IPsProvisionResponse = Static<typeof IPsProvisionResponseSchema>

export const IPsSetCustomDnsRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        ip: Type.String({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }),
        domain: Type.String({
          description: "A domain name to set as the dedicated IP's custom DNS name",
          examples: ['example.com'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IPsSetCustomDnsRequest',
    description: 'Request payload for configuring the custom DNS name for a dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', domain: 'example.com' }],
  },
)

export type IPsSetCustomDnsRequest = Static<typeof IPsSetCustomDnsRequestSchema>

export const IPsSetCustomDnsResponseSchema = IPSchema

export type IPsSetCustomDnsResponse = Static<typeof IPsSetCustomDnsResponseSchema>

export const IPsSetPoolRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        ip: Type.String({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }),
        pool: Type.String({
          description: 'The name of the new pool to add the dedicated IP to',
          examples: ['Main Pool'],
        }),
        create_pool: Type.Optional(
          Type.Boolean({
            description:
              'Whether to create the pool if it does not exist; if false and the pool does not exist, an Unknown_Pool will be thrown',
            examples: [false],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IPsSetPoolRequest',
    description: 'Request payload for moving a dedicated IP to a different pool',
    examples: [
      { key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', pool: 'Main Pool', create_pool: false },
    ],
  },
)

export type IPsSetPoolRequest = Static<typeof IPsSetPoolRequestSchema>

export const IPsSetPoolResponseSchema = IPSchema

export type IPsSetPoolResponse = Static<typeof IPsSetPoolResponseSchema>

export const IPsStartWarmupRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      { ip: Type.String({ description: 'A dedicated IP address', examples: ['127.0.0.1'] }) },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'IPsStartWarmupRequest',
    description: 'Request payload for beginning the warmup process for a dedicated IP',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' }],
  },
)

export type IPsStartWarmupRequest = Static<typeof IPsStartWarmupRequestSchema>

export const IPsStartWarmupResponseSchema = IPSchema

export type IPsStartWarmupResponse = Static<typeof IPsStartWarmupResponseSchema>

export const InboundAddDomainRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        domain: Type.String({
          description: 'A domain name for inbound email delivery',
          examples: ['inbound.example.com'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'InboundAddDomainRequest',
    description: 'Request payload for adding an inbound domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  },
)

export type InboundAddDomainRequest = Static<typeof InboundAddDomainRequestSchema>

export const InboundDomainSchema = Type.Object(
  {
    domain: Type.String({
      description: 'The inbound domain name',
      examples: ['inbound.example.com'],
    }),
    created_at: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d+$',
      description:
        'When the domain was added to the account (UTC YYYY-MM-DD HH:MM:SS.microseconds)',
      examples: ['2025-08-29 18:47:58.03116'],
    }),
    valid_mx: Type.Boolean({
      description: 'Whether the MX records are properly configured for inbound delivery',
      examples: [true],
    }),
  },
  {
    ref: 'InboundDomain',
    additionalProperties: false,
    description: 'Inbound email domain configuration and status',
    examples: [
      { domain: 'inbound.example.com', created_at: '2025-08-29 18:47:58.03116', valid_mx: true },
    ],
  },
)

export type InboundDomain = Static<typeof InboundDomainSchema>

export const InboundAddDomainResponseSchema = InboundDomainSchema

export type InboundAddDomainResponse = Static<typeof InboundAddDomainResponseSchema>

export const InboundAddRouteRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        domain: Type.String({
          description: 'An existing inbound domain',
          examples: ['inbound.example.com'],
        }),
        pattern: Type.String({
          description: 'The search pattern that the mailbox name should match',
          examples: ['mailbox-*'],
        }),
        url: Type.String({
          description: 'The webhook URL where the inbound messages will be published',
          examples: ['https://example.com/webhook-url'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'InboundAddRouteRequest',
    description: 'Request payload for adding a new mailbox route to an inbound domain',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        domain: 'inbound.example.com',
        pattern: 'mailbox-*',
        url: 'https://example.com/webhook-url',
      },
    ],
  },
)

export type InboundAddRouteRequest = Static<typeof InboundAddRouteRequestSchema>

export const InboundRouteSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of the route', examples: ['88.214614'] }),
    pattern: Type.String({
      description: 'The search pattern that the mailbox name should match',
      examples: ['mailbox-*'],
    }),
    url: Type.String({
      format: 'uri',
      description: 'The webhook URL where inbound messages will be published',
      examples: ['https://example.com/webhook-url'],
    }),
  },
  {
    ref: 'InboundRoute',
    additionalProperties: false,
    description: 'Mailbox routing rule for inbound emails',
    examples: [{ id: '88.214614', pattern: 'mailbox-*', url: 'https://example.com/webhook-url' }],
  },
)

export type InboundRoute = Static<typeof InboundRouteSchema>

export const InboundAddRouteResponseSchema = InboundRouteSchema

export type InboundAddRouteResponse = Static<typeof InboundAddRouteResponseSchema>

export const InboundCheckDomainRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        domain: Type.String({
          description: 'A domain name for inbound email delivery',
          examples: ['inbound.example.com'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'InboundCheckDomainRequest',
    description: 'Request payload for checking an inbound domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  },
)

export type InboundCheckDomainRequest = Static<typeof InboundCheckDomainRequestSchema>

export const InboundCheckDomainResponseSchema = InboundDomainSchema

export type InboundCheckDomainResponse = Static<typeof InboundCheckDomainResponseSchema>

export const InboundDeleteDomainRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        domain: Type.String({
          description: 'A domain name for inbound email delivery',
          examples: ['inbound.example.com'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'InboundDeleteDomainRequest',
    description: 'Request payload for deleting an inbound domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  },
)

export type InboundDeleteDomainRequest = Static<typeof InboundDeleteDomainRequestSchema>

export const InboundDeleteDomainResponseSchema = InboundDomainSchema

export type InboundDeleteDomainResponse = Static<typeof InboundDeleteDomainResponseSchema>

export const InboundDeleteRouteRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        id: Type.String({
          description: 'The unique identifier of an existing route',
          examples: ['88.214614'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'InboundDeleteRouteRequest',
    description: 'Request payload for deleting an existing inbound mailbox route',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: '88.214614' }],
  },
)

export type InboundDeleteRouteRequest = Static<typeof InboundDeleteRouteRequestSchema>

export const InboundDeleteRouteResponseSchema = InboundRouteSchema

export type InboundDeleteRouteResponse = Static<typeof InboundDeleteRouteResponseSchema>

export const InboundDomainsRequestSchema = ApiKeySchema

export type InboundDomainsRequest = Static<typeof InboundDomainsRequestSchema>

export const InboundDomainsResponseSchema = Type.Array(InboundDomainSchema, {
  ref: 'InboundDomainsResponse',
  description: 'List of inbound domains associated with the account',
})

export type InboundDomainsResponse = Static<typeof InboundDomainsResponseSchema>

export const InboundRoutesRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        domain: Type.String({
          description: 'The domain to check',
          examples: ['inbound.example.com'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'InboundRoutesRequest',
    description: 'Request payload for listing mailbox routes for an inbound domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' }],
  },
)

export type InboundRoutesRequest = Static<typeof InboundRoutesRequestSchema>

export const InboundRoutesResponseSchema = Type.Array(InboundRouteSchema, {
  ref: 'InboundRoutesResponse',
  description: 'List of mailbox routes for an inbound domain',
})

export type InboundRoutesResponse = Static<typeof InboundRoutesResponseSchema>

export const InboundSendRawRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        raw_message: Type.String({
          description: 'The full MIME document of an email message',
          examples: [
            'From: sender@example.com\\nTo: mailbox-123@inbound.example.com\\nSubject: Some Subject\\n\\nSome content.',
          ],
        }),
        to: Type.Optional(
          Type.Union([
            Type.Array(Type.String({ format: 'email' }), {
              description:
                "Optionally define the recipients to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
              examples: [['mailbox-123@inbound.example.com']],
            }),
            Type.Null(),
          ]),
        ),
        mail_from: Type.Optional(
          Type.Union([
            Type.String({
              format: 'email',
              description: 'The address specified in the MAIL FROM stage of the SMTP conversation',
              examples: ['sender@example.com'],
            }),
            Type.Null(),
          ]),
        ),
        helo: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The hostname provided during HELO',
              examples: ['sender.example.com'],
            }),
            Type.Null(),
          ]),
        ),
        client_address: Type.Optional(
          Type.Union([
            Type.String({
              description: "The remote host's IP address",
              examples: ['192.168.1.100'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'InboundSendRawRequest',
    description: 'Request payload for sending a raw MIME document to the inbound hook',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        raw_message:
          'From: sender@example.com\\nTo: mailbox-123@inbound.example.com\\nSubject: Some Subject\\n\\nSome content.',
        to: ['mailbox-123@inbound.example.com'],
        mail_from: 'sender@example.com',
      },
    ],
  },
)

export type InboundSendRawRequest = Static<typeof InboundSendRawRequestSchema>

export const InboundSendRawResponseSchema = Type.Union(
  [
    Type.Array(
      Type.Object({
        email: Type.String({
          format: 'email',
          description: 'The email address that was processed',
          examples: ['mailbox-123@inbound.example.com'],
        }),
        pattern: Type.String({
          description: 'The route pattern that matched this email',
          examples: ['mailbox-*'],
        }),
        url: Type.String({
          format: 'uri',
          description: 'The webhook URL where this message was sent',
          examples: ['https://example.com/webhook-url'],
        }),
      }),
      {
        description: 'Array of processing results showing matched routes',
        examples: [
          [
            {
              email: 'mailbox-123@inbound.example.com',
              pattern: 'mailbox-*',
              url: 'https://example.com/webhook-url',
            },
          ],
        ],
      },
    ),
    Type.Any({ description: 'Null when no recipients are processed or message is invalid' }),
  ],
  { ref: 'InboundSendRawResponse', description: 'Response from processing raw MIME message' },
)

export type InboundSendRawResponse = Static<typeof InboundSendRawResponseSchema>

export const InboundUpdateRouteRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        id: Type.String({
          description: 'The unique identifier of an existing mailbox route',
          examples: ['88.2144614'],
        }),
        pattern: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The search pattern that the mailbox name should match (null to leave unchanged)',
              examples: ['*.*'],
            }),
            Type.Null(),
          ]),
        ),
        url: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uri',
              description:
                'The webhook URL where the inbound messages will be published (null to leave unchanged)',
              examples: ['https://example.com/webhook-url'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'InboundUpdateRouteRequest',
    description: 'Request payload for updating an existing inbound mailbox route',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        id: '88.2144614',
        pattern: '*.*',
        url: 'https://example.com/webhook-url',
      },
    ],
  },
)

export type InboundUpdateRouteRequest = Static<typeof InboundUpdateRouteRequestSchema>

export const InboundUpdateRouteResponseSchema = InboundRouteSchema

export type InboundUpdateRouteResponse = Static<typeof InboundUpdateRouteResponseSchema>

export const MctemplatesInfoRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        mc_template_id: Type.Integer({
          description: 'The Mailchimp template ID',
          examples: [12345],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'MctemplatesInfoRequest',
    description: 'Request payload for getting Mailchimp Transactional template information',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', mc_template_id: 12345 }],
  },
)

export type MctemplatesInfoRequest = Static<typeof MctemplatesInfoRequestSchema>

export const MctemplatesMcTemplateSchema = Type.Object(
  {
    mc_template_id: Type.Integer({ description: 'Mailchimp template ID', examples: [12345] }),
    mc_template_name: Type.String({ description: 'Template name', examples: ['Welcome Email'] }),
    labels: Type.Array(Type.String(), {
      description: 'Array of labels (always empty for transactional templates)',
      examples: [[]],
    }),
    code: Type.String({
      description: 'Template HTML (draft version)',
      examples: ['<div>Welcome!</div>'],
    }),
    subject: Type.String({
      description: 'Default subject line',
      examples: ['Welcome to our service'],
    }),
    from_email: Type.String({
      description: 'Default sending address',
      examples: ['support@example.com'],
    }),
    from_name: Type.String({ description: 'Default from name', examples: ['Support Team'] }),
    text: Type.String({
      description: 'Template text (draft version)',
      examples: ['Welcome to our service!'],
    }),
    publish_code: Type.String({
      description: 'Template HTML (published version)',
      examples: ['<div>Welcome!</div>'],
    }),
    publish_text: Type.String({
      description: 'Template text (published version)',
      examples: ['Welcome to our service!'],
    }),
    published_at: Type.String({
      format: 'date-time',
      description: 'Date and time when template was published in UTC YYYY-MM-DD HH:MM:SS format',
      examples: ['2025-08-29 18:47:40'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format',
      examples: ['2025-08-29 18:47:40.26276'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format',
      examples: ['2025-08-29 18:47:40.26277'],
    }),
    draft_updated_at: Type.String({
      format: 'date-time',
      description:
        'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
      examples: ['2025-08-29 18:47:40'],
    }),
    is_broken_template: Type.Boolean({
      description: 'Whether template has rendering errors',
      examples: [false],
    }),
  },
  {
    ref: 'MctemplatesMcTemplate',
    description:
      'Mailchimp Transactional template information including content, metadata, and settings',
  },
)

export type MctemplatesMcTemplate = Static<typeof MctemplatesMcTemplateSchema>

export const MctemplatesInfoResponseSchema = MctemplatesMcTemplateSchema

export type MctemplatesInfoResponse = Static<typeof MctemplatesInfoResponseSchema>

export const MctemplatesListRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        search_query: Type.Optional(
          Type.Union([
            Type.String({ description: 'Optional search query to filter templates' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'MctemplatesListRequest',
    description: 'Request payload for listing Mailchimp Transactional templates',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', search_query: 'welcome' }],
  },
)

export type MctemplatesListRequest = Static<typeof MctemplatesListRequestSchema>

export const MctemplatesListResponseSchema = Type.Array(MctemplatesMcTemplateSchema, {
  ref: 'MctemplatesListResponse',
  description: 'Array of Mailchimp Transactional templates',
})

export type MctemplatesListResponse = Static<typeof MctemplatesListResponseSchema>

export const MctemplatesRenderRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        mc_template_id: Type.Integer({
          description: 'The Mailchimp template ID',
          examples: [12345],
        }),
        mc_template_version: Type.Optional(
          Type.Union([Type.Literal('published'), Type.Literal('draft')], {
            description: 'The template version to render - "published" or "draft"',
            examples: ['published'],
            default: 'published',
          }),
        ),
        merge_vars: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object({
                name: Type.Optional(
                  Type.String({ description: 'Variable name', examples: ['FIRSTNAME'] }),
                ),
                content: Type.Optional(
                  Type.String({ description: 'Variable value', examples: ['John'] }),
                ),
              }),
              { description: 'Optional merge variables to inject into the template' },
            ),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'MctemplatesRenderRequest',
    description: 'Request payload for rendering a Mailchimp Transactional template',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        mc_template_id: 12345,
        mc_template_version: 'published',
        merge_vars: [{ name: 'FIRSTNAME', content: 'John' }],
      },
    ],
  },
)

export type MctemplatesRenderRequest = Static<typeof MctemplatesRenderRequestSchema>

export const MctemplatesRenderResponseSchema = Type.Object(
  {
    html: Type.String({
      description: 'Rendered HTML with merge variables applied',
      examples: ['<div>Welcome, John!</div>'],
    }),
  },
  {
    ref: 'MctemplatesRenderResponse',
    description: 'Rendered Mailchimp Transactional template with merge variables applied',
  },
)

export type MctemplatesRenderResponse = Static<typeof MctemplatesRenderResponseSchema>

export const MctemplatesTimeSeriesSchema = Type.Object(
  {
    sent: Type.Integer({ description: 'Number of emails sent during the hour' }),
    hard_bounces: Type.Integer({
      description: 'Number of emails that hard bounced during the hour',
    }),
    soft_bounces: Type.Integer({
      description: 'Number of emails that soft bounced during the hour',
    }),
    rejects: Type.Integer({ description: 'Number of emails rejected during the hour' }),
    complaints: Type.Integer({ description: 'Number of spam complaints received during the hour' }),
    unsubs: Type.Integer({
      description: 'Number of unsubscribe requests received during the hour',
    }),
    opens: Type.Integer({ description: 'Number of emails opened during the hour' }),
    unique_opens: Type.Integer({
      description: 'Number of unique opens generated by messages sent during the hour',
    }),
    clicks: Type.Integer({ description: 'Number of tracked URLs clicked during the hour' }),
    unique_clicks: Type.Integer({
      description: 'Number of unique clicks generated by messages sent during the hour',
    }),
    time: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      description: 'The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
      examples: ['2025-08-29 15:00:00'],
    }),
  },
  {
    ref: 'MctemplatesTimeSeries',
    additionalProperties: false,
    description:
      'Hourly statistics for a Mailchimp Transactional template in a specific time period',
  },
)

export type MctemplatesTimeSeries = Static<typeof MctemplatesTimeSeriesSchema>

export const MctemplatesTimeSeriesRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        mc_template_id: Type.Integer({
          description: 'The Mailchimp template ID',
          examples: [12345],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'MctemplatesTimeSeriesRequest',
    description: 'Request payload for getting Mailchimp Transactional template time series data',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', mc_template_id: 12345 }],
  },
)

export type MctemplatesTimeSeriesRequest = Static<typeof MctemplatesTimeSeriesRequestSchema>

export const MctemplatesTimeSeriesResponseSchema = Type.Array(MctemplatesTimeSeriesSchema, {
  ref: 'MctemplatesTimeSeriesResponse',
  description: 'Array of hourly stats for the last 30 days for a Mailchimp Transactional template',
})

export type MctemplatesTimeSeriesResponse = Static<typeof MctemplatesTimeSeriesResponseSchema>

export const MessagesCancelScheduledRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      id: Type.String({
        description:
          'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
        examples: ['I_dtFt2ZNPW5QD9-FaDU1A'],
      }),
    }),
  ],
  {
    ref: 'MessagesCancelScheduledRequest',
    description: 'Request body for messages/cancel-scheduled',
  },
)

export type MessagesCancelScheduledRequest = Static<typeof MessagesCancelScheduledRequestSchema>

export const MessagesScheduledSchema = Type.Object(
  {
    _id: Type.String({ description: 'The message unique identifier' }),
    created_at: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      description: 'When the message was created',
      examples: ['2025-08-29 18:47:42'],
    }),
    send_at: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      description: 'When the message is scheduled to be sent',
      examples: ['2025-09-05 18:47:41'],
    }),
    from_email: Type.String({ format: 'email', description: 'The sender email address' }),
    to: Type.String({ format: 'email', description: 'The recipient email address' }),
    subject: Type.String({ description: 'The message subject' }),
  },
  { ref: 'MessagesScheduled', description: 'Information about a scheduled message' },
)

export type MessagesScheduled = Static<typeof MessagesScheduledSchema>

export const MessagesCancelScheduledResponseSchema = MessagesScheduledSchema

export type MessagesCancelScheduledResponse = Static<typeof MessagesCancelScheduledResponseSchema>

export const MessagesClickDetailSchema = Type.Object(
  {
    ts: Type.Integer({ description: 'Unix timestamp when the click occurred' }),
    url: Type.String({ description: 'The URL that was clicked' }),
    ip: Type.String({ description: 'IP address of the clicker' }),
    location: Type.String({ description: 'Geographic location of the clicker' }),
    ua: Type.String({ description: 'User agent of the clicker' }),
  },
  { ref: 'MessagesClickDetail', description: 'Details about a message click event' },
)

export type MessagesClickDetail = Static<typeof MessagesClickDetailSchema>

export const MessagesContentRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      id: Type.String({
        description:
          'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
        examples: ['abc123abc123abc123abc123abc123'],
      }),
    }),
  ],
  { ref: 'MessagesContentRequest', description: 'Request body for messages/content' },
)

export type MessagesContentRequest = Static<typeof MessagesContentRequestSchema>

export const MessagesMessageBaseSchema = Type.Object(
  {
    ts: Type.Integer({ description: 'Unix timestamp when the message was sent' }),
    _id: Type.String({ description: "The message's unique id" }),
    tags: Type.Array(Type.String(), { description: 'List of tags associated with the message' }),
  },
  { ref: 'MessagesMessageBase', description: 'Core message information returned by Mandrill API' },
)

export type MessagesMessageBase = Static<typeof MessagesMessageBaseSchema>

export const MessagesEmailContentSchema = Type.Intersect(
  [
    MessagesMessageBaseSchema,
    Type.Object({
      from_email: Type.String({ format: 'email', description: 'The sender email address' }),
      from_name: Type.Optional(
        Type.Union([Type.String({ description: 'The sender name' }), Type.Null()]),
      ),
      subject: Type.String({ description: 'The message subject' }),
      to: Type.Object(
        {
          email: Type.String({ format: 'email', description: 'The recipient email address' }),
          name: Type.Optional(Type.String({ description: 'The recipient name' })),
        },
        { description: 'The recipient information' },
      ),
      headers: Type.Record(Type.String(), Type.String(), { description: 'The message headers' }),
      text: Type.String({ description: 'The text content of the message' }),
      html: Type.String({ description: 'The full HTML content of the message' }),
      attachments: Type.Array(
        Type.Object({
          name: Type.String({ description: 'The attachment filename' }),
          type: Type.String({ description: 'The MIME type of the attachment' }),
          content: Type.String({ description: 'The attachment content' }),
        }),
        { description: 'List of attachments' },
      ),
    }),
  ],
  { ref: 'MessagesEmailContent', description: 'The parsed content of a message' },
)

export type MessagesEmailContent = Static<typeof MessagesEmailContentSchema>

export const MessagesSmsContentSchema = Type.Intersect(
  [
    MessagesMessageBaseSchema,
    Type.Object({
      channel: Type.Literal('sms', {
        description: 'The channel type for this message',
        examples: ['sms'],
      }),
      to: Type.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        description: 'The recipient phone number',
        examples: ['+10000000000'],
      }),
      from: Type.String({ description: 'The SMS sender identifier', examples: [''] }),
      text: Type.String({ description: 'The SMS message text content' }),
      state: Type.Union(
        [
          Type.Literal('sent'),
          Type.Literal('bounced'),
          Type.Literal('rejected'),
          Type.Literal('queued'),
          Type.Literal('scheduled'),
          Type.Literal('canceled'),
        ],
        { description: 'Sending status of this message', examples: ['canceled'] },
      ),
    }),
  ],
  { ref: 'MessagesSmsContent', description: 'The content of an SMS message' },
)

export type MessagesSmsContent = Static<typeof MessagesSmsContentSchema>

export const MessagesContentResponseSchema = Type.Union(
  [MessagesEmailContentSchema, MessagesSmsContentSchema],
  { ref: 'MessagesContentResponse', description: 'The content of the message (email or SMS)' },
)

export type MessagesContentResponse = Static<typeof MessagesContentResponseSchema>

export const MessagesEmailDetailsSchema = Type.Object(
  {
    sender: Type.String({
      format: 'email',
      description: 'The sender email address',
      examples: ['user@example.com'],
    }),
    template: Type.Optional(
      Type.Union([Type.String({ description: 'Template used if applicable' }), Type.Null()]),
    ),
    mc_template: Type.Optional(
      Type.Union([
        Type.String({ description: 'Mailchimp template used if applicable' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ description: 'The message subject' }),
    email: Type.String({
      format: 'email',
      description: 'The recipient email address',
      examples: ['user@example.com'],
    }),
  },
  { ref: 'MessagesEmailDetails', description: 'Details for an email' },
)

export type MessagesEmailDetails = Static<typeof MessagesEmailDetailsSchema>

export const MessagesOpenDetailSchema = Type.Object(
  {
    ts: Type.Integer({ description: 'Unix timestamp when the open occurred' }),
    ip: Type.String({ description: 'IP address of the opener' }),
    location: Type.String({ description: 'Geographic location of the opener' }),
    ua: Type.String({ description: 'User agent of the opener' }),
  },
  { ref: 'MessagesOpenDetail', description: 'Details about a message open event' },
)

export type MessagesOpenDetail = Static<typeof MessagesOpenDetailSchema>

export const MessagesTrackingFieldsSchema = Type.Object(
  {
    opens: Type.Integer({ description: 'Number of times the message has been opened' }),
    clicks: Type.Integer({ description: 'Number of times links in the message have been clicked' }),
    opens_detail: Type.Array(MessagesOpenDetailSchema, {
      description: 'Details about opens, if captured',
    }),
    clicks_detail: Type.Array(MessagesClickDetailSchema, {
      description: 'Details about clicks, if captured',
    }),
    state: Type.Union(
      [
        Type.Literal('sent'),
        Type.Literal('bounced'),
        Type.Literal('rejected'),
        Type.Literal('queued'),
        Type.Literal('scheduled'),
        Type.Literal('canceled'),
      ],
      { description: 'Sending status of this message' },
    ),
    metadata: Type.Optional(
      Type.Object({}, { description: 'Any custom metadata provided when the message was sent' }),
    ),
  },
  { ref: 'MessagesTrackingFields', description: 'Fields for tracking activity of a message' },
)

export type MessagesTrackingFields = Static<typeof MessagesTrackingFieldsSchema>

export const MessagesSmtpEventSchema = Type.Object(
  {
    ts: Type.Integer({ description: 'Unix timestamp when the event occurred' }),
    type: Type.Union(
      [
        Type.Literal('sent'),
        Type.Literal('bounced'),
        Type.Literal('rejected'),
        Type.Literal('delivered'),
      ],
      { description: 'The type of SMTP event' },
    ),
    diag: Type.String({
      description: "The SMTP response from the recipient's server or internal diagnostic",
    }),
    source_ip: Type.String({ format: 'ipv4', description: 'The IP address that sent the message' }),
    destination_ip: Type.String({
      description:
        "The IP address of the recipient's server (empty string for internal processing)",
      examples: ['198.2.132.48'],
    }),
    size: Type.Integer({ description: 'The size of the message in bytes' }),
  },
  { ref: 'MessagesSmtpEvent', description: 'Details about an SMTP event' },
)

export type MessagesSmtpEvent = Static<typeof MessagesSmtpEventSchema>

export const MessagesEmailInfoSchema = Type.Intersect(
  [
    MessagesMessageBaseSchema,
    MessagesEmailDetailsSchema,
    MessagesTrackingFieldsSchema,
    Type.Object({
      smtp_events: Type.Array(MessagesSmtpEventSchema, {
        description: 'SMTP events related to the message',
      }),
      diag: Type.Union([
        Type.String({ description: 'Diagnostic information about why the message was rejected' }),
        Type.Null(),
      ]),
      subaccount: Type.Union([
        Type.String({ description: 'The subaccount used to send the message' }),
        Type.Null(),
      ]),
      resends: Type.Array(Type.Object({}), { description: 'Array of resend attempts' }),
      reject: Type.Union([
        Type.Object(
          {
            reason: Type.Optional(Type.String({ description: 'The reason for rejection' })),
            last_event_at: Type.Optional(
              Type.String({ description: 'When the rejection occurred' }),
            ),
          },
          { description: 'Rejection details if message was rejected' },
        ),
        Type.Null(),
      ]),
      bounce_description: Type.Optional(
        Type.String({
          description:
            'Description of bounce/rejection reason (only present for rejected messages)',
        }),
      ),
    }),
  ],
  { ref: 'MessagesEmailInfo', description: 'Detailed information about a sent email message' },
)

export type MessagesEmailInfo = Static<typeof MessagesEmailInfoSchema>

export const MessagesInfoRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      id: Type.String({
        description:
          'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
        examples: ['abc123abc123abc123abc123abc123'],
      }),
    }),
  ],
  { ref: 'MessagesInfoRequest', description: 'Request body for messages/info' },
)

export type MessagesInfoRequest = Static<typeof MessagesInfoRequestSchema>

export const MessagesSmsEventSchema = Type.Object(
  {
    ts: Type.Integer({
      description: 'Unix timestamp when the event occurred',
      examples: [1757080445],
    }),
    state: Type.Union(
      [
        Type.Literal('sent'),
        Type.Literal('delivered'),
        Type.Literal('failed'),
        Type.Literal('canceled'),
      ],
      { description: 'The state of the SMS event', examples: ['canceled'] },
    ),
    sub_state: Type.Optional(
      Type.Union([
        Type.String({ description: 'Additional state details', examples: ['NOT_SUBSCRIBED'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MessagesSmsEvent', description: 'Details about an SMS event' },
)

export type MessagesSmsEvent = Static<typeof MessagesSmsEventSchema>

export const MessagesSmsInfoSchema = Type.Intersect(
  [
    MessagesMessageBaseSchema,
    MessagesTrackingFieldsSchema,
    Type.Object({
      channel: Type.Literal('sms', {
        description: 'The channel type for this message',
        examples: ['sms'],
      }),
      to: Type.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        description: 'The recipient phone number',
        examples: ['+10000000000'],
      }),
      from: Type.String({ description: 'The SMS sender identifier', examples: [''] }),
      text: Type.String({ description: 'The SMS message text content' }),
      consent: Type.Union(
        [Type.Literal('onetime'), Type.Literal('recurring'), Type.Literal('recurring-no-confirm')],
        { description: 'The consent type for this SMS', examples: ['onetime'] },
      ),
      sms_events: Type.Array(MessagesSmsEventSchema, {
        description: 'SMS events related to the message',
      }),
      subaccount: Type.Optional(
        Type.Union([
          Type.String({ description: 'The subaccount used to send the message' }),
          Type.Null(),
        ]),
      ),
      reject: Type.Optional(
        Type.Union([
          Type.Object(
            {
              reason: Type.Optional(Type.String({ description: 'The reason for rejection' })),
              last_event_at: Type.Optional(
                Type.String({ description: 'When the rejection occurred' }),
              ),
            },
            { description: 'Rejection details if message was rejected' },
          ),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'MessagesSmsInfo', description: 'Detailed information about a sent SMS message' },
)

export type MessagesSmsInfo = Static<typeof MessagesSmsInfoSchema>

export const MessagesInfoResponseSchema = Type.Union(
  [MessagesEmailInfoSchema, MessagesSmsInfoSchema],
  { ref: 'MessagesInfoResponse', description: 'Information about the message (email or SMS)' },
)

export type MessagesInfoResponse = Static<typeof MessagesInfoResponseSchema>

export const MessagesListScheduledRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      to: Type.Optional(
        Type.Union([
          Type.String({
            format: 'email',
            description: 'an optional recipient address to restrict results to',
            examples: ['test.recipient@example.com'],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'MessagesListScheduledRequest', description: 'Request body for messages/list-scheduled' },
)

export type MessagesListScheduledRequest = Static<typeof MessagesListScheduledRequestSchema>

export const MessagesListScheduledResponseSchema = Type.Array(MessagesScheduledSchema, {
  ref: 'MessagesListScheduledResponse',
  description: 'Array of scheduled messages',
})

export type MessagesListScheduledResponse = Static<typeof MessagesListScheduledResponseSchema>

export const MessagesParseRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      raw_message: Type.String({
        description: 'the full MIME document of an email message',
        examples: [
          'From: sender@example.com\\nTo: recipient.email@example.com\\nSubject: Some Subject\\n\\nSome content.',
        ],
      }),
    }),
  ],
  { ref: 'MessagesParseRequest', description: 'Request body for messages/parse' },
)

export type MessagesParseRequest = Static<typeof MessagesParseRequestSchema>

export const MessagesParseResponseSchema = Type.Object(
  {
    headers: Type.Record(Type.String(), Type.String(), {
      description: 'The parsed message headers',
    }),
    text: Type.String({ description: 'The text content of the message' }),
    text_flowed: Type.Boolean({ description: 'Whether the text content uses format=flowed' }),
    attachments: Type.Array(
      Type.Object({
        name: Type.Optional(Type.String({ description: 'The attachment filename' })),
        type: Type.Optional(Type.String({ description: 'The MIME type of the attachment' })),
        content: Type.Optional(Type.String({ description: 'The attachment content' })),
        binary: Type.Optional(Type.Boolean({ description: 'Whether the attachment is binary' })),
      }),
      { description: 'List of parsed attachments' },
    ),
    from_email: Type.String({ format: 'email', description: 'The sender email address' }),
    from_name: Type.String({ description: 'The sender name' }),
    html: Type.Optional(
      Type.Union([Type.String({ description: 'The HTML content if present' }), Type.Null()]),
    ),
    to: Type.Optional(
      Type.Array(
        Type.Object({
          email: Type.Optional(
            Type.String({ format: 'email', description: 'The recipient email address' }),
          ),
          name: Type.Optional(
            Type.Union([Type.String({ description: 'The recipient name' }), Type.Null()]),
          ),
        }),
        { description: 'List of recipients' },
      ),
    ),
    subject: Type.Optional(
      Type.Union([Type.String({ description: 'The message subject' }), Type.Null()]),
    ),
  },
  { ref: 'MessagesParseResponse', description: 'The parsed components of a raw MIME message' },
)

export type MessagesParseResponse = Static<typeof MessagesParseResponseSchema>

export const MessagesRequestComponentSchema = Type.Object(
  {
    html: Type.Optional(
      Type.Union([Type.String({ description: 'the full HTML content to be sent' }), Type.Null()]),
    ),
    text: Type.Optional(
      Type.Union([
        Type.String({ description: 'optional full text content to be sent' }),
        Type.Null(),
      ]),
    ),
    subject: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 998, description: 'the message subject' }),
        Type.Null(),
      ]),
    ),
    from_email: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          description: 'the sender email address',
          examples: ['message.from@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    from_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'optional from name to be used', examples: ['Example Name'] }),
        Type.Null(),
      ]),
    ),
    to: Type.Optional(
      Type.Array(
        Type.Object({
          email: Type.Optional(
            Type.String({
              format: 'email',
              description: 'The email address of the recipient',
              examples: ['to.email@example.com'],
            }),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The optional display name to use for the recipient',
                examples: ['Recipient Name'],
              }),
              Type.Null(),
            ]),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('to'), Type.Literal('cc'), Type.Literal('bcc')], {
                description:
                  'the header type to use for the recipient, defaults to "to" if not provided Possible values: "to", "cc", or "bcc".',
                default: 'to',
              }),
              Type.Null(),
            ]),
          ),
        }),
        { description: 'an array of recipient information.' },
      ),
    ),
    headers: Type.Optional(
      Type.Object(
        {},
        { description: 'optional extra headers to add to the message (most headers are allowed)' },
      ),
    ),
    important: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'whether or not this message is important, and should be delivered ahead of non-important messages',
        }),
        Type.Null(),
      ]),
    ),
    track_opens: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'whether or not to turn on open tracking for the message' }),
        Type.Null(),
      ]),
    ),
    track_clicks: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'whether or not to turn on click tracking for the message' }),
        Type.Null(),
      ]),
    ),
    auto_text: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'whether or not to automatically generate a text part for messages that are not given text',
        }),
        Type.Null(),
      ]),
    ),
    auto_html: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'whether or not to automatically generate an HTML part for messages that are not given HTML',
        }),
        Type.Null(),
      ]),
    ),
    inline_css: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'whether or not to automatically inline all CSS styles provided in the message HTML - only for HTML documents less than 256KB in size',
        }),
        Type.Null(),
      ]),
    ),
    url_strip_qs: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'whether or not to strip the query string from URLs when aggregating tracked URL data',
        }),
        Type.Null(),
      ]),
    ),
    preserve_recipients: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'whether or not to expose all recipients in to "To" header for each email',
        }),
        Type.Null(),
      ]),
    ),
    view_content_link: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'set to false to remove content logging for sensitive emails',
        }),
        Type.Null(),
      ]),
    ),
    bcc_address: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          description: "an optional address to receive an exact copy of each recipient's email",
        }),
        Type.Null(),
      ]),
    ),
    tracking_domain: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'a custom domain to use for tracking opens and clicks instead of mandrillapp.com',
        }),
        Type.Null(),
      ]),
    ),
    signing_domain: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'a custom domain to use for SPF/DKIM signing instead of mandrill (for "via" or "on behalf of" in email clients)',
        }),
        Type.Null(),
      ]),
    ),
    return_path_domain: Type.Optional(
      Type.Union([
        Type.String({ description: "a custom domain to use for the messages's return-path" }),
        Type.Null(),
      ]),
    ),
    merge: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
        }),
        Type.Null(),
      ]),
    ),
    merge_language: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('mailchimp'), Type.Literal('handlebars')], {
          description:
            'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
          default: 'mailchimp',
        }),
        Type.Null(),
      ]),
    ),
    global_merge_vars: Type.Optional(
      Type.Array(MergeVarSchema, {
        description:
          'global merge variables to use for all recipients. You can override these per recipient.',
      }),
    ),
    merge_vars: Type.Optional(
      Type.Array(
        Type.Object({
          rcpt: Type.Optional(
            Type.String({
              format: 'email',
              description: 'Email address of the recipient',
              examples: ['recipient.email@example.com'],
            }),
          ),
          vars: Type.Optional(
            Type.Array(MergeVarSchema, { description: 'Recipient-specific merge variables' }),
          ),
        }),
        {
          description:
            'per-recipient merge variables, which override global merge variables with the same name.',
        },
      ),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'an array of string to tag the message with. Stats are accumulated using tags, though we only store the first 100 we see, so this should not be unique or change frequently. Tags should be 50 characters or less. Any tags starting with an underscore are reserved for internal use and will cause errors.',
      }),
    ),
    subaccount: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'the unique id of a subaccount for this message - must already exist or will fail with an error',
        }),
        Type.Null(),
      ]),
    ),
    google_analytics_domains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'an array of strings indicating for which any matching URLs will automatically have Google Analytics parameters appended to their query string automatically.',
      }),
    ),
    google_analytics_campaign: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.String()], {
        description:
          "optional string indicating the value to set for the utm_campaign tracking parameter. If this isn't provided the email's from address will be used instead.",
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'metadata an associative array of user metadata. Mandrill will store this metadata and make it available for retrieval. In addition, you can select up to 10 metadata fields to index and make searchable using the Mandrill search api.',
          examples: [{ website: 'www.example.com' }],
        },
      ),
    ),
    recipient_metadata: Type.Optional(
      Type.Array(
        Type.Object({
          rcpt: Type.Optional(Type.String({ examples: ['recipient.email@example.com'] })),
          values: Type.Optional(Type.Object({}, { examples: [{ user_id: 123456 }] })),
        }),
        {
          description:
            'Per-recipient metadata that will override the global values specified in the metadata parameter.',
        },
      ),
    ),
    attachments: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(
            Type.String({
              description: 'the MIME type of the attachment',
              examples: ['text/plain'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'the file name of the attachment',
              examples: ['myfile.txt'],
            }),
          ),
          content: Type.Optional(
            Type.String({
              description: 'the content of the attachment as a base64-encoded string',
            }),
          ),
        }),
        { description: 'an array of supported attachments to add to the message' },
      ),
    ),
    images: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(
            Type.String({
              description: 'the MIME type of the image - must start with "image/"',
              examples: ['image/png'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description:
                'the content ID of the image - used <img src="cid:THIS_VALUE"> to reference the image in your HTML content',
            }),
          ),
          content: Type.Optional(
            Type.String({ description: 'the content of the image as a base64-encoded string' }),
          ),
        }),
        { description: 'an array of embedded images to add to the message' },
      ),
    ),
  },
  {
    ref: 'MessagesRequestComponent',
    description: 'Mandrill message payload for transactional email',
  },
)

export type MessagesRequestComponent = Static<typeof MessagesRequestComponentSchema>

export const MessagesRescheduleRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      id: Type.String({
        description:
          'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
        examples: ['I_dtFt2ZNPW5QD9-FaDU1A'],
      }),
      send_at: Type.String({
        format: 'date-time',
        description:
          "the new UTC timestamp when the message should sent. Mandrill can't time travel, so if you specify a time in past the message will be sent immediately",
        examples: ['2020-06-01 08:15:01'],
      }),
    }),
  ],
  { ref: 'MessagesRescheduleRequest', description: 'Request body for messages/reschedule' },
)

export type MessagesRescheduleRequest = Static<typeof MessagesRescheduleRequestSchema>

export const MessagesRescheduleResponseSchema = MessagesScheduledSchema

export type MessagesRescheduleResponse = Static<typeof MessagesRescheduleResponseSchema>

export const MessagesSearchRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      query: Type.Optional(
        Type.String({ description: 'search terms to find matching messages', examples: ['*'] }),
      ),
      date_from: Type.Optional(
        Type.Union([Type.String({ format: 'date', description: 'start date' }), Type.Null()]),
      ),
      date_to: Type.Optional(
        Type.Union([Type.String({ format: 'date', description: 'end date' }), Type.Null()]),
      ),
      tags: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), {
            description: 'an array of tag names to narrow the search to',
          }),
          Type.Null(),
        ]),
      ),
      senders: Type.Optional(
        Type.Union([
          Type.Array(Type.String({ format: 'email' }), {
            description: 'an array of sender addresses to narrow the search to',
          }),
          Type.Null(),
        ]),
      ),
      api_keys: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), {
            description: 'an array of API keys to narrow the search to',
          }),
          Type.Null(),
        ]),
      ),
      limit: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            'the maximum number of results to return, defaults to 100, upper limit of 1000',
          examples: [100],
        }),
      ),
    }),
  ],
  { ref: 'MessagesSearchRequest', description: 'Request body for messages/search' },
)

export type MessagesSearchRequest = Static<typeof MessagesSearchRequestSchema>

export const MessagesSearchResponseSchema = Type.Array(
  Type.Union([MessagesEmailInfoSchema, MessagesSmsInfoSchema]),
  {
    ref: 'MessagesSearchResponse',
    description:
      'Array of messages matching the search query (can include both email and SMS messages)',
  },
)

export type MessagesSearchResponse = Static<typeof MessagesSearchResponseSchema>

export const MessagesSearchTimeSeriesSchema = Type.Object(
  {
    time: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      description: 'The hour that the statistic occurred',
      examples: ['2025-08-29 18:00:00'],
    }),
    sent: Type.Integer({ description: 'The number of emails sent during the time period' }),
    opens: Type.Integer({ description: 'The number of emails opened during the time period' }),
    clicks: Type.Integer({ description: 'The number of clicks during the time period' }),
    hard_bounces: Type.Integer({
      description: 'The number of hard bounces during the time period',
    }),
    soft_bounces: Type.Integer({
      description: 'The number of soft bounces during the time period',
    }),
    rejects: Type.Integer({ description: 'The number of emails rejected during the time period' }),
    complaints: Type.Integer({
      description: 'The number of spam complaints during the time period',
    }),
    unsubs: Type.Integer({ description: 'The number of unsubscribes during the time period' }),
    unique_opens: Type.Integer({
      description: 'The number of unique opens during the time period',
    }),
    unique_clicks: Type.Integer({
      description: 'The number of unique clicks during the time period',
    }),
  },
  {
    ref: 'MessagesSearchTimeSeries',
    description: 'Time series data point for message search results',
  },
)

export type MessagesSearchTimeSeries = Static<typeof MessagesSearchTimeSeriesSchema>

export const MessagesSearchTimeSeriesRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      query: Type.Optional(
        Type.String({
          description: 'the search terms to find matching messages for',
          examples: ['email:gmail.com'],
        }),
      ),
      date_from: Type.Optional(
        Type.Union([
          Type.String({ format: 'date', description: 'start date', examples: ['2013-01-01'] }),
          Type.Null(),
        ]),
      ),
      date_to: Type.Optional(
        Type.Union([
          Type.String({ format: 'date', description: 'end date', examples: ['2013-01-02'] }),
          Type.Null(),
        ]),
      ),
      tags: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), {
            description:
              'an array of tag names to narrow the search to, will return messages that contain ANY of the tags',
            examples: [['password-reset', 'welcome']],
          }),
          Type.Null(),
        ]),
      ),
      senders: Type.Optional(
        Type.Union([
          Type.Array(Type.String({ format: 'email' }), {
            description:
              'an array of sender addresses to narrow the search to, will return messages sent by ANY of the senders',
            examples: [['sender@example.com']],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'MessagesSearchTimeSeriesRequest',
    description: 'Request body for messages/search-time-series',
  },
)

export type MessagesSearchTimeSeriesRequest = Static<typeof MessagesSearchTimeSeriesRequestSchema>

export const MessagesSearchTimeSeriesResponseSchema = Type.Array(MessagesSearchTimeSeriesSchema, {
  ref: 'MessagesSearchTimeSeriesResponse',
  description: 'Array of hourly message stats matching the search query',
})

export type MessagesSearchTimeSeriesResponse = Static<typeof MessagesSearchTimeSeriesResponseSchema>

export const MessagesSendMcTemplateRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      mc_template_id: Type.Integer({
        description: "the Mailchimp Transactional template ID from the user's account",
        examples: [12345],
      }),
      mc_template_version: Type.Optional(
        Type.Union([Type.Literal('draft'), Type.Literal('published')], {
          description:
            'which version of the template to use - "draft" for draft content or "published" for published content. Defaults to "published". Note: requesting "published" when the template has not been published will return a 404 error.',
          examples: ['published'],
        }),
      ),
      message: MessagesRequestComponentSchema,
      async: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
          }),
          Type.Null(),
        ]),
      ),
      ip_pool: Type.Optional(
        Type.String({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        }),
      ),
      send_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        }),
      ),
    }),
  ],
  {
    ref: 'MessagesSendMcTemplateRequest',
    description: 'Request body for messages/send-mc-template',
  },
)

export type MessagesSendMcTemplateRequest = Static<typeof MessagesSendMcTemplateRequestSchema>

export const MessagesSendResultSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description: 'The email address of the recipient',
      examples: ['recipient.email@example.com'],
    }),
    status: Type.Union(
      [
        Type.Literal('sent'),
        Type.Literal('queued'),
        Type.Literal('scheduled'),
        Type.Literal('rejected'),
        Type.Literal('invalid'),
      ],
      { description: 'The sending status of the recipient' },
    ),
    reject_reason: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('hard-bounce'),
            Type.Literal('soft-bounce'),
            Type.Literal('spam'),
            Type.Literal('unsub'),
            Type.Literal('custom'),
            Type.Literal('invalid-sender'),
            Type.Literal('invalid'),
            Type.Literal('test-mode-limit'),
            Type.Literal('unsigned'),
            Type.Literal('rule'),
          ],
          {
            description: 'The reason for the rejection if the recipient status is rejected',
            examples: [null],
          },
        ),
        Type.Null(),
      ]),
    ),
    queued_reason: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('attachments'),
            Type.Literal('multiple-recipients'),
            Type.Literal('free-trial-sends-exhausted'),
            Type.Literal('hourly-quota-exhausted'),
            Type.Literal('monthly-limit-reached'),
            Type.Literal('sending-paused'),
            Type.Literal('sending-suspended'),
            Type.Literal('account-suspended'),
            Type.Literal('sending-backlogged'),
          ],
          {
            description: 'The reason for the queuing if the recipient status is queued',
            examples: [null],
          },
        ),
        Type.Null(),
      ]),
    ),
    _id: Type.String({ description: "The message's unique id" }),
  },
  { ref: 'MessagesSendResult', description: 'The sending results for a single recipient' },
)

export type MessagesSendResult = Static<typeof MessagesSendResultSchema>

export const MessagesSendResponseSchema = Type.Array(MessagesSendResultSchema, {
  ref: 'MessagesSendResponse',
  description: 'Array of send results, one per recipient',
})

export type MessagesSendResponse = Static<typeof MessagesSendResponseSchema>

export const MessagesSendMcTemplateResponseSchema = MessagesSendResponseSchema

export type MessagesSendMcTemplateResponse = Static<typeof MessagesSendMcTemplateResponseSchema>

export const MessagesSendRawRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      raw_message: Type.String({ description: 'the full MIME document of an email message' }),
      from_email: Type.Optional(
        Type.Union([
          Type.String({
            format: 'email',
            description:
              "optionally define the sender address - otherwise we'll use the address found in the provided headers",
          }),
          Type.Null(),
        ]),
      ),
      from_name: Type.Optional(
        Type.Union([
          Type.String({ description: 'optionally define the sender alias' }),
          Type.Null(),
        ]),
      ),
      to: Type.Optional(
        Type.Array(Type.String({ format: 'email' }), {
          description:
            "optionally define the recipient to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
          examples: [['recipient.email@example.com']],
        }),
      ),
      async: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
          }),
          Type.Null(),
        ]),
      ),
      ip_pool: Type.Optional(
        Type.String({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        }),
      ),
      send_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        }),
      ),
      return_path_domain: Type.Optional(
        Type.Union([
          Type.String({
            description: "a custom domain to use for the messages' return-path",
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'MessagesSendRawRequest', description: 'Request body for messages/send-raw' },
)

export type MessagesSendRawRequest = Static<typeof MessagesSendRawRequestSchema>

export const MessagesSendRawResponseSchema = MessagesSendResponseSchema

export type MessagesSendRawResponse = Static<typeof MessagesSendRawResponseSchema>

export const MessagesSendRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      message: MessagesRequestComponentSchema,
      async: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
          }),
          Type.Null(),
        ]),
      ),
      ip_pool: Type.Optional(
        Type.String({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        }),
      ),
      send_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        }),
      ),
    }),
  ],
  { ref: 'MessagesSendRequest', description: 'Request body for messages/send' },
)

export type MessagesSendRequest = Static<typeof MessagesSendRequestSchema>

export const MessagesSendSmsRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      message: Type.Object({
        sms: Type.Object({
          text: Type.String({
            description: 'The SMS message content to be sent.',
            examples: ['Hello from Mandrill SMS!'],
          }),
          to: Type.Array(Type.String({ pattern: '^\\+[1-9]\\d{1,14}$' }), {
            description: 'The phone numbers to send the SMS to.',
            examples: [['+10000000000', '+10000000001']],
          }),
          from: Type.String({
            description: 'The phone number to send the SMS from.',
            examples: ['+10000000000'],
          }),
          consent: Type.Union(
            [
              Type.Literal('onetime'),
              Type.Literal('recurring'),
              Type.Literal('recurring-no-confirm'),
            ],
            { description: 'The consent type for this SMS', examples: ['onetime'] },
          ),
          track_clicks: Type.Optional(
            Type.Boolean({
              description: 'whether or not to turn on click tracking for the message',
            }),
          ),
        }),
        merge: Type.Optional(
          Type.Boolean({
            description:
              'Whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
          }),
        ),
        merge_language: Type.Optional(
          Type.String({
            description:
              'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
          }),
        ),
        global_merge_vars: Type.Optional(
          Type.Array(MergeVarSchema, {
            description:
              'global merge variables to use for all recipients. You can override these per recipient.',
          }),
        ),
        merge_vars: Type.Optional(
          Type.Array(
            Type.Object({
              rcpt: Type.Optional(
                Type.String({
                  pattern: '^\\+[1-9]\\d{1,14}$',
                  description: 'Phone number of the recipient',
                  examples: ['+11234567890'],
                }),
              ),
              vars: Type.Optional(
                Type.Array(MergeVarSchema, { description: 'Recipient-specific merge variables' }),
              ),
            }),
            {
              description:
                'per-recipient merge variables, which override global merge variables with the same name.',
            },
          ),
        ),
      }),
      async: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send-sms will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'MessagesSendSmsRequest', description: 'Request body for messages/send-sms' },
)

export type MessagesSendSmsRequest = Static<typeof MessagesSendSmsRequestSchema>

export const MessagesSmsMessageSchema = Type.Object(
  {
    to: Type.String({
      pattern: '^\\+[1-9]\\d{1,14}$',
      description: 'The phone number of the recipient',
      examples: ['+10000000000'],
    }),
    from: Type.String({
      description: 'The phone number of the sender',
      examples: ['+10000000000'],
    }),
    status: Type.Union(
      [
        Type.Literal('sent'),
        Type.Literal('queued'),
        Type.Literal('scheduled'),
        Type.Literal('rejected'),
        Type.Literal('invalid'),
      ],
      { description: 'The sending status of the recipient', examples: ['sent'] },
    ),
    reject_reason: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('hard-bounce'),
            Type.Literal('soft-bounce'),
            Type.Literal('spam'),
            Type.Literal('unsub'),
            Type.Literal('custom'),
            Type.Literal('invalid-sender'),
            Type.Literal('invalid'),
            Type.Literal('test-mode-limit'),
            Type.Literal('unsigned'),
            Type.Literal('rule'),
          ],
          {
            description: 'The reason for the rejection if the recipient status is rejected',
            examples: [null],
          },
        ),
        Type.Null(),
      ]),
    ),
    queue_reason: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('async requested by user'), Type.Literal('multiple recipients')], {
          description: 'The reason for the queuing if the recipient status is queued',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    _id: Type.String({
      description: "The message's unique id",
      examples: ['d451905551f64e279440e833d25b7ff0'],
    }),
  },
  { ref: 'MessagesSmsMessage', description: 'The sending results for a single SMS recipient' },
)

export type MessagesSmsMessage = Static<typeof MessagesSmsMessageSchema>

export const MessagesSendSmsResponseSchema = Type.Array(MessagesSmsMessageSchema, {
  ref: 'MessagesSendSmsResponse',
  description: 'Array of SMS send results, one per recipient',
})

export type MessagesSendSmsResponse = Static<typeof MessagesSendSmsResponseSchema>

export const MessagesSendTemplateRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      template_name: Type.String({
        description:
          "the immutable slug of a template that exists in the user's account. Make sure you don't use the template name as this one might change.",
      }),
      template_content: Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'the name of the mc:edit editable region to inject into' }),
          ),
          content: Type.Optional(Type.String({ description: 'the content to inject' })),
        }),
        {
          description:
            'an array of template content to send. Each item in the array should be a struct with two keys - name: the name of the content block to set the content for, and content: the actual content to put into the block',
        },
      ),
      message: MessagesRequestComponentSchema,
      async: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
          }),
          Type.Null(),
        ]),
      ),
      ip_pool: Type.Optional(
        Type.String({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        }),
      ),
      send_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        }),
      ),
    }),
  ],
  { ref: 'MessagesSendTemplateRequest', description: 'Request body for messages/send-template' },
)

export type MessagesSendTemplateRequest = Static<typeof MessagesSendTemplateRequestSchema>

export const MessagesSendTemplateResponseSchema = MessagesSendResponseSchema

export type MessagesSendTemplateResponse = Static<typeof MessagesSendTemplateResponseSchema>

export const MetadataAddRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        name: Type.String({
          maxLength: 64,
          description: 'A unique identifier for the metadata field',
          examples: ['group_id'],
        }),
        view_template: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 1024,
              description:
                'Optional Mustache template to control how the metadata is rendered in your activity log',
              examples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'MetadataAddRequest',
    description: 'Request payload for adding a custom metadata field',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        name: 'group_id',
        view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
      },
    ],
  },
)

export type MetadataAddRequest = Static<typeof MetadataAddRequestSchema>

export const MetadataResponseDataSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 64,
      description: 'Unique identifier for the metadata field',
      examples: ['group_id'],
    }),
    state: Type.Union(
      [
        Type.Literal('active'),
        Type.Literal('delete'),
        Type.Literal('index'),
        Type.Literal('failed'),
      ],
      { description: 'Current state of the metadata field', examples: ['active'] },
    ),
    view_template: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1024,
          description: 'Mustache template to control how the metadata is rendered in activity logs',
          examples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MetadataResponseData',
    additionalProperties: false,
    description: 'Response data for metadata field operations',
    examples: [
      {
        name: 'group_id',
        state: 'active',
        view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
      },
    ],
  },
)

export type MetadataResponseData = Static<typeof MetadataResponseDataSchema>

export const MetadataAddResponseSchema = MetadataResponseDataSchema

export type MetadataAddResponse = Static<typeof MetadataAddResponseSchema>

export const MetadataDeleteRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        name: Type.String({
          maxLength: 64,
          description: 'The unique identifier of the metadata field to delete',
          examples: ['group_id'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'MetadataDeleteRequest',
    description: 'Request payload for deleting a custom metadata field',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'group_id' }],
  },
)

export type MetadataDeleteRequest = Static<typeof MetadataDeleteRequestSchema>

export const MetadataDeleteResponseSchema = MetadataResponseDataSchema

export type MetadataDeleteResponse = Static<typeof MetadataDeleteResponseSchema>

export const MetadataListRequestSchema = ApiKeySchema

export type MetadataListRequest = Static<typeof MetadataListRequestSchema>

export const MetadataListResponseSchema = Type.Array(MetadataResponseDataSchema, {
  ref: 'MetadataListResponse',
  description: 'List of custom metadata fields for the account',
})

export type MetadataListResponse = Static<typeof MetadataListResponseSchema>

export const MetadataSchema = MetadataResponseDataSchema

export type Metadata = Static<typeof MetadataSchema>

export const MetadataUpdateRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        name: Type.String({
          maxLength: 64,
          description: 'The unique identifier of the metadata field to update',
          examples: ['group_id'],
        }),
        view_template: Type.String({
          maxLength: 1024,
          description:
            'Mustache template to control how the metadata is rendered in your activity log',
          examples: ['<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'MetadataUpdateRequest',
    description: 'Request payload for updating a custom metadata field',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        name: 'group_id',
        view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
      },
    ],
  },
)

export type MetadataUpdateRequest = Static<typeof MetadataUpdateRequestSchema>

export const MetadataUpdateResponseSchema = MetadataResponseDataSchema

export type MetadataUpdateResponse = Static<typeof MetadataUpdateResponseSchema>

export const RejectsAddRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        email: Type.String({
          format: 'email',
          description: 'An email address to block',
          examples: ['user@example.com'],
        }),
        comment: Type.Optional(
          Type.String({
            description: 'An optional comment describing the rejection',
            examples: ['Manually blocked due to spam complaints'],
          }),
        ),
        subaccount: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'An optional unique identifier for the subaccount to limit the blacklist entry',
            examples: ['cust-123'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'RejectsAddRequest',
    description: 'Request payload for adding an email to the rejection blacklist',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        email: 'user@example.com',
        comment: 'Manually blocked due to spam complaints',
        subaccount: 'cust-123',
      },
    ],
  },
)

export type RejectsAddRequest = Static<typeof RejectsAddRequestSchema>

export const RejectsAddResponseSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description: 'The email address you provided',
      examples: ['user@example.com'],
    }),
    added: Type.Boolean({ description: 'Whether the operation succeeded', examples: [true] }),
  },
  {
    ref: 'RejectsAddResponse',
    additionalProperties: false,
    description: 'Response for adding an email to the rejection blacklist',
    examples: [{ email: 'user@example.com', added: true }],
  },
)

export type RejectsAddResponse = Static<typeof RejectsAddResponseSchema>

export const RejectsAddSmsRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        phone: Type.String({
          description: 'A phone number to block in E.164 format',
          examples: ['+12025551234'],
        }),
        comment: Type.Optional(
          Type.String({
            description: 'An optional comment describing the rejection',
            examples: ['Manually blocked due to spam'],
          }),
        ),
        subaccount: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'An optional unique identifier for the subaccount to limit the denylist entry',
            examples: ['cust-123'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'RejectsAddSmsRequest',
    description: 'Request payload for adding a phone number to the SMS rejection denylist',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        phone: '+12025551234',
        comment: 'Manually blocked due to spam',
        subaccount: 'cust-123',
      },
    ],
  },
)

export type RejectsAddSmsRequest = Static<typeof RejectsAddSmsRequestSchema>

export const RejectsSmsRejectSchema = Type.Object(
  {
    phone: Type.String({
      description: 'The phone number you provided',
      examples: ['+12025551234'],
    }),
    added: Type.Optional(Type.Boolean({ description: 'Whether the add operation succeeded' })),
    deleted: Type.Optional(Type.Boolean({ description: 'Whether the delete operation succeeded' })),
    subaccount: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The subaccount denylist that the phone number was affected in, if any',
          examples: ['cust-123'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'RejectsSmsReject',
    additionalProperties: false,
    description: 'Response for adding or deleting a phone number from the SMS rejection denylist',
    examples: [{ phone: '+12025551234', added: true }],
  },
)

export type RejectsSmsReject = Static<typeof RejectsSmsRejectSchema>

export const RejectsAddSmsResponseSchema = RejectsSmsRejectSchema

export type RejectsAddSmsResponse = Static<typeof RejectsAddSmsResponseSchema>

export const RejectsDeleteRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        email: Type.String({
          format: 'email',
          description: 'An email address to remove from the blacklist',
          examples: ['user@example.com'],
        }),
        subaccount: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'An optional unique identifier for the subaccount to limit the blacklist deletion',
            examples: ['cust-123'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'RejectsDeleteRequest',
    description: 'Request payload for deleting an email from the rejection blacklist',
    examples: [
      { key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user@example.com', subaccount: 'cust-123' },
    ],
  },
)

export type RejectsDeleteRequest = Static<typeof RejectsDeleteRequestSchema>

export const RejectsDeleteResponseSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description: 'The email address that was removed from the blacklist',
      examples: ['user@example.com'],
    }),
    deleted: Type.Boolean({
      description: 'Whether the address was deleted successfully',
      examples: [true],
    }),
    subaccount: Type.Optional(
      Type.String({
        description: 'The subaccount blacklist that the address was removed from, if any',
        examples: ['cust-123'],
      }),
    ),
  },
  {
    ref: 'RejectsDeleteResponse',
    additionalProperties: false,
    description: 'Response for deleting an email from the rejection blacklist',
    examples: [{ email: 'user@example.com', deleted: true, subaccount: 'cust-123' }],
  },
)

export type RejectsDeleteResponse = Static<typeof RejectsDeleteResponseSchema>

export const RejectsDeleteSmsRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        phone: Type.String({
          description: 'A phone number in E.164 format',
          examples: ['+12025551234'],
        }),
        subaccount: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'An optional unique identifier for the subaccount to limit the denylist deletion',
            examples: ['cust-123'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'RejectsDeleteSmsRequest',
    description: 'Request payload for deleting a phone number from the SMS rejection denylist',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', phone: '+12025551234', subaccount: 'cust-123' }],
  },
)

export type RejectsDeleteSmsRequest = Static<typeof RejectsDeleteSmsRequestSchema>

export const RejectsDeleteSmsResponseSchema = RejectsSmsRejectSchema

export type RejectsDeleteSmsResponse = Static<typeof RejectsDeleteSmsResponseSchema>

export const RejectsListRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        email: Type.Optional(
          Type.String({
            description: 'An optional email address to search by',
            examples: ['user@example.com'],
          }),
        ),
        include_expired: Type.Optional(
          Type.Boolean({
            description: 'Whether to include rejections that have already expired',
            examples: [false],
          }),
        ),
        subaccount: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'An optional unique identifier for the subaccount to limit the blacklist',
            examples: ['cust-123'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'RejectsListRequest',
    description: 'Request payload for retrieving email rejection blacklist',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        email: 'user@example.com',
        include_expired: false,
        subaccount: 'cust-123',
      },
    ],
  },
)

export type RejectsListRequest = Static<typeof RejectsListRequestSchema>

export const RejectsListResponseSchema = Type.Array(
  Type.Object(
    {
      email: Type.String({
        format: 'email',
        description: 'The email that is blocked',
        examples: ['user@example.com'],
      }),
      reason: Type.Union(
        [
          Type.Literal('hard-bounce'),
          Type.Literal('soft-bounce'),
          Type.Literal('spam'),
          Type.Literal('unsub'),
          Type.Literal('custom'),
        ],
        { description: 'The type of event that caused this rejection', examples: ['hard-bounce'] },
      ),
      detail: Type.String({
        description:
          'Extended details about the event, such as the SMTP diagnostic for bounces or the comment for manually-created rejections',
        examples: ['550 5.1.1 User unknown'],
      }),
      created_at: Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        description: 'When the email was added to the blocklist',
        examples: ['2023-01-15 10:30:00'],
      }),
      last_event_at: Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        description:
          'The timestamp of the most recent event that either created or renewed this rejection',
        examples: ['2023-01-15 10:30:00'],
      }),
      expires_at: Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        description: 'When the blocklist entry will expire (this may be in the past)',
        examples: ['2023-02-15 10:30:00'],
      }),
      expired: Type.Boolean({
        description: 'Whether the blocklist entry has expired',
        examples: [false],
      }),
      sender: Type.Optional(
        Type.Union([
          Type.Object(
            {
              address: Type.Optional(
                Type.String({
                  format: 'email',
                  description: "The sender's email address",
                  examples: ['sender@example.com'],
                }),
              ),
              created_at: Type.Optional(
                Type.String({
                  pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
                  description:
                    'The date and time that the sender was first seen by Mandrill as a UTC date string in YYYY-MM-DD HH:MM:SS format',
                  examples: ['2023-01-01 00:00:00'],
                }),
              ),
              sent: Type.Optional(
                Type.Integer({
                  description: 'The total number of messages sent by this sender',
                  examples: [100],
                }),
              ),
              hard_bounces: Type.Optional(
                Type.Integer({
                  description: 'The total number of hard bounces by messages by this sender',
                  examples: [5],
                }),
              ),
              soft_bounces: Type.Optional(
                Type.Integer({
                  description: 'The total number of soft bounces by messages by this sender',
                  examples: [2],
                }),
              ),
              rejects: Type.Optional(
                Type.Integer({
                  description: 'The total number of rejected messages by this sender',
                  examples: [7],
                }),
              ),
              complaints: Type.Optional(
                Type.Integer({
                  description:
                    'The total number of spam complaints received for messages by this sender',
                  examples: [1],
                }),
              ),
              unsubs: Type.Optional(
                Type.Integer({
                  description:
                    'The total number of unsubscribe requests received for messages by this sender',
                  examples: [3],
                }),
              ),
            },
            { description: 'The sender that this blocklist entry applies to, or null if none' },
          ),
          Type.Null(),
        ]),
      ),
      subaccount: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The subaccount that this denylist entry applies to, or null if none',
            examples: ['subaccount-123'],
          }),
          Type.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  {
    ref: 'RejectsListResponse',
    description: 'Response containing up to 1000 rejection blacklist entries',
    examples: [
      [
        {
          email: 'user1@example.com',
          reason: 'hard-bounce',
          detail: '550 5.1.1 User unknown',
          created_at: '2023-01-15 10:30:00',
          last_event_at: '2023-01-15 10:30:00',
          expires_at: '2023-02-15 10:30:00',
          expired: false,
          sender: null,
          subaccount: null,
        },
        {
          email: 'user2@example.com',
          reason: 'spam',
          detail: 'Manually blocked due to spam complaints',
          created_at: '2023-01-10 14:20:00',
          last_event_at: '2023-01-10 14:20:00',
          expires_at: '2023-02-10 14:20:00',
          expired: false,
          sender: {
            address: 'sender@example.com',
            created_at: '2023-01-01 00:00:00',
            sent: 100,
            hard_bounces: 5,
            soft_bounces: 2,
            rejects: 7,
            complaints: 1,
            unsubs: 3,
          },
          subaccount: 'subaccount-123',
        },
      ],
    ],
  },
)

export type RejectsListResponse = Static<typeof RejectsListResponseSchema>

export const RejectsListSmsRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        phone: Type.Optional(
          Type.String({
            description: 'An optional phone number to search by in E.164 format',
            examples: ['+12025551234'],
          }),
        ),
        include_expired: Type.Optional(
          Type.Boolean({
            description: 'Whether to include rejections that have already expired',
            examples: [false],
          }),
        ),
        subaccount: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'An optional unique identifier for the subaccount to limit the denylist',
            examples: ['cust-123'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'RejectsListSmsRequest',
    description: 'Request payload for retrieving the SMS rejection denylist',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        phone: '+12025551234',
        include_expired: false,
        subaccount: 'cust-123',
      },
    ],
  },
)

export type RejectsListSmsRequest = Static<typeof RejectsListSmsRequestSchema>

export const RejectsListSmsResponseSchema = Type.Array(
  Type.Object(
    {
      phone: Type.String({
        description: 'The phone number on the denylist',
        examples: ['+12025551234'],
      }),
      created_at: Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        description: 'The date and time that the entry was created',
        examples: ['2023-01-15 10:30:00'],
      }),
      expires_at: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
            description: 'The date and time that the entry expires',
            examples: ['2023-02-15 10:30:00'],
          }),
          Type.Null(),
        ]),
      ),
      expired: Type.Boolean({ description: 'Whether the entry has expired', examples: [false] }),
      subaccount: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The subaccount that the entry belongs to',
            examples: ['cust-123'],
          }),
          Type.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  {
    ref: 'RejectsListSmsResponse',
    description: 'Response containing up to 1000 SMS rejection denylist entries',
    examples: [
      [
        {
          phone: '+12025551234',
          created_at: '2023-01-15 10:30:00',
          expires_at: null,
          expired: false,
          subaccount: null,
        },
      ],
    ],
  },
)

export type RejectsListSmsResponse = Static<typeof RejectsListSmsResponseSchema>

export const SendersAddDomainRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({ domain: Type.String({ maxLength: 255, examples: ['example.com'] }) }),
  ],
  { ref: 'SendersAddDomainRequest', description: 'Request body for adding a sender domain.' },
)

export type SendersAddDomainRequest = Static<typeof SendersAddDomainRequestSchema>

export const VerificationDetailSchema = Type.Object(
  {
    valid: Type.Optional(Type.Boolean({ description: 'Whether this verification is valid.' })),
    valid_after: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that this verification was last tested.',
      }),
    ),
    error: Type.Optional(
      Type.String({ description: 'An error message indicating why the verification failed.' }),
    ),
  },
  { ref: 'VerificationDetail', description: 'Details about the verification status of a domain.' },
)

export type VerificationDetail = Static<typeof VerificationDetailSchema>

export const DmarcDetailSchema = Type.Object(
  {
    valid: Type.Optional(Type.Boolean({ description: 'Whether this verification is valid.' })),
    error: Type.Optional(
      Type.String({ description: 'An error message indicating why the verification failed.' }),
    ),
  },
  { ref: 'DmarcDetail', description: 'Details about the DMARC status of a domain.' },
)

export type DmarcDetail = Static<typeof DmarcDetailSchema>

export const SendersSenderDomainSchema = Type.Object(
  {
    domain: Type.Optional(Type.String({ examples: ['example.com'] })),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the sending domain was first seen.',
      }),
    ),
    last_tested_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the sending domain was last tested.',
      }),
    ),
    spf: Type.Optional(VerificationDetailSchema),
    dkim: Type.Optional(VerificationDetailSchema),
    dkim2: Type.Optional(VerificationDetailSchema),
    dmarc: Type.Optional(DmarcDetailSchema),
    verified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time that the sending domain was verified.',
      }),
    ),
    valid_signing: Type.Optional(
      Type.Boolean({ description: 'Whether this domain can be used to sign messages.' }),
    ),
    verify_txt_key: Type.Optional(
      Type.String({ description: 'The key for the TXT record used to verify the domain.' }),
    ),
  },
  {
    ref: 'SendersSenderDomain',
    description: 'A domain used for sending by the account, including verification status.',
  },
)

export type SendersSenderDomain = Static<typeof SendersSenderDomainSchema>

export const SendersAddDomainResponseSchema = SendersSenderDomainSchema

export type SendersAddDomainResponse = Static<typeof SendersAddDomainResponseSchema>

export const SendersCheckDomainRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({ domain: Type.String({ maxLength: 255, examples: ['example.com'] }) }),
  ],
  { ref: 'SendersCheckDomainRequest', description: 'Request body for checking a sender domain.' },
)

export type SendersCheckDomainRequest = Static<typeof SendersCheckDomainRequestSchema>

export const SendersCheckDomainResponseSchema = SendersSenderDomainSchema

export type SendersCheckDomainResponse = Static<typeof SendersCheckDomainResponseSchema>

export const SendersDeleteDomainRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({
      domain: Type.String({
        maxLength: 255,
        description: 'the domain name to delete',
        examples: ['example.com'],
      }),
    }),
  ],
  { ref: 'SendersDeleteDomainRequest', description: 'Request body for deleting a sender domain.' },
)

export type SendersDeleteDomainRequest = Static<typeof SendersDeleteDomainRequestSchema>

export const SendersDeleteDomainResponseSchema = SendersSenderDomainSchema

export type SendersDeleteDomainResponse = Static<typeof SendersDeleteDomainResponseSchema>

export const SendersDomainsRequestSchema = ApiKeySchema

export type SendersDomainsRequest = Static<typeof SendersDomainsRequestSchema>

export const SendersDomainsResponseSchema = Type.Array(SendersSenderDomainSchema, {
  ref: 'SendersDomainsResponse',
  description: 'Array of sender domain information for each sending domain used by the account',
})

export type SendersDomainsResponse = Static<typeof SendersDomainsResponseSchema>

export const SendersHourStatSchema = Type.Object(
  {
    time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC hour in YYYY-MM-DD HH:MM:SS',
        examples: ['2013-01-01 15:30:27'],
      }),
    ),
    sent: Type.Optional(Type.Integer()),
    hard_bounces: Type.Optional(Type.Integer()),
    soft_bounces: Type.Optional(Type.Integer()),
    rejects: Type.Optional(Type.Integer()),
    complaints: Type.Optional(Type.Integer()),
    opens: Type.Optional(Type.Integer()),
    unique_opens: Type.Optional(Type.Integer()),
    clicks: Type.Optional(Type.Integer()),
    unique_clicks: Type.Optional(Type.Integer()),
  },
  { ref: 'SendersHourStat', description: 'Hourly stats row for a sender over the last 30 days.' },
)

export type SendersHourStat = Static<typeof SendersHourStatSchema>

export const SendersInfoRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        address: Type.String({
          format: 'email',
          description: 'The email address of the sender',
          examples: ['sender.example@mandrillapp.com'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'SendersInfoRequest',
    description: 'Request payload for retrieving detailed information about a single sender',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', address: 'sender.example@mandrillapp.com' }],
  },
)

export type SendersInfoRequest = Static<typeof SendersInfoRequestSchema>

export const SendersInfoResponseSchema = Type.Intersect(
  [
    SenderSchema,
    Type.Object({
      stats: Type.Optional(
        Type.Object({
          today: Type.Optional(StatsWindowSchema),
          last_7_days: Type.Optional(StatsWindowSchema),
          last_30_days: Type.Optional(StatsWindowSchema),
          last_60_days: Type.Optional(StatsWindowSchema),
          last_90_days: Type.Optional(StatsWindowSchema),
        }),
      ),
    }),
  ],
  { ref: 'SendersInfoResponse', description: 'Detailed sender info including time-window stats.' },
)

export type SendersInfoResponse = Static<typeof SendersInfoResponseSchema>

export const SendersListRequestSchema = ApiKeySchema

export type SendersListRequest = Static<typeof SendersListRequestSchema>

export const SendersListResponseSchema = Type.Array(SenderSchema, {
  ref: 'SendersListResponse',
  description: 'Array of sender information for each sending address used by the account',
})

export type SendersListResponse = Static<typeof SendersListResponseSchema>

export const SendersTimeSeriesRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        address: Type.String({
          format: 'email',
          description: 'The email address of the sender',
          examples: ['sender.example@mandrillapp.com'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'SendersTimeSeriesRequest',
    description: 'Request payload for retrieving hourly stats for a sender',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', address: 'sender.example@mandrillapp.com' }],
  },
)

export type SendersTimeSeriesRequest = Static<typeof SendersTimeSeriesRequestSchema>

export const SendersTimeSeriesResponseSchema = Type.Array(SendersHourStatSchema, {
  ref: 'SendersTimeSeriesResponse',
  description: 'Array of hourly stats for a sender over the last 30 days',
})

export type SendersTimeSeriesResponse = Static<typeof SendersTimeSeriesResponseSchema>

export const SendersVerifyDomainRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        domain: Type.String({
          description: 'A domain name at which you can receive email',
          examples: ['example.com'],
        }),
        mailbox: Type.String({
          description: 'A mailbox at the domain where the verification email should be sent',
          examples: ['postmaster'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'SendersVerifyDomainRequest',
    description: 'Request payload for sending a verification email to verify ownership of a domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'example.com', mailbox: 'postmaster' }],
  },
)

export type SendersVerifyDomainRequest = Static<typeof SendersVerifyDomainRequestSchema>

export const SendersVerifyDomainResponseSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('sent'), Type.Literal('already_verified')]),
    domain: Type.String(),
    email: Type.String({ format: 'email' }),
  },
  {
    ref: 'SendersVerifyDomainResponse',
    description: 'Result of a sender domain verification email request.',
    examples: [{ status: 'sent', domain: 'example.com', email: 'postmaster@example.com' }],
  },
)

export type SendersVerifyDomainResponse = Static<typeof SendersVerifyDomainResponseSchema>

export const SubaccountsAddRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        id: Type.String({
          maxLength: 255,
          description: 'A unique identifier for the subaccount to be used in sending calls',
          examples: ['cust-123'],
        }),
        name: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 1024,
              description: 'An optional display name to further identify the subaccount',
              examples: ['ABC Widgets, Inc.'],
            }),
            Type.Null(),
          ]),
        ),
        notes: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Optional extra text to associate with the subaccount',
              examples: ['Free plan user, signed up on 2013-01-01 12:00:00'],
            }),
            Type.Null(),
          ]),
        ),
        custom_quota: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
              examples: [null],
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'SubaccountsAddRequest',
    description: 'Request payload for creating a new subaccount',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        id: 'cust-123',
        name: 'ABC Widgets, Inc.',
        notes: 'Free plan user, signed up on 2013-01-01 12:00:00',
        custom_quota: null,
      },
    ],
  },
)

export type SubaccountsAddRequest = Static<typeof SubaccountsAddRequestSchema>

export const SubaccountsSubaccountSchema = Type.Object(
  {
    id: Type.String({
      maxLength: 255,
      description: 'Unique identifier for the subaccount',
      examples: ['4532345'],
    }),
    name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Optional display name for the subaccount',
        examples: ['My Subaccount'],
      }),
    ),
    created_at: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      description: 'Date and time the subaccount was created in UTC YYYY-MM-DD HH:MM:SS format',
      examples: ['2025-08-29 18:48:02.82578'],
    }),
    first_sent_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
          description:
            'Date and time that the subaccount first sent as a UTC string in YYYY-MM-DD HH:MM:SS format',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Union([Type.Literal('active'), Type.Literal('paused')], {
      description: 'Current sending status of the subaccount',
      examples: ['active'],
    }),
    reputation: Type.Integer({
      maximum: 100,
      description: 'Subaccount reputation on a scale from 0 to 100',
      examples: [33],
    }),
    sent_weekly: Type.Integer({
      description:
        'Number of emails the subaccount has sent so far this week (weeks start on midnight Monday, UTC)',
      examples: [0],
    }),
    sent_monthly: Type.Integer({
      description:
        'Number of emails the subaccount has sent so far this month (months start on midnight of the 1st, UTC)',
      examples: [0],
    }),
    sent_total: Type.Integer({
      description: 'Number of emails the subaccount has sent since it was created',
      examples: [0],
    }),
    custom_quota: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Optional manual hourly quota for the subaccount. Only present when explicitly set during creation/update',
      }),
    ),
  },
  {
    ref: 'SubaccountsSubaccount',
    description:
      'Basic subaccount information returned by most operations (add, update, delete, pause, resume, list)',
  },
)

export type SubaccountsSubaccount = Static<typeof SubaccountsSubaccountSchema>

export const SubaccountsAddResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsAddResponse = Static<typeof SubaccountsAddResponseSchema>

export const SubaccountsDeleteRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        id: Type.String({
          description: 'The unique identifier of the subaccount to delete',
          examples: ['cust-123'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'SubaccountsDeleteRequest',
    description: 'Request payload for deleting a subaccount',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  },
)

export type SubaccountsDeleteRequest = Static<typeof SubaccountsDeleteRequestSchema>

export const SubaccountsDeleteResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsDeleteResponse = Static<typeof SubaccountsDeleteResponseSchema>

export const SubaccountsInfoRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        id: Type.String({
          description: 'The unique identifier of the subaccount to query',
          examples: ['cust-123'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'SubaccountsInfoRequest',
    description: 'Request payload for subaccount operations requiring only a subaccount ID',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  },
)

export type SubaccountsInfoRequest = Static<typeof SubaccountsInfoRequestSchema>

export const SubaccountsInfoResponseSchema = Type.Intersect(
  [
    SubaccountsSubaccountSchema,
    Type.Object({
      sent_hourly: Type.Integer({
        description: 'Number of emails the subaccount has sent in the last hour',
        examples: [0],
      }),
      hourly_quota: Type.Integer({
        description: 'Current hourly quota for the subaccount, either manual or reputation-based',
        examples: [250],
      }),
      notes: Type.String({
        description: 'Optional extra text to associate with the subaccount',
        examples: [''],
      }),
      last_30_days: StatsWindowSchema,
    }),
  ],
  {
    ref: 'SubaccountsInfoResponse',
    description:
      'Complete subaccount information including sending statistics and configuration (returned by info endpoint)',
  },
)

export type SubaccountsInfoResponse = Static<typeof SubaccountsInfoResponseSchema>

export const SubaccountsListRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        q: Type.Optional(
          Type.String({
            description: "An optional prefix to filter the subaccounts' ids and names",
            examples: ['cust-1'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'SubaccountsListRequest',
    description: 'Request payload for listing subaccounts, optionally filtered by a prefix',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', q: 'cust-1' }],
  },
)

export type SubaccountsListRequest = Static<typeof SubaccountsListRequestSchema>

export const SubaccountsListResponseSchema = Type.Array(SubaccountsSubaccountSchema, {
  ref: 'SubaccountsListResponse',
  description: 'List of subaccounts for the account, up to a maximum of 1,000',
})

export type SubaccountsListResponse = Static<typeof SubaccountsListResponseSchema>

export const SubaccountsPauseRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        id: Type.String({
          description: 'The unique identifier of the subaccount to pause',
          examples: ['cust-123'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'SubaccountsPauseRequest',
    description: 'Request payload for pausing a subaccount',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  },
)

export type SubaccountsPauseRequest = Static<typeof SubaccountsPauseRequestSchema>

export const SubaccountsPauseResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsPauseResponse = Static<typeof SubaccountsPauseResponseSchema>

export const SubaccountsResumeRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        id: Type.String({
          description: 'The unique identifier of the subaccount to resume',
          examples: ['cust-123'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'SubaccountsResumeRequest',
    description: 'Request payload for resuming a paused subaccount',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' }],
  },
)

export type SubaccountsResumeRequest = Static<typeof SubaccountsResumeRequestSchema>

export const SubaccountsResumeResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsResumeResponse = Static<typeof SubaccountsResumeResponseSchema>

export const SubaccountsUpdateRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        id: Type.String({
          description: 'The unique identifier of the subaccount to update',
          examples: ['cust-123'],
        }),
        name: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 1024,
              description: 'An optional display name to further identify the subaccount',
              examples: ['ABC Widgets, Inc.'],
            }),
            Type.Null(),
          ]),
        ),
        notes: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Optional extra text to associate with the subaccount',
              examples: ['Free plan user, signed up on 2013-01-01 12:00:00'],
            }),
            Type.Null(),
          ]),
        ),
        custom_quota: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
              examples: [null],
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'SubaccountsUpdateRequest',
    description: 'Request payload for updating an existing subaccount',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        id: 'cust-123',
        name: 'ABC Widgets, Inc.',
        notes: 'Free plan user, signed up on 2013-01-01 12:00:00',
        custom_quota: null,
      },
    ],
  },
)

export type SubaccountsUpdateRequest = Static<typeof SubaccountsUpdateRequestSchema>

export const SubaccountsUpdateResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsUpdateResponse = Static<typeof SubaccountsUpdateResponseSchema>

export const TagsAllTimeSeriesRequestSchema = ApiKeySchema

export type TagsAllTimeSeriesRequest = Static<typeof TagsAllTimeSeriesRequestSchema>

export const TagsTagTimeSeriesSchema = Type.Object(
  {
    sent: Type.Integer({ description: 'Number of emails sent during the hour' }),
    hard_bounces: Type.Integer({
      description: 'Number of emails that hard bounced during the hour',
    }),
    soft_bounces: Type.Integer({
      description: 'Number of emails that soft bounced during the hour',
    }),
    rejects: Type.Integer({ description: 'Number of emails rejected during the hour' }),
    complaints: Type.Integer({ description: 'Number of spam complaints received during the hour' }),
    unsubs: Type.Integer({
      description: 'Number of unsubscribe requests received during the hour',
    }),
    opens: Type.Integer({ description: 'Number of emails opened during the hour' }),
    unique_opens: Type.Integer({
      description: 'Number of unique opens generated by messages sent during the hour',
    }),
    clicks: Type.Integer({ description: 'Number of tracked URLs clicked during the hour' }),
    unique_clicks: Type.Integer({
      description: 'Number of unique clicks generated by messages sent during the hour',
    }),
    time: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      description: 'The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
      examples: ['2025-08-29 15:00:00'],
    }),
  },
  {
    ref: 'TagsTagTimeSeries',
    additionalProperties: false,
    description: 'Hourly statistics for a tag in a specific time period',
  },
)

export type TagsTagTimeSeries = Static<typeof TagsTagTimeSeriesSchema>

export const TagsTimeSeriesWithTagSchema = Type.Intersect(
  [
    TagsTagTimeSeriesSchema,
    Type.Object({}, { required: ['tag'] }),
    Type.Object({
      tag: Type.Optional(
        Type.String({ description: 'Tag name for this time series entry', examples: ['test'] }),
      ),
    }),
  ],
  {
    ref: 'TagsTimeSeriesWithTag',
    description: 'Hourly statistics for a tag in a specific time period, including the tag name',
  },
)

export type TagsTimeSeriesWithTag = Static<typeof TagsTimeSeriesWithTagSchema>

export const TagsAllTimeSeriesResponseSchema = Type.Array(TagsTimeSeriesWithTagSchema, {
  ref: 'TagsAllTimeSeriesResponse',
  description: 'Array of hourly stats across all tags for the last 30 days',
})

export type TagsAllTimeSeriesResponse = Static<typeof TagsAllTimeSeriesResponseSchema>

export const TagsDeleteRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({}, { additionalProperties: false, required: ['tag'] }),
    Type.Object({
      tag: Type.Optional(
        Type.String({ description: 'An existing tag name', examples: ['example-tag'] }),
      ),
    }),
  ],
  {
    ref: 'TagsDeleteRequest',
    description: 'Request payload for deleting a tag',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }],
  },
)

export type TagsDeleteRequest = Static<typeof TagsDeleteRequestSchema>

export const TagsDeleteResponseSchema = Type.Object(
  {
    tag: Type.String({
      description: 'The name of the tag that was deleted',
      examples: ['example-tag'],
    }),
    sent: Type.Integer({
      description: 'Total number of emails sent with this tag before deletion',
    }),
    hard_bounces: Type.Integer({
      description: 'Total number of hard bounces for emails with this tag before deletion',
    }),
    soft_bounces: Type.Integer({
      description: 'Total number of soft bounces for emails with this tag before deletion',
    }),
    rejects: Type.Integer({
      description: 'Total number of rejected emails with this tag before deletion',
    }),
    complaints: Type.Integer({
      description: 'Total number of spam complaints for emails with this tag before deletion',
    }),
    unsubs: Type.Integer({
      description: 'Total number of unsubscribe requests for emails with this tag before deletion',
    }),
    opens: Type.Integer({
      description: 'Total number of times emails with this tag were opened before deletion',
    }),
    clicks: Type.Integer({
      description: 'Total number of tracked URLs clicked in emails with this tag before deletion',
    }),
    unique_opens: Type.Integer({
      description: 'Total number of unique opens for emails with this tag before deletion',
    }),
    unique_clicks: Type.Integer({
      description: 'Total number of unique clicks for emails with this tag before deletion',
    }),
    reputation: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Final reputation score of the tag before deletion',
    }),
  },
  {
    ref: 'TagsDeleteResponse',
    additionalProperties: false,
    description:
      'Response containing information about a deleted tag including its final statistics',
  },
)

export type TagsDeleteResponse = Static<typeof TagsDeleteResponseSchema>

export const TagsInfoRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({}, { additionalProperties: false, required: ['tag'] }),
    Type.Object({
      tag: Type.Optional(
        Type.String({ description: 'An existing tag name', examples: ['example-tag'] }),
      ),
    }),
  ],
  {
    ref: 'TagsInfoRequest',
    description: 'Request payload for getting tag info',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }],
  },
)

export type TagsInfoRequest = Static<typeof TagsInfoRequestSchema>

export const TagsInfoResponseSchema = Type.Object(
  {
    tag: Type.String({ description: 'Tag name', examples: ['test'] }),
    sent: Type.Integer({ description: 'Total number of emails sent with this tag' }),
    hard_bounces: Type.Integer({
      description: 'Total number of hard bounces for emails with this tag',
    }),
    soft_bounces: Type.Integer({
      description: 'Total number of soft bounces for emails with this tag',
    }),
    rejects: Type.Integer({ description: 'Total number of rejected emails with this tag' }),
    complaints: Type.Integer({
      description: 'Total number of spam complaints for emails with this tag',
    }),
    unsubs: Type.Integer({
      description: 'Total number of unsubscribe requests for emails with this tag',
    }),
    opens: Type.Integer({
      description: 'Total number of times emails with this tag have been opened',
    }),
    clicks: Type.Integer({
      description: 'Total number of tracked URLs clicked in emails with this tag',
    }),
    unique_opens: Type.Integer({
      description: 'Total number of unique opens for emails with this tag',
    }),
    unique_clicks: Type.Integer({
      description: 'Total number of unique clicks for emails with this tag',
    }),
    reputation: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Tag reputation score on scale 0-100',
    }),
    stats: Type.Object(
      {
        today: StatsWindowSchema,
        last_7_days: StatsWindowSchema,
        last_30_days: StatsWindowSchema,
        last_60_days: StatsWindowSchema,
        last_90_days: StatsWindowSchema,
      },
      { description: "Aggregate summary of the tag's sending stats across different time windows" },
    ),
  },
  {
    ref: 'TagsInfoResponse',
    additionalProperties: false,
    description:
      'Detailed tag information including aggregate statistics across different time windows',
  },
)

export type TagsInfoResponse = Static<typeof TagsInfoResponseSchema>

export const TagsListRequestSchema = ApiKeySchema

export type TagsListRequest = Static<typeof TagsListRequestSchema>

export const TagsTagSchema = Type.Object(
  {
    user_id: Type.Integer({ description: 'User ID associated with this tag' }),
    tag: Type.String({ description: 'Tag name', examples: ['test'] }),
    sent: Type.Integer({ description: 'Total number of emails sent with this tag' }),
    hard_bounces: Type.Integer({
      description: 'Total number of hard bounces for emails with this tag',
    }),
    soft_bounces: Type.Integer({
      description: 'Total number of soft bounces for emails with this tag',
    }),
    rejects: Type.Integer({ description: 'Total number of rejected emails with this tag' }),
    complaints: Type.Integer({
      description: 'Total number of spam complaints for emails with this tag',
    }),
    unsubs: Type.Integer({
      description: 'Total number of unsubscribe requests for emails with this tag',
    }),
    opens: Type.Integer({
      description: 'Total number of times emails with this tag have been opened',
    }),
    clicks: Type.Integer({
      description: 'Total number of tracked URLs clicked in emails with this tag',
    }),
    content_reviews: Type.Integer({ description: 'Number of content reviews for this tag' }),
    content_rejections: Type.Integer({ description: 'Number of content rejections for this tag' }),
    reject_resets: Type.Integer({ description: 'Number of reject resets for this tag' }),
    unique_opens: Type.Integer({
      description: 'Total number of unique opens for emails with this tag',
    }),
    unique_clicks: Type.Integer({
      description: 'Total number of unique clicks for emails with this tag',
    }),
    reputation: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Tag reputation score on scale 0-100',
    }),
    confidence: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Confidence score for this tag',
    }),
  },
  {
    ref: 'TagsTag',
    additionalProperties: false,
    description: 'Tag information including sending statistics and reputation metrics',
  },
)

export type TagsTag = Static<typeof TagsTagSchema>

export const TagsListResponseSchema = Type.Array(TagsTagSchema, {
  ref: 'TagsListResponse',
  description: 'Array of tags used in the account',
})

export type TagsListResponse = Static<typeof TagsListResponseSchema>

export const TagsTimeSeriesRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({}, { additionalProperties: false, required: ['tag'] }),
    Type.Object({
      tag: Type.Optional(
        Type.String({ description: 'An existing tag name', examples: ['example-tag'] }),
      ),
    }),
  ],
  {
    ref: 'TagsTimeSeriesRequest',
    description: 'Request payload for getting tag time series data',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' }],
  },
)

export type TagsTimeSeriesRequest = Static<typeof TagsTimeSeriesRequestSchema>

export const TagsTimeSeriesResponseSchema = Type.Array(TagsTagTimeSeriesSchema, {
  ref: 'TagsTimeSeriesResponse',
  description: 'Array of hourly stats for the last 30 days for a tag',
})

export type TagsTimeSeriesResponse = Static<typeof TagsTimeSeriesResponseSchema>

export const TemplatesAddRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        name: Type.String({
          description: 'Name for the new template - must be unique',
          examples: ['Example Template'],
        }),
        from_email: Type.Optional(
          Type.Union([
            Type.String({
              format: 'email',
              description: 'Default sending address for emails sent using this template',
              examples: ['sender@example.com'],
            }),
            Type.Null(),
          ]),
        ),
        from_name: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Default from name to be used',
              examples: ['Example Name'],
            }),
            Type.Null(),
          ]),
        ),
        subject: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Default subject line to be used',
              examples: ['Welcome to our service'],
            }),
            Type.Null(),
          ]),
        ),
        code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'HTML code for the template with mc:edit attributes for editable elements',
              examples: ['<div>example code</div>'],
            }),
            Type.Null(),
          ]),
        ),
        text: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Default text part to be used when sending with this template',
              examples: ['Example text content'],
            }),
            Type.Null(),
          ]),
        ),
        publish: Type.Optional(
          Type.Boolean({
            description: 'Set to false to add a draft template without publishing',
            examples: [false],
            default: true,
          }),
        ),
        labels: Type.Optional(
          Type.Array(Type.String({ maxLength: 100 }), {
            maxItems: 10,
            description: 'Optional array of up to 10 labels to use for filtering templates',
            examples: [['example-label']],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'TemplatesAddRequest',
    description: 'Request payload for adding a new template',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        name: 'Example Template',
        from_email: 'sender@example.com',
        from_name: 'Example Name',
        subject: 'Welcome to our service',
        code: '<div>example code</div>',
        text: 'Example text content',
        publish: true,
        labels: ['example-label'],
      },
    ],
  },
)

export type TemplatesAddRequest = Static<typeof TemplatesAddRequestSchema>

export const TemplatesTemplateSchema = Type.Object(
  {
    slug: Type.String({
      description: 'Immutable unique identifier for the template',
      examples: ['test-template'],
    }),
    name: Type.String({
      description: 'Human-readable name of the template',
      examples: ['test-template'],
    }),
    labels: Type.Array(Type.String({ maxLength: 100 }), {
      maxItems: 10,
      description: 'Array of labels for filtering templates',
      examples: [[]],
    }),
    code: Type.Union([
      Type.String({
        description: 'Draft HTML code for the template with mc:edit attributes',
        examples: ['<p>test</p>'],
      }),
      Type.Null(),
    ]),
    subject: Type.Union([
      Type.String({ description: 'Draft default subject line', examples: ['test'] }),
      Type.Null(),
    ]),
    from_email: Type.Union([
      Type.String({
        format: 'email',
        description: 'Draft default sending address',
        examples: ['test@mailchimp.com'],
      }),
      Type.Null(),
    ]),
    from_name: Type.Union([
      Type.String({ description: 'Draft default from name', examples: ['Freddie'] }),
      Type.Null(),
    ]),
    text: Type.Union([
      Type.String({ description: 'Draft default text part', examples: ['test'] }),
      Type.Null(),
    ]),
    publish_name: Type.String({
      description: 'Published name of the template',
      examples: ['test-template'],
    }),
    publish_code: Type.Union([
      Type.String({
        description: 'Published HTML code for the template',
        examples: ['<p>test</p>'],
      }),
      Type.Null(),
    ]),
    publish_subject: Type.Union([
      Type.String({ description: 'Published default subject line', examples: ['test'] }),
      Type.Null(),
    ]),
    publish_from_email: Type.Union([
      Type.String({
        format: 'email',
        description: 'Published default sending address',
        examples: ['test@mailchimp.com'],
      }),
      Type.Null(),
    ]),
    publish_from_name: Type.Union([
      Type.String({ description: 'Published default from name', examples: ['Freddie'] }),
      Type.Null(),
    ]),
    publish_text: Type.Union([
      Type.String({ description: 'Published default text part', examples: ['test'] }),
      Type.Null(),
    ]),
    published_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'Date and time when template was last published in UTC YYYY-MM-DD HH:MM:SS format',
        examples: ['2025-08-29 18:47:40'],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format',
      examples: ['2025-08-29 18:47:40.26276'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format',
      examples: ['2025-08-29 18:47:40.26277'],
    }),
    draft_updated_at: Type.String({
      format: 'date-time',
      description:
        'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
      examples: ['2025-08-29 18:47:40'],
    }),
    is_broken_template: Type.Boolean({
      description: 'Whether the template has broken syntax or references',
      examples: [false],
    }),
  },
  {
    ref: 'TemplatesTemplate',
    description: 'Template information including content, metadata, and settings',
  },
)

export type TemplatesTemplate = Static<typeof TemplatesTemplateSchema>

export const TemplatesAddResponseSchema = TemplatesTemplateSchema

export type TemplatesAddResponse = Static<typeof TemplatesAddResponseSchema>

export const TemplatesDeleteRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        name: Type.String({
          description: 'Immutable slug of an existing template',
          examples: ['example-template'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'TemplatesDeleteRequest',
    description: 'Request payload for deleting a template',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'example-template' }],
  },
)

export type TemplatesDeleteRequest = Static<typeof TemplatesDeleteRequestSchema>

export const TemplatesDeleteResponseSchema = TemplatesTemplateSchema

export type TemplatesDeleteResponse = Static<typeof TemplatesDeleteResponseSchema>

export const TemplatesInfoRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        name: Type.String({
          description: 'Immutable name of an existing template',
          examples: ['Example Template'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'TemplatesInfoRequest',
    description: 'Request payload for getting template information',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }],
  },
)

export type TemplatesInfoRequest = Static<typeof TemplatesInfoRequestSchema>

export const TemplatesInfoResponseSchema = TemplatesTemplateSchema

export type TemplatesInfoResponse = Static<typeof TemplatesInfoResponseSchema>

export const TemplatesListRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        label: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Optional label to filter the templates',
              examples: ['example-label'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'TemplatesListRequest',
    description: 'Request payload for listing templates',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', label: 'example-label' }],
  },
)

export type TemplatesListRequest = Static<typeof TemplatesListRequestSchema>

export const TemplatesListResponseSchema = Type.Array(TemplatesTemplateSchema, {
  ref: 'TemplatesListResponse',
  description: 'Array of templates available to the account',
})

export type TemplatesListResponse = Static<typeof TemplatesListResponseSchema>

export const TemplatesPublishRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        name: Type.String({
          description: 'Immutable name of an existing template',
          examples: ['Example Template'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'TemplatesPublishRequest',
    description: 'Request payload for publishing a template',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }],
  },
)

export type TemplatesPublishRequest = Static<typeof TemplatesPublishRequestSchema>

export const TemplatesPublishResponseSchema = TemplatesTemplateSchema

export type TemplatesPublishResponse = Static<typeof TemplatesPublishResponseSchema>

export const TemplateContentSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Name of the mc:edit editable region to inject into',
          examples: ['editable'],
        }),
        Type.Null(),
      ]),
    ),
    content: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Content to inject into the editable region',
          examples: ['content'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'TemplateContent',
    description:
      'Content injection for template editable regions. Fields are optional to allow empty objects.',
  },
)

export type TemplateContent = Static<typeof TemplateContentSchema>

export const TemplatesRenderRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        template_name: Type.String({
          description: "Immutable name or slug of a template that exists in the user's account",
          examples: ['example-template'],
        }),
        template_content: Type.Array(TemplateContentSchema, {
          description: 'Array of template content to render',
        }),
        merge_vars: Type.Optional(
          Type.Union([
            Type.Array(MergeVarSchema, {
              description: 'Optional merge variables to use for injecting merge field content',
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'TemplatesRenderRequest',
    description: 'Request payload for rendering a template with content and merge variables',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        template_name: 'example-template',
        template_content: [{ name: 'editable', content: 'content' }],
        merge_vars: [{ name: 'merge1', content: 'merge1 content' }],
      },
    ],
  },
)

export type TemplatesRenderRequest = Static<typeof TemplatesRenderRequestSchema>

export const TemplatesRenderResponseSchema = Type.Object(
  {
    html: Type.String({
      description: 'Rendered HTML as a string with content and merge variables injected',
      examples: ['<div>Rendered template content with merge variables</div>'],
    }),
  },
  {
    ref: 'TemplatesRenderResponse',
    description: 'Result of rendering a template with content and merge variables',
  },
)

export type TemplatesRenderResponse = Static<typeof TemplatesRenderResponseSchema>

export const TemplatesTemplateHistorySchema = Type.Object(
  {
    time: Type.String({
      format: 'date-time',
      description: 'Hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
      examples: ['2013-01-01 15:00:00'],
    }),
    sent: Type.Integer({
      minimum: 0,
      description: 'Number of emails sent during the hour',
      examples: [42],
    }),
    hard_bounces: Type.Integer({
      minimum: 0,
      description: 'Number of emails that hard bounced during the hour',
      examples: [1],
    }),
    soft_bounces: Type.Integer({
      minimum: 0,
      description: 'Number of emails that soft bounced during the hour',
      examples: [2],
    }),
    rejects: Type.Integer({
      minimum: 0,
      description: 'Number of emails that were rejected during the hour',
      examples: [0],
    }),
    complaints: Type.Integer({
      minimum: 0,
      description: 'Number of spam complaints received during the hour',
      examples: [0],
    }),
    opens: Type.Integer({
      minimum: 0,
      description: 'Number of emails opened during the hour',
      examples: [15],
    }),
    unique_opens: Type.Integer({
      minimum: 0,
      description: 'Number of unique opens generated by messages sent during the hour',
      examples: [12],
    }),
    clicks: Type.Integer({
      minimum: 0,
      description: 'Number of tracked URLs clicked during the hour',
      examples: [8],
    }),
    unique_clicks: Type.Integer({
      minimum: 0,
      description: 'Number of unique clicks generated by messages sent during the hour',
      examples: [5],
    }),
  },
  { ref: 'TemplatesTemplateHistory', description: 'Hourly statistics for template usage' },
)

export type TemplatesTemplateHistory = Static<typeof TemplatesTemplateHistorySchema>

export const TemplatesTimeSeriesRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        name: Type.String({
          description: 'Name of an existing template',
          examples: ['Example Template'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'TemplatesTimeSeriesRequest',
    description: 'Request payload for getting template time series data',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' }],
  },
)

export type TemplatesTimeSeriesRequest = Static<typeof TemplatesTimeSeriesRequestSchema>

export const TemplatesTimeSeriesResponseSchema = Type.Array(TemplatesTemplateHistorySchema, {
  ref: 'TemplatesTimeSeriesResponse',
  description: 'Array of hourly stats for the last 30 days for a template',
})

export type TemplatesTimeSeriesResponse = Static<typeof TemplatesTimeSeriesResponseSchema>

export const TemplatesUpdateRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        name: Type.String({
          description: 'Immutable name of an existing template',
          examples: ['Example Template'],
        }),
        from_email: Type.Optional(
          Type.Union([
            Type.String({
              format: 'email',
              description: 'New default sending address',
              examples: ['sender@example.com'],
            }),
            Type.Null(),
          ]),
        ),
        from_name: Type.Optional(
          Type.Union([
            Type.String({ description: 'New default from name', examples: ['Example Name'] }),
            Type.Null(),
          ]),
        ),
        subject: Type.Optional(
          Type.Union([
            Type.String({
              description: 'New default subject line',
              examples: ['Welcome to our service'],
            }),
            Type.Null(),
          ]),
        ),
        code: Type.Optional(
          Type.Union([
            Type.String({
              description: 'New code for the template',
              examples: ['<div>new example code</div>'],
            }),
            Type.Null(),
          ]),
        ),
        text: Type.Optional(
          Type.Union([
            Type.String({
              description: 'New default text part to be used',
              examples: ['Example text content'],
            }),
            Type.Null(),
          ]),
        ),
        publish: Type.Optional(
          Type.Boolean({
            description: 'Set to false to update the draft version without publishing',
            examples: [false],
            default: true,
          }),
        ),
        labels: Type.Optional(
          Type.Union([
            Type.Array(Type.String({ maxLength: 100 }), {
              maxItems: 10,
              description: 'Optional array of up to 10 labels to use for filtering templates',
              examples: [['example-label']],
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'TemplatesUpdateRequest',
    description: 'Request payload for updating an existing template',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        name: 'Example Template',
        from_email: 'sender@example.com',
        from_name: 'Example Name',
        subject: 'Welcome to our service',
        code: '<div>new example code</div>',
        text: 'Example text content',
        publish: true,
        labels: ['example-label'],
      },
    ],
  },
)

export type TemplatesUpdateRequest = Static<typeof TemplatesUpdateRequestSchema>

export const TemplatesUpdateResponseSchema = TemplatesTemplateSchema

export type TemplatesUpdateResponse = Static<typeof TemplatesUpdateResponseSchema>

export const UrlsAddTrackingDomainRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        domain: Type.String({
          description: 'A domain name to add for tracking',
          examples: ['track.example.com'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'UrlsAddTrackingDomainRequest',
    description: 'Request payload for adding a tracking domain to your account',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }],
  },
)

export type UrlsAddTrackingDomainRequest = Static<typeof UrlsAddTrackingDomainRequestSchema>

export const TrackingDomainSchema = Type.Object(
  {
    domain: Type.String({
      description: 'The tracking domain name',
      examples: ['track.example.com'],
    }),
    created_at: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d+$',
      description: 'When the domain was added to the account',
      examples: ['2025-08-15 17:01:12.34214'],
    }),
    last_tested_at: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d+$',
      description: 'When the domain was last tested for CNAME configuration',
      examples: ['2025-08-15 17:01:12.39638'],
    }),
    cname: Type.Object(
      {
        valid: Type.Boolean({
          description: 'Whether the CNAME record is properly configured',
          examples: [false],
        }),
        valid_after: Type.Union([
          Type.String({
            description: 'When the CNAME will be valid (if applicable)',
            examples: [null],
          }),
          Type.Null(),
        ]),
        error: Type.Union([
          Type.String({
            description: 'An error describing the CNAME record, or null if the record is correct',
          }),
          Type.Null(),
        ]),
      },
      { description: 'CNAME record verification status and details' },
    ),
    valid_tracking: Type.Boolean({
      description: 'Whether this domain is ready to be used for tracking',
      examples: [false],
    }),
  },
  { ref: 'TrackingDomain', description: 'Tracking domain configuration and verification status' },
)

export type TrackingDomain = Static<typeof TrackingDomainSchema>

export const UrlsAddTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsAddTrackingDomainResponse = Static<typeof UrlsAddTrackingDomainResponseSchema>

export const UrlsCheckTrackingDomainRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        domain: Type.String({
          description: 'An existing tracking domain name',
          examples: ['track.example.com'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'UrlsCheckTrackingDomainRequest',
    description: 'Request payload for checking the CNAME settings for a tracking domain',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }],
  },
)

export type UrlsCheckTrackingDomainRequest = Static<typeof UrlsCheckTrackingDomainRequestSchema>

export const UrlsCheckTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsCheckTrackingDomainResponse = Static<typeof UrlsCheckTrackingDomainResponseSchema>

export const UrlsDeleteTrackingDomainRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object(
      {
        domain: Type.String({
          description: 'An existing tracking domain name',
          examples: ['track.example.com'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'UrlsDeleteTrackingDomainRequest',
    description: 'Request payload for deleting a tracking domain from your account',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' }],
  },
)

export type UrlsDeleteTrackingDomainRequest = Static<typeof UrlsDeleteTrackingDomainRequestSchema>

export const UrlsDeleteTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsDeleteTrackingDomainResponse = Static<typeof UrlsDeleteTrackingDomainResponseSchema>

export const UrlsTrackingDomainsRequestSchema = ApiKeySchema

export type UrlsTrackingDomainsRequest = Static<typeof UrlsTrackingDomainsRequestSchema>

export const UrlsTrackingDomainsResponseSchema = Type.Array(TrackingDomainSchema, {
  ref: 'UrlsTrackingDomainsResponse',
  description: 'Array of tracking domains and their status',
})

export type UrlsTrackingDomainsResponse = Static<typeof UrlsTrackingDomainsResponseSchema>

export const UsersInfoRequestSchema = ApiKeySchema

export type UsersInfoRequest = Static<typeof UsersInfoRequestSchema>

export const UsersInfoResponseSchema = Type.Object(
  {
    username: Type.String({ description: 'Username for SMTP authentication' }),
    created_at: Type.String({
      description: 'Account creation date in UTC YYYY-MM-DD HH:MM:SS format',
      examples: ['2013-01-01 15:30:27'],
    }),
    public_id: Type.String({ description: 'Unique permanent identifier for this user' }),
    reputation: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'User reputation on scale 0-100, 75+ is generally good',
    }),
    hourly_quota: Type.Integer({
      description:
        'Maximum emails delivered per hour. Any emails beyond that will be accepted and queued for later delivery. Users with higher reputations will have higher hourly quotas',
    }),
    backlog: Type.Integer({ description: 'Number of emails queued due to quota limits' }),
    stats: Type.Object(
      {
        today: StatsWindowSchema,
        last_7_days: StatsWindowSchema,
        last_30_days: StatsWindowSchema,
        last_60_days: StatsWindowSchema,
        last_90_days: StatsWindowSchema,
        all_time: StatsWindowSchema,
      },
      { description: 'Aggregate sending statistics across different time windows' },
    ),
  },
  {
    ref: 'UsersInfoResponse',
    description: 'Authenticated user account information including sending stats',
  },
)

export type UsersInfoResponse = Static<typeof UsersInfoResponseSchema>

export const UsersPing2RequestSchema = ApiKeySchema

export type UsersPing2Request = Static<typeof UsersPing2RequestSchema>

export const UsersPing2ResponseSchema = Type.Any({
  ref: 'UsersPing2Response',
  description: 'Static JSON payload with PING: PONG!',
})

export type UsersPing2Response = Static<typeof UsersPing2ResponseSchema>

export const UsersPingRequestSchema = ApiKeySchema

export type UsersPingRequest = Static<typeof UsersPingRequestSchema>

export const UsersPingResponseSchema = Type.Literal('PONG!', {
  ref: 'UsersPingResponse',
  description: "The string 'PONG!'",
})

export type UsersPingResponse = Static<typeof UsersPingResponseSchema>

export const UsersSendersRequestSchema = ApiKeySchema

export type UsersSendersRequest = Static<typeof UsersSendersRequestSchema>

export const UsersSendersResponseSchema = Type.Array(SenderSchema, {
  ref: 'UsersSendersResponse',
  description: 'Array of sender information for each sending address used by the account',
})

export type UsersSendersResponse = Static<typeof UsersSendersResponseSchema>

export const WebhooksAddRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({}, { required: ['url'] }),
    Type.Object({
      url: Type.Optional(Type.String({ description: 'The URL to POST batches of events' })),
      description: Type.Optional(
        Type.Union([
          Type.String({ description: 'An optional description of the webhook' }),
          Type.Null(),
        ]),
      ),
      events: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Optional list of event types that will trigger the webhook',
          examples: [
            [
              'send',
              'delivered',
              'hard_bounce',
              'soft_bounce',
              'open',
              'click',
              'spam',
              'unsub',
              'reject',
            ],
          ],
        }),
      ),
    }),
  ],
  {
    ref: 'WebhooksAddRequest',
    description: 'Request payload for creating a new webhook.',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        url: 'https://example.com/webhook',
        description: 'My webhook for tracking email events',
        events: [
          'send',
          'delivered',
          'hard_bounce',
          'soft_bounce',
          'open',
          'click',
          'spam',
          'unsub',
          'reject',
        ],
      },
    ],
  },
)

export type WebhooksAddRequest = Static<typeof WebhooksAddRequestSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Unique identifier for the webhook' }),
    url: Type.String({ format: 'uri', description: 'The URL where webhook events will be posted' }),
    auth_key: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The key used for webhook authentication',
          examples: ['gplJ8yWptFTqCoq5S1SHPA'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional description of the webhook' }),
        Type.Null(),
      ]),
    ),
    events: Type.Array(Type.String(), {
      description: 'Array of event types that will trigger the webhook',
      examples: [
        [
          'send',
          'delivered',
          'deferral',
          'hard_bounce',
          'soft_bounce',
          'open',
          'click',
          'spam',
          'unsub',
          'reject',
          'blacklist',
          'whitelist',
        ],
      ],
    }),
    created_at: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d+$',
      description: 'When the webhook was created (UTC YYYY-MM-DD HH:MM:SS.microseconds)',
    }),
    last_sent_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
          description: 'When the last event was sent to this webhook (UTC YYYY-MM-DD HH:MM:SS)',
        }),
        Type.Null(),
      ]),
    ),
    batches_sent: Type.Integer({ description: 'Number of batches sent to this webhook' }),
    events_sent: Type.Integer({ description: 'Total number of events sent to this webhook' }),
    last_error: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Last error message received when attempting to call the webhook',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Webhook',
    description: 'Webhook configuration for receiving event notifications.',
    examples: [
      {
        id: 12345,
        url: 'https://example.com/webhook',
        description: 'Webhook for tracking email events',
        auth_key: 'gplJ8yWptFTqCoq5S1SHPA',
        events: [
          'send',
          'delivered',
          'deferral',
          'hard_bounce',
          'soft_bounce',
          'open',
          'click',
          'spam',
          'unsub',
          'reject',
          'blacklist',
          'whitelist',
        ],
        created_at: '2013-01-01 15:30:27.123456',
        last_sent_at: '2013-01-01 15:30:49',
        batches_sent: 42,
        events_sent: 1365,
        last_error: null,
      },
    ],
  },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhooksAddResponseSchema = WebhookSchema

export type WebhooksAddResponse = Static<typeof WebhooksAddResponseSchema>

export const WebhooksDeleteRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({}, { required: ['id'] }),
    Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The unique identifier of a webhook belonging to this account',
        }),
      ),
    }),
  ],
  {
    ref: 'WebhooksDeleteRequest',
    description: 'Request payload for deleting a webhook.',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 12345 }],
  },
)

export type WebhooksDeleteRequest = Static<typeof WebhooksDeleteRequestSchema>

export const WebhooksDeleteResponseSchema = WebhookSchema

export type WebhooksDeleteResponse = Static<typeof WebhooksDeleteResponseSchema>

export const WebhooksInfoRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({}, { required: ['id'] }),
    Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The unique identifier of a webhook belonging to this account',
        }),
      ),
    }),
  ],
  {
    ref: 'WebhooksInfoRequest',
    description: 'Request payload for getting webhook info.',
    examples: [{ key: 'ONzNrsmbtNXoIKyfPmjnig', id: 12345 }],
  },
)

export type WebhooksInfoRequest = Static<typeof WebhooksInfoRequestSchema>

export const WebhooksInfoResponseSchema = WebhookSchema

export type WebhooksInfoResponse = Static<typeof WebhooksInfoResponseSchema>

export const WebhooksListRequestSchema = ApiKeySchema

export type WebhooksListRequest = Static<typeof WebhooksListRequestSchema>

export const WebhooksListResponseSchema = Type.Array(WebhookSchema, {
  ref: 'WebhooksListResponse',
  description: 'Array of webhooks configured for the account',
})

export type WebhooksListResponse = Static<typeof WebhooksListResponseSchema>

export const WebhooksUpdateRequestSchema = Type.Intersect(
  [
    ApiKeySchema,
    Type.Object({}, { required: ['id', 'url'] }),
    Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The unique identifier of a webhook belonging to this account',
        }),
      ),
      url: Type.Optional(Type.String({ description: 'The URL to POST batches of events' })),
      description: Type.Optional(
        Type.Union([
          Type.String({ description: 'An optional description of the webhook' }),
          Type.Null(),
        ]),
      ),
      events: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Optional list of event types that will trigger the webhook',
          examples: [
            [
              'send',
              'delivered',
              'hard_bounce',
              'soft_bounce',
              'open',
              'click',
              'spam',
              'unsub',
              'reject',
            ],
          ],
        }),
      ),
    }),
  ],
  {
    ref: 'WebhooksUpdateRequest',
    description: 'Request payload for updating an existing webhook.',
    examples: [
      {
        key: 'ONzNrsmbtNXoIKyfPmjnig',
        id: 12345,
        url: 'https://example.com/webhook',
        description: 'Updated webhook description',
        events: [
          'send',
          'delivered',
          'hard_bounce',
          'soft_bounce',
          'open',
          'click',
          'spam',
          'unsub',
          'reject',
        ],
      },
    ],
  },
)

export type WebhooksUpdateRequest = Static<typeof WebhooksUpdateRequestSchema>

export const WebhooksUpdateResponseSchema = WebhookSchema

export type WebhooksUpdateResponse = Static<typeof WebhooksUpdateResponseSchema>

export const ExportNotFoundResponse = {
  description: 'Unknown export job',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ExportNotFoundErrorSchema)) },
  },
}
export const IPInvalidCustomDnsResponse = {
  description: 'Invalid custom DNS configuration',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(IPInvalidCustomDnsErrorSchema)) },
  },
}
export const IPInvalidDeletePoolResponse = {
  description: 'Cannot delete default pool or non-empty pool',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(IPInvalidDeletePoolErrorSchema)) },
  },
}
export const IPInvalidEmptyDefaultPoolResponse = {
  description: 'Cannot leave default pool empty',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(IPInvalidEmptyDefaultPoolErrorSchema)),
    },
  },
}
export const IPNotFoundResponse = {
  description: 'Unknown dedicated IP',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPNotFoundErrorSchema)) } },
}
export const IPOrPoolNotFoundResponse = {
  description: 'Unknown IP or pool',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(IPOrPoolNotFoundErrorSchema)) },
  },
}
export const IPPoolNotFoundResponse = {
  description: 'Unknown IP pool',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(IPPoolNotFoundErrorSchema)) },
  },
}
export const InboundDomainNotFoundResponse = {
  description: 'Unknown inbound domain',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(InboundDomainNotFoundErrorSchema)) },
  },
}
export const InboundRouteNotFoundResponse = {
  description: 'Unknown inbound route',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(InboundRouteNotFoundErrorSchema)) },
  },
}
export const UnauthorizedResponse = {
  description: 'Invalid or missing API key.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvalidKeyErrorSchema)) } },
}
export const MctemplateInvalidVersionResponse = {
  description: 'Invalid mc_template_version parameter',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(MctemplateInvalidVersionErrorSchema)),
    },
  },
}
export const MctemplateNotFoundResponse = {
  description: 'Mailchimp template not found',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(MctemplateNotFoundErrorSchema)) },
  },
}
export const MessageNotFoundResponse = {
  description: 'Message not found',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(MessageNotFoundErrorSchema)) },
  },
}
export const MessageServiceUnavailableResponse = {
  description: 'Service unavailable',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(MessageServiceUnavailableErrorSchema)),
    },
  },
}
export const MessageSmsSubaccountNotFoundResponse = {
  description: 'Unknown subaccount for SMS message',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(MessageSmsSubaccountNotFoundErrorSchema)),
    },
  },
}
export const MessageSubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(MessageSubaccountNotFoundErrorSchema)),
    },
  },
}
export const MessageTemplateOrSubaccountNotFoundResponse = {
  description: 'Template or subaccount not found',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Union([ErrorSchema, ErrorSchema]))),
    },
  },
}
export const MetadataNotFoundResponse = {
  description: 'Unknown metadata field',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(MetadataNotFoundErrorSchema)) },
  },
}
export const PaymentRequiredResponse = {
  description: 'A paid plan is required to use this feature.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequiredErrorSchema)) },
  },
}
export const RejectEmailNotFoundResponse = {
  description: 'Email not found in rejection list or unknown subaccount',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(RejectEmailNotFoundErrorSchema)) },
  },
}
export const RejectPhoneNotFoundResponse = {
  description: 'Phone number not found in rejection list or unknown subaccount',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(RejectPhoneNotFoundErrorSchema)) },
  },
}
export const RejectSubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(RejectSubaccountNotFoundErrorSchema)),
    },
  },
}
export const RateLimitedResponse = {
  description: 'Request rate limit exceeded. Retry after a brief delay.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(RequestLimitExceededErrorSchema)) },
  },
}
export const SenderCannotDeleteVerifiedResponse = {
  description: 'Cannot delete verified sender domain — please login to confirm deletion',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(SenderCannotDeleteVerifiedErrorSchema)),
    },
  },
}
export const SenderDomainNotFoundResponse = {
  description: 'Unknown sender domain',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SenderDomainNotFoundErrorSchema)) },
  },
}
export const SenderNotFoundResponse = {
  description: 'Unknown sender',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SenderNotFoundErrorSchema)) },
  },
}
export const ServerErrorResponse = {
  description: 'An unexpected internal server error occurred.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServerErrorSchema)) } },
}
export const SubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SubaccountNotFoundErrorSchema)) },
  },
}
export const TagInvalidNameResponse = {
  description: 'Invalid tag name',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(TagInvalidNameErrorSchema)) },
  },
}
export const TemplateInvalidDataResponse = {
  description: 'Invalid template data',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(TemplateInvalidDataErrorSchema)) },
  },
}
export const TemplateNotFoundResponse = {
  description: 'Template not found',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(TemplateNotFoundErrorSchema)) },
  },
}
export const UrlCannotDeleteVerifiedResponse = {
  description: 'Cannot delete verified tracking domain — please login to confirm deletion',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(UrlCannotDeleteVerifiedErrorSchema)),
    },
  },
}
export const UrlInvalidDomainResponse = {
  description: 'Invalid tracking domain',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UrlInvalidDomainErrorSchema)) },
  },
}
export const UrlNotFoundResponse = {
  description: 'Unknown tracking domain',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(UrlNotFoundErrorSchema)) } },
}
export const ValidationErrorResponse = {
  description: 'One or more request parameters failed validation.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorSchema)) } },
}
export const WebhookNotFoundResponse = {
  description: 'Unknown webhook',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WebhookNotFoundErrorSchema)) },
  },
}
