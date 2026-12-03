import { t } from 'elysia'

export const ApiKeySchema = t.Object(
  { key: t.String({ example: 'ONzNrsmbtNXoIKyfPmjnig', description: 'A valid Mandrill API key' }) },
  {
    additionalProperties: false,
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig' },
    description: 'API key field included in request bodies.',
  },
)

export const ErrorSchema = t.Object(
  {
    status: t.String({ description: 'Status of the response, typically "error"' }),
    code: t.Integer({ maximum: 9007199254740991, description: 'Numeric error code' }),
    name: t.String({ description: 'Machine-friendly error name' }),
    message: t.String({ description: 'Human-readable error message' }),
  },
  {
    additionalProperties: false,
    example: {
      status: 'error',
      code: -100,
      name: 'GeneralError',
      message: 'An unknown error occurred processing your request. Please try again later.',
    },
    description: 'Standard error payload returned on API errors.',
  },
)

export const ExportNotFoundErrorSchema = ErrorSchema

export const IPInvalidCustomDnsErrorSchema = ErrorSchema

export const IPInvalidDeletePoolErrorSchema = ErrorSchema

export const IPInvalidEmptyDefaultPoolErrorSchema = ErrorSchema

export const IPNotFoundErrorSchema = ErrorSchema

export const IPOrPoolNotFoundErrorSchema = ErrorSchema

export const IPPoolNotFoundErrorSchema = ErrorSchema

export const InboundDomainNotFoundErrorSchema = ErrorSchema

export const InboundRouteNotFoundErrorSchema = ErrorSchema

export const InvalidKeyErrorSchema = t.Intersect(
  [
    ErrorSchema,
    t.Object({ name: t.Optional(t.Literal('Invalid_Key')), code: t.Optional(t.Literal(401)) }),
  ],
  {
    example: { status: 'error', code: 401, name: 'Invalid_Key', message: 'Invalid API key' },
    description: 'The provided API key is not valid or is missing.',
  },
)

export const MctemplateInvalidVersionErrorSchema = ErrorSchema

export const MctemplateNotFoundErrorSchema = ErrorSchema

export const MessageNotFoundErrorSchema = ErrorSchema

export const MessageServiceUnavailableErrorSchema = ErrorSchema

export const MessageSmsSubaccountNotFoundErrorSchema = ErrorSchema

export const MessageSubaccountNotFoundErrorSchema = ErrorSchema

export const MessageTemplateOrSubaccountNotFoundErrorSchema = ErrorSchema

export const MetadataNotFoundErrorSchema = ErrorSchema

export const PaymentRequiredErrorSchema = t.Intersect(
  [
    ErrorSchema,
    t.Object({ name: t.Optional(t.Literal('PaymentRequired')), code: t.Optional(t.Literal(10)) }),
  ],
  {
    example: {
      status: 'error',
      code: 10,
      name: 'PaymentRequired',
      message: 'Email scheduling is only available for accounts with a positive balance.',
    },
    description:
      'The account does not have the required paid plan or billing status to perform this action.',
  },
)

export const RejectEmailNotFoundErrorSchema = ErrorSchema

export const RejectPhoneNotFoundErrorSchema = ErrorSchema

export const RejectSubaccountNotFoundErrorSchema = ErrorSchema

export const RequestLimitExceededErrorSchema = t.Intersect(
  [
    ErrorSchema,
    t.Object({
      name: t.Optional(t.Literal('RequestLimitExceeded')),
      code: t.Optional(t.Literal(429)),
    }),
  ],
  {
    example: {
      status: 'error',
      code: 429,
      name: 'RequestLimitExceeded',
      message: 'Too Many Requests attempted recently',
    },
    description: 'The request has been rate-limited. Slow down and retry after a brief delay.',
  },
)

export const SenderCannotDeleteVerifiedErrorSchema = ErrorSchema

export const SenderDomainNotFoundErrorSchema = ErrorSchema

export const SenderNotFoundErrorSchema = ErrorSchema

export const ServerErrorSchema = ErrorSchema

export const SubaccountNotFoundErrorSchema = ErrorSchema

export const TagInvalidNameErrorSchema = ErrorSchema

export const TemplateInvalidDataErrorSchema = ErrorSchema

export const TemplateNotFoundErrorSchema = ErrorSchema

export const UrlCannotDeleteVerifiedErrorSchema = ErrorSchema

export const UrlInvalidDomainErrorSchema = ErrorSchema

export const UrlNotFoundErrorSchema = ErrorSchema

export const ValidationErrorSchema = t.Intersect(
  [ErrorSchema, t.Object({ name: t.Optional(t.Literal('ValidationError')) })],
  {
    example: {
      status: 'error',
      code: -2,
      name: 'ValidationError',
      message: 'Validation error: {\\"email\\":\\"Not a valid email address\\"}',
    },
    description: 'One or more request parameters failed validation.',
  },
)

export const WebhookNotFoundErrorSchema = ErrorSchema

export const MergeVarSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'merge1',
        description: 'Merge variable name (case-insensitive, may not start with _)',
      }),
    ),
    content: t.Optional(
      t.String({ example: 'merge1 content', description: 'Content value for the merge variable' }),
    ),
  },
  { title: 'MergeVar', description: 'Merge variable for template content injection' },
)

export const SenderSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        format: 'email',
        example: 'sender.example@mandrillapp.com',
        description: "The sender's email address",
      }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2013-01-01 15:30:27', description: 'UTC timestamp when first seen' }),
    ),
    sent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total messages sent by this sender' }),
    ),
    hard_bounces: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of hard bounces by this sender',
      }),
    ),
    soft_bounces: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of soft bounces by this sender',
      }),
    ),
    rejects: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of rejected messages by this sender',
      }),
    ),
    complaints: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of spam complaints for this sender',
      }),
    ),
    unsubs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of unsubscribe requests for this sender',
      }),
    ),
    opens: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of times messages by this sender have been opened',
      }),
    ),
    clicks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of tracked URL clicks by this sender',
      }),
    ),
    unique_clicks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of unique clicks for emails sent by this sender',
      }),
    ),
    unique_opens: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of unique opens for emails sent by this sender',
      }),
    ),
  },
  { description: 'Information about a sending address used by the account.' },
)

export const StatsWindowSchema = t.Object(
  {
    sent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of emails sent' }),
    ),
    hard_bounces: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of emails that hard bounced' }),
    ),
    soft_bounces: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of emails that soft bounced' }),
    ),
    rejects: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of emails rejected' }),
    ),
    complaints: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of spam complaints' }),
    ),
    unsubs: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of unsubscribe requests' }),
    ),
    opens: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of times emails were opened' }),
    ),
    unique_opens: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of unique opens' }),
    ),
    clicks: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of tracked URL clicks' }),
    ),
    unique_clicks: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of unique clicks' }),
    ),
  },
  { additionalProperties: false, description: 'Aggregate sending statistics for a time window' },
)

export const AllowlistsAddRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        email: t.String({
          format: 'email',
          example: 'user@example.com',
          description: 'An email address to add to the allowlist',
        }),
        comment: t.Optional(
          t.String({
            maxLength: 255,
            example: 'Internal support address',
            description: 'An optional description of why the email was added to the allowlist',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      email: 'user@example.com',
      comment: 'Internal support address',
    },
    description: 'Request payload for adding an email to the allowlist',
  },
)

export const AllowlistsAddResponseSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      example: 'user@example.com',
      description: 'The email address you provided',
    }),
    added: t.Boolean({ example: true, description: 'Whether the operation succeeded' }),
  },
  {
    additionalProperties: false,
    example: { email: 'user@example.com', added: true },
    description: 'Response for adding an email to the allowlist',
  },
)

export const AllowlistsDeleteRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        email: t.String({
          format: 'email',
          example: 'user@example.com',
          description: 'The email address to remove from the allowlist',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user@example.com' },
    description: 'Request payload for removing an email from the allowlist',
  },
)

export const AllowlistsDeleteResponseSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      example: 'user@example.com',
      description: 'The email address that was removed from the allowlist',
    }),
    deleted: t.Boolean({
      example: true,
      description: 'Whether the address was deleted successfully',
    }),
  },
  {
    additionalProperties: false,
    example: { email: 'user@example.com', deleted: true },
    description: 'Response for removing an email from the allowlist',
  },
)

export const AllowlistsListRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        email: t.Optional(
          t.String({
            example: 'user',
            description: 'An optional email address or prefix to search by',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user' },
    description: 'Request payload for retrieving the allowlist',
  },
)

export const AllowlistsListResponseSchema = t.Array(
  t.Object(
    {
      email: t.String({
        format: 'email',
        example: 'user@example.com',
        description: 'The email address that is allowlisted',
      }),
      detail: t.String({
        example: 'Internal support address',
        description: 'A description of why the email was allowlisted',
      }),
      created_at: t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        example: '2013-01-01 15:30:32',
        description: 'When the email was added to the allowlist',
      }),
    },
    { additionalProperties: false },
  ),
  {
    example: [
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
    description: 'Response containing up to 1000 allowlist entries',
  },
)

export const ExportsActivityRequestSchema = t.Object(
  {
    key: ApiKeySchema,
    notify_email: t.Optional(
      t.String({
        format: 'email',
        example: 'admin@example.com',
        description: 'Optional email address to notify when the export job has finished',
      }),
    ),
    date_from: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        example: '2013-01-01 12:53:01',
        description: 'Start date as a UTC string in YYYY-MM-DD HH:MM:SS format',
      }),
    ),
    date_to: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        example: '2013-01-06 13:42:18',
        description: 'End date as a UTC string in YYYY-MM-DD HH:MM:SS format',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String({ example: 'example-tag', description: 'A tag name' }), {
        example: ['example-tag'],
        description:
          'Array of tag names to narrow the export to; will match messages that contain ANY of the tags',
      }),
    ),
    senders: t.Optional(
      t.Array(
        t.String({
          format: 'email',
          example: 'test@example.com',
          description: 'A sender email address',
        }),
        {
          example: ['test@example.com'],
          description: 'Array of sender email addresses to narrow the export to',
        },
      ),
    ),
    states: t.Optional(
      t.Array(
        t.UnionEnum(['sent', 'rejected', 'bounced', 'soft-bounced', 'spam', 'unsub'], {
          description: 'A message state',
          default: undefined,
        }),
        {
          example: ['sent'],
          description:
            'Array of message states to narrow the export to; messages with ANY of the states will be included',
        },
      ),
    ),
    api_keys: t.Optional(
      t.Array(
        t.String({
          example: 'ONzNrsmbtNXoIKyfPmjnig',
          description: 'An API key associated with your account',
        }),
        {
          example: ['ONzNrsmbtNXoIKyfPmjnig'],
          description:
            'Array of API keys to narrow the export to; messages sent with ANY of the keys will be included',
        },
      ),
    ),
  },
  { description: 'Request parameters for exporting activity history with optional filters' },
)

export const ExportSchema = t.Object(
  {
    id: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d+$',
      example: '2013-01-01 12:20:28.13842',
      description: 'Unique identifier for this export job',
    }),
    created_at: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      example: '2013-01-01 12:30:28',
      description: 'Date and time the export job was created in UTC YYYY-MM-DD HH:MM:SS format',
    }),
    type: t.UnionEnum(['reject', 'whitelist', 'allowlist', 'activity'], {
      example: 'reject',
      description: 'Type of export job',
      default: undefined,
    }),
    finished_at: t.Optional(
      t.Union([
        t.String({
          pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
          example: '2013-01-01 12:35:28',
          description:
            'Date and time the export job finished in UTC YYYY-MM-DD HH:MM:SS format, or null if not finished',
        }),
        t.Null(),
      ]),
    ),
    state: t.UnionEnum(['waiting', 'working', 'complete', 'error'], {
      example: 'waiting',
      description: 'Current state of the export job',
      default: undefined,
    }),
    result_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          example: 'https://example.com/export-results.zip',
          description:
            'URL to download the export results when job is complete, or null if not ready',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Export job information including status and download URL when complete' },
)

export const ExportsActivityResponseSchema = ExportSchema

export const ExportsAllowlistRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        notify_email: t.Optional(
          t.String({
            format: 'email',
            example: 'admin@example.com',
            description: 'Optional email address to notify when the export job has finished',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' },
    description: 'Request payload for exporting the rejection allowlist',
  },
)

export const ExportsAllowlistResponseSchema = ExportSchema

export const ExportsInfoRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        id: t.String({
          example: '2013-01-01 12:20:28.13842',
          description: 'Export job identifier',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', id: '2013-01-01 12:20:28.13842' },
    description: 'Request payload for retrieving export job information',
  },
)

export const ExportsInfoResponseSchema = ExportSchema

export const ExportsListRequestSchema = ApiKeySchema

export const ExportsListResponseSchema = t.Array(ExportSchema, {
  description: 'List of export jobs for the account',
})

export const ExportsRejectsRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        notify_email: t.Optional(
          t.String({
            format: 'email',
            example: 'admin@example.com',
            description: 'Optional email address to notify when the export job has finished',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' },
    description: 'Request payload for exporting the rejection blacklist',
  },
)

export const ExportsRejectsResponseSchema = ExportSchema

export const ExportsWhitelistRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        notify_email: t.Optional(
          t.String({
            format: 'email',
            example: 'admin@example.com',
            description: 'Optional email address to notify when the export job has finished',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', notify_email: 'admin@example.com' },
    description: 'Request payload for exporting the rejection allowlist (legacy endpoint)',
  },
)

export const ExportsWhitelistResponseSchema = ExportSchema

export const IPsCancelWarmupRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      { ip: t.String({ example: '127.0.0.1', description: 'A dedicated IP address' }) },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' },
    description: 'Request payload for cancelling the warmup process for a dedicated IP',
  },
)

export const IPsWarmupStatusSchema = t.Object(
  {
    warming_up: t.Boolean({
      example: true,
      description: 'Whether the IP is currently in warmup mode',
    }),
    start_at: t.Optional(
      t.Union([
        t.String({
          example: '2013-03-01 12:00:01',
          description:
            'The start time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
        }),
        t.Null(),
      ]),
    ),
    end_at: t.Optional(
      t.Union([
        t.String({
          example: '2013-03-31 12:00:01',
          description:
            'The end date and time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { warming_up: true, start_at: '2013-03-01 12:00:01', end_at: '2013-03-31 12:00:01' },
    description: "Information about an IP's warmup status and schedule",
  },
)

export const IPSchema = t.Object(
  {
    ip: t.String({ format: 'ipv4', example: '127.0.0.1', description: 'The IP address (IPv4)' }),
    created_at: t.String({
      example: '2013-01-01 15:50:21',
      description:
        'The date and time that the dedicated IP was created as a UTC string in YYYY-MM-DD HH:MM:SS format',
    }),
    pool: t.String({
      example: 'Main Pool',
      description: 'The name of the pool that this dedicated IP belongs to',
    }),
    domain: t.String({
      example: 'mail1.example.mandrillapp.com',
      description: 'The domain name (reverse DNS) of this dedicated IP',
    }),
    custom_dns: t.Object(
      {
        enabled: t.Boolean({
          example: true,
          description: 'Whether custom DNS has been configured for this IP',
        }),
        valid: t.Boolean({
          example: true,
          description: "Whether the IP's custom DNS is currently valid",
        }),
        error: t.Optional(
          t.Union([
            t.String({
              example: null,
              description:
                "If the IP's custom DNS is invalid, this will include details about the error",
            }),
            t.Null(),
          ]),
        ),
      },
      { description: "Information about the IP's custom DNS configuration" },
    ),
    warmup: IPsWarmupStatusSchema,
  },
  {
    example: {
      ip: '127.0.0.1',
      created_at: '2013-01-01 15:50:21',
      pool: 'Main Pool',
      domain: 'mail1.example.mandrillapp.com',
      custom_dns: { enabled: true, valid: true, error: null },
      warmup: { warming_up: true, start_at: '2013-03-01 12:00:01', end_at: '2013-03-31 12:00:01' },
    },
    description:
      'Information about a dedicated IP address including warmup status and custom DNS configuration',
  },
)

export const IPsCancelWarmupResponseSchema = IPSchema

export const IPsCheckCustomDnsRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        ip: t.String({ example: '127.0.0.1', description: 'A dedicated IP address' }),
        domain: t.String({
          format: 'hostname',
          example: 'example.com',
          description: 'The domain name to test',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', domain: 'example.com' },
    description:
      'Request payload for testing whether a domain name is valid for use as the custom reverse DNS for a dedicated IP',
  },
)

export const IPsCheckCustomDnsResponseSchema = t.Object(
  {
    valid: t.Boolean({
      example: true,
      description:
        'Whether the domain name has a correctly-configured A record pointing to the IP address',
    }),
    error: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            "If valid is false, this will contain details about why the domain's A record is incorrect",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { valid: true, error: null },
    description: 'Validation results for custom DNS domain configuration',
  },
)

export const IPsCreatePoolRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      { pool: t.String({ example: 'New Pool', description: 'The name of a pool to create' }) },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'New Pool' },
    description: 'Request payload for creating a dedicated IP pool',
  },
)

export const IPsPoolSchema = t.Object(
  {
    name: t.String({ example: 'Main Pool', description: "This pool's name" }),
    created_at: t.String({
      example: '2013-01-01 12:15:12',
      description:
        'The date and time that this pool was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS format',
    }),
    ips: t.Array(IPSchema, { description: 'The dedicated IPs in this pool' }),
  },
  {
    example: {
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
    description: 'Information about a dedicated IP pool including all IPs in the pool',
  },
)

export const IPsCreatePoolResponseSchema = IPsPoolSchema

export const IPsDeletePoolRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      { pool: t.String({ example: 'Main Pool', description: 'The name of a pool to delete' }) },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'Main Pool' },
    description: 'Request payload for deleting a dedicated IP pool',
  },
)

export const IPsDeletePoolResponseSchema = t.Object(
  {
    pool: t.String({ example: 'Test Pool', description: 'The name of the pool that was deleted' }),
    deleted: t.Boolean({ example: true, description: 'Whether the pool was successfully deleted' }),
  },
  {
    example: { pool: 'Test Pool', deleted: true },
    description: 'Response for dedicated IP pool deletion operation',
  },
)

export const IPsDeleteRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        ip: t.String({
          example: '127.0.0.1',
          description: 'The dedicated IP to remove from your account',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' },
    description: 'Request payload for deleting a dedicated IP',
  },
)

export const IPsDeleteResponseSchema = t.Object(
  {
    ip: t.String({ example: '127.0.0.1', description: 'The IP address that was deleted' }),
    deleted: t.Boolean({ example: true, description: 'Whether the IP was successfully deleted' }),
  },
  {
    example: { ip: '127.0.0.1', deleted: true },
    description: 'Response for dedicated IP deletion operation',
  },
)

export const IPsInfoRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      { ip: t.String({ example: '127.0.0.1', description: 'A dedicated IP address' }) },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' },
    description: 'Request payload for retrieving information about a single dedicated IP',
  },
)

export const IPsInfoResponseSchema = IPSchema

export const IPsListPoolsRequestSchema = ApiKeySchema

export const IPsListPoolsResponseSchema = t.Array(IPsPoolSchema, {
  description: 'Array of dedicated IP pool information',
})

export const IPsListRequestSchema = ApiKeySchema

export const IPsListResponseSchema = t.Array(IPSchema, {
  description: 'Array of dedicated IP information',
})

export const IPsPoolInfoRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      { pool: t.String({ example: 'Main Pool', description: 'A pool name' }) },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', pool: 'Main Pool' },
    description: 'Request payload for describing a single dedicated IP pool',
  },
)

export const IPsPoolInfoResponseSchema = IPsPoolSchema

export const IPsProvisionRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        warmup: t.Optional(
          t.Boolean({ example: false, description: 'Whether to enable warmup mode for the IP' }),
        ),
        pool: t.Optional(
          t.Union([
            t.String({
              example: 'Main Pool',
              description:
                "The ID of the pool to add the dedicated IP to, or null to use your account's default pool",
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', warmup: false, pool: 'Main Pool' },
    description: 'Request payload for provisioning an additional dedicated IP',
  },
)

export const IPsProvisionResponseSchema = t.Object(
  {
    requested_at: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?$',
      example: '2013-01-01 01:52:21.123456',
      description:
        'The date and time that the request was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS[.fraction] format',
    }),
  },
  {
    example: { requested_at: '2013-01-01 01:52:21.123456' },
    description: 'Response for dedicated IP provisioning request',
  },
)

export const IPsSetCustomDnsRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        ip: t.String({ example: '127.0.0.1', description: 'A dedicated IP address' }),
        domain: t.String({
          format: 'hostname',
          example: 'example.com',
          description: "A domain name to set as the dedicated IP's custom DNS name",
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1', domain: 'example.com' },
    description: 'Request payload for configuring the custom DNS name for a dedicated IP',
  },
)

export const IPsSetCustomDnsResponseSchema = IPSchema

export const IPsSetPoolRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        ip: t.String({ example: '127.0.0.1', description: 'A dedicated IP address' }),
        pool: t.String({
          example: 'Main Pool',
          description: 'The name of the new pool to add the dedicated IP to',
        }),
        create_pool: t.Optional(
          t.Boolean({
            example: false,
            description:
              'Whether to create the pool if it does not exist; if false and the pool does not exist, an Unknown_Pool will be thrown',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      ip: '127.0.0.1',
      pool: 'Main Pool',
      create_pool: false,
    },
    description: 'Request payload for moving a dedicated IP to a different pool',
  },
)

export const IPsSetPoolResponseSchema = IPSchema

export const IPsStartWarmupRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      { ip: t.String({ example: '127.0.0.1', description: 'A dedicated IP address' }) },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', ip: '127.0.0.1' },
    description: 'Request payload for beginning the warmup process for a dedicated IP',
  },
)

export const IPsStartWarmupResponseSchema = IPSchema

export const InboundAddDomainRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        domain: t.String({
          format: 'hostname',
          example: 'inbound.example.com',
          description: 'A domain name for inbound email delivery',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' },
    description: 'Request payload for adding an inbound domain',
  },
)

export const InboundDomainSchema = t.Object(
  {
    domain: t.String({ example: 'inbound.example.com', description: 'The inbound domain name' }),
    created_at: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d+$',
      example: '2025-08-29 18:47:58.03116',
      description:
        'When the domain was added to the account (UTC YYYY-MM-DD HH:MM:SS.microseconds)',
    }),
    valid_mx: t.Boolean({
      example: true,
      description: 'Whether the MX records are properly configured for inbound delivery',
    }),
  },
  {
    additionalProperties: false,
    example: {
      domain: 'inbound.example.com',
      created_at: '2025-08-29 18:47:58.03116',
      valid_mx: true,
    },
    description: 'Inbound email domain configuration and status',
  },
)

export const InboundAddDomainResponseSchema = InboundDomainSchema

export const InboundAddRouteRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        domain: t.String({
          format: 'hostname',
          example: 'inbound.example.com',
          description: 'An existing inbound domain',
        }),
        pattern: t.String({
          example: 'mailbox-*',
          description: 'The search pattern that the mailbox name should match',
        }),
        url: t.String({
          example: 'https://example.com/webhook-url',
          description: 'The webhook URL where the inbound messages will be published',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      domain: 'inbound.example.com',
      pattern: 'mailbox-*',
      url: 'https://example.com/webhook-url',
    },
    description: 'Request payload for adding a new mailbox route to an inbound domain',
  },
)

export const InboundRouteSchema = t.Object(
  {
    id: t.String({ example: '88.214614', description: 'The unique identifier of the route' }),
    pattern: t.String({
      example: 'mailbox-*',
      description: 'The search pattern that the mailbox name should match',
    }),
    url: t.String({
      format: 'uri',
      example: 'https://example.com/webhook-url',
      description: 'The webhook URL where inbound messages will be published',
    }),
  },
  {
    additionalProperties: false,
    example: { id: '88.214614', pattern: 'mailbox-*', url: 'https://example.com/webhook-url' },
    description: 'Mailbox routing rule for inbound emails',
  },
)

export const InboundAddRouteResponseSchema = InboundRouteSchema

export const InboundCheckDomainRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        domain: t.String({
          format: 'hostname',
          example: 'inbound.example.com',
          description: 'A domain name for inbound email delivery',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' },
    description: 'Request payload for checking an inbound domain',
  },
)

export const InboundCheckDomainResponseSchema = InboundDomainSchema

export const InboundDeleteDomainRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        domain: t.String({
          format: 'hostname',
          example: 'inbound.example.com',
          description: 'A domain name for inbound email delivery',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' },
    description: 'Request payload for deleting an inbound domain',
  },
)

export const InboundDeleteDomainResponseSchema = InboundDomainSchema

export const InboundDeleteRouteRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        id: t.String({
          example: '88.214614',
          description: 'The unique identifier of an existing route',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', id: '88.214614' },
    description: 'Request payload for deleting an existing inbound mailbox route',
  },
)

export const InboundDeleteRouteResponseSchema = InboundRouteSchema

export const InboundDomainsRequestSchema = ApiKeySchema

export const InboundDomainsResponseSchema = t.Array(InboundDomainSchema, {
  description: 'List of inbound domains associated with the account',
})

export const InboundRoutesRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        domain: t.String({
          format: 'hostname',
          example: 'inbound.example.com',
          description: 'The domain to check',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'inbound.example.com' },
    description: 'Request payload for listing mailbox routes for an inbound domain',
  },
)

export const InboundRoutesResponseSchema = t.Array(InboundRouteSchema, {
  description: 'List of mailbox routes for an inbound domain',
})

export const InboundSendRawRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        raw_message: t.String({
          example:
            'From: sender@example.com\\nTo: mailbox-123@inbound.example.com\\nSubject: Some Subject\\n\\nSome content.',
          description: 'The full MIME document of an email message',
        }),
        to: t.Optional(
          t.Union([
            t.Array(t.String({ format: 'email' }), {
              example: ['mailbox-123@inbound.example.com'],
              description:
                "Optionally define the recipients to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
            }),
            t.Null(),
          ]),
        ),
        mail_from: t.Optional(
          t.Union([
            t.String({
              format: 'email',
              example: 'sender@example.com',
              description: 'The address specified in the MAIL FROM stage of the SMTP conversation',
            }),
            t.Null(),
          ]),
        ),
        helo: t.Optional(
          t.Union([
            t.String({
              example: 'sender.example.com',
              description: 'The hostname provided during HELO',
            }),
            t.Null(),
          ]),
        ),
        client_address: t.Optional(
          t.Union([
            t.String({ example: '192.168.1.100', description: "The remote host's IP address" }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      raw_message:
        'From: sender@example.com\\nTo: mailbox-123@inbound.example.com\\nSubject: Some Subject\\n\\nSome content.',
      to: ['mailbox-123@inbound.example.com'],
      mail_from: 'sender@example.com',
    },
    description: 'Request payload for sending a raw MIME document to the inbound hook',
  },
)

export const InboundSendRawResponseSchema = t.Union(
  [
    t.Array(
      t.Object({
        email: t.String({
          format: 'email',
          example: 'mailbox-123@inbound.example.com',
          description: 'The email address that was processed',
        }),
        pattern: t.String({
          example: 'mailbox-*',
          description: 'The route pattern that matched this email',
        }),
        url: t.String({
          format: 'uri',
          example: 'https://example.com/webhook-url',
          description: 'The webhook URL where this message was sent',
        }),
      }),
      {
        example: [
          {
            email: 'mailbox-123@inbound.example.com',
            pattern: 'mailbox-*',
            url: 'https://example.com/webhook-url',
          },
        ],
        description: 'Array of processing results showing matched routes',
      },
    ),
    t.Unknown(),
  ],
  { description: 'Response from processing raw MIME message' },
)

export const InboundUpdateRouteRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        id: t.String({
          example: '88.2144614',
          description: 'The unique identifier of an existing mailbox route',
        }),
        pattern: t.Optional(
          t.Union([
            t.String({
              example: '*.*',
              description:
                'The search pattern that the mailbox name should match (null to leave unchanged)',
            }),
            t.Null(),
          ]),
        ),
        url: t.Optional(
          t.Union([
            t.String({
              format: 'uri',
              example: 'https://example.com/webhook-url',
              description:
                'The webhook URL where the inbound messages will be published (null to leave unchanged)',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      id: '88.2144614',
      pattern: '*.*',
      url: 'https://example.com/webhook-url',
    },
    description: 'Request payload for updating an existing inbound mailbox route',
  },
)

export const InboundUpdateRouteResponseSchema = InboundRouteSchema

export const MctemplatesInfoRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        mc_template_id: t.Integer({
          maximum: 9007199254740991,
          example: 12345,
          description: 'The Mailchimp template ID',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', mc_template_id: 12345 },
    description: 'Request payload for getting Mailchimp Transactional template information',
  },
)

export const MctemplatesMcTemplateSchema = t.Object(
  {
    mc_template_id: t.Integer({
      maximum: 9007199254740991,
      example: 12345,
      description: 'Mailchimp template ID',
    }),
    mc_template_name: t.String({ example: 'Welcome Email', description: 'Template name' }),
    labels: t.Array(t.String(), {
      example: [],
      description: 'Array of labels (always empty for transactional templates)',
    }),
    code: t.String({
      example: '<div>Welcome!</div>',
      description: 'Template HTML (draft version)',
    }),
    subject: t.String({ example: 'Welcome to our service', description: 'Default subject line' }),
    from_email: t.String({
      example: 'support@example.com',
      description: 'Default sending address',
    }),
    from_name: t.String({ example: 'Support Team', description: 'Default from name' }),
    text: t.String({
      example: 'Welcome to our service!',
      description: 'Template text (draft version)',
    }),
    publish_code: t.String({
      example: '<div>Welcome!</div>',
      description: 'Template HTML (published version)',
    }),
    publish_text: t.String({
      example: 'Welcome to our service!',
      description: 'Template text (published version)',
    }),
    published_at: t.Date({
      example: '2025-08-29 18:47:40',
      description: 'Date and time when template was published in UTC YYYY-MM-DD HH:MM:SS format',
    }),
    created_at: t.Date({
      example: '2025-08-29 18:47:40.26276',
      description: 'Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format',
    }),
    updated_at: t.Date({
      example: '2025-08-29 18:47:40.26277',
      description: 'Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format',
    }),
    draft_updated_at: t.Date({
      example: '2025-08-29 18:47:40',
      description:
        'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
    }),
    is_broken_template: t.Boolean({
      example: false,
      description: 'Whether template has rendering errors',
    }),
  },
  {
    description:
      'Mailchimp Transactional template information including content, metadata, and settings',
  },
)

export const MctemplatesInfoResponseSchema = MctemplatesMcTemplateSchema

export const MctemplatesListRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        search_query: t.Optional(
          t.Union([
            t.String({ description: 'Optional search query to filter templates' }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', search_query: 'welcome' },
    description: 'Request payload for listing Mailchimp Transactional templates',
  },
)

export const MctemplatesListResponseSchema = t.Array(MctemplatesMcTemplateSchema, {
  description: 'Array of Mailchimp Transactional templates',
})

export const MctemplatesRenderRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        mc_template_id: t.Integer({
          maximum: 9007199254740991,
          example: 12345,
          description: 'The Mailchimp template ID',
        }),
        mc_template_version: t.Optional(
          t.UnionEnum(['published', 'draft'], {
            example: 'published',
            description: 'The template version to render - "published" or "draft"',
            default: 'published',
          }),
        ),
        merge_vars: t.Optional(
          t.Union([
            t.Array(
              t.Object({
                name: t.Optional(t.String({ example: 'FIRSTNAME', description: 'Variable name' })),
                content: t.Optional(t.String({ example: 'John', description: 'Variable value' })),
              }),
              { description: 'Optional merge variables to inject into the template' },
            ),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      mc_template_id: 12345,
      mc_template_version: 'published',
      merge_vars: [{ name: 'FIRSTNAME', content: 'John' }],
    },
    description: 'Request payload for rendering a Mailchimp Transactional template',
  },
)

export const MctemplatesRenderResponseSchema = t.Object(
  {
    html: t.String({
      example: '<div>Welcome, John!</div>',
      description: 'Rendered HTML with merge variables applied',
    }),
  },
  { description: 'Rendered Mailchimp Transactional template with merge variables applied' },
)

export const MctemplatesTimeSeriesSchema = t.Object(
  {
    sent: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of emails sent during the hour',
    }),
    hard_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of emails that hard bounced during the hour',
    }),
    soft_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of emails that soft bounced during the hour',
    }),
    rejects: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of emails rejected during the hour',
    }),
    complaints: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of spam complaints received during the hour',
    }),
    unsubs: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of unsubscribe requests received during the hour',
    }),
    opens: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of emails opened during the hour',
    }),
    unique_opens: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of unique opens generated by messages sent during the hour',
    }),
    clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of tracked URLs clicked during the hour',
    }),
    unique_clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of unique clicks generated by messages sent during the hour',
    }),
    time: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      example: '2025-08-29 15:00:00',
      description: 'The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Hourly statistics for a Mailchimp Transactional template in a specific time period',
  },
)

export const MctemplatesTimeSeriesRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        mc_template_id: t.Integer({
          maximum: 9007199254740991,
          example: 12345,
          description: 'The Mailchimp template ID',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', mc_template_id: 12345 },
    description: 'Request payload for getting Mailchimp Transactional template time series data',
  },
)

export const MctemplatesTimeSeriesResponseSchema = t.Array(MctemplatesTimeSeriesSchema, {
  description: 'Array of hourly stats for the last 30 days for a Mailchimp Transactional template',
})

export const MessagesCancelScheduledRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      id: t.String({
        example: 'I_dtFt2ZNPW5QD9-FaDU1A',
        description:
          'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
      }),
    }),
  ],
  { description: 'Request body for messages/cancel-scheduled' },
)

export const MessagesScheduledSchema = t.Object(
  {
    _id: t.String({ description: 'The message unique identifier' }),
    created_at: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      example: '2025-08-29 18:47:42',
      description: 'When the message was created',
    }),
    send_at: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      example: '2025-09-05 18:47:41',
      description: 'When the message is scheduled to be sent',
    }),
    from_email: t.String({ format: 'email', description: 'The sender email address' }),
    to: t.String({ format: 'email', description: 'The recipient email address' }),
    subject: t.String({ description: 'The message subject' }),
  },
  { description: 'Information about a scheduled message' },
)

export const MessagesCancelScheduledResponseSchema = MessagesScheduledSchema

export const MessagesClickDetailSchema = t.Object(
  {
    ts: t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp when the click occurred',
    }),
    url: t.String({ description: 'The URL that was clicked' }),
    ip: t.String({ description: 'IP address of the clicker' }),
    location: t.String({ description: 'Geographic location of the clicker' }),
    ua: t.String({ description: 'User agent of the clicker' }),
  },
  { description: 'Details about a message click event' },
)

export const MessagesContentRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      id: t.String({
        example: 'abc123abc123abc123abc123abc123',
        description:
          'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
      }),
    }),
  ],
  { description: 'Request body for messages/content' },
)

export const MessagesMessageBaseSchema = t.Object(
  {
    ts: t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp when the message was sent',
    }),
    _id: t.String({ description: "The message's unique id" }),
    tags: t.Array(t.String(), { description: 'List of tags associated with the message' }),
  },
  { description: 'Core message information returned by Mandrill API' },
)

export const MessagesEmailContentSchema = t.Intersect(
  [
    MessagesMessageBaseSchema,
    t.Object({
      from_email: t.String({ format: 'email', description: 'The sender email address' }),
      from_name: t.Optional(t.Union([t.String({ description: 'The sender name' }), t.Null()])),
      subject: t.String({ description: 'The message subject' }),
      to: t.Object(
        {
          email: t.String({ format: 'email', description: 'The recipient email address' }),
          name: t.Optional(t.String({ description: 'The recipient name' })),
        },
        { description: 'The recipient information' },
      ),
      headers: t.Record(t.String(), t.String(), { description: 'The message headers' }),
      text: t.String({ description: 'The text content of the message' }),
      html: t.String({ description: 'The full HTML content of the message' }),
      attachments: t.Array(
        t.Object({
          name: t.String({ description: 'The attachment filename' }),
          type: t.String({ description: 'The MIME type of the attachment' }),
          content: t.String({ description: 'The attachment content' }),
        }),
        { description: 'List of attachments' },
      ),
    }),
  ],
  { description: 'The parsed content of a message' },
)

export const MessagesSmsContentSchema = t.Intersect(
  [
    MessagesMessageBaseSchema,
    t.Object({
      channel: t.Literal('sms', {
        example: 'sms',
        description: 'The channel type for this message',
      }),
      to: t.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        example: '+10000000000',
        description: 'The recipient phone number',
      }),
      from: t.String({ example: '', description: 'The SMS sender identifier' }),
      text: t.String({ description: 'The SMS message text content' }),
      state: t.UnionEnum(['sent', 'bounced', 'rejected', 'queued', 'scheduled', 'canceled'], {
        example: 'canceled',
        description: 'Sending status of this message',
        default: undefined,
      }),
    }),
  ],
  { description: 'The content of an SMS message' },
)

export const MessagesContentResponseSchema = t.Union(
  [MessagesEmailContentSchema, MessagesSmsContentSchema],
  { description: 'The content of the message (email or SMS)' },
)

export const MessagesEmailDetailsSchema = t.Object(
  {
    sender: t.String({
      format: 'email',
      example: 'user@example.com',
      description: 'The sender email address',
    }),
    template: t.Optional(
      t.Union([t.String({ description: 'Template used if applicable' }), t.Null()]),
    ),
    mc_template: t.Optional(
      t.Union([t.String({ description: 'Mailchimp template used if applicable' }), t.Null()]),
    ),
    subject: t.String({ description: 'The message subject' }),
    email: t.String({
      format: 'email',
      example: 'user@example.com',
      description: 'The recipient email address',
    }),
  },
  { description: 'Details for an email' },
)

export const MessagesOpenDetailSchema = t.Object(
  {
    ts: t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp when the open occurred',
    }),
    ip: t.String({ description: 'IP address of the opener' }),
    location: t.String({ description: 'Geographic location of the opener' }),
    ua: t.String({ description: 'User agent of the opener' }),
  },
  { description: 'Details about a message open event' },
)

export const MessagesTrackingFieldsSchema = t.Object(
  {
    opens: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of times the message has been opened',
    }),
    clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of times links in the message have been clicked',
    }),
    opens_detail: t.Array(MessagesOpenDetailSchema, {
      description: 'Details about opens, if captured',
    }),
    clicks_detail: t.Array(MessagesClickDetailSchema, {
      description: 'Details about clicks, if captured',
    }),
    state: t.UnionEnum(['sent', 'bounced', 'rejected', 'queued', 'scheduled', 'canceled'], {
      description: 'Sending status of this message',
      default: undefined,
    }),
    metadata: t.Optional(
      t.Object({}, { description: 'Any custom metadata provided when the message was sent' }),
    ),
  },
  { description: 'Fields for tracking activity of a message' },
)

export const MessagesSmtpEventSchema = t.Object(
  {
    ts: t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp when the event occurred',
    }),
    type: t.UnionEnum(['sent', 'bounced', 'rejected', 'delivered'], {
      description: 'The type of SMTP event',
      default: undefined,
    }),
    diag: t.String({
      description: "The SMTP response from the recipient's server or internal diagnostic",
    }),
    source_ip: t.String({ format: 'ipv4', description: 'The IP address that sent the message' }),
    destination_ip: t.String({
      example: '198.2.132.48',
      description:
        "The IP address of the recipient's server (empty string for internal processing)",
    }),
    size: t.Integer({ maximum: 9007199254740991, description: 'The size of the message in bytes' }),
  },
  { description: 'Details about an SMTP event' },
)

export const MessagesEmailInfoSchema = t.Intersect(
  [
    MessagesMessageBaseSchema,
    MessagesEmailDetailsSchema,
    MessagesTrackingFieldsSchema,
    t.Object({
      smtp_events: t.Array(MessagesSmtpEventSchema, {
        description: 'SMTP events related to the message',
      }),
      diag: t.Union([
        t.String({ description: 'Diagnostic information about why the message was rejected' }),
        t.Null(),
      ]),
      subaccount: t.Union([
        t.String({ description: 'The subaccount used to send the message' }),
        t.Null(),
      ]),
      resends: t.Array(t.Object({}), { description: 'Array of resend attempts' }),
      reject: t.Union([
        t.Object(
          {
            reason: t.Optional(t.String({ description: 'The reason for rejection' })),
            last_event_at: t.Optional(t.String({ description: 'When the rejection occurred' })),
          },
          { description: 'Rejection details if message was rejected' },
        ),
        t.Null(),
      ]),
      bounce_description: t.Optional(
        t.String({
          description:
            'Description of bounce/rejection reason (only present for rejected messages)',
        }),
      ),
    }),
  ],
  { description: 'Detailed information about a sent email message' },
)

export const MessagesInfoRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      id: t.String({
        example: 'abc123abc123abc123abc123abc123',
        description:
          'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
      }),
    }),
  ],
  { description: 'Request body for messages/info' },
)

export const MessagesSmsEventSchema = t.Object(
  {
    ts: t.Integer({
      maximum: 9007199254740991,
      example: 1757080445,
      description: 'Unix timestamp when the event occurred',
    }),
    state: t.UnionEnum(['sent', 'delivered', 'failed', 'canceled'], {
      example: 'canceled',
      description: 'The state of the SMS event',
      default: undefined,
    }),
    sub_state: t.Optional(
      t.Union([
        t.String({ example: 'NOT_SUBSCRIBED', description: 'Additional state details' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Details about an SMS event' },
)

export const MessagesSmsInfoSchema = t.Intersect(
  [
    MessagesMessageBaseSchema,
    MessagesTrackingFieldsSchema,
    t.Object({
      channel: t.Literal('sms', {
        example: 'sms',
        description: 'The channel type for this message',
      }),
      to: t.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        example: '+10000000000',
        description: 'The recipient phone number',
      }),
      from: t.String({ example: '', description: 'The SMS sender identifier' }),
      text: t.String({ description: 'The SMS message text content' }),
      consent: t.UnionEnum(['onetime', 'recurring', 'recurring-no-confirm'], {
        example: 'onetime',
        description: 'The consent type for this SMS',
        default: undefined,
      }),
      sms_events: t.Array(MessagesSmsEventSchema, {
        description: 'SMS events related to the message',
      }),
      subaccount: t.Optional(
        t.Union([t.String({ description: 'The subaccount used to send the message' }), t.Null()]),
      ),
      reject: t.Optional(
        t.Union([
          t.Object(
            {
              reason: t.Optional(t.String({ description: 'The reason for rejection' })),
              last_event_at: t.Optional(t.String({ description: 'When the rejection occurred' })),
            },
            { description: 'Rejection details if message was rejected' },
          ),
          t.Null(),
        ]),
      ),
    }),
  ],
  { description: 'Detailed information about a sent SMS message' },
)

export const MessagesInfoResponseSchema = t.Union(
  [MessagesEmailInfoSchema, MessagesSmsInfoSchema],
  { description: 'Information about the message (email or SMS)' },
)

export const MessagesListScheduledRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      to: t.Optional(
        t.Union([
          t.String({
            format: 'email',
            example: 'test.recipient@example.com',
            description: 'an optional recipient address to restrict results to',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { description: 'Request body for messages/list-scheduled' },
)

export const MessagesListScheduledResponseSchema = t.Array(MessagesScheduledSchema, {
  description: 'Array of scheduled messages',
})

export const MessagesParseRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      raw_message: t.String({
        example:
          'From: sender@example.com\\nTo: recipient.email@example.com\\nSubject: Some Subject\\n\\nSome content.',
        description: 'the full MIME document of an email message',
      }),
    }),
  ],
  { description: 'Request body for messages/parse' },
)

export const MessagesParseResponseSchema = t.Object(
  {
    headers: t.Record(t.String(), t.String(), { description: 'The parsed message headers' }),
    text: t.String({ description: 'The text content of the message' }),
    text_flowed: t.Boolean({ description: 'Whether the text content uses format=flowed' }),
    attachments: t.Array(
      t.Object({
        name: t.Optional(t.String({ description: 'The attachment filename' })),
        type: t.Optional(t.String({ description: 'The MIME type of the attachment' })),
        content: t.Optional(t.String({ description: 'The attachment content' })),
        binary: t.Optional(t.Boolean({ description: 'Whether the attachment is binary' })),
      }),
      { description: 'List of parsed attachments' },
    ),
    from_email: t.String({ format: 'email', description: 'The sender email address' }),
    from_name: t.String({ description: 'The sender name' }),
    html: t.Optional(t.Union([t.String({ description: 'The HTML content if present' }), t.Null()])),
    to: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(
            t.String({ format: 'email', description: 'The recipient email address' }),
          ),
          name: t.Optional(t.Union([t.String({ description: 'The recipient name' }), t.Null()])),
        }),
        { description: 'List of recipients' },
      ),
    ),
    subject: t.Optional(t.Union([t.String({ description: 'The message subject' }), t.Null()])),
  },
  { description: 'The parsed components of a raw MIME message' },
)

export const MessagesRequestComponentSchema = t.Object(
  {
    html: t.Optional(
      t.Union([t.String({ description: 'the full HTML content to be sent' }), t.Null()]),
    ),
    text: t.Optional(
      t.Union([t.String({ description: 'optional full text content to be sent' }), t.Null()]),
    ),
    subject: t.Optional(
      t.Union([t.String({ maxLength: 998, description: 'the message subject' }), t.Null()]),
    ),
    from_email: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          example: 'message.from@example.com',
          description: 'the sender email address',
        }),
        t.Null(),
      ]),
    ),
    from_name: t.Optional(
      t.Union([
        t.String({ example: 'Example Name', description: 'optional from name to be used' }),
        t.Null(),
      ]),
    ),
    to: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(
            t.String({
              format: 'email',
              example: 'to.email@example.com',
              description: 'The email address of the recipient',
            }),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                example: 'Recipient Name',
                description: 'The optional display name to use for the recipient',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(
            t.Union([
              t.UnionEnum(['to', 'cc', 'bcc'], {
                description:
                  'the header type to use for the recipient, defaults to "to" if not provided Possible values: "to", "cc", or "bcc".',
                default: 'to',
              }),
              t.Null(),
            ]),
          ),
        }),
        { description: 'an array of recipient information.' },
      ),
    ),
    headers: t.Optional(
      t.Object(
        {},
        { description: 'optional extra headers to add to the message (most headers are allowed)' },
      ),
    ),
    important: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'whether or not this message is important, and should be delivered ahead of non-important messages',
        }),
        t.Null(),
      ]),
    ),
    track_opens: t.Optional(
      t.Union([
        t.Boolean({ description: 'whether or not to turn on open tracking for the message' }),
        t.Null(),
      ]),
    ),
    track_clicks: t.Optional(
      t.Union([
        t.Boolean({ description: 'whether or not to turn on click tracking for the message' }),
        t.Null(),
      ]),
    ),
    auto_text: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'whether or not to automatically generate a text part for messages that are not given text',
        }),
        t.Null(),
      ]),
    ),
    auto_html: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'whether or not to automatically generate an HTML part for messages that are not given HTML',
        }),
        t.Null(),
      ]),
    ),
    inline_css: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'whether or not to automatically inline all CSS styles provided in the message HTML - only for HTML documents less than 256KB in size',
        }),
        t.Null(),
      ]),
    ),
    url_strip_qs: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'whether or not to strip the query string from URLs when aggregating tracked URL data',
        }),
        t.Null(),
      ]),
    ),
    preserve_recipients: t.Optional(
      t.Union([
        t.Boolean({
          description: 'whether or not to expose all recipients in to "To" header for each email',
        }),
        t.Null(),
      ]),
    ),
    view_content_link: t.Optional(
      t.Union([
        t.Boolean({ description: 'set to false to remove content logging for sensitive emails' }),
        t.Null(),
      ]),
    ),
    bcc_address: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          description: "an optional address to receive an exact copy of each recipient's email",
        }),
        t.Null(),
      ]),
    ),
    tracking_domain: t.Optional(
      t.Union([
        t.String({
          description:
            'a custom domain to use for tracking opens and clicks instead of mandrillapp.com',
        }),
        t.Null(),
      ]),
    ),
    signing_domain: t.Optional(
      t.Union([
        t.String({
          description:
            'a custom domain to use for SPF/DKIM signing instead of mandrill (for "via" or "on behalf of" in email clients)',
        }),
        t.Null(),
      ]),
    ),
    return_path_domain: t.Optional(
      t.Union([
        t.String({ description: "a custom domain to use for the messages's return-path" }),
        t.Null(),
      ]),
    ),
    merge: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
        }),
        t.Null(),
      ]),
    ),
    merge_language: t.Optional(
      t.Union([
        t.UnionEnum(['mailchimp', 'handlebars'], {
          description:
            'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
          default: 'mailchimp',
        }),
        t.Null(),
      ]),
    ),
    global_merge_vars: t.Optional(
      t.Array(MergeVarSchema, {
        description:
          'global merge variables to use for all recipients. You can override these per recipient.',
      }),
    ),
    merge_vars: t.Optional(
      t.Array(
        t.Object({
          rcpt: t.Optional(
            t.String({
              format: 'email',
              example: 'recipient.email@example.com',
              description: 'Email address of the recipient',
            }),
          ),
          vars: t.Optional(
            t.Array(MergeVarSchema, { description: 'Recipient-specific merge variables' }),
          ),
        }),
        {
          description:
            'per-recipient merge variables, which override global merge variables with the same name.',
        },
      ),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'an array of string to tag the message with. Stats are accumulated using tags, though we only store the first 100 we see, so this should not be unique or change frequently. Tags should be 50 characters or less. Any tags starting with an underscore are reserved for internal use and will cause errors.',
      }),
    ),
    subaccount: t.Optional(
      t.Union([
        t.String({
          description:
            'the unique id of a subaccount for this message - must already exist or will fail with an error',
        }),
        t.Null(),
      ]),
    ),
    google_analytics_domains: t.Optional(
      t.Array(t.String(), {
        description:
          'an array of strings indicating for which any matching URLs will automatically have Google Analytics parameters appended to their query string automatically.',
      }),
    ),
    google_analytics_campaign: t.Optional(
      t.Union([t.Array(t.String()), t.String()], {
        description:
          "optional string indicating the value to set for the utm_campaign tracking parameter. If this isn't provided the email's from address will be used instead.",
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          example: { website: 'www.example.com' },
          description:
            'metadata an associative array of user metadata. Mandrill will store this metadata and make it available for retrieval. In addition, you can select up to 10 metadata fields to index and make searchable using the Mandrill search api.',
        },
      ),
    ),
    recipient_metadata: t.Optional(
      t.Array(
        t.Object({
          rcpt: t.Optional(t.String({ example: 'recipient.email@example.com' })),
          values: t.Optional(t.Object({}, { example: { user_id: 123456 } })),
        }),
        {
          description:
            'Per-recipient metadata that will override the global values specified in the metadata parameter.',
        },
      ),
    ),
    attachments: t.Optional(
      t.Array(
        t.Object({
          type: t.Optional(
            t.String({ example: 'text/plain', description: 'the MIME type of the attachment' }),
          ),
          name: t.Optional(
            t.String({ example: 'myfile.txt', description: 'the file name of the attachment' }),
          ),
          content: t.Optional(
            t.String({ description: 'the content of the attachment as a base64-encoded string' }),
          ),
        }),
        { description: 'an array of supported attachments to add to the message' },
      ),
    ),
    images: t.Optional(
      t.Array(
        t.Object({
          type: t.Optional(
            t.String({
              example: 'image/png',
              description: 'the MIME type of the image - must start with "image/"',
            }),
          ),
          name: t.Optional(
            t.String({
              description:
                'the content ID of the image - used <img src="cid:THIS_VALUE"> to reference the image in your HTML content',
            }),
          ),
          content: t.Optional(
            t.String({ description: 'the content of the image as a base64-encoded string' }),
          ),
        }),
        { description: 'an array of embedded images to add to the message' },
      ),
    ),
  },
  { description: 'Mandrill message payload for transactional email' },
)

export const MessagesRescheduleRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      id: t.String({
        example: 'I_dtFt2ZNPW5QD9-FaDU1A',
        description:
          'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
      }),
      send_at: t.Date({
        example: '2020-06-01 08:15:01',
        description:
          "the new UTC timestamp when the message should sent. Mandrill can't time travel, so if you specify a time in past the message will be sent immediately",
      }),
    }),
  ],
  { description: 'Request body for messages/reschedule' },
)

export const MessagesRescheduleResponseSchema = MessagesScheduledSchema

export const MessagesSearchRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      query: t.Optional(
        t.String({ example: '*', description: 'search terms to find matching messages' }),
      ),
      date_from: t.Optional(t.Union([t.Date({ description: 'start date' }), t.Null()])),
      date_to: t.Optional(t.Union([t.Date({ description: 'end date' }), t.Null()])),
      tags: t.Optional(
        t.Union([
          t.Array(t.String(), { description: 'an array of tag names to narrow the search to' }),
          t.Null(),
        ]),
      ),
      senders: t.Optional(
        t.Union([
          t.Array(t.String({ format: 'email' }), {
            description: 'an array of sender addresses to narrow the search to',
          }),
          t.Null(),
        ]),
      ),
      api_keys: t.Optional(
        t.Union([
          t.Array(t.String(), { description: 'an array of API keys to narrow the search to' }),
          t.Null(),
        ]),
      ),
      limit: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 1000,
          example: 100,
          description:
            'the maximum number of results to return, defaults to 100, upper limit of 1000',
        }),
      ),
    }),
  ],
  { description: 'Request body for messages/search' },
)

export const MessagesSearchResponseSchema = t.Array(
  t.Union([MessagesEmailInfoSchema, MessagesSmsInfoSchema]),
  {
    description:
      'Array of messages matching the search query (can include both email and SMS messages)',
  },
)

export const MessagesSearchTimeSeriesSchema = t.Object(
  {
    time: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      example: '2025-08-29 18:00:00',
      description: 'The hour that the statistic occurred',
    }),
    sent: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of emails sent during the time period',
    }),
    opens: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of emails opened during the time period',
    }),
    clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of clicks during the time period',
    }),
    hard_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of hard bounces during the time period',
    }),
    soft_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of soft bounces during the time period',
    }),
    rejects: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of emails rejected during the time period',
    }),
    complaints: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of spam complaints during the time period',
    }),
    unsubs: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of unsubscribes during the time period',
    }),
    unique_opens: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of unique opens during the time period',
    }),
    unique_clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of unique clicks during the time period',
    }),
  },
  { description: 'Time series data point for message search results' },
)

export const MessagesSearchTimeSeriesRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      query: t.Optional(
        t.String({
          example: 'email:gmail.com',
          description: 'the search terms to find matching messages for',
        }),
      ),
      date_from: t.Optional(
        t.Union([t.Date({ example: '2013-01-01', description: 'start date' }), t.Null()]),
      ),
      date_to: t.Optional(
        t.Union([t.Date({ example: '2013-01-02', description: 'end date' }), t.Null()]),
      ),
      tags: t.Optional(
        t.Union([
          t.Array(t.String(), {
            example: ['password-reset', 'welcome'],
            description:
              'an array of tag names to narrow the search to, will return messages that contain ANY of the tags',
          }),
          t.Null(),
        ]),
      ),
      senders: t.Optional(
        t.Union([
          t.Array(t.String({ format: 'email' }), {
            example: ['sender@example.com'],
            description:
              'an array of sender addresses to narrow the search to, will return messages sent by ANY of the senders',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { description: 'Request body for messages/search-time-series' },
)

export const MessagesSearchTimeSeriesResponseSchema = t.Array(MessagesSearchTimeSeriesSchema, {
  description: 'Array of hourly message stats matching the search query',
})

export const MessagesSendMcTemplateRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      mc_template_id: t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description: "the Mailchimp Transactional template ID from the user's account",
      }),
      mc_template_version: t.Optional(
        t.UnionEnum(['draft', 'published'], {
          example: 'published',
          description:
            'which version of the template to use - "draft" for draft content or "published" for published content. Defaults to "published". Note: requesting "published" when the template has not been published will return a 404 error.',
          default: undefined,
        }),
      ),
      message: MessagesRequestComponentSchema,
      async: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
          }),
          t.Null(),
        ]),
      ),
      ip_pool: t.Optional(
        t.String({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        }),
      ),
      send_at: t.Optional(
        t.Date({
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        }),
      ),
    }),
  ],
  { description: 'Request body for messages/send-mc-template' },
)

export const MessagesSendResultSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      example: 'recipient.email@example.com',
      description: 'The email address of the recipient',
    }),
    status: t.UnionEnum(['sent', 'queued', 'scheduled', 'rejected', 'invalid'], {
      description: 'The sending status of the recipient',
      default: undefined,
    }),
    reject_reason: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'hard-bounce',
            'soft-bounce',
            'spam',
            'unsub',
            'custom',
            'invalid-sender',
            'invalid',
            'test-mode-limit',
            'unsigned',
            'rule',
          ],
          {
            example: null,
            description: 'The reason for the rejection if the recipient status is rejected',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    queued_reason: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'attachments',
            'multiple-recipients',
            'free-trial-sends-exhausted',
            'hourly-quota-exhausted',
            'monthly-limit-reached',
            'sending-paused',
            'sending-suspended',
            'account-suspended',
            'sending-backlogged',
          ],
          {
            example: null,
            description: 'The reason for the queuing if the recipient status is queued',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    _id: t.String({ description: "The message's unique id" }),
  },
  { description: 'The sending results for a single recipient' },
)

export const MessagesSendResponseSchema = t.Array(MessagesSendResultSchema, {
  description: 'Array of send results, one per recipient',
})

export const MessagesSendMcTemplateResponseSchema = MessagesSendResponseSchema

export const MessagesSendRawRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      raw_message: t.String({ description: 'the full MIME document of an email message' }),
      from_email: t.Optional(
        t.Union([
          t.String({
            format: 'email',
            description:
              "optionally define the sender address - otherwise we'll use the address found in the provided headers",
          }),
          t.Null(),
        ]),
      ),
      from_name: t.Optional(
        t.Union([t.String({ description: 'optionally define the sender alias' }), t.Null()]),
      ),
      to: t.Optional(
        t.Array(t.String({ format: 'email' }), {
          example: ['recipient.email@example.com'],
          description:
            "optionally define the recipient to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
        }),
      ),
      async: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
          }),
          t.Null(),
        ]),
      ),
      ip_pool: t.Optional(
        t.String({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        }),
      ),
      send_at: t.Optional(
        t.Date({
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        }),
      ),
      return_path_domain: t.Optional(
        t.Union([
          t.String({
            example: null,
            description: "a custom domain to use for the messages' return-path",
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { description: 'Request body for messages/send-raw' },
)

export const MessagesSendRawResponseSchema = MessagesSendResponseSchema

export const MessagesSendRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      message: MessagesRequestComponentSchema,
      async: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
          }),
          t.Null(),
        ]),
      ),
      ip_pool: t.Optional(
        t.String({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        }),
      ),
      send_at: t.Optional(
        t.Date({
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        }),
      ),
    }),
  ],
  { description: 'Request body for messages/send' },
)

export const MessagesSendSmsRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      message: t.Object({
        sms: t.Object({
          text: t.String({
            example: 'Hello from Mandrill SMS!',
            description: 'The SMS message content to be sent.',
          }),
          to: t.Array(t.String({ pattern: '^\\+[1-9]\\d{1,14}$' }), {
            example: ['+10000000000', '+10000000001'],
            description: 'The phone numbers to send the SMS to.',
          }),
          from: t.String({
            example: '+10000000000',
            description: 'The phone number to send the SMS from.',
          }),
          consent: t.UnionEnum(['onetime', 'recurring', 'recurring-no-confirm'], {
            example: 'onetime',
            description: 'The consent type for this SMS',
            default: undefined,
          }),
          track_clicks: t.Optional(
            t.Boolean({ description: 'whether or not to turn on click tracking for the message' }),
          ),
        }),
        merge: t.Optional(
          t.Boolean({
            description:
              'Whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
          }),
        ),
        merge_language: t.Optional(
          t.String({
            description:
              'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
          }),
        ),
        global_merge_vars: t.Optional(
          t.Array(MergeVarSchema, {
            description:
              'global merge variables to use for all recipients. You can override these per recipient.',
          }),
        ),
        merge_vars: t.Optional(
          t.Array(
            t.Object({
              rcpt: t.Optional(
                t.String({
                  pattern: '^\\+[1-9]\\d{1,14}$',
                  example: '+11234567890',
                  description: 'Phone number of the recipient',
                }),
              ),
              vars: t.Optional(
                t.Array(MergeVarSchema, { description: 'Recipient-specific merge variables' }),
              ),
            }),
            {
              description:
                'per-recipient merge variables, which override global merge variables with the same name.',
            },
          ),
        ),
      }),
      async: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send-sms will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { description: 'Request body for messages/send-sms' },
)

export const MessagesSmsMessageSchema = t.Object(
  {
    to: t.String({
      pattern: '^\\+[1-9]\\d{1,14}$',
      example: '+10000000000',
      description: 'The phone number of the recipient',
    }),
    from: t.String({ example: '+10000000000', description: 'The phone number of the sender' }),
    status: t.UnionEnum(['sent', 'queued', 'scheduled', 'rejected', 'invalid'], {
      example: 'sent',
      description: 'The sending status of the recipient',
      default: undefined,
    }),
    reject_reason: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'hard-bounce',
            'soft-bounce',
            'spam',
            'unsub',
            'custom',
            'invalid-sender',
            'invalid',
            'test-mode-limit',
            'unsigned',
            'rule',
          ],
          {
            example: null,
            description: 'The reason for the rejection if the recipient status is rejected',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    queue_reason: t.Optional(
      t.Union([
        t.UnionEnum(['async requested by user', 'multiple recipients'], {
          example: null,
          description: 'The reason for the queuing if the recipient status is queued',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    _id: t.String({
      example: 'd451905551f64e279440e833d25b7ff0',
      description: "The message's unique id",
    }),
  },
  { description: 'The sending results for a single SMS recipient' },
)

export const MessagesSendSmsResponseSchema = t.Array(MessagesSmsMessageSchema, {
  description: 'Array of SMS send results, one per recipient',
})

export const MessagesSendTemplateRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      template_name: t.String({
        description:
          "the immutable slug of a template that exists in the user's account. Make sure you don't use the template name as this one might change.",
      }),
      template_content: t.Array(
        t.Object({
          name: t.Optional(
            t.String({ description: 'the name of the mc:edit editable region to inject into' }),
          ),
          content: t.Optional(t.String({ description: 'the content to inject' })),
        }),
        {
          description:
            'an array of template content to send. Each item in the array should be a struct with two keys - name: the name of the content block to set the content for, and content: the actual content to put into the block',
        },
      ),
      message: MessagesRequestComponentSchema,
      async: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
          }),
          t.Null(),
        ]),
      ),
      ip_pool: t.Optional(
        t.String({
          description:
            'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
        }),
      ),
      send_at: t.Optional(
        t.Date({
          description:
            "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
        }),
      ),
    }),
  ],
  { description: 'Request body for messages/send-template' },
)

export const MessagesSendTemplateResponseSchema = MessagesSendResponseSchema

export const MetadataAddRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        name: t.String({
          maxLength: 64,
          example: 'group_id',
          description: 'A unique identifier for the metadata field',
        }),
        view_template: t.Optional(
          t.Union([
            t.String({
              maxLength: 1024,
              example: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
              description:
                'Optional Mustache template to control how the metadata is rendered in your activity log',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      name: 'group_id',
      view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
    },
    description: 'Request payload for adding a custom metadata field',
  },
)

export const MetadataResponseDataSchema = t.Object(
  {
    name: t.String({
      maxLength: 64,
      example: 'group_id',
      description: 'Unique identifier for the metadata field',
    }),
    state: t.UnionEnum(['active', 'delete', 'index', 'failed'], {
      example: 'active',
      description: 'Current state of the metadata field',
      default: undefined,
    }),
    view_template: t.Optional(
      t.Union([
        t.String({
          maxLength: 1024,
          example: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
          description: 'Mustache template to control how the metadata is rendered in activity logs',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    example: {
      name: 'group_id',
      state: 'active',
      view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
    },
    description: 'Response data for metadata field operations',
  },
)

export const MetadataAddResponseSchema = MetadataResponseDataSchema

export const MetadataDeleteRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        name: t.String({
          maxLength: 64,
          example: 'group_id',
          description: 'The unique identifier of the metadata field to delete',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'group_id' },
    description: 'Request payload for deleting a custom metadata field',
  },
)

export const MetadataDeleteResponseSchema = MetadataResponseDataSchema

export const MetadataListRequestSchema = ApiKeySchema

export const MetadataListResponseSchema = t.Array(MetadataResponseDataSchema, {
  description: 'List of custom metadata fields for the account',
})

export const MetadataSchema = MetadataResponseDataSchema

export const MetadataUpdateRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        name: t.String({
          maxLength: 64,
          example: 'group_id',
          description: 'The unique identifier of the metadata field to update',
        }),
        view_template: t.String({
          maxLength: 1024,
          example: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
          description:
            'Mustache template to control how the metadata is rendered in your activity log',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      name: 'group_id',
      view_template: '<a href="http://yourapplication.com/user/{{value}}">{{value}}</a>',
    },
    description: 'Request payload for updating a custom metadata field',
  },
)

export const MetadataUpdateResponseSchema = MetadataResponseDataSchema

export const RejectsAddRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        email: t.String({
          format: 'email',
          example: 'user@example.com',
          description: 'An email address to block',
        }),
        comment: t.Optional(
          t.String({
            example: 'Manually blocked due to spam complaints',
            description: 'An optional comment describing the rejection',
          }),
        ),
        subaccount: t.Optional(
          t.String({
            maxLength: 255,
            example: 'cust-123',
            description:
              'An optional unique identifier for the subaccount to limit the blacklist entry',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      email: 'user@example.com',
      comment: 'Manually blocked due to spam complaints',
      subaccount: 'cust-123',
    },
    description: 'Request payload for adding an email to the rejection blacklist',
  },
)

export const RejectsAddResponseSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      example: 'user@example.com',
      description: 'The email address you provided',
    }),
    added: t.Boolean({ example: true, description: 'Whether the operation succeeded' }),
  },
  {
    additionalProperties: false,
    example: { email: 'user@example.com', added: true },
    description: 'Response for adding an email to the rejection blacklist',
  },
)

export const RejectsAddSmsRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        phone: t.String({
          example: '+12025551234',
          description: 'A phone number to block in E.164 format',
        }),
        comment: t.Optional(
          t.String({
            example: 'Manually blocked due to spam',
            description: 'An optional comment describing the rejection',
          }),
        ),
        subaccount: t.Optional(
          t.String({
            maxLength: 255,
            example: 'cust-123',
            description:
              'An optional unique identifier for the subaccount to limit the denylist entry',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      phone: '+12025551234',
      comment: 'Manually blocked due to spam',
      subaccount: 'cust-123',
    },
    description: 'Request payload for adding a phone number to the SMS rejection denylist',
  },
)

export const RejectsSmsRejectSchema = t.Object(
  {
    phone: t.String({ example: '+12025551234', description: 'The phone number you provided' }),
    added: t.Optional(t.Boolean({ description: 'Whether the add operation succeeded' })),
    deleted: t.Optional(t.Boolean({ description: 'Whether the delete operation succeeded' })),
    subaccount: t.Optional(
      t.Union([
        t.String({
          example: 'cust-123',
          description: 'The subaccount denylist that the phone number was affected in, if any',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    example: { phone: '+12025551234', added: true },
    description: 'Response for adding or deleting a phone number from the SMS rejection denylist',
  },
)

export const RejectsAddSmsResponseSchema = RejectsSmsRejectSchema

export const RejectsDeleteRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        email: t.String({
          format: 'email',
          example: 'user@example.com',
          description: 'An email address to remove from the blacklist',
        }),
        subaccount: t.Optional(
          t.String({
            maxLength: 255,
            example: 'cust-123',
            description:
              'An optional unique identifier for the subaccount to limit the blacklist deletion',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', email: 'user@example.com', subaccount: 'cust-123' },
    description: 'Request payload for deleting an email from the rejection blacklist',
  },
)

export const RejectsDeleteResponseSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      example: 'user@example.com',
      description: 'The email address that was removed from the blacklist',
    }),
    deleted: t.Boolean({
      example: true,
      description: 'Whether the address was deleted successfully',
    }),
    subaccount: t.Optional(
      t.String({
        example: 'cust-123',
        description: 'The subaccount blacklist that the address was removed from, if any',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { email: 'user@example.com', deleted: true, subaccount: 'cust-123' },
    description: 'Response for deleting an email from the rejection blacklist',
  },
)

export const RejectsDeleteSmsRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        phone: t.String({ example: '+12025551234', description: 'A phone number in E.164 format' }),
        subaccount: t.Optional(
          t.String({
            maxLength: 255,
            example: 'cust-123',
            description:
              'An optional unique identifier for the subaccount to limit the denylist deletion',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', phone: '+12025551234', subaccount: 'cust-123' },
    description: 'Request payload for deleting a phone number from the SMS rejection denylist',
  },
)

export const RejectsDeleteSmsResponseSchema = RejectsSmsRejectSchema

export const RejectsListRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        email: t.Optional(
          t.String({
            example: 'user@example.com',
            description: 'An optional email address to search by',
          }),
        ),
        include_expired: t.Optional(
          t.Boolean({
            example: false,
            description: 'Whether to include rejections that have already expired',
          }),
        ),
        subaccount: t.Optional(
          t.String({
            maxLength: 255,
            example: 'cust-123',
            description: 'An optional unique identifier for the subaccount to limit the blacklist',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      email: 'user@example.com',
      include_expired: false,
      subaccount: 'cust-123',
    },
    description: 'Request payload for retrieving email rejection blacklist',
  },
)

export const RejectsListResponseSchema = t.Array(
  t.Object(
    {
      email: t.String({
        format: 'email',
        example: 'user@example.com',
        description: 'The email that is blocked',
      }),
      reason: t.UnionEnum(['hard-bounce', 'soft-bounce', 'spam', 'unsub', 'custom'], {
        example: 'hard-bounce',
        description: 'The type of event that caused this rejection',
        default: undefined,
      }),
      detail: t.String({
        example: '550 5.1.1 User unknown',
        description:
          'Extended details about the event, such as the SMTP diagnostic for bounces or the comment for manually-created rejections',
      }),
      created_at: t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        example: '2023-01-15 10:30:00',
        description: 'When the email was added to the blocklist',
      }),
      last_event_at: t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        example: '2023-01-15 10:30:00',
        description:
          'The timestamp of the most recent event that either created or renewed this rejection',
      }),
      expires_at: t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        example: '2023-02-15 10:30:00',
        description: 'When the blocklist entry will expire (this may be in the past)',
      }),
      expired: t.Boolean({
        example: false,
        description: 'Whether the blocklist entry has expired',
      }),
      sender: t.Optional(
        t.Union([
          t.Object(
            {
              address: t.Optional(
                t.String({
                  format: 'email',
                  example: 'sender@example.com',
                  description: "The sender's email address",
                }),
              ),
              created_at: t.Optional(
                t.String({
                  pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
                  example: '2023-01-01 00:00:00',
                  description:
                    'The date and time that the sender was first seen by Mandrill as a UTC date string in YYYY-MM-DD HH:MM:SS format',
                }),
              ),
              sent: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 100,
                  description: 'The total number of messages sent by this sender',
                }),
              ),
              hard_bounces: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 5,
                  description: 'The total number of hard bounces by messages by this sender',
                }),
              ),
              soft_bounces: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 2,
                  description: 'The total number of soft bounces by messages by this sender',
                }),
              ),
              rejects: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 7,
                  description: 'The total number of rejected messages by this sender',
                }),
              ),
              complaints: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 1,
                  description:
                    'The total number of spam complaints received for messages by this sender',
                }),
              ),
              unsubs: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 3,
                  description:
                    'The total number of unsubscribe requests received for messages by this sender',
                }),
              ),
            },
            { description: 'The sender that this blocklist entry applies to, or null if none' },
          ),
          t.Null(),
        ]),
      ),
      subaccount: t.Optional(
        t.Union([
          t.String({
            example: 'subaccount-123',
            description: 'The subaccount that this denylist entry applies to, or null if none',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  {
    example: [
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
    description: 'Response containing up to 1000 rejection blacklist entries',
  },
)

export const RejectsListSmsRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        phone: t.Optional(
          t.String({
            example: '+12025551234',
            description: 'An optional phone number to search by in E.164 format',
          }),
        ),
        include_expired: t.Optional(
          t.Boolean({
            example: false,
            description: 'Whether to include rejections that have already expired',
          }),
        ),
        subaccount: t.Optional(
          t.String({
            maxLength: 255,
            example: 'cust-123',
            description: 'An optional unique identifier for the subaccount to limit the denylist',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      phone: '+12025551234',
      include_expired: false,
      subaccount: 'cust-123',
    },
    description: 'Request payload for retrieving the SMS rejection denylist',
  },
)

export const RejectsListSmsResponseSchema = t.Array(
  t.Object(
    {
      phone: t.String({ example: '+12025551234', description: 'The phone number on the denylist' }),
      created_at: t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
        example: '2023-01-15 10:30:00',
        description: 'The date and time that the entry was created',
      }),
      expires_at: t.Optional(
        t.Union([
          t.String({
            pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
            example: '2023-02-15 10:30:00',
            description: 'The date and time that the entry expires',
          }),
          t.Null(),
        ]),
      ),
      expired: t.Boolean({ example: false, description: 'Whether the entry has expired' }),
      subaccount: t.Optional(
        t.Union([
          t.String({
            example: 'cust-123',
            description: 'The subaccount that the entry belongs to',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  {
    example: [
      {
        phone: '+12025551234',
        created_at: '2023-01-15 10:30:00',
        expires_at: null,
        expired: false,
        subaccount: null,
      },
    ],
    description: 'Response containing up to 1000 SMS rejection denylist entries',
  },
)

export const SendersAddDomainRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({ domain: t.String({ format: 'hostname', maxLength: 255, example: 'example.com' }) }),
  ],
  { description: 'Request body for adding a sender domain.' },
)

export const VerificationDetailSchema = t.Object(
  {
    valid: t.Optional(t.Boolean({ description: 'Whether this verification is valid.' })),
    valid_after: t.Optional(
      t.Date({ description: 'The date and time that this verification was last tested.' }),
    ),
    error: t.Optional(
      t.String({ description: 'An error message indicating why the verification failed.' }),
    ),
  },
  { description: 'Details about the verification status of a domain.' },
)

export const DmarcDetailSchema = t.Object(
  {
    valid: t.Optional(t.Boolean({ description: 'Whether this verification is valid.' })),
    error: t.Optional(
      t.String({ description: 'An error message indicating why the verification failed.' }),
    ),
  },
  { description: 'Details about the DMARC status of a domain.' },
)

export const SendersSenderDomainSchema = t.Object(
  {
    domain: t.Optional(t.String({ format: 'hostname', example: 'example.com' })),
    created_at: t.Optional(
      t.Date({ description: 'The date and time that the sending domain was first seen.' }),
    ),
    last_tested_at: t.Optional(
      t.Date({ description: 'The date and time that the sending domain was last tested.' }),
    ),
    spf: t.Optional(VerificationDetailSchema),
    dkim: t.Optional(VerificationDetailSchema),
    dkim2: t.Optional(VerificationDetailSchema),
    dmarc: t.Optional(DmarcDetailSchema),
    verified_at: t.Optional(
      t.Date({ description: 'The date and time that the sending domain was verified.' }),
    ),
    valid_signing: t.Optional(
      t.Boolean({ description: 'Whether this domain can be used to sign messages.' }),
    ),
    verify_txt_key: t.Optional(
      t.String({ description: 'The key for the TXT record used to verify the domain.' }),
    ),
  },
  { description: 'A domain used for sending by the account, including verification status.' },
)

export const SendersAddDomainResponseSchema = SendersSenderDomainSchema

export const SendersCheckDomainRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({ domain: t.String({ format: 'hostname', maxLength: 255, example: 'example.com' }) }),
  ],
  { description: 'Request body for checking a sender domain.' },
)

export const SendersCheckDomainResponseSchema = SendersSenderDomainSchema

export const SendersDeleteDomainRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({
      domain: t.String({
        format: 'hostname',
        maxLength: 255,
        example: 'example.com',
        description: 'the domain name to delete',
      }),
    }),
  ],
  { description: 'Request body for deleting a sender domain.' },
)

export const SendersDeleteDomainResponseSchema = SendersSenderDomainSchema

export const SendersDomainsRequestSchema = ApiKeySchema

export const SendersDomainsResponseSchema = t.Array(SendersSenderDomainSchema, {
  description: 'Array of sender domain information for each sending domain used by the account',
})

export const SendersHourStatSchema = t.Object(
  {
    time: t.Optional(
      t.Date({ example: '2013-01-01 15:30:27', description: 'UTC hour in YYYY-MM-DD HH:MM:SS' }),
    ),
    sent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    hard_bounces: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    soft_bounces: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rejects: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    complaints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    opens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unique_opens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    clicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unique_clicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Hourly stats row for a sender over the last 30 days.' },
)

export const SendersInfoRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        address: t.String({
          format: 'email',
          example: 'sender.example@mandrillapp.com',
          description: 'The email address of the sender',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', address: 'sender.example@mandrillapp.com' },
    description: 'Request payload for retrieving detailed information about a single sender',
  },
)

export const SendersInfoResponseSchema = t.Intersect(
  [
    SenderSchema,
    t.Object({
      stats: t.Optional(
        t.Object({
          today: t.Optional(StatsWindowSchema),
          last_7_days: t.Optional(StatsWindowSchema),
          last_30_days: t.Optional(StatsWindowSchema),
          last_60_days: t.Optional(StatsWindowSchema),
          last_90_days: t.Optional(StatsWindowSchema),
        }),
      ),
    }),
  ],
  { description: 'Detailed sender info including time-window stats.' },
)

export const SendersListRequestSchema = ApiKeySchema

export const SendersListResponseSchema = t.Array(SenderSchema, {
  description: 'Array of sender information for each sending address used by the account',
})

export const SendersTimeSeriesRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        address: t.String({
          format: 'email',
          example: 'sender.example@mandrillapp.com',
          description: 'The email address of the sender',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', address: 'sender.example@mandrillapp.com' },
    description: 'Request payload for retrieving hourly stats for a sender',
  },
)

export const SendersTimeSeriesResponseSchema = t.Array(SendersHourStatSchema, {
  description: 'Array of hourly stats for a sender over the last 30 days',
})

export const SendersVerifyDomainRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        domain: t.String({
          format: 'hostname',
          example: 'example.com',
          description: 'A domain name at which you can receive email',
        }),
        mailbox: t.String({
          example: 'postmaster',
          description: 'A mailbox at the domain where the verification email should be sent',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'example.com', mailbox: 'postmaster' },
    description: 'Request payload for sending a verification email to verify ownership of a domain',
  },
)

export const SendersVerifyDomainResponseSchema = t.Object(
  {
    status: t.UnionEnum(['sent', 'already_verified'], { default: undefined }),
    domain: t.String({ format: 'hostname' }),
    email: t.String({ format: 'email' }),
  },
  {
    example: { status: 'sent', domain: 'example.com', email: 'postmaster@example.com' },
    description: 'Result of a sender domain verification email request.',
  },
)

export const SubaccountsAddRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        id: t.String({
          maxLength: 255,
          example: 'cust-123',
          description: 'A unique identifier for the subaccount to be used in sending calls',
        }),
        name: t.Optional(
          t.Union([
            t.String({
              maxLength: 1024,
              example: 'ABC Widgets, Inc.',
              description: 'An optional display name to further identify the subaccount',
            }),
            t.Null(),
          ]),
        ),
        notes: t.Optional(
          t.Union([
            t.String({
              example: 'Free plan user, signed up on 2013-01-01 12:00:00',
              description: 'Optional extra text to associate with the subaccount',
            }),
            t.Null(),
          ]),
        ),
        custom_quota: t.Optional(
          t.Union([
            t.Integer({
              minimum: 1,
              maximum: 9007199254740991,
              example: null,
              description:
                'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      id: 'cust-123',
      name: 'ABC Widgets, Inc.',
      notes: 'Free plan user, signed up on 2013-01-01 12:00:00',
      custom_quota: null,
    },
    description: 'Request payload for creating a new subaccount',
  },
)

export const SubaccountsSubaccountSchema = t.Object(
  {
    id: t.String({
      maxLength: 255,
      example: '4532345',
      description: 'Unique identifier for the subaccount',
    }),
    name: t.Optional(
      t.String({
        maxLength: 255,
        example: 'My Subaccount',
        description: 'Optional display name for the subaccount',
      }),
    ),
    created_at: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      example: '2025-08-29 18:48:02.82578',
      description: 'Date and time the subaccount was created in UTC YYYY-MM-DD HH:MM:SS format',
    }),
    first_sent_at: t.Optional(
      t.Union([
        t.String({
          pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
          example: null,
          description:
            'Date and time that the subaccount first sent as a UTC string in YYYY-MM-DD HH:MM:SS format',
        }),
        t.Null(),
      ]),
    ),
    status: t.UnionEnum(['active', 'paused'], {
      example: 'active',
      description: 'Current sending status of the subaccount',
      default: undefined,
    }),
    reputation: t.Integer({
      maximum: 100,
      example: 33,
      description: 'Subaccount reputation on a scale from 0 to 100',
    }),
    sent_weekly: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'Number of emails the subaccount has sent so far this week (weeks start on midnight Monday, UTC)',
    }),
    sent_monthly: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'Number of emails the subaccount has sent so far this month (months start on midnight of the 1st, UTC)',
    }),
    sent_total: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Number of emails the subaccount has sent since it was created',
    }),
    custom_quota: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Optional manual hourly quota for the subaccount. Only present when explicitly set during creation/update',
      }),
    ),
  },
  {
    description:
      'Basic subaccount information returned by most operations (add, update, delete, pause, resume, list)',
  },
)

export const SubaccountsAddResponseSchema = SubaccountsSubaccountSchema

export const SubaccountsDeleteRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        id: t.String({
          example: 'cust-123',
          description: 'The unique identifier of the subaccount to delete',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' },
    description: 'Request payload for deleting a subaccount',
  },
)

export const SubaccountsDeleteResponseSchema = SubaccountsSubaccountSchema

export const SubaccountsInfoRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        id: t.String({
          example: 'cust-123',
          description: 'The unique identifier of the subaccount to query',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' },
    description: 'Request payload for subaccount operations requiring only a subaccount ID',
  },
)

export const SubaccountsInfoResponseSchema = t.Intersect(
  [
    SubaccountsSubaccountSchema,
    t.Object({
      sent_hourly: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Number of emails the subaccount has sent in the last hour',
      }),
      hourly_quota: t.Integer({
        maximum: 9007199254740991,
        example: 250,
        description: 'Current hourly quota for the subaccount, either manual or reputation-based',
      }),
      notes: t.String({
        example: '',
        description: 'Optional extra text to associate with the subaccount',
      }),
      last_30_days: StatsWindowSchema,
    }),
  ],
  {
    description:
      'Complete subaccount information including sending statistics and configuration (returned by info endpoint)',
  },
)

export const SubaccountsListRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        q: t.Optional(
          t.String({
            example: 'cust-1',
            description: "An optional prefix to filter the subaccounts' ids and names",
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', q: 'cust-1' },
    description: 'Request payload for listing subaccounts, optionally filtered by a prefix',
  },
)

export const SubaccountsListResponseSchema = t.Array(SubaccountsSubaccountSchema, {
  description: 'List of subaccounts for the account, up to a maximum of 1,000',
})

export const SubaccountsPauseRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        id: t.String({
          example: 'cust-123',
          description: 'The unique identifier of the subaccount to pause',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' },
    description: 'Request payload for pausing a subaccount',
  },
)

export const SubaccountsPauseResponseSchema = SubaccountsSubaccountSchema

export const SubaccountsResumeRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        id: t.String({
          example: 'cust-123',
          description: 'The unique identifier of the subaccount to resume',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', id: 'cust-123' },
    description: 'Request payload for resuming a paused subaccount',
  },
)

export const SubaccountsResumeResponseSchema = SubaccountsSubaccountSchema

export const SubaccountsUpdateRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        id: t.String({
          example: 'cust-123',
          description: 'The unique identifier of the subaccount to update',
        }),
        name: t.Optional(
          t.Union([
            t.String({
              maxLength: 1024,
              example: 'ABC Widgets, Inc.',
              description: 'An optional display name to further identify the subaccount',
            }),
            t.Null(),
          ]),
        ),
        notes: t.Optional(
          t.Union([
            t.String({
              example: 'Free plan user, signed up on 2013-01-01 12:00:00',
              description: 'Optional extra text to associate with the subaccount',
            }),
            t.Null(),
          ]),
        ),
        custom_quota: t.Optional(
          t.Union([
            t.Integer({
              minimum: 1,
              maximum: 9007199254740991,
              example: null,
              description:
                'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      id: 'cust-123',
      name: 'ABC Widgets, Inc.',
      notes: 'Free plan user, signed up on 2013-01-01 12:00:00',
      custom_quota: null,
    },
    description: 'Request payload for updating an existing subaccount',
  },
)

export const SubaccountsUpdateResponseSchema = SubaccountsSubaccountSchema

export const TagsAllTimeSeriesRequestSchema = ApiKeySchema

export const TagsTagTimeSeriesSchema = t.Object(
  {
    sent: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of emails sent during the hour',
    }),
    hard_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of emails that hard bounced during the hour',
    }),
    soft_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of emails that soft bounced during the hour',
    }),
    rejects: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of emails rejected during the hour',
    }),
    complaints: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of spam complaints received during the hour',
    }),
    unsubs: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of unsubscribe requests received during the hour',
    }),
    opens: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of emails opened during the hour',
    }),
    unique_opens: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of unique opens generated by messages sent during the hour',
    }),
    clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of tracked URLs clicked during the hour',
    }),
    unique_clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of unique clicks generated by messages sent during the hour',
    }),
    time: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
      example: '2025-08-29 15:00:00',
      description: 'The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
    }),
  },
  {
    additionalProperties: false,
    description: 'Hourly statistics for a tag in a specific time period',
  },
)

export const TagsTimeSeriesWithTagSchema = t.Intersect(
  [
    TagsTagTimeSeriesSchema,
    t.Object({}),
    t.Object({
      tag: t.Optional(
        t.String({ example: 'test', description: 'Tag name for this time series entry' }),
      ),
    }),
  ],
  { description: 'Hourly statistics for a tag in a specific time period, including the tag name' },
)

export const TagsAllTimeSeriesResponseSchema = t.Array(TagsTimeSeriesWithTagSchema, {
  description: 'Array of hourly stats across all tags for the last 30 days',
})

export const TagsDeleteRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({}, { additionalProperties: false }),
    t.Object({
      tag: t.Optional(t.String({ example: 'example-tag', description: 'An existing tag name' })),
    }),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' },
    description: 'Request payload for deleting a tag',
  },
)

export const TagsDeleteResponseSchema = t.Object(
  {
    tag: t.String({ example: 'example-tag', description: 'The name of the tag that was deleted' }),
    sent: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of emails sent with this tag before deletion',
    }),
    hard_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of hard bounces for emails with this tag before deletion',
    }),
    soft_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of soft bounces for emails with this tag before deletion',
    }),
    rejects: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of rejected emails with this tag before deletion',
    }),
    complaints: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of spam complaints for emails with this tag before deletion',
    }),
    unsubs: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of unsubscribe requests for emails with this tag before deletion',
    }),
    opens: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of times emails with this tag were opened before deletion',
    }),
    clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of tracked URLs clicked in emails with this tag before deletion',
    }),
    unique_opens: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of unique opens for emails with this tag before deletion',
    }),
    unique_clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of unique clicks for emails with this tag before deletion',
    }),
    reputation: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Final reputation score of the tag before deletion',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Response containing information about a deleted tag including its final statistics',
  },
)

export const TagsInfoRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({}, { additionalProperties: false }),
    t.Object({
      tag: t.Optional(t.String({ example: 'example-tag', description: 'An existing tag name' })),
    }),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' },
    description: 'Request payload for getting tag info',
  },
)

export const TagsInfoResponseSchema = t.Object(
  {
    tag: t.String({ example: 'test', description: 'Tag name' }),
    sent: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of emails sent with this tag',
    }),
    hard_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of hard bounces for emails with this tag',
    }),
    soft_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of soft bounces for emails with this tag',
    }),
    rejects: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of rejected emails with this tag',
    }),
    complaints: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of spam complaints for emails with this tag',
    }),
    unsubs: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of unsubscribe requests for emails with this tag',
    }),
    opens: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of times emails with this tag have been opened',
    }),
    clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of tracked URLs clicked in emails with this tag',
    }),
    unique_opens: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of unique opens for emails with this tag',
    }),
    unique_clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of unique clicks for emails with this tag',
    }),
    reputation: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Tag reputation score on scale 0-100',
    }),
    stats: t.Object(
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
    additionalProperties: false,
    description:
      'Detailed tag information including aggregate statistics across different time windows',
  },
)

export const TagsListRequestSchema = ApiKeySchema

export const TagsTagSchema = t.Object(
  {
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'User ID associated with this tag',
    }),
    tag: t.String({ example: 'test', description: 'Tag name' }),
    sent: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of emails sent with this tag',
    }),
    hard_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of hard bounces for emails with this tag',
    }),
    soft_bounces: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of soft bounces for emails with this tag',
    }),
    rejects: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of rejected emails with this tag',
    }),
    complaints: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of spam complaints for emails with this tag',
    }),
    unsubs: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of unsubscribe requests for emails with this tag',
    }),
    opens: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of times emails with this tag have been opened',
    }),
    clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of tracked URLs clicked in emails with this tag',
    }),
    content_reviews: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of content reviews for this tag',
    }),
    content_rejections: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of content rejections for this tag',
    }),
    reject_resets: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of reject resets for this tag',
    }),
    unique_opens: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of unique opens for emails with this tag',
    }),
    unique_clicks: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of unique clicks for emails with this tag',
    }),
    reputation: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Tag reputation score on scale 0-100',
    }),
    confidence: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Confidence score for this tag',
    }),
  },
  {
    additionalProperties: false,
    description: 'Tag information including sending statistics and reputation metrics',
  },
)

export const TagsListResponseSchema = t.Array(TagsTagSchema, {
  description: 'Array of tags used in the account',
})

export const TagsTimeSeriesRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({}, { additionalProperties: false }),
    t.Object({
      tag: t.Optional(t.String({ example: 'example-tag', description: 'An existing tag name' })),
    }),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', tag: 'example-tag' },
    description: 'Request payload for getting tag time series data',
  },
)

export const TagsTimeSeriesResponseSchema = t.Array(TagsTagTimeSeriesSchema, {
  description: 'Array of hourly stats for the last 30 days for a tag',
})

export const TemplatesAddRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        name: t.String({
          example: 'Example Template',
          description: 'Name for the new template - must be unique',
        }),
        from_email: t.Optional(
          t.Union([
            t.String({
              format: 'email',
              example: 'sender@example.com',
              description: 'Default sending address for emails sent using this template',
            }),
            t.Null(),
          ]),
        ),
        from_name: t.Optional(
          t.Union([
            t.String({ example: 'Example Name', description: 'Default from name to be used' }),
            t.Null(),
          ]),
        ),
        subject: t.Optional(
          t.Union([
            t.String({
              example: 'Welcome to our service',
              description: 'Default subject line to be used',
            }),
            t.Null(),
          ]),
        ),
        code: t.Optional(
          t.Union([
            t.String({
              example: '<div>example code</div>',
              description:
                'HTML code for the template with mc:edit attributes for editable elements',
            }),
            t.Null(),
          ]),
        ),
        text: t.Optional(
          t.Union([
            t.String({
              example: 'Example text content',
              description: 'Default text part to be used when sending with this template',
            }),
            t.Null(),
          ]),
        ),
        publish: t.Optional(
          t.Boolean({
            example: false,
            description: 'Set to false to add a draft template without publishing',
            default: true,
          }),
        ),
        labels: t.Optional(
          t.Array(t.String({ maxLength: 100 }), {
            maxItems: 10,
            example: ['example-label'],
            description: 'Optional array of up to 10 labels to use for filtering templates',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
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
    description: 'Request payload for adding a new template',
  },
)

export const TemplatesTemplateSchema = t.Object(
  {
    slug: t.String({
      example: 'test-template',
      description: 'Immutable unique identifier for the template',
    }),
    name: t.String({
      example: 'test-template',
      description: 'Human-readable name of the template',
    }),
    labels: t.Array(t.String({ maxLength: 100 }), {
      maxItems: 10,
      example: [],
      description: 'Array of labels for filtering templates',
    }),
    code: t.Union([
      t.String({
        example: '<p>test</p>',
        description: 'Draft HTML code for the template with mc:edit attributes',
      }),
      t.Null(),
    ]),
    subject: t.Union([
      t.String({ example: 'test', description: 'Draft default subject line' }),
      t.Null(),
    ]),
    from_email: t.Union([
      t.String({
        format: 'email',
        example: 'test@mailchimp.com',
        description: 'Draft default sending address',
      }),
      t.Null(),
    ]),
    from_name: t.Union([
      t.String({ example: 'Freddie', description: 'Draft default from name' }),
      t.Null(),
    ]),
    text: t.Union([
      t.String({ example: 'test', description: 'Draft default text part' }),
      t.Null(),
    ]),
    publish_name: t.String({
      example: 'test-template',
      description: 'Published name of the template',
    }),
    publish_code: t.Union([
      t.String({ example: '<p>test</p>', description: 'Published HTML code for the template' }),
      t.Null(),
    ]),
    publish_subject: t.Union([
      t.String({ example: 'test', description: 'Published default subject line' }),
      t.Null(),
    ]),
    publish_from_email: t.Union([
      t.String({
        format: 'email',
        example: 'test@mailchimp.com',
        description: 'Published default sending address',
      }),
      t.Null(),
    ]),
    publish_from_name: t.Union([
      t.String({ example: 'Freddie', description: 'Published default from name' }),
      t.Null(),
    ]),
    publish_text: t.Union([
      t.String({ example: 'test', description: 'Published default text part' }),
      t.Null(),
    ]),
    published_at: t.Union([
      t.Date({
        example: '2025-08-29 18:47:40',
        description:
          'Date and time when template was last published in UTC YYYY-MM-DD HH:MM:SS format',
      }),
      t.Null(),
    ]),
    created_at: t.Date({
      example: '2025-08-29 18:47:40.26276',
      description: 'Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format',
    }),
    updated_at: t.Date({
      example: '2025-08-29 18:47:40.26277',
      description: 'Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format',
    }),
    draft_updated_at: t.Date({
      example: '2025-08-29 18:47:40',
      description:
        'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
    }),
    is_broken_template: t.Boolean({
      example: false,
      description: 'Whether the template has broken syntax or references',
    }),
  },
  { description: 'Template information including content, metadata, and settings' },
)

export const TemplatesAddResponseSchema = TemplatesTemplateSchema

export const TemplatesDeleteRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        name: t.String({
          example: 'example-template',
          description: 'Immutable slug of an existing template',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'example-template' },
    description: 'Request payload for deleting a template',
  },
)

export const TemplatesDeleteResponseSchema = TemplatesTemplateSchema

export const TemplatesInfoRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        name: t.String({
          example: 'Example Template',
          description: 'Immutable name of an existing template',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' },
    description: 'Request payload for getting template information',
  },
)

export const TemplatesInfoResponseSchema = TemplatesTemplateSchema

export const TemplatesListRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        label: t.Optional(
          t.Union([
            t.String({
              example: 'example-label',
              description: 'Optional label to filter the templates',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', label: 'example-label' },
    description: 'Request payload for listing templates',
  },
)

export const TemplatesListResponseSchema = t.Array(TemplatesTemplateSchema, {
  description: 'Array of templates available to the account',
})

export const TemplatesPublishRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        name: t.String({
          example: 'Example Template',
          description: 'Immutable name of an existing template',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' },
    description: 'Request payload for publishing a template',
  },
)

export const TemplatesPublishResponseSchema = TemplatesTemplateSchema

export const TemplateContentSchema = t.Object(
  {
    name: t.Optional(
      t.Union([
        t.String({
          example: 'editable',
          description: 'Name of the mc:edit editable region to inject into',
        }),
        t.Null(),
      ]),
    ),
    content: t.Optional(
      t.Union([
        t.String({ example: 'content', description: 'Content to inject into the editable region' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Content injection for template editable regions. Fields are optional to allow empty objects.',
  },
)

export const TemplatesRenderRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        template_name: t.String({
          example: 'example-template',
          description: "Immutable name or slug of a template that exists in the user's account",
        }),
        template_content: t.Array(TemplateContentSchema, {
          description: 'Array of template content to render',
        }),
        merge_vars: t.Optional(
          t.Union([
            t.Array(MergeVarSchema, {
              description: 'Optional merge variables to use for injecting merge field content',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
      key: 'ONzNrsmbtNXoIKyfPmjnig',
      template_name: 'example-template',
      template_content: [{ name: 'editable', content: 'content' }],
      merge_vars: [{ name: 'merge1', content: 'merge1 content' }],
    },
    description: 'Request payload for rendering a template with content and merge variables',
  },
)

export const TemplatesRenderResponseSchema = t.Object(
  {
    html: t.String({
      example: '<div>Rendered template content with merge variables</div>',
      description: 'Rendered HTML as a string with content and merge variables injected',
    }),
  },
  { description: 'Result of rendering a template with content and merge variables' },
)

export const TemplatesTemplateHistorySchema = t.Object(
  {
    time: t.Date({
      example: '2013-01-01 15:00:00',
      description: 'Hour as a UTC date string in YYYY-MM-DD HH:MM:SS format',
    }),
    sent: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 42,
      description: 'Number of emails sent during the hour',
    }),
    hard_bounces: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 1,
      description: 'Number of emails that hard bounced during the hour',
    }),
    soft_bounces: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 2,
      description: 'Number of emails that soft bounced during the hour',
    }),
    rejects: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 0,
      description: 'Number of emails that were rejected during the hour',
    }),
    complaints: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 0,
      description: 'Number of spam complaints received during the hour',
    }),
    opens: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 15,
      description: 'Number of emails opened during the hour',
    }),
    unique_opens: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 12,
      description: 'Number of unique opens generated by messages sent during the hour',
    }),
    clicks: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 8,
      description: 'Number of tracked URLs clicked during the hour',
    }),
    unique_clicks: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 5,
      description: 'Number of unique clicks generated by messages sent during the hour',
    }),
  },
  { description: 'Hourly statistics for template usage' },
)

export const TemplatesTimeSeriesRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        name: t.String({
          example: 'Example Template',
          description: 'Name of an existing template',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', name: 'Example Template' },
    description: 'Request payload for getting template time series data',
  },
)

export const TemplatesTimeSeriesResponseSchema = t.Array(TemplatesTemplateHistorySchema, {
  description: 'Array of hourly stats for the last 30 days for a template',
})

export const TemplatesUpdateRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        name: t.String({
          example: 'Example Template',
          description: 'Immutable name of an existing template',
        }),
        from_email: t.Optional(
          t.Union([
            t.String({
              format: 'email',
              example: 'sender@example.com',
              description: 'New default sending address',
            }),
            t.Null(),
          ]),
        ),
        from_name: t.Optional(
          t.Union([
            t.String({ example: 'Example Name', description: 'New default from name' }),
            t.Null(),
          ]),
        ),
        subject: t.Optional(
          t.Union([
            t.String({
              example: 'Welcome to our service',
              description: 'New default subject line',
            }),
            t.Null(),
          ]),
        ),
        code: t.Optional(
          t.Union([
            t.String({
              example: '<div>new example code</div>',
              description: 'New code for the template',
            }),
            t.Null(),
          ]),
        ),
        text: t.Optional(
          t.Union([
            t.String({
              example: 'Example text content',
              description: 'New default text part to be used',
            }),
            t.Null(),
          ]),
        ),
        publish: t.Optional(
          t.Boolean({
            example: false,
            description: 'Set to false to update the draft version without publishing',
            default: true,
          }),
        ),
        labels: t.Optional(
          t.Union([
            t.Array(t.String({ maxLength: 100 }), {
              maxItems: 10,
              example: ['example-label'],
              description: 'Optional array of up to 10 labels to use for filtering templates',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: {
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
    description: 'Request payload for updating an existing template',
  },
)

export const TemplatesUpdateResponseSchema = TemplatesTemplateSchema

export const UrlsAddTrackingDomainRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        domain: t.String({
          format: 'hostname',
          example: 'track.example.com',
          description: 'A domain name to add for tracking',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' },
    description: 'Request payload for adding a tracking domain to your account',
  },
)

export const TrackingDomainSchema = t.Object(
  {
    domain: t.String({
      format: 'hostname',
      example: 'track.example.com',
      description: 'The tracking domain name',
    }),
    created_at: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d+$',
      example: '2025-08-15 17:01:12.34214',
      description: 'When the domain was added to the account',
    }),
    last_tested_at: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d+$',
      example: '2025-08-15 17:01:12.39638',
      description: 'When the domain was last tested for CNAME configuration',
    }),
    cname: t.Object(
      {
        valid: t.Boolean({
          example: false,
          description: 'Whether the CNAME record is properly configured',
        }),
        valid_after: t.Union([
          t.String({ example: null, description: 'When the CNAME will be valid (if applicable)' }),
          t.Null(),
        ]),
        error: t.Union([
          t.String({
            description: 'An error describing the CNAME record, or null if the record is correct',
          }),
          t.Null(),
        ]),
      },
      { description: 'CNAME record verification status and details' },
    ),
    valid_tracking: t.Boolean({
      example: false,
      description: 'Whether this domain is ready to be used for tracking',
    }),
  },
  { description: 'Tracking domain configuration and verification status' },
)

export const UrlsAddTrackingDomainResponseSchema = TrackingDomainSchema

export const UrlsCheckTrackingDomainRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        domain: t.String({
          format: 'hostname',
          example: 'track.example.com',
          description: 'An existing tracking domain name',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' },
    description: 'Request payload for checking the CNAME settings for a tracking domain',
  },
)

export const UrlsCheckTrackingDomainResponseSchema = TrackingDomainSchema

export const UrlsDeleteTrackingDomainRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object(
      {
        domain: t.String({
          format: 'hostname',
          example: 'track.example.com',
          description: 'An existing tracking domain name',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', domain: 'track.example.com' },
    description: 'Request payload for deleting a tracking domain from your account',
  },
)

export const UrlsDeleteTrackingDomainResponseSchema = TrackingDomainSchema

export const UrlsTrackingDomainsRequestSchema = ApiKeySchema

export const UrlsTrackingDomainsResponseSchema = t.Array(TrackingDomainSchema, {
  description: 'Array of tracking domains and their status',
})

export const UsersInfoRequestSchema = ApiKeySchema

export const UsersInfoResponseSchema = t.Object(
  {
    username: t.String({ description: 'Username for SMTP authentication' }),
    created_at: t.String({
      example: '2013-01-01 15:30:27',
      description: 'Account creation date in UTC YYYY-MM-DD HH:MM:SS format',
    }),
    public_id: t.String({ description: 'Unique permanent identifier for this user' }),
    reputation: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'User reputation on scale 0-100, 75+ is generally good',
    }),
    hourly_quota: t.Integer({
      maximum: 9007199254740991,
      description:
        'Maximum emails delivered per hour. Any emails beyond that will be accepted and queued for later delivery. Users with higher reputations will have higher hourly quotas',
    }),
    backlog: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of emails queued due to quota limits',
    }),
    stats: t.Object(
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
  { description: 'Authenticated user account information including sending stats' },
)

export const UsersPing2RequestSchema = ApiKeySchema

export const UsersPing2ResponseSchema = t.Object({ PING: t.Literal('PONG!') })

export const UsersPingRequestSchema = ApiKeySchema

export const UsersPingResponseSchema = t.Literal('PONG!', { description: "The string 'PONG!'" })

export const UsersSendersRequestSchema = ApiKeySchema

export const UsersSendersResponseSchema = t.Array(SenderSchema, {
  description: 'Array of sender information for each sending address used by the account',
})

export const WebhooksAddRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({}),
    t.Object({
      url: t.Optional(t.String({ description: 'The URL to POST batches of events' })),
      description: t.Optional(
        t.Union([t.String({ description: 'An optional description of the webhook' }), t.Null()]),
      ),
      events: t.Optional(
        t.Array(t.String(), {
          example: [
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
          description: 'Optional list of event types that will trigger the webhook',
        }),
      ),
    }),
  ],
  {
    example: {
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
    description: 'Request payload for creating a new webhook.',
  },
)

export const WebhookSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, description: 'Unique identifier for the webhook' }),
    url: t.String({ format: 'uri', description: 'The URL where webhook events will be posted' }),
    auth_key: t.Optional(
      t.Union([
        t.String({
          example: 'gplJ8yWptFTqCoq5S1SHPA',
          description: 'The key used for webhook authentication',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Optional description of the webhook' }), t.Null()]),
    ),
    events: t.Array(t.String(), {
      example: [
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
      description: 'Array of event types that will trigger the webhook',
    }),
    created_at: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d+$',
      description: 'When the webhook was created (UTC YYYY-MM-DD HH:MM:SS.microseconds)',
    }),
    last_sent_at: t.Optional(
      t.Union([
        t.String({
          pattern: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
          description: 'When the last event was sent to this webhook (UTC YYYY-MM-DD HH:MM:SS)',
        }),
        t.Null(),
      ]),
    ),
    batches_sent: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of batches sent to this webhook',
    }),
    events_sent: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of events sent to this webhook',
    }),
    last_error: t.Optional(
      t.Union([
        t.String({
          description: 'Last error message received when attempting to call the webhook',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'Webhook configuration for receiving event notifications.',
  },
)

export const WebhooksAddResponseSchema = WebhookSchema

export const WebhooksDeleteRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({}),
    t.Object({
      id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The unique identifier of a webhook belonging to this account',
        }),
      ),
    }),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', id: 12345 },
    description: 'Request payload for deleting a webhook.',
  },
)

export const WebhooksDeleteResponseSchema = WebhookSchema

export const WebhooksInfoRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({}),
    t.Object({
      id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The unique identifier of a webhook belonging to this account',
        }),
      ),
    }),
  ],
  {
    example: { key: 'ONzNrsmbtNXoIKyfPmjnig', id: 12345 },
    description: 'Request payload for getting webhook info.',
  },
)

export const WebhooksInfoResponseSchema = WebhookSchema

export const WebhooksListRequestSchema = ApiKeySchema

export const WebhooksListResponseSchema = t.Array(WebhookSchema, {
  description: 'Array of webhooks configured for the account',
})

export const WebhooksUpdateRequestSchema = t.Intersect(
  [
    ApiKeySchema,
    t.Object({}),
    t.Object({
      id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The unique identifier of a webhook belonging to this account',
        }),
      ),
      url: t.Optional(t.String({ description: 'The URL to POST batches of events' })),
      description: t.Optional(
        t.Union([t.String({ description: 'An optional description of the webhook' }), t.Null()]),
      ),
      events: t.Optional(
        t.Array(t.String(), {
          example: [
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
          description: 'Optional list of event types that will trigger the webhook',
        }),
      ),
    }),
  ],
  {
    example: {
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
    description: 'Request payload for updating an existing webhook.',
  },
)

export const WebhooksUpdateResponseSchema = WebhookSchema
