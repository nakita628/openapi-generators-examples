import { t } from 'elysia'

export const EmailTemplateInputSchema = t.Object({
  id: t.String({ description: 'The id of the published email template.' }),
  variables: t.Optional(
    t.Record(t.String(), t.Union([t.String(), t.Number()]), {
      example: { variableName: 'Sign up now', variableName2: 123 },
      description: 'Template variables object with key/value pairs.',
    }),
  ),
})

export const AttachmentSchema = t.Object({
  content: t.Optional(t.File({ description: 'Content of an attached file.' })),
  filename: t.Optional(t.String({ description: 'Name of attached file.' })),
  path: t.Optional(t.String({ description: 'Path where the attachment file is hosted' })),
  content_type: t.Optional(
    t.String({
      description:
        'Optional content type for the attachment, if not set it will be derived from the filename property',
    }),
  ),
  content_id: t.Optional(
    t.String({
      description:
        'Content ID for embedding inline images using cid references (e.g., cid:image001).',
    }),
  ),
})

export const TagSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'The name of the email tag. It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
    }),
  ),
  value: t.Optional(
    t.String({
      description:
        'The value of the email tag.It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
    }),
  ),
})

export const SendEmailRequestSchema = t.Object({
  from: t.String({
    description:
      'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
  }),
  to: t.Union([t.String(), t.Array(t.String(), { minItems: 1, maxItems: 50 })], {
    description:
      'Recipient email address. For multiple addresses, send as an array of strings. Max 50.',
  }),
  subject: t.String({ description: 'Email subject.' }),
  bcc: t.Optional(
    t.Union([t.String(), t.Array(t.String())], {
      description:
        'Bcc recipient email address. For multiple addresses, send as an array of strings.',
    }),
  ),
  cc: t.Optional(
    t.Union([t.String(), t.Array(t.String())], {
      description:
        'Cc recipient email address. For multiple addresses, send as an array of strings.',
    }),
  ),
  reply_to: t.Optional(
    t.Union([t.String(), t.Array(t.String())], {
      description: 'Reply-to email address. For multiple addresses, send as an array of strings.',
    }),
  ),
  html: t.Optional(t.String({ description: 'The HTML version of the message.' })),
  text: t.Optional(t.String({ description: 'The plain text version of the message.' })),
  template: t.Optional(t.Intersect([EmailTemplateInputSchema, t.Unknown()])),
  headers: t.Optional(t.Object({}, { description: 'Custom headers to add to the email.' })),
  scheduled_at: t.Optional(
    t.String({
      description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
    }),
  ),
  attachments: t.Optional(t.Array(AttachmentSchema)),
  tags: t.Optional(t.Array(TagSchema)),
  topic_id: t.Optional(
    t.String({
      description:
        "The topic ID to scope the email to. If the recipient is a contact and opted-in to the topic, the email is sent. If opted-out, the email is not sent. If the recipient is not a contact, the email is sent if the topic's default subscription is opt_in.",
    }),
  ),
})

export const SendEmailResponseSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the sent email.' })),
})

export const UpdateEmailOptionsSchema = t.Object({
  scheduled_at: t.Optional(
    t.String({
      description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
    }),
  ),
})

export const ShareEmailOptionsSchema = t.Object({
  expires_in: t.Optional(
    t.String({
      description:
        'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
    }),
  ),
})

export const ShareEmailResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'email', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      example: '4ef9a417-02e9-4d39-ad75-9611e0fcc33c',
      description: 'The ID of the email.',
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://resend.com/shared?token=eyJhbGciOiJIUzI1NiJ9...',
      description: 'The shareable link, valid until it expires.',
    }),
  ),
})

export const EmailSchema = t.Object({
  object: t.Optional(t.String({ example: 'email', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      example: '4ef9a417-02e9-4d39-ad75-9611e0fcc33c',
      description: 'The ID of the email.',
    }),
  ),
  message_id: t.Optional(
    t.String({
      example: '<202301010000.4ef9a417@email.example.com>',
      description: 'The Message-ID header value of the email.',
    }),
  ),
  to: t.Optional(
    t.Array(t.String({ description: 'The email addresses of the recipients.' }), {
      example: ['delivered@resend.dev'],
    }),
  ),
  from: t.Optional(
    t.String({
      example: 'Acme <onboarding@resend.dev>',
      description: 'The email address of the sender.',
    }),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-04-03 22:13:42.674981+00',
      description: 'The date and time the email was created.',
    }),
  ),
  subject: t.Optional(
    t.String({ example: 'Hello World', description: 'The subject line of the email.' }),
  ),
  html: t.Optional(
    t.String({
      example: 'Congrats on sending your <strong>first email</strong>!',
      description: 'The HTML body of the email.',
    }),
  ),
  text: t.Optional(t.String({ description: 'The plain text body of the email.' })),
  bcc: t.Optional(
    t.Array(t.String(), {
      description: 'The email addresses of the blind carbon copy recipients.',
    }),
  ),
  cc: t.Optional(
    t.Array(t.String(), { description: 'The email addresses of the carbon copy recipients.' }),
  ),
  reply_to: t.Optional(
    t.Array(t.String(), { description: 'The email addresses to which replies should be sent.' }),
  ),
  last_event: t.Optional(
    t.UnionEnum(
      [
        'bounced',
        'canceled',
        'clicked',
        'complained',
        'delivered',
        'delivery_delayed',
        'failed',
        'opened',
        'queued',
        'scheduled',
        'sent',
        'suppressed',
      ],
      { example: 'delivered', description: 'The status of the email.', default: undefined },
    ),
  ),
})

export const ListEmailsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(t.Array(EmailSchema, { description: 'Array containing email information.' })),
})

export const EmailMetricsDataRowSchema = t.Object(
  {
    period: t.Optional(t.String({ description: 'Present when `period` is in `dimensions`.' })),
    domain_id: t.Optional(
      t.String({ format: 'uuid', description: 'Present when `domain` is in `dimensions`.' }),
    ),
    domain_name: t.Optional(t.String({ description: 'Present when `domain` is in `dimensions`.' })),
    email_id: t.Optional(
      t.String({ format: 'uuid', description: 'Present when `email` is in `dimensions`.' }),
    ),
    broadcast_id: t.Optional(
      t.String({ format: 'uuid', description: 'Present when `broadcast` is in `dimensions`.' }),
    ),
    broadcast_name: t.Optional(
      t.String({ description: 'Present when `broadcast` is in `dimensions`.' }),
    ),
  },
  {
    additionalProperties: t.Number(),
    description:
      'A single breakdown row. Which dimension fields are present depends on the requested `dimensions`; which metric fields are present depends on the requested `metrics`.',
  },
)

export const GetEmailsMetricsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'metrics', description: 'Type of the response object.' })),
  start_date: t.Optional(
    t.String({
      example: '2026-07-01T00:00:00.000Z',
      description: 'The start of the requested date range, as an ISO 8601 datetime.',
    }),
  ),
  end_date: t.Optional(
    t.String({
      example: '2026-07-08T00:00:00.000Z',
      description: 'The end of the requested date range, as an ISO 8601 datetime.',
    }),
  ),
  metrics: t.Optional(
    t.Array(t.String(), { description: 'The metrics included in the response.' }),
  ),
  dimensions: t.Optional(
    t.Array(t.UnionEnum(['period', 'domain', 'email', 'broadcast'], { default: undefined }), {
      description: 'The dimensions the response is broken down by.',
    }),
  ),
  granularity: t.Optional(
    t.UnionEnum(['hourly', 'daily', 'weekly', 'monthly'], {
      description: 'The bucket size used when `period` is in `dimensions`.',
      default: undefined,
    }),
  ),
  totals: t.Optional(
    t.Record(t.String(), t.Number(), {
      description: 'The requested metrics, totaled over the whole date range.',
    }),
  ),
  data: t.Optional(
    t.Array(EmailMetricsDataRowSchema, {
      description:
        'One row per unique combination of the requested `dimensions`. Omitted when `dimensions` is empty.',
    }),
  ),
})

export const GetUsageResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'usage', description: 'The type of object.' })),
  emails: t.Optional(
    t.Object({
      daily: t.Optional(
        t.Object({
          used: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Emails sent and received in the current day.',
            }),
          ),
          limit: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The daily plan limit, or `null` when the account has a monthly sending subscription.',
              }),
              t.Null(),
            ]),
          ),
          sent: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Emails sent today.' }),
          ),
          received: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Emails received today.' }),
          ),
          resets_at: t.Optional(
            t.String({ description: 'When the daily counter resets, as an ISO 8601 datetime.' }),
          ),
        }),
      ),
      monthly: t.Optional(
        t.Object({
          used: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Emails sent and received in the current billing period.',
            }),
          ),
          limit: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The monthly plan limit.' }),
          ),
          sent: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Emails sent this billing period.',
            }),
          ),
          received: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Emails received this billing period.',
            }),
          ),
          resets_at: t.Optional(
            t.String({ description: 'When the monthly counter resets, as an ISO 8601 datetime.' }),
          ),
        }),
      ),
    }),
  ),
  contacts: t.Optional(
    t.Object({
      used: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Contacts currently stored.' }),
      ),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The plan limit.' })),
    }),
  ),
  segments: t.Optional(
    t.Object({
      used: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Segments currently created.' }),
      ),
      limit: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The plan limit, or `null` when the account has a contacts subscription.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
  broadcasts: t.Optional(
    t.Object({
      used: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Broadcasts sent.' })),
      limit: t.Optional(t.Null()),
    }),
  ),
  ai_credits: t.Optional(
    t.Object({
      used: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'AI credits consumed in the current period.',
        }),
      ),
      limit: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The plan limit, or `null` when unlimited.',
          }),
          t.Null(),
        ]),
      ),
      next_increase_at: t.Optional(
        t.Union([
          t.String({
            description:
              'When the AI credit balance next increases, as an ISO 8601 datetime, or `null` when unknown.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
  automation_runs: t.Optional(
    t.Object({
      used: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Automation runs in the current billing period.',
        }),
      ),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The plan limit.' })),
      resets_at: t.Optional(
        t.String({ description: 'When the counter resets, as an ISO 8601 datetime.' }),
      ),
    }),
  ),
  domains: t.Optional(
    t.Object({
      used: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Domains currently added.' }),
      ),
      limit: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The plan limit, or `null` when unlimited.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
  rate_limit: t.Optional(
    t.Object({
      limit: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of requests allowed per `duration`.',
        }),
      ),
      duration: t.Optional(t.String({ description: "The rate-limit window, e.g. `'1000ms'`." })),
    }),
  ),
})

export const CreateBatchEmailsResponseSchema = t.Object({
  data: t.Optional(
    t.Array(t.Object({ id: t.Optional(t.String({ description: 'The ID of the sent email.' })) })),
  ),
})

export const DomainCapabilitiesSchema = t.Object(
  {
    sending: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description: 'Enable or disable sending emails from this domain.',
        default: undefined,
      }),
    ),
    receiving: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description: 'Enable or disable receiving emails to this domain.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Configure the domain capabilities for sending and receiving emails. At least one capability must be enabled.',
  },
)

export const CreateDomainRequestSchema = t.Object({
  name: t.String({ description: 'The name of the domain you want to create.' }),
  region: t.Optional(
    t.UnionEnum(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1'], {
      description:
        'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
      default: 'us-east-1',
    }),
  ),
  custom_return_path: t.Optional(
    t.String({
      description:
        "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
    }),
  ),
  open_tracking: t.Optional(t.Boolean({ description: 'Track the open rate of each email.' })),
  click_tracking: t.Optional(
    t.Boolean({ description: 'Track clicks within the body of each HTML email.' }),
  ),
  tls: t.Optional(
    t.UnionEnum(['opportunistic', 'enforced'], {
      description:
        "TLS mode. Opportunistic attempts secure connection but falls back to unencrypted. Enforced requires TLS or email won't be sent.",
      default: 'opportunistic',
    }),
  ),
  capabilities: t.Optional(DomainCapabilitiesSchema),
  tracking_subdomain: t.Optional(
    t.String({ description: 'The subdomain to use for click and open tracking.' }),
  ),
})

export const DomainRecordSchema = t.Object({
  record: t.Optional(
    t.UnionEnum(['SPF', 'DKIM', 'Receiving', 'Tracking', 'TrackingCAA'], {
      description:
        'The type of record (SPF for sending, DKIM for sending, Receiving for inbound emails, Tracking & TrackingCAA for click and open tracking).',
      default: undefined,
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the DNS record.' })),
  type: t.Optional(
    t.UnionEnum(['MX', 'TXT', 'CNAME', 'CAA'], {
      description: 'The DNS record type.',
      default: undefined,
    }),
  ),
  ttl: t.Optional(t.String({ description: 'The time to live for the record.' })),
  status: t.Optional(
    t.UnionEnum(['pending', 'verified', 'failed', 'temporary_failure', 'not_started'], {
      description: 'The status of the record.',
      default: undefined,
    }),
  ),
  value: t.Optional(t.String({ description: 'The value of the record.' })),
  priority: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The priority of the record (only applicable for MX records).',
    }),
  ),
})

export const CreateDomainResponseSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the domain.' })),
  name: t.Optional(t.String({ description: 'The name of the domain.' })),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date and time the domain was created.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(
      ['pending', 'verified', 'failed', 'not_started', 'partially_verified', 'partially_failed'],
      { description: 'The status of the domain.', default: undefined },
    ),
  ),
  capabilities: t.Optional(DomainCapabilitiesSchema),
  records: t.Optional(t.Array(DomainRecordSchema)),
  region: t.Optional(t.String({ description: 'The region where the domain is hosted.' })),
  open_tracking: t.Optional(
    t.Boolean({ description: 'Whether open tracking is enabled for this domain.' }),
  ),
  click_tracking: t.Optional(
    t.Boolean({ description: 'Whether click tracking is enabled for this domain.' }),
  ),
  tracking_subdomain: t.Optional(
    t.String({ description: 'The subdomain used for click and open tracking.' }),
  ),
})

export const UpdateDomainOptionsSchema = t.Object({
  open_tracking: t.Optional(t.Boolean({ description: 'Track the open rate of each email.' })),
  click_tracking: t.Optional(
    t.Boolean({ description: 'Track clicks within the body of each HTML email.' }),
  ),
  tls: t.Optional(
    t.UnionEnum(['opportunistic', 'enforced'], {
      description: 'enforced | opportunistic.',
      default: 'opportunistic',
    }),
  ),
  capabilities: t.Optional(DomainCapabilitiesSchema),
  tracking_subdomain: t.Optional(
    t.String({ description: 'The subdomain to use for click and open tracking.' }),
  ),
})

export const DomainSchema = t.Object({
  object: t.Optional(t.String({ example: 'domain', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      example: 'd91cd9bd-1176-453e-8fc1-35364d380206',
      description: 'The ID of the domain.',
    }),
  ),
  name: t.Optional(t.String({ example: 'example.com', description: 'The name of the domain.' })),
  status: t.Optional(
    t.UnionEnum(
      ['pending', 'verified', 'failed', 'not_started', 'partially_verified', 'partially_failed'],
      { example: 'not_started', description: 'The status of the domain.', default: undefined },
    ),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-04-26 20:21:26.347412+00',
      description: 'The date and time the domain was created.',
    }),
  ),
  region: t.Optional(
    t.String({ example: 'us-east-1', description: 'The region where the domain is hosted.' }),
  ),
  open_tracking: t.Optional(
    t.Boolean({ description: 'Whether open tracking is enabled for this domain.' }),
  ),
  click_tracking: t.Optional(
    t.Boolean({ description: 'Whether click tracking is enabled for this domain.' }),
  ),
  tracking_subdomain: t.Optional(
    t.String({ description: 'The subdomain used for click and open tracking.' }),
  ),
  capabilities: t.Optional(DomainCapabilitiesSchema),
  records: t.Optional(t.Array(DomainRecordSchema)),
})

export const EnableForgeRequestSchema = t.Object({
  custom_return_path: t.Optional(
    t.String({
      pattern: '^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$',
      minLength: 2,
      maxLength: 63,
      description:
        "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
    }),
  ),
})

export const VerifyDomainOptionsSchema = t.Object({
  scope: t.Optional(
    t.Array(t.Literal('forge'), {
      description:
        'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
    }),
  ),
})

export const CreateDomainClaimRequestSchema = t.Object({
  name: t.String({ description: 'The name of the domain you want to claim.' }),
  region: t.Optional(
    t.UnionEnum(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1'], {
      description:
        'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
      default: 'us-east-1',
    }),
  ),
  custom_return_path: t.Optional(
    t.String({
      description:
        "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
      default: 'send',
    }),
  ),
  open_tracking: t.Optional(t.Boolean({ description: 'Track the open rate of each email.' })),
  click_tracking: t.Optional(
    t.Boolean({ description: 'Track clicks within the body of each HTML email.' }),
  ),
  tracking_subdomain: t.Optional(
    t.String({ description: 'The subdomain to use for click and open tracking.' }),
  ),
})

export const DomainClaimRecordSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('TXT', {
        example: 'TXT',
        description: 'The DNS record type. Always TXT for domain claims.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'example.com',
        description: 'The name of the DNS record (the domain being claimed).',
      }),
    ),
    value: t.Optional(
      t.String({
        example: 'resend-domain-verification=abc123',
        description: 'The value of the TXT record.',
      }),
    ),
    ttl: t.Optional(t.String({ example: 'Auto', description: 'The time to live for the record.' })),
  },
  { description: 'The TXT record to add to your DNS to prove ownership of the claimed domain.' },
)

export const DomainClaimSchema = t.Object({
  object: t.Optional(t.String({ example: 'domain_claim', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      example: 'd91cd9bd-1176-453e-8fc1-35364d380206',
      description: 'The ID of the claim.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'example.com', description: 'The name of the domain being claimed.' }),
  ),
  status: t.Optional(
    t.UnionEnum(
      [
        'pending',
        'verified',
        'completed',
        'blocked',
        'expired',
        'superseded',
        'canceled',
        'failed',
      ],
      { example: 'pending', description: 'The status of the claim.', default: undefined },
    ),
  ),
  domain_id: t.Optional(
    t.Union([
      t.String({
        example: 'a1b2c3d4-1176-453e-8fc1-35364d380206',
        description: 'The ID of the placeholder domain created for the claim.',
      }),
      t.Null(),
    ]),
  ),
  region: t.Optional(
    t.Union([
      t.Union(
        [
          t.Literal('us-east-1'),
          t.Literal('eu-west-1'),
          t.Literal('sa-east-1'),
          t.Literal('ap-northeast-1'),
          t.Null(),
        ],
        {
          example: 'us-east-1',
          description: 'The region where the claimed domain will send from.',
        },
      ),
      t.Null(),
    ]),
  ),
  record: t.Optional(DomainClaimRecordSchema),
  blocked_reason: t.Optional(
    t.Union([
      t.Union(
        [
          t.Literal('grace_period'),
          t.Literal('recent_owner_activity'),
          t.Literal('pending_scheduled_emails'),
          t.Null(),
        ],
        { example: null, description: 'Why the claim is currently blocked, if applicable.' },
      ),
      t.Null(),
    ]),
  ),
  failure_reason: t.Optional(
    t.Union([
      t.String({ example: null, description: 'Why the claim failed, if applicable.' }),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-04-26 20:21:26.347412+00',
      description: 'The date and time the claim was created.',
    }),
  ),
  expires_at: t.Optional(
    t.String({
      example: '2023-05-03 20:21:26.347412+00',
      description: 'The date and time the claim expires if not verified.',
    }),
  ),
})

export const VerifyDomainResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'domain', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      example: 'd91cd9bd-1176-453e-8fc1-35364d380206',
      description: 'The ID of the domain.',
    }),
  ),
})

export const ListDomainsItemSchema = t.Object({
  id: t.Optional(
    t.String({
      example: 'd91cd9bd-1176-453e-8fc1-35364d380206',
      description: 'The ID of the domain.',
    }),
  ),
  name: t.Optional(t.String({ example: 'example.com', description: 'The name of the domain.' })),
  status: t.Optional(
    t.UnionEnum(
      ['pending', 'verified', 'failed', 'not_started', 'partially_verified', 'partially_failed'],
      { example: 'not_started', description: 'The status of the domain.', default: undefined },
    ),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-04-26 20:21:26.347412+00',
      description: 'The date and time the domain was created.',
    }),
  ),
  region: t.Optional(
    t.String({ example: 'us-east-1', description: 'The region where the domain is hosted.' }),
  ),
  open_tracking: t.Optional(
    t.Boolean({ description: 'Whether open tracking is enabled for this domain.' }),
  ),
  click_tracking: t.Optional(
    t.Boolean({ description: 'Whether click tracking is enabled for this domain.' }),
  ),
  capabilities: t.Optional(DomainCapabilitiesSchema),
})

export const ListDomainsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(t.Array(ListDomainsItemSchema)),
})

export const UpdateDomainResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: 'd91cd9bd-1176-453e-8fc1-35364d380206',
      description: 'The ID of the updated domain.',
    }),
  ),
  object: t.Optional(
    t.String({
      example: 'domain',
      description: 'The object type representing the updated domain.',
    }),
  ),
})

export const DeleteDomainResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'domain', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      example: 'd91cd9bd-1176-453e-8fc1-35364d380206',
      description: 'The ID of the domain.',
    }),
  ),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the domain was deleted successfully.',
    }),
  ),
})

export const CreateApiKeyRequestSchema = t.Object({
  name: t.String({ description: 'The API key name.' }),
  permission: t.Optional(
    t.UnionEnum(['full_access', 'sending_access'], {
      description:
        'The API key can have full access to Resend’s API or be only restricted to send emails. * full_access - Can create, delete, get, and update any resource. * sending_access - Can only send emails.',
      default: undefined,
    }),
  ),
  domain_id: t.Optional(
    t.String({
      description:
        'Restrict an API key to send emails only from a specific domain. Only used when the permission is sending_access.',
    }),
  ),
})

export const CreateApiKeyResponseSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the API key.' })),
  token: t.Optional(t.String({ description: 'The token of the API key.' })),
})

export const ApiKeySchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the API key.' })),
  name: t.Optional(t.String({ description: 'The name of the API key.' })),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date and time the API key was created.',
    }),
  ),
  last_used_at: t.Optional(
    t.Union([
      t.String({
        example: '2023-10-06 23:47:56.678+00',
        description: 'The date and time the API key was last used.',
      }),
      t.Null(),
    ]),
  ),
})

export const ListApiKeysResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(t.Array(ApiKeySchema)),
})

export const OAuthGrantSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the OAuth grant.' })),
  client_id: t.Optional(
    t.String({ description: 'The ID of the OAuth client the grant was issued to.' }),
  ),
  scopes: t.Optional(
    t.Array(t.String(), { description: 'The scopes granted to the OAuth client.' }),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date and time the OAuth grant was created.',
    }),
  ),
  revoked_at: t.Optional(
    t.Union([
      t.String({
        example: '2023-10-06 23:47:56.678+00',
        description:
          'The date and time the OAuth grant was revoked, or null if it is still active.',
      }),
      t.Null(),
    ]),
  ),
  revoked_reason: t.Optional(
    t.Union([
      t.String({
        description: 'The reason the OAuth grant was revoked, or null if it is still active.',
      }),
      t.Null(),
    ]),
  ),
  client: t.Optional(
    t.Object(
      {
        name: t.Optional(t.String({ description: 'The name of the OAuth client.' })),
        logo_uri: t.Optional(
          t.Union([t.String({ description: "The URL of the OAuth client's logo." }), t.Null()]),
        ),
      },
      { description: 'The OAuth client the grant was issued to.' },
    ),
  ),
})

export const ListOAuthGrantsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(t.Array(OAuthGrantSchema)),
})

export const RevokeOAuthGrantResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'oauth_grant', description: 'The type of object.' })),
  id: t.Optional(t.String({ description: 'The ID of the OAuth grant.' })),
  revoked_at: t.Optional(
    t.Date({
      example: '2023-10-06T23:47:56.678Z',
      description: 'The date and time the OAuth grant was revoked.',
    }),
  ),
  revoked_reason: t.Optional(t.String({ description: 'The reason the OAuth grant was revoked.' })),
})

export const DeleteApiKeyResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'api_key', description: 'The type of object.' })),
  id: t.Optional(t.String({ description: 'The ID of the API key.' })),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the API key was successfully deleted.',
    }),
  ),
})

export const UpdateApiKeyRequestSchema = t.Object({
  name: t.String({ description: 'The API key name.' }),
})

export const UpdateApiKeyResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'api_key', description: 'The type of object.' })),
  id: t.Optional(t.String({ description: 'The ID of the API key.' })),
})

export const CreateAudienceOptionsSchema = t.Object(
  { name: t.String({ description: 'The name of the audience you want to create.' }) },
  { deprecated: true },
)

export const CreateAudienceResponseSuccessSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
        description: 'The ID of the audience.',
      }),
    ),
    object: t.Optional(
      t.String({ example: 'audience', description: 'The object of the audience.' }),
    ),
    name: t.Optional(
      t.String({ example: 'Registered Users', description: 'The name of the audience.' }),
    ),
  },
  { deprecated: true },
)

export const GetAudienceResponseSuccessSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
        description: 'The ID of the audience.',
      }),
    ),
    object: t.Optional(
      t.String({ example: 'audience', description: 'The object of the audience.' }),
    ),
    name: t.Optional(
      t.String({ example: 'Registered Users', description: 'The name of the audience.' }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2023-10-06 22:59:55.977+00',
        description: 'The date that the object was created.',
      }),
    ),
  },
  { deprecated: true },
)

export const RemoveAudienceResponseSuccessSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
        description: 'The ID of the audience.',
      }),
    ),
    object: t.Optional(
      t.String({ example: 'audience', description: 'The object of the audience.' }),
    ),
    deleted: t.Optional(
      t.Boolean({
        example: true,
        description:
          'The deleted attribute indicates that the corresponding audience has been deleted.',
      }),
    ),
  },
  { deprecated: true },
)

export const ListAudiencesResponseSuccessSchema = t.Object(
  {
    object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
    data: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
              description: 'Unique identifier for the audience.',
            }),
          ),
          name: t.Optional(
            t.String({ example: 'Registered Users', description: 'Name of the audience.' }),
          ),
          created_at: t.Optional(
            t.String({
              example: '2023-10-06 22:59:55.977+00',
              description: 'Timestamp indicating when the audience was created.',
            }),
          ),
        }),
        { description: 'Array containing audience information.' },
      ),
    ),
  },
  { deprecated: true },
)

export const CreateContactOptionsSchema = t.Object({
  email: t.String({
    example: 'steve.wozniak@gmail.com',
    description: 'Email address of the contact.',
  }),
  first_name: t.Optional(t.String({ example: 'Steve', description: 'First name of the contact.' })),
  last_name: t.Optional(t.String({ example: 'Wozniak', description: 'Last name of the contact.' })),
  unsubscribed: t.Optional(
    t.Boolean({
      example: false,
      description:
        "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
    }),
  ),
  properties: t.Optional(
    t.Record(t.String(), t.Union([t.Union([t.String(), t.Number()]), t.Null()]), {
      description: 'A map of custom property keys and values to create.',
    }),
  ),
  segments: t.Optional(
    t.Array(t.Object({ id: t.Optional(t.String({ description: 'The segment ID' })) }), {
      description: 'Array of segment IDs to add the contact to.',
    }),
  ),
  topics: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ description: 'The topic ID.' })),
        subscription: t.Optional(
          t.UnionEnum(['opt_in', 'opt_out'], {
            description: 'The subscription status for this topic.',
            default: undefined,
          }),
        ),
      }),
      { description: 'Array of topic subscriptions for the contact.' },
    ),
  ),
  audience_id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'Unique identifier of the audience to which the contact belongs.',
      deprecated: true,
    }),
  ),
})

export const CreateContactResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'contact', description: 'Type of the response object.' })),
  id: t.Optional(
    t.String({
      example: '479e3145-dd38-476b-932c-529ceb705947',
      description: 'Unique identifier for the created contact.',
    }),
  ),
})

export const GetContactResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'contact', description: 'Type of the response object.' })),
  id: t.Optional(
    t.String({
      example: 'e169aa45-1ecf-4183-9955-b1499d5701d3',
      description: 'Unique identifier for the contact.',
    }),
  ),
  email: t.Optional(
    t.String({ example: 'steve.wozniak@gmail.com', description: 'Email address of the contact.' }),
  ),
  first_name: t.Optional(
    t.Union([t.String({ example: 'Steve', description: 'First name of the contact.' }), t.Null()]),
  ),
  last_name: t.Optional(
    t.Union([t.String({ example: 'Wozniak', description: 'Last name of the contact.' }), t.Null()]),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the contact was created.',
    }),
  ),
  unsubscribed: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if the contact is unsubscribed.' }),
  ),
  properties: t.Optional(
    t.Object({}, { description: 'A map of custom property keys and values.' }),
  ),
})

export const UpdateContactOptionsSchema = t.Object({
  email: t.Optional(
    t.String({ example: 'steve.wozniak@gmail.com', description: 'Email address of the contact.' }),
  ),
  first_name: t.Optional(t.String({ example: 'Steve', description: 'First name of the contact.' })),
  last_name: t.Optional(t.String({ example: 'Wozniak', description: 'Last name of the contact.' })),
  unsubscribed: t.Optional(
    t.Boolean({
      example: false,
      description:
        "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
    }),
  ),
  properties: t.Optional(
    t.Record(t.String(), t.Union([t.Union([t.String(), t.Number(), t.Boolean()]), t.Null()]), {
      description: 'A map of custom property keys and values to update.',
    }),
  ),
})

export const UpdateContactResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'contact', description: 'Type of the response object.' })),
  id: t.Optional(
    t.String({
      example: '479e3145-dd38-476b-932c-529ceb705947',
      description: 'Unique identifier for the updated contact.',
    }),
  ),
})

export const RemoveContactResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'contact', description: 'Type of the response object.' })),
  id: t.Optional(
    t.String({
      example: '520784e2-887d-4c25-b53c-4ad46ad38100',
      description: 'Unique identifier for the removed contact.',
    }),
  ),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the contact was successfully deleted.',
    }),
  ),
})

export const ListContactsResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            example: 'e169aa45-1ecf-4183-9955-b1499d5701d3',
            description: 'Unique identifier for the contact.',
          }),
        ),
        email: t.Optional(
          t.String({
            example: 'steve.wozniak@gmail.com',
            description: 'Email address of the contact.',
          }),
        ),
        first_name: t.Optional(
          t.Union([
            t.String({ example: 'Steve', description: 'First name of the contact.' }),
            t.Null(),
          ]),
        ),
        last_name: t.Optional(
          t.Union([
            t.String({ example: 'Wozniak', description: 'Last name of the contact.' }),
            t.Null(),
          ]),
        ),
        created_at: t.Optional(
          t.String({
            example: '2023-10-06 23:47:56.678+00',
            description: 'Timestamp indicating when the contact was created.',
          }),
        ),
        unsubscribed: t.Optional(
          t.Boolean({ example: false, description: 'Indicates if the contact is unsubscribed.' }),
        ),
      }),
      { description: 'Array containing contact information.' },
    ),
  ),
})

export const CreateContactImportOptionsSchema = t.Object({
  file: t.File({ description: 'CSV file to import. Maximum size is 50MB.' }),
  column_map: t.Optional(
    t.String({
      example:
        '{"email":"Email","first_name":"First Name","last_name":"Last Name","unsubscribed":"Unsubscribed","properties":{"plan":{"column":"Plan","type":"string"}}}',
      description:
        'JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`.',
    }),
  ),
  on_conflict: t.Optional(
    t.UnionEnum(['upsert', 'skip'], {
      example: 'skip',
      description: 'Strategy to use when an imported contact already exists.',
      default: 'skip',
    }),
  ),
  segments: t.Optional(
    t.String({
      example: '[{"id":"78261eea-8f8b-4381-83c6-79fa7120f1cf"}]',
      description: 'JSON-encoded array of segments to add imported contacts to.',
    }),
  ),
  topics: t.Optional(
    t.String({
      example: '[{"id":"b6d24b8e-af0b-4c3c-be0c-359bbd97381e","subscription":"opt_in"}]',
      description:
        'JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`.',
    }),
  ),
})

export const CreateContactImportResponseSuccessSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'contact_import', description: 'Type of the response object.' }),
  ),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '479e3145-dd38-476b-932c-529ceb705947',
      description: 'Unique identifier for the created contact import.',
    }),
  ),
})

export const ContactImportCountsSchema = t.Object({
  total: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'Total number of rows processed by the import.',
    }),
  ),
  created: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 80,
      description: 'Number of contacts created by the import.',
    }),
  ),
  updated: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'Number of contacts updated by the import.',
    }),
  ),
  skipped: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'Number of rows skipped by the import.',
    }),
  ),
  failed: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'Number of rows that failed during the import.',
    }),
  ),
})

export const ContactImportSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'contact_import', description: 'Type of the response object.' }),
  ),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '479e3145-dd38-476b-932c-529ceb705947',
      description: 'Unique identifier for the contact import.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['queued', 'in_progress', 'completed', 'failed'], {
      example: 'completed',
      description: 'Current status of the contact import.',
      default: undefined,
    }),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the contact import was created.',
    }),
  ),
  completed_at: t.Optional(
    t.Union([
      t.String({
        example: '2023-10-06 23:50:56.678+00',
        description: 'Timestamp indicating when the contact import completed.',
      }),
      t.Null(),
    ]),
  ),
  counts: t.Optional(ContactImportCountsSchema),
})

export const GetContactImportResponseSuccessSchema = ContactImportSchema

export const ListContactImportsResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(ContactImportSchema, { description: 'Array containing contact imports.' }),
  ),
})

export const CreateBroadcastOptionsSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the broadcast.' })),
  segment_id: t.String({
    description: 'Unique identifier of the segment this broadcast will be sent to.',
  }),
  audience_id: t.Optional(
    t.String({
      description:
        'Use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
      deprecated: true,
    }),
  ),
  from: t.String({ description: 'The email address of the sender.' }),
  subject: t.String({ description: 'The subject line of the email.' }),
  reply_to: t.Optional(
    t.Array(t.String(), { description: 'The email addresses to which replies should be sent.' }),
  ),
  preview_text: t.Optional(
    t.String({
      example: 'Here are our announcements',
      description: 'The preview text of the email.',
    }),
  ),
  html: t.Optional(t.String({ description: 'The HTML version of the message.' })),
  text: t.Optional(t.String({ description: 'The plain text version of the message.' })),
  topic_id: t.Optional(
    t.String({ description: 'The topic ID that the broadcast will be scoped to.' }),
  ),
  send: t.Optional(
    t.Boolean({
      description: 'Whether to send the broadcast immediately or keep it as a draft.\n',
    }),
  ),
  scheduled_at: t.Optional(
    t.String({
      description: 'Schedule time to send the broadcast. Can only be used if `send` is true.\n',
    }),
  ),
})

export const CreateBroadcastResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the broadcast.',
    }),
  ),
  object: t.Optional(
    t.String({ example: 'broadcast', description: 'The object type of the response.' }),
  ),
})

export const ListBroadcastsResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            example: 'e169aa45-1ecf-4183-9955-b1499d5701d3',
            description: 'Unique identifier for the broadcast.',
          }),
        ),
        name: t.Optional(
          t.String({ example: 'November announcements', description: 'Name of the broadcast.' }),
        ),
        audience_id: t.Optional(
          t.String({
            example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
            description: 'Deprecated. Use segment_id instead.',
            deprecated: true,
          }),
        ),
        segment_id: t.Optional(
          t.String({
            example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
            description: 'Unique identifier of the segment this broadcast will be sent to.',
          }),
        ),
        status: t.Optional(
          t.String({ example: 'draft', description: 'The status of the broadcast.' }),
        ),
        created_at: t.Optional(
          t.String({
            example: '2023-10-06 22:59:55.977+00',
            description: 'Timestamp indicating when the broadcast was created.',
          }),
        ),
        scheduled_at: t.Optional(
          t.String({
            example: '2023-10-06 22:59:55.977+00',
            description: 'Timestamp indicating when the broadcast is scheduled to be sent.',
          }),
        ),
        sent_at: t.Optional(
          t.String({
            example: '2023-10-06 22:59:55.977+00',
            description: 'Timestamp indicating when the broadcast was sent.',
          }),
        ),
        topic_id: t.Optional(
          t.String({
            example: 'b6d24b8e-af0b-4c3c-be0c-359bbd97381e',
            description: 'The topic ID that the broadcast is scoped to.',
          }),
        ),
      }),
      { description: 'Array containing broadcast information.' },
    ),
  ),
})

export const GetBroadcastResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: 'e169aa45-1ecf-4183-9955-b1499d5701d3',
      description: 'Unique identifier for the broadcast.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'November announcements', description: 'Name of the broadcast.' }),
  ),
  audience_id: t.Optional(
    t.Union([
      t.String({
        description:
          'Deprecated: use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  segment_id: t.Optional(
    t.Union([
      t.String({ description: 'Unique identifier of the segment this broadcast will be sent to.' }),
      t.Null(),
    ]),
  ),
  from: t.Optional(
    t.String({
      example: 'Acme <onboarding@resend.dev>',
      description: 'The email address of the sender.',
    }),
  ),
  subject: t.Optional(
    t.String({ example: 'Hello World', description: 'The subject line of the email.' }),
  ),
  reply_to: t.Optional(
    t.Array(t.String(), { description: 'The email addresses to which replies should be sent.' }),
  ),
  preview_text: t.Optional(
    t.String({
      example: 'Here are our announcements',
      description: 'The preview text of the email.',
    }),
  ),
  status: t.Optional(t.String({ example: 'draft', description: 'The status of the broadcast.' })),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 22:59:55.977+00',
      description: 'Timestamp indicating when the broadcast was created.',
    }),
  ),
  scheduled_at: t.Optional(
    t.String({
      example: '2023-10-06 22:59:55.977+00',
      description: 'Timestamp indicating when the broadcast is scheduled to be sent.',
    }),
  ),
  sent_at: t.Optional(
    t.String({
      example: '2023-10-06 22:59:55.977+00',
      description: 'Timestamp indicating when the broadcast was sent.',
    }),
  ),
  text: t.Optional(
    t.Union([
      t.String({
        example: 'Hello {{{FIRST_NAME|there}}}!',
        description: 'The plain text version of the broadcast content.',
      }),
      t.Null(),
    ]),
  ),
  html: t.Optional(
    t.Union([
      t.String({
        example: '<p>Hello {{{FIRST_NAME|there}}}!</p>',
        description: 'The HTML version of the broadcast content.',
      }),
      t.Null(),
    ]),
  ),
  topic_id: t.Optional(
    t.Union([
      t.String({
        example: 'b6d24b8e-af0b-4c3c-be0c-359bbd97381e',
        description: 'The topic ID that the broadcast is scoped to.',
      }),
      t.Null(),
    ]),
  ),
})

export const UpdateBroadcastOptionsSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the broadcast.' })),
  audience_id: t.Optional(
    t.String({
      description:
        'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
      deprecated: true,
    }),
  ),
  segment_id: t.Optional(
    t.String({ description: 'Unique identifier of the segment this broadcast will be sent to.' }),
  ),
  from: t.Optional(t.String({ description: 'The email address of the sender.' })),
  subject: t.Optional(t.String({ description: 'The subject line of the email.' })),
  reply_to: t.Optional(
    t.Array(t.String(), { description: 'The email addresses to which replies should be sent.' }),
  ),
  preview_text: t.Optional(t.String({ description: 'The preview text of the email.' })),
  html: t.Optional(t.String({ description: 'The HTML version of the message.' })),
  text: t.Optional(t.String({ description: 'The plain text version of the message.' })),
  topic_id: t.Optional(
    t.String({ description: 'The topic ID that the broadcast will be scoped to.' }),
  ),
})

export const UpdateBroadcastResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the broadcast.',
    }),
  ),
  object: t.Optional(
    t.String({ example: 'broadcast', description: 'The object type of the response.' }),
  ),
})

export const RemoveBroadcastResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the broadcast.',
    }),
  ),
  object: t.Optional(
    t.String({ example: 'broadcast', description: 'Type of the response object.' }),
  ),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description:
        'The deleted attribute indicates that the corresponding broadcast has been deleted.',
    }),
  ),
})

export const SendBroadcastOptionsSchema = t.Object({
  scheduled_at: t.Optional(
    t.String({
      description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
    }),
  ),
})

export const SendBroadcastResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the broadcast.',
    }),
  ),
})

export const CancelBroadcastResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the broadcast.',
    }),
  ),
  object: t.Optional(
    t.String({ example: 'broadcast', description: 'The object type of the response.' }),
  ),
})

export const DuplicateBroadcastResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '1f85ae38-f5b9-4c1f-8766-667a53970fea',
      description: 'The ID of the duplicated broadcast.',
    }),
  ),
  object: t.Optional(
    t.String({ example: 'broadcast', description: 'The object type of the response.' }),
  ),
})

export const ListBroadcastRecipientsResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            example: 'b2Zmc2V0OjA',
            description: 'Opaque cursor identifying this row, used for pagination.',
          }),
        ),
        contact_id: t.Optional(
          t.Union([
            t.String({
              example: 'e169aa45-1ecf-4183-9955-b1499d5701d3',
              description: 'The ID of the contact associated with this recipient, if one exists.',
            }),
            t.Null(),
          ]),
        ),
        email: t.Optional(
          t.String({
            example: 'steve.wozniak@gmail.com',
            description: "The recipient's email address.",
          }),
        ),
        count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description:
              'The number of times this recipient triggered the event. Only present when `type` is `opened` or `clicked`.',
          }),
        ),
        bounce_type: t.Optional(
          t.UnionEnum(['permanent', 'transient', 'undetermined'], {
            description: 'The type of bounce. Only present when `type` is `bounced`.',
            default: undefined,
          }),
        ),
        clicked_links: t.Optional(
          t.Array(
            t.Object({
              url: t.Optional(
                t.String({
                  example: 'https://resend.com/pricing',
                  description: 'The clicked URL.',
                }),
              ),
              clicks: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 2,
                  description: 'The number of times this recipient clicked this URL.',
                }),
              ),
            }),
            {
              description:
                'The links this recipient clicked. Only present when `type` is `clicked`.',
            },
          ),
        ),
      }),
      { description: 'Array containing broadcast recipients.' },
    ),
  ),
})

export const ListBroadcastClickedLinksResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            example: 'b2Zmc2V0OjA',
            description:
              'An opaque cursor for this row, used only for pagination. It does not identify any entity in Resend.',
          }),
        ),
        url: t.Optional(
          t.String({
            example: 'https://resend.com/pricing',
            description: 'The URL that was clicked.',
          }),
        ),
        clicks: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 42,
            description: 'Total number of clicks on this URL.',
          }),
        ),
        unique_clicks: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 30,
            description: 'Number of unique clicks on this URL.',
          }),
        ),
      }),
      { description: "Array containing the broadcast's clicked links." },
    ),
  ),
})

export const RetrievedAttachmentSchema = t.Object({
  object: t.Optional(t.String({ example: 'attachment', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '660e8400-e29b-41d4-a716-446655440000',
      description: 'The ID of the attachment.',
    }),
  ),
  filename: t.Optional(
    t.Union([
      t.String({ example: 'document.pdf', description: 'The filename of the attachment.' }),
      t.Null(),
    ]),
  ),
  content_type: t.Optional(
    t.String({ example: 'application/pdf', description: 'The MIME type of the attachment.' }),
  ),
  content_id: t.Optional(
    t.String({ example: 'img001', description: 'The content ID for inline attachments.' }),
  ),
  content_disposition: t.Optional(
    t.Union([
      t.Union([t.Literal('inline'), t.Literal('attachment'), t.Null()], {
        example: 'attachment',
        description: 'How the attachment should be displayed.',
      }),
      t.Null(),
    ]),
  ),
  download_url: t.Optional(
    t.String({
      example: 'https://cloudfront.example.com/path?Signature=...',
      description: 'Signed URL to download the attachment content.',
    }),
  ),
  expires_at: t.Optional(
    t.Date({
      example: '2024-10-27T18:30:00.000Z',
      description: 'Timestamp when the download URL expires.',
    }),
  ),
  size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2048,
      description: 'Size of the attachment in bytes.',
    }),
  ),
})

export const ListAttachmentsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            format: 'uuid',
            example: '660e8400-e29b-41d4-a716-446655440000',
            description: 'The ID of the attachment.',
          }),
        ),
        filename: t.Optional(
          t.Union([
            t.String({ example: 'document.pdf', description: 'The filename of the attachment.' }),
            t.Null(),
          ]),
        ),
        content_type: t.Optional(
          t.String({ example: 'application/pdf', description: 'The MIME type of the attachment.' }),
        ),
        content_id: t.Optional(
          t.String({ example: 'img001', description: 'The content ID for inline attachments.' }),
        ),
        content_disposition: t.Optional(
          t.Union([
            t.Union([t.Literal('inline'), t.Literal('attachment'), t.Null()], {
              example: 'attachment',
              description: 'How the attachment should be displayed.',
            }),
            t.Null(),
          ]),
        ),
        download_url: t.Optional(
          t.String({
            example: 'https://cloudfront.example.com/path?Signature=...',
            description: 'Signed URL to download the attachment content.',
          }),
        ),
        expires_at: t.Optional(
          t.Date({
            example: '2024-10-27T18:30:00.000Z',
            description: 'Timestamp when the download URL expires.',
          }),
        ),
        size: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2048,
            description: 'Size of the attachment in bytes.',
          }),
        ),
      }),
      { description: 'Array containing attachment information.' },
    ),
  ),
})

export const GetReceivedEmailResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'email', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '550e8400-e29b-41d4-a716-446655440000',
      description: 'The ID of the received email.',
    }),
  ),
  to: t.Optional(
    t.Array(t.String(), {
      example: ['delivered@resend.dev'],
      description: 'The recipient email addresses.',
    }),
  ),
  from: t.Optional(
    t.String({ example: 'sender@example.com', description: 'The sender email address.' }),
  ),
  subject: t.Optional(t.String({ example: 'Hello World', description: 'The email subject.' })),
  message_id: t.Optional(
    t.String({
      example: '<message-id@email.example.com>',
      description: 'The unique message ID from the email headers.',
    }),
  ),
  bcc: t.Optional(
    t.Union([t.Array(t.String(), { example: [], description: 'The BCC recipients.' }), t.Null()]),
  ),
  cc: t.Optional(
    t.Union([t.Array(t.String(), { example: [], description: 'The CC recipients.' }), t.Null()]),
  ),
  reply_to: t.Optional(
    t.Union([
      t.Array(t.String(), { example: [], description: 'The reply-to addresses.' }),
      t.Null(),
    ]),
  ),
  received_for: t.Optional(
    t.Array(t.String(), {
      example: ['forwarded@example.com'],
      description:
        "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
    }),
  ),
  html: t.Optional(
    t.Union([
      t.String({ example: '<p>Email content</p>', description: 'The HTML content of the email.' }),
      t.Null(),
    ]),
  ),
  text: t.Optional(
    t.Union([
      t.String({ example: 'Email content', description: 'The plain text content of the email.' }),
      t.Null(),
    ]),
  ),
  headers: t.Optional(
    t.Union([
      t.Record(t.String(), t.String(), {
        example: { 'x-custom-header': 'value' },
        description: 'The email headers, keyed by lowercase header name.',
      }),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(
    t.Date({
      example: '2023-10-06T23:47:56.678Z',
      description: 'Timestamp when the email was received.',
    }),
  ),
  attachments: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ format: 'uuid', description: 'The ID of the attachment.' })),
        filename: t.Optional(
          t.Union([t.String({ description: 'The filename of the attachment.' }), t.Null()]),
        ),
        content_type: t.Optional(t.String({ description: 'The MIME type of the attachment.' })),
        content_id: t.Optional(t.String({ description: 'The content ID for inline attachments.' })),
        content_disposition: t.Optional(
          t.Union([
            t.Union([t.Literal('inline'), t.Literal('attachment'), t.Null()], {
              description: 'How the attachment should be displayed.',
            }),
            t.Null(),
          ]),
        ),
        size: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Size of the attachment in bytes.' }),
        ),
      }),
      { description: 'Array of attachments.' },
    ),
  ),
})

export const ListReceivedEmailsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            format: 'uuid',
            example: '550e8400-e29b-41d4-a716-446655440000',
            description: 'The ID of the received email.',
          }),
        ),
        to: t.Optional(
          t.Array(t.String(), {
            example: ['delivered@resend.dev'],
            description: 'The recipient email addresses.',
          }),
        ),
        from: t.Optional(
          t.String({ example: 'sender@example.com', description: 'The sender email address.' }),
        ),
        subject: t.Optional(
          t.Union([
            t.String({ example: 'Hello World', description: 'The email subject.' }),
            t.Null(),
          ]),
        ),
        message_id: t.Optional(
          t.String({
            example: '<message-id@email.example.com>',
            description: 'The unique message ID from the email headers.',
          }),
        ),
        bcc: t.Optional(
          t.Union([t.Array(t.String(), { description: 'The BCC recipients.' }), t.Null()]),
        ),
        cc: t.Optional(
          t.Union([t.Array(t.String(), { description: 'The CC recipients.' }), t.Null()]),
        ),
        reply_to: t.Optional(
          t.Union([t.Array(t.String(), { description: 'The reply-to addresses.' }), t.Null()]),
        ),
        created_at: t.Optional(
          t.Date({
            example: '2023-10-06T23:47:56.678Z',
            description: 'Timestamp when the email was received.',
          }),
        ),
        attachments: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(
                t.String({ format: 'uuid', description: 'The ID of the attachment.' }),
              ),
              filename: t.Optional(
                t.Union([t.String({ description: 'The filename of the attachment.' }), t.Null()]),
              ),
              content_type: t.Optional(
                t.String({ description: 'The MIME type of the attachment.' }),
              ),
              content_id: t.Optional(
                t.String({ description: 'The content ID for inline attachments.' }),
              ),
              content_disposition: t.Optional(
                t.Union([
                  t.Union([t.Literal('inline'), t.Literal('attachment'), t.Null()], {
                    description: 'How the attachment should be displayed.',
                  }),
                  t.Null(),
                ]),
              ),
              size: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Size of the attachment in bytes.',
                }),
              ),
            }),
            { description: 'Array of attachments for this email.' },
          ),
        ),
      }),
      { description: 'Array containing received email information.' },
    ),
  ),
})

export const CreateWebhookRequestSchema = t.Object({
  endpoint: t.String({
    example: 'https://webhook.example.com/handler',
    description: 'The URL where webhook events will be sent.',
  }),
  events: t.Array(t.String(), {
    minItems: 1,
    example: ['email.sent', 'email.delivered', 'email.bounced', 'email.suppressed'],
    description: 'Array of event types to subscribe to.',
  }),
})

export const CreateWebhookResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'webhook', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '479e3145-dd38-476b-932c-529ceb705947',
      description: 'The ID of the webhook.',
    }),
  ),
  signing_secret: t.Optional(
    t.String({
      example: 'whsec_...',
      description: 'The secret key used to verify webhook payloads.',
    }),
  ),
})

export const GetWebhookResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'webhook', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '479e3145-dd38-476b-932c-529ceb705947',
      description: 'The ID of the webhook.',
    }),
  ),
  endpoint: t.Optional(
    t.String({
      example: 'https://webhook.example.com/handler',
      description: 'The URL where webhook events are sent.',
    }),
  ),
  events: t.Optional(
    t.Union([
      t.Array(t.String(), {
        example: ['email.sent', 'email.delivered'],
        description: 'Array of event types subscribed to.',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(t.String({ example: 'enabled', description: 'The status of the webhook.' })),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the webhook was created.',
    }),
  ),
  signing_secret: t.Optional(
    t.String({
      example: 'whsec_...',
      description: 'The secret key used to verify webhook payloads.',
    }),
  ),
})

export const ListWebhooksResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            format: 'uuid',
            example: '479e3145-dd38-476b-932c-529ceb705947',
            description: 'The ID of the webhook.',
          }),
        ),
        endpoint: t.Optional(
          t.String({
            example: 'https://webhook.example.com/handler',
            description: 'The URL where webhook events are sent.',
          }),
        ),
        events: t.Optional(
          t.Union([
            t.Array(t.String(), {
              example: ['email.sent'],
              description: 'Array of event types subscribed to.',
            }),
            t.Null(),
          ]),
        ),
        status: t.Optional(
          t.String({ example: 'enabled', description: 'The status of the webhook.' }),
        ),
        created_at: t.Optional(
          t.String({
            example: '2023-10-06 23:47:56.678+00',
            description: 'Timestamp indicating when the webhook was created.',
          }),
        ),
      }),
      { description: 'Array containing webhook information.' },
    ),
  ),
})

export const UpdateWebhookRequestSchema = t.Object({
  endpoint: t.Optional(
    t.String({
      example: 'https://webhook.example.com/new-handler',
      description: 'The URL where webhook events will be sent.',
    }),
  ),
  events: t.Optional(
    t.Array(t.String(), {
      minItems: 1,
      example: ['email.sent', 'email.delivered'],
      description: 'Array of event types to subscribe to.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      example: 'enabled',
      description: 'The status of the webhook.',
      default: undefined,
    }),
  ),
})

export const UpdateWebhookResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'webhook', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '479e3145-dd38-476b-932c-529ceb705947',
      description: 'The ID of the updated webhook.',
    }),
  ),
})

export const RotateWebhookSigningSecretResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'webhook', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '479e3145-dd38-476b-932c-529ceb705947',
      description: 'The ID of the webhook.',
    }),
  ),
  signing_secret: t.Optional(
    t.String({
      example: 'whsec_...',
      description: 'The new secret key used to verify webhook payloads.',
    }),
  ),
})

export const DeleteWebhookResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'webhook', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '479e3145-dd38-476b-932c-529ceb705947',
      description: 'The ID of the deleted webhook.',
    }),
  ),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the webhook was successfully deleted.',
    }),
  ),
})

export const ListWebhookEventsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
            description: 'The ID of the webhook event.',
          }),
        ),
        type: t.Optional(
          t.String({ example: 'email.sent', description: 'The type of the event.' }),
        ),
        created_at: t.Optional(
          t.Date({
            example: '2026-08-22T15:28:00.000Z',
            description: 'Timestamp indicating when the event was created.',
          }),
        ),
        status: t.Optional(
          t.UnionEnum(['pending', 'attempting', 'success', 'failed'], {
            example: 'success',
            description: 'The delivery status of the event for this webhook.',
            default: undefined,
          }),
        ),
      }),
      { description: 'Array containing webhook event information.' },
    ),
  ),
})

export const GetWebhookEventResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'webhook_event', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      description: 'The ID of the webhook event.',
    }),
  ),
  type: t.Optional(t.String({ example: 'email.sent', description: 'The type of the event.' })),
  created_at: t.Optional(
    t.Date({
      example: '2026-08-22T15:28:00.000Z',
      description: 'Timestamp indicating when the event was created.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['pending', 'attempting', 'success', 'failed'], {
      example: 'attempting',
      description: 'The delivery status of the event for this webhook.',
      default: undefined,
    }),
  ),
  next_attempt_at: t.Optional(
    t.Union([
      t.Date({
        example: '2026-08-22T15:33:00.000Z',
        description:
          'Timestamp of the next scheduled delivery attempt, or null when none is scheduled. Always null once the event has succeeded or permanently failed.',
      }),
      t.Null(),
    ]),
  ),
  payload: t.Optional(
    t.Object(
      {},
      {
        example: {
          type: 'email.sent',
          created_at: '2026-08-22T15:28:00.000Z',
          data: {
            email_id: '571f1f42-1c2d-4b1f-8f8e-8b3b5b3b5b3b',
            from: 'onboarding@resend.dev',
            to: ['delivered@resend.dev'],
            subject: 'Welcome',
            created_at: '2026-08-22T15:27:59.000Z',
          },
        },
        description: 'The event payload sent to the webhook endpoint.',
      },
    ),
  ),
})

export const ListWebhookEventAttemptsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2',
            description: 'The ID of the webhook event attempt.',
          }),
        ),
        http_status_code: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 200,
            description: 'The HTTP status code returned by the webhook endpoint.',
          }),
        ),
        response: t.Optional(
          t.String({
            example: '{"ok":true}',
            description: 'The response body returned by the webhook endpoint.',
          }),
        ),
        sent_at: t.Optional(
          t.Date({
            example: '2026-08-22T15:33:12.000Z',
            description: 'Timestamp indicating when the attempt was sent.',
          }),
        ),
      }),
      { description: 'Array containing webhook event attempt information.' },
    ),
  ),
})

export const ReplayWebhookEventResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'webhook_event', description: 'The type of object.' })),
  id: t.Optional(
    t.String({
      example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      description: 'The ID of the replayed webhook event.',
    }),
  ),
})

export const TemplateVariableSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the template variable.' })),
  key: t.String({ description: 'The key of the variable.' }),
  type: t.UnionEnum(['string', 'number', 'boolean', 'object', 'list'], {
    description: 'The type of the variable.',
    default: undefined,
  }),
  fallback_value: t.Optional(
    t.Union([t.String(), t.Number(), t.Boolean(), t.Object({}), t.Array(t.Unknown())], {
      description: 'The fallback value of the variable.',
    }),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the variable was created.',
    }),
  ),
  updated_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the variable was last updated.',
    }),
  ),
})

export const TemplateVariableInputSchema = t.Object({
  key: t.String({ description: 'The key of the variable.' }),
  type: t.UnionEnum(['string', 'number', 'boolean', 'object', 'list'], {
    description: 'The type of the variable.',
    default: undefined,
  }),
  fallback_value: t.Optional(
    t.Union([t.String(), t.Number(), t.Boolean(), t.Object({}), t.Array(t.Unknown())], {
      description: 'The fallback value of the variable.',
    }),
  ),
})

export const TemplateSchema = t.Object({
  object: t.Optional(t.String({ example: 'template', description: 'The type of object.' })),
  id: t.Optional(t.String({ description: 'The ID of the template.' })),
  current_version_id: t.Optional(
    t.String({ description: 'The ID of the current version of the template.' }),
  ),
  name: t.Optional(t.String({ description: 'The name of the template.' })),
  alias: t.Optional(t.String({ description: 'The alias of the template.' })),
  from: t.Optional(
    t.String({
      description:
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
    }),
  ),
  subject: t.Optional(t.String({ description: 'Email subject.' })),
  reply_to: t.Optional(
    t.Union([t.Array(t.String(), { description: 'Reply-to email addresses.' }), t.Null()]),
  ),
  html: t.Optional(t.String({ description: 'The HTML version of the template.' })),
  text: t.Optional(t.String({ description: 'The plain text version of the template.' })),
  variables: t.Optional(t.Array(TemplateVariableSchema)),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the template was created.',
    }),
  ),
  updated_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the template was last updated.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['draft', 'published'], {
      description: 'The publication status of the template.',
      default: undefined,
    }),
  ),
  published_at: t.Optional(
    t.Union([
      t.String({
        example: '2023-10-06 23:47:56.678+00',
        description: 'Timestamp indicating when the template was published.',
      }),
      t.Null(),
    ]),
  ),
  has_unpublished_versions: t.Optional(
    t.Boolean({ description: 'Indicates whether the template has unpublished versions.' }),
  ),
})

export const TemplateListItemSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the template.' })),
  name: t.Optional(t.String({ description: 'The name of the template.' })),
  status: t.Optional(
    t.UnionEnum(['draft', 'published'], {
      description: 'The publication status of the template.',
      default: undefined,
    }),
  ),
  published_at: t.Optional(
    t.Union([
      t.String({
        example: '2023-10-06 23:47:56.678+00',
        description: 'Timestamp indicating when the template was published.',
      }),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the template was created.',
    }),
  ),
  updated_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the template was last updated.',
    }),
  ),
  alias: t.Optional(t.String({ description: 'The alias of the template.' })),
})

export const CreateTemplateRequestSchema = t.Object({
  name: t.String({ description: 'The name of the template.' }),
  alias: t.Optional(t.String({ description: 'The alias of the template.' })),
  from: t.Optional(
    t.String({
      description:
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
    }),
  ),
  subject: t.Optional(t.String({ description: 'Email subject.' })),
  reply_to: t.Optional(t.Array(t.String(), { description: 'Reply-to email addresses.' })),
  html: t.String({ description: 'The HTML version of the template.' }),
  text: t.Optional(t.String({ description: 'The plain text version of the template.' })),
  variables: t.Optional(t.Array(TemplateVariableInputSchema)),
})

export const CreateTemplateResponseSuccessSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the template.' })),
  object: t.Optional(
    t.String({ example: 'template', description: 'The object type of the response.' }),
  ),
})

export const ListTemplatesResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  data: t.Optional(
    t.Array(TemplateListItemSchema, { description: 'Array containing templates information.' }),
  ),
  has_more: t.Optional(
    t.Boolean({ description: 'Indicates if there are more templates to retrieve.' }),
  ),
})

export const UpdateTemplateOptionsSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the template.' })),
  alias: t.Optional(t.String({ description: 'The alias of the template.' })),
  from: t.Optional(
    t.String({
      description:
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
    }),
  ),
  subject: t.Optional(t.String({ description: 'Email subject.' })),
  reply_to: t.Optional(t.Array(t.String(), { description: 'Reply-to email addresses.' })),
  html: t.Optional(t.String({ description: 'The HTML version of the template.' })),
  text: t.Optional(t.String({ description: 'The plain text version of the template.' })),
  variables: t.Optional(t.Array(TemplateVariableInputSchema)),
})

export const UpdateTemplateResponseSuccessSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the template.' })),
  object: t.Optional(
    t.String({ example: 'template', description: 'The object type of the response.' }),
  ),
})

export const RemoveTemplateResponseSuccessSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'template', description: 'Type of the response object.' }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the template.' })),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the template was successfully deleted.',
    }),
  ),
})

export const PublishTemplateResponseSuccessSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the template.' })),
  object: t.Optional(
    t.String({ example: 'template', description: 'The object type of the response.' }),
  ),
})

export const DuplicateTemplateResponseSuccessSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the duplicated template.' })),
  object: t.Optional(
    t.String({ example: 'template', description: 'The object type of the response.' }),
  ),
})

export const CreateSegmentOptionsSchema = t.Object({
  name: t.String({ description: 'The name of the segment.' }),
  audience_id: t.Optional(
    t.String({ description: 'The ID of the audience this segment belongs to.', deprecated: true }),
  ),
  filter: t.Optional(t.Object({}, { description: 'Filter conditions for the segment.' })),
})

export const CreateSegmentResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the segment.',
    }),
  ),
  object: t.Optional(
    t.String({ example: 'segment', description: 'The object type of the response.' }),
  ),
})

export const GetSegmentResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the segment.',
    }),
  ),
  object: t.Optional(t.String({ example: 'segment', description: 'The object type.' })),
  name: t.Optional(t.String({ example: 'Active Users', description: 'The name of the segment.' })),
  audience_id: t.Optional(
    t.String({ description: 'The ID of the audience this segment belongs to.', deprecated: true }),
  ),
  filter: t.Optional(t.Object({}, { description: 'Filter conditions for the segment.' })),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the segment was created.',
    }),
  ),
})

export const UpdateSegmentOptionsSchema = t.Object({
  name: t.String({ description: 'The name of the segment.' }),
})

export const UpdateSegmentResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the segment.',
    }),
  ),
  object: t.Optional(t.String({ example: 'segment', description: 'The object type.' })),
})

export const ListSegmentsResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ description: 'Unique identifier for the segment.' })),
        name: t.Optional(t.String({ description: 'Name of the segment.' })),
        audience_id: t.Optional(
          t.String({
            description: 'The ID of the audience this segment belongs to.',
            deprecated: true,
          }),
        ),
        created_at: t.Optional(
          t.String({
            example: '2023-10-06 23:47:56.678+00',
            description: 'Timestamp indicating when the segment was created.',
          }),
        ),
      }),
      { description: 'Array containing segment information.' },
    ),
  ),
})

export const RemoveSegmentResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the segment.',
    }),
  ),
  object: t.Optional(t.String({ example: 'segment', description: 'The object type.' })),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the segment was successfully deleted.',
    }),
  ),
})

export const CreateTopicOptionsSchema = t.Object({
  name: t.String({ maxLength: 50, description: 'The name of the topic. Max 50 characters.' }),
  default_subscription: t.UnionEnum(['opt_in', 'opt_out'], {
    description: 'The default subscription status for the topic. Cannot be changed after creation.',
    default: undefined,
  }),
  description: t.Optional(
    t.String({ maxLength: 200, description: 'A description of the topic. Max 200 characters.' }),
  ),
  visibility: t.Optional(
    t.UnionEnum(['public', 'private'], {
      description:
        'The visibility of the topic. Public topics are visible to all contacts on the unsubscribe page. Private topics are only visible to opted-in contacts.',
      default: 'private',
    }),
  ),
})

export const CreateTopicResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the topic.',
    }),
  ),
  object: t.Optional(
    t.String({ example: 'topic', description: 'The object type of the response.' }),
  ),
})

export const GetTopicResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the topic.',
    }),
  ),
  object: t.Optional(t.String({ example: 'topic', description: 'The object type.' })),
  name: t.Optional(t.String({ example: 'Newsletter', description: 'The name of the topic.' })),
  description: t.Optional(t.String({ description: 'A description of the topic.' })),
  default_subscription: t.Optional(
    t.UnionEnum(['opt_in', 'opt_out'], {
      description: 'The default subscription status for the topic.',
      default: undefined,
    }),
  ),
  visibility: t.Optional(
    t.UnionEnum(['public', 'private'], {
      description: 'The visibility of the topic.',
      default: undefined,
    }),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the topic was created.',
    }),
  ),
})

export const ListTopicsResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ description: 'Unique identifier for the topic.' })),
        name: t.Optional(t.String({ description: 'Name of the topic.' })),
        description: t.Optional(t.String({ description: 'A description of the topic.' })),
        default_subscription: t.Optional(
          t.UnionEnum(['opt_in', 'opt_out'], {
            description: 'The default subscription status for the topic.',
            default: undefined,
          }),
        ),
        visibility: t.Optional(
          t.UnionEnum(['public', 'private'], {
            description: 'The visibility of the topic.',
            default: undefined,
          }),
        ),
        created_at: t.Optional(
          t.String({
            example: '2023-10-06 23:47:56.678+00',
            description: 'Timestamp indicating when the topic was created.',
          }),
        ),
      }),
      { description: 'Array containing topic information.' },
    ),
  ),
})

export const UpdateTopicOptionsSchema = t.Object({
  name: t.Optional(
    t.String({ maxLength: 50, description: 'The name of the topic. Max 50 characters.' }),
  ),
  description: t.Optional(
    t.String({ maxLength: 200, description: 'A description of the topic. Max 200 characters.' }),
  ),
  visibility: t.Optional(
    t.UnionEnum(['public', 'private'], {
      description: 'The visibility of the topic.',
      default: undefined,
    }),
  ),
})

export const UpdateTopicResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the topic.',
    }),
  ),
  object: t.Optional(t.String({ example: 'topic', description: 'The object type.' })),
})

export const RemoveTopicResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the topic.',
    }),
  ),
  object: t.Optional(t.String({ example: 'topic', description: 'The object type.' })),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the topic was successfully deleted.',
    }),
  ),
})

export const CreateContactPropertyOptionsSchema = t.Object({
  key: t.String({
    description:
      'The property key. Max length is 50 characters. Only alphanumeric characters and underscores are allowed.',
  }),
  type: t.UnionEnum(['string', 'number'], {
    description: 'The property type.',
    default: undefined,
  }),
  fallback_value: t.Optional(
    t.Union([t.String(), t.Number()], {
      description:
        'The default value to use when the property is not set for a contact. Must match the type specified in the type field.',
    }),
  ),
})

export const CreateContactPropertyResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the contact property.',
    }),
  ),
  object: t.Optional(
    t.String({ example: 'contact_property', description: 'The object type of the response.' }),
  ),
})

export const GetContactPropertyResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'contact_property', description: 'The object type.' })),
  id: t.Optional(
    t.String({
      example: 'b6d24b8e-af0b-4c3c-be0c-359bbd97381e',
      description: 'The ID of the contact property.',
    }),
  ),
  key: t.Optional(t.String({ example: 'company_name', description: 'The property key.' })),
  type: t.Optional(t.String({ example: 'string', description: 'The property type.' })),
  fallback_value: t.Optional(
    t.Union([t.String(), t.Number()], {
      example: 'Acme Corp',
      description: 'The default value when the property is not set for a contact.',
    }),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the contact property was created.',
    }),
  ),
})

export const ListContactPropertiesResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ description: 'Unique identifier for the contact property.' })),
        key: t.Optional(t.String({ description: 'The property key.' })),
        type: t.Optional(t.String({ description: 'The property type.' })),
        fallback_value: t.Optional(
          t.Union([t.String(), t.Number()], {
            description: 'The default value when the property is not set for a contact.',
          }),
        ),
        created_at: t.Optional(
          t.String({
            example: '2023-10-06 23:47:56.678+00',
            description: 'Timestamp indicating when the contact property was created.',
          }),
        ),
      }),
      { description: 'Array containing contact property information.' },
    ),
  ),
})

export const UpdateContactPropertyOptionsSchema = t.Object({
  fallback_value: t.Optional(
    t.Union([t.String(), t.Number()], {
      description:
        'The default value to use when the property is not set for a contact. Must match the type of the property.',
    }),
  ),
})

export const UpdateContactPropertyResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the contact property.',
    }),
  ),
  object: t.Optional(t.String({ example: 'contact_property', description: 'The object type.' })),
})

export const RemoveContactPropertyResponseSuccessSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '78261eea-8f8b-4381-83c6-79fa7120f1cf',
      description: 'The ID of the contact property.',
    }),
  ),
  object: t.Optional(t.String({ example: 'contact_property', description: 'The object type.' })),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the contact property was successfully deleted.',
    }),
  ),
})

export const AddContactToSegmentResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'contact_segment', description: 'The object type.' })),
  contact_id: t.Optional(t.String({ description: 'The ID of the contact.' })),
  segment_id: t.Optional(t.String({ description: 'The ID of the segment.' })),
})

export const ListContactSegmentsResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ description: 'Unique identifier for the segment.' })),
        name: t.Optional(t.String({ description: 'Name of the segment.' })),
        created_at: t.Optional(
          t.String({
            example: '2023-10-06 23:47:56.678+00',
            description: 'Timestamp indicating when the contact was added to the segment.',
          }),
        ),
      }),
      { description: 'Array containing segment information for this contact.' },
    ),
  ),
})

export const RemoveContactFromSegmentResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'contact_segment', description: 'The object type.' })),
  contact_id: t.Optional(t.String({ description: 'The ID of the contact.' })),
  segment_id: t.Optional(t.String({ description: 'The ID of the segment.' })),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the contact was successfully removed from the segment.',
    }),
  ),
})

export const GetContactTopicsResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ description: 'Unique identifier for the topic.' })),
        name: t.Optional(t.String({ description: 'Name of the topic.' })),
        description: t.Optional(t.String({ description: 'Description of the topic.' })),
        subscription: t.Optional(
          t.UnionEnum(['opt_in', 'opt_out'], {
            description: 'The subscription status for this topic.',
            default: undefined,
          }),
        ),
      }),
      { description: 'Array containing topic subscriptions for this contact.' },
    ),
  ),
})

export const UpdateContactTopicsOptionsSchema = t.Object({
  topics: t.Array(
    t.Object({
      id: t.Optional(t.String({ description: 'The ID of the topic.' })),
      subscription: t.Optional(
        t.UnionEnum(['opt_in', 'opt_out'], {
          description: 'The subscription status (opt_in or opt_out).',
          default: undefined,
        }),
      ),
    }),
  ),
})

export const UpdateContactTopicsResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'contact_topics', description: 'The object type.' })),
  contact_id: t.Optional(t.String({ description: 'The ID of the contact.' })),
  topics: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ description: 'The ID of the topic.' })),
        subscription: t.Optional(
          t.UnionEnum(['opt_in', 'opt_out'], {
            description: 'The subscription status.',
            default: undefined,
          }),
        ),
      }),
      { description: 'Array of updated topic subscriptions.' },
    ),
  ),
})

export const LogSummarySchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'The log ID.' })),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date the log was created.',
    }),
  ),
  endpoint: t.Optional(t.String({ description: 'The API endpoint that was called.' })),
  method: t.Optional(
    t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'], {
      description: 'The HTTP method used.',
      default: undefined,
    }),
  ),
  response_status: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The HTTP status code of the response.' }),
  ),
  user_agent: t.Optional(
    t.Union([t.String({ description: 'The user agent of the request.' }), t.Null()]),
  ),
})

export const LogSchema = t.Object({
  object: t.Optional(t.String({ example: 'log', description: 'Type of the response object.' })),
  id: t.Optional(t.String({ format: 'uuid', description: 'The log ID.' })),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date the log was created.',
    }),
  ),
  endpoint: t.Optional(t.String({ description: 'The API endpoint that was called.' })),
  method: t.Optional(
    t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'], {
      description: 'The HTTP method used.',
      default: undefined,
    }),
  ),
  response_status: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The HTTP status code of the response.' }),
  ),
  user_agent: t.Optional(
    t.Union([t.String({ description: 'The user agent of the request.' }), t.Null()]),
  ),
  request_body: t.Optional(
    t.Union([t.Object({}, { description: 'The request body sent to the API.' }), t.Null()]),
  ),
  response_body: t.Optional(
    t.Union([t.Object({}, { description: 'The response body returned by the API.' }), t.Null()]),
  ),
})

export const ListLogsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(t.Array(LogSummarySchema, { description: 'Array containing log information.' })),
})

export const AutomationStepSchema = t.Object(
  {
    key: t.String({ description: 'A unique key for this step within the automation graph.' }),
    type: t.UnionEnum(
      [
        'trigger',
        'send_email',
        'delay',
        'wait_for_event',
        'condition',
        'contact_update',
        'contact_delete',
        'add_to_segment',
      ],
      { description: 'The type of automation step.', default: undefined },
    ),
    config: t.Object(
      {},
      {
        description:
          'Configuration for the step. Shape depends on `type`: - **trigger**: `{ event_name: string }` - **send_email**: `{ template: { id: string, variables?: object }, subject?: string, from?: string, reply_to?: string, topic_id?: string }` - **delay**: `{ duration: string }` — a human-readable duration (e.g. `"30 minutes"`) - **wait_for_event**: `{ event_name: string, timeout?: string, filter_rule?: object }` — `timeout` is a human-readable duration (e.g. `"1 hour"`) - **condition**: A rule tree with `type` (`rule`, `and`, `or`), `field`, `operator`, and `value` - **contact_update**: `{ first_name?: string|object, last_name?: string|object, unsubscribed?: boolean|object, properties?: object }` - **contact_delete**: `{}` - **add_to_segment**: `{ segment_id: string }`\n',
      },
    ),
  },
  {
    description:
      'A step in an automation workflow. The `config` object varies based on the step `type`.',
  },
)

export const AutomationStepResponseSchema = t.Object(
  {
    key: t.Optional(
      t.String({ description: 'The unique key of this step within the automation graph.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'trigger',
          'send_email',
          'delay',
          'wait_for_event',
          'condition',
          'contact_update',
          'contact_delete',
          'add_to_segment',
        ],
        { description: 'The type of automation step.', default: undefined },
      ),
    ),
    config: t.Optional(
      t.Object(
        {},
        {
          description:
            'Configuration for the step. Shape depends on `type`. For `delay` steps, config contains `{ duration: string }` with a human-readable duration (e.g. `"30 minutes"`). For `wait_for_event` steps, config contains `{ event_name: string, timeout?: string, filter_rule?: object }` where `timeout` is a human-readable duration.\n',
        },
      ),
    ),
  },
  { description: 'A step as returned when retrieving an automation.' },
)

export const AutomationConnectionSchema = t.Object(
  {
    from: t.String({ description: 'The `key` of the source step.' }),
    to: t.String({ description: 'The `key` of the target step.' }),
    type: t.Optional(
      t.UnionEnum(['default', 'condition_met', 'condition_not_met', 'timeout', 'event_received'], {
        description: 'The type of connection. Defaults to `default`.',
        default: 'default',
      }),
    ),
  },
  { description: 'A connection between two steps in the automation graph.' },
)

export const CreateAutomationRequestSchema = t.Object({
  name: t.String({ minLength: 1, description: 'The name of the automation.' }),
  status: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'The initial status of the automation. Defaults to `disabled`.',
      default: 'disabled',
    }),
  ),
  steps: t.Array(AutomationStepSchema, {
    minItems: 1,
    maxItems: 150,
    description:
      'The steps that compose the automation workflow. Must include at least one `trigger` step.',
  }),
  connections: t.Array(AutomationConnectionSchema, {
    description: 'The connections between steps in the automation graph.',
  }),
})

export const CreateAutomationResponseSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'automation', description: 'Type of the response object.' }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the created automation.' })),
})

export const AutomationSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'automation', description: 'Type of the response object.' }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the automation.' })),
  name: t.Optional(t.String({ description: 'The name of the automation.' })),
  status: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'The current status of the automation.',
      default: undefined,
    }),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date and time the automation was created.',
    }),
  ),
  updated_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date and time the automation was last updated.',
    }),
  ),
  steps: t.Optional(
    t.Array(AutomationStepResponseSchema, {
      description: 'The steps in the active version of the automation.',
    }),
  ),
  connections: t.Optional(
    t.Array(AutomationConnectionSchema, {
      description: 'The connections between steps in the active version of the automation.',
    }),
  ),
})

export const AutomationListItemSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the automation.' })),
  name: t.Optional(t.String({ description: 'The name of the automation.' })),
  status: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'The current status of the automation.',
      default: undefined,
    }),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date and time the automation was created.',
    }),
  ),
  updated_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date and time the automation was last updated.',
    }),
  ),
})

export const ListAutomationsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(t.Array(AutomationListItemSchema, { description: 'Array of automations.' })),
})

export const PatchAutomationRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, description: 'The name of the automation.' })),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description: 'The status of the automation.',
        default: undefined,
      }),
    ),
    steps: t.Optional(
      t.Array(AutomationStepSchema, {
        minItems: 1,
        maxItems: 150,
        description:
          'The steps that compose the automation workflow. Must be provided together with `connections`.',
      }),
    ),
    connections: t.Optional(
      t.Array(AutomationConnectionSchema, {
        description:
          'The connections between steps in the automation graph. Must be provided together with `steps`.',
      }),
    ),
  },
  {
    description:
      'At least one of `name`, `status`, or `steps` and `connections` must be provided. When updating the workflow graph, both `steps` and `connections` must be provided together.\n',
  },
)

export const PatchAutomationResponseSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'automation', description: 'Type of the response object.' }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the updated automation.' })),
})

export const DeleteAutomationResponseSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'automation', description: 'Type of the response object.' }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the deleted automation.' })),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the automation was successfully deleted.',
    }),
  ),
})

export const DuplicateAutomationResponseSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'automation', description: 'Type of the response object.' }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the duplicated automation.' })),
})

export const StopAutomationResponseSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'automation', description: 'Type of the response object.' }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the stopped automation.' })),
  status: t.Optional(
    t.String({ example: 'disabled', description: 'The status of the automation after stopping.' }),
  ),
})

export const CancelAutomationRunResponseSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'automation_run', description: 'Type of the response object.' }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the cancelled automation run.' })),
  status: t.Optional(
    t.String({
      example: 'cancelled',
      description: 'The status of the automation run after cancelling.',
    }),
  ),
})

export const AutomationRunStepSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'The key of the automation step.' })),
    type: t.Optional(
      t.UnionEnum(
        [
          'trigger',
          'send_email',
          'delay',
          'wait_for_event',
          'condition',
          'contact_update',
          'contact_delete',
          'add_to_segment',
        ],
        { description: 'The type of automation step.', default: undefined },
      ),
    ),
    status: t.Optional(t.String({ description: 'The execution status of this step.' })),
    started_at: t.Optional(
      t.Union([
        t.String({
          example: '2023-10-06 23:47:56.678+00',
          description: 'The date and time the step started executing.',
        }),
        t.Null(),
      ]),
    ),
    completed_at: t.Optional(
      t.Union([
        t.String({
          example: '2023-10-06 23:47:56.678+00',
          description: 'The date and time the step completed executing.',
        }),
        t.Null(),
      ]),
    ),
    output: t.Optional(
      t.Union([
        t.Object({}, { description: 'The output produced by the step, if any.' }),
        t.Null(),
      ]),
    ),
    error: t.Optional(
      t.Union([t.Object({}, { description: 'The error produced by the step, if any.' }), t.Null()]),
    ),
    created_at: t.Optional(
      t.String({
        example: '2023-10-06 23:47:56.678+00',
        description: 'The date and time the step record was created.',
      }),
    ),
  },
  { description: 'A step execution within an automation run.' },
)

export const AutomationRunSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'automation_run', description: 'Type of the response object.' }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the automation run.' })),
  status: t.Optional(
    t.UnionEnum(['running', 'completed', 'failed', 'cancelled', 'quota_exceeded', 'skipped'], {
      description:
        'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
      default: undefined,
    }),
  ),
  status_reason: t.Optional(
    t.String({
      example: 'missing_variable',
      description:
        "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
    }),
  ),
  started_at: t.Optional(
    t.Union([
      t.String({
        example: '2023-10-06 23:47:56.678+00',
        description: 'The date and time the run started.',
      }),
      t.Null(),
    ]),
  ),
  completed_at: t.Optional(
    t.Union([
      t.String({
        example: '2023-10-06 23:47:56.678+00',
        description: 'The date and time the run completed.',
      }),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date and time the run was created.',
    }),
  ),
  steps: t.Optional(
    t.Array(AutomationRunStepSchema, {
      description: 'The steps executed in this run, sorted in graph order.',
    }),
  ),
})

export const AutomationRunListItemSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the automation run.' })),
  status: t.Optional(
    t.UnionEnum(['running', 'completed', 'failed', 'cancelled', 'quota_exceeded', 'skipped'], {
      description:
        'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
      default: undefined,
    }),
  ),
  status_reason: t.Optional(
    t.String({
      example: 'missing_variable',
      description:
        "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
    }),
  ),
  started_at: t.Optional(
    t.Union([
      t.String({
        example: '2023-10-06 23:47:56.678+00',
        description: 'The date and time the run started.',
      }),
      t.Null(),
    ]),
  ),
  completed_at: t.Optional(
    t.Union([
      t.String({
        example: '2023-10-06 23:47:56.678+00',
        description: 'The date and time the run completed.',
      }),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date and time the run was created.',
    }),
  ),
})

export const ListAutomationRunsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(AutomationRunListItemSchema, { description: 'Array of automation runs.' }),
  ),
})

export const EventSchema = t.Object({
  object: t.Optional(t.String({ example: 'event', description: 'Type of the response object.' })),
  id: t.Optional(t.String({ format: 'uuid', description: 'The event ID.' })),
  name: t.Optional(t.String({ description: 'The event name.' })),
  schema: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
        },
      ),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date and time the event was created.',
    }),
  ),
  updated_at: t.Optional(
    t.Union([
      t.String({
        example: '2023-10-06 23:47:56.678+00',
        description: 'The date and time the event was last updated.',
      }),
      t.Null(),
    ]),
  ),
})

export const EventSummarySchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'The event ID.' })),
  name: t.Optional(t.String({ description: 'The event name.' })),
  schema: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
        },
      ),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'The date and time the event was created.',
    }),
  ),
  updated_at: t.Optional(
    t.Union([
      t.String({
        example: '2023-10-06 23:47:56.678+00',
        description: 'The date and time the event was last updated.',
      }),
      t.Null(),
    ]),
  ),
})

export const CreateEventRequestSchema = t.Object({
  name: t.String({
    description: 'The name of the event. Cannot start with the reserved `resend:` prefix.',
  }),
  schema: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'An optional flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
        },
      ),
      t.Null(),
    ]),
  ),
})

export const CreateEventResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'event', description: 'Type of the response object.' })),
  id: t.Optional(t.String({ format: 'uuid', description: 'The ID of the created event.' })),
})

export const ListEventsResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(EventSummarySchema, { description: 'Array containing event information.' }),
  ),
})

export const UpdateEventRequestSchema = t.Object({
  schema: t.Union([
    t.Object(
      {},
      {
        description:
          'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
      },
    ),
    t.Null(),
  ]),
})

export const UpdateEventResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'event', description: 'Type of the response object.' })),
  id: t.Optional(t.String({ format: 'uuid', description: 'The ID of the updated event.' })),
})

export const RemoveEventResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'event', description: 'Type of the response object.' })),
  id: t.Optional(t.String({ format: 'uuid', description: 'The ID of the deleted event.' })),
  deleted: t.Optional(
    t.Boolean({ example: true, description: 'Indicates whether the event was deleted.' }),
  ),
})

export const SendEventRequestSchema = t.Object({
  event: t.String({ description: 'The name of the event to send.' }),
  contact_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The ID of the contact to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
    }),
  ),
  email: t.Optional(
    t.String({
      format: 'email',
      description:
        'The email address to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
    }),
  ),
  payload: t.Optional(
    t.Object(
      {},
      { description: 'An optional payload of key/value pairs to include with the event.' },
    ),
  ),
})

export const SendEventResponseSchema = t.Object({
  object: t.Optional(t.String({ example: 'event', description: 'Type of the response object.' })),
  event: t.Optional(t.String({ description: 'The name of the event that was sent.' })),
})

export const WebhookEventBounceSchema = t.Object({
  diagnosticCode: t.Array(t.String(), {
    description:
      'Array of SMTP diagnostic responses from the receiving server, one entry per recipient (e.g., `smtp; 550 5.1.1 user unknown`).',
  }),
  message: t.String({ description: 'Detailed bounce message describing why the email bounced.' }),
  subType: t.UnionEnum(
    [
      'Undetermined',
      'General',
      'NoEmail',
      'MailboxFull',
      'MessageTooLarge',
      'ContentRejected',
      'AttachmentRejected',
    ],
    { description: 'Bounce sub-type.', default: undefined },
  ),
  type: t.UnionEnum(['Undetermined', 'Transient', 'Permanent'], {
    description: 'Bounce type.',
    default: undefined,
  }),
})

export const WebhookEventClickSchema = t.Object({
  ipAddress: t.String({ description: 'IP address of the user who clicked the link.' }),
  link: t.String({ description: 'The URL that was clicked.' }),
  timestamp: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the click occurred.',
  }),
  userAgent: t.String({ description: 'User agent string of the browser that clicked the link.' }),
})

export const WebhookEventFailedSchema = t.Object({
  reason: t.String({ description: 'Reason for the email failure (e.g., `reached_daily_quota`).' }),
})

export const WebhookEventSuppressedSchema = t.Object({
  diagnosticCode: t.Array(t.String(), {
    description:
      'Array of SMTP diagnostic responses from the receiving server, one entry per recipient.',
  }),
  message: t.String({
    description: 'Detailed suppression message describing why the email was suppressed.',
  }),
  reason: t.UnionEnum(['previous_bounce', 'previous_complaint'], {
    description: 'Reason the address is suppressed.',
    default: undefined,
  }),
  type: t.UnionEnum(['Suppressed', 'OnAccountSuppressionList'], {
    description: 'Suppression type.',
    default: undefined,
  }),
})

export const WebhookEventAttachmentSchema = t.Object({
  id: t.String({ description: 'Unique identifier for the attachment.' }),
  filename: t.Optional(t.String({ description: 'The filename of the attachment.' })),
  content_type: t.Optional(t.String({ description: 'The MIME type of the attachment.' })),
  content_disposition: t.Optional(
    t.String({ description: 'The content disposition (e.g., `inline` or `attachment`).' }),
  ),
  content_id: t.Optional(
    t.String({ description: 'Content-ID header used for referencing inline images.' }),
  ),
})

export const WebhookDomainRecordSchema = t.Object({
  record: t.UnionEnum(['SPF', 'DKIM', 'Receiving MX', 'Tracking', 'TrackingCAA'], {
    description:
      'The purpose of the DNS record (SPF and DKIM for sending; Receiving MX for inbound emails; Tracking and TrackingCAA for click and open tracking).',
    default: undefined,
  }),
  name: t.String({ description: 'DNS record name or subdomain.' }),
  value: t.String({ description: 'DNS record value to be set.' }),
  type: t.UnionEnum(['MX', 'TXT', 'CNAME', 'CAA'], {
    description: 'DNS record type.',
    default: undefined,
  }),
  ttl: t.String({ description: 'Time to live for the DNS record (e.g., `Auto`, `60`).' }),
  status: t.UnionEnum(['pending', 'verified', 'failed', 'temporary_failure', 'not_started'], {
    description: 'Verification status of this specific record.',
    default: undefined,
  }),
  priority: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Priority value (only applicable for MX records).',
    }),
  ),
})

export const OutboundEmailEventDataSchema = t.Object({
  email_id: t.String({ description: 'Unique identifier for the email.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the email was created.',
  }),
  from: t.String({
    description: 'Sender email address and name in the format `Name <email@domain.com>`.',
  }),
  to: t.Array(t.String(), { description: 'Array of impacted recipient email addresses.' }),
  subject: t.String({ description: 'Email subject line.' }),
  broadcast_id: t.Optional(
    t.String({ description: 'Unique identifier for the broadcast campaign, if applicable.' }),
  ),
  template_id: t.Optional(
    t.String({ description: 'Unique identifier for the template used, if applicable.' }),
  ),
  tags: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'Tag key-value pairs associated with the email.',
    }),
  ),
  headers: t.Optional(
    t.Array(t.Object({ name: t.String(), value: t.String() }), {
      description:
        'Custom headers included with the email (omitted when no custom headers are set).',
    }),
  ),
})

export const EmailBouncedEventDataSchema = t.Intersect([
  OutboundEmailEventDataSchema,
  t.Object({ bounce: WebhookEventBounceSchema }),
])

export const EmailClickedEventDataSchema = t.Intersect([
  OutboundEmailEventDataSchema,
  t.Object({ click: WebhookEventClickSchema }),
])

export const EmailFailedEventDataSchema = t.Intersect([
  OutboundEmailEventDataSchema,
  t.Object({ failed: WebhookEventFailedSchema }),
])

export const EmailSuppressedEventDataSchema = t.Intersect([
  OutboundEmailEventDataSchema,
  t.Object({ suppressed: WebhookEventSuppressedSchema }),
])

export const EmailReceivedEventDataSchema = t.Object({
  email_id: t.String({ description: 'Unique identifier for the email.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the email was received.',
  }),
  from: t.String({ description: 'Sender email address.' }),
  to: t.Array(t.String(), { description: 'Array of recipient email addresses.' }),
  subject: t.String({ description: 'Email subject line.' }),
  message_id: t.String({ description: 'The unique message ID from the email headers.' }),
  bcc: t.Array(t.String(), { description: 'BCC recipients.' }),
  cc: t.Array(t.String(), { description: 'CC recipients.' }),
  received_for: t.Optional(
    t.Array(t.String(), {
      example: ['forwarded@example.com'],
      description:
        "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
    }),
  ),
  attachments: t.Array(WebhookEventAttachmentSchema, {
    description: 'Array of attachment metadata.',
  }),
})

export const ContactEventDataSchema = t.Object({
  id: t.String({ description: 'Unique identifier for the contact.' }),
  audience_id: t.Optional(
    t.String({ description: 'Unique identifier for the audience this contact belongs to.' }),
  ),
  segment_ids: t.Optional(
    t.Array(t.String(), { description: 'Array of segment IDs the contact belongs to.' }),
  ),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the contact was created.',
  }),
  updated_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the contact was last updated.',
  }),
  email: t.String({ description: "Contact's email address." }),
  first_name: t.Optional(t.Union([t.String({ description: "Contact's first name." }), t.Null()])),
  last_name: t.Optional(t.Union([t.String({ description: "Contact's last name." }), t.Null()])),
  unsubscribed: t.Boolean({
    description: 'Whether the contact has unsubscribed from all emails sent from your team.',
  }),
})

export const ContactTopicsEventDataSchema = t.Object({
  email: t.String({ description: "Contact's email address." }),
  topics: t.Array(
    t.Object({
      id: t.String({ description: 'Unique identifier for the topic.' }),
      subscription: t.UnionEnum(['opt_in', 'opt_out'], {
        description: 'The new subscription status for this topic.',
        default: undefined,
      }),
    }),
    { description: 'Topics whose subscription changed in this update.' },
  ),
})

export const DomainEventDataSchema = t.Object({
  id: t.String({ description: 'Unique identifier for the domain.' }),
  name: t.String({ description: 'The domain name (e.g., `example.com`).' }),
  status: t.UnionEnum(
    ['verified', 'partially_verified', 'partially_failed', 'failed', 'pending', 'not_started'],
    { description: 'Aggregated verification status of the domain.', default: undefined },
  ),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the domain was created.',
  }),
  region: t.UnionEnum(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1'], {
    description: 'AWS region where the domain is configured.',
    default: undefined,
  }),
  records: t.Array(WebhookDomainRecordSchema, {
    description: 'DNS records required for domain verification.',
  }),
})

export const SuppressionEventDataSchema = t.Object({
  id: t.String({ description: 'Unique identifier for the suppression.' }),
  email: t.String({ description: 'Email address that is suppressed.' }),
  origin: t.UnionEnum(['bounce', 'complaint', 'manual'], {
    description: 'Origin of the suppression.',
    default: undefined,
  }),
  source_id: t.Union([
    t.String({
      description:
        'Identifier of the event that caused the suppression, such as the email that bounced or complained. Null for manually added suppressions.',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the suppression was created.',
  }),
})

export const TopicEventDataSchema = t.Object({
  id: t.String({ description: 'Unique identifier for the topic.' }),
  name: t.String({ description: 'The name of the topic.' }),
  description: t.Union([t.String({ description: 'A description of the topic.' }), t.Null()]),
  default_subscription: t.UnionEnum(['opt_in', 'opt_out'], {
    description: 'The default subscription status for the topic.',
    default: undefined,
  }),
  deleted: t.Boolean({ description: 'Whether the topic has been deleted.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the topic was created.',
  }),
  updated_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the topic was last updated.',
  }),
})

export const EmailSentEventSchema = t.Object({
  type: t.Literal('email.sent', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: OutboundEmailEventDataSchema,
})

export const EmailDeliveredEventSchema = t.Object({
  type: t.Literal('email.delivered', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: OutboundEmailEventDataSchema,
})

export const EmailDeliveryDelayedEventSchema = t.Object({
  type: t.Literal('email.delivery_delayed', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: OutboundEmailEventDataSchema,
})

export const EmailBouncedEventSchema = t.Object({
  type: t.Literal('email.bounced', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: EmailBouncedEventDataSchema,
})

export const EmailComplainedEventSchema = t.Object({
  type: t.Literal('email.complained', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: OutboundEmailEventDataSchema,
})

export const EmailOpenedEventSchema = t.Object({
  type: t.Literal('email.opened', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: OutboundEmailEventDataSchema,
})

export const EmailClickedEventSchema = t.Object({
  type: t.Literal('email.clicked', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: EmailClickedEventDataSchema,
})

export const EmailFailedEventSchema = t.Object({
  type: t.Literal('email.failed', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: EmailFailedEventDataSchema,
})

export const EmailScheduledEventSchema = t.Object({
  type: t.Literal('email.scheduled', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: OutboundEmailEventDataSchema,
})

export const EmailSuppressedEventSchema = t.Object({
  type: t.Literal('email.suppressed', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: EmailSuppressedEventDataSchema,
})

export const EmailReceivedEventSchema = t.Object({
  type: t.Literal('email.received', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: EmailReceivedEventDataSchema,
})

export const ContactCreatedEventSchema = t.Object({
  type: t.Literal('contact.created', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: ContactEventDataSchema,
})

export const ContactUpdatedEventSchema = t.Object({
  type: t.Literal('contact.updated', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: ContactEventDataSchema,
})

export const ContactDeletedEventSchema = t.Object({
  type: t.Literal('contact.deleted', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: ContactEventDataSchema,
})

export const ContactTopicsUpdatedEventSchema = t.Object({
  type: t.Literal('contact.topics.updated', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: ContactTopicsEventDataSchema,
})

export const DomainCreatedEventSchema = t.Object({
  type: t.Literal('domain.created', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: DomainEventDataSchema,
})

export const DomainUpdatedEventSchema = t.Object({
  type: t.Literal('domain.updated', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: DomainEventDataSchema,
})

export const DomainDeletedEventSchema = t.Object({
  type: t.Literal('domain.deleted', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: DomainEventDataSchema,
})

export const SuppressionAddedEventSchema = t.Object({
  type: t.Literal('suppression.added', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: SuppressionEventDataSchema,
})

export const SuppressionRemovedEventSchema = t.Object({
  type: t.Literal('suppression.removed', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: SuppressionEventDataSchema,
})

export const TopicCreatedEventSchema = t.Object({
  type: t.Literal('topic.created', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: TopicEventDataSchema,
})

export const TopicUpdatedEventSchema = t.Object({
  type: t.Literal('topic.updated', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: TopicEventDataSchema,
})

export const TopicDeletedEventSchema = t.Object({
  type: t.Literal('topic.deleted', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2023-10-06T23:47:56.678Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: TopicEventDataSchema,
})

export const CreateSuppressionOptionsSchema = t.Object({
  email: t.String({
    example: 'steve.wozniak@gmail.com',
    description: 'Email address to suppress.',
  }),
})

export const CreateSuppressionResponseSuccessSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'suppression', description: 'Type of the response object.' }),
  ),
  id: t.Optional(
    t.String({
      example: 'e169aa45-1ecf-4183-9955-b1499d5701d3',
      description: 'Unique identifier for the created suppression.',
    }),
  ),
})

export const BatchAddSuppressionsOptionsSchema = t.Object({
  emails: t.Array(t.String(), {
    minItems: 1,
    maxItems: 100,
    example: ['steve.wozniak@gmail.com'],
    description: 'Email addresses to suppress.',
  }),
})

export const BatchAddSuppressionsResponseSuccessSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        object: t.Optional(
          t.String({ example: 'suppression', description: 'Type of the object.' }),
        ),
        id: t.Optional(
          t.String({
            example: 'e169aa45-1ecf-4183-9955-b1499d5701d3',
            description: 'Unique identifier for the suppression.',
          }),
        ),
      }),
      { description: 'Array containing the created suppressions.' },
    ),
  ),
})

export const BatchRemoveSuppressionsOptionsSchema = t.Object(
  {
    emails: t.Optional(
      t.Array(t.String(), {
        minItems: 1,
        maxItems: 100,
        example: ['steve.wozniak@gmail.com'],
        description: 'Email addresses to remove from the suppression list.',
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        minItems: 1,
        maxItems: 100,
        example: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
        description: 'Suppression IDs to remove from the suppression list.',
      }),
    ),
  },
  { description: 'Provide either `emails` or `ids`, but not both.' },
)

export const BatchRemoveSuppressionsResponseSuccessSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        object: t.Optional(
          t.String({ example: 'suppression', description: 'Type of the object.' }),
        ),
        id: t.Optional(
          t.String({
            example: 'e169aa45-1ecf-4183-9955-b1499d5701d3',
            description: 'Unique identifier for the suppression.',
          }),
        ),
        deleted: t.Optional(
          t.Boolean({
            example: true,
            description: 'Indicates whether the suppression was successfully deleted.',
          }),
        ),
      }),
      { description: 'Array containing the removed suppressions.' },
    ),
  ),
})

export const RemoveSuppressionResponseSuccessSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'suppression', description: 'Type of the response object.' }),
  ),
  id: t.Optional(
    t.String({
      example: 'e169aa45-1ecf-4183-9955-b1499d5701d3',
      description: 'Unique identifier for the removed suppression.',
    }),
  ),
  deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the suppression was successfully deleted.',
    }),
  ),
})

export const GetSuppressionResponseSuccessSchema = t.Object({
  object: t.Optional(
    t.String({ example: 'suppression', description: 'Type of the response object.' }),
  ),
  id: t.Optional(
    t.String({
      example: 'e169aa45-1ecf-4183-9955-b1499d5701d3',
      description: 'Unique identifier for the suppression.',
    }),
  ),
  email: t.Optional(
    t.String({
      example: 'steve.wozniak@gmail.com',
      description: 'Email address that is suppressed.',
    }),
  ),
  origin: t.Optional(
    t.UnionEnum(['bounce', 'complaint', 'manual'], {
      example: 'manual',
      description: 'Origin of the suppression.',
      default: undefined,
    }),
  ),
  source_id: t.Optional(
    t.Union([
      t.String({
        example: '479e3145-dd38-476b-932c-529ceb705947',
        description:
          'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
      }),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(
    t.String({
      example: '2023-10-06 23:47:56.678+00',
      description: 'Timestamp indicating when the suppression was created.',
    }),
  ),
})

export const ListSuppressionsResponseSuccessSchema = t.Object({
  object: t.Optional(t.String({ example: 'list', description: 'Type of the response object.' })),
  has_more: t.Optional(
    t.Boolean({ description: 'Indicates if there are more results available.' }),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            example: 'e169aa45-1ecf-4183-9955-b1499d5701d3',
            description: 'Unique identifier for the suppression.',
          }),
        ),
        email: t.Optional(
          t.String({
            example: 'steve.wozniak@gmail.com',
            description: 'Email address that is suppressed.',
          }),
        ),
        origin: t.Optional(
          t.UnionEnum(['bounce', 'complaint', 'manual'], {
            example: 'manual',
            description: 'Origin of the suppression.',
            default: undefined,
          }),
        ),
        source_id: t.Optional(
          t.Union([
            t.String({
              example: '479e3145-dd38-476b-932c-529ceb705947',
              description:
                'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
            }),
            t.Null(),
          ]),
        ),
        created_at: t.Optional(
          t.String({
            example: '2023-10-06 23:47:56.678+00',
            description: 'Timestamp indicating when the suppression was created.',
          }),
        ),
      }),
      { description: 'Array containing suppression information.' },
    ),
  ),
})

export const InboxSchema = t.Object({
  object: t.String({ example: 'inbox', description: 'The object type. Always `inbox`.' }),
  id: t.String({
    format: 'uuid',
    example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
    description: 'The ID of the inbox.',
  }),
  name: t.String({
    example: 'Customer Support',
    description:
      'Internal name for the inbox. Recipients do not see it. Falls back to the inbox email address.',
  }),
  email_address: t.String({
    example: 'support@acme.com',
    description: 'The address of the inbox.',
  }),
  domain_id: t.String({
    format: 'uuid',
    example: 'd91cd9bd-1176-453e-8fc1-35364d380206',
    description: 'The ID of the domain that owns the address.',
  }),
  receiving_address: t.Union([
    t.String({
      example: null,
      description: 'The address to forward mail to when forwarding is enabled. `null` otherwise.',
    }),
    t.Null(),
  ]),
  from_name: t.Union([
    t.String({
      example: 'Ada from Support',
      description:
        'The name recipients see when mail is sent from this inbox. `null` when not set.',
    }),
    t.Null(),
  ]),
  unread: t.Integer({
    maximum: 9007199254740991,
    example: 3,
    description: 'The number of unread threads in the Inbox folder.',
  }),
  drafts: t.Integer({
    maximum: 9007199254740991,
    example: 2,
    description: 'The number of unsent drafts.',
  }),
  last_received: t.Union([
    t.Date({
      example: '2026-08-05T14:03:11.229Z',
      description:
        'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2026-08-01T09:12:44.512Z',
    description: 'ISO 8601 timestamp when the inbox was created.',
  }),
  updated_at: t.Date({
    example: '2026-08-03T10:20:05.118Z',
    description: 'ISO 8601 timestamp when the inbox was last updated.',
  }),
})

export const CreateInboxOptionsSchema = t.Object({
  email_address: t.String({
    example: 'support@acme.com',
    description:
      'The inbox email address on one of your domains. The API trims and lowercases it. The part before the `@` is at most 64 characters and contains only letters, numbers, and `. _ % -`. A `+` returns a 422. It cannot start or end with a dot or contain two dots in a row.',
  }),
  name: t.Optional(
    t.String({
      maxLength: 64,
      example: 'Customer Support',
      description:
        'Internal name for the inbox. Recipients do not see it. Max 64 characters. Defaults to `email_address`.',
    }),
  ),
  from_name: t.Optional(
    t.String({
      maxLength: 78,
      example: 'Ada from Support',
      description:
        'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string leaves it unset.',
    }),
  ),
  forwarding: t.Optional(
    t.Boolean({
      description:
        'When `true`, Resend provisions a receiving address so you can receive mail without adding an MX record. The address is returned in `receiving_address`.',
      default: false,
    }),
  ),
})

export const CreateInboxResponseSuccessSchema = t.Object({
  object: t.String({ example: 'inbox', description: 'Type of the response object.' }),
  id: t.String({
    format: 'uuid',
    example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
    description: 'The ID of the inbox.',
  }),
})

export const GetInboxResponseSuccessSchema = InboxSchema

export const ListInboxesResponseSuccessSchema = t.Object({
  object: t.String({ example: 'list', description: 'Type of the response object.' }),
  has_more: t.Boolean({
    example: false,
    description: 'Indicates if there are more results available.',
  }),
  data: t.Array(
    t.Object({
      id: t.String({
        format: 'uuid',
        example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
        description: 'The ID of the inbox.',
      }),
      name: t.Union([
        t.String({
          example: 'Customer Support',
          description: 'Internal name for the inbox. Recipients do not see it.',
        }),
        t.Null(),
      ]),
      email_address: t.String({
        example: 'support@acme.com',
        description: 'The address of the inbox.',
      }),
      from_name: t.Union([
        t.String({
          example: 'Ada from Support',
          description:
            'The name recipients see when mail is sent from this inbox. `null` when not set.',
        }),
        t.Null(),
      ]),
      unread: t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'The number of unread threads in the Inbox folder.',
      }),
      last_received: t.Union([
        t.Date({
          example: '2026-08-05T14:03:11.229Z',
          description:
            'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
        }),
        t.Null(),
      ]),
      created_at: t.Date({
        example: '2026-08-01T09:12:44.512Z',
        description: 'ISO 8601 timestamp when the inbox was created.',
      }),
      updated_at: t.Date({
        example: '2026-08-03T10:20:05.118Z',
        description: 'ISO 8601 timestamp when the inbox was last updated.',
      }),
    }),
    { description: 'Array containing inbox information.' },
  ),
})

export const UpdateInboxOptionsSchema = t.Union([t.Unknown(), t.Unknown()], {
  description: 'Provide at least one of `name` or `from_name`.',
})

export const UpdateInboxResponseSuccessSchema = t.Object({
  object: t.String({ example: 'inbox', description: 'The object type.' }),
  id: t.String({
    format: 'uuid',
    example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
    description: 'The ID of the inbox.',
  }),
})

export const RemoveInboxResponseSuccessSchema = t.Object({
  object: t.String({ example: 'inbox', description: 'The object type.' }),
  id: t.String({
    format: 'uuid',
    example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
    description: 'The ID of the inbox.',
  }),
  deleted: t.Boolean({
    example: true,
    description: 'Indicates whether the inbox was successfully deleted.',
  }),
})

export const InboxAgentSchema = t.Object({
  object: t.String({
    example: 'inbox_agent',
    description: 'The object type. Always `inbox_agent`.',
  }),
  instructions: t.Union([
    t.String({
      example: 'Answer refund questions yourself. Escalate legal threats.',
      description:
        'Instructions the agent follows when it handles the threads of the inbox. Null when no instructions are set.',
    }),
    t.Null(),
  ]),
  tone: t.Union([
    t.Union(
      [
        t.Literal('concise_professional'),
        t.Literal('concise_casual'),
        t.Literal('expanded_professional'),
        t.Literal('expanded_casual'),
        t.Null(),
      ],
      {
        example: 'concise_professional',
        description: 'The tone the agent writes in. Null when no tone is set.',
      },
    ),
    t.Null(),
  ]),
  actions: t.Array(
    t.UnionEnum(
      [
        'draft_reply',
        'forward_thread',
        'add_labels',
        'assign_thread',
        'mark_as_spam',
        'archive',
        'move_to_trash',
      ],
      { default: undefined },
    ),
    {
      example: ['draft_reply', 'add_labels'],
      description:
        'The actions the agent can take, in the order of the enum. Empty when no actions are enabled.',
    },
  ),
})

export const GetInboxAgentResponseSuccessSchema = InboxAgentSchema

export const UpdateInboxAgentOptionsSchema = t.Union([t.Unknown(), t.Unknown(), t.Unknown()], {
  description:
    'At least one of `instructions`, `tone`, or `actions` must be provided. Omitted fields keep their current value.',
})

export const UpdateInboxAgentResponseSuccessSchema = t.Object({
  object: t.String({
    example: 'inbox_agent',
    description: 'The object type. Always `inbox_agent`.',
  }),
  id: t.String({
    format: 'uuid',
    example: 'a1f84a4e-6f2b-4f0a-9c1d-8a2e5b3c7d90',
    description: 'The ID of the inbox agent.',
  }),
})

export const InboxLabelSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34',
    description: 'The ID of the label.',
  }),
  name: t.String({ example: 'Urgent', description: 'The name of the label.' }),
  color: t.String({
    pattern: '^#[0-9A-Fa-f]{6}$',
    example: '#E93D82',
    description: 'The color of the label, as a `#RRGGBB` hex color in uppercase.',
  }),
  created_at: t.Date({
    example: '2026-08-05T14:07:42.881Z',
    description: 'Timestamp when the label was created.',
  }),
})

export const ListInboxLabelsResponseSuccessSchema = t.Object({
  object: t.String({ example: 'list', description: 'Type of the response object.' }),
  data: t.Array(InboxLabelSchema, { description: 'The labels on the inbox, oldest first.' }),
})

export const CreateInboxLabelOptionsSchema = t.Object({
  name: t.String({
    minLength: 1,
    maxLength: 64,
    example: 'Urgent',
    description:
      'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
  }),
  color: t.Optional(
    t.String({
      pattern: '^#[0-9A-Fa-f]{6}$',
      example: '#E93D82',
      description:
        'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
    }),
  ),
})

export const CreateInboxLabelResponseSuccessSchema = t.Object({
  object: t.String({ example: 'inbox_label', description: 'Type of the response object.' }),
  id: t.String({
    format: 'uuid',
    example: '7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34',
    description: 'The ID of the label.',
  }),
})

export const UpdateInboxLabelOptionsSchema = t.Object({
  name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 64,
      example: 'Billing',
      description:
        'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
    }),
  ),
  color: t.Optional(
    t.String({
      pattern: '^#[0-9A-Fa-f]{6}$',
      example: '#F76B15',
      description:
        'A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.',
    }),
  ),
})

export const UpdateInboxLabelResponseSuccessSchema = t.Object({
  object: t.String({ example: 'inbox_label', description: 'Type of the response object.' }),
  id: t.String({
    format: 'uuid',
    example: '7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34',
    description: 'The ID of the updated label.',
  }),
})

export const RemoveInboxLabelResponseSuccessSchema = t.Object({
  object: t.String({ example: 'inbox_label', description: 'Type of the response object.' }),
  id: t.String({
    format: 'uuid',
    example: '7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34',
    description: 'The ID of the removed label.',
  }),
  deleted: t.Boolean({ example: true, description: 'Indicates whether the label was deleted.' }),
})

export const InboxThreadLabelSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34',
    description: 'The ID of the label.',
  }),
  name: t.String({ example: 'Urgent', description: 'The name of the label.' }),
  color: t.String({
    pattern: '^#[0-9A-Fa-f]{6}$',
    example: '#E93D82',
    description: 'The color of the label, as a `#RRGGBB` hex color in uppercase.',
  }),
})

export const InboxThreadSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      example: '4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12',
      description: 'The ID of the thread.',
    }),
    subject: t.Union([
      t.String({ example: 'Refund for order 1041', description: 'The subject of the thread.' }),
      t.Null(),
    ]),
    from: t.Union([
      t.String({
        example: 'ada@example.org',
        description: 'The sender email address. Can include the display name.',
      }),
      t.Null(),
    ]),
    to: t.Array(t.String(), {
      example: ['support@example.com'],
      description:
        'The recipients of the most recent email. For a received email, these are the addresses it was delivered to, not the full `To` header.',
    }),
    cc: t.Array(t.String(), {
      example: [],
      description: 'The CC recipients of the most recent email.',
    }),
    bcc: t.Array(t.String(), {
      example: [],
      description:
        'The BCC recipients of the most recent email. Always empty for a received email.',
    }),
    labels: t.Array(InboxThreadLabelSchema, { description: 'The labels attached to the thread.' }),
    email_count: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of emails in the thread.',
    }),
    has_attachment: t.Boolean({
      example: true,
      description: 'Whether the most recent email in the thread has an attachment.',
    }),
    has_draft: t.Boolean({
      example: false,
      description: 'Whether the thread has an unsent draft.',
    }),
    read: t.Boolean({
      example: false,
      description: 'True only when every email in the thread is read.',
    }),
    received_at: t.Date({
      example: '2026-08-05T14:03:11.229Z',
      description: 'Timestamp when the thread was last active.',
    }),
    folder: t.UnionEnum(['inbox', 'archive', 'spam', 'sent', 'trash'], {
      example: 'inbox',
      description:
        'The folder the thread is in. Every thread is in exactly one folder. `inbox` holds threads with at least one received email. `archive` and `spam` hold threads moved there. `trash` holds threads scheduled for deletion in 30 days. `sent` holds threads whose emails are all outbound, and is assigned automatically.',
      default: undefined,
    }),
  },
  { description: "A thread as it appears in the list of an inbox's threads." },
)

export const InboxThreadSearchResultSchema = t.Intersect([
  InboxThreadSchema,
  t.Object({
    matched_email_id: t.Union([
      t.String({
        format: 'uuid',
        example: 'e8a3f1c6-2b9d-4e5a-a7c4-9d1b6f3e2a80',
        description:
          'The ID of the email in the thread that matched the search. When `query` has words or phrases, it is the most relevant match. Otherwise, it is the newest. It is the same `id` that the list thread emails endpoint returns, so use it as `email_id` with the get, reply and forward endpoints. Null when the search index returns no matched email for the thread.',
      }),
      t.Null(),
    ]),
  }),
])

export const InboxThreadSummarySchema = t.Object(
  {
    object: t.String({ example: 'inbox_thread', description: 'The object type.' }),
    id: t.String({
      format: 'uuid',
      example: '4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12',
      description: 'The ID of the thread.',
    }),
    subject: t.Union([
      t.String({ example: 'Refund for order 1041', description: 'The subject of the thread.' }),
      t.Null(),
    ]),
    folder: t.UnionEnum(['inbox', 'archive', 'spam', 'sent', 'trash'], {
      example: 'inbox',
      description: 'The folder the thread is in.',
      default: undefined,
    }),
    labels: t.Array(InboxThreadLabelSchema, { description: 'The labels attached to the thread.' }),
    read: t.Boolean({
      example: false,
      description: 'True only when every email in the thread is read.',
    }),
  },
  { description: 'The summary of a single thread.' },
)

export const ListInboxThreadsResponseSuccessSchema = t.Object({
  object: t.String({ example: 'list', description: 'Type of the response object.' }),
  has_more: t.Boolean({
    example: true,
    description: 'Indicates if there are more results available.',
  }),
  data: t.Array(InboxThreadSchema, {
    description: 'The matching threads, most recently active first.',
  }),
})

export const SearchInboxThreadsResponseSuccessSchema = t.Object({
  object: t.String({ example: 'list', description: 'Type of the response object.' }),
  has_more: t.Boolean({
    example: true,
    description: 'Indicates if there are more results available.',
  }),
  data: t.Array(InboxThreadSearchResultSchema, {
    description: 'The matching threads, most recently active first.',
  }),
})

export const GetInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export const UpdateInboxThreadOptionsSchema = t.Union([t.Unknown(), t.Unknown()], {
  description:
    'At least one of `read` or `folder` is required. Use the thread labels endpoints to change labels.',
})

export const UpdateInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export const AddInboxThreadLabelsOptionsSchema = t.Object({
  labels: t.Array(t.String({ format: 'uuid' }), {
    minItems: 1,
    maxItems: 10,
    example: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    description:
      'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
  }),
})

export const SetInboxThreadLabelsOptionsSchema = t.Object({
  labels: t.Array(t.String({ format: 'uuid' }), {
    maxItems: 100,
    example: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    description:
      'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
  }),
})

export const InboxThreadLabelListSchema = t.Object({
  object: t.String({ example: 'list', description: 'Type of the response object.' }),
  data: t.Array(InboxThreadLabelSchema, {
    description: 'Every label on the thread after the change.',
  }),
})

export const AddInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export const SetInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export const RemoveInboxThreadLabelResponseSuccessSchema = InboxThreadLabelListSchema

export const RemoveInboxThreadResponseSuccessSchema = t.Object({
  object: t.String({ example: 'inbox_thread', description: 'The object type.' }),
  id: t.String({
    format: 'uuid',
    example: '4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12',
    description: 'The ID of the thread.',
  }),
  deleted: t.Boolean({
    example: true,
    description:
      'True when this call moved the thread to `trash`. False when the thread was already there.',
  }),
})

export const InboxThreadEmailAttachmentSchema = t.Object({
  id: t.String({
    example: '9d4f2b81-6c3a-4e7d-8b12-0a5c6d7e8f90',
    description: 'The ID of the attachment.',
  }),
  filename: t.Union([
    t.String({ example: 'receipt.pdf', description: 'The filename of the attachment.' }),
    t.Null(),
  ]),
  size: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 20841,
      description: 'The size of the attachment in bytes.',
    }),
    t.Null(),
  ]),
})

export const InboxThreadEmailSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60',
    description: 'The ID of the message.',
  }),
  direction: t.UnionEnum(['inbound', 'outbound'], {
    example: 'inbound',
    description:
      'Whether the inbox received the message (`inbound`) or sent it (`outbound`). A message the inbox sent to itself is `inbound`, so a reply to it goes to its sender.',
    default: undefined,
  }),
  from: t.String({
    example: 'Ada Lovelace <ada@example.org>',
    description:
      'Sender email address. Includes the display name when the sender has one, in the format "Name <sender@domain.com>".',
  }),
  to: t.Array(t.String(), {
    example: ['support@acme.com'],
    description:
      'The recipients of the message. For a received message, these are the addresses it was delivered to, not the full `To` header.',
  }),
  cc: t.Array(t.String(), { example: [], description: 'The CC recipients of the message.' }),
  bcc: t.Array(t.String(), {
    example: [],
    description: 'The BCC recipients of the message. Always empty for a received message.',
  }),
  reply_to: t.Array(t.String(), {
    example: ['replies@example.org'],
    description: 'The Reply-To addresses of the message.',
  }),
  subject: t.Union([
    t.String({ example: 'Refund for order 1041', description: 'The subject of the message.' }),
    t.Null(),
  ]),
  message_id: t.Union([
    t.String({
      example: '<1041@example.org>',
      description: 'The Message-ID header of the message.',
    }),
    t.Null(),
  ]),
  html: t.Union([
    t.String({
      example: '<p>Could I get a refund for order 1041?</p>',
      description: 'The HTML body.',
    }),
    t.Null(),
  ]),
  text: t.Union([
    t.String({
      example: 'Could I get a refund for order 1041?',
      description: 'The plain-text body.',
    }),
    t.Null(),
  ]),
  attachments: t.Array(InboxThreadEmailAttachmentSchema, {
    description: 'The attachments of the message.',
  }),
  read: t.Boolean({ example: false, description: 'Whether the message has been read.' }),
  received_at: t.Date({
    example: '2026-08-05T14:03:11.229Z',
    description: 'Timestamp when the inbox received the message, or when the inbox sent it.',
  }),
})

export const ListInboxThreadEmailsResponseSuccessSchema = t.Object({
  object: t.String({ example: 'list', description: 'Type of the response object.' }),
  has_more: t.Boolean({
    example: false,
    description: 'Indicates if there are more results available.',
  }),
  data: t.Array(InboxThreadEmailSchema, {
    description: 'The messages of the thread on this page, oldest first.',
  }),
})

export const GetInboxThreadEmailResponseSuccessSchema = InboxThreadEmailSchema

export const ReplyInboxThreadEmailOptionsSchema = t.Union([t.Unknown(), t.Unknown()], {
  description: 'At least one of `html` or `text` must contain more than whitespace.',
})

export const ReplyInboxThreadEmailResponseSuccessSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71',
    description: 'The ID of the sent email. Use it with the emails endpoints.',
  }),
})

export const ForwardInboxThreadEmailOptionsSchema = t.Object({
  to: t.Union([t.String(), t.Array(t.String(), { minItems: 1, maxItems: 50 })], {
    example: ['colleague@example.org'],
    description:
      'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
  }),
  cc: t.Optional(
    t.Union([t.String(), t.Array(t.String(), { maxItems: 50 }), t.Null()], {
      example: ['billing@acme.com'],
      description:
        'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
    }),
  ),
  bcc: t.Optional(
    t.Union([t.String(), t.Array(t.String(), { maxItems: 50 }), t.Null()], {
      example: ['records@acme.com'],
      description:
        'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
    }),
  ),
  html: t.Optional(
    t.String({
      example: '<p>Flagging this refund request for you.</p>',
      description: 'An HTML note sent above the quoted original.',
    }),
  ),
  text: t.Optional(
    t.String({
      example: 'Flagging this refund request for you.',
      description: 'A plain-text note sent above the quoted original.',
    }),
  ),
  subject: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 2000,
      example: 'Fwd: Refund for order 1041',
      description:
        'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
    }),
  ),
  attachments: t.Optional(
    t.Union([
      t.Array(AttachmentSchema, {
        description:
          'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
      }),
      t.Null(),
    ]),
  ),
  headers: t.Optional(
    t.Union([
      t.Record(t.String(), t.String(), {
        example: { 'X-Ticket-Id': '4821' },
        description:
          'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
      }),
      t.Null(),
    ]),
  ),
})

export const ForwardInboxThreadEmailResponseSuccessSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71',
    description: 'The ID of the sent email. Use it with the emails endpoints.',
  }),
})

export const InboxDraftAttachmentInputSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        example: 'aGVsbG8gZTJl',
        description:
          'The content of the file, encoded in base64. It cannot be empty. Required without `path`.',
      }),
    ),
    path: t.Optional(
      t.String({
        example: 'https://example.com/invoice.pdf',
        description:
          'A URL to download the file from, starting with `http` or `https`. Required without `content`. A file that cannot be downloaded returns a 422, and so does a request whose downloads take more than 20 seconds together.',
      }),
    ),
    filename: t.String({
      minLength: 1,
      example: 'receipt.pdf',
      description: 'The filename of the attachment. A blocked file type returns a 422.',
    }),
    content_type: t.Optional(
      t.String({
        minLength: 1,
        example: 'application/pdf',
        description:
          'The MIME type of the attachment. It must be a valid MIME type, such as `application/pdf`, or the request returns a 422. Required with `content`. With `path`, it defaults to the content type of the downloaded file.',
      }),
    ),
  },
  {
    description:
      'A file to store on a draft. Send either `content` or a `path` URL. Unlike `POST /emails` attachments, a `path` file is downloaded when the request is made, not when the draft is sent, and a draft attachment cannot use `content_id`. When both `content` and `path` are sent, `path` is ignored.',
  },
)

export const InboxDraftAttachmentSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      example: '5c1e9d2a-7b3f-4e8a-9c6d-2f0a1b3c4d5e',
      description: 'The ID of the attachment.',
    }),
    filename: t.String({ example: 'receipt.pdf', description: 'The filename of the attachment.' }),
    content_type: t.String({
      example: 'application/pdf',
      description: 'The MIME type of the attachment.',
    }),
    size: t.Integer({
      maximum: 9007199254740991,
      example: 20841,
      description: 'The size of the attachment in bytes.',
    }),
  },
  { description: 'A file stored on a draft.' },
)

export const InboxDraftSchema = t.Object({
  object: t.String({ example: 'inbox_draft', description: 'The object type.' }),
  id: t.String({
    format: 'uuid',
    example: 'c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32',
    description: 'The ID of the draft.',
  }),
  type: t.UnionEnum(['standalone', 'reply'], {
    example: 'standalone',
    description:
      '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
    default: undefined,
  }),
  to: t.Union([
    t.Array(t.String(), {
      example: ['ada@example.org'],
      description: 'The recipients. `null` or empty when no recipients are set.',
    }),
    t.Null(),
  ]),
  cc: t.Array(t.String(), { example: [], description: 'The CC recipients.' }),
  bcc: t.Array(t.String(), { example: [], description: 'The BCC recipients.' }),
  subject: t.Union([
    t.String({ example: 'Refund for order 1041', description: 'The subject.' }),
    t.Null(),
  ]),
  html: t.Union([
    t.String({ example: '<p>Refund issued for order 1041.</p>', description: 'The HTML body.' }),
    t.Null(),
  ]),
  text: t.Union([
    t.String({
      example: 'Refund issued for order 1041.',
      description: 'The plain text body. A reply draft created without a body has an empty string.',
    }),
    t.Null(),
  ]),
  thread_id: t.Union([
    t.String({
      format: 'uuid',
      example: null,
      description: 'The Thread ID when the draft is a reply. `null` otherwise.',
    }),
    t.Null(),
  ]),
  reply_to_email_id: t.Union([
    t.String({
      format: 'uuid',
      example: null,
      description: 'The Email ID the draft replies to. `null` otherwise.',
    }),
    t.Null(),
  ]),
  email_id: t.Union([
    t.String({
      format: 'uuid',
      example: null,
      description:
        'The ID of the outbound email queued when the draft was sent. `null` until the draft is sent.',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2026-08-05T14:12:04.110Z',
    description: 'Timestamp when the draft was created.',
  }),
  updated_at: t.Date({
    example: '2026-08-05T14:12:04.110Z',
    description: 'Timestamp when the draft was last saved.',
  }),
  attachments: t.Array(InboxDraftAttachmentSchema, {
    description: 'The files stored on the draft.',
  }),
})

export const InboxDraftListItemSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: 'c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32',
    description: 'The ID of the draft.',
  }),
  type: t.UnionEnum(['standalone', 'reply'], {
    example: 'standalone',
    description:
      '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
    default: undefined,
  }),
  to: t.Union([
    t.Array(t.String(), {
      example: ['ada@example.org'],
      description: 'The recipients. `null` or empty when no recipients are set.',
    }),
    t.Null(),
  ]),
  cc: t.Array(t.String(), { example: [], description: 'The CC recipients.' }),
  bcc: t.Array(t.String(), { example: [], description: 'The BCC recipients.' }),
  subject: t.Union([
    t.String({ example: 'Refund for order 1041', description: 'The subject.' }),
    t.Null(),
  ]),
  snippet: t.Union([
    t.String({
      example: 'Refund issued for order 1041.',
      description: 'A short preview of the body.',
    }),
    t.Null(),
  ]),
  thread_id: t.Union([
    t.String({
      format: 'uuid',
      example: null,
      description: 'The Thread ID when the draft is a reply. `null` otherwise.',
    }),
    t.Null(),
  ]),
  reply_to_email_id: t.Union([
    t.String({
      format: 'uuid',
      example: null,
      description: 'The Email ID the draft replies to. `null` otherwise.',
    }),
    t.Null(),
  ]),
  updated_at: t.Date({
    example: '2026-08-05T14:12:04.110Z',
    description: 'Timestamp when the draft was last saved.',
  }),
  attachments: t.Array(InboxDraftAttachmentSchema, {
    description: 'The files stored on the draft.',
  }),
})

export const ListInboxDraftsResponseSuccessSchema = t.Object({
  object: t.String({ example: 'list', description: 'Type of the response object.' }),
  has_more: t.Boolean({
    example: false,
    description: 'Indicates if there are more results available.',
  }),
  data: t.Array(InboxDraftListItemSchema, {
    description: 'The unsent drafts on this page, most recently updated first.',
  }),
})

export const CreateInboxDraftOptionsSchema = t.Object(
  {
    to: t.Optional(
      t.Union([t.String(), t.Array(t.String(), { maxItems: 50 }), t.Null()], {
        example: ['ada@example.org'],
        description:
          'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      }),
    ),
    cc: t.Optional(
      t.Union([t.String(), t.Array(t.String(), { maxItems: 50 }), t.Null()], {
        description:
          'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      }),
    ),
    bcc: t.Optional(
      t.Union([t.String(), t.Array(t.String(), { maxItems: 50 }), t.Null()], {
        description:
          'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      }),
    ),
    subject: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 2000,
          example: 'Refund for order 1041',
          description:
            'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
        }),
        t.Null(),
      ]),
    ),
    html: t.Optional(
      t.Union([
        t.String({
          example: '<p>Refund issued for order 1041.</p>',
          description: 'The HTML body.',
        }),
        t.Null(),
      ]),
    ),
    text: t.Optional(
      t.Union([
        t.String({ example: 'Refund issued for order 1041.', description: 'The plain text body.' }),
        t.Null(),
      ]),
    ),
    attachments: t.Optional(
      t.Union([
        t.Array(InboxDraftAttachmentInputSchema, {
          description:
            'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422.',
        }),
        t.Null(),
      ]),
    ),
    thread_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12',
        description: 'The Thread ID to reply in. Must be sent with `reply_to_email_id`.',
      }),
    ),
    reply_to_email_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60',
        description:
          'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
      }),
    ),
  },
  {
    description:
      'At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. `thread_id` and `reply_to_email_id` must be sent together or not at all.',
  },
)

export const CreateInboxDraftResponseSuccessSchema = t.Object({
  object: t.String({ example: 'inbox_draft', description: 'Type of the response object.' }),
  id: t.String({
    format: 'uuid',
    example: 'c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32',
    description: 'The ID of the draft.',
  }),
})

export const GetInboxDraftResponseSuccessSchema = InboxDraftSchema

export const UpdateInboxDraftOptionsSchema = t.Union(
  [t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()],
  {
    description:
      'Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Omitted fields are left unchanged. Setting `text` or `html` replaces the whole body, so the body part you omit becomes `null`. The merged draft must contain at least one non-empty field, and its combined recipients cannot exceed 50.',
  },
)

export const UpdateInboxDraftResponseSuccessSchema = t.Object({
  object: t.String({
    example: 'inbox_draft',
    description: 'The object type. Always `inbox_draft`.',
  }),
  id: t.String({
    format: 'uuid',
    example: 'c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32',
    description: 'The ID of the draft.',
  }),
})

export const RemoveInboxDraftResponseSuccessSchema = t.Object({
  object: t.String({ example: 'inbox_draft', description: 'The object type.' }),
  id: t.String({
    format: 'uuid',
    example: 'c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32',
    description: 'The ID of the draft.',
  }),
  deleted: t.Literal(true, {
    example: true,
    description: 'Indicates whether the draft was successfully deleted.',
  }),
})

export const SendInboxDraftOptionsSchema = t.Object({
  headers: t.Optional(
    t.Union([
      t.Record(t.String(), t.String(), {
        example: { 'X-Ticket-Id': '4821' },
        description:
          'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
      }),
      t.Null(),
    ]),
  ),
})

export const SendInboxDraftResponseSuccessSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71',
    description: 'The ID of the sent email. Use it with the emails endpoints.',
  }),
})

export const InboxEventSourceSchema = t.UnionEnum(['api', 'dashboard', 'agent', 'system'], {
  example: 'dashboard',
  description: 'What made the change.',
  default: undefined,
})

export const InboxEventEmailAttachmentSchema = t.Object(
  {
    id: t.String({
      example: '2a0c9ce0-3112-4728-976e-47ddcd16a318',
      description: 'The ID of the attachment.',
    }),
    filename: t.Union([
      t.String({ example: 'invoice.pdf', description: 'The filename of the attachment.' }),
      t.Null(),
    ]),
    size: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 48213,
        description: 'The size of the attachment in bytes.',
      }),
      t.Null(),
    ]),
  },
  { description: 'An attachment on an email in an inbox webhook event.' },
)

export const InboxEventEmailSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      example: '4ef9a417-02e9-4d39-ad75-9611e0fcc33c',
      description: 'The ID of the email.',
    }),
    direction: t.UnionEnum(['inbound', 'outbound'], {
      example: 'inbound',
      description: 'Whether the email was received by the inbox or sent from it.',
      default: undefined,
    }),
    from: t.String({
      example: 'Steve Wozniak <steve@acme.com>',
      description: 'The sender, as an address or as `Name <address>`.',
    }),
    to: t.Array(t.String(), {
      example: ['support@acme.com'],
      description: 'The recipients of the email.',
    }),
    cc: t.Array(t.String(), { description: 'The CC recipients of the email.' }),
    bcc: t.Array(t.String(), { description: 'The BCC recipients of the email.' }),
    reply_to: t.Array(t.String(), { description: 'The Reply-To addresses.' }),
    subject: t.Union([
      t.String({ example: 'Question about my invoice', description: 'The subject of the email.' }),
      t.Null(),
    ]),
    message_id: t.Union([
      t.String({
        example: '<CAF7c1f0a2e5d3b@mail.acme.com>',
        description: 'The Message-ID header of the email.',
      }),
      t.Null(),
    ]),
    attachments: t.Array(InboxEventEmailAttachmentSchema, {
      description: 'The attachments on the email.',
    }),
    read: t.Boolean({ example: false, description: 'Whether the email has been read.' }),
    received_at: t.Date({
      example: '2026-09-29T12:00:00.000Z',
      description: 'Timestamp when the email arrived or was sent.',
    }),
  },
  { description: 'The email carried by an inbox webhook event. It has no `html` or `text`.' },
)

export const InboxEventDraftSchema = t.Object(
  {
    object: t.String({
      example: 'inbox_draft',
      description: 'The object type. Always `inbox_draft`.',
    }),
    id: t.String({
      format: 'uuid',
      example: '9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d',
      description: 'The ID of the draft.',
    }),
    type: t.UnionEnum(['standalone', 'reply'], {
      example: 'reply',
      description: '`standalone` for a new conversation, or `reply`.',
      default: undefined,
    }),
    to: t.Union([
      t.Array(t.String(), { example: ['steve@acme.com'], description: 'The recipients.' }),
      t.Null(),
    ]),
    cc: t.Array(t.String(), { description: 'The CC recipients.' }),
    bcc: t.Array(t.String(), { description: 'The BCC recipients.' }),
    subject: t.Union([
      t.String({ example: 'Re: Question about my invoice', description: 'The subject.' }),
      t.Null(),
    ]),
    thread_id: t.Union([
      t.String({
        format: 'uuid',
        example: '7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90',
        description: 'The ID of the thread when this draft is a reply. Null otherwise.',
      }),
      t.Null(),
    ]),
    reply_to_email_id: t.Union([
      t.String({
        format: 'uuid',
        example: '4ef9a417-02e9-4d39-ad75-9611e0fcc33c',
        description: 'The ID of the email this draft replies to. Null otherwise.',
      }),
      t.Null(),
    ]),
    email_id: t.Union([
      t.String({
        format: 'uuid',
        example: null,
        description: 'The ID of the queued outbound email after send. Null until then.',
      }),
      t.Null(),
    ]),
    created_at: t.Date({
      example: '2026-09-29T11:58:00.000Z',
      description: 'Timestamp when the draft was created.',
    }),
    updated_at: t.Date({
      example: '2026-09-29T12:00:00.000Z',
      description: 'Timestamp when the draft was last saved.',
    }),
    attachments: t.Array(InboxDraftAttachmentSchema, {
      description: 'The files stored on the draft.',
    }),
  },
  { description: 'The draft carried by an inbox webhook event. It has no `html` or `text`.' },
)

export const InboxEventDataSchema = t.Object(
  {
    source: InboxEventSourceSchema,
    inbox_id: t.String({
      format: 'uuid',
      example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
      description: 'The ID of the inbox.',
    }),
    inbox: t.Optional(InboxSchema),
  },
  { description: 'The data of an `inbox.created` or `inbox.updated` event.' },
)

export const InboxDeletedEventDataSchema = t.Object(
  {
    source: InboxEventSourceSchema,
    inbox_id: t.String({
      format: 'uuid',
      example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
      description: 'The ID of the inbox.',
    }),
  },
  { description: 'The data of an `inbox.deleted` event.' },
)

export const InboxThreadEmailEventDataSchema = t.Object(
  {
    source: InboxEventSourceSchema,
    inbox_id: t.String({
      format: 'uuid',
      example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
      description: 'The ID of the inbox.',
    }),
    thread_id: t.String({
      format: 'uuid',
      example: '7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90',
      description: 'The ID of the thread.',
    }),
    email_id: t.String({
      format: 'uuid',
      example: '4ef9a417-02e9-4d39-ad75-9611e0fcc33c',
      description: 'The ID of the email.',
    }),
    thread: t.Optional(InboxThreadSummarySchema),
    email: t.Optional(InboxEventEmailSchema),
  },
  {
    description:
      'The data of an `inbox.thread.created`, `inbox.email.received` or `inbox.email.sent` event.',
  },
)

export const InboxThreadFolderUpdatedEventDataSchema = t.Object(
  {
    from: t.UnionEnum(['inbox', 'archive', 'spam', 'trash'], {
      example: 'inbox',
      description: 'The folder the thread was in.',
      default: undefined,
    }),
    to: t.UnionEnum(['inbox', 'archive', 'spam', 'trash'], {
      example: 'archive',
      description: 'The folder the thread moved to.',
      default: undefined,
    }),
    source: InboxEventSourceSchema,
    inbox_id: t.String({
      format: 'uuid',
      example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
      description: 'The ID of the inbox.',
    }),
    thread_id: t.String({
      format: 'uuid',
      example: '7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90',
      description: 'The ID of the thread.',
    }),
    thread: t.Optional(InboxThreadSummarySchema),
  },
  { description: 'The data of an `inbox.thread.folder.updated` event.' },
)

export const InboxThreadAssignedEventDataSchema = t.Object(
  {
    assignee_email: t.Union([
      t.String({
        example: 'ada@acme.com',
        description: 'The email of the member the thread is now assigned to.',
      }),
      t.Null(),
    ]),
    assigned_by_email: t.Union([
      t.String({
        example: 'grace@acme.com',
        description:
          'The email of the member who made the assignment. Null when no member made it.',
      }),
      t.Null(),
    ]),
    previous_assignee_email: t.Union([
      t.String({
        example: null,
        description:
          'The email of the member the thread was assigned to before. Null when it was unassigned.',
      }),
      t.Null(),
    ]),
    source: InboxEventSourceSchema,
    inbox_id: t.String({
      format: 'uuid',
      example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
      description: 'The ID of the inbox.',
    }),
    thread_id: t.String({
      format: 'uuid',
      example: '7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90',
      description: 'The ID of the thread.',
    }),
    thread: t.Optional(InboxThreadSummarySchema),
  },
  { description: 'The data of an `inbox.thread.assigned` event.' },
)

export const InboxThreadUnassignedEventDataSchema = t.Object(
  {
    previous_assignee_email: t.Union([
      t.String({
        example: 'ada@acme.com',
        description: 'The email of the member the thread was assigned to.',
      }),
      t.Null(),
    ]),
    source: InboxEventSourceSchema,
    inbox_id: t.String({
      format: 'uuid',
      example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
      description: 'The ID of the inbox.',
    }),
    thread_id: t.String({
      format: 'uuid',
      example: '7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90',
      description: 'The ID of the thread.',
    }),
    thread: t.Optional(InboxThreadSummarySchema),
  },
  { description: 'The data of an `inbox.thread.unassigned` event.' },
)

export const InboxThreadLabelsUpdatedEventDataSchema = t.Object(
  {
    added: t.Array(InboxThreadLabelSchema, { description: 'The labels applied to the thread.' }),
    removed: t.Array(InboxThreadLabelSchema, {
      description: 'The labels removed from the thread.',
    }),
    source: InboxEventSourceSchema,
    inbox_id: t.String({
      format: 'uuid',
      example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
      description: 'The ID of the inbox.',
    }),
    thread_id: t.String({
      format: 'uuid',
      example: '7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90',
      description: 'The ID of the thread.',
    }),
    thread: t.Optional(InboxThreadSummarySchema),
  },
  {
    description:
      'The data of an `inbox.thread.labels.updated` event. Adding labels fills only `added`. Removing one label fills only `removed`. Setting the labels of a thread can fill both.',
  },
)

export const InboxDraftEventDataSchema = t.Object(
  {
    source: InboxEventSourceSchema,
    inbox_id: t.String({
      format: 'uuid',
      example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
      description: 'The ID of the inbox.',
    }),
    thread_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90',
        description: 'The ID of the thread. Only on reply drafts.',
      }),
    ),
    draft_id: t.String({
      format: 'uuid',
      example: '9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d',
      description: 'The ID of the draft.',
    }),
    thread: t.Optional(InboxThreadSummarySchema),
    draft: t.Optional(InboxEventDraftSchema),
  },
  {
    description:
      'The data of an `inbox.draft.created`, `inbox.draft.updated` or `inbox.draft.deleted` event.',
  },
)

export const InboxDraftSentEventDataSchema = t.Object(
  {
    source: InboxEventSourceSchema,
    inbox_id: t.String({
      format: 'uuid',
      example: 'b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1',
      description: 'The ID of the inbox.',
    }),
    thread_id: t.String({
      format: 'uuid',
      example: '7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90',
      description: 'The ID of the thread.',
    }),
    email_id: t.String({
      format: 'uuid',
      example: '4ef9a417-02e9-4d39-ad75-9611e0fcc33c',
      description: 'The ID of the email.',
    }),
    draft_id: t.String({
      format: 'uuid',
      example: '9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d',
      description: 'The ID of the draft.',
    }),
    thread: t.Optional(InboxThreadSummarySchema),
    email: t.Optional(InboxEventEmailSchema),
    draft: t.Optional(InboxEventDraftSchema),
  },
  { description: 'The data of an `inbox.draft.sent` event.' },
)

export const InboxCreatedEventSchema = t.Object({
  type: t.Literal('inbox.created', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxEventDataSchema,
})

export const InboxUpdatedEventSchema = t.Object({
  type: t.Literal('inbox.updated', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxEventDataSchema,
})

export const InboxDeletedEventSchema = t.Object({
  type: t.Literal('inbox.deleted', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxDeletedEventDataSchema,
})

export const InboxThreadCreatedEventSchema = t.Object({
  type: t.Literal('inbox.thread.created', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxThreadEmailEventDataSchema,
})

export const InboxEmailReceivedEventSchema = t.Object({
  type: t.Literal('inbox.email.received', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxThreadEmailEventDataSchema,
})

export const InboxEmailSentEventSchema = t.Object({
  type: t.Literal('inbox.email.sent', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxThreadEmailEventDataSchema,
})

export const InboxThreadFolderUpdatedEventSchema = t.Object({
  type: t.Literal('inbox.thread.folder.updated', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxThreadFolderUpdatedEventDataSchema,
})

export const InboxThreadAssignedEventSchema = t.Object({
  type: t.Literal('inbox.thread.assigned', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxThreadAssignedEventDataSchema,
})

export const InboxThreadUnassignedEventSchema = t.Object({
  type: t.Literal('inbox.thread.unassigned', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxThreadUnassignedEventDataSchema,
})

export const InboxThreadLabelsUpdatedEventSchema = t.Object({
  type: t.Literal('inbox.thread.labels.updated', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxThreadLabelsUpdatedEventDataSchema,
})

export const InboxDraftCreatedEventSchema = t.Object({
  type: t.Literal('inbox.draft.created', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxDraftEventDataSchema,
})

export const InboxDraftUpdatedEventSchema = t.Object({
  type: t.Literal('inbox.draft.updated', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxDraftEventDataSchema,
})

export const InboxDraftSentEventSchema = t.Object({
  type: t.Literal('inbox.draft.sent', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxDraftSentEventDataSchema,
})

export const InboxDraftDeletedEventSchema = t.Object({
  type: t.Literal('inbox.draft.deleted', { description: 'The event type.' }),
  created_at: t.Date({
    example: '2026-09-29T12:00:00.000Z',
    description: 'Timestamp when the event was emitted.',
  }),
  data: InboxDraftEventDataSchema,
})
