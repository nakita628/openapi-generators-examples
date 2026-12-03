import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EmailTemplateInputSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The id of the published email template.' }),
  variables: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Number])).annotate({
      description: 'Template variables object with key/value pairs.',
      jsonSchemaExamples: [{ variableName: 'Sign up now', variableName2: 123 }],
    }),
  ),
})

export type EmailTemplateInput = Schema.Schema.Type<typeof EmailTemplateInputSchema>

export const AttachmentSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.instanceOf(File).annotate({ description: 'Content of an attached file.' }),
  ),
  filename: Schema.optionalKey(Schema.String.annotate({ description: 'Name of attached file.' })),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path where the attachment file is hosted' }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional content type for the attachment, if not set it will be derived from the filename property',
    }),
  ),
  content_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Content ID for embedding inline images using cid references (e.g., cid:image001).',
    }),
  ),
})

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const TagSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the email tag. It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the email tag.It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
    }),
  ),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const SendEmailRequestSchema = Schema.Struct({
  from: Schema.String.annotate({
    description:
      'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
  }),
  to: Schema.Union([
    Schema.String,
    Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ]).annotate({
    description:
      'Recipient email address. For multiple addresses, send as an array of strings. Max 50.',
  }),
  subject: Schema.String.annotate({ description: 'Email subject.' }),
  bcc: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
      description:
        'Bcc recipient email address. For multiple addresses, send as an array of strings.',
    }),
  ),
  cc: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
      description:
        'Cc recipient email address. For multiple addresses, send as an array of strings.',
    }),
  ),
  reply_to: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
      description: 'Reply-to email address. For multiple addresses, send as an array of strings.',
    }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTML version of the message.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plain text version of the message.' }),
  ),
  template: Schema.optionalKey(
    (() => {
      const M0 = EmailTemplateInputSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Use a published template to send the email. If provided, do not include html or text.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  headers: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Custom headers to add to the email.' }),
  ),
  scheduled_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
    }),
  ),
  attachments: Schema.optionalKey(Schema.Array(AttachmentSchema)),
  tags: Schema.optionalKey(Schema.Array(TagSchema)),
  topic_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The topic ID to scope the email to. If the recipient is a contact and opted-in to the topic, the email is sent. If opted-out, the email is not sent. If the recipient is not a contact, the email is sent if the topic's default subscription is opt_in.",
    }),
  ),
})

export type SendEmailRequest = Schema.Schema.Type<typeof SendEmailRequestSchema>

export const SendEmailResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the sent email.' })),
})

export type SendEmailResponse = Schema.Schema.Type<typeof SendEmailResponseSchema>

export const UpdateEmailOptionsSchema = Schema.Struct({
  scheduled_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
    }),
  ),
})

export type UpdateEmailOptions = Schema.Schema.Type<typeof UpdateEmailOptionsSchema>

export const ShareEmailOptionsSchema = Schema.Struct({
  expires_in: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
    }),
  ),
})

export type ShareEmailOptions = Schema.Schema.Type<typeof ShareEmailOptionsSchema>

export const ShareEmailResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['email'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the email.',
      jsonSchemaExamples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The shareable link, valid until it expires.',
      jsonSchemaExamples: ['https://resend.com/shared?token=eyJhbGciOiJIUzI1NiJ9...'],
    }),
  ),
})

export type ShareEmailResponse = Schema.Schema.Type<typeof ShareEmailResponseSchema>

export const EmailSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['email'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the email.',
      jsonSchemaExamples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
    }),
  ),
  message_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Message-ID header value of the email.',
      jsonSchemaExamples: ['<202301010000.4ef9a417@email.example.com>'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'The email addresses of the recipients.' }),
    ).annotate({ jsonSchemaExamples: [['delivered@resend.dev']] }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the sender.',
      jsonSchemaExamples: ['Acme <onboarding@resend.dev>'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the email was created.',
      jsonSchemaExamples: ['2023-04-03 22:13:42.674981+00'],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subject line of the email.',
      jsonSchemaExamples: ['Hello World'],
    }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTML body of the email.',
      jsonSchemaExamples: ['Congrats on sending your <strong>first email</strong>!'],
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plain text body of the email.' }),
  ),
  bcc: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The email addresses of the blind carbon copy recipients.',
    }),
  ),
  cc: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The email addresses of the carbon copy recipients.',
    }),
  ),
  reply_to: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The email addresses to which replies should be sent.',
    }),
  ),
  last_event: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The status of the email.', jsonSchemaExamples: ['delivered'] }),
  ),
})

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const ListEmailsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(EmailSchema).annotate({ description: 'Array containing email information.' }),
  ),
})

export type ListEmailsResponse = Schema.Schema.Type<typeof ListEmailsResponseSchema>

export const EmailMetricsDataRowSchema = Schema.StructWithRest(
  Schema.Struct({
    period: Schema.optionalKey(
      Schema.String.annotate({ description: 'Present when `period` is in `dimensions`.' }),
    ),
    domain_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Present when `domain` is in `dimensions`.',
      }),
    ),
    domain_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Present when `domain` is in `dimensions`.' }),
    ),
    email_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Present when `email` is in `dimensions`.',
      }),
    ),
    broadcast_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Present when `broadcast` is in `dimensions`.',
      }),
    ),
    broadcast_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Present when `broadcast` is in `dimensions`.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'period',
            'domain_id',
            'domain_name',
            'email_id',
            'broadcast_id',
            'broadcast_name',
          ].includes(key) || Schema.is(Schema.toEncoded(Schema.Number))(value),
      ),
    ),
  )
  .annotate({
    description:
      'A single breakdown row. Which dimension fields are present depends on the requested `dimensions`; which metric fields are present depends on the requested `metrics`.',
  })

export type EmailMetricsDataRow = Schema.Schema.Type<typeof EmailMetricsDataRowSchema>

export const GetEmailsMetricsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['metrics'],
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start of the requested date range, as an ISO 8601 datetime.',
      jsonSchemaExamples: ['2026-07-01T00:00:00.000Z'],
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end of the requested date range, as an ISO 8601 datetime.',
      jsonSchemaExamples: ['2026-07-08T00:00:00.000Z'],
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The metrics included in the response.' }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(Schema.Literals(['period', 'domain', 'email', 'broadcast'])).annotate({
      description: 'The dimensions the response is broken down by.',
    }),
  ),
  granularity: Schema.optionalKey(
    Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).annotate({
      description: 'The bucket size used when `period` is in `dimensions`.',
    }),
  ),
  totals: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description: 'The requested metrics, totaled over the whole date range.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(EmailMetricsDataRowSchema).annotate({
      description:
        'One row per unique combination of the requested `dimensions`. Omitted when `dimensions` is empty.',
    }),
  ),
})

export type GetEmailsMetricsResponse = Schema.Schema.Type<typeof GetEmailsMetricsResponseSchema>

export const GetUsageResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['usage'] }),
  ),
  emails: Schema.optionalKey(
    Schema.Struct({
      daily: Schema.optionalKey(
        Schema.Struct({
          used: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Emails sent and received in the current day.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The daily plan limit, or `null` when the account has a monthly sending subscription.',
            }),
          ),
          sent: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Emails sent today.' }),
          ),
          received: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Emails received today.' }),
          ),
          resets_at: Schema.optionalKey(
            Schema.String.annotate({
              description: 'When the daily counter resets, as an ISO 8601 datetime.',
            }),
          ),
        }),
      ),
      monthly: Schema.optionalKey(
        Schema.Struct({
          used: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Emails sent and received in the current billing period.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The monthly plan limit.',
            }),
          ),
          sent: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Emails sent this billing period.',
            }),
          ),
          received: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Emails received this billing period.',
            }),
          ),
          resets_at: Schema.optionalKey(
            Schema.String.annotate({
              description: 'When the monthly counter resets, as an ISO 8601 datetime.',
            }),
          ),
        }),
      ),
    }),
  ),
  contacts: Schema.optionalKey(
    Schema.Struct({
      used: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Contacts currently stored.' }),
      ),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'The plan limit.' }),
      ),
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Struct({
      used: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Segments currently created.',
        }),
      ),
      limit: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'The plan limit, or `null` when the account has a contacts subscription.',
        }),
      ),
    }),
  ),
  broadcasts: Schema.optionalKey(
    Schema.Struct({
      used: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Broadcasts sent.' }),
      ),
      limit: Schema.optionalKey(
        Schema.Null.annotate({ description: "Always `null`; broadcasts aren't limited." }),
      ),
    }),
  ),
  ai_credits: Schema.optionalKey(
    Schema.Struct({
      used: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'AI credits consumed in the current period.',
        }),
      ),
      limit: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'The plan limit, or `null` when unlimited.',
        }),
      ),
      next_increase_at: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'When the AI credit balance next increases, as an ISO 8601 datetime, or `null` when unknown.',
        }),
      ),
    }),
  ),
  automation_runs: Schema.optionalKey(
    Schema.Struct({
      used: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Automation runs in the current billing period.',
        }),
      ),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'The plan limit.' }),
      ),
      resets_at: Schema.optionalKey(
        Schema.String.annotate({
          description: 'When the counter resets, as an ISO 8601 datetime.',
        }),
      ),
    }),
  ),
  domains: Schema.optionalKey(
    Schema.Struct({
      used: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Domains currently added.' }),
      ),
      limit: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'The plan limit, or `null` when unlimited.',
        }),
      ),
    }),
  ),
  rate_limit: Schema.optionalKey(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of requests allowed per `duration`.',
        }),
      ),
      duration: Schema.optionalKey(
        Schema.String.annotate({ description: "The rate-limit window, e.g. `'1000ms'`." }),
      ),
    }),
  ),
})

export type GetUsageResponseSuccess = Schema.Schema.Type<typeof GetUsageResponseSuccessSchema>

export const CreateBatchEmailsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the sent email.' }),
        ),
      }),
    ),
  ),
})

export type CreateBatchEmailsResponse = Schema.Schema.Type<typeof CreateBatchEmailsResponseSchema>

export const DomainCapabilitiesSchema = Schema.Struct({
  sending: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Enable or disable sending emails from this domain.',
    }),
  ),
  receiving: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Enable or disable receiving emails to this domain.',
    }),
  ),
}).annotate({
  description:
    'Configure the domain capabilities for sending and receiving emails. At least one capability must be enabled.',
})

export type DomainCapabilities = Schema.Schema.Type<typeof DomainCapabilitiesSchema>

export const CreateDomainRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the domain you want to create.' }),
  region: Schema.Literals(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('us-east-1')))
    .annotate({
      description:
        'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
    }),
  custom_return_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
    }),
  ),
  open_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Track the open rate of each email.' }),
  ),
  click_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Track clicks within the body of each HTML email.' }),
  ),
  tls: Schema.Literals(['opportunistic', 'enforced'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('opportunistic')))
    .annotate({
      description:
        "TLS mode. Opportunistic attempts secure connection but falls back to unencrypted. Enforced requires TLS or email won't be sent.",
    }),
  capabilities: Schema.optionalKey(DomainCapabilitiesSchema),
  tracking_subdomain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subdomain to use for click and open tracking.' }),
  ),
})

export type CreateDomainRequest = Schema.Schema.Type<typeof CreateDomainRequestSchema>

export const DomainRecordSchema = Schema.Struct({
  record: Schema.optionalKey(
    Schema.Literals(['SPF', 'DKIM', 'Receiving', 'Tracking', 'TrackingCAA']).annotate({
      description:
        'The type of record (SPF for sending, DKIM for sending, Receiving for inbound emails, Tracking & TrackingCAA for click and open tracking).',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the DNS record.' })),
  type: Schema.optionalKey(
    Schema.Literals(['MX', 'TXT', 'CNAME', 'CAA']).annotate({
      description: 'The DNS record type.',
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time to live for the record.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'verified', 'failed', 'temporary_failure', 'not_started']).annotate(
      { description: 'The status of the record.' },
    ),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the record.' })),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The priority of the record (only applicable for MX records).',
    }),
  ),
})

export type DomainRecord = Schema.Schema.Type<typeof DomainRecordSchema>

export const CreateDomainResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the domain.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the domain.' })),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the domain was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'pending',
      'verified',
      'failed',
      'not_started',
      'partially_verified',
      'partially_failed',
    ]).annotate({ description: 'The status of the domain.' }),
  ),
  capabilities: Schema.optionalKey(DomainCapabilitiesSchema),
  records: Schema.optionalKey(Schema.Array(DomainRecordSchema)),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'The region where the domain is hosted.' }),
  ),
  open_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether open tracking is enabled for this domain.' }),
  ),
  click_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether click tracking is enabled for this domain.' }),
  ),
  tracking_subdomain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subdomain used for click and open tracking.' }),
  ),
})

export type CreateDomainResponse = Schema.Schema.Type<typeof CreateDomainResponseSchema>

export const UpdateDomainOptionsSchema = Schema.Struct({
  open_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Track the open rate of each email.' }),
  ),
  click_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Track clicks within the body of each HTML email.' }),
  ),
  tls: Schema.Literals(['opportunistic', 'enforced'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('opportunistic')))
    .annotate({ description: 'enforced | opportunistic.' }),
  capabilities: Schema.optionalKey(DomainCapabilitiesSchema),
  tracking_subdomain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subdomain to use for click and open tracking.' }),
  ),
})

export type UpdateDomainOptions = Schema.Schema.Type<typeof UpdateDomainOptionsSchema>

export const DomainSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['domain'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the domain.',
      jsonSchemaExamples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the domain.',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'pending',
      'verified',
      'failed',
      'not_started',
      'partially_verified',
      'partially_failed',
    ]).annotate({ description: 'The status of the domain.', jsonSchemaExamples: ['not_started'] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the domain was created.',
      jsonSchemaExamples: ['2023-04-26 20:21:26.347412+00'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The region where the domain is hosted.',
      jsonSchemaExamples: ['us-east-1'],
    }),
  ),
  open_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether open tracking is enabled for this domain.' }),
  ),
  click_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether click tracking is enabled for this domain.' }),
  ),
  tracking_subdomain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subdomain used for click and open tracking.' }),
  ),
  capabilities: Schema.optionalKey(DomainCapabilitiesSchema),
  records: Schema.optionalKey(Schema.Array(DomainRecordSchema)),
})

export type Domain = Schema.Schema.Type<typeof DomainSchema>

export const EnableForgeRequestSchema = Schema.Struct({
  custom_return_path: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/),
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 63, {
        expected: 'a string of at most 63 characters',
      }),
    ).annotate({
      description:
        "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
    }),
  ),
})

export type EnableForgeRequest = Schema.Schema.Type<typeof EnableForgeRequestSchema>

export const VerifyDomainOptionsSchema = Schema.Struct({
  scope: Schema.optionalKey(
    Schema.Array(Schema.Literal('forge')).annotate({
      description:
        'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
    }),
  ),
})

export type VerifyDomainOptions = Schema.Schema.Type<typeof VerifyDomainOptionsSchema>

export const CreateDomainClaimRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the domain you want to claim.' }),
  region: Schema.Literals(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('us-east-1')))
    .annotate({
      description:
        'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
    }),
  custom_return_path: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('send')),
  ).annotate({
    description:
      "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
  }),
  open_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Track the open rate of each email.' }),
  ),
  click_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Track clicks within the body of each HTML email.' }),
  ),
  tracking_subdomain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subdomain to use for click and open tracking.' }),
  ),
})

export type CreateDomainClaimRequest = Schema.Schema.Type<typeof CreateDomainClaimRequestSchema>

export const DomainClaimRecordSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('TXT').annotate({
      description: 'The DNS record type. Always TXT for domain claims.',
      jsonSchemaExamples: ['TXT'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the DNS record (the domain being claimed).',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the TXT record.',
      jsonSchemaExamples: ['resend-domain-verification=abc123'],
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time to live for the record.',
      jsonSchemaExamples: ['Auto'],
    }),
  ),
}).annotate({
  description: 'The TXT record to add to your DNS to prove ownership of the claimed domain.',
})

export type DomainClaimRecord = Schema.Schema.Type<typeof DomainClaimRecordSchema>

export const DomainClaimSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['domain_claim'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the claim.',
      jsonSchemaExamples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the domain being claimed.',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'pending',
      'verified',
      'completed',
      'blocked',
      'expired',
      'superseded',
      'canceled',
      'failed',
    ]).annotate({ description: 'The status of the claim.', jsonSchemaExamples: ['pending'] }),
  ),
  domain_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the placeholder domain created for the claim.',
      jsonSchemaExamples: ['a1b2c3d4-1176-453e-8fc1-35364d380206'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1']),
    ).annotate({
      description: 'The region where the claimed domain will send from.',
      jsonSchemaExamples: ['us-east-1'],
    }),
  ),
  record: Schema.optionalKey(DomainClaimRecordSchema),
  blocked_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['grace_period', 'recent_owner_activity', 'pending_scheduled_emails']),
    ).annotate({
      description: 'Why the claim is currently blocked, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  failure_reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Why the claim failed, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the claim was created.',
      jsonSchemaExamples: ['2023-04-26 20:21:26.347412+00'],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the claim expires if not verified.',
      jsonSchemaExamples: ['2023-05-03 20:21:26.347412+00'],
    }),
  ),
})

export type DomainClaim = Schema.Schema.Type<typeof DomainClaimSchema>

export const VerifyDomainResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['domain'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the domain.',
      jsonSchemaExamples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    }),
  ),
})

export type VerifyDomainResponse = Schema.Schema.Type<typeof VerifyDomainResponseSchema>

export const ListDomainsItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the domain.',
      jsonSchemaExamples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the domain.',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'pending',
      'verified',
      'failed',
      'not_started',
      'partially_verified',
      'partially_failed',
    ]).annotate({ description: 'The status of the domain.', jsonSchemaExamples: ['not_started'] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the domain was created.',
      jsonSchemaExamples: ['2023-04-26 20:21:26.347412+00'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The region where the domain is hosted.',
      jsonSchemaExamples: ['us-east-1'],
    }),
  ),
  open_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether open tracking is enabled for this domain.' }),
  ),
  click_tracking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether click tracking is enabled for this domain.' }),
  ),
  capabilities: Schema.optionalKey(DomainCapabilitiesSchema),
})

export type ListDomainsItem = Schema.Schema.Type<typeof ListDomainsItemSchema>

export const ListDomainsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(Schema.Array(ListDomainsItemSchema)),
})

export type ListDomainsResponse = Schema.Schema.Type<typeof ListDomainsResponseSchema>

export const UpdateDomainResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the updated domain.',
      jsonSchemaExamples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type representing the updated domain.',
      jsonSchemaExamples: ['domain'],
    }),
  ),
})

export type UpdateDomainResponseSuccess = Schema.Schema.Type<
  typeof UpdateDomainResponseSuccessSchema
>

export const DeleteDomainResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['domain'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the domain.',
      jsonSchemaExamples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the domain was deleted successfully.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type DeleteDomainResponse = Schema.Schema.Type<typeof DeleteDomainResponseSchema>

export const CreateApiKeyRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The API key name.' }),
  permission: Schema.optionalKey(
    Schema.Literals(['full_access', 'sending_access']).annotate({
      description:
        'The API key can have full access to Resend’s API or be only restricted to send emails. * full_access - Can create, delete, get, and update any resource. * sending_access - Can only send emails.',
    }),
  ),
  domain_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Restrict an API key to send emails only from a specific domain. Only used when the permission is sending_access.',
    }),
  ),
})

export type CreateApiKeyRequest = Schema.Schema.Type<typeof CreateApiKeyRequestSchema>

export const CreateApiKeyResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the API key.' })),
  token: Schema.optionalKey(Schema.String.annotate({ description: 'The token of the API key.' })),
})

export type CreateApiKeyResponse = Schema.Schema.Type<typeof CreateApiKeyResponseSchema>

export const ApiKeySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the API key.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the API key.' })),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the API key was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  last_used_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the API key was last used.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
})

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const ListApiKeysResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(Schema.Array(ApiKeySchema)),
})

export type ListApiKeysResponse = Schema.Schema.Type<typeof ListApiKeysResponseSchema>

export const OAuthGrantSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the OAuth grant.' })),
  client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the OAuth client the grant was issued to.' }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The scopes granted to the OAuth client.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the OAuth grant was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  revoked_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the OAuth grant was revoked, or null if it is still active.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  revoked_reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The reason the OAuth grant was revoked, or null if it is still active.',
    }),
  ),
  client: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the OAuth client.' }),
      ),
      logo_uri: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The URL of the OAuth client's logo.",
        }),
      ),
    }).annotate({ description: 'The OAuth client the grant was issued to.' }),
  ),
})

export type OAuthGrant = Schema.Schema.Type<typeof OAuthGrantSchema>

export const ListOAuthGrantsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(Schema.Array(OAuthGrantSchema)),
})

export type ListOAuthGrantsResponse = Schema.Schema.Type<typeof ListOAuthGrantsResponseSchema>

export const RevokeOAuthGrantResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['oauth_grant'],
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the OAuth grant.' })),
  revoked_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time the OAuth grant was revoked.',
      jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
    }),
  ),
  revoked_reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason the OAuth grant was revoked.' }),
  ),
})

export type RevokeOAuthGrantResponse = Schema.Schema.Type<typeof RevokeOAuthGrantResponseSchema>

export const DeleteApiKeyResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['api_key'] }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the API key.' })),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the API key was successfully deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type DeleteApiKeyResponse = Schema.Schema.Type<typeof DeleteApiKeyResponseSchema>

export const UpdateApiKeyRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The API key name.' }),
})

export type UpdateApiKeyRequest = Schema.Schema.Type<typeof UpdateApiKeyRequestSchema>

export const UpdateApiKeyResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['api_key'] }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the API key.' })),
})

export type UpdateApiKeyResponse = Schema.Schema.Type<typeof UpdateApiKeyResponseSchema>

export const CreateAudienceOptionsSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the audience you want to create.' }),
}).annotate({ jsonSchemaDeprecated: true })

export type CreateAudienceOptions = Schema.Schema.Type<typeof CreateAudienceOptionsSchema>

export const CreateAudienceResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the audience.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object of the audience.',
      jsonSchemaExamples: ['audience'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the audience.',
      jsonSchemaExamples: ['Registered Users'],
    }),
  ),
}).annotate({ jsonSchemaDeprecated: true })

export type CreateAudienceResponseSuccess = Schema.Schema.Type<
  typeof CreateAudienceResponseSuccessSchema
>

export const GetAudienceResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the audience.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object of the audience.',
      jsonSchemaExamples: ['audience'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the audience.',
      jsonSchemaExamples: ['Registered Users'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date that the object was created.',
      jsonSchemaExamples: ['2023-10-06 22:59:55.977+00'],
    }),
  ),
}).annotate({ jsonSchemaDeprecated: true })

export type GetAudienceResponseSuccess = Schema.Schema.Type<typeof GetAudienceResponseSuccessSchema>

export const RemoveAudienceResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the audience.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object of the audience.',
      jsonSchemaExamples: ['audience'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The deleted attribute indicates that the corresponding audience has been deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ jsonSchemaDeprecated: true })

export type RemoveAudienceResponseSuccess = Schema.Schema.Type<
  typeof RemoveAudienceResponseSuccessSchema
>

export const ListAudiencesResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique identifier for the audience.',
            jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of the audience.',
            jsonSchemaExamples: ['Registered Users'],
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp indicating when the audience was created.',
            jsonSchemaExamples: ['2023-10-06 22:59:55.977+00'],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing audience information.' }),
  ),
}).annotate({ jsonSchemaDeprecated: true })

export type ListAudiencesResponseSuccess = Schema.Schema.Type<
  typeof ListAudiencesResponseSuccessSchema
>

export const CreateContactOptionsSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'Email address of the contact.',
    jsonSchemaExamples: ['steve.wozniak@gmail.com'],
  }),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'First name of the contact.',
      jsonSchemaExamples: ['Steve'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last name of the contact.',
      jsonSchemaExamples: ['Wozniak'],
    }),
  ),
  unsubscribed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
      jsonSchemaExamples: [false],
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.NullOr(Schema.Union([Schema.String, Schema.Number])),
    ).annotate({ description: 'A map of custom property keys and values to create.' }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ description: 'The segment ID' })),
      }),
    ).annotate({ description: 'Array of segment IDs to add the contact to.' }),
  ),
  topics: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ description: 'The topic ID.' })),
        subscription: Schema.optionalKey(
          Schema.Literals(['opt_in', 'opt_out']).annotate({
            description: 'The subscription status for this topic.',
          }),
        ),
      }),
    ).annotate({ description: 'Array of topic subscriptions for the contact.' }),
  ),
  audience_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the audience to which the contact belongs.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type CreateContactOptions = Schema.Schema.Type<typeof CreateContactOptionsSchema>

export const CreateContactResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['contact'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the created contact.',
      jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
    }),
  ),
})

export type CreateContactResponseSuccess = Schema.Schema.Type<
  typeof CreateContactResponseSuccessSchema
>

export const GetContactResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['contact'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the contact.',
      jsonSchemaExamples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address of the contact.',
      jsonSchemaExamples: ['steve.wozniak@gmail.com'],
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'First name of the contact.',
      jsonSchemaExamples: ['Steve'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Last name of the contact.',
      jsonSchemaExamples: ['Wozniak'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the contact was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  unsubscribed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the contact is unsubscribed.',
      jsonSchemaExamples: [false],
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'A map of custom property keys and values.' }),
  ),
})

export type GetContactResponseSuccess = Schema.Schema.Type<typeof GetContactResponseSuccessSchema>

export const UpdateContactOptionsSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address of the contact.',
      jsonSchemaExamples: ['steve.wozniak@gmail.com'],
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'First name of the contact.',
      jsonSchemaExamples: ['Steve'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last name of the contact.',
      jsonSchemaExamples: ['Wozniak'],
    }),
  ),
  unsubscribed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
      jsonSchemaExamples: [false],
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.NullOr(Schema.Union([Schema.String, Schema.Number, Schema.Boolean])),
    ).annotate({ description: 'A map of custom property keys and values to update.' }),
  ),
})

export type UpdateContactOptions = Schema.Schema.Type<typeof UpdateContactOptionsSchema>

export const UpdateContactResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['contact'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the updated contact.',
      jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
    }),
  ),
})

export type UpdateContactResponseSuccess = Schema.Schema.Type<
  typeof UpdateContactResponseSuccessSchema
>

export const RemoveContactResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['contact'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the removed contact.',
      jsonSchemaExamples: ['520784e2-887d-4c25-b53c-4ad46ad38100'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the contact was successfully deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type RemoveContactResponseSuccess = Schema.Schema.Type<
  typeof RemoveContactResponseSuccessSchema
>

export const ListContactsResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique identifier for the contact.',
            jsonSchemaExamples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Email address of the contact.',
            jsonSchemaExamples: ['steve.wozniak@gmail.com'],
          }),
        ),
        first_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'First name of the contact.',
            jsonSchemaExamples: ['Steve'],
          }),
        ),
        last_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Last name of the contact.',
            jsonSchemaExamples: ['Wozniak'],
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp indicating when the contact was created.',
            jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
          }),
        ),
        unsubscribed: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Indicates if the contact is unsubscribed.',
            jsonSchemaExamples: [false],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing contact information.' }),
  ),
})

export type ListContactsResponseSuccess = Schema.Schema.Type<
  typeof ListContactsResponseSuccessSchema
>

export const CreateContactImportOptionsSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({
    description: 'CSV file to import. Maximum size is 50MB.',
  }),
  column_map: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`.',
      jsonSchemaExamples: [
        '{"email":"Email","first_name":"First Name","last_name":"Last Name","unsubscribed":"Unsubscribed","properties":{"plan":{"column":"Plan","type":"string"}}}',
      ],
    }),
  ),
  on_conflict: Schema.Literals(['upsert', 'skip'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('skip')))
    .annotate({
      description: 'Strategy to use when an imported contact already exists.',
      jsonSchemaExamples: ['skip'],
    }),
  segments: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON-encoded array of segments to add imported contacts to.',
      jsonSchemaExamples: ['[{"id":"78261eea-8f8b-4381-83c6-79fa7120f1cf"}]'],
    }),
  ),
  topics: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`.',
      jsonSchemaExamples: [
        '[{"id":"b6d24b8e-af0b-4c3c-be0c-359bbd97381e","subscription":"opt_in"}]',
      ],
    }),
  ),
})

export type CreateContactImportOptions = Schema.Schema.Type<typeof CreateContactImportOptionsSchema>

export const CreateContactImportResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['contact_import'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the created contact import.',
      jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
    }),
  ),
})

export type CreateContactImportResponseSuccess = Schema.Schema.Type<
  typeof CreateContactImportResponseSuccessSchema
>

export const ContactImportCountsSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of rows processed by the import.',
      jsonSchemaExamples: [100],
    }),
  ),
  created: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of contacts created by the import.',
      jsonSchemaExamples: [80],
    }),
  ),
  updated: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of contacts updated by the import.',
      jsonSchemaExamples: [10],
    }),
  ),
  skipped: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of rows skipped by the import.',
      jsonSchemaExamples: [5],
    }),
  ),
  failed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of rows that failed during the import.',
      jsonSchemaExamples: [5],
    }),
  ),
})

export type ContactImportCounts = Schema.Schema.Type<typeof ContactImportCountsSchema>

export const ContactImportSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['contact_import'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the contact import.',
      jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['queued', 'in_progress', 'completed', 'failed']).annotate({
      description: 'Current status of the contact import.',
      jsonSchemaExamples: ['completed'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the contact import was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timestamp indicating when the contact import completed.',
      jsonSchemaExamples: ['2023-10-06 23:50:56.678+00'],
    }),
  ),
  counts: Schema.optionalKey(ContactImportCountsSchema),
})

export type ContactImport = Schema.Schema.Type<typeof ContactImportSchema>

export const GetContactImportResponseSuccessSchema = ContactImportSchema

export type GetContactImportResponseSuccess = Schema.Schema.Type<
  typeof GetContactImportResponseSuccessSchema
>

export const ListContactImportsResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ContactImportSchema).annotate({
      description: 'Array containing contact imports.',
    }),
  ),
})

export type ListContactImportsResponseSuccess = Schema.Schema.Type<
  typeof ListContactImportsResponseSuccessSchema
>

export const CreateBroadcastOptionsSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the broadcast.' })),
  segment_id: Schema.String.annotate({
    description: 'Unique identifier of the segment this broadcast will be sent to.',
  }),
  audience_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
      jsonSchemaDeprecated: true,
    }),
  ),
  from: Schema.String.annotate({ description: 'The email address of the sender.' }),
  subject: Schema.String.annotate({ description: 'The subject line of the email.' }),
  reply_to: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The email addresses to which replies should be sent.',
    }),
  ),
  preview_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The preview text of the email.',
      jsonSchemaExamples: ['Here are our announcements'],
    }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTML version of the message.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plain text version of the message.' }),
  ),
  topic_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The topic ID that the broadcast will be scoped to.' }),
  ),
  send: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to send the broadcast immediately or keep it as a draft.\n',
    }),
  ),
  scheduled_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Schedule time to send the broadcast. Can only be used if `send` is true.\n',
    }),
  ),
})

export type CreateBroadcastOptions = Schema.Schema.Type<typeof CreateBroadcastOptionsSchema>

export const CreateBroadcastResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the broadcast.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type of the response.',
      jsonSchemaExamples: ['broadcast'],
    }),
  ),
})

export type CreateBroadcastResponseSuccess = Schema.Schema.Type<
  typeof CreateBroadcastResponseSuccessSchema
>

export const ListBroadcastsResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique identifier for the broadcast.',
            jsonSchemaExamples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of the broadcast.',
            jsonSchemaExamples: ['November announcements'],
          }),
        ),
        audience_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Deprecated. Use segment_id instead.',
            jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
            jsonSchemaDeprecated: true,
          }),
        ),
        segment_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique identifier of the segment this broadcast will be sent to.',
            jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
          }),
        ),
        status: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The status of the broadcast.',
            jsonSchemaExamples: ['draft'],
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp indicating when the broadcast was created.',
            jsonSchemaExamples: ['2023-10-06 22:59:55.977+00'],
          }),
        ),
        scheduled_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp indicating when the broadcast is scheduled to be sent.',
            jsonSchemaExamples: ['2023-10-06 22:59:55.977+00'],
          }),
        ),
        sent_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp indicating when the broadcast was sent.',
            jsonSchemaExamples: ['2023-10-06 22:59:55.977+00'],
          }),
        ),
        topic_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The topic ID that the broadcast is scoped to.',
            jsonSchemaExamples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing broadcast information.' }),
  ),
})

export type ListBroadcastsResponseSuccess = Schema.Schema.Type<
  typeof ListBroadcastsResponseSuccessSchema
>

export const GetBroadcastResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the broadcast.',
      jsonSchemaExamples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the broadcast.',
      jsonSchemaExamples: ['November announcements'],
    }),
  ),
  audience_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Deprecated: use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
      jsonSchemaDeprecated: true,
    }),
  ),
  segment_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unique identifier of the segment this broadcast will be sent to.',
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the sender.',
      jsonSchemaExamples: ['Acme <onboarding@resend.dev>'],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subject line of the email.',
      jsonSchemaExamples: ['Hello World'],
    }),
  ),
  reply_to: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The email addresses to which replies should be sent.',
    }),
  ),
  preview_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The preview text of the email.',
      jsonSchemaExamples: ['Here are our announcements'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the broadcast.',
      jsonSchemaExamples: ['draft'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the broadcast was created.',
      jsonSchemaExamples: ['2023-10-06 22:59:55.977+00'],
    }),
  ),
  scheduled_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the broadcast is scheduled to be sent.',
      jsonSchemaExamples: ['2023-10-06 22:59:55.977+00'],
    }),
  ),
  sent_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the broadcast was sent.',
      jsonSchemaExamples: ['2023-10-06 22:59:55.977+00'],
    }),
  ),
  text: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The plain text version of the broadcast content.',
      jsonSchemaExamples: ['Hello {{{FIRST_NAME|there}}}!'],
    }),
  ),
  html: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The HTML version of the broadcast content.',
      jsonSchemaExamples: ['<p>Hello {{{FIRST_NAME|there}}}!</p>'],
    }),
  ),
  topic_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The topic ID that the broadcast is scoped to.',
      jsonSchemaExamples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'],
    }),
  ),
})

export type GetBroadcastResponseSuccess = Schema.Schema.Type<
  typeof GetBroadcastResponseSuccessSchema
>

export const UpdateBroadcastOptionsSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the broadcast.' })),
  audience_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
      jsonSchemaDeprecated: true,
    }),
  ),
  segment_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the segment this broadcast will be sent to.',
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the sender.' }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subject line of the email.' }),
  ),
  reply_to: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The email addresses to which replies should be sent.',
    }),
  ),
  preview_text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The preview text of the email.' }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTML version of the message.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plain text version of the message.' }),
  ),
  topic_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The topic ID that the broadcast will be scoped to.' }),
  ),
})

export type UpdateBroadcastOptions = Schema.Schema.Type<typeof UpdateBroadcastOptionsSchema>

export const UpdateBroadcastResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the broadcast.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type of the response.',
      jsonSchemaExamples: ['broadcast'],
    }),
  ),
})

export type UpdateBroadcastResponseSuccess = Schema.Schema.Type<
  typeof UpdateBroadcastResponseSuccessSchema
>

export const RemoveBroadcastResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the broadcast.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['broadcast'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The deleted attribute indicates that the corresponding broadcast has been deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type RemoveBroadcastResponseSuccess = Schema.Schema.Type<
  typeof RemoveBroadcastResponseSuccessSchema
>

export const SendBroadcastOptionsSchema = Schema.Struct({
  scheduled_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
    }),
  ),
})

export type SendBroadcastOptions = Schema.Schema.Type<typeof SendBroadcastOptionsSchema>

export const SendBroadcastResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the broadcast.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
})

export type SendBroadcastResponseSuccess = Schema.Schema.Type<
  typeof SendBroadcastResponseSuccessSchema
>

export const CancelBroadcastResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the broadcast.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type of the response.',
      jsonSchemaExamples: ['broadcast'],
    }),
  ),
})

export type CancelBroadcastResponseSuccess = Schema.Schema.Type<
  typeof CancelBroadcastResponseSuccessSchema
>

export const DuplicateBroadcastResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the duplicated broadcast.',
      jsonSchemaExamples: ['1f85ae38-f5b9-4c1f-8766-667a53970fea'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type of the response.',
      jsonSchemaExamples: ['broadcast'],
    }),
  ),
})

export type DuplicateBroadcastResponseSuccess = Schema.Schema.Type<
  typeof DuplicateBroadcastResponseSuccessSchema
>

export const ListBroadcastRecipientsResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Opaque cursor identifying this row, used for pagination.',
            jsonSchemaExamples: ['b2Zmc2V0OjA'],
          }),
        ),
        contact_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The ID of the contact associated with this recipient, if one exists.',
            jsonSchemaExamples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: "The recipient's email address.",
            jsonSchemaExamples: ['steve.wozniak@gmail.com'],
          }),
        ),
        count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of times this recipient triggered the event. Only present when `type` is `opened` or `clicked`.',
            jsonSchemaExamples: [3],
          }),
        ),
        bounce_type: Schema.optionalKey(
          Schema.Literals(['permanent', 'transient', 'undetermined']).annotate({
            description: 'The type of bounce. Only present when `type` is `bounced`.',
          }),
        ),
        clicked_links: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The clicked URL.',
                  jsonSchemaExamples: ['https://resend.com/pricing'],
                }),
              ),
              clicks: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of times this recipient clicked this URL.',
                  jsonSchemaExamples: [2],
                }),
              ),
            }),
          ).annotate({
            description: 'The links this recipient clicked. Only present when `type` is `clicked`.',
          }),
        ),
      }),
    ).annotate({ description: 'Array containing broadcast recipients.' }),
  ),
})

export type ListBroadcastRecipientsResponseSuccess = Schema.Schema.Type<
  typeof ListBroadcastRecipientsResponseSuccessSchema
>

export const ListBroadcastClickedLinksResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An opaque cursor for this row, used only for pagination. It does not identify any entity in Resend.',
            jsonSchemaExamples: ['b2Zmc2V0OjA'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL that was clicked.',
            jsonSchemaExamples: ['https://resend.com/pricing'],
          }),
        ),
        clicks: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of clicks on this URL.',
            jsonSchemaExamples: [42],
          }),
        ),
        unique_clicks: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of unique clicks on this URL.',
            jsonSchemaExamples: [30],
          }),
        ),
      }),
    ).annotate({ description: "Array containing the broadcast's clicked links." }),
  ),
})

export type ListBroadcastClickedLinksResponseSuccess = Schema.Schema.Type<
  typeof ListBroadcastClickedLinksResponseSuccessSchema
>

export const RetrievedAttachmentSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['attachment'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the attachment.',
      jsonSchemaExamples: ['660e8400-e29b-41d4-a716-446655440000'],
    }),
  ),
  filename: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The filename of the attachment.',
      jsonSchemaExamples: ['document.pdf'],
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The MIME type of the attachment.',
      jsonSchemaExamples: ['application/pdf'],
    }),
  ),
  content_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content ID for inline attachments.',
      jsonSchemaExamples: ['img001'],
    }),
  ),
  content_disposition: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['inline', 'attachment'])).annotate({
      description: 'How the attachment should be displayed.',
      jsonSchemaExamples: ['attachment'],
    }),
  ),
  download_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Signed URL to download the attachment content.',
      jsonSchemaExamples: ['https://cloudfront.example.com/path?Signature=...'],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when the download URL expires.',
      jsonSchemaExamples: ['2024-10-27T18:30:00.000Z'],
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Size of the attachment in bytes.',
      jsonSchemaExamples: [2048],
    }),
  ),
})

export type RetrievedAttachment = Schema.Schema.Type<typeof RetrievedAttachmentSchema>

export const ListAttachmentsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the attachment.',
            jsonSchemaExamples: ['660e8400-e29b-41d4-a716-446655440000'],
          }),
        ),
        filename: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The filename of the attachment.',
            jsonSchemaExamples: ['document.pdf'],
          }),
        ),
        content_type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The MIME type of the attachment.',
            jsonSchemaExamples: ['application/pdf'],
          }),
        ),
        content_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The content ID for inline attachments.',
            jsonSchemaExamples: ['img001'],
          }),
        ),
        content_disposition: Schema.optionalKey(
          Schema.NullOr(Schema.Literals(['inline', 'attachment'])).annotate({
            description: 'How the attachment should be displayed.',
            jsonSchemaExamples: ['attachment'],
          }),
        ),
        download_url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Signed URL to download the attachment content.',
            jsonSchemaExamples: ['https://cloudfront.example.com/path?Signature=...'],
          }),
        ),
        expires_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Timestamp when the download URL expires.',
            jsonSchemaExamples: ['2024-10-27T18:30:00.000Z'],
          }),
        ),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Size of the attachment in bytes.',
            jsonSchemaExamples: [2048],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing attachment information.' }),
  ),
})

export type ListAttachmentsResponse = Schema.Schema.Type<typeof ListAttachmentsResponseSchema>

export const GetReceivedEmailResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['email'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the received email.',
      jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The recipient email addresses.',
      jsonSchemaExamples: [['delivered@resend.dev']],
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sender email address.',
      jsonSchemaExamples: ['sender@example.com'],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email subject.',
      jsonSchemaExamples: ['Hello World'],
    }),
  ),
  message_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique message ID from the email headers.',
      jsonSchemaExamples: ['<message-id@email.example.com>'],
    }),
  ),
  bcc: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'The BCC recipients.',
      jsonSchemaExamples: [[]],
    }),
  ),
  cc: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'The CC recipients.',
      jsonSchemaExamples: [[]],
    }),
  ),
  reply_to: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'The reply-to addresses.',
      jsonSchemaExamples: [[]],
    }),
  ),
  received_for: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
      jsonSchemaExamples: [['forwarded@example.com']],
    }),
  ),
  html: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The HTML content of the email.',
      jsonSchemaExamples: ['<p>Email content</p>'],
    }),
  ),
  text: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The plain text content of the email.',
      jsonSchemaExamples: ['Email content'],
    }),
  ),
  headers: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description: 'The email headers, keyed by lowercase header name.',
      jsonSchemaExamples: [{ 'x-custom-header': 'value' }],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when the email was received.',
      jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
    }),
  ),
  attachments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the attachment.',
          }),
        ),
        filename: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The filename of the attachment.' }),
        ),
        content_type: Schema.optionalKey(
          Schema.String.annotate({ description: 'The MIME type of the attachment.' }),
        ),
        content_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The content ID for inline attachments.' }),
        ),
        content_disposition: Schema.optionalKey(
          Schema.NullOr(Schema.Literals(['inline', 'attachment'])).annotate({
            description: 'How the attachment should be displayed.',
          }),
        ),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Size of the attachment in bytes.',
          }),
        ),
      }),
    ).annotate({ description: 'Array of attachments.' }),
  ),
})

export type GetReceivedEmailResponse = Schema.Schema.Type<typeof GetReceivedEmailResponseSchema>

export const ListReceivedEmailsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the received email.',
            jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
          }),
        ),
        to: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'The recipient email addresses.',
            jsonSchemaExamples: [['delivered@resend.dev']],
          }),
        ),
        from: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The sender email address.',
            jsonSchemaExamples: ['sender@example.com'],
          }),
        ),
        subject: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The email subject.',
            jsonSchemaExamples: ['Hello World'],
          }),
        ),
        message_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique message ID from the email headers.',
            jsonSchemaExamples: ['<message-id@email.example.com>'],
          }),
        ),
        bcc: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: 'The BCC recipients.',
          }),
        ),
        cc: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: 'The CC recipients.',
          }),
        ),
        reply_to: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: 'The reply-to addresses.',
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Timestamp when the email was received.',
            jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
          }),
        ),
        attachments: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'The ID of the attachment.',
                }),
              ),
              filename: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The filename of the attachment.',
                }),
              ),
              content_type: Schema.optionalKey(
                Schema.String.annotate({ description: 'The MIME type of the attachment.' }),
              ),
              content_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The content ID for inline attachments.' }),
              ),
              content_disposition: Schema.optionalKey(
                Schema.NullOr(Schema.Literals(['inline', 'attachment'])).annotate({
                  description: 'How the attachment should be displayed.',
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Size of the attachment in bytes.',
                }),
              ),
            }),
          ).annotate({ description: 'Array of attachments for this email.' }),
        ),
      }),
    ).annotate({ description: 'Array containing received email information.' }),
  ),
})

export type ListReceivedEmailsResponse = Schema.Schema.Type<typeof ListReceivedEmailsResponseSchema>

export const CreateWebhookRequestSchema = Schema.Struct({
  endpoint: Schema.String.annotate({
    description: 'The URL where webhook events will be sent.',
    jsonSchemaExamples: ['https://webhook.example.com/handler'],
  }),
  events: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'Array of event types to subscribe to.',
      jsonSchemaExamples: [['email.sent', 'email.delivered', 'email.bounced', 'email.suppressed']],
    }),
})

export type CreateWebhookRequest = Schema.Schema.Type<typeof CreateWebhookRequestSchema>

export const CreateWebhookResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['webhook'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the webhook.',
      jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
    }),
  ),
  signing_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The secret key used to verify webhook payloads.',
      jsonSchemaExamples: ['whsec_...'],
    }),
  ),
})

export type CreateWebhookResponse = Schema.Schema.Type<typeof CreateWebhookResponseSchema>

export const GetWebhookResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['webhook'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the webhook.',
      jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
    }),
  ),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL where webhook events are sent.',
      jsonSchemaExamples: ['https://webhook.example.com/handler'],
    }),
  ),
  events: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Array of event types subscribed to.',
      jsonSchemaExamples: [['email.sent', 'email.delivered']],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the webhook.',
      jsonSchemaExamples: ['enabled'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the webhook was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  signing_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The secret key used to verify webhook payloads.',
      jsonSchemaExamples: ['whsec_...'],
    }),
  ),
})

export type GetWebhookResponse = Schema.Schema.Type<typeof GetWebhookResponseSchema>

export const ListWebhooksResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the webhook.',
            jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
          }),
        ),
        endpoint: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL where webhook events are sent.',
            jsonSchemaExamples: ['https://webhook.example.com/handler'],
          }),
        ),
        events: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: 'Array of event types subscribed to.',
            jsonSchemaExamples: [['email.sent']],
          }),
        ),
        status: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The status of the webhook.',
            jsonSchemaExamples: ['enabled'],
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp indicating when the webhook was created.',
            jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing webhook information.' }),
  ),
})

export type ListWebhooksResponse = Schema.Schema.Type<typeof ListWebhooksResponseSchema>

export const UpdateWebhookRequestSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL where webhook events will be sent.',
      jsonSchemaExamples: ['https://webhook.example.com/new-handler'],
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(1))
      .annotate({
        description: 'Array of event types to subscribe to.',
        jsonSchemaExamples: [['email.sent', 'email.delivered']],
      }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'The status of the webhook.',
      jsonSchemaExamples: ['enabled'],
    }),
  ),
})

export type UpdateWebhookRequest = Schema.Schema.Type<typeof UpdateWebhookRequestSchema>

export const UpdateWebhookResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['webhook'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the updated webhook.',
      jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
    }),
  ),
})

export type UpdateWebhookResponse = Schema.Schema.Type<typeof UpdateWebhookResponseSchema>

export const RotateWebhookSigningSecretResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['webhook'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the webhook.',
      jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
    }),
  ),
  signing_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The new secret key used to verify webhook payloads.',
      jsonSchemaExamples: ['whsec_...'],
    }),
  ),
})

export type RotateWebhookSigningSecretResponse = Schema.Schema.Type<
  typeof RotateWebhookSigningSecretResponseSchema
>

export const DeleteWebhookResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of object.', jsonSchemaExamples: ['webhook'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the deleted webhook.',
      jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the webhook was successfully deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type DeleteWebhookResponse = Schema.Schema.Type<typeof DeleteWebhookResponseSchema>

export const ListWebhookEventsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the webhook event.',
            jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The type of the event.',
            jsonSchemaExamples: ['email.sent'],
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Timestamp indicating when the event was created.',
            jsonSchemaExamples: ['2026-08-22T15:28:00.000Z'],
          }),
        ),
        status: Schema.optionalKey(
          Schema.Literals(['pending', 'attempting', 'success', 'failed']).annotate({
            description: 'The delivery status of the event for this webhook.',
            jsonSchemaExamples: ['success'],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing webhook event information.' }),
  ),
})

export type ListWebhookEventsResponse = Schema.Schema.Type<typeof ListWebhookEventsResponseSchema>

export const GetWebhookEventResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['webhook_event'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the webhook event.',
      jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the event.',
      jsonSchemaExamples: ['email.sent'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp indicating when the event was created.',
      jsonSchemaExamples: ['2026-08-22T15:28:00.000Z'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'attempting', 'success', 'failed']).annotate({
      description: 'The delivery status of the event for this webhook.',
      jsonSchemaExamples: ['attempting'],
    }),
  ),
  next_attempt_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Timestamp of the next scheduled delivery attempt, or null when none is scheduled. Always null once the event has succeeded or permanently failed.',
      jsonSchemaExamples: ['2026-08-22T15:33:00.000Z'],
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The event payload sent to the webhook endpoint.',
      jsonSchemaExamples: [
        {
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
      ],
    }),
  ),
})

export type GetWebhookEventResponse = Schema.Schema.Type<typeof GetWebhookEventResponseSchema>

export const ListWebhookEventAttemptsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the webhook event attempt.',
            jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        ),
        http_status_code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The HTTP status code returned by the webhook endpoint.',
            jsonSchemaExamples: [200],
          }),
        ),
        response: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The response body returned by the webhook endpoint.',
            jsonSchemaExamples: ['{"ok":true}'],
          }),
        ),
        sent_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Timestamp indicating when the attempt was sent.',
            jsonSchemaExamples: ['2026-08-22T15:33:12.000Z'],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing webhook event attempt information.' }),
  ),
})

export type ListWebhookEventAttemptsResponse = Schema.Schema.Type<
  typeof ListWebhookEventAttemptsResponseSchema
>

export const ReplayWebhookEventResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['webhook_event'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the replayed webhook event.',
      jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
    }),
  ),
})

export type ReplayWebhookEventResponse = Schema.Schema.Type<typeof ReplayWebhookEventResponseSchema>

export const TemplateVariableSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the template variable.' }),
  ),
  key: Schema.String.annotate({ description: 'The key of the variable.' }),
  type: Schema.Literals(['string', 'number', 'boolean', 'object', 'list']).annotate({
    description: 'The type of the variable.',
  }),
  fallback_value: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Number,
      Schema.Boolean,
      Schema.Struct({}),
      Schema.Array(Schema.Unknown),
    ]).annotate({ description: 'The fallback value of the variable.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the variable was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the variable was last updated.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
})

export type TemplateVariable = Schema.Schema.Type<typeof TemplateVariableSchema>

export const TemplateVariableInputSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'The key of the variable.' }),
  type: Schema.Literals(['string', 'number', 'boolean', 'object', 'list']).annotate({
    description: 'The type of the variable.',
  }),
  fallback_value: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Number,
      Schema.Boolean,
      Schema.Struct({}),
      Schema.Array(Schema.Unknown),
    ]).annotate({ description: 'The fallback value of the variable.' }),
  ),
})

export type TemplateVariableInput = Schema.Schema.Type<typeof TemplateVariableInputSchema>

export const TemplateSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of object.',
      jsonSchemaExamples: ['template'],
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the template.' })),
  current_version_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the current version of the template.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the template.' })),
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'The alias of the template.' })),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
    }),
  ),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'Email subject.' })),
  reply_to: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Reply-to email addresses.',
    }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTML version of the template.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plain text version of the template.' }),
  ),
  variables: Schema.optionalKey(Schema.Array(TemplateVariableSchema)),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the template was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the template was last updated.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['draft', 'published']).annotate({
      description: 'The publication status of the template.',
    }),
  ),
  published_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timestamp indicating when the template was published.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  has_unpublished_versions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the template has unpublished versions.',
    }),
  ),
})

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateListItemSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the template.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the template.' })),
  status: Schema.optionalKey(
    Schema.Literals(['draft', 'published']).annotate({
      description: 'The publication status of the template.',
    }),
  ),
  published_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timestamp indicating when the template was published.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the template was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the template was last updated.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'The alias of the template.' })),
})

export type TemplateListItem = Schema.Schema.Type<typeof TemplateListItemSchema>

export const CreateTemplateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the template.' }),
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'The alias of the template.' })),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
    }),
  ),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'Email subject.' })),
  reply_to: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Reply-to email addresses.' }),
  ),
  html: Schema.String.annotate({ description: 'The HTML version of the template.' }),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plain text version of the template.' }),
  ),
  variables: Schema.optionalKey(Schema.Array(TemplateVariableInputSchema)),
})

export type CreateTemplateRequest = Schema.Schema.Type<typeof CreateTemplateRequestSchema>

export const CreateTemplateResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the template.' })),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type of the response.',
      jsonSchemaExamples: ['template'],
    }),
  ),
})

export type CreateTemplateResponseSuccess = Schema.Schema.Type<
  typeof CreateTemplateResponseSuccessSchema
>

export const ListTemplatesResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(TemplateListItemSchema).annotate({
      description: 'Array containing templates information.',
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there are more templates to retrieve.' }),
  ),
})

export type ListTemplatesResponseSuccess = Schema.Schema.Type<
  typeof ListTemplatesResponseSuccessSchema
>

export const UpdateTemplateOptionsSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the template.' })),
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'The alias of the template.' })),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
    }),
  ),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'Email subject.' })),
  reply_to: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Reply-to email addresses.' }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTML version of the template.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plain text version of the template.' }),
  ),
  variables: Schema.optionalKey(Schema.Array(TemplateVariableInputSchema)),
})

export type UpdateTemplateOptions = Schema.Schema.Type<typeof UpdateTemplateOptionsSchema>

export const UpdateTemplateResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the template.' })),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type of the response.',
      jsonSchemaExamples: ['template'],
    }),
  ),
})

export type UpdateTemplateResponseSuccess = Schema.Schema.Type<
  typeof UpdateTemplateResponseSuccessSchema
>

export const RemoveTemplateResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['template'],
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the template.' })),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the template was successfully deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type RemoveTemplateResponseSuccess = Schema.Schema.Type<
  typeof RemoveTemplateResponseSuccessSchema
>

export const PublishTemplateResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the template.' })),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type of the response.',
      jsonSchemaExamples: ['template'],
    }),
  ),
})

export type PublishTemplateResponseSuccess = Schema.Schema.Type<
  typeof PublishTemplateResponseSuccessSchema
>

export const DuplicateTemplateResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the duplicated template.' }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type of the response.',
      jsonSchemaExamples: ['template'],
    }),
  ),
})

export type DuplicateTemplateResponseSuccess = Schema.Schema.Type<
  typeof DuplicateTemplateResponseSuccessSchema
>

export const CreateSegmentOptionsSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the segment.' }),
  audience_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the audience this segment belongs to.',
      jsonSchemaDeprecated: true,
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Filter conditions for the segment.' }),
  ),
})

export type CreateSegmentOptions = Schema.Schema.Type<typeof CreateSegmentOptionsSchema>

export const CreateSegmentResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the segment.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type of the response.',
      jsonSchemaExamples: ['segment'],
    }),
  ),
})

export type CreateSegmentResponseSuccess = Schema.Schema.Type<
  typeof CreateSegmentResponseSuccessSchema
>

export const GetSegmentResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the segment.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object type.', jsonSchemaExamples: ['segment'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the segment.',
      jsonSchemaExamples: ['Active Users'],
    }),
  ),
  audience_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the audience this segment belongs to.',
      jsonSchemaDeprecated: true,
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Filter conditions for the segment.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the segment was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
})

export type GetSegmentResponseSuccess = Schema.Schema.Type<typeof GetSegmentResponseSuccessSchema>

export const UpdateSegmentOptionsSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the segment.' }),
})

export type UpdateSegmentOptions = Schema.Schema.Type<typeof UpdateSegmentOptionsSchema>

export const UpdateSegmentResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the segment.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object type.', jsonSchemaExamples: ['segment'] }),
  ),
})

export type UpdateSegmentResponseSuccess = Schema.Schema.Type<
  typeof UpdateSegmentResponseSuccessSchema
>

export const ListSegmentsResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there are more results available.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique identifier for the segment.' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the segment.' })),
        audience_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the audience this segment belongs to.',
            jsonSchemaDeprecated: true,
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp indicating when the segment was created.',
            jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing segment information.' }),
  ),
})

export type ListSegmentsResponseSuccess = Schema.Schema.Type<
  typeof ListSegmentsResponseSuccessSchema
>

export const RemoveSegmentResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the segment.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object type.', jsonSchemaExamples: ['segment'] }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the segment was successfully deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type RemoveSegmentResponseSuccess = Schema.Schema.Type<
  typeof RemoveSegmentResponseSuccessSchema
>

export const CreateTopicOptionsSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'The name of the topic. Max 50 characters.' }),
  default_subscription: Schema.Literals(['opt_in', 'opt_out']).annotate({
    description: 'The default subscription status for the topic. Cannot be changed after creation.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'A description of the topic. Max 200 characters.' }),
  ),
  visibility: Schema.Literals(['public', 'private'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('private')))
    .annotate({
      description:
        'The visibility of the topic. Public topics are visible to all contacts on the unsubscribe page. Private topics are only visible to opted-in contacts.',
    }),
})

export type CreateTopicOptions = Schema.Schema.Type<typeof CreateTopicOptionsSchema>

export const CreateTopicResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the topic.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type of the response.',
      jsonSchemaExamples: ['topic'],
    }),
  ),
})

export type CreateTopicResponseSuccess = Schema.Schema.Type<typeof CreateTopicResponseSuccessSchema>

export const GetTopicResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the topic.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object type.', jsonSchemaExamples: ['topic'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the topic.',
      jsonSchemaExamples: ['Newsletter'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the topic.' }),
  ),
  default_subscription: Schema.optionalKey(
    Schema.Literals(['opt_in', 'opt_out']).annotate({
      description: 'The default subscription status for the topic.',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['public', 'private']).annotate({
      description: 'The visibility of the topic.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the topic was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
})

export type GetTopicResponseSuccess = Schema.Schema.Type<typeof GetTopicResponseSuccessSchema>

export const ListTopicsResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there are more results available.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique identifier for the topic.' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the topic.' })),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'A description of the topic.' }),
        ),
        default_subscription: Schema.optionalKey(
          Schema.Literals(['opt_in', 'opt_out']).annotate({
            description: 'The default subscription status for the topic.',
          }),
        ),
        visibility: Schema.optionalKey(
          Schema.Literals(['public', 'private']).annotate({
            description: 'The visibility of the topic.',
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp indicating when the topic was created.',
            jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing topic information.' }),
  ),
})

export type ListTopicsResponseSuccess = Schema.Schema.Type<typeof ListTopicsResponseSuccessSchema>

export const UpdateTopicOptionsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'The name of the topic. Max 50 characters.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'A description of the topic. Max 200 characters.' }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['public', 'private']).annotate({
      description: 'The visibility of the topic.',
    }),
  ),
})

export type UpdateTopicOptions = Schema.Schema.Type<typeof UpdateTopicOptionsSchema>

export const UpdateTopicResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the topic.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object type.', jsonSchemaExamples: ['topic'] }),
  ),
})

export type UpdateTopicResponseSuccess = Schema.Schema.Type<typeof UpdateTopicResponseSuccessSchema>

export const RemoveTopicResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the topic.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object type.', jsonSchemaExamples: ['topic'] }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the topic was successfully deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type RemoveTopicResponseSuccess = Schema.Schema.Type<typeof RemoveTopicResponseSuccessSchema>

export const CreateContactPropertyOptionsSchema = Schema.Struct({
  key: Schema.String.annotate({
    description:
      'The property key. Max length is 50 characters. Only alphanumeric characters and underscores are allowed.',
  }),
  type: Schema.Literals(['string', 'number']).annotate({ description: 'The property type.' }),
  fallback_value: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number]).annotate({
      description:
        'The default value to use when the property is not set for a contact. Must match the type specified in the type field.',
    }),
  ),
})

export type CreateContactPropertyOptions = Schema.Schema.Type<
  typeof CreateContactPropertyOptionsSchema
>

export const CreateContactPropertyResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the contact property.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type of the response.',
      jsonSchemaExamples: ['contact_property'],
    }),
  ),
})

export type CreateContactPropertyResponseSuccess = Schema.Schema.Type<
  typeof CreateContactPropertyResponseSuccessSchema
>

export const GetContactPropertyResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type.',
      jsonSchemaExamples: ['contact_property'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the contact property.',
      jsonSchemaExamples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'],
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The property key.',
      jsonSchemaExamples: ['company_name'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The property type.', jsonSchemaExamples: ['string'] }),
  ),
  fallback_value: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number]).annotate({
      description: 'The default value when the property is not set for a contact.',
      jsonSchemaExamples: ['Acme Corp'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the contact property was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
})

export type GetContactPropertyResponseSuccess = Schema.Schema.Type<
  typeof GetContactPropertyResponseSuccessSchema
>

export const ListContactPropertiesResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there are more results available.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique identifier for the contact property.' }),
        ),
        key: Schema.optionalKey(Schema.String.annotate({ description: 'The property key.' })),
        type: Schema.optionalKey(Schema.String.annotate({ description: 'The property type.' })),
        fallback_value: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Number]).annotate({
            description: 'The default value when the property is not set for a contact.',
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp indicating when the contact property was created.',
            jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing contact property information.' }),
  ),
})

export type ListContactPropertiesResponseSuccess = Schema.Schema.Type<
  typeof ListContactPropertiesResponseSuccessSchema
>

export const UpdateContactPropertyOptionsSchema = Schema.Struct({
  fallback_value: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number]).annotate({
      description:
        'The default value to use when the property is not set for a contact. Must match the type of the property.',
    }),
  ),
})

export type UpdateContactPropertyOptions = Schema.Schema.Type<
  typeof UpdateContactPropertyOptionsSchema
>

export const UpdateContactPropertyResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the contact property.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type.',
      jsonSchemaExamples: ['contact_property'],
    }),
  ),
})

export type UpdateContactPropertyResponseSuccess = Schema.Schema.Type<
  typeof UpdateContactPropertyResponseSuccessSchema
>

export const RemoveContactPropertyResponseSuccessSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the contact property.',
      jsonSchemaExamples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type.',
      jsonSchemaExamples: ['contact_property'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the contact property was successfully deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type RemoveContactPropertyResponseSuccess = Schema.Schema.Type<
  typeof RemoveContactPropertyResponseSuccessSchema
>

export const AddContactToSegmentResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type.',
      jsonSchemaExamples: ['contact_segment'],
    }),
  ),
  contact_id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the contact.' })),
  segment_id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the segment.' })),
})

export type AddContactToSegmentResponseSuccess = Schema.Schema.Type<
  typeof AddContactToSegmentResponseSuccessSchema
>

export const ListContactSegmentsResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there are more results available.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique identifier for the segment.' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the segment.' })),
        created_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp indicating when the contact was added to the segment.',
            jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing segment information for this contact.' }),
  ),
})

export type ListContactSegmentsResponseSuccess = Schema.Schema.Type<
  typeof ListContactSegmentsResponseSuccessSchema
>

export const RemoveContactFromSegmentResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type.',
      jsonSchemaExamples: ['contact_segment'],
    }),
  ),
  contact_id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the contact.' })),
  segment_id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the segment.' })),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the contact was successfully removed from the segment.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type RemoveContactFromSegmentResponseSuccess = Schema.Schema.Type<
  typeof RemoveContactFromSegmentResponseSuccessSchema
>

export const GetContactTopicsResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there are more results available.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique identifier for the topic.' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the topic.' })),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Description of the topic.' }),
        ),
        subscription: Schema.optionalKey(
          Schema.Literals(['opt_in', 'opt_out']).annotate({
            description: 'The subscription status for this topic.',
          }),
        ),
      }),
    ).annotate({ description: 'Array containing topic subscriptions for this contact.' }),
  ),
})

export type GetContactTopicsResponseSuccess = Schema.Schema.Type<
  typeof GetContactTopicsResponseSuccessSchema
>

export const UpdateContactTopicsOptionsSchema = Schema.Struct({
  topics: Schema.Array(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the topic.' })),
      subscription: Schema.optionalKey(
        Schema.Literals(['opt_in', 'opt_out']).annotate({
          description: 'The subscription status (opt_in or opt_out).',
        }),
      ),
    }),
  ),
})

export type UpdateContactTopicsOptions = Schema.Schema.Type<typeof UpdateContactTopicsOptionsSchema>

export const UpdateContactTopicsResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type.',
      jsonSchemaExamples: ['contact_topics'],
    }),
  ),
  contact_id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the contact.' })),
  topics: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the topic.' })),
        subscription: Schema.optionalKey(
          Schema.Literals(['opt_in', 'opt_out']).annotate({
            description: 'The subscription status.',
          }),
        ),
      }),
    ).annotate({ description: 'Array of updated topic subscriptions.' }),
  ),
})

export type UpdateContactTopicsResponseSuccess = Schema.Schema.Type<
  typeof UpdateContactTopicsResponseSuccessSchema
>

export const LogSummarySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The log ID.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the log was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API endpoint that was called.' }),
  ),
  method: Schema.optionalKey(
    Schema.Literals(['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS']).annotate({
      description: 'The HTTP method used.',
    }),
  ),
  response_status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status code of the response.',
    }),
  ),
  user_agent: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The user agent of the request.' }),
  ),
})

export type LogSummary = Schema.Schema.Type<typeof LogSummarySchema>

export const LogSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['log'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The log ID.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the log was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API endpoint that was called.' }),
  ),
  method: Schema.optionalKey(
    Schema.Literals(['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS']).annotate({
      description: 'The HTTP method used.',
    }),
  ),
  response_status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status code of the response.',
    }),
  ),
  user_agent: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The user agent of the request.' }),
  ),
  request_body: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'The request body sent to the API.' }),
  ),
  response_body: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The response body returned by the API.',
    }),
  ),
})

export type Log = Schema.Schema.Type<typeof LogSchema>

export const ListLogsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(LogSummarySchema).annotate({ description: 'Array containing log information.' }),
  ),
})

export type ListLogsResponse = Schema.Schema.Type<typeof ListLogsResponseSchema>

export const AutomationStepSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'A unique key for this step within the automation graph.',
  }),
  type: Schema.Literals([
    'trigger',
    'send_email',
    'delay',
    'wait_for_event',
    'condition',
    'contact_update',
    'contact_delete',
    'add_to_segment',
  ]).annotate({ description: 'The type of automation step.' }),
  config: Schema.Struct({}).annotate({
    description:
      'Configuration for the step. Shape depends on `type`: - **trigger**: `{ event_name: string }` - **send_email**: `{ template: { id: string, variables?: object }, subject?: string, from?: string, reply_to?: string, topic_id?: string }` - **delay**: `{ duration: string }` — a human-readable duration (e.g. `"30 minutes"`) - **wait_for_event**: `{ event_name: string, timeout?: string, filter_rule?: object }` — `timeout` is a human-readable duration (e.g. `"1 hour"`) - **condition**: A rule tree with `type` (`rule`, `and`, `or`), `field`, `operator`, and `value` - **contact_update**: `{ first_name?: string|object, last_name?: string|object, unsubscribed?: boolean|object, properties?: object }` - **contact_delete**: `{}` - **add_to_segment**: `{ segment_id: string }`\n',
  }),
}).annotate({
  description:
    'A step in an automation workflow. The `config` object varies based on the step `type`.',
})

export type AutomationStep = Schema.Schema.Type<typeof AutomationStepSchema>

export const AutomationStepResponseSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique key of this step within the automation graph.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'trigger',
      'send_email',
      'delay',
      'wait_for_event',
      'condition',
      'contact_update',
      'contact_delete',
      'add_to_segment',
    ]).annotate({ description: 'The type of automation step.' }),
  ),
  config: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Configuration for the step. Shape depends on `type`. For `delay` steps, config contains `{ duration: string }` with a human-readable duration (e.g. `"30 minutes"`). For `wait_for_event` steps, config contains `{ event_name: string, timeout?: string, filter_rule?: object }` where `timeout` is a human-readable duration.\n',
    }),
  ),
}).annotate({ description: 'A step as returned when retrieving an automation.' })

export type AutomationStepResponse = Schema.Schema.Type<typeof AutomationStepResponseSchema>

export const AutomationConnectionSchema = Schema.Struct({
  from: Schema.String.annotate({ description: 'The `key` of the source step.' }),
  to: Schema.String.annotate({ description: 'The `key` of the target step.' }),
  type: Schema.Literals([
    'default',
    'condition_met',
    'condition_not_met',
    'timeout',
    'event_received',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('default')))
    .annotate({ description: 'The type of connection. Defaults to `default`.' }),
}).annotate({ description: 'A connection between two steps in the automation graph.' })

export type AutomationConnection = Schema.Schema.Type<typeof AutomationConnectionSchema>

export const CreateAutomationRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The name of the automation.' }),
  status: Schema.Literals(['enabled', 'disabled'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('disabled')))
    .annotate({ description: 'The initial status of the automation. Defaults to `disabled`.' }),
  steps: Schema.Array(AutomationStepSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(150))
    .annotate({
      description:
        'The steps that compose the automation workflow. Must include at least one `trigger` step.',
    }),
  connections: Schema.Array(AutomationConnectionSchema).annotate({
    description: 'The connections between steps in the automation graph.',
  }),
})

export type CreateAutomationRequest = Schema.Schema.Type<typeof CreateAutomationRequestSchema>

export const CreateAutomationResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['automation'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the created automation.' }),
  ),
})

export type CreateAutomationResponse = Schema.Schema.Type<typeof CreateAutomationResponseSchema>

export const AutomationSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['automation'],
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the automation.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the automation.' })),
  status: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'The current status of the automation.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the automation was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the automation was last updated.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(AutomationStepResponseSchema).annotate({
      description: 'The steps in the active version of the automation.',
    }),
  ),
  connections: Schema.optionalKey(
    Schema.Array(AutomationConnectionSchema).annotate({
      description: 'The connections between steps in the active version of the automation.',
    }),
  ),
})

export type Automation = Schema.Schema.Type<typeof AutomationSchema>

export const AutomationListItemSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the automation.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the automation.' })),
  status: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'The current status of the automation.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the automation was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the automation was last updated.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
})

export type AutomationListItem = Schema.Schema.Type<typeof AutomationListItemSchema>

export const ListAutomationsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there are more results available.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(AutomationListItemSchema).annotate({ description: 'Array of automations.' }),
  ),
})

export type ListAutomationsResponse = Schema.Schema.Type<typeof ListAutomationsResponseSchema>

export const PatchAutomationRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The name of the automation.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'The status of the automation.',
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(AutomationStepSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(150))
      .annotate({
        description:
          'The steps that compose the automation workflow. Must be provided together with `connections`.',
      }),
  ),
  connections: Schema.optionalKey(
    Schema.Array(AutomationConnectionSchema).annotate({
      description:
        'The connections between steps in the automation graph. Must be provided together with `steps`.',
    }),
  ),
}).annotate({
  description:
    'At least one of `name`, `status`, or `steps` and `connections` must be provided. When updating the workflow graph, both `steps` and `connections` must be provided together.\n',
})

export type PatchAutomationRequest = Schema.Schema.Type<typeof PatchAutomationRequestSchema>

export const PatchAutomationResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['automation'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the updated automation.' }),
  ),
})

export type PatchAutomationResponse = Schema.Schema.Type<typeof PatchAutomationResponseSchema>

export const DeleteAutomationResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['automation'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the deleted automation.' }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the automation was successfully deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type DeleteAutomationResponse = Schema.Schema.Type<typeof DeleteAutomationResponseSchema>

export const DuplicateAutomationResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['automation'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the duplicated automation.' }),
  ),
})

export type DuplicateAutomationResponse = Schema.Schema.Type<
  typeof DuplicateAutomationResponseSchema
>

export const StopAutomationResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['automation'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the stopped automation.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the automation after stopping.',
      jsonSchemaExamples: ['disabled'],
    }),
  ),
})

export type StopAutomationResponse = Schema.Schema.Type<typeof StopAutomationResponseSchema>

export const CancelAutomationRunResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['automation_run'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the cancelled automation run.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the automation run after cancelling.',
      jsonSchemaExamples: ['cancelled'],
    }),
  ),
})

export type CancelAutomationRunResponse = Schema.Schema.Type<
  typeof CancelAutomationRunResponseSchema
>

export const AutomationRunStepSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The key of the automation step.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'trigger',
      'send_email',
      'delay',
      'wait_for_event',
      'condition',
      'contact_update',
      'contact_delete',
      'add_to_segment',
    ]).annotate({ description: 'The type of automation step.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The execution status of this step.' }),
  ),
  started_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the step started executing.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the step completed executing.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  output: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The output produced by the step, if any.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The error produced by the step, if any.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the step record was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
}).annotate({ description: 'A step execution within an automation run.' })

export type AutomationRunStep = Schema.Schema.Type<typeof AutomationRunStepSchema>

export const AutomationRunSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['automation_run'],
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the automation run.' })),
  status: Schema.optionalKey(
    Schema.Literals([
      'running',
      'completed',
      'failed',
      'cancelled',
      'quota_exceeded',
      'skipped',
    ]).annotate({
      description:
        'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
    }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
      jsonSchemaExamples: ['missing_variable'],
    }),
  ),
  started_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the run started.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the run completed.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the run was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(AutomationRunStepSchema).annotate({
      description: 'The steps executed in this run, sorted in graph order.',
    }),
  ),
})

export type AutomationRun = Schema.Schema.Type<typeof AutomationRunSchema>

export const AutomationRunListItemSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the automation run.' })),
  status: Schema.optionalKey(
    Schema.Literals([
      'running',
      'completed',
      'failed',
      'cancelled',
      'quota_exceeded',
      'skipped',
    ]).annotate({
      description:
        'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
    }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
      jsonSchemaExamples: ['missing_variable'],
    }),
  ),
  started_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the run started.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the run completed.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the run was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
})

export type AutomationRunListItem = Schema.Schema.Type<typeof AutomationRunListItemSchema>

export const ListAutomationRunsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there are more results available.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(AutomationRunListItemSchema).annotate({
      description: 'Array of automation runs.',
    }),
  ),
})

export type ListAutomationRunsResponse = Schema.Schema.Type<typeof ListAutomationRunsResponseSchema>

export const EventSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['event'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The event ID.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The event name.' })),
  schema: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the event was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the event was last updated.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventSummarySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The event ID.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The event name.' })),
  schema: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the event was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the event was last updated.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
})

export type EventSummary = Schema.Schema.Type<typeof EventSummarySchema>

export const CreateEventRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the event. Cannot start with the reserved `resend:` prefix.',
  }),
  schema: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'An optional flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    }),
  ),
})

export type CreateEventRequest = Schema.Schema.Type<typeof CreateEventRequestSchema>

export const CreateEventResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['event'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the created event.' }),
  ),
})

export type CreateEventResponse = Schema.Schema.Type<typeof CreateEventResponseSchema>

export const ListEventsResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are more results available.',
      jsonSchemaExamples: [false],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(EventSummarySchema).annotate({
      description: 'Array containing event information.',
    }),
  ),
})

export type ListEventsResponse = Schema.Schema.Type<typeof ListEventsResponseSchema>

export const UpdateEventRequestSchema = Schema.Struct({
  schema: Schema.NullOr(Schema.Struct({})).annotate({
    description:
      'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
  }),
})

export type UpdateEventRequest = Schema.Schema.Type<typeof UpdateEventRequestSchema>

export const UpdateEventResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['event'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the updated event.' }),
  ),
})

export type UpdateEventResponse = Schema.Schema.Type<typeof UpdateEventResponseSchema>

export const RemoveEventResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['event'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the deleted event.' }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the event was deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type RemoveEventResponse = Schema.Schema.Type<typeof RemoveEventResponseSchema>

export const SendEventRequestSchema = Schema.Struct({
  event: Schema.String.annotate({ description: 'The name of the event to send.' }),
  contact_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of the contact to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        'The email address to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'An optional payload of key/value pairs to include with the event.',
    }),
  ),
})

export type SendEventRequest = Schema.Schema.Type<typeof SendEventRequestSchema>

export const SendEventResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['event'],
    }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the event that was sent.' }),
  ),
})

export type SendEventResponse = Schema.Schema.Type<typeof SendEventResponseSchema>

export const WebhookEventBounceSchema = Schema.Struct({
  diagnosticCode: Schema.Array(Schema.String).annotate({
    description:
      'Array of SMTP diagnostic responses from the receiving server, one entry per recipient (e.g., `smtp; 550 5.1.1 user unknown`).',
  }),
  message: Schema.String.annotate({
    description: 'Detailed bounce message describing why the email bounced.',
  }),
  subType: Schema.Literals([
    'Undetermined',
    'General',
    'NoEmail',
    'MailboxFull',
    'MessageTooLarge',
    'ContentRejected',
    'AttachmentRejected',
  ]).annotate({ description: 'Bounce sub-type.' }),
  type: Schema.Literals(['Undetermined', 'Transient', 'Permanent']).annotate({
    description: 'Bounce type.',
  }),
})

export type WebhookEventBounce = Schema.Schema.Type<typeof WebhookEventBounceSchema>

export const WebhookEventClickSchema = Schema.Struct({
  ipAddress: Schema.String.annotate({
    description: 'IP address of the user who clicked the link.',
  }),
  link: Schema.String.annotate({ description: 'The URL that was clicked.' }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the click occurred.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  userAgent: Schema.String.annotate({
    description: 'User agent string of the browser that clicked the link.',
  }),
})

export type WebhookEventClick = Schema.Schema.Type<typeof WebhookEventClickSchema>

export const WebhookEventFailedSchema = Schema.Struct({
  reason: Schema.String.annotate({
    description: 'Reason for the email failure (e.g., `reached_daily_quota`).',
  }),
})

export type WebhookEventFailed = Schema.Schema.Type<typeof WebhookEventFailedSchema>

export const WebhookEventSuppressedSchema = Schema.Struct({
  diagnosticCode: Schema.Array(Schema.String).annotate({
    description:
      'Array of SMTP diagnostic responses from the receiving server, one entry per recipient.',
  }),
  message: Schema.String.annotate({
    description: 'Detailed suppression message describing why the email was suppressed.',
  }),
  reason: Schema.Literals(['previous_bounce', 'previous_complaint']).annotate({
    description: 'Reason the address is suppressed.',
  }),
  type: Schema.Literals(['Suppressed', 'OnAccountSuppressionList']).annotate({
    description: 'Suppression type.',
  }),
})

export type WebhookEventSuppressed = Schema.Schema.Type<typeof WebhookEventSuppressedSchema>

export const WebhookEventAttachmentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the attachment.' }),
  filename: Schema.optionalKey(
    Schema.String.annotate({ description: 'The filename of the attachment.' }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MIME type of the attachment.' }),
  ),
  content_disposition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content disposition (e.g., `inline` or `attachment`).',
    }),
  ),
  content_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Content-ID header used for referencing inline images.',
    }),
  ),
})

export type WebhookEventAttachment = Schema.Schema.Type<typeof WebhookEventAttachmentSchema>

export const WebhookDomainRecordSchema = Schema.Struct({
  record: Schema.Literals(['SPF', 'DKIM', 'Receiving MX', 'Tracking', 'TrackingCAA']).annotate({
    description:
      'The purpose of the DNS record (SPF and DKIM for sending; Receiving MX for inbound emails; Tracking and TrackingCAA for click and open tracking).',
  }),
  name: Schema.String.annotate({ description: 'DNS record name or subdomain.' }),
  value: Schema.String.annotate({ description: 'DNS record value to be set.' }),
  type: Schema.Literals(['MX', 'TXT', 'CNAME', 'CAA']).annotate({
    description: 'DNS record type.',
  }),
  ttl: Schema.String.annotate({
    description: 'Time to live for the DNS record (e.g., `Auto`, `60`).',
  }),
  status: Schema.Literals([
    'pending',
    'verified',
    'failed',
    'temporary_failure',
    'not_started',
  ]).annotate({ description: 'Verification status of this specific record.' }),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Priority value (only applicable for MX records).',
    }),
  ),
})

export type WebhookDomainRecord = Schema.Schema.Type<typeof WebhookDomainRecordSchema>

export const OutboundEmailEventDataSchema = Schema.Struct({
  email_id: Schema.String.annotate({ description: 'Unique identifier for the email.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the email was created.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  from: Schema.String.annotate({
    description: 'Sender email address and name in the format `Name <email@domain.com>`.',
  }),
  to: Schema.Array(Schema.String).annotate({
    description: 'Array of impacted recipient email addresses.',
  }),
  subject: Schema.String.annotate({ description: 'Email subject line.' }),
  broadcast_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the broadcast campaign, if applicable.',
    }),
  ),
  template_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the template used, if applicable.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Tag key-value pairs associated with the email.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(Schema.Struct({ name: Schema.String, value: Schema.String })).annotate({
      description:
        'Custom headers included with the email (omitted when no custom headers are set).',
    }),
  ),
})

export type OutboundEmailEventData = Schema.Schema.Type<typeof OutboundEmailEventDataSchema>

export const EmailBouncedEventDataSchema = (() => {
  const M0 = OutboundEmailEventDataSchema
  const M1 = Schema.Struct({ bounce: WebhookEventBounceSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EmailBouncedEventData = Schema.Schema.Type<typeof EmailBouncedEventDataSchema>

export const EmailClickedEventDataSchema = (() => {
  const M0 = OutboundEmailEventDataSchema
  const M1 = Schema.Struct({ click: WebhookEventClickSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EmailClickedEventData = Schema.Schema.Type<typeof EmailClickedEventDataSchema>

export const EmailFailedEventDataSchema = (() => {
  const M0 = OutboundEmailEventDataSchema
  const M1 = Schema.Struct({ failed: WebhookEventFailedSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EmailFailedEventData = Schema.Schema.Type<typeof EmailFailedEventDataSchema>

export const EmailSuppressedEventDataSchema = (() => {
  const M0 = OutboundEmailEventDataSchema
  const M1 = Schema.Struct({ suppressed: WebhookEventSuppressedSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EmailSuppressedEventData = Schema.Schema.Type<typeof EmailSuppressedEventDataSchema>

export const EmailReceivedEventDataSchema = Schema.Struct({
  email_id: Schema.String.annotate({ description: 'Unique identifier for the email.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the email was received.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  from: Schema.String.annotate({ description: 'Sender email address.' }),
  to: Schema.Array(Schema.String).annotate({ description: 'Array of recipient email addresses.' }),
  subject: Schema.String.annotate({ description: 'Email subject line.' }),
  message_id: Schema.String.annotate({
    description: 'The unique message ID from the email headers.',
  }),
  bcc: Schema.Array(Schema.String).annotate({ description: 'BCC recipients.' }),
  cc: Schema.Array(Schema.String).annotate({ description: 'CC recipients.' }),
  received_for: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
      jsonSchemaExamples: [['forwarded@example.com']],
    }),
  ),
  attachments: Schema.Array(WebhookEventAttachmentSchema).annotate({
    description: 'Array of attachment metadata.',
  }),
})

export type EmailReceivedEventData = Schema.Schema.Type<typeof EmailReceivedEventDataSchema>

export const ContactEventDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the contact.' }),
  audience_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the audience this contact belongs to.',
    }),
  ),
  segment_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of segment IDs the contact belongs to.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the contact was created.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the contact was last updated.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  email: Schema.String.annotate({ description: "Contact's email address." }),
  first_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "Contact's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "Contact's last name." }),
  ),
  unsubscribed: Schema.Boolean.annotate({
    description: 'Whether the contact has unsubscribed from all emails sent from your team.',
  }),
})

export type ContactEventData = Schema.Schema.Type<typeof ContactEventDataSchema>

export const ContactTopicsEventDataSchema = Schema.Struct({
  email: Schema.String.annotate({ description: "Contact's email address." }),
  topics: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Unique identifier for the topic.' }),
      subscription: Schema.Literals(['opt_in', 'opt_out']).annotate({
        description: 'The new subscription status for this topic.',
      }),
    }),
  ).annotate({ description: 'Topics whose subscription changed in this update.' }),
})

export type ContactTopicsEventData = Schema.Schema.Type<typeof ContactTopicsEventDataSchema>

export const DomainEventDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the domain.' }),
  name: Schema.String.annotate({ description: 'The domain name (e.g., `example.com`).' }),
  status: Schema.Literals([
    'verified',
    'partially_verified',
    'partially_failed',
    'failed',
    'pending',
    'not_started',
  ]).annotate({ description: 'Aggregated verification status of the domain.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the domain was created.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  region: Schema.Literals(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1']).annotate({
    description: 'AWS region where the domain is configured.',
  }),
  records: Schema.Array(WebhookDomainRecordSchema).annotate({
    description: 'DNS records required for domain verification.',
  }),
})

export type DomainEventData = Schema.Schema.Type<typeof DomainEventDataSchema>

export const SuppressionEventDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the suppression.' }),
  email: Schema.String.annotate({ description: 'Email address that is suppressed.' }),
  origin: Schema.Literals(['bounce', 'complaint', 'manual']).annotate({
    description: 'Origin of the suppression.',
  }),
  source_id: Schema.NullOr(Schema.String).annotate({
    description:
      'Identifier of the event that caused the suppression, such as the email that bounced or complained. Null for manually added suppressions.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the suppression was created.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
})

export type SuppressionEventData = Schema.Schema.Type<typeof SuppressionEventDataSchema>

export const TopicEventDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the topic.' }),
  name: Schema.String.annotate({ description: 'The name of the topic.' }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'A description of the topic.',
  }),
  default_subscription: Schema.Literals(['opt_in', 'opt_out']).annotate({
    description: 'The default subscription status for the topic.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the topic has been deleted.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the topic was created.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the topic was last updated.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
})

export type TopicEventData = Schema.Schema.Type<typeof TopicEventDataSchema>

export const EmailSentEventSchema = Schema.Struct({
  type: Schema.Literal('email.sent').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: OutboundEmailEventDataSchema,
})

export type EmailSentEvent = Schema.Schema.Type<typeof EmailSentEventSchema>

export const EmailDeliveredEventSchema = Schema.Struct({
  type: Schema.Literal('email.delivered').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: OutboundEmailEventDataSchema,
})

export type EmailDeliveredEvent = Schema.Schema.Type<typeof EmailDeliveredEventSchema>

export const EmailDeliveryDelayedEventSchema = Schema.Struct({
  type: Schema.Literal('email.delivery_delayed').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: OutboundEmailEventDataSchema,
})

export type EmailDeliveryDelayedEvent = Schema.Schema.Type<typeof EmailDeliveryDelayedEventSchema>

export const EmailBouncedEventSchema = Schema.Struct({
  type: Schema.Literal('email.bounced').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: EmailBouncedEventDataSchema,
})

export type EmailBouncedEvent = Schema.Schema.Type<typeof EmailBouncedEventSchema>

export const EmailComplainedEventSchema = Schema.Struct({
  type: Schema.Literal('email.complained').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: OutboundEmailEventDataSchema,
})

export type EmailComplainedEvent = Schema.Schema.Type<typeof EmailComplainedEventSchema>

export const EmailOpenedEventSchema = Schema.Struct({
  type: Schema.Literal('email.opened').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: OutboundEmailEventDataSchema,
})

export type EmailOpenedEvent = Schema.Schema.Type<typeof EmailOpenedEventSchema>

export const EmailClickedEventSchema = Schema.Struct({
  type: Schema.Literal('email.clicked').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: EmailClickedEventDataSchema,
})

export type EmailClickedEvent = Schema.Schema.Type<typeof EmailClickedEventSchema>

export const EmailFailedEventSchema = Schema.Struct({
  type: Schema.Literal('email.failed').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: EmailFailedEventDataSchema,
})

export type EmailFailedEvent = Schema.Schema.Type<typeof EmailFailedEventSchema>

export const EmailScheduledEventSchema = Schema.Struct({
  type: Schema.Literal('email.scheduled').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: OutboundEmailEventDataSchema,
})

export type EmailScheduledEvent = Schema.Schema.Type<typeof EmailScheduledEventSchema>

export const EmailSuppressedEventSchema = Schema.Struct({
  type: Schema.Literal('email.suppressed').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: EmailSuppressedEventDataSchema,
})

export type EmailSuppressedEvent = Schema.Schema.Type<typeof EmailSuppressedEventSchema>

export const EmailReceivedEventSchema = Schema.Struct({
  type: Schema.Literal('email.received').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: EmailReceivedEventDataSchema,
})

export type EmailReceivedEvent = Schema.Schema.Type<typeof EmailReceivedEventSchema>

export const ContactCreatedEventSchema = Schema.Struct({
  type: Schema.Literal('contact.created').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: ContactEventDataSchema,
})

export type ContactCreatedEvent = Schema.Schema.Type<typeof ContactCreatedEventSchema>

export const ContactUpdatedEventSchema = Schema.Struct({
  type: Schema.Literal('contact.updated').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: ContactEventDataSchema,
})

export type ContactUpdatedEvent = Schema.Schema.Type<typeof ContactUpdatedEventSchema>

export const ContactDeletedEventSchema = Schema.Struct({
  type: Schema.Literal('contact.deleted').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: ContactEventDataSchema,
})

export type ContactDeletedEvent = Schema.Schema.Type<typeof ContactDeletedEventSchema>

export const ContactTopicsUpdatedEventSchema = Schema.Struct({
  type: Schema.Literal('contact.topics.updated').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: ContactTopicsEventDataSchema,
})

export type ContactTopicsUpdatedEvent = Schema.Schema.Type<typeof ContactTopicsUpdatedEventSchema>

export const DomainCreatedEventSchema = Schema.Struct({
  type: Schema.Literal('domain.created').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: DomainEventDataSchema,
})

export type DomainCreatedEvent = Schema.Schema.Type<typeof DomainCreatedEventSchema>

export const DomainUpdatedEventSchema = Schema.Struct({
  type: Schema.Literal('domain.updated').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: DomainEventDataSchema,
})

export type DomainUpdatedEvent = Schema.Schema.Type<typeof DomainUpdatedEventSchema>

export const DomainDeletedEventSchema = Schema.Struct({
  type: Schema.Literal('domain.deleted').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: DomainEventDataSchema,
})

export type DomainDeletedEvent = Schema.Schema.Type<typeof DomainDeletedEventSchema>

export const SuppressionAddedEventSchema = Schema.Struct({
  type: Schema.Literal('suppression.added').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: SuppressionEventDataSchema,
})

export type SuppressionAddedEvent = Schema.Schema.Type<typeof SuppressionAddedEventSchema>

export const SuppressionRemovedEventSchema = Schema.Struct({
  type: Schema.Literal('suppression.removed').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: SuppressionEventDataSchema,
})

export type SuppressionRemovedEvent = Schema.Schema.Type<typeof SuppressionRemovedEventSchema>

export const TopicCreatedEventSchema = Schema.Struct({
  type: Schema.Literal('topic.created').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: TopicEventDataSchema,
})

export type TopicCreatedEvent = Schema.Schema.Type<typeof TopicCreatedEventSchema>

export const TopicUpdatedEventSchema = Schema.Struct({
  type: Schema.Literal('topic.updated').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: TopicEventDataSchema,
})

export type TopicUpdatedEvent = Schema.Schema.Type<typeof TopicUpdatedEventSchema>

export const TopicDeletedEventSchema = Schema.Struct({
  type: Schema.Literal('topic.deleted').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2023-10-06T23:47:56.678Z'],
  }),
  data: TopicEventDataSchema,
})

export type TopicDeletedEvent = Schema.Schema.Type<typeof TopicDeletedEventSchema>

export const CreateSuppressionOptionsSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'Email address to suppress.',
    jsonSchemaExamples: ['steve.wozniak@gmail.com'],
  }),
})

export type CreateSuppressionOptions = Schema.Schema.Type<typeof CreateSuppressionOptionsSchema>

export const CreateSuppressionResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['suppression'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the created suppression.',
      jsonSchemaExamples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
    }),
  ),
})

export type CreateSuppressionResponseSuccess = Schema.Schema.Type<
  typeof CreateSuppressionResponseSuccessSchema
>

export const BatchAddSuppressionsOptionsSchema = Schema.Struct({
  emails: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description: 'Email addresses to suppress.',
      jsonSchemaExamples: [['steve.wozniak@gmail.com']],
    }),
})

export type BatchAddSuppressionsOptions = Schema.Schema.Type<
  typeof BatchAddSuppressionsOptionsSchema
>

export const BatchAddSuppressionsResponseSuccessSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        object: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Type of the object.',
            jsonSchemaExamples: ['suppression'],
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique identifier for the suppression.',
            jsonSchemaExamples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing the created suppressions.' }),
  ),
})

export type BatchAddSuppressionsResponseSuccess = Schema.Schema.Type<
  typeof BatchAddSuppressionsResponseSuccessSchema
>

export const BatchRemoveSuppressionsOptionsSchema = Schema.Struct({
  emails: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(1), Schema.isMaxLength(100))
      .annotate({
        description: 'Email addresses to remove from the suppression list.',
        jsonSchemaExamples: [['steve.wozniak@gmail.com']],
      }),
  ),
  ids: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(1), Schema.isMaxLength(100))
      .annotate({
        description: 'Suppression IDs to remove from the suppression list.',
        jsonSchemaExamples: [['e169aa45-1ecf-4183-9955-b1499d5701d3']],
      }),
  ),
}).annotate({ description: 'Provide either `emails` or `ids`, but not both.' })

export type BatchRemoveSuppressionsOptions = Schema.Schema.Type<
  typeof BatchRemoveSuppressionsOptionsSchema
>

export const BatchRemoveSuppressionsResponseSuccessSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        object: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Type of the object.',
            jsonSchemaExamples: ['suppression'],
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique identifier for the suppression.',
            jsonSchemaExamples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          }),
        ),
        deleted: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Indicates whether the suppression was successfully deleted.',
            jsonSchemaExamples: [true],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing the removed suppressions.' }),
  ),
})

export type BatchRemoveSuppressionsResponseSuccess = Schema.Schema.Type<
  typeof BatchRemoveSuppressionsResponseSuccessSchema
>

export const RemoveSuppressionResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['suppression'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the removed suppression.',
      jsonSchemaExamples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the suppression was successfully deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type RemoveSuppressionResponseSuccess = Schema.Schema.Type<
  typeof RemoveSuppressionResponseSuccessSchema
>

export const GetSuppressionResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['suppression'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the suppression.',
      jsonSchemaExamples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address that is suppressed.',
      jsonSchemaExamples: ['steve.wozniak@gmail.com'],
    }),
  ),
  origin: Schema.optionalKey(
    Schema.Literals(['bounce', 'complaint', 'manual']).annotate({
      description: 'Origin of the suppression.',
      jsonSchemaExamples: ['manual'],
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
      jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the suppression was created.',
      jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
    }),
  ),
})

export type GetSuppressionResponseSuccess = Schema.Schema.Type<
  typeof GetSuppressionResponseSuccessSchema
>

export const ListSuppressionsResponseSuccessSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the response object.',
      jsonSchemaExamples: ['list'],
    }),
  ),
  has_more: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there are more results available.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique identifier for the suppression.',
            jsonSchemaExamples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Email address that is suppressed.',
            jsonSchemaExamples: ['steve.wozniak@gmail.com'],
          }),
        ),
        origin: Schema.optionalKey(
          Schema.Literals(['bounce', 'complaint', 'manual']).annotate({
            description: 'Origin of the suppression.',
            jsonSchemaExamples: ['manual'],
          }),
        ),
        source_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
            jsonSchemaExamples: ['479e3145-dd38-476b-932c-529ceb705947'],
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timestamp indicating when the suppression was created.',
            jsonSchemaExamples: ['2023-10-06 23:47:56.678+00'],
          }),
        ),
      }),
    ).annotate({ description: 'Array containing suppression information.' }),
  ),
})

export type ListSuppressionsResponseSuccess = Schema.Schema.Type<
  typeof ListSuppressionsResponseSuccessSchema
>

export const InboxSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'The object type. Always `inbox`.',
    jsonSchemaExamples: ['inbox'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
  name: Schema.String.annotate({
    description:
      'Internal name for the inbox. Recipients do not see it. Falls back to the inbox email address.',
    jsonSchemaExamples: ['Customer Support'],
  }),
  email_address: Schema.String.annotate({
    description: 'The address of the inbox.',
    jsonSchemaExamples: ['support@acme.com'],
  }),
  domain_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the domain that owns the address.',
    jsonSchemaExamples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
  }),
  receiving_address: Schema.NullOr(Schema.String).annotate({
    description: 'The address to forward mail to when forwarding is enabled. `null` otherwise.',
    jsonSchemaExamples: [null],
  }),
  from_name: Schema.NullOr(Schema.String).annotate({
    description: 'The name recipients see when mail is sent from this inbox. `null` when not set.',
    jsonSchemaExamples: ['Ada from Support'],
  }),
  unread: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of unread threads in the Inbox folder.',
    jsonSchemaExamples: [3],
  }),
  drafts: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of unsent drafts.',
    jsonSchemaExamples: [2],
  }),
  last_received: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
    jsonSchemaExamples: ['2026-08-05T14:03:11.229Z'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'ISO 8601 timestamp when the inbox was created.',
    jsonSchemaExamples: ['2026-08-01T09:12:44.512Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'ISO 8601 timestamp when the inbox was last updated.',
    jsonSchemaExamples: ['2026-08-03T10:20:05.118Z'],
  }),
})

export type Inbox = Schema.Schema.Type<typeof InboxSchema>

export const CreateInboxOptionsSchema = Schema.Struct({
  email_address: Schema.String.annotate({
    description:
      'The inbox email address on one of your domains. The API trims and lowercases it. The part before the `@` is at most 64 characters and contains only letters, numbers, and `. _ % -`. A `+` returns a 422. It cannot start or end with a dot or contain two dots in a row.',
    jsonSchemaExamples: ['support@acme.com'],
  }),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'Internal name for the inbox. Recipients do not see it. Max 64 characters. Defaults to `email_address`.',
      jsonSchemaExamples: ['Customer Support'],
    }),
  ),
  from_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 78, {
        expected: 'a string of at most 78 characters',
      }),
    ).annotate({
      description:
        'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string leaves it unset.',
      jsonSchemaExamples: ['Ada from Support'],
    }),
  ),
  forwarding: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When `true`, Resend provisions a receiving address so you can receive mail without adding an MX record. The address is returned in `receiving_address`.',
  }),
})

export type CreateInboxOptions = Schema.Schema.Type<typeof CreateInboxOptionsSchema>

export const CreateInboxResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['inbox'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
})

export type CreateInboxResponseSuccess = Schema.Schema.Type<typeof CreateInboxResponseSuccessSchema>

export const GetInboxResponseSuccessSchema = InboxSchema

export type GetInboxResponseSuccess = Schema.Schema.Type<typeof GetInboxResponseSuccessSchema>

export const ListInboxesResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['list'],
  }),
  has_more: Schema.Boolean.annotate({
    description: 'Indicates if there are more results available.',
    jsonSchemaExamples: [false],
  }),
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the inbox.',
        jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
      }),
      name: Schema.NullOr(Schema.String).annotate({
        description: 'Internal name for the inbox. Recipients do not see it.',
        jsonSchemaExamples: ['Customer Support'],
      }),
      email_address: Schema.String.annotate({
        description: 'The address of the inbox.',
        jsonSchemaExamples: ['support@acme.com'],
      }),
      from_name: Schema.NullOr(Schema.String).annotate({
        description:
          'The name recipients see when mail is sent from this inbox. `null` when not set.',
        jsonSchemaExamples: ['Ada from Support'],
      }),
      unread: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of unread threads in the Inbox folder.',
        jsonSchemaExamples: [3],
      }),
      last_received: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
        jsonSchemaExamples: ['2026-08-05T14:03:11.229Z'],
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'ISO 8601 timestamp when the inbox was created.',
        jsonSchemaExamples: ['2026-08-01T09:12:44.512Z'],
      }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'ISO 8601 timestamp when the inbox was last updated.',
        jsonSchemaExamples: ['2026-08-03T10:20:05.118Z'],
      }),
    }),
  ).annotate({ description: 'Array containing inbox information.' }),
})

export type ListInboxesResponseSuccess = Schema.Schema.Type<typeof ListInboxesResponseSuccessSchema>

export const UpdateInboxOptionsSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
  description: 'Provide at least one of `name` or `from_name`.',
})

export type UpdateInboxOptions = Schema.Schema.Type<typeof UpdateInboxOptionsSchema>

export const UpdateInboxResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'The object type.',
    jsonSchemaExamples: ['inbox'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
})

export type UpdateInboxResponseSuccess = Schema.Schema.Type<typeof UpdateInboxResponseSuccessSchema>

export const RemoveInboxResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'The object type.',
    jsonSchemaExamples: ['inbox'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
  deleted: Schema.Boolean.annotate({
    description: 'Indicates whether the inbox was successfully deleted.',
    jsonSchemaExamples: [true],
  }),
})

export type RemoveInboxResponseSuccess = Schema.Schema.Type<typeof RemoveInboxResponseSuccessSchema>

export const InboxAgentSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'The object type. Always `inbox_agent`.',
    jsonSchemaExamples: ['inbox_agent'],
  }),
  instructions: Schema.NullOr(Schema.String).annotate({
    description:
      'Instructions the agent follows when it handles the threads of the inbox. Null when no instructions are set.',
    jsonSchemaExamples: ['Answer refund questions yourself. Escalate legal threats.'],
  }),
  tone: Schema.NullOr(
    Schema.Literals([
      'concise_professional',
      'concise_casual',
      'expanded_professional',
      'expanded_casual',
    ]),
  ).annotate({
    description: 'The tone the agent writes in. Null when no tone is set.',
    jsonSchemaExamples: ['concise_professional'],
  }),
  actions: Schema.Array(
    Schema.Literals([
      'draft_reply',
      'forward_thread',
      'add_labels',
      'assign_thread',
      'mark_as_spam',
      'archive',
      'move_to_trash',
    ]),
  ).annotate({
    description:
      'The actions the agent can take, in the order of the enum. Empty when no actions are enabled.',
    jsonSchemaExamples: [['draft_reply', 'add_labels']],
  }),
})

export type InboxAgent = Schema.Schema.Type<typeof InboxAgentSchema>

export const GetInboxAgentResponseSuccessSchema = InboxAgentSchema

export type GetInboxAgentResponseSuccess = Schema.Schema.Type<
  typeof GetInboxAgentResponseSuccessSchema
>

export const UpdateInboxAgentOptionsSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
]).annotate({
  description:
    'At least one of `instructions`, `tone`, or `actions` must be provided. Omitted fields keep their current value.',
})

export type UpdateInboxAgentOptions = Schema.Schema.Type<typeof UpdateInboxAgentOptionsSchema>

export const UpdateInboxAgentResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'The object type. Always `inbox_agent`.',
    jsonSchemaExamples: ['inbox_agent'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox agent.',
    jsonSchemaExamples: ['a1f84a4e-6f2b-4f0a-9c1d-8a2e5b3c7d90'],
  }),
})

export type UpdateInboxAgentResponseSuccess = Schema.Schema.Type<
  typeof UpdateInboxAgentResponseSuccessSchema
>

export const InboxLabelSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the label.',
    jsonSchemaExamples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the label.',
    jsonSchemaExamples: ['Urgent'],
  }),
  color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)).annotate({
    description: 'The color of the label, as a `#RRGGBB` hex color in uppercase.',
    jsonSchemaExamples: ['#E93D82'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the label was created.',
    jsonSchemaExamples: ['2026-08-05T14:07:42.881Z'],
  }),
})

export type InboxLabel = Schema.Schema.Type<typeof InboxLabelSchema>

export const ListInboxLabelsResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['list'],
  }),
  data: Schema.Array(InboxLabelSchema).annotate({
    description: 'The labels on the inbox, oldest first.',
  }),
})

export type ListInboxLabelsResponseSuccess = Schema.Schema.Type<
  typeof ListInboxLabelsResponseSuccessSchema
>

export const CreateInboxLabelOptionsSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
    jsonSchemaExamples: ['Urgent'],
  }),
  color: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)).annotate({
      description:
        'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
      jsonSchemaExamples: ['#E93D82'],
    }),
  ),
})

export type CreateInboxLabelOptions = Schema.Schema.Type<typeof CreateInboxLabelOptionsSchema>

export const CreateInboxLabelResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['inbox_label'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the label.',
    jsonSchemaExamples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
  }),
})

export type CreateInboxLabelResponseSuccess = Schema.Schema.Type<
  typeof CreateInboxLabelResponseSuccessSchema
>

export const UpdateInboxLabelOptionsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
      jsonSchemaExamples: ['Billing'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)).annotate({
      description:
        'A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.',
      jsonSchemaExamples: ['#F76B15'],
    }),
  ),
})

export type UpdateInboxLabelOptions = Schema.Schema.Type<typeof UpdateInboxLabelOptionsSchema>

export const UpdateInboxLabelResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['inbox_label'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the updated label.',
    jsonSchemaExamples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
  }),
})

export type UpdateInboxLabelResponseSuccess = Schema.Schema.Type<
  typeof UpdateInboxLabelResponseSuccessSchema
>

export const RemoveInboxLabelResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['inbox_label'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the removed label.',
    jsonSchemaExamples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
  }),
  deleted: Schema.Boolean.annotate({
    description: 'Indicates whether the label was deleted.',
    jsonSchemaExamples: [true],
  }),
})

export type RemoveInboxLabelResponseSuccess = Schema.Schema.Type<
  typeof RemoveInboxLabelResponseSuccessSchema
>

export const InboxThreadLabelSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the label.',
    jsonSchemaExamples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the label.',
    jsonSchemaExamples: ['Urgent'],
  }),
  color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)).annotate({
    description: 'The color of the label, as a `#RRGGBB` hex color in uppercase.',
    jsonSchemaExamples: ['#E93D82'],
  }),
})

export type InboxThreadLabel = Schema.Schema.Type<typeof InboxThreadLabelSchema>

export const InboxThreadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the thread.',
    jsonSchemaExamples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
  }),
  subject: Schema.NullOr(Schema.String).annotate({
    description: 'The subject of the thread.',
    jsonSchemaExamples: ['Refund for order 1041'],
  }),
  from: Schema.NullOr(Schema.String).annotate({
    description: 'The sender email address. Can include the display name.',
    jsonSchemaExamples: ['ada@example.org'],
  }),
  to: Schema.Array(Schema.String).annotate({
    description:
      'The recipients of the most recent email. For a received email, these are the addresses it was delivered to, not the full `To` header.',
    jsonSchemaExamples: [['support@example.com']],
  }),
  cc: Schema.Array(Schema.String).annotate({
    description: 'The CC recipients of the most recent email.',
    jsonSchemaExamples: [[]],
  }),
  bcc: Schema.Array(Schema.String).annotate({
    description: 'The BCC recipients of the most recent email. Always empty for a received email.',
    jsonSchemaExamples: [[]],
  }),
  labels: Schema.Array(InboxThreadLabelSchema).annotate({
    description: 'The labels attached to the thread.',
  }),
  email_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of emails in the thread.',
    jsonSchemaExamples: [2],
  }),
  has_attachment: Schema.Boolean.annotate({
    description: 'Whether the most recent email in the thread has an attachment.',
    jsonSchemaExamples: [true],
  }),
  has_draft: Schema.Boolean.annotate({
    description: 'Whether the thread has an unsent draft.',
    jsonSchemaExamples: [false],
  }),
  read: Schema.Boolean.annotate({
    description: 'True only when every email in the thread is read.',
    jsonSchemaExamples: [false],
  }),
  received_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the thread was last active.',
    jsonSchemaExamples: ['2026-08-05T14:03:11.229Z'],
  }),
  folder: Schema.Literals(['inbox', 'archive', 'spam', 'sent', 'trash']).annotate({
    description:
      'The folder the thread is in. Every thread is in exactly one folder. `inbox` holds threads with at least one received email. `archive` and `spam` hold threads moved there. `trash` holds threads scheduled for deletion in 30 days. `sent` holds threads whose emails are all outbound, and is assigned automatically.',
    jsonSchemaExamples: ['inbox'],
  }),
}).annotate({ description: "A thread as it appears in the list of an inbox's threads." })

export type InboxThread = Schema.Schema.Type<typeof InboxThreadSchema>

export const InboxThreadSearchResultSchema = (() => {
  const M0 = InboxThreadSchema
  const M1 = Schema.Struct({
    matched_email_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of the email in the thread that matched the search. When `query` has words or phrases, it is the most relevant match. Otherwise, it is the newest. It is the same `id` that the list thread emails endpoint returns, so use it as `email_id` with the get, reply and forward endpoints. Null when the search index returns no matched email for the thread.',
      jsonSchemaExamples: ['e8a3f1c6-2b9d-4e5a-a7c4-9d1b6f3e2a80'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type InboxThreadSearchResult = Schema.Schema.Type<typeof InboxThreadSearchResultSchema>

export const InboxThreadSummarySchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'The object type.',
    jsonSchemaExamples: ['inbox_thread'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the thread.',
    jsonSchemaExamples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
  }),
  subject: Schema.NullOr(Schema.String).annotate({
    description: 'The subject of the thread.',
    jsonSchemaExamples: ['Refund for order 1041'],
  }),
  folder: Schema.Literals(['inbox', 'archive', 'spam', 'sent', 'trash']).annotate({
    description: 'The folder the thread is in.',
    jsonSchemaExamples: ['inbox'],
  }),
  labels: Schema.Array(InboxThreadLabelSchema).annotate({
    description: 'The labels attached to the thread.',
  }),
  read: Schema.Boolean.annotate({
    description: 'True only when every email in the thread is read.',
    jsonSchemaExamples: [false],
  }),
}).annotate({ description: 'The summary of a single thread.' })

export type InboxThreadSummary = Schema.Schema.Type<typeof InboxThreadSummarySchema>

export const ListInboxThreadsResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['list'],
  }),
  has_more: Schema.Boolean.annotate({
    description: 'Indicates if there are more results available.',
    jsonSchemaExamples: [true],
  }),
  data: Schema.Array(InboxThreadSchema).annotate({
    description: 'The matching threads, most recently active first.',
  }),
})

export type ListInboxThreadsResponseSuccess = Schema.Schema.Type<
  typeof ListInboxThreadsResponseSuccessSchema
>

export const SearchInboxThreadsResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['list'],
  }),
  has_more: Schema.Boolean.annotate({
    description: 'Indicates if there are more results available.',
    jsonSchemaExamples: [true],
  }),
  data: Schema.Array(InboxThreadSearchResultSchema).annotate({
    description: 'The matching threads, most recently active first.',
  }),
})

export type SearchInboxThreadsResponseSuccess = Schema.Schema.Type<
  typeof SearchInboxThreadsResponseSuccessSchema
>

export const GetInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type GetInboxThreadResponseSuccess = Schema.Schema.Type<
  typeof GetInboxThreadResponseSuccessSchema
>

export const UpdateInboxThreadOptionsSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
]).annotate({
  description:
    'At least one of `read` or `folder` is required. Use the thread labels endpoints to change labels.',
})

export type UpdateInboxThreadOptions = Schema.Schema.Type<typeof UpdateInboxThreadOptionsSchema>

export const UpdateInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type UpdateInboxThreadResponseSuccess = Schema.Schema.Type<
  typeof UpdateInboxThreadResponseSuccessSchema
>

export const AddInboxThreadLabelsOptionsSchema = Schema.Struct({
  labels: Schema.Array(Schema.String.check(Schema.isUUID()))
    .check(Schema.isMinLength(1), Schema.isMaxLength(10))
    .annotate({
      description:
        'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
      jsonSchemaExamples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']],
    }),
})

export type AddInboxThreadLabelsOptions = Schema.Schema.Type<
  typeof AddInboxThreadLabelsOptionsSchema
>

export const SetInboxThreadLabelsOptionsSchema = Schema.Struct({
  labels: Schema.Array(Schema.String.check(Schema.isUUID()))
    .check(Schema.isMaxLength(100))
    .annotate({
      description:
        'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
      jsonSchemaExamples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']],
    }),
})

export type SetInboxThreadLabelsOptions = Schema.Schema.Type<
  typeof SetInboxThreadLabelsOptionsSchema
>

export const InboxThreadLabelListSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['list'],
  }),
  data: Schema.Array(InboxThreadLabelSchema).annotate({
    description: 'Every label on the thread after the change.',
  }),
})

export type InboxThreadLabelList = Schema.Schema.Type<typeof InboxThreadLabelListSchema>

export const AddInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type AddInboxThreadLabelsResponseSuccess = Schema.Schema.Type<
  typeof AddInboxThreadLabelsResponseSuccessSchema
>

export const SetInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type SetInboxThreadLabelsResponseSuccess = Schema.Schema.Type<
  typeof SetInboxThreadLabelsResponseSuccessSchema
>

export const RemoveInboxThreadLabelResponseSuccessSchema = InboxThreadLabelListSchema

export type RemoveInboxThreadLabelResponseSuccess = Schema.Schema.Type<
  typeof RemoveInboxThreadLabelResponseSuccessSchema
>

export const RemoveInboxThreadResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'The object type.',
    jsonSchemaExamples: ['inbox_thread'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the thread.',
    jsonSchemaExamples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
  }),
  deleted: Schema.Boolean.annotate({
    description:
      'True when this call moved the thread to `trash`. False when the thread was already there.',
    jsonSchemaExamples: [true],
  }),
})

export type RemoveInboxThreadResponseSuccess = Schema.Schema.Type<
  typeof RemoveInboxThreadResponseSuccessSchema
>

export const InboxThreadEmailAttachmentSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the attachment.',
    jsonSchemaExamples: ['9d4f2b81-6c3a-4e7d-8b12-0a5c6d7e8f90'],
  }),
  filename: Schema.NullOr(Schema.String).annotate({
    description: 'The filename of the attachment.',
    jsonSchemaExamples: ['receipt.pdf'],
  }),
  size: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The size of the attachment in bytes.',
    jsonSchemaExamples: [20841],
  }),
})

export type InboxThreadEmailAttachment = Schema.Schema.Type<typeof InboxThreadEmailAttachmentSchema>

export const InboxThreadEmailSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the message.',
    jsonSchemaExamples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'],
  }),
  direction: Schema.Literals(['inbound', 'outbound']).annotate({
    description:
      'Whether the inbox received the message (`inbound`) or sent it (`outbound`). A message the inbox sent to itself is `inbound`, so a reply to it goes to its sender.',
    jsonSchemaExamples: ['inbound'],
  }),
  from: Schema.String.annotate({
    description:
      'Sender email address. Includes the display name when the sender has one, in the format "Name <sender@domain.com>".',
    jsonSchemaExamples: ['Ada Lovelace <ada@example.org>'],
  }),
  to: Schema.Array(Schema.String).annotate({
    description:
      'The recipients of the message. For a received message, these are the addresses it was delivered to, not the full `To` header.',
    jsonSchemaExamples: [['support@acme.com']],
  }),
  cc: Schema.Array(Schema.String).annotate({
    description: 'The CC recipients of the message.',
    jsonSchemaExamples: [[]],
  }),
  bcc: Schema.Array(Schema.String).annotate({
    description: 'The BCC recipients of the message. Always empty for a received message.',
    jsonSchemaExamples: [[]],
  }),
  reply_to: Schema.Array(Schema.String).annotate({
    description: 'The Reply-To addresses of the message.',
    jsonSchemaExamples: [['replies@example.org']],
  }),
  subject: Schema.NullOr(Schema.String).annotate({
    description: 'The subject of the message.',
    jsonSchemaExamples: ['Refund for order 1041'],
  }),
  message_id: Schema.NullOr(Schema.String).annotate({
    description: 'The Message-ID header of the message.',
    jsonSchemaExamples: ['<1041@example.org>'],
  }),
  html: Schema.NullOr(Schema.String).annotate({
    description: 'The HTML body.',
    jsonSchemaExamples: ['<p>Could I get a refund for order 1041?</p>'],
  }),
  text: Schema.NullOr(Schema.String).annotate({
    description: 'The plain-text body.',
    jsonSchemaExamples: ['Could I get a refund for order 1041?'],
  }),
  attachments: Schema.Array(InboxThreadEmailAttachmentSchema).annotate({
    description: 'The attachments of the message.',
  }),
  read: Schema.Boolean.annotate({
    description: 'Whether the message has been read.',
    jsonSchemaExamples: [false],
  }),
  received_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the inbox received the message, or when the inbox sent it.',
    jsonSchemaExamples: ['2026-08-05T14:03:11.229Z'],
  }),
})

export type InboxThreadEmail = Schema.Schema.Type<typeof InboxThreadEmailSchema>

export const ListInboxThreadEmailsResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['list'],
  }),
  has_more: Schema.Boolean.annotate({
    description: 'Indicates if there are more results available.',
    jsonSchemaExamples: [false],
  }),
  data: Schema.Array(InboxThreadEmailSchema).annotate({
    description: 'The messages of the thread on this page, oldest first.',
  }),
})

export type ListInboxThreadEmailsResponseSuccess = Schema.Schema.Type<
  typeof ListInboxThreadEmailsResponseSuccessSchema
>

export const GetInboxThreadEmailResponseSuccessSchema = InboxThreadEmailSchema

export type GetInboxThreadEmailResponseSuccess = Schema.Schema.Type<
  typeof GetInboxThreadEmailResponseSuccessSchema
>

export const ReplyInboxThreadEmailOptionsSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
]).annotate({ description: 'At least one of `html` or `text` must contain more than whitespace.' })

export type ReplyInboxThreadEmailOptions = Schema.Schema.Type<
  typeof ReplyInboxThreadEmailOptionsSchema
>

export const ReplyInboxThreadEmailResponseSuccessSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the sent email. Use it with the emails endpoints.',
    jsonSchemaExamples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'],
  }),
})

export type ReplyInboxThreadEmailResponseSuccess = Schema.Schema.Type<
  typeof ReplyInboxThreadEmailResponseSuccessSchema
>

export const ForwardInboxThreadEmailOptionsSchema = Schema.Struct({
  to: Schema.Union([
    Schema.String,
    Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ]).annotate({
    description:
      'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
    jsonSchemaExamples: [['colleague@example.org']],
  }),
  cc: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
      Schema.Null,
    ]).annotate({
      description:
        'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      jsonSchemaExamples: [['billing@acme.com']],
    }),
  ),
  bcc: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
      Schema.Null,
    ]).annotate({
      description:
        'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      jsonSchemaExamples: [['records@acme.com']],
    }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An HTML note sent above the quoted original.',
      jsonSchemaExamples: ['<p>Flagging this refund request for you.</p>'],
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A plain-text note sent above the quoted original.',
      jsonSchemaExamples: ['Flagging this refund request for you.'],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
      jsonSchemaExamples: ['Fwd: Refund for order 1041'],
    }),
  ),
  attachments: Schema.optionalKey(
    Schema.NullOr(Schema.Array(AttachmentSchema)).annotate({
      description:
        'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description:
        'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
      jsonSchemaExamples: [{ 'X-Ticket-Id': '4821' }],
    }),
  ),
})

export type ForwardInboxThreadEmailOptions = Schema.Schema.Type<
  typeof ForwardInboxThreadEmailOptionsSchema
>

export const ForwardInboxThreadEmailResponseSuccessSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the sent email. Use it with the emails endpoints.',
    jsonSchemaExamples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'],
  }),
})

export type ForwardInboxThreadEmailResponseSuccess = Schema.Schema.Type<
  typeof ForwardInboxThreadEmailResponseSuccessSchema
>

export const InboxDraftAttachmentInputSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content of the file, encoded in base64. It cannot be empty. Required without `path`.',
      jsonSchemaExamples: ['aGVsbG8gZTJl'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL to download the file from, starting with `http` or `https`. Required without `content`. A file that cannot be downloaded returns a 422, and so does a request whose downloads take more than 20 seconds together.',
      jsonSchemaExamples: ['https://example.com/invoice.pdf'],
    }),
  ),
  filename: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The filename of the attachment. A blocked file type returns a 422.',
    jsonSchemaExamples: ['receipt.pdf'],
  }),
  content_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'The MIME type of the attachment. It must be a valid MIME type, such as `application/pdf`, or the request returns a 422. Required with `content`. With `path`, it defaults to the content type of the downloaded file.',
      jsonSchemaExamples: ['application/pdf'],
    }),
  ),
}).annotate({
  description:
    'A file to store on a draft. Send either `content` or a `path` URL. Unlike `POST /emails` attachments, a `path` file is downloaded when the request is made, not when the draft is sent, and a draft attachment cannot use `content_id`. When both `content` and `path` are sent, `path` is ignored.',
})

export type InboxDraftAttachmentInput = Schema.Schema.Type<typeof InboxDraftAttachmentInputSchema>

export const InboxDraftAttachmentSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the attachment.',
    jsonSchemaExamples: ['5c1e9d2a-7b3f-4e8a-9c6d-2f0a1b3c4d5e'],
  }),
  filename: Schema.String.annotate({
    description: 'The filename of the attachment.',
    jsonSchemaExamples: ['receipt.pdf'],
  }),
  content_type: Schema.String.annotate({
    description: 'The MIME type of the attachment.',
    jsonSchemaExamples: ['application/pdf'],
  }),
  size: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The size of the attachment in bytes.',
    jsonSchemaExamples: [20841],
  }),
}).annotate({ description: 'A file stored on a draft.' })

export type InboxDraftAttachment = Schema.Schema.Type<typeof InboxDraftAttachmentSchema>

export const InboxDraftSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'The object type.',
    jsonSchemaExamples: ['inbox_draft'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the draft.',
    jsonSchemaExamples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
  }),
  type: Schema.Literals(['standalone', 'reply']).annotate({
    description:
      '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
    jsonSchemaExamples: ['standalone'],
  }),
  to: Schema.NullOr(Schema.Array(Schema.String)).annotate({
    description: 'The recipients. `null` or empty when no recipients are set.',
    jsonSchemaExamples: [['ada@example.org']],
  }),
  cc: Schema.Array(Schema.String).annotate({
    description: 'The CC recipients.',
    jsonSchemaExamples: [[]],
  }),
  bcc: Schema.Array(Schema.String).annotate({
    description: 'The BCC recipients.',
    jsonSchemaExamples: [[]],
  }),
  subject: Schema.NullOr(Schema.String).annotate({
    description: 'The subject.',
    jsonSchemaExamples: ['Refund for order 1041'],
  }),
  html: Schema.NullOr(Schema.String).annotate({
    description: 'The HTML body.',
    jsonSchemaExamples: ['<p>Refund issued for order 1041.</p>'],
  }),
  text: Schema.NullOr(Schema.String).annotate({
    description: 'The plain text body. A reply draft created without a body has an empty string.',
    jsonSchemaExamples: ['Refund issued for order 1041.'],
  }),
  thread_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The Thread ID when the draft is a reply. `null` otherwise.',
    jsonSchemaExamples: [null],
  }),
  reply_to_email_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The Email ID the draft replies to. `null` otherwise.',
    jsonSchemaExamples: [null],
  }),
  email_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'The ID of the outbound email queued when the draft was sent. `null` until the draft is sent.',
    jsonSchemaExamples: [null],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the draft was created.',
    jsonSchemaExamples: ['2026-08-05T14:12:04.110Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the draft was last saved.',
    jsonSchemaExamples: ['2026-08-05T14:12:04.110Z'],
  }),
  attachments: Schema.Array(InboxDraftAttachmentSchema).annotate({
    description: 'The files stored on the draft.',
  }),
})

export type InboxDraft = Schema.Schema.Type<typeof InboxDraftSchema>

export const InboxDraftListItemSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the draft.',
    jsonSchemaExamples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
  }),
  type: Schema.Literals(['standalone', 'reply']).annotate({
    description:
      '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
    jsonSchemaExamples: ['standalone'],
  }),
  to: Schema.NullOr(Schema.Array(Schema.String)).annotate({
    description: 'The recipients. `null` or empty when no recipients are set.',
    jsonSchemaExamples: [['ada@example.org']],
  }),
  cc: Schema.Array(Schema.String).annotate({
    description: 'The CC recipients.',
    jsonSchemaExamples: [[]],
  }),
  bcc: Schema.Array(Schema.String).annotate({
    description: 'The BCC recipients.',
    jsonSchemaExamples: [[]],
  }),
  subject: Schema.NullOr(Schema.String).annotate({
    description: 'The subject.',
    jsonSchemaExamples: ['Refund for order 1041'],
  }),
  snippet: Schema.NullOr(Schema.String).annotate({
    description: 'A short preview of the body.',
    jsonSchemaExamples: ['Refund issued for order 1041.'],
  }),
  thread_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The Thread ID when the draft is a reply. `null` otherwise.',
    jsonSchemaExamples: [null],
  }),
  reply_to_email_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The Email ID the draft replies to. `null` otherwise.',
    jsonSchemaExamples: [null],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the draft was last saved.',
    jsonSchemaExamples: ['2026-08-05T14:12:04.110Z'],
  }),
  attachments: Schema.Array(InboxDraftAttachmentSchema).annotate({
    description: 'The files stored on the draft.',
  }),
})

export type InboxDraftListItem = Schema.Schema.Type<typeof InboxDraftListItemSchema>

export const ListInboxDraftsResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['list'],
  }),
  has_more: Schema.Boolean.annotate({
    description: 'Indicates if there are more results available.',
    jsonSchemaExamples: [false],
  }),
  data: Schema.Array(InboxDraftListItemSchema).annotate({
    description: 'The unsent drafts on this page, most recently updated first.',
  }),
})

export type ListInboxDraftsResponseSuccess = Schema.Schema.Type<
  typeof ListInboxDraftsResponseSuccessSchema
>

export const CreateInboxDraftOptionsSchema = Schema.Struct({
  to: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
      Schema.Null,
    ]).annotate({
      description:
        'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      jsonSchemaExamples: [['ada@example.org']],
    }),
  ),
  cc: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
      Schema.Null,
    ]).annotate({
      description:
        'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
    }),
  ),
  bcc: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
      Schema.Null,
    ]).annotate({
      description:
        'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ).annotate({
      description:
        'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
      jsonSchemaExamples: ['Refund for order 1041'],
    }),
  ),
  html: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The HTML body.',
      jsonSchemaExamples: ['<p>Refund issued for order 1041.</p>'],
    }),
  ),
  text: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The plain text body.',
      jsonSchemaExamples: ['Refund issued for order 1041.'],
    }),
  ),
  attachments: Schema.optionalKey(
    Schema.NullOr(Schema.Array(InboxDraftAttachmentInputSchema)).annotate({
      description:
        'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422.',
    }),
  ),
  thread_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Thread ID to reply in. Must be sent with `reply_to_email_id`.',
      jsonSchemaExamples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
    }),
  ),
  reply_to_email_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
      jsonSchemaExamples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'],
    }),
  ),
}).annotate({
  description:
    'At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. `thread_id` and `reply_to_email_id` must be sent together or not at all.',
})

export type CreateInboxDraftOptions = Schema.Schema.Type<typeof CreateInboxDraftOptionsSchema>

export const CreateInboxDraftResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'Type of the response object.',
    jsonSchemaExamples: ['inbox_draft'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the draft.',
    jsonSchemaExamples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
  }),
})

export type CreateInboxDraftResponseSuccess = Schema.Schema.Type<
  typeof CreateInboxDraftResponseSuccessSchema
>

export const GetInboxDraftResponseSuccessSchema = InboxDraftSchema

export type GetInboxDraftResponseSuccess = Schema.Schema.Type<
  typeof GetInboxDraftResponseSuccessSchema
>

export const UpdateInboxDraftOptionsSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
]).annotate({
  description:
    'Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Omitted fields are left unchanged. Setting `text` or `html` replaces the whole body, so the body part you omit becomes `null`. The merged draft must contain at least one non-empty field, and its combined recipients cannot exceed 50.',
})

export type UpdateInboxDraftOptions = Schema.Schema.Type<typeof UpdateInboxDraftOptionsSchema>

export const UpdateInboxDraftResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'The object type. Always `inbox_draft`.',
    jsonSchemaExamples: ['inbox_draft'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the draft.',
    jsonSchemaExamples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
  }),
})

export type UpdateInboxDraftResponseSuccess = Schema.Schema.Type<
  typeof UpdateInboxDraftResponseSuccessSchema
>

export const RemoveInboxDraftResponseSuccessSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'The object type.',
    jsonSchemaExamples: ['inbox_draft'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the draft.',
    jsonSchemaExamples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
  }),
  deleted: Schema.Literal(true).annotate({
    description: 'Indicates whether the draft was successfully deleted.',
    jsonSchemaExamples: [true],
  }),
})

export type RemoveInboxDraftResponseSuccess = Schema.Schema.Type<
  typeof RemoveInboxDraftResponseSuccessSchema
>

export const SendInboxDraftOptionsSchema = Schema.Struct({
  headers: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description:
        'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
      jsonSchemaExamples: [{ 'X-Ticket-Id': '4821' }],
    }),
  ),
})

export type SendInboxDraftOptions = Schema.Schema.Type<typeof SendInboxDraftOptionsSchema>

export const SendInboxDraftResponseSuccessSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the sent email. Use it with the emails endpoints.',
    jsonSchemaExamples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'],
  }),
})

export type SendInboxDraftResponseSuccess = Schema.Schema.Type<
  typeof SendInboxDraftResponseSuccessSchema
>

export const InboxEventSourceSchema = Schema.Literals([
  'api',
  'dashboard',
  'agent',
  'system',
]).annotate({ description: 'What made the change.', jsonSchemaExamples: ['dashboard'] })

export type InboxEventSource = Schema.Schema.Type<typeof InboxEventSourceSchema>

export const InboxEventEmailAttachmentSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the attachment.',
    jsonSchemaExamples: ['2a0c9ce0-3112-4728-976e-47ddcd16a318'],
  }),
  filename: Schema.NullOr(Schema.String).annotate({
    description: 'The filename of the attachment.',
    jsonSchemaExamples: ['invoice.pdf'],
  }),
  size: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The size of the attachment in bytes.',
    jsonSchemaExamples: [48213],
  }),
}).annotate({ description: 'An attachment on an email in an inbox webhook event.' })

export type InboxEventEmailAttachment = Schema.Schema.Type<typeof InboxEventEmailAttachmentSchema>

export const InboxEventEmailSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the email.',
    jsonSchemaExamples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
  }),
  direction: Schema.Literals(['inbound', 'outbound']).annotate({
    description: 'Whether the email was received by the inbox or sent from it.',
    jsonSchemaExamples: ['inbound'],
  }),
  from: Schema.String.annotate({
    description: 'The sender, as an address or as `Name <address>`.',
    jsonSchemaExamples: ['Steve Wozniak <steve@acme.com>'],
  }),
  to: Schema.Array(Schema.String).annotate({
    description: 'The recipients of the email.',
    jsonSchemaExamples: [['support@acme.com']],
  }),
  cc: Schema.Array(Schema.String).annotate({ description: 'The CC recipients of the email.' }),
  bcc: Schema.Array(Schema.String).annotate({ description: 'The BCC recipients of the email.' }),
  reply_to: Schema.Array(Schema.String).annotate({ description: 'The Reply-To addresses.' }),
  subject: Schema.NullOr(Schema.String).annotate({
    description: 'The subject of the email.',
    jsonSchemaExamples: ['Question about my invoice'],
  }),
  message_id: Schema.NullOr(Schema.String).annotate({
    description: 'The Message-ID header of the email.',
    jsonSchemaExamples: ['<CAF7c1f0a2e5d3b@mail.acme.com>'],
  }),
  attachments: Schema.Array(InboxEventEmailAttachmentSchema).annotate({
    description: 'The attachments on the email.',
  }),
  read: Schema.Boolean.annotate({
    description: 'Whether the email has been read.',
    jsonSchemaExamples: [false],
  }),
  received_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the email arrived or was sent.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
}).annotate({
  description: 'The email carried by an inbox webhook event. It has no `html` or `text`.',
})

export type InboxEventEmail = Schema.Schema.Type<typeof InboxEventEmailSchema>

export const InboxEventDraftSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: 'The object type. Always `inbox_draft`.',
    jsonSchemaExamples: ['inbox_draft'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the draft.',
    jsonSchemaExamples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'],
  }),
  type: Schema.Literals(['standalone', 'reply']).annotate({
    description: '`standalone` for a new conversation, or `reply`.',
    jsonSchemaExamples: ['reply'],
  }),
  to: Schema.NullOr(Schema.Array(Schema.String)).annotate({
    description: 'The recipients.',
    jsonSchemaExamples: [['steve@acme.com']],
  }),
  cc: Schema.Array(Schema.String).annotate({ description: 'The CC recipients.' }),
  bcc: Schema.Array(Schema.String).annotate({ description: 'The BCC recipients.' }),
  subject: Schema.NullOr(Schema.String).annotate({
    description: 'The subject.',
    jsonSchemaExamples: ['Re: Question about my invoice'],
  }),
  thread_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The ID of the thread when this draft is a reply. Null otherwise.',
    jsonSchemaExamples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
  }),
  reply_to_email_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The ID of the email this draft replies to. Null otherwise.',
    jsonSchemaExamples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
  }),
  email_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The ID of the queued outbound email after send. Null until then.',
    jsonSchemaExamples: [null],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the draft was created.',
    jsonSchemaExamples: ['2026-09-29T11:58:00.000Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the draft was last saved.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  attachments: Schema.Array(InboxDraftAttachmentSchema).annotate({
    description: 'The files stored on the draft.',
  }),
}).annotate({
  description: 'The draft carried by an inbox webhook event. It has no `html` or `text`.',
})

export type InboxEventDraft = Schema.Schema.Type<typeof InboxEventDraftSchema>

export const InboxEventDataSchema = Schema.Struct({
  source: InboxEventSourceSchema,
  inbox_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
  inbox: Schema.optionalKey(
    InboxSchema.annotate({
      description:
        'The inbox as it is when the webhook is sent. Absent when the inbox no longer exists.',
    }),
  ),
}).annotate({ description: 'The data of an `inbox.created` or `inbox.updated` event.' })

export type InboxEventData = Schema.Schema.Type<typeof InboxEventDataSchema>

export const InboxDeletedEventDataSchema = Schema.Struct({
  source: InboxEventSourceSchema,
  inbox_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
}).annotate({ description: 'The data of an `inbox.deleted` event.' })

export type InboxDeletedEventData = Schema.Schema.Type<typeof InboxDeletedEventDataSchema>

export const InboxThreadEmailEventDataSchema = Schema.Struct({
  source: InboxEventSourceSchema,
  inbox_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
  thread_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the thread.',
    jsonSchemaExamples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
  }),
  email_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the email.',
    jsonSchemaExamples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
  }),
  thread: Schema.optionalKey(
    InboxThreadSummarySchema.annotate({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }),
  ),
  email: Schema.optionalKey(
    InboxEventEmailSchema.annotate({
      description:
        'The email as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Thread Email. Absent when the email no longer exists.',
    }),
  ),
}).annotate({
  description:
    'The data of an `inbox.thread.created`, `inbox.email.received` or `inbox.email.sent` event.',
})

export type InboxThreadEmailEventData = Schema.Schema.Type<typeof InboxThreadEmailEventDataSchema>

export const InboxThreadFolderUpdatedEventDataSchema = Schema.Struct({
  from: Schema.Literals(['inbox', 'archive', 'spam', 'trash']).annotate({
    description: 'The folder the thread was in.',
    jsonSchemaExamples: ['inbox'],
  }),
  to: Schema.Literals(['inbox', 'archive', 'spam', 'trash']).annotate({
    description: 'The folder the thread moved to.',
    jsonSchemaExamples: ['archive'],
  }),
  source: InboxEventSourceSchema,
  inbox_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
  thread_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the thread.',
    jsonSchemaExamples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
  }),
  thread: Schema.optionalKey(
    InboxThreadSummarySchema.annotate({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }),
  ),
}).annotate({ description: 'The data of an `inbox.thread.folder.updated` event.' })

export type InboxThreadFolderUpdatedEventData = Schema.Schema.Type<
  typeof InboxThreadFolderUpdatedEventDataSchema
>

export const InboxThreadAssignedEventDataSchema = Schema.Struct({
  assignee_email: Schema.NullOr(Schema.String).annotate({
    description: 'The email of the member the thread is now assigned to.',
    jsonSchemaExamples: ['ada@acme.com'],
  }),
  assigned_by_email: Schema.NullOr(Schema.String).annotate({
    description: 'The email of the member who made the assignment. Null when no member made it.',
    jsonSchemaExamples: ['grace@acme.com'],
  }),
  previous_assignee_email: Schema.NullOr(Schema.String).annotate({
    description:
      'The email of the member the thread was assigned to before. Null when it was unassigned.',
    jsonSchemaExamples: [null],
  }),
  source: InboxEventSourceSchema,
  inbox_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
  thread_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the thread.',
    jsonSchemaExamples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
  }),
  thread: Schema.optionalKey(
    InboxThreadSummarySchema.annotate({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }),
  ),
}).annotate({ description: 'The data of an `inbox.thread.assigned` event.' })

export type InboxThreadAssignedEventData = Schema.Schema.Type<
  typeof InboxThreadAssignedEventDataSchema
>

export const InboxThreadUnassignedEventDataSchema = Schema.Struct({
  previous_assignee_email: Schema.NullOr(Schema.String).annotate({
    description: 'The email of the member the thread was assigned to.',
    jsonSchemaExamples: ['ada@acme.com'],
  }),
  source: InboxEventSourceSchema,
  inbox_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
  thread_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the thread.',
    jsonSchemaExamples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
  }),
  thread: Schema.optionalKey(
    InboxThreadSummarySchema.annotate({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }),
  ),
}).annotate({ description: 'The data of an `inbox.thread.unassigned` event.' })

export type InboxThreadUnassignedEventData = Schema.Schema.Type<
  typeof InboxThreadUnassignedEventDataSchema
>

export const InboxThreadLabelsUpdatedEventDataSchema = Schema.Struct({
  added: Schema.Array(InboxThreadLabelSchema).annotate({
    description: 'The labels applied to the thread.',
  }),
  removed: Schema.Array(InboxThreadLabelSchema).annotate({
    description: 'The labels removed from the thread.',
  }),
  source: InboxEventSourceSchema,
  inbox_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
  thread_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the thread.',
    jsonSchemaExamples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
  }),
  thread: Schema.optionalKey(
    InboxThreadSummarySchema.annotate({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }),
  ),
}).annotate({
  description:
    'The data of an `inbox.thread.labels.updated` event. Adding labels fills only `added`. Removing one label fills only `removed`. Setting the labels of a thread can fill both.',
})

export type InboxThreadLabelsUpdatedEventData = Schema.Schema.Type<
  typeof InboxThreadLabelsUpdatedEventDataSchema
>

export const InboxDraftEventDataSchema = Schema.Struct({
  source: InboxEventSourceSchema,
  inbox_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
  thread_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the thread. Only on reply drafts.',
      jsonSchemaExamples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
    }),
  ),
  draft_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the draft.',
    jsonSchemaExamples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'],
  }),
  thread: Schema.optionalKey(
    InboxThreadSummarySchema.annotate({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists. Only on reply drafts.',
    }),
  ),
  draft: Schema.optionalKey(
    InboxEventDraftSchema.annotate({
      description:
        'The draft as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Draft. Absent when the draft no longer exists.',
    }),
  ),
}).annotate({
  description:
    'The data of an `inbox.draft.created`, `inbox.draft.updated` or `inbox.draft.deleted` event.',
})

export type InboxDraftEventData = Schema.Schema.Type<typeof InboxDraftEventDataSchema>

export const InboxDraftSentEventDataSchema = Schema.Struct({
  source: InboxEventSourceSchema,
  inbox_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the inbox.',
    jsonSchemaExamples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
  }),
  thread_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the thread.',
    jsonSchemaExamples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
  }),
  email_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the email.',
    jsonSchemaExamples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
  }),
  draft_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the draft.',
    jsonSchemaExamples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'],
  }),
  thread: Schema.optionalKey(
    InboxThreadSummarySchema.annotate({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }),
  ),
  email: Schema.optionalKey(
    InboxEventEmailSchema.annotate({
      description:
        'The email as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Thread Email. Only when the email is already on the thread when the webhook is sent.',
    }),
  ),
  draft: Schema.optionalKey(
    InboxEventDraftSchema.annotate({
      description:
        'The draft as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Draft. Absent when the draft no longer exists.',
    }),
  ),
}).annotate({ description: 'The data of an `inbox.draft.sent` event.' })

export type InboxDraftSentEventData = Schema.Schema.Type<typeof InboxDraftSentEventDataSchema>

export const InboxCreatedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.created').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxEventDataSchema,
})

export type InboxCreatedEvent = Schema.Schema.Type<typeof InboxCreatedEventSchema>

export const InboxUpdatedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.updated').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxEventDataSchema,
})

export type InboxUpdatedEvent = Schema.Schema.Type<typeof InboxUpdatedEventSchema>

export const InboxDeletedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.deleted').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxDeletedEventDataSchema,
})

export type InboxDeletedEvent = Schema.Schema.Type<typeof InboxDeletedEventSchema>

export const InboxThreadCreatedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.thread.created').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxThreadEmailEventDataSchema,
})

export type InboxThreadCreatedEvent = Schema.Schema.Type<typeof InboxThreadCreatedEventSchema>

export const InboxEmailReceivedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.email.received').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxThreadEmailEventDataSchema,
})

export type InboxEmailReceivedEvent = Schema.Schema.Type<typeof InboxEmailReceivedEventSchema>

export const InboxEmailSentEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.email.sent').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxThreadEmailEventDataSchema,
})

export type InboxEmailSentEvent = Schema.Schema.Type<typeof InboxEmailSentEventSchema>

export const InboxThreadFolderUpdatedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.thread.folder.updated').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxThreadFolderUpdatedEventDataSchema,
})

export type InboxThreadFolderUpdatedEvent = Schema.Schema.Type<
  typeof InboxThreadFolderUpdatedEventSchema
>

export const InboxThreadAssignedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.thread.assigned').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxThreadAssignedEventDataSchema,
})

export type InboxThreadAssignedEvent = Schema.Schema.Type<typeof InboxThreadAssignedEventSchema>

export const InboxThreadUnassignedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.thread.unassigned').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxThreadUnassignedEventDataSchema,
})

export type InboxThreadUnassignedEvent = Schema.Schema.Type<typeof InboxThreadUnassignedEventSchema>

export const InboxThreadLabelsUpdatedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.thread.labels.updated').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxThreadLabelsUpdatedEventDataSchema,
})

export type InboxThreadLabelsUpdatedEvent = Schema.Schema.Type<
  typeof InboxThreadLabelsUpdatedEventSchema
>

export const InboxDraftCreatedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.draft.created').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxDraftEventDataSchema,
})

export type InboxDraftCreatedEvent = Schema.Schema.Type<typeof InboxDraftCreatedEventSchema>

export const InboxDraftUpdatedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.draft.updated').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxDraftEventDataSchema,
})

export type InboxDraftUpdatedEvent = Schema.Schema.Type<typeof InboxDraftUpdatedEventSchema>

export const InboxDraftSentEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.draft.sent').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxDraftSentEventDataSchema,
})

export type InboxDraftSentEvent = Schema.Schema.Type<typeof InboxDraftSentEventSchema>

export const InboxDraftDeletedEventSchema = Schema.Struct({
  type: Schema.Literal('inbox.draft.deleted').annotate({ description: 'The event type.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was emitted.',
    jsonSchemaExamples: ['2026-09-29T12:00:00.000Z'],
  }),
  data: InboxDraftEventDataSchema,
})

export type InboxDraftDeletedEvent = Schema.Schema.Type<typeof InboxDraftDeletedEventSchema>

export const PaginationLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
export const PaginationAfterParamsSchema = Schema.String
export const PaginationBeforeParamsSchema = Schema.String
export const InboxIdOrEmailAddressParamsSchema = Schema.String

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getEmailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEmailsResponseSchema),
})

export const postEmailsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SendEmailRequestSchema),
  response: Schema.toStandardSchemaV1(SendEmailResponseSchema),
})

export const getEmailsEmailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmailSchema),
})

export const patchEmailsEmailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateEmailOptionsSchema),
})

export const postEmailsEmailIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmailSchema),
})

export const postEmailsEmailIdShareHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ShareEmailOptionsSchema),
  response: Schema.toStandardSchemaV1(ShareEmailResponseSchema),
})

export const postEmailsBatchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(SendEmailRequestSchema)),
  response: Schema.toStandardSchemaV1(CreateBatchEmailsResponseSchema),
})

export const getEmailsEmailIdAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ email_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAttachmentsResponseSchema),
})

export const getEmailsEmailIdAttachmentsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_id: Schema.String.check(Schema.isUUID()),
      attachment_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(RetrievedAttachmentSchema),
})

export const getEmailsReceivingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      to: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
        ),
      ),
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListReceivedEmailsResponseSchema),
})

export const getEmailsReceivingEmailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ email_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(GetReceivedEmailResponseSchema),
})

export const getEmailsReceivingEmailIdAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ email_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAttachmentsResponseSchema),
})

export const getEmailsReceivingEmailIdAttachmentsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_id: Schema.String.check(Schema.isUUID()),
      attachment_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(RetrievedAttachmentSchema),
})

export const getEmailsMetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
      timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
      granularity: Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('daily')),
      ),
      metrics: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'received',
                'delivered',
                'complained',
                'suppressed',
                'bounced',
                'bounced_transient',
                'bounced_permanent',
                'bounced_undetermined',
                'opened',
                'clicked',
                'unsubscribed',
                'delivery_delayed',
                'failed',
                'sent',
                'unique_opened',
                'unique_clicked',
                'delivery_rate',
                'open_rate',
                'click_rate',
                'bounce_rate',
                'complaint_rate',
                'unsubscribe_rate',
              ]),
            ),
          ),
        ),
      ),
      dimensions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['period', 'domain', 'email', 'broadcast'])),
          ),
        ),
      ),
      domain_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
        ),
      ),
      email_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
        ),
      ),
      broadcast_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetEmailsMetricsResponseSchema),
})

export const getDomainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDomainsResponseSchema),
})

export const postDomainsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDomainRequestSchema),
  response: Schema.toStandardSchemaV1(CreateDomainResponseSchema),
})

export const getDomainsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DomainSchema),
})

export const deleteDomainsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeleteDomainResponseSchema),
})

export const patchDomainsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateDomainOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateDomainResponseSuccessSchema),
})

export const postDomainsDomainIdVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  json: Schema.toStandardSchemaV1(VerifyDomainOptionsSchema),
  response: Schema.toStandardSchemaV1(VerifyDomainResponseSchema),
})

export const postDomainsDomainIdForgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  json: Schema.toStandardSchemaV1(EnableForgeRequestSchema),
  response: Schema.toStandardSchemaV1(DomainSchema),
})

export const postDomainsClaimHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDomainClaimRequestSchema),
  response: Schema.toStandardSchemaV1(DomainClaimSchema),
})

export const getDomainsDomainIdClaimHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DomainClaimSchema),
})

export const postDomainsDomainIdClaimVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DomainClaimSchema),
})

export const getApiKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListApiKeysResponseSchema),
})

export const postApiKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateApiKeyRequestSchema),
  response: Schema.toStandardSchemaV1(CreateApiKeyResponseSchema),
})

export const deleteApiKeysApiKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api_key_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeleteApiKeyResponseSchema),
})

export const patchApiKeysApiKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api_key_id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateApiKeyRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateApiKeyResponseSchema),
})

export const getOauthGrantsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOAuthGrantsResponseSchema),
})

export const deleteOauthGrantsOauthGrantIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ oauth_grant_id: Schema.String })),
  response: Schema.toStandardSchemaV1(RevokeOAuthGrantResponseSchema),
})

export const getTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTemplatesResponseSuccessSchema),
})

export const postTemplatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(CreateTemplateResponseSuccessSchema),
})

export const getTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TemplateSchema),
})

export const deleteTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RemoveTemplateResponseSuccessSchema),
})

export const patchTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateTemplateOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateTemplateResponseSuccessSchema),
})

export const postTemplatesIdPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PublishTemplateResponseSuccessSchema),
})

export const postTemplatesIdDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DuplicateTemplateResponseSuccessSchema),
})

export const getAudiencesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListAudiencesResponseSuccessSchema),
})

export const postAudiencesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAudienceOptionsSchema),
  response: Schema.toStandardSchemaV1(CreateAudienceResponseSuccessSchema),
})

export const getAudiencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAudienceResponseSuccessSchema),
})

export const deleteAudiencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RemoveAudienceResponseSuccessSchema),
})

export const getContactsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListContactsResponseSuccessSchema),
})

export const postContactsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateContactOptionsSchema),
  response: Schema.toStandardSchemaV1(CreateContactResponseSuccessSchema),
})

export const getContactsImportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['queued', 'in_progress', 'completed', 'failed'])),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListContactImportsResponseSuccessSchema),
})

export const postContactsImportsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({
        description: 'CSV file to import. Maximum size is 50MB.',
      }),
      column_map: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`.',
          jsonSchemaExamples: [
            '{"email":"Email","first_name":"First Name","last_name":"Last Name","unsubscribed":"Unsubscribed","properties":{"plan":{"column":"Plan","type":"string"}}}',
          ],
        }),
      ),
      on_conflict: Schema.Literals(['upsert', 'skip'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('skip')))
        .annotate({
          description: 'Strategy to use when an imported contact already exists.',
          jsonSchemaExamples: ['skip'],
        }),
      segments: Schema.optionalKey(
        Schema.String.annotate({
          description: 'JSON-encoded array of segments to add imported contacts to.',
          jsonSchemaExamples: ['[{"id":"78261eea-8f8b-4381-83c6-79fa7120f1cf"}]'],
        }),
      ),
      topics: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`.',
          jsonSchemaExamples: [
            '[{"id":"b6d24b8e-af0b-4c3c-be0c-359bbd97381e","subscription":"opt_in"}]',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateContactImportResponseSuccessSchema),
})

export const getContactsImportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(GetContactImportResponseSuccessSchema),
})

export const getContactsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetContactResponseSuccessSchema),
})

export const deleteContactsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RemoveContactResponseSuccessSchema),
})

export const patchContactsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateContactOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateContactResponseSuccessSchema),
})

export const getContactsContactIdSegmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListContactSegmentsResponseSuccessSchema),
})

export const postContactsContactIdSegmentsSegmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contact_id: Schema.String, segment_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AddContactToSegmentResponseSuccessSchema),
})

export const deleteContactsContactIdSegmentsSegmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contact_id: Schema.String, segment_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RemoveContactFromSegmentResponseSuccessSchema),
})

export const getContactsContactIdTopicsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetContactTopicsResponseSuccessSchema),
})

export const patchContactsContactIdTopicsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateContactTopicsOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateContactTopicsResponseSuccessSchema),
})

export const getBroadcastsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBroadcastsResponseSuccessSchema),
})

export const postBroadcastsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateBroadcastOptionsSchema),
  response: Schema.toStandardSchemaV1(CreateBroadcastResponseSuccessSchema),
})

export const getBroadcastsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetBroadcastResponseSuccessSchema),
})

export const deleteBroadcastsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RemoveBroadcastResponseSuccessSchema),
})

export const patchBroadcastsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateBroadcastOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateBroadcastResponseSuccessSchema),
})

export const postBroadcastsIdSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SendBroadcastOptionsSchema),
  response: Schema.toStandardSchemaV1(SendBroadcastResponseSuccessSchema),
})

export const postBroadcastsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(CancelBroadcastResponseSuccessSchema),
})

export const postBroadcastsIdDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DuplicateBroadcastResponseSuccessSchema),
})

export const getBroadcastsIdRecipientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals([
        'sent',
        'delivered',
        'opened',
        'clicked',
        'bounced',
        'complained',
        'unsubscribed',
        'suppressed',
      ]),
      email: Schema.optionalKey(Schema.String),
      bounce_type: Schema.optionalKey(Schema.Literals(['permanent', 'transient', 'undetermined'])),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBroadcastRecipientsResponseSuccessSchema),
})

export const getBroadcastsIdClickedLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBroadcastClickedLinksResponseSuccessSchema),
})

export const getWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWebhooksResponseSchema),
})

export const postWebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(CreateWebhookResponseSchema),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(GetWebhookResponseSchema),
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DeleteWebhookResponseSchema),
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateWebhookResponseSchema),
})

export const postWebhooksWebhookIdSigningSecretRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(RotateWebhookSigningSecretResponseSchema),
})

export const getWebhooksWebhookIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWebhookEventsResponseSchema),
})

export const getWebhooksWebhookIdEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()), event_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetWebhookEventResponseSchema),
})

export const postWebhooksWebhookIdEventsEventIdReplayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()), event_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ReplayWebhookEventResponseSchema),
})

export const getWebhooksWebhookIdEventsEventIdAttemptsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()), event_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWebhookEventAttemptsResponseSchema),
})

export const getSegmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSegmentsResponseSuccessSchema),
})

export const postSegmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSegmentOptionsSchema),
  response: Schema.toStandardSchemaV1(CreateSegmentResponseSuccessSchema),
})

export const getSegmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetSegmentResponseSuccessSchema),
})

export const deleteSegmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RemoveSegmentResponseSuccessSchema),
})

export const patchSegmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateSegmentOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateSegmentResponseSuccessSchema),
})

export const getSegmentsIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListContactsResponseSuccessSchema),
})

export const getTopicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTopicsResponseSuccessSchema),
})

export const postTopicsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateTopicOptionsSchema),
  response: Schema.toStandardSchemaV1(CreateTopicResponseSuccessSchema),
})

export const getTopicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetTopicResponseSuccessSchema),
})

export const deleteTopicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RemoveTopicResponseSuccessSchema),
})

export const patchTopicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateTopicOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateTopicResponseSuccessSchema),
})

export const getContactPropertiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListContactPropertiesResponseSuccessSchema),
})

export const postContactPropertiesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateContactPropertyOptionsSchema),
  response: Schema.toStandardSchemaV1(CreateContactPropertyResponseSuccessSchema),
})

export const getContactPropertiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetContactPropertyResponseSuccessSchema),
})

export const deleteContactPropertiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RemoveContactPropertyResponseSuccessSchema),
})

export const patchContactPropertiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateContactPropertyOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateContactPropertyResponseSuccessSchema),
})

export const getLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLogsResponseSchema),
})

export const getLogsLogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ log_id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(LogSchema),
})

export const getAutomationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAutomationsResponseSchema),
})

export const postAutomationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAutomationRequestSchema),
  response: Schema.toStandardSchemaV1(CreateAutomationResponseSchema),
})

export const getAutomationsAutomationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AutomationSchema),
})

export const deleteAutomationsAutomationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DeleteAutomationResponseSchema),
})

export const patchAutomationsAutomationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(PatchAutomationRequestSchema),
  response: Schema.toStandardSchemaV1(PatchAutomationResponseSchema),
})

export const postAutomationsAutomationIdDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DuplicateAutomationResponseSchema),
})

export const postAutomationsAutomationIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(StopAutomationResponseSchema),
})

export const getAutomationsAutomationIdRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAutomationRunsResponseSchema),
})

export const getAutomationsAutomationIdRunsRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      automation_id: Schema.String.check(Schema.isUUID()),
      run_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AutomationRunSchema),
})

export const postAutomationsAutomationIdRunsRunIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      automation_id: Schema.String.check(Schema.isUUID()),
      run_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CancelAutomationRunResponseSchema),
})

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEventsResponseSchema),
})

export const postEventsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateEventRequestSchema),
  response: Schema.toStandardSchemaV1(CreateEventResponseSchema),
})

export const postEventsSendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendEventRequestSchema),
  response: Schema.toStandardSchemaV1(SendEventResponseSchema),
})

export const getEventsIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const deleteEventsIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })),
  response: Schema.toStandardSchemaV1(RemoveEventResponseSchema),
})

export const patchEventsIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateEventRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateEventResponseSchema),
})

export const getSuppressionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      origin: Schema.optionalKey(Schema.Literals(['bounce', 'complaint', 'manual'])),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSuppressionsResponseSuccessSchema),
})

export const postSuppressionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSuppressionOptionsSchema),
  response: Schema.toStandardSchemaV1(CreateSuppressionResponseSuccessSchema),
})

export const postSuppressionsBatchAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchAddSuppressionsOptionsSchema),
  response: Schema.toStandardSchemaV1(BatchAddSuppressionsResponseSuccessSchema),
})

export const postSuppressionsBatchRemoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchRemoveSuppressionsOptionsSchema),
  response: Schema.toStandardSchemaV1(BatchRemoveSuppressionsResponseSuccessSchema),
})

export const getSuppressionsSuppressionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ suppression: Schema.String })),
  response: Schema.toStandardSchemaV1(GetSuppressionResponseSuccessSchema),
})

export const deleteSuppressionsSuppressionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ suppression: Schema.String })),
  response: Schema.toStandardSchemaV1(RemoveSuppressionResponseSuccessSchema),
})

export const getUsageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetUsageResponseSuccessSchema),
})

export const getInboxesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInboxesResponseSuccessSchema),
})

export const postInboxesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateInboxOptionsSchema),
  response: Schema.toStandardSchemaV1(CreateInboxResponseSuccessSchema),
})

export const getInboxesInboxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })),
  response: Schema.toStandardSchemaV1(InboxSchema),
})

export const deleteInboxesInboxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })),
  response: Schema.toStandardSchemaV1(RemoveInboxResponseSuccessSchema),
})

export const patchInboxesInboxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateInboxOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateInboxResponseSuccessSchema),
})

export const getInboxesInboxIdAgentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })),
  response: Schema.toStandardSchemaV1(InboxAgentSchema),
})

export const patchInboxesInboxIdAgentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateInboxAgentOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateInboxAgentResponseSuccessSchema),
})

export const getInboxesInboxIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListInboxLabelsResponseSuccessSchema),
})

export const postInboxesInboxIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateInboxLabelOptionsSchema),
  response: Schema.toStandardSchemaV1(CreateInboxLabelResponseSuccessSchema),
})

export const deleteInboxesInboxIdLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, label_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(RemoveInboxLabelResponseSuccessSchema),
})

export const patchInboxesInboxIdLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, label_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateInboxLabelOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateInboxLabelResponseSuccessSchema),
})

export const getInboxesInboxIdThreadsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folders: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['inbox', 'archive', 'spam', 'sent', 'trash'])),
          ),
        ),
      ),
      labels: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(50)),
          ),
        ),
      ),
      read: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInboxThreadsResponseSuccessSchema),
})

export const getInboxesInboxIdThreadsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ),
      from: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
        ),
      ),
      to: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
        ),
      ),
      cc: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
        ),
      ),
      bcc: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
        ),
      ),
      has_attachment: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
      folders: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['inbox', 'archive', 'spam', 'sent', 'trash'])),
          ),
        ),
      ),
      labels: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(50)),
          ),
        ),
      ),
      read: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchInboxThreadsResponseSuccessSchema),
})

export const getInboxesInboxIdThreadsThreadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(InboxThreadSummarySchema),
})

export const deleteInboxesInboxIdThreadsThreadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(RemoveInboxThreadResponseSuccessSchema),
})

export const patchInboxesInboxIdThreadsThreadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateInboxThreadOptionsSchema),
  response: Schema.toStandardSchemaV1(InboxThreadSummarySchema),
})

export const putInboxesInboxIdThreadsThreadIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(SetInboxThreadLabelsOptionsSchema),
  response: Schema.toStandardSchemaV1(InboxThreadLabelListSchema),
})

export const postInboxesInboxIdThreadsThreadIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(AddInboxThreadLabelsOptionsSchema),
  response: Schema.toStandardSchemaV1(InboxThreadLabelListSchema),
})

export const deleteInboxesInboxIdThreadsThreadIdLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbox_id: Schema.String,
      thread_id: Schema.String.check(Schema.isUUID()),
      label_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(InboxThreadLabelListSchema),
})

export const getInboxesInboxIdThreadsThreadIdEmailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInboxThreadEmailsResponseSuccessSchema),
})

export const getInboxesInboxIdThreadsThreadIdEmailsEmailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbox_id: Schema.String,
      thread_id: Schema.String.check(Schema.isUUID()),
      email_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(InboxThreadEmailSchema),
})

export const postInboxesInboxIdThreadsThreadIdEmailsEmailIdReplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbox_id: Schema.String,
      thread_id: Schema.String.check(Schema.isUUID()),
      email_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReplyInboxThreadEmailOptionsSchema),
  response: Schema.toStandardSchemaV1(ReplyInboxThreadEmailResponseSuccessSchema),
})

export const postInboxesInboxIdThreadsThreadIdEmailsEmailIdForwardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbox_id: Schema.String,
      thread_id: Schema.String.check(Schema.isUUID()),
      email_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ForwardInboxThreadEmailOptionsSchema),
  response: Schema.toStandardSchemaV1(ForwardInboxThreadEmailResponseSuccessSchema),
})

export const getInboxesInboxIdDraftsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInboxDraftsResponseSuccessSchema),
})

export const postInboxesInboxIdDraftsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateInboxDraftOptionsSchema),
  response: Schema.toStandardSchemaV1(CreateInboxDraftResponseSuccessSchema),
})

export const getInboxesInboxIdDraftsDraftIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, draft_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(InboxDraftSchema),
})

export const deleteInboxesInboxIdDraftsDraftIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, draft_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(RemoveInboxDraftResponseSuccessSchema),
})

export const patchInboxesInboxIdDraftsDraftIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, draft_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateInboxDraftOptionsSchema),
  response: Schema.toStandardSchemaV1(UpdateInboxDraftResponseSuccessSchema),
})

export const postInboxesInboxIdDraftsDraftIdSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ inbox_id: Schema.String, draft_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SendInboxDraftOptionsSchema),
  response: Schema.toStandardSchemaV1(SendInboxDraftResponseSuccessSchema),
})
