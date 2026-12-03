import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EmailTemplateInputSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The id of the published email template.')),
    variables: v.optional(
      v.pipe(
        v.record(v.string(), v.union([v.string(), v.number()])),
        v.description('Template variables object with key/value pairs.'),
        v.metadata({ examples: [{ variableName: 'Sign up now', variableName2: 123 }] }),
      ),
    ),
  }),
  v.metadata({ ref: 'EmailTemplateInput' }),
)

export type EmailTemplateInput = v.InferOutput<typeof EmailTemplateInputSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.file(), v.description('Content of an attached file.')),
      filename: v.pipe(v.string(), v.description('Name of attached file.')),
      path: v.pipe(v.string(), v.description('Path where the attachment file is hosted')),
      content_type: v.pipe(
        v.string(),
        v.description(
          'Optional content type for the attachment, if not set it will be derived from the filename property',
        ),
      ),
      content_id: v.pipe(
        v.string(),
        v.description(
          'Content ID for embedding inline images using cid references (e.g., cid:image001).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the email tag. It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value of the email tag.It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const SendEmailRequestSchema = v.pipe(
  v.object({
    from: v.pipe(
      v.string(),
      v.description(
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
      ),
    ),
    to: v.pipe(
      v.union([v.string(), v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50))]),
      v.description(
        'Recipient email address. For multiple addresses, send as an array of strings. Max 50.',
      ),
    ),
    subject: v.pipe(v.string(), v.description('Email subject.')),
    bcc: v.optional(
      v.pipe(
        v.union([v.string(), v.array(v.string())]),
        v.description(
          'Bcc recipient email address. For multiple addresses, send as an array of strings.',
        ),
      ),
    ),
    cc: v.optional(
      v.pipe(
        v.union([v.string(), v.array(v.string())]),
        v.description(
          'Cc recipient email address. For multiple addresses, send as an array of strings.',
        ),
      ),
    ),
    reply_to: v.optional(
      v.pipe(
        v.union([v.string(), v.array(v.string())]),
        v.description(
          'Reply-to email address. For multiple addresses, send as an array of strings.',
        ),
      ),
    ),
    html: v.optional(v.pipe(v.string(), v.description('The HTML version of the message.'))),
    text: v.optional(v.pipe(v.string(), v.description('The plain text version of the message.'))),
    template: v.optional(
      v.intersect([
        EmailTemplateInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use a published template to send the email. If provided, do not include html or text.',
          ),
        ),
      ]),
    ),
    headers: v.optional(v.pipe(v.object({}), v.description('Custom headers to add to the email.'))),
    scheduled_at: v.optional(
      v.pipe(
        v.string(),
        v.description('Schedule email to be sent later. The date should be in ISO 8601 format.'),
      ),
    ),
    attachments: v.optional(v.array(AttachmentSchema)),
    tags: v.optional(v.array(TagSchema)),
    topic_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The topic ID to scope the email to. If the recipient is a contact and opted-in to the topic, the email is sent. If opted-out, the email is not sent. If the recipient is not a contact, the email is sent if the topic's default subscription is opt_in.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SendEmailRequest' }),
)

export type SendEmailRequest = v.InferOutput<typeof SendEmailRequestSchema>

export const SendEmailResponseSchema = v.pipe(
  v.partial(v.object({ id: v.pipe(v.string(), v.description('The ID of the sent email.')) })),
  v.metadata({ ref: 'SendEmailResponse' }),
)

export type SendEmailResponse = v.InferOutput<typeof SendEmailResponseSchema>

export const UpdateEmailOptionsSchema = v.pipe(
  v.partial(
    v.object({
      scheduled_at: v.pipe(
        v.string(),
        v.description('Schedule email to be sent later. The date should be in ISO 8601 format.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateEmailOptions' }),
)

export type UpdateEmailOptions = v.InferOutput<typeof UpdateEmailOptionsSchema>

export const ShareEmailOptionsSchema = v.pipe(
  v.partial(
    v.object({
      expires_in: v.pipe(
        v.string(),
        v.description(
          'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareEmailOptions' }),
)

export type ShareEmailOptions = v.InferOutput<typeof ShareEmailOptionsSchema>

export const ShareEmailResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['email'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the email.'),
        v.metadata({ examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The shareable link, valid until it expires.'),
        v.metadata({ examples: ['https://resend.com/shared?token=eyJhbGciOiJIUzI1NiJ9...'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareEmailResponse' }),
)

export type ShareEmailResponse = v.InferOutput<typeof ShareEmailResponseSchema>

export const EmailSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['email'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the email.'),
        v.metadata({ examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'] }),
      ),
      message_id: v.pipe(
        v.string(),
        v.description('The Message-ID header value of the email.'),
        v.metadata({ examples: ['<202301010000.4ef9a417@email.example.com>'] }),
      ),
      to: v.pipe(
        v.array(v.pipe(v.string(), v.description('The email addresses of the recipients.'))),
        v.metadata({ examples: [['delivered@resend.dev']] }),
      ),
      from: v.pipe(
        v.string(),
        v.description('The email address of the sender.'),
        v.metadata({ examples: ['Acme <onboarding@resend.dev>'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the email was created.'),
        v.metadata({ examples: ['2023-04-03 22:13:42.674981+00'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('The subject line of the email.'),
        v.metadata({ examples: ['Hello World'] }),
      ),
      html: v.pipe(
        v.string(),
        v.description('The HTML body of the email.'),
        v.metadata({ examples: ['Congrats on sending your <strong>first email</strong>!'] }),
      ),
      text: v.pipe(v.string(), v.description('The plain text body of the email.')),
      bcc: v.pipe(
        v.array(v.string()),
        v.description('The email addresses of the blind carbon copy recipients.'),
      ),
      cc: v.pipe(
        v.array(v.string()),
        v.description('The email addresses of the carbon copy recipients.'),
      ),
      reply_to: v.pipe(
        v.array(v.string()),
        v.description('The email addresses to which replies should be sent.'),
      ),
      last_event: v.pipe(
        v.picklist([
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
        ]),
        v.description('The status of the email.'),
        v.metadata({ examples: ['delivered'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const ListEmailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(v.array(EmailSchema), v.description('Array containing email information.')),
    }),
  ),
  v.metadata({ ref: 'ListEmailsResponse' }),
)

export type ListEmailsResponse = v.InferOutput<typeof ListEmailsResponseSchema>

export const EmailMetricsDataRowSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.partial(
        v.looseObject({
          period: v.pipe(v.string(), v.description('Present when `period` is in `dimensions`.')),
          domain_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Present when `domain` is in `dimensions`.'),
          ),
          domain_name: v.pipe(
            v.string(),
            v.description('Present when `domain` is in `dimensions`.'),
          ),
          email_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Present when `email` is in `dimensions`.'),
          ),
          broadcast_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Present when `broadcast` is in `dimensions`.'),
          ),
          broadcast_name: v.pipe(
            v.string(),
            v.description('Present when `broadcast` is in `dimensions`.'),
          ),
        }),
      ),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            [
              'period',
              'domain_id',
              'domain_name',
              'email_id',
              'broadcast_id',
              'broadcast_name',
            ].includes(key) || v.safeParse(v.number(), value).success,
        ),
      ),
    ),
    v.description(
      'A single breakdown row. Which dimension fields are present depends on the requested `dimensions`; which metric fields are present depends on the requested `metrics`.',
    ),
  ),
  v.metadata({ ref: 'EmailMetricsDataRow' }),
)

export type EmailMetricsDataRow = v.InferOutput<typeof EmailMetricsDataRowSchema>

export const GetEmailsMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['metrics'] }),
      ),
      start_date: v.pipe(
        v.string(),
        v.description('The start of the requested date range, as an ISO 8601 datetime.'),
        v.metadata({ examples: ['2026-07-01T00:00:00.000Z'] }),
      ),
      end_date: v.pipe(
        v.string(),
        v.description('The end of the requested date range, as an ISO 8601 datetime.'),
        v.metadata({ examples: ['2026-07-08T00:00:00.000Z'] }),
      ),
      metrics: v.pipe(v.array(v.string()), v.description('The metrics included in the response.')),
      dimensions: v.pipe(
        v.array(v.picklist(['period', 'domain', 'email', 'broadcast'])),
        v.description('The dimensions the response is broken down by.'),
      ),
      granularity: v.pipe(
        v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
        v.description('The bucket size used when `period` is in `dimensions`.'),
      ),
      totals: v.pipe(
        v.record(v.string(), v.number()),
        v.description('The requested metrics, totaled over the whole date range.'),
      ),
      data: v.pipe(
        v.array(EmailMetricsDataRowSchema),
        v.description(
          'One row per unique combination of the requested `dimensions`. Omitted when `dimensions` is empty.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GetEmailsMetricsResponse' }),
)

export type GetEmailsMetricsResponse = v.InferOutput<typeof GetEmailsMetricsResponseSchema>

export const GetUsageResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['usage'] }),
      ),
      emails: v.partial(
        v.object({
          daily: v.partial(
            v.object({
              used: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Emails sent and received in the current day.'),
              ),
              limit: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'The daily plan limit, or `null` when the account has a monthly sending subscription.',
                ),
              ),
              sent: v.pipe(v.pipe(v.number(), v.integer()), v.description('Emails sent today.')),
              received: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Emails received today.'),
              ),
              resets_at: v.pipe(
                v.string(),
                v.description('When the daily counter resets, as an ISO 8601 datetime.'),
              ),
            }),
          ),
          monthly: v.partial(
            v.object({
              used: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Emails sent and received in the current billing period.'),
              ),
              limit: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The monthly plan limit.'),
              ),
              sent: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Emails sent this billing period.'),
              ),
              received: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Emails received this billing period.'),
              ),
              resets_at: v.pipe(
                v.string(),
                v.description('When the monthly counter resets, as an ISO 8601 datetime.'),
              ),
            }),
          ),
        }),
      ),
      contacts: v.partial(
        v.object({
          used: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Contacts currently stored.'),
          ),
          limit: v.pipe(v.pipe(v.number(), v.integer()), v.description('The plan limit.')),
        }),
      ),
      segments: v.partial(
        v.object({
          used: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Segments currently created.'),
          ),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The plan limit, or `null` when the account has a contacts subscription.',
            ),
          ),
        }),
      ),
      broadcasts: v.partial(
        v.object({
          used: v.pipe(v.pipe(v.number(), v.integer()), v.description('Broadcasts sent.')),
          limit: v.pipe(v.null(), v.description("Always `null`; broadcasts aren't limited.")),
        }),
      ),
      ai_credits: v.partial(
        v.object({
          used: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('AI credits consumed in the current period.'),
          ),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The plan limit, or `null` when unlimited.'),
          ),
          next_increase_at: v.pipe(
            v.nullable(v.string()),
            v.description(
              'When the AI credit balance next increases, as an ISO 8601 datetime, or `null` when unknown.',
            ),
          ),
        }),
      ),
      automation_runs: v.partial(
        v.object({
          used: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Automation runs in the current billing period.'),
          ),
          limit: v.pipe(v.pipe(v.number(), v.integer()), v.description('The plan limit.')),
          resets_at: v.pipe(
            v.string(),
            v.description('When the counter resets, as an ISO 8601 datetime.'),
          ),
        }),
      ),
      domains: v.partial(
        v.object({
          used: v.pipe(v.pipe(v.number(), v.integer()), v.description('Domains currently added.')),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The plan limit, or `null` when unlimited.'),
          ),
        }),
      ),
      rate_limit: v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of requests allowed per `duration`.'),
          ),
          duration: v.pipe(v.string(), v.description("The rate-limit window, e.g. `'1000ms'`.")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsageResponseSuccess' }),
)

export type GetUsageResponseSuccess = v.InferOutput<typeof GetUsageResponseSuccessSchema>

export const CreateBatchEmailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(v.object({ id: v.pipe(v.string(), v.description('The ID of the sent email.')) })),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateBatchEmailsResponse' }),
)

export type CreateBatchEmailsResponse = v.InferOutput<typeof CreateBatchEmailsResponseSchema>

export const DomainCapabilitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sending: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('Enable or disable sending emails from this domain.'),
        ),
        receiving: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('Enable or disable receiving emails to this domain.'),
        ),
      }),
    ),
    v.description(
      'Configure the domain capabilities for sending and receiving emails. At least one capability must be enabled.',
    ),
  ),
  v.metadata({ ref: 'DomainCapabilities' }),
)

export type DomainCapabilities = v.InferOutput<typeof DomainCapabilitiesSchema>

export const CreateDomainRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the domain you want to create.')),
    region: v.pipe(
      v.optional(
        v.picklist(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1']),
        'us-east-1',
      ),
      v.description(
        'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
      ),
    ),
    custom_return_path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
        ),
      ),
    ),
    open_tracking: v.optional(
      v.pipe(v.boolean(), v.description('Track the open rate of each email.')),
    ),
    click_tracking: v.optional(
      v.pipe(v.boolean(), v.description('Track clicks within the body of each HTML email.')),
    ),
    tls: v.pipe(
      v.optional(v.picklist(['opportunistic', 'enforced']), 'opportunistic'),
      v.description(
        "TLS mode. Opportunistic attempts secure connection but falls back to unencrypted. Enforced requires TLS or email won't be sent.",
      ),
    ),
    capabilities: v.optional(DomainCapabilitiesSchema),
    tracking_subdomain: v.optional(
      v.pipe(v.string(), v.description('The subdomain to use for click and open tracking.')),
    ),
  }),
  v.metadata({ ref: 'CreateDomainRequest' }),
)

export type CreateDomainRequest = v.InferOutput<typeof CreateDomainRequestSchema>

export const DomainRecordSchema = v.pipe(
  v.partial(
    v.object({
      record: v.pipe(
        v.picklist(['SPF', 'DKIM', 'Receiving', 'Tracking', 'TrackingCAA']),
        v.description(
          'The type of record (SPF for sending, DKIM for sending, Receiving for inbound emails, Tracking & TrackingCAA for click and open tracking).',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the DNS record.')),
      type: v.pipe(
        v.picklist(['MX', 'TXT', 'CNAME', 'CAA']),
        v.description('The DNS record type.'),
      ),
      ttl: v.pipe(v.string(), v.description('The time to live for the record.')),
      status: v.pipe(
        v.picklist(['pending', 'verified', 'failed', 'temporary_failure', 'not_started']),
        v.description('The status of the record.'),
      ),
      value: v.pipe(v.string(), v.description('The value of the record.')),
      priority: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The priority of the record (only applicable for MX records).'),
      ),
    }),
  ),
  v.metadata({ ref: 'DomainRecord' }),
)

export type DomainRecord = v.InferOutput<typeof DomainRecordSchema>

export const CreateDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the domain.')),
      name: v.pipe(v.string(), v.description('The name of the domain.')),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the domain was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      status: v.pipe(
        v.picklist([
          'pending',
          'verified',
          'failed',
          'not_started',
          'partially_verified',
          'partially_failed',
        ]),
        v.description('The status of the domain.'),
      ),
      capabilities: DomainCapabilitiesSchema,
      records: v.array(DomainRecordSchema),
      region: v.pipe(v.string(), v.description('The region where the domain is hosted.')),
      open_tracking: v.pipe(
        v.boolean(),
        v.description('Whether open tracking is enabled for this domain.'),
      ),
      click_tracking: v.pipe(
        v.boolean(),
        v.description('Whether click tracking is enabled for this domain.'),
      ),
      tracking_subdomain: v.pipe(
        v.string(),
        v.description('The subdomain used for click and open tracking.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateDomainResponse' }),
)

export type CreateDomainResponse = v.InferOutput<typeof CreateDomainResponseSchema>

export const UpdateDomainOptionsSchema = v.pipe(
  v.object({
    open_tracking: v.optional(
      v.pipe(v.boolean(), v.description('Track the open rate of each email.')),
    ),
    click_tracking: v.optional(
      v.pipe(v.boolean(), v.description('Track clicks within the body of each HTML email.')),
    ),
    tls: v.pipe(
      v.optional(v.picklist(['opportunistic', 'enforced']), 'opportunistic'),
      v.description('enforced | opportunistic.'),
    ),
    capabilities: v.optional(DomainCapabilitiesSchema),
    tracking_subdomain: v.optional(
      v.pipe(v.string(), v.description('The subdomain to use for click and open tracking.')),
    ),
  }),
  v.metadata({ ref: 'UpdateDomainOptions' }),
)

export type UpdateDomainOptions = v.InferOutput<typeof UpdateDomainOptionsSchema>

export const DomainSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['domain'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the domain.'),
        v.metadata({ examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the domain.'),
        v.metadata({ examples: ['example.com'] }),
      ),
      status: v.pipe(
        v.picklist([
          'pending',
          'verified',
          'failed',
          'not_started',
          'partially_verified',
          'partially_failed',
        ]),
        v.description('The status of the domain.'),
        v.metadata({ examples: ['not_started'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the domain was created.'),
        v.metadata({ examples: ['2023-04-26 20:21:26.347412+00'] }),
      ),
      region: v.pipe(
        v.string(),
        v.description('The region where the domain is hosted.'),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      open_tracking: v.pipe(
        v.boolean(),
        v.description('Whether open tracking is enabled for this domain.'),
      ),
      click_tracking: v.pipe(
        v.boolean(),
        v.description('Whether click tracking is enabled for this domain.'),
      ),
      tracking_subdomain: v.pipe(
        v.string(),
        v.description('The subdomain used for click and open tracking.'),
      ),
      capabilities: DomainCapabilitiesSchema,
      records: v.array(DomainRecordSchema),
    }),
  ),
  v.metadata({ ref: 'Domain' }),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const EnableForgeRequestSchema = v.pipe(
  v.partial(
    v.object({
      custom_return_path: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/),
          v.minCodePoints(2),
          v.maxCodePoints(63),
        ),
        v.description(
          "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'EnableForgeRequest' }),
)

export type EnableForgeRequest = v.InferOutput<typeof EnableForgeRequestSchema>

export const VerifyDomainOptionsSchema = v.pipe(
  v.partial(
    v.object({
      scope: v.pipe(
        v.array(v.literal('forge')),
        v.description(
          'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'VerifyDomainOptions' }),
)

export type VerifyDomainOptions = v.InferOutput<typeof VerifyDomainOptionsSchema>

export const CreateDomainClaimRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the domain you want to claim.')),
    region: v.pipe(
      v.optional(
        v.picklist(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1']),
        'us-east-1',
      ),
      v.description(
        'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
      ),
    ),
    custom_return_path: v.pipe(
      v.optional(v.string(), 'send'),
      v.description(
        "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
      ),
    ),
    open_tracking: v.optional(
      v.pipe(v.boolean(), v.description('Track the open rate of each email.')),
    ),
    click_tracking: v.optional(
      v.pipe(v.boolean(), v.description('Track clicks within the body of each HTML email.')),
    ),
    tracking_subdomain: v.optional(
      v.pipe(v.string(), v.description('The subdomain to use for click and open tracking.')),
    ),
  }),
  v.metadata({ ref: 'CreateDomainClaimRequest' }),
)

export type CreateDomainClaimRequest = v.InferOutput<typeof CreateDomainClaimRequestSchema>

export const DomainClaimRecordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('TXT'),
          v.description('The DNS record type. Always TXT for domain claims.'),
          v.metadata({ examples: ['TXT'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the DNS record (the domain being claimed).'),
          v.metadata({ examples: ['example.com'] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('The value of the TXT record.'),
          v.metadata({ examples: ['resend-domain-verification=abc123'] }),
        ),
        ttl: v.pipe(
          v.string(),
          v.description('The time to live for the record.'),
          v.metadata({ examples: ['Auto'] }),
        ),
      }),
    ),
    v.description('The TXT record to add to your DNS to prove ownership of the claimed domain.'),
  ),
  v.metadata({ ref: 'DomainClaimRecord' }),
)

export type DomainClaimRecord = v.InferOutput<typeof DomainClaimRecordSchema>

export const DomainClaimSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['domain_claim'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the claim.'),
        v.metadata({ examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the domain being claimed.'),
        v.metadata({ examples: ['example.com'] }),
      ),
      status: v.pipe(
        v.picklist([
          'pending',
          'verified',
          'completed',
          'blocked',
          'expired',
          'superseded',
          'canceled',
          'failed',
        ]),
        v.description('The status of the claim.'),
        v.metadata({ examples: ['pending'] }),
      ),
      domain_id: v.pipe(
        v.nullable(v.string()),
        v.description('The ID of the placeholder domain created for the claim.'),
        v.metadata({ examples: ['a1b2c3d4-1176-453e-8fc1-35364d380206'] }),
      ),
      region: v.pipe(
        v.nullable(v.picklist(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1'])),
        v.description('The region where the claimed domain will send from.'),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      record: DomainClaimRecordSchema,
      blocked_reason: v.pipe(
        v.nullable(
          v.picklist(['grace_period', 'recent_owner_activity', 'pending_scheduled_emails']),
        ),
        v.description('Why the claim is currently blocked, if applicable.'),
        v.metadata({ examples: [null] }),
      ),
      failure_reason: v.pipe(
        v.nullable(v.string()),
        v.description('Why the claim failed, if applicable.'),
        v.metadata({ examples: [null] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the claim was created.'),
        v.metadata({ examples: ['2023-04-26 20:21:26.347412+00'] }),
      ),
      expires_at: v.pipe(
        v.string(),
        v.description('The date and time the claim expires if not verified.'),
        v.metadata({ examples: ['2023-05-03 20:21:26.347412+00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'DomainClaim' }),
)

export type DomainClaim = v.InferOutput<typeof DomainClaimSchema>

export const VerifyDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['domain'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the domain.'),
        v.metadata({ examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'VerifyDomainResponse' }),
)

export type VerifyDomainResponse = v.InferOutput<typeof VerifyDomainResponseSchema>

export const ListDomainsItemSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the domain.'),
        v.metadata({ examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the domain.'),
        v.metadata({ examples: ['example.com'] }),
      ),
      status: v.pipe(
        v.picklist([
          'pending',
          'verified',
          'failed',
          'not_started',
          'partially_verified',
          'partially_failed',
        ]),
        v.description('The status of the domain.'),
        v.metadata({ examples: ['not_started'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the domain was created.'),
        v.metadata({ examples: ['2023-04-26 20:21:26.347412+00'] }),
      ),
      region: v.pipe(
        v.string(),
        v.description('The region where the domain is hosted.'),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      open_tracking: v.pipe(
        v.boolean(),
        v.description('Whether open tracking is enabled for this domain.'),
      ),
      click_tracking: v.pipe(
        v.boolean(),
        v.description('Whether click tracking is enabled for this domain.'),
      ),
      capabilities: DomainCapabilitiesSchema,
    }),
  ),
  v.metadata({ ref: 'ListDomainsItem' }),
)

export type ListDomainsItem = v.InferOutput<typeof ListDomainsItemSchema>

export const ListDomainsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.array(ListDomainsItemSchema),
    }),
  ),
  v.metadata({ ref: 'ListDomainsResponse' }),
)

export type ListDomainsResponse = v.InferOutput<typeof ListDomainsResponseSchema>

export const UpdateDomainResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the updated domain.'),
        v.metadata({ examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type representing the updated domain.'),
        v.metadata({ examples: ['domain'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateDomainResponseSuccess' }),
)

export type UpdateDomainResponseSuccess = v.InferOutput<typeof UpdateDomainResponseSuccessSchema>

export const DeleteDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['domain'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the domain.'),
        v.metadata({ examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the domain was deleted successfully.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'DeleteDomainResponse' }),
)

export type DeleteDomainResponse = v.InferOutput<typeof DeleteDomainResponseSchema>

export const CreateApiKeyRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The API key name.')),
    permission: v.optional(
      v.pipe(
        v.picklist(['full_access', 'sending_access']),
        v.description(
          'The API key can have full access to Resend’s API or be only restricted to send emails. * full_access - Can create, delete, get, and update any resource. * sending_access - Can only send emails.',
        ),
      ),
    ),
    domain_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Restrict an API key to send emails only from a specific domain. Only used when the permission is sending_access.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateApiKeyRequest' }),
)

export type CreateApiKeyRequest = v.InferOutput<typeof CreateApiKeyRequestSchema>

export const CreateApiKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the API key.')),
      token: v.pipe(v.string(), v.description('The token of the API key.')),
    }),
  ),
  v.metadata({ ref: 'CreateApiKeyResponse' }),
)

export type CreateApiKeyResponse = v.InferOutput<typeof CreateApiKeyResponseSchema>

export const ApiKeySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the API key.')),
      name: v.pipe(v.string(), v.description('The name of the API key.')),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the API key was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      last_used_at: v.pipe(
        v.nullable(v.string()),
        v.description('The date and time the API key was last used.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ApiKey' }),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const ListApiKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.array(ApiKeySchema),
    }),
  ),
  v.metadata({ ref: 'ListApiKeysResponse' }),
)

export type ListApiKeysResponse = v.InferOutput<typeof ListApiKeysResponseSchema>

export const OAuthGrantSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the OAuth grant.')),
      client_id: v.pipe(
        v.string(),
        v.description('The ID of the OAuth client the grant was issued to.'),
      ),
      scopes: v.pipe(v.array(v.string()), v.description('The scopes granted to the OAuth client.')),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the OAuth grant was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      revoked_at: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The date and time the OAuth grant was revoked, or null if it is still active.',
        ),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      revoked_reason: v.pipe(
        v.nullable(v.string()),
        v.description('The reason the OAuth grant was revoked, or null if it is still active.'),
      ),
      client: v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the OAuth client.')),
            logo_uri: v.pipe(
              v.nullable(v.string()),
              v.description("The URL of the OAuth client's logo."),
            ),
          }),
        ),
        v.description('The OAuth client the grant was issued to.'),
      ),
    }),
  ),
  v.metadata({ ref: 'OAuthGrant' }),
)

export type OAuthGrant = v.InferOutput<typeof OAuthGrantSchema>

export const ListOAuthGrantsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.array(OAuthGrantSchema),
    }),
  ),
  v.metadata({ ref: 'ListOAuthGrantsResponse' }),
)

export type ListOAuthGrantsResponse = v.InferOutput<typeof ListOAuthGrantsResponseSchema>

export const RevokeOAuthGrantResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['oauth_grant'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the OAuth grant.')),
      revoked_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the OAuth grant was revoked.'),
        v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
      ),
      revoked_reason: v.pipe(v.string(), v.description('The reason the OAuth grant was revoked.')),
    }),
  ),
  v.metadata({ ref: 'RevokeOAuthGrantResponse' }),
)

export type RevokeOAuthGrantResponse = v.InferOutput<typeof RevokeOAuthGrantResponseSchema>

export const DeleteApiKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['api_key'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the API key.')),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the API key was successfully deleted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'DeleteApiKeyResponse' }),
)

export type DeleteApiKeyResponse = v.InferOutput<typeof DeleteApiKeyResponseSchema>

export const UpdateApiKeyRequestSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.description('The API key name.')) }),
  v.metadata({ ref: 'UpdateApiKeyRequest' }),
)

export type UpdateApiKeyRequest = v.InferOutput<typeof UpdateApiKeyRequestSchema>

export const UpdateApiKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['api_key'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the API key.')),
    }),
  ),
  v.metadata({ ref: 'UpdateApiKeyResponse' }),
)

export type UpdateApiKeyResponse = v.InferOutput<typeof UpdateApiKeyResponseSchema>

export const CreateAudienceOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the audience you want to create.')),
    }),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'CreateAudienceOptions' }),
)

export type CreateAudienceOptions = v.InferOutput<typeof CreateAudienceOptionsSchema>

export const CreateAudienceResponseSuccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the audience.'),
          v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
        ),
        object: v.pipe(
          v.string(),
          v.description('The object of the audience.'),
          v.metadata({ examples: ['audience'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the audience.'),
          v.metadata({ examples: ['Registered Users'] }),
        ),
      }),
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'CreateAudienceResponseSuccess' }),
)

export type CreateAudienceResponseSuccess = v.InferOutput<
  typeof CreateAudienceResponseSuccessSchema
>

export const GetAudienceResponseSuccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the audience.'),
          v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
        ),
        object: v.pipe(
          v.string(),
          v.description('The object of the audience.'),
          v.metadata({ examples: ['audience'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the audience.'),
          v.metadata({ examples: ['Registered Users'] }),
        ),
        created_at: v.pipe(
          v.string(),
          v.description('The date that the object was created.'),
          v.metadata({ examples: ['2023-10-06 22:59:55.977+00'] }),
        ),
      }),
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'GetAudienceResponseSuccess' }),
)

export type GetAudienceResponseSuccess = v.InferOutput<typeof GetAudienceResponseSuccessSchema>

export const RemoveAudienceResponseSuccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the audience.'),
          v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
        ),
        object: v.pipe(
          v.string(),
          v.description('The object of the audience.'),
          v.metadata({ examples: ['audience'] }),
        ),
        deleted: v.pipe(
          v.boolean(),
          v.description(
            'The deleted attribute indicates that the corresponding audience has been deleted.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'RemoveAudienceResponseSuccess' }),
)

export type RemoveAudienceResponseSuccess = v.InferOutput<
  typeof RemoveAudienceResponseSuccessSchema
>

export const ListAudiencesResponseSuccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        object: v.pipe(
          v.string(),
          v.description('Type of the response object.'),
          v.metadata({ examples: ['list'] }),
        ),
        data: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('Unique identifier for the audience.'),
                  v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Name of the audience.'),
                  v.metadata({ examples: ['Registered Users'] }),
                ),
                created_at: v.pipe(
                  v.string(),
                  v.description('Timestamp indicating when the audience was created.'),
                  v.metadata({ examples: ['2023-10-06 22:59:55.977+00'] }),
                ),
              }),
            ),
          ),
          v.description('Array containing audience information.'),
        ),
      }),
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'ListAudiencesResponseSuccess' }),
)

export type ListAudiencesResponseSuccess = v.InferOutput<typeof ListAudiencesResponseSuccessSchema>

export const CreateContactOptionsSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('Email address of the contact.'),
      v.metadata({ examples: ['steve.wozniak@gmail.com'] }),
    ),
    first_name: v.optional(
      v.pipe(
        v.string(),
        v.description('First name of the contact.'),
        v.metadata({ examples: ['Steve'] }),
      ),
    ),
    last_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Last name of the contact.'),
        v.metadata({ examples: ['Wozniak'] }),
      ),
    ),
    unsubscribed: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    properties: v.optional(
      v.pipe(
        v.record(v.string(), v.nullable(v.union([v.string(), v.number()]))),
        v.description('A map of custom property keys and values to create.'),
      ),
    ),
    segments: v.optional(
      v.pipe(
        v.array(v.partial(v.object({ id: v.pipe(v.string(), v.description('The segment ID')) }))),
        v.description('Array of segment IDs to add the contact to.'),
      ),
    ),
    topics: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('The topic ID.')),
              subscription: v.pipe(
                v.picklist(['opt_in', 'opt_out']),
                v.description('The subscription status for this topic.'),
              ),
            }),
          ),
        ),
        v.description('Array of topic subscriptions for the contact.'),
      ),
    ),
    audience_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier of the audience to which the contact belongs.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'], deprecated: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateContactOptions' }),
)

export type CreateContactOptions = v.InferOutput<typeof CreateContactOptionsSchema>

export const CreateContactResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['contact'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the created contact.'),
        v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateContactResponseSuccess' }),
)

export type CreateContactResponseSuccess = v.InferOutput<typeof CreateContactResponseSuccessSchema>

export const GetContactResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['contact'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the contact.'),
        v.metadata({ examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email address of the contact.'),
        v.metadata({ examples: ['steve.wozniak@gmail.com'] }),
      ),
      first_name: v.pipe(
        v.nullable(v.string()),
        v.description('First name of the contact.'),
        v.metadata({ examples: ['Steve'] }),
      ),
      last_name: v.pipe(
        v.nullable(v.string()),
        v.description('Last name of the contact.'),
        v.metadata({ examples: ['Wozniak'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the contact was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      unsubscribed: v.pipe(
        v.boolean(),
        v.description('Indicates if the contact is unsubscribed.'),
        v.metadata({ examples: [false] }),
      ),
      properties: v.pipe(v.any(), v.description('A map of custom property keys and values.')),
    }),
  ),
  v.metadata({ ref: 'GetContactResponseSuccess' }),
)

export type GetContactResponseSuccess = v.InferOutput<typeof GetContactResponseSuccessSchema>

export const UpdateContactOptionsSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('Email address of the contact.'),
        v.metadata({ examples: ['steve.wozniak@gmail.com'] }),
      ),
      first_name: v.pipe(
        v.string(),
        v.description('First name of the contact.'),
        v.metadata({ examples: ['Steve'] }),
      ),
      last_name: v.pipe(
        v.string(),
        v.description('Last name of the contact.'),
        v.metadata({ examples: ['Wozniak'] }),
      ),
      unsubscribed: v.pipe(
        v.boolean(),
        v.description(
          "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
        ),
        v.metadata({ examples: [false] }),
      ),
      properties: v.pipe(
        v.record(v.string(), v.nullable(v.union([v.string(), v.number(), v.boolean()]))),
        v.description('A map of custom property keys and values to update.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateContactOptions' }),
)

export type UpdateContactOptions = v.InferOutput<typeof UpdateContactOptionsSchema>

export const UpdateContactResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['contact'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the updated contact.'),
        v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateContactResponseSuccess' }),
)

export type UpdateContactResponseSuccess = v.InferOutput<typeof UpdateContactResponseSuccessSchema>

export const RemoveContactResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['contact'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the removed contact.'),
        v.metadata({ examples: ['520784e2-887d-4c25-b53c-4ad46ad38100'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the contact was successfully deleted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RemoveContactResponseSuccess' }),
)

export type RemoveContactResponseSuccess = v.InferOutput<typeof RemoveContactResponseSuccessSchema>

export const ListContactsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Unique identifier for the contact.'),
                v.metadata({ examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'] }),
              ),
              email: v.pipe(
                v.string(),
                v.description('Email address of the contact.'),
                v.metadata({ examples: ['steve.wozniak@gmail.com'] }),
              ),
              first_name: v.pipe(
                v.nullable(v.string()),
                v.description('First name of the contact.'),
                v.metadata({ examples: ['Steve'] }),
              ),
              last_name: v.pipe(
                v.nullable(v.string()),
                v.description('Last name of the contact.'),
                v.metadata({ examples: ['Wozniak'] }),
              ),
              created_at: v.pipe(
                v.string(),
                v.description('Timestamp indicating when the contact was created.'),
                v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
              ),
              unsubscribed: v.pipe(
                v.boolean(),
                v.description('Indicates if the contact is unsubscribed.'),
                v.metadata({ examples: [false] }),
              ),
            }),
          ),
        ),
        v.description('Array containing contact information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListContactsResponseSuccess' }),
)

export type ListContactsResponseSuccess = v.InferOutput<typeof ListContactsResponseSuccessSchema>

export const CreateContactImportOptionsSchema = v.pipe(
  v.object({
    file: v.pipe(v.file(), v.description('CSV file to import. Maximum size is 50MB.')),
    column_map: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`.',
        ),
        v.metadata({
          examples: [
            '{"email":"Email","first_name":"First Name","last_name":"Last Name","unsubscribed":"Unsubscribed","properties":{"plan":{"column":"Plan","type":"string"}}}',
          ],
        }),
      ),
    ),
    on_conflict: v.pipe(
      v.optional(v.picklist(['upsert', 'skip']), 'skip'),
      v.description('Strategy to use when an imported contact already exists.'),
      v.metadata({ examples: ['skip'] }),
    ),
    segments: v.optional(
      v.pipe(
        v.string(),
        v.description('JSON-encoded array of segments to add imported contacts to.'),
        v.metadata({ examples: ['[{"id":"78261eea-8f8b-4381-83c6-79fa7120f1cf"}]'] }),
      ),
    ),
    topics: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`.',
        ),
        v.metadata({
          examples: ['[{"id":"b6d24b8e-af0b-4c3c-be0c-359bbd97381e","subscription":"opt_in"}]'],
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateContactImportOptions' }),
)

export type CreateContactImportOptions = v.InferOutput<typeof CreateContactImportOptionsSchema>

export const CreateContactImportResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['contact_import'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the created contact import.'),
        v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateContactImportResponseSuccess' }),
)

export type CreateContactImportResponseSuccess = v.InferOutput<
  typeof CreateContactImportResponseSuccessSchema
>

export const ContactImportCountsSchema = v.pipe(
  v.partial(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of rows processed by the import.'),
        v.metadata({ examples: [100] }),
      ),
      created: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of contacts created by the import.'),
        v.metadata({ examples: [80] }),
      ),
      updated: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of contacts updated by the import.'),
        v.metadata({ examples: [10] }),
      ),
      skipped: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of rows skipped by the import.'),
        v.metadata({ examples: [5] }),
      ),
      failed: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of rows that failed during the import.'),
        v.metadata({ examples: [5] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ContactImportCounts' }),
)

export type ContactImportCounts = v.InferOutput<typeof ContactImportCountsSchema>

export const ContactImportSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['contact_import'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the contact import.'),
        v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
      ),
      status: v.pipe(
        v.picklist(['queued', 'in_progress', 'completed', 'failed']),
        v.description('Current status of the contact import.'),
        v.metadata({ examples: ['completed'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the contact import was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      completed_at: v.pipe(
        v.nullable(v.string()),
        v.description('Timestamp indicating when the contact import completed.'),
        v.metadata({ examples: ['2023-10-06 23:50:56.678+00'] }),
      ),
      counts: ContactImportCountsSchema,
    }),
  ),
  v.metadata({ ref: 'ContactImport' }),
)

export type ContactImport = v.InferOutput<typeof ContactImportSchema>

export const GetContactImportResponseSuccessSchema = ContactImportSchema

export type GetContactImportResponseSuccess = v.InferOutput<
  typeof GetContactImportResponseSuccessSchema
>

export const ListContactImportsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(ContactImportSchema),
        v.description('Array containing contact imports.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListContactImportsResponseSuccess' }),
)

export type ListContactImportsResponseSuccess = v.InferOutput<
  typeof ListContactImportsResponseSuccessSchema
>

export const CreateBroadcastOptionsSchema = v.pipe(
  v.object({
    name: v.optional(v.pipe(v.string(), v.description('Name of the broadcast.'))),
    segment_id: v.pipe(
      v.string(),
      v.description('Unique identifier of the segment this broadcast will be sent to.'),
    ),
    audience_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    from: v.pipe(v.string(), v.description('The email address of the sender.')),
    subject: v.pipe(v.string(), v.description('The subject line of the email.')),
    reply_to: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The email addresses to which replies should be sent.'),
      ),
    ),
    preview_text: v.optional(
      v.pipe(
        v.string(),
        v.description('The preview text of the email.'),
        v.metadata({ examples: ['Here are our announcements'] }),
      ),
    ),
    html: v.optional(v.pipe(v.string(), v.description('The HTML version of the message.'))),
    text: v.optional(v.pipe(v.string(), v.description('The plain text version of the message.'))),
    topic_id: v.optional(
      v.pipe(v.string(), v.description('The topic ID that the broadcast will be scoped to.')),
    ),
    send: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to send the broadcast immediately or keep it as a draft.\n'),
      ),
    ),
    scheduled_at: v.optional(
      v.pipe(
        v.string(),
        v.description('Schedule time to send the broadcast. Can only be used if `send` is true.\n'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateBroadcastOptions' }),
)

export type CreateBroadcastOptions = v.InferOutput<typeof CreateBroadcastOptionsSchema>

export const CreateBroadcastResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the broadcast.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type of the response.'),
        v.metadata({ examples: ['broadcast'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateBroadcastResponseSuccess' }),
)

export type CreateBroadcastResponseSuccess = v.InferOutput<
  typeof CreateBroadcastResponseSuccessSchema
>

export const ListBroadcastsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Unique identifier for the broadcast.'),
                v.metadata({ examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the broadcast.'),
                v.metadata({ examples: ['November announcements'] }),
              ),
              audience_id: v.pipe(
                v.string(),
                v.description('Deprecated. Use segment_id instead.'),
                v.metadata({
                  examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
                  deprecated: true,
                }),
              ),
              segment_id: v.pipe(
                v.string(),
                v.description('Unique identifier of the segment this broadcast will be sent to.'),
                v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
              ),
              status: v.pipe(
                v.string(),
                v.description('The status of the broadcast.'),
                v.metadata({ examples: ['draft'] }),
              ),
              created_at: v.pipe(
                v.string(),
                v.description('Timestamp indicating when the broadcast was created.'),
                v.metadata({ examples: ['2023-10-06 22:59:55.977+00'] }),
              ),
              scheduled_at: v.pipe(
                v.string(),
                v.description('Timestamp indicating when the broadcast is scheduled to be sent.'),
                v.metadata({ examples: ['2023-10-06 22:59:55.977+00'] }),
              ),
              sent_at: v.pipe(
                v.string(),
                v.description('Timestamp indicating when the broadcast was sent.'),
                v.metadata({ examples: ['2023-10-06 22:59:55.977+00'] }),
              ),
              topic_id: v.pipe(
                v.string(),
                v.description('The topic ID that the broadcast is scoped to.'),
                v.metadata({ examples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'] }),
              ),
            }),
          ),
        ),
        v.description('Array containing broadcast information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListBroadcastsResponseSuccess' }),
)

export type ListBroadcastsResponseSuccess = v.InferOutput<
  typeof ListBroadcastsResponseSuccessSchema
>

export const GetBroadcastResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the broadcast.'),
        v.metadata({ examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the broadcast.'),
        v.metadata({ examples: ['November announcements'] }),
      ),
      audience_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Deprecated: use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
        ),
        v.metadata({ deprecated: true }),
      ),
      segment_id: v.pipe(
        v.nullable(v.string()),
        v.description('Unique identifier of the segment this broadcast will be sent to.'),
      ),
      from: v.pipe(
        v.string(),
        v.description('The email address of the sender.'),
        v.metadata({ examples: ['Acme <onboarding@resend.dev>'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('The subject line of the email.'),
        v.metadata({ examples: ['Hello World'] }),
      ),
      reply_to: v.pipe(
        v.array(v.string()),
        v.description('The email addresses to which replies should be sent.'),
      ),
      preview_text: v.pipe(
        v.string(),
        v.description('The preview text of the email.'),
        v.metadata({ examples: ['Here are our announcements'] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the broadcast.'),
        v.metadata({ examples: ['draft'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the broadcast was created.'),
        v.metadata({ examples: ['2023-10-06 22:59:55.977+00'] }),
      ),
      scheduled_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the broadcast is scheduled to be sent.'),
        v.metadata({ examples: ['2023-10-06 22:59:55.977+00'] }),
      ),
      sent_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the broadcast was sent.'),
        v.metadata({ examples: ['2023-10-06 22:59:55.977+00'] }),
      ),
      text: v.pipe(
        v.nullable(v.string()),
        v.description('The plain text version of the broadcast content.'),
        v.metadata({ examples: ['Hello {{{FIRST_NAME|there}}}!'] }),
      ),
      html: v.pipe(
        v.nullable(v.string()),
        v.description('The HTML version of the broadcast content.'),
        v.metadata({ examples: ['<p>Hello {{{FIRST_NAME|there}}}!</p>'] }),
      ),
      topic_id: v.pipe(
        v.nullable(v.string()),
        v.description('The topic ID that the broadcast is scoped to.'),
        v.metadata({ examples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetBroadcastResponseSuccess' }),
)

export type GetBroadcastResponseSuccess = v.InferOutput<typeof GetBroadcastResponseSuccessSchema>

export const UpdateBroadcastOptionsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the broadcast.')),
      audience_id: v.pipe(
        v.string(),
        v.description(
          'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
        ),
        v.metadata({ deprecated: true }),
      ),
      segment_id: v.pipe(
        v.string(),
        v.description('Unique identifier of the segment this broadcast will be sent to.'),
      ),
      from: v.pipe(v.string(), v.description('The email address of the sender.')),
      subject: v.pipe(v.string(), v.description('The subject line of the email.')),
      reply_to: v.pipe(
        v.array(v.string()),
        v.description('The email addresses to which replies should be sent.'),
      ),
      preview_text: v.pipe(v.string(), v.description('The preview text of the email.')),
      html: v.pipe(v.string(), v.description('The HTML version of the message.')),
      text: v.pipe(v.string(), v.description('The plain text version of the message.')),
      topic_id: v.pipe(
        v.string(),
        v.description('The topic ID that the broadcast will be scoped to.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateBroadcastOptions' }),
)

export type UpdateBroadcastOptions = v.InferOutput<typeof UpdateBroadcastOptionsSchema>

export const UpdateBroadcastResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the broadcast.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type of the response.'),
        v.metadata({ examples: ['broadcast'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateBroadcastResponseSuccess' }),
)

export type UpdateBroadcastResponseSuccess = v.InferOutput<
  typeof UpdateBroadcastResponseSuccessSchema
>

export const RemoveBroadcastResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the broadcast.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['broadcast'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description(
          'The deleted attribute indicates that the corresponding broadcast has been deleted.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RemoveBroadcastResponseSuccess' }),
)

export type RemoveBroadcastResponseSuccess = v.InferOutput<
  typeof RemoveBroadcastResponseSuccessSchema
>

export const SendBroadcastOptionsSchema = v.pipe(
  v.partial(
    v.object({
      scheduled_at: v.pipe(
        v.string(),
        v.description('Schedule email to be sent later. The date should be in ISO 8601 format.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SendBroadcastOptions' }),
)

export type SendBroadcastOptions = v.InferOutput<typeof SendBroadcastOptionsSchema>

export const SendBroadcastResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the broadcast.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'SendBroadcastResponseSuccess' }),
)

export type SendBroadcastResponseSuccess = v.InferOutput<typeof SendBroadcastResponseSuccessSchema>

export const CancelBroadcastResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the broadcast.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type of the response.'),
        v.metadata({ examples: ['broadcast'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CancelBroadcastResponseSuccess' }),
)

export type CancelBroadcastResponseSuccess = v.InferOutput<
  typeof CancelBroadcastResponseSuccessSchema
>

export const DuplicateBroadcastResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the duplicated broadcast.'),
        v.metadata({ examples: ['1f85ae38-f5b9-4c1f-8766-667a53970fea'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type of the response.'),
        v.metadata({ examples: ['broadcast'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'DuplicateBroadcastResponseSuccess' }),
)

export type DuplicateBroadcastResponseSuccess = v.InferOutput<
  typeof DuplicateBroadcastResponseSuccessSchema
>

export const ListBroadcastRecipientsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Opaque cursor identifying this row, used for pagination.'),
                v.metadata({ examples: ['b2Zmc2V0OjA'] }),
              ),
              contact_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The ID of the contact associated with this recipient, if one exists.',
                ),
                v.metadata({ examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'] }),
              ),
              email: v.pipe(
                v.string(),
                v.description("The recipient's email address."),
                v.metadata({ examples: ['steve.wozniak@gmail.com'] }),
              ),
              count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The number of times this recipient triggered the event. Only present when `type` is `opened` or `clicked`.',
                ),
                v.metadata({ examples: [3] }),
              ),
              bounce_type: v.pipe(
                v.picklist(['permanent', 'transient', 'undetermined']),
                v.description('The type of bounce. Only present when `type` is `bounced`.'),
              ),
              clicked_links: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      url: v.pipe(
                        v.string(),
                        v.description('The clicked URL.'),
                        v.metadata({ examples: ['https://resend.com/pricing'] }),
                      ),
                      clicks: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of times this recipient clicked this URL.'),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'The links this recipient clicked. Only present when `type` is `clicked`.',
                ),
              ),
            }),
          ),
        ),
        v.description('Array containing broadcast recipients.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListBroadcastRecipientsResponseSuccess' }),
)

export type ListBroadcastRecipientsResponseSuccess = v.InferOutput<
  typeof ListBroadcastRecipientsResponseSuccessSchema
>

export const ListBroadcastClickedLinksResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'An opaque cursor for this row, used only for pagination. It does not identify any entity in Resend.',
                ),
                v.metadata({ examples: ['b2Zmc2V0OjA'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description('The URL that was clicked.'),
                v.metadata({ examples: ['https://resend.com/pricing'] }),
              ),
              clicks: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of clicks on this URL.'),
                v.metadata({ examples: [42] }),
              ),
              unique_clicks: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of unique clicks on this URL.'),
                v.metadata({ examples: [30] }),
              ),
            }),
          ),
        ),
        v.description("Array containing the broadcast's clicked links."),
      ),
    }),
  ),
  v.metadata({ ref: 'ListBroadcastClickedLinksResponseSuccess' }),
)

export type ListBroadcastClickedLinksResponseSuccess = v.InferOutput<
  typeof ListBroadcastClickedLinksResponseSuccessSchema
>

export const RetrievedAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['attachment'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the attachment.'),
        v.metadata({ examples: ['660e8400-e29b-41d4-a716-446655440000'] }),
      ),
      filename: v.pipe(
        v.nullable(v.string()),
        v.description('The filename of the attachment.'),
        v.metadata({ examples: ['document.pdf'] }),
      ),
      content_type: v.pipe(
        v.string(),
        v.description('The MIME type of the attachment.'),
        v.metadata({ examples: ['application/pdf'] }),
      ),
      content_id: v.pipe(
        v.string(),
        v.description('The content ID for inline attachments.'),
        v.metadata({ examples: ['img001'] }),
      ),
      content_disposition: v.pipe(
        v.nullable(v.picklist(['inline', 'attachment'])),
        v.description('How the attachment should be displayed.'),
        v.metadata({ examples: ['attachment'] }),
      ),
      download_url: v.pipe(
        v.string(),
        v.description('Signed URL to download the attachment content.'),
        v.metadata({ examples: ['https://cloudfront.example.com/path?Signature=...'] }),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the download URL expires.'),
        v.metadata({ examples: ['2024-10-27T18:30:00.000Z'] }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Size of the attachment in bytes.'),
        v.metadata({ examples: [2048] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RetrievedAttachment' }),
)

export type RetrievedAttachment = v.InferOutput<typeof RetrievedAttachmentSchema>

export const ListAttachmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The ID of the attachment.'),
                v.metadata({ examples: ['660e8400-e29b-41d4-a716-446655440000'] }),
              ),
              filename: v.pipe(
                v.nullable(v.string()),
                v.description('The filename of the attachment.'),
                v.metadata({ examples: ['document.pdf'] }),
              ),
              content_type: v.pipe(
                v.string(),
                v.description('The MIME type of the attachment.'),
                v.metadata({ examples: ['application/pdf'] }),
              ),
              content_id: v.pipe(
                v.string(),
                v.description('The content ID for inline attachments.'),
                v.metadata({ examples: ['img001'] }),
              ),
              content_disposition: v.pipe(
                v.nullable(v.picklist(['inline', 'attachment'])),
                v.description('How the attachment should be displayed.'),
                v.metadata({ examples: ['attachment'] }),
              ),
              download_url: v.pipe(
                v.string(),
                v.description('Signed URL to download the attachment content.'),
                v.metadata({ examples: ['https://cloudfront.example.com/path?Signature=...'] }),
              ),
              expires_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp when the download URL expires.'),
                v.metadata({ examples: ['2024-10-27T18:30:00.000Z'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Size of the attachment in bytes.'),
                v.metadata({ examples: [2048] }),
              ),
            }),
          ),
        ),
        v.description('Array containing attachment information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListAttachmentsResponse' }),
)

export type ListAttachmentsResponse = v.InferOutput<typeof ListAttachmentsResponseSchema>

export const GetReceivedEmailResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['email'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the received email.'),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
      to: v.pipe(
        v.array(v.string()),
        v.description('The recipient email addresses.'),
        v.metadata({ examples: [['delivered@resend.dev']] }),
      ),
      from: v.pipe(
        v.string(),
        v.description('The sender email address.'),
        v.metadata({ examples: ['sender@example.com'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('The email subject.'),
        v.metadata({ examples: ['Hello World'] }),
      ),
      message_id: v.pipe(
        v.string(),
        v.description('The unique message ID from the email headers.'),
        v.metadata({ examples: ['<message-id@email.example.com>'] }),
      ),
      bcc: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('The BCC recipients.'),
        v.metadata({ examples: [[]] }),
      ),
      cc: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('The CC recipients.'),
        v.metadata({ examples: [[]] }),
      ),
      reply_to: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('The reply-to addresses.'),
        v.metadata({ examples: [[]] }),
      ),
      received_for: v.pipe(
        v.array(v.string()),
        v.description(
          "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
        ),
        v.metadata({ examples: [['forwarded@example.com']] }),
      ),
      html: v.pipe(
        v.nullable(v.string()),
        v.description('The HTML content of the email.'),
        v.metadata({ examples: ['<p>Email content</p>'] }),
      ),
      text: v.pipe(
        v.nullable(v.string()),
        v.description('The plain text content of the email.'),
        v.metadata({ examples: ['Email content'] }),
      ),
      headers: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('The email headers, keyed by lowercase header name.'),
        v.metadata({ examples: [{ 'x-custom-header': 'value' }] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the email was received.'),
        v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
      ),
      attachments: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The ID of the attachment.'),
              ),
              filename: v.pipe(
                v.nullable(v.string()),
                v.description('The filename of the attachment.'),
              ),
              content_type: v.pipe(v.string(), v.description('The MIME type of the attachment.')),
              content_id: v.pipe(
                v.string(),
                v.description('The content ID for inline attachments.'),
              ),
              content_disposition: v.pipe(
                v.nullable(v.picklist(['inline', 'attachment'])),
                v.description('How the attachment should be displayed.'),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Size of the attachment in bytes.'),
              ),
            }),
          ),
        ),
        v.description('Array of attachments.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetReceivedEmailResponse' }),
)

export type GetReceivedEmailResponse = v.InferOutput<typeof GetReceivedEmailResponseSchema>

export const ListReceivedEmailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The ID of the received email.'),
                v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
              ),
              to: v.pipe(
                v.array(v.string()),
                v.description('The recipient email addresses.'),
                v.metadata({ examples: [['delivered@resend.dev']] }),
              ),
              from: v.pipe(
                v.string(),
                v.description('The sender email address.'),
                v.metadata({ examples: ['sender@example.com'] }),
              ),
              subject: v.pipe(
                v.nullable(v.string()),
                v.description('The email subject.'),
                v.metadata({ examples: ['Hello World'] }),
              ),
              message_id: v.pipe(
                v.string(),
                v.description('The unique message ID from the email headers.'),
                v.metadata({ examples: ['<message-id@email.example.com>'] }),
              ),
              bcc: v.pipe(v.nullable(v.array(v.string())), v.description('The BCC recipients.')),
              cc: v.pipe(v.nullable(v.array(v.string())), v.description('The CC recipients.')),
              reply_to: v.pipe(
                v.nullable(v.array(v.string())),
                v.description('The reply-to addresses.'),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp when the email was received.'),
                v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
              ),
              attachments: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('The ID of the attachment.'),
                      ),
                      filename: v.pipe(
                        v.nullable(v.string()),
                        v.description('The filename of the attachment.'),
                      ),
                      content_type: v.pipe(
                        v.string(),
                        v.description('The MIME type of the attachment.'),
                      ),
                      content_id: v.pipe(
                        v.string(),
                        v.description('The content ID for inline attachments.'),
                      ),
                      content_disposition: v.pipe(
                        v.nullable(v.picklist(['inline', 'attachment'])),
                        v.description('How the attachment should be displayed.'),
                      ),
                      size: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Size of the attachment in bytes.'),
                      ),
                    }),
                  ),
                ),
                v.description('Array of attachments for this email.'),
              ),
            }),
          ),
        ),
        v.description('Array containing received email information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListReceivedEmailsResponse' }),
)

export type ListReceivedEmailsResponse = v.InferOutput<typeof ListReceivedEmailsResponseSchema>

export const CreateWebhookRequestSchema = v.pipe(
  v.object({
    endpoint: v.pipe(
      v.string(),
      v.description('The URL where webhook events will be sent.'),
      v.metadata({ examples: ['https://webhook.example.com/handler'] }),
    ),
    events: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('Array of event types to subscribe to.'),
      v.metadata({
        examples: [['email.sent', 'email.delivered', 'email.bounced', 'email.suppressed']],
      }),
    ),
  }),
  v.metadata({ ref: 'CreateWebhookRequest' }),
)

export type CreateWebhookRequest = v.InferOutput<typeof CreateWebhookRequestSchema>

export const CreateWebhookResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['webhook'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the webhook.'),
        v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
      ),
      signing_secret: v.pipe(
        v.string(),
        v.description('The secret key used to verify webhook payloads.'),
        v.metadata({ examples: ['whsec_...'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateWebhookResponse' }),
)

export type CreateWebhookResponse = v.InferOutput<typeof CreateWebhookResponseSchema>

export const GetWebhookResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['webhook'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the webhook.'),
        v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
      ),
      endpoint: v.pipe(
        v.string(),
        v.description('The URL where webhook events are sent.'),
        v.metadata({ examples: ['https://webhook.example.com/handler'] }),
      ),
      events: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Array of event types subscribed to.'),
        v.metadata({ examples: [['email.sent', 'email.delivered']] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the webhook.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the webhook was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      signing_secret: v.pipe(
        v.string(),
        v.description('The secret key used to verify webhook payloads.'),
        v.metadata({ examples: ['whsec_...'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetWebhookResponse' }),
)

export type GetWebhookResponse = v.InferOutput<typeof GetWebhookResponseSchema>

export const ListWebhooksResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The ID of the webhook.'),
                v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
              ),
              endpoint: v.pipe(
                v.string(),
                v.description('The URL where webhook events are sent.'),
                v.metadata({ examples: ['https://webhook.example.com/handler'] }),
              ),
              events: v.pipe(
                v.nullable(v.array(v.string())),
                v.description('Array of event types subscribed to.'),
                v.metadata({ examples: [['email.sent']] }),
              ),
              status: v.pipe(
                v.string(),
                v.description('The status of the webhook.'),
                v.metadata({ examples: ['enabled'] }),
              ),
              created_at: v.pipe(
                v.string(),
                v.description('Timestamp indicating when the webhook was created.'),
                v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
              ),
            }),
          ),
        ),
        v.description('Array containing webhook information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListWebhooksResponse' }),
)

export type ListWebhooksResponse = v.InferOutput<typeof ListWebhooksResponseSchema>

export const UpdateWebhookRequestSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.pipe(
        v.string(),
        v.description('The URL where webhook events will be sent.'),
        v.metadata({ examples: ['https://webhook.example.com/new-handler'] }),
      ),
      events: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description('Array of event types to subscribe to.'),
        v.metadata({ examples: [['email.sent', 'email.delivered']] }),
      ),
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the webhook.'),
        v.metadata({ examples: ['enabled'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateWebhookRequest' }),
)

export type UpdateWebhookRequest = v.InferOutput<typeof UpdateWebhookRequestSchema>

export const UpdateWebhookResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['webhook'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the updated webhook.'),
        v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateWebhookResponse' }),
)

export type UpdateWebhookResponse = v.InferOutput<typeof UpdateWebhookResponseSchema>

export const RotateWebhookSigningSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['webhook'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the webhook.'),
        v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
      ),
      signing_secret: v.pipe(
        v.string(),
        v.description('The new secret key used to verify webhook payloads.'),
        v.metadata({ examples: ['whsec_...'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RotateWebhookSigningSecretResponse' }),
)

export type RotateWebhookSigningSecretResponse = v.InferOutput<
  typeof RotateWebhookSigningSecretResponseSchema
>

export const DeleteWebhookResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['webhook'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the deleted webhook.'),
        v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the webhook was successfully deleted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'DeleteWebhookResponse' }),
)

export type DeleteWebhookResponse = v.InferOutput<typeof DeleteWebhookResponseSchema>

export const ListWebhookEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the webhook event.'),
                v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('The type of the event.'),
                v.metadata({ examples: ['email.sent'] }),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp indicating when the event was created.'),
                v.metadata({ examples: ['2026-08-22T15:28:00.000Z'] }),
              ),
              status: v.pipe(
                v.picklist(['pending', 'attempting', 'success', 'failed']),
                v.description('The delivery status of the event for this webhook.'),
                v.metadata({ examples: ['success'] }),
              ),
            }),
          ),
        ),
        v.description('Array containing webhook event information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListWebhookEventsResponse' }),
)

export type ListWebhookEventsResponse = v.InferOutput<typeof ListWebhookEventsResponseSchema>

export const GetWebhookEventResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['webhook_event'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the webhook event.'),
        v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the event.'),
        v.metadata({ examples: ['email.sent'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp indicating when the event was created.'),
        v.metadata({ examples: ['2026-08-22T15:28:00.000Z'] }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'attempting', 'success', 'failed']),
        v.description('The delivery status of the event for this webhook.'),
        v.metadata({ examples: ['attempting'] }),
      ),
      next_attempt_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Timestamp of the next scheduled delivery attempt, or null when none is scheduled. Always null once the event has succeeded or permanently failed.',
        ),
        v.metadata({ examples: ['2026-08-22T15:33:00.000Z'] }),
      ),
      payload: v.pipe(
        v.object({}),
        v.description('The event payload sent to the webhook endpoint.'),
        v.metadata({
          examples: [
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
    }),
  ),
  v.metadata({ ref: 'GetWebhookEventResponse' }),
)

export type GetWebhookEventResponse = v.InferOutput<typeof GetWebhookEventResponseSchema>

export const ListWebhookEventAttemptsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the webhook event attempt.'),
                v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              ),
              http_status_code: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The HTTP status code returned by the webhook endpoint.'),
                v.metadata({ examples: [200] }),
              ),
              response: v.pipe(
                v.string(),
                v.description('The response body returned by the webhook endpoint.'),
                v.metadata({ examples: ['{"ok":true}'] }),
              ),
              sent_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp indicating when the attempt was sent.'),
                v.metadata({ examples: ['2026-08-22T15:33:12.000Z'] }),
              ),
            }),
          ),
        ),
        v.description('Array containing webhook event attempt information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListWebhookEventAttemptsResponse' }),
)

export type ListWebhookEventAttemptsResponse = v.InferOutput<
  typeof ListWebhookEventAttemptsResponseSchema
>

export const ReplayWebhookEventResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['webhook_event'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the replayed webhook event.'),
        v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ReplayWebhookEventResponse' }),
)

export type ReplayWebhookEventResponse = v.InferOutput<typeof ReplayWebhookEventResponseSchema>

export const TemplateVariableSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.description('The ID of the template variable.'))),
    key: v.pipe(v.string(), v.description('The key of the variable.')),
    type: v.pipe(
      v.picklist(['string', 'number', 'boolean', 'object', 'list']),
      v.description('The type of the variable.'),
    ),
    fallback_value: v.optional(
      v.pipe(
        v.union([v.string(), v.number(), v.boolean(), v.object({}), v.array(v.any())]),
        v.description('The fallback value of the variable.'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('Timestamp indicating when the variable was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('Timestamp indicating when the variable was last updated.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'TemplateVariable' }),
)

export type TemplateVariable = v.InferOutput<typeof TemplateVariableSchema>

export const TemplateVariableInputSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('The key of the variable.')),
    type: v.pipe(
      v.picklist(['string', 'number', 'boolean', 'object', 'list']),
      v.description('The type of the variable.'),
    ),
    fallback_value: v.optional(
      v.pipe(
        v.union([v.string(), v.number(), v.boolean(), v.object({}), v.array(v.any())]),
        v.description('The fallback value of the variable.'),
      ),
    ),
  }),
  v.metadata({ ref: 'TemplateVariableInput' }),
)

export type TemplateVariableInput = v.InferOutput<typeof TemplateVariableInputSchema>

export const TemplateSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['template'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the template.')),
      current_version_id: v.pipe(
        v.string(),
        v.description('The ID of the current version of the template.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the template.')),
      alias: v.pipe(v.string(), v.description('The alias of the template.')),
      from: v.pipe(
        v.string(),
        v.description(
          'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
        ),
      ),
      subject: v.pipe(v.string(), v.description('Email subject.')),
      reply_to: v.pipe(v.nullable(v.array(v.string())), v.description('Reply-to email addresses.')),
      html: v.pipe(v.string(), v.description('The HTML version of the template.')),
      text: v.pipe(v.string(), v.description('The plain text version of the template.')),
      variables: v.array(TemplateVariableSchema),
      created_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the template was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the template was last updated.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      status: v.pipe(
        v.picklist(['draft', 'published']),
        v.description('The publication status of the template.'),
      ),
      published_at: v.pipe(
        v.nullable(v.string()),
        v.description('Timestamp indicating when the template was published.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      has_unpublished_versions: v.pipe(
        v.boolean(),
        v.description('Indicates whether the template has unpublished versions.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateListItemSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the template.')),
      name: v.pipe(v.string(), v.description('The name of the template.')),
      status: v.pipe(
        v.picklist(['draft', 'published']),
        v.description('The publication status of the template.'),
      ),
      published_at: v.pipe(
        v.nullable(v.string()),
        v.description('Timestamp indicating when the template was published.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the template was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the template was last updated.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      alias: v.pipe(v.string(), v.description('The alias of the template.')),
    }),
  ),
  v.metadata({ ref: 'TemplateListItem' }),
)

export type TemplateListItem = v.InferOutput<typeof TemplateListItemSchema>

export const CreateTemplateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the template.')),
    alias: v.optional(v.pipe(v.string(), v.description('The alias of the template.'))),
    from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
        ),
      ),
    ),
    subject: v.optional(v.pipe(v.string(), v.description('Email subject.'))),
    reply_to: v.optional(v.pipe(v.array(v.string()), v.description('Reply-to email addresses.'))),
    html: v.pipe(v.string(), v.description('The HTML version of the template.')),
    text: v.optional(v.pipe(v.string(), v.description('The plain text version of the template.'))),
    variables: v.optional(v.array(TemplateVariableInputSchema)),
  }),
  v.metadata({ ref: 'CreateTemplateRequest' }),
)

export type CreateTemplateRequest = v.InferOutput<typeof CreateTemplateRequestSchema>

export const CreateTemplateResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the template.')),
      object: v.pipe(
        v.string(),
        v.description('The object type of the response.'),
        v.metadata({ examples: ['template'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateTemplateResponseSuccess' }),
)

export type CreateTemplateResponseSuccess = v.InferOutput<
  typeof CreateTemplateResponseSuccessSchema
>

export const ListTemplatesResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(TemplateListItemSchema),
        v.description('Array containing templates information.'),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more templates to retrieve.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListTemplatesResponseSuccess' }),
)

export type ListTemplatesResponseSuccess = v.InferOutput<typeof ListTemplatesResponseSuccessSchema>

export const UpdateTemplateOptionsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the template.')),
      alias: v.pipe(v.string(), v.description('The alias of the template.')),
      from: v.pipe(
        v.string(),
        v.description(
          'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
        ),
      ),
      subject: v.pipe(v.string(), v.description('Email subject.')),
      reply_to: v.pipe(v.array(v.string()), v.description('Reply-to email addresses.')),
      html: v.pipe(v.string(), v.description('The HTML version of the template.')),
      text: v.pipe(v.string(), v.description('The plain text version of the template.')),
      variables: v.array(TemplateVariableInputSchema),
    }),
  ),
  v.metadata({ ref: 'UpdateTemplateOptions' }),
)

export type UpdateTemplateOptions = v.InferOutput<typeof UpdateTemplateOptionsSchema>

export const UpdateTemplateResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the template.')),
      object: v.pipe(
        v.string(),
        v.description('The object type of the response.'),
        v.metadata({ examples: ['template'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateTemplateResponseSuccess' }),
)

export type UpdateTemplateResponseSuccess = v.InferOutput<
  typeof UpdateTemplateResponseSuccessSchema
>

export const RemoveTemplateResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['template'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the template.')),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the template was successfully deleted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RemoveTemplateResponseSuccess' }),
)

export type RemoveTemplateResponseSuccess = v.InferOutput<
  typeof RemoveTemplateResponseSuccessSchema
>

export const PublishTemplateResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the template.')),
      object: v.pipe(
        v.string(),
        v.description('The object type of the response.'),
        v.metadata({ examples: ['template'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'PublishTemplateResponseSuccess' }),
)

export type PublishTemplateResponseSuccess = v.InferOutput<
  typeof PublishTemplateResponseSuccessSchema
>

export const DuplicateTemplateResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the duplicated template.')),
      object: v.pipe(
        v.string(),
        v.description('The object type of the response.'),
        v.metadata({ examples: ['template'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'DuplicateTemplateResponseSuccess' }),
)

export type DuplicateTemplateResponseSuccess = v.InferOutput<
  typeof DuplicateTemplateResponseSuccessSchema
>

export const CreateSegmentOptionsSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the segment.')),
    audience_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the audience this segment belongs to.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    filter: v.optional(v.pipe(v.object({}), v.description('Filter conditions for the segment.'))),
  }),
  v.metadata({ ref: 'CreateSegmentOptions' }),
)

export type CreateSegmentOptions = v.InferOutput<typeof CreateSegmentOptionsSchema>

export const CreateSegmentResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the segment.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type of the response.'),
        v.metadata({ examples: ['segment'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateSegmentResponseSuccess' }),
)

export type CreateSegmentResponseSuccess = v.InferOutput<typeof CreateSegmentResponseSuccessSchema>

export const GetSegmentResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the segment.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['segment'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the segment.'),
        v.metadata({ examples: ['Active Users'] }),
      ),
      audience_id: v.pipe(
        v.string(),
        v.description('The ID of the audience this segment belongs to.'),
        v.metadata({ deprecated: true }),
      ),
      filter: v.pipe(v.object({}), v.description('Filter conditions for the segment.')),
      created_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the segment was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetSegmentResponseSuccess' }),
)

export type GetSegmentResponseSuccess = v.InferOutput<typeof GetSegmentResponseSuccessSchema>

export const UpdateSegmentOptionsSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.description('The name of the segment.')) }),
  v.metadata({ ref: 'UpdateSegmentOptions' }),
)

export type UpdateSegmentOptions = v.InferOutput<typeof UpdateSegmentOptionsSchema>

export const UpdateSegmentResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the segment.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['segment'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateSegmentResponseSuccess' }),
)

export type UpdateSegmentResponseSuccess = v.InferOutput<typeof UpdateSegmentResponseSuccessSchema>

export const ListSegmentsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('Unique identifier for the segment.')),
              name: v.pipe(v.string(), v.description('Name of the segment.')),
              audience_id: v.pipe(
                v.string(),
                v.description('The ID of the audience this segment belongs to.'),
                v.metadata({ deprecated: true }),
              ),
              created_at: v.pipe(
                v.string(),
                v.description('Timestamp indicating when the segment was created.'),
                v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
              ),
            }),
          ),
        ),
        v.description('Array containing segment information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListSegmentsResponseSuccess' }),
)

export type ListSegmentsResponseSuccess = v.InferOutput<typeof ListSegmentsResponseSuccessSchema>

export const RemoveSegmentResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the segment.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['segment'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the segment was successfully deleted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RemoveSegmentResponseSuccess' }),
)

export type RemoveSegmentResponseSuccess = v.InferOutput<typeof RemoveSegmentResponseSuccessSchema>

export const CreateTopicOptionsSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('The name of the topic. Max 50 characters.'),
    ),
    default_subscription: v.pipe(
      v.picklist(['opt_in', 'opt_out']),
      v.description(
        'The default subscription status for the topic. Cannot be changed after creation.',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description('A description of the topic. Max 200 characters.'),
      ),
    ),
    visibility: v.pipe(
      v.optional(v.picklist(['public', 'private']), 'private'),
      v.description(
        'The visibility of the topic. Public topics are visible to all contacts on the unsubscribe page. Private topics are only visible to opted-in contacts.',
      ),
    ),
  }),
  v.metadata({ ref: 'CreateTopicOptions' }),
)

export type CreateTopicOptions = v.InferOutput<typeof CreateTopicOptionsSchema>

export const CreateTopicResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the topic.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type of the response.'),
        v.metadata({ examples: ['topic'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateTopicResponseSuccess' }),
)

export type CreateTopicResponseSuccess = v.InferOutput<typeof CreateTopicResponseSuccessSchema>

export const GetTopicResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the topic.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['topic'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the topic.'),
        v.metadata({ examples: ['Newsletter'] }),
      ),
      description: v.pipe(v.string(), v.description('A description of the topic.')),
      default_subscription: v.pipe(
        v.picklist(['opt_in', 'opt_out']),
        v.description('The default subscription status for the topic.'),
      ),
      visibility: v.pipe(
        v.picklist(['public', 'private']),
        v.description('The visibility of the topic.'),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the topic was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetTopicResponseSuccess' }),
)

export type GetTopicResponseSuccess = v.InferOutput<typeof GetTopicResponseSuccessSchema>

export const ListTopicsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('Unique identifier for the topic.')),
              name: v.pipe(v.string(), v.description('Name of the topic.')),
              description: v.pipe(v.string(), v.description('A description of the topic.')),
              default_subscription: v.pipe(
                v.picklist(['opt_in', 'opt_out']),
                v.description('The default subscription status for the topic.'),
              ),
              visibility: v.pipe(
                v.picklist(['public', 'private']),
                v.description('The visibility of the topic.'),
              ),
              created_at: v.pipe(
                v.string(),
                v.description('Timestamp indicating when the topic was created.'),
                v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
              ),
            }),
          ),
        ),
        v.description('Array containing topic information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListTopicsResponseSuccess' }),
)

export type ListTopicsResponseSuccess = v.InferOutput<typeof ListTopicsResponseSuccessSchema>

export const UpdateTopicOptionsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('The name of the topic. Max 50 characters.'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description('A description of the topic. Max 200 characters.'),
      ),
      visibility: v.pipe(
        v.picklist(['public', 'private']),
        v.description('The visibility of the topic.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateTopicOptions' }),
)

export type UpdateTopicOptions = v.InferOutput<typeof UpdateTopicOptionsSchema>

export const UpdateTopicResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the topic.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['topic'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateTopicResponseSuccess' }),
)

export type UpdateTopicResponseSuccess = v.InferOutput<typeof UpdateTopicResponseSuccessSchema>

export const RemoveTopicResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the topic.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['topic'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the topic was successfully deleted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RemoveTopicResponseSuccess' }),
)

export type RemoveTopicResponseSuccess = v.InferOutput<typeof RemoveTopicResponseSuccessSchema>

export const CreateContactPropertyOptionsSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description(
        'The property key. Max length is 50 characters. Only alphanumeric characters and underscores are allowed.',
      ),
    ),
    type: v.pipe(v.picklist(['string', 'number']), v.description('The property type.')),
    fallback_value: v.optional(
      v.pipe(
        v.union([v.string(), v.number()]),
        v.description(
          'The default value to use when the property is not set for a contact. Must match the type specified in the type field.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateContactPropertyOptions' }),
)

export type CreateContactPropertyOptions = v.InferOutput<typeof CreateContactPropertyOptionsSchema>

export const CreateContactPropertyResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the contact property.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type of the response.'),
        v.metadata({ examples: ['contact_property'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateContactPropertyResponseSuccess' }),
)

export type CreateContactPropertyResponseSuccess = v.InferOutput<
  typeof CreateContactPropertyResponseSuccessSchema
>

export const GetContactPropertyResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['contact_property'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the contact property.'),
        v.metadata({ examples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'] }),
      ),
      key: v.pipe(
        v.string(),
        v.description('The property key.'),
        v.metadata({ examples: ['company_name'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The property type.'),
        v.metadata({ examples: ['string'] }),
      ),
      fallback_value: v.pipe(
        v.union([v.string(), v.number()]),
        v.description('The default value when the property is not set for a contact.'),
        v.metadata({ examples: ['Acme Corp'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the contact property was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetContactPropertyResponseSuccess' }),
)

export type GetContactPropertyResponseSuccess = v.InferOutput<
  typeof GetContactPropertyResponseSuccessSchema
>

export const ListContactPropertiesResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('Unique identifier for the contact property.')),
              key: v.pipe(v.string(), v.description('The property key.')),
              type: v.pipe(v.string(), v.description('The property type.')),
              fallback_value: v.pipe(
                v.union([v.string(), v.number()]),
                v.description('The default value when the property is not set for a contact.'),
              ),
              created_at: v.pipe(
                v.string(),
                v.description('Timestamp indicating when the contact property was created.'),
                v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
              ),
            }),
          ),
        ),
        v.description('Array containing contact property information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListContactPropertiesResponseSuccess' }),
)

export type ListContactPropertiesResponseSuccess = v.InferOutput<
  typeof ListContactPropertiesResponseSuccessSchema
>

export const UpdateContactPropertyOptionsSchema = v.pipe(
  v.partial(
    v.object({
      fallback_value: v.pipe(
        v.union([v.string(), v.number()]),
        v.description(
          'The default value to use when the property is not set for a contact. Must match the type of the property.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateContactPropertyOptions' }),
)

export type UpdateContactPropertyOptions = v.InferOutput<typeof UpdateContactPropertyOptionsSchema>

export const UpdateContactPropertyResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the contact property.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['contact_property'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateContactPropertyResponseSuccess' }),
)

export type UpdateContactPropertyResponseSuccess = v.InferOutput<
  typeof UpdateContactPropertyResponseSuccessSchema
>

export const RemoveContactPropertyResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the contact property.'),
        v.metadata({ examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'] }),
      ),
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['contact_property'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the contact property was successfully deleted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RemoveContactPropertyResponseSuccess' }),
)

export type RemoveContactPropertyResponseSuccess = v.InferOutput<
  typeof RemoveContactPropertyResponseSuccessSchema
>

export const AddContactToSegmentResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['contact_segment'] }),
      ),
      contact_id: v.pipe(v.string(), v.description('The ID of the contact.')),
      segment_id: v.pipe(v.string(), v.description('The ID of the segment.')),
    }),
  ),
  v.metadata({ ref: 'AddContactToSegmentResponseSuccess' }),
)

export type AddContactToSegmentResponseSuccess = v.InferOutput<
  typeof AddContactToSegmentResponseSuccessSchema
>

export const ListContactSegmentsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('Unique identifier for the segment.')),
              name: v.pipe(v.string(), v.description('Name of the segment.')),
              created_at: v.pipe(
                v.string(),
                v.description('Timestamp indicating when the contact was added to the segment.'),
                v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
              ),
            }),
          ),
        ),
        v.description('Array containing segment information for this contact.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListContactSegmentsResponseSuccess' }),
)

export type ListContactSegmentsResponseSuccess = v.InferOutput<
  typeof ListContactSegmentsResponseSuccessSchema
>

export const RemoveContactFromSegmentResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['contact_segment'] }),
      ),
      contact_id: v.pipe(v.string(), v.description('The ID of the contact.')),
      segment_id: v.pipe(v.string(), v.description('The ID of the segment.')),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the contact was successfully removed from the segment.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RemoveContactFromSegmentResponseSuccess' }),
)

export type RemoveContactFromSegmentResponseSuccess = v.InferOutput<
  typeof RemoveContactFromSegmentResponseSuccessSchema
>

export const GetContactTopicsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('Unique identifier for the topic.')),
              name: v.pipe(v.string(), v.description('Name of the topic.')),
              description: v.pipe(v.string(), v.description('Description of the topic.')),
              subscription: v.pipe(
                v.picklist(['opt_in', 'opt_out']),
                v.description('The subscription status for this topic.'),
              ),
            }),
          ),
        ),
        v.description('Array containing topic subscriptions for this contact.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetContactTopicsResponseSuccess' }),
)

export type GetContactTopicsResponseSuccess = v.InferOutput<
  typeof GetContactTopicsResponseSuccessSchema
>

export const UpdateContactTopicsOptionsSchema = v.pipe(
  v.object({
    topics: v.array(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The ID of the topic.')),
          subscription: v.pipe(
            v.picklist(['opt_in', 'opt_out']),
            v.description('The subscription status (opt_in or opt_out).'),
          ),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateContactTopicsOptions' }),
)

export type UpdateContactTopicsOptions = v.InferOutput<typeof UpdateContactTopicsOptionsSchema>

export const UpdateContactTopicsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['contact_topics'] }),
      ),
      contact_id: v.pipe(v.string(), v.description('The ID of the contact.')),
      topics: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the topic.')),
              subscription: v.pipe(
                v.picklist(['opt_in', 'opt_out']),
                v.description('The subscription status.'),
              ),
            }),
          ),
        ),
        v.description('Array of updated topic subscriptions.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateContactTopicsResponseSuccess' }),
)

export type UpdateContactTopicsResponseSuccess = v.InferOutput<
  typeof UpdateContactTopicsResponseSuccessSchema
>

export const LogSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The log ID.'),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date the log was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      endpoint: v.pipe(v.string(), v.description('The API endpoint that was called.')),
      method: v.pipe(
        v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS']),
        v.description('The HTTP method used.'),
      ),
      response_status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP status code of the response.'),
      ),
      user_agent: v.pipe(v.nullable(v.string()), v.description('The user agent of the request.')),
    }),
  ),
  v.metadata({ ref: 'LogSummary' }),
)

export type LogSummary = v.InferOutput<typeof LogSummarySchema>

export const LogSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['log'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The log ID.'),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date the log was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      endpoint: v.pipe(v.string(), v.description('The API endpoint that was called.')),
      method: v.pipe(
        v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS']),
        v.description('The HTTP method used.'),
      ),
      response_status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP status code of the response.'),
      ),
      user_agent: v.pipe(v.nullable(v.string()), v.description('The user agent of the request.')),
      request_body: v.pipe(
        v.nullable(v.object({})),
        v.description('The request body sent to the API.'),
      ),
      response_body: v.pipe(
        v.nullable(v.object({})),
        v.description('The response body returned by the API.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Log' }),
)

export type Log = v.InferOutput<typeof LogSchema>

export const ListLogsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(v.array(LogSummarySchema), v.description('Array containing log information.')),
    }),
  ),
  v.metadata({ ref: 'ListLogsResponse' }),
)

export type ListLogsResponse = v.InferOutput<typeof ListLogsResponseSchema>

export const AutomationStepSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('A unique key for this step within the automation graph.'),
      ),
      type: v.pipe(
        v.picklist([
          'trigger',
          'send_email',
          'delay',
          'wait_for_event',
          'condition',
          'contact_update',
          'contact_delete',
          'add_to_segment',
        ]),
        v.description('The type of automation step.'),
      ),
      config: v.pipe(
        v.object({}),
        v.description(
          'Configuration for the step. Shape depends on `type`: - **trigger**: `{ event_name: string }` - **send_email**: `{ template: { id: string, variables?: object }, subject?: string, from?: string, reply_to?: string, topic_id?: string }` - **delay**: `{ duration: string }` — a human-readable duration (e.g. `"30 minutes"`) - **wait_for_event**: `{ event_name: string, timeout?: string, filter_rule?: object }` — `timeout` is a human-readable duration (e.g. `"1 hour"`) - **condition**: A rule tree with `type` (`rule`, `and`, `or`), `field`, `operator`, and `value` - **contact_update**: `{ first_name?: string|object, last_name?: string|object, unsubscribed?: boolean|object, properties?: object }` - **contact_delete**: `{}` - **add_to_segment**: `{ segment_id: string }`\n',
        ),
      ),
    }),
    v.description(
      'A step in an automation workflow. The `config` object varies based on the step `type`.',
    ),
  ),
  v.metadata({ ref: 'AutomationStep' }),
)

export type AutomationStep = v.InferOutput<typeof AutomationStepSchema>

export const AutomationStepResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description('The unique key of this step within the automation graph.'),
        ),
        type: v.pipe(
          v.picklist([
            'trigger',
            'send_email',
            'delay',
            'wait_for_event',
            'condition',
            'contact_update',
            'contact_delete',
            'add_to_segment',
          ]),
          v.description('The type of automation step.'),
        ),
        config: v.pipe(
          v.object({}),
          v.description(
            'Configuration for the step. Shape depends on `type`. For `delay` steps, config contains `{ duration: string }` with a human-readable duration (e.g. `"30 minutes"`). For `wait_for_event` steps, config contains `{ event_name: string, timeout?: string, filter_rule?: object }` where `timeout` is a human-readable duration.\n',
          ),
        ),
      }),
    ),
    v.description('A step as returned when retrieving an automation.'),
  ),
  v.metadata({ ref: 'AutomationStepResponse' }),
)

export type AutomationStepResponse = v.InferOutput<typeof AutomationStepResponseSchema>

export const AutomationConnectionSchema = v.pipe(
  v.pipe(
    v.object({
      from: v.pipe(v.string(), v.description('The `key` of the source step.')),
      to: v.pipe(v.string(), v.description('The `key` of the target step.')),
      type: v.pipe(
        v.optional(
          v.picklist([
            'default',
            'condition_met',
            'condition_not_met',
            'timeout',
            'event_received',
          ]),
          'default',
        ),
        v.description('The type of connection. Defaults to `default`.'),
      ),
    }),
    v.description('A connection between two steps in the automation graph.'),
  ),
  v.metadata({ ref: 'AutomationConnection' }),
)

export type AutomationConnection = v.InferOutput<typeof AutomationConnectionSchema>

export const CreateAutomationRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The name of the automation.'),
    ),
    status: v.pipe(
      v.optional(v.picklist(['enabled', 'disabled']), 'disabled'),
      v.description('The initial status of the automation. Defaults to `disabled`.'),
    ),
    steps: v.pipe(
      v.pipe(v.array(AutomationStepSchema), v.minLength(1), v.maxLength(150)),
      v.description(
        'The steps that compose the automation workflow. Must include at least one `trigger` step.',
      ),
    ),
    connections: v.pipe(
      v.array(AutomationConnectionSchema),
      v.description('The connections between steps in the automation graph.'),
    ),
  }),
  v.metadata({ ref: 'CreateAutomationRequest' }),
)

export type CreateAutomationRequest = v.InferOutput<typeof CreateAutomationRequestSchema>

export const CreateAutomationResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['automation'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the created automation.')),
    }),
  ),
  v.metadata({ ref: 'CreateAutomationResponse' }),
)

export type CreateAutomationResponse = v.InferOutput<typeof CreateAutomationResponseSchema>

export const AutomationSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['automation'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the automation.')),
      name: v.pipe(v.string(), v.description('The name of the automation.')),
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The current status of the automation.'),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the automation was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('The date and time the automation was last updated.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      steps: v.pipe(
        v.array(AutomationStepResponseSchema),
        v.description('The steps in the active version of the automation.'),
      ),
      connections: v.pipe(
        v.array(AutomationConnectionSchema),
        v.description('The connections between steps in the active version of the automation.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Automation' }),
)

export type Automation = v.InferOutput<typeof AutomationSchema>

export const AutomationListItemSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the automation.')),
      name: v.pipe(v.string(), v.description('The name of the automation.')),
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The current status of the automation.'),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the automation was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('The date and time the automation was last updated.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'AutomationListItem' }),
)

export type AutomationListItem = v.InferOutput<typeof AutomationListItemSchema>

export const ListAutomationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
      ),
      data: v.pipe(v.array(AutomationListItemSchema), v.description('Array of automations.')),
    }),
  ),
  v.metadata({ ref: 'ListAutomationsResponse' }),
)

export type ListAutomationsResponse = v.InferOutput<typeof ListAutomationsResponseSchema>

export const PatchAutomationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The name of the automation.'),
        ),
        status: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('The status of the automation.'),
        ),
        steps: v.pipe(
          v.pipe(v.array(AutomationStepSchema), v.minLength(1), v.maxLength(150)),
          v.description(
            'The steps that compose the automation workflow. Must be provided together with `connections`.',
          ),
        ),
        connections: v.pipe(
          v.array(AutomationConnectionSchema),
          v.description(
            'The connections between steps in the automation graph. Must be provided together with `steps`.',
          ),
        ),
      }),
    ),
    v.description(
      'At least one of `name`, `status`, or `steps` and `connections` must be provided. When updating the workflow graph, both `steps` and `connections` must be provided together.\n',
    ),
  ),
  v.metadata({ ref: 'PatchAutomationRequest' }),
)

export type PatchAutomationRequest = v.InferOutput<typeof PatchAutomationRequestSchema>

export const PatchAutomationResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['automation'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the updated automation.')),
    }),
  ),
  v.metadata({ ref: 'PatchAutomationResponse' }),
)

export type PatchAutomationResponse = v.InferOutput<typeof PatchAutomationResponseSchema>

export const DeleteAutomationResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['automation'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the deleted automation.')),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the automation was successfully deleted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'DeleteAutomationResponse' }),
)

export type DeleteAutomationResponse = v.InferOutput<typeof DeleteAutomationResponseSchema>

export const DuplicateAutomationResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['automation'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the duplicated automation.')),
    }),
  ),
  v.metadata({ ref: 'DuplicateAutomationResponse' }),
)

export type DuplicateAutomationResponse = v.InferOutput<typeof DuplicateAutomationResponseSchema>

export const StopAutomationResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['automation'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the stopped automation.')),
      status: v.pipe(
        v.string(),
        v.description('The status of the automation after stopping.'),
        v.metadata({ examples: ['disabled'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'StopAutomationResponse' }),
)

export type StopAutomationResponse = v.InferOutput<typeof StopAutomationResponseSchema>

export const CancelAutomationRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['automation_run'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the cancelled automation run.')),
      status: v.pipe(
        v.string(),
        v.description('The status of the automation run after cancelling.'),
        v.metadata({ examples: ['cancelled'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CancelAutomationRunResponse' }),
)

export type CancelAutomationRunResponse = v.InferOutput<typeof CancelAutomationRunResponseSchema>

export const AutomationRunStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(v.string(), v.description('The key of the automation step.')),
        type: v.pipe(
          v.picklist([
            'trigger',
            'send_email',
            'delay',
            'wait_for_event',
            'condition',
            'contact_update',
            'contact_delete',
            'add_to_segment',
          ]),
          v.description('The type of automation step.'),
        ),
        status: v.pipe(v.string(), v.description('The execution status of this step.')),
        started_at: v.pipe(
          v.nullable(v.string()),
          v.description('The date and time the step started executing.'),
          v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
        ),
        completed_at: v.pipe(
          v.nullable(v.string()),
          v.description('The date and time the step completed executing.'),
          v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
        ),
        output: v.pipe(
          v.nullable(v.object({})),
          v.description('The output produced by the step, if any.'),
        ),
        error: v.pipe(
          v.nullable(v.object({})),
          v.description('The error produced by the step, if any.'),
        ),
        created_at: v.pipe(
          v.string(),
          v.description('The date and time the step record was created.'),
          v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
        ),
      }),
    ),
    v.description('A step execution within an automation run.'),
  ),
  v.metadata({ ref: 'AutomationRunStep' }),
)

export type AutomationRunStep = v.InferOutput<typeof AutomationRunStepSchema>

export const AutomationRunSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['automation_run'] }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the automation run.')),
      status: v.pipe(
        v.picklist(['running', 'completed', 'failed', 'cancelled', 'quota_exceeded', 'skipped']),
        v.description(
          'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
        ),
      ),
      status_reason: v.pipe(
        v.string(),
        v.description(
          "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
        ),
        v.metadata({ examples: ['missing_variable'] }),
      ),
      started_at: v.pipe(
        v.nullable(v.string()),
        v.description('The date and time the run started.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      completed_at: v.pipe(
        v.nullable(v.string()),
        v.description('The date and time the run completed.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the run was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      steps: v.pipe(
        v.array(AutomationRunStepSchema),
        v.description('The steps executed in this run, sorted in graph order.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AutomationRun' }),
)

export type AutomationRun = v.InferOutput<typeof AutomationRunSchema>

export const AutomationRunListItemSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the automation run.')),
      status: v.pipe(
        v.picklist(['running', 'completed', 'failed', 'cancelled', 'quota_exceeded', 'skipped']),
        v.description(
          'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
        ),
      ),
      status_reason: v.pipe(
        v.string(),
        v.description(
          "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
        ),
        v.metadata({ examples: ['missing_variable'] }),
      ),
      started_at: v.pipe(
        v.nullable(v.string()),
        v.description('The date and time the run started.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      completed_at: v.pipe(
        v.nullable(v.string()),
        v.description('The date and time the run completed.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the run was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'AutomationRunListItem' }),
)

export type AutomationRunListItem = v.InferOutput<typeof AutomationRunListItemSchema>

export const ListAutomationRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
      ),
      data: v.pipe(
        v.array(AutomationRunListItemSchema),
        v.description('Array of automation runs.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListAutomationRunsResponse' }),
)

export type ListAutomationRunsResponse = v.InferOutput<typeof ListAutomationRunsResponseSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['event'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The event ID.'),
      ),
      name: v.pipe(v.string(), v.description('The event name.')),
      schema: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the event was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      updated_at: v.pipe(
        v.nullable(v.string()),
        v.description('The date and time the event was last updated.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The event ID.'),
      ),
      name: v.pipe(v.string(), v.description('The event name.')),
      schema: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the event was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
      updated_at: v.pipe(
        v.nullable(v.string()),
        v.description('The date and time the event was last updated.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'EventSummary' }),
)

export type EventSummary = v.InferOutput<typeof EventSummarySchema>

export const CreateEventRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the event. Cannot start with the reserved `resend:` prefix.'),
    ),
    schema: v.optional(
      v.pipe(
        v.nullable(v.object({})),
        v.description(
          'An optional flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateEventRequest' }),
)

export type CreateEventRequest = v.InferOutput<typeof CreateEventRequestSchema>

export const CreateEventResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['event'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the created event.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateEventResponse' }),
)

export type CreateEventResponse = v.InferOutput<typeof CreateEventResponseSchema>

export const ListEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(EventSummarySchema),
        v.description('Array containing event information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListEventsResponse' }),
)

export type ListEventsResponse = v.InferOutput<typeof ListEventsResponseSchema>

export const UpdateEventRequestSchema = v.pipe(
  v.object({
    schema: v.pipe(
      v.nullable(v.object({})),
      v.description(
        'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateEventRequest' }),
)

export type UpdateEventRequest = v.InferOutput<typeof UpdateEventRequestSchema>

export const UpdateEventResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['event'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the updated event.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateEventResponse' }),
)

export type UpdateEventResponse = v.InferOutput<typeof UpdateEventResponseSchema>

export const RemoveEventResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['event'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the deleted event.'),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the event was deleted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RemoveEventResponse' }),
)

export type RemoveEventResponse = v.InferOutput<typeof RemoveEventResponseSchema>

export const SendEventRequestSchema = v.pipe(
  v.object({
    event: v.pipe(v.string(), v.description('The name of the event to send.')),
    contact_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ID of the contact to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
        ),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description(
          'The email address to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
        ),
      ),
    ),
    payload: v.optional(
      v.pipe(
        v.any(),
        v.description('An optional payload of key/value pairs to include with the event.'),
      ),
    ),
  }),
  v.metadata({ ref: 'SendEventRequest' }),
)

export type SendEventRequest = v.InferOutput<typeof SendEventRequestSchema>

export const SendEventResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['event'] }),
      ),
      event: v.pipe(v.string(), v.description('The name of the event that was sent.')),
    }),
  ),
  v.metadata({ ref: 'SendEventResponse' }),
)

export type SendEventResponse = v.InferOutput<typeof SendEventResponseSchema>

export const WebhookEventBounceSchema = v.pipe(
  v.object({
    diagnosticCode: v.pipe(
      v.array(v.string()),
      v.description(
        'Array of SMTP diagnostic responses from the receiving server, one entry per recipient (e.g., `smtp; 550 5.1.1 user unknown`).',
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description('Detailed bounce message describing why the email bounced.'),
    ),
    subType: v.pipe(
      v.picklist([
        'Undetermined',
        'General',
        'NoEmail',
        'MailboxFull',
        'MessageTooLarge',
        'ContentRejected',
        'AttachmentRejected',
      ]),
      v.description('Bounce sub-type.'),
    ),
    type: v.pipe(
      v.picklist(['Undetermined', 'Transient', 'Permanent']),
      v.description('Bounce type.'),
    ),
  }),
  v.metadata({ ref: 'WebhookEventBounce' }),
)

export type WebhookEventBounce = v.InferOutput<typeof WebhookEventBounceSchema>

export const WebhookEventClickSchema = v.pipe(
  v.object({
    ipAddress: v.pipe(v.string(), v.description('IP address of the user who clicked the link.')),
    link: v.pipe(v.string(), v.description('The URL that was clicked.')),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the click occurred.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    userAgent: v.pipe(
      v.string(),
      v.description('User agent string of the browser that clicked the link.'),
    ),
  }),
  v.metadata({ ref: 'WebhookEventClick' }),
)

export type WebhookEventClick = v.InferOutput<typeof WebhookEventClickSchema>

export const WebhookEventFailedSchema = v.pipe(
  v.object({
    reason: v.pipe(
      v.string(),
      v.description('Reason for the email failure (e.g., `reached_daily_quota`).'),
    ),
  }),
  v.metadata({ ref: 'WebhookEventFailed' }),
)

export type WebhookEventFailed = v.InferOutput<typeof WebhookEventFailedSchema>

export const WebhookEventSuppressedSchema = v.pipe(
  v.object({
    diagnosticCode: v.pipe(
      v.array(v.string()),
      v.description(
        'Array of SMTP diagnostic responses from the receiving server, one entry per recipient.',
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description('Detailed suppression message describing why the email was suppressed.'),
    ),
    reason: v.pipe(
      v.picklist(['previous_bounce', 'previous_complaint']),
      v.description('Reason the address is suppressed.'),
    ),
    type: v.pipe(
      v.picklist(['Suppressed', 'OnAccountSuppressionList']),
      v.description('Suppression type.'),
    ),
  }),
  v.metadata({ ref: 'WebhookEventSuppressed' }),
)

export type WebhookEventSuppressed = v.InferOutput<typeof WebhookEventSuppressedSchema>

export const WebhookEventAttachmentSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for the attachment.')),
    filename: v.optional(v.pipe(v.string(), v.description('The filename of the attachment.'))),
    content_type: v.optional(v.pipe(v.string(), v.description('The MIME type of the attachment.'))),
    content_disposition: v.optional(
      v.pipe(
        v.string(),
        v.description('The content disposition (e.g., `inline` or `attachment`).'),
      ),
    ),
    content_id: v.optional(
      v.pipe(v.string(), v.description('Content-ID header used for referencing inline images.')),
    ),
  }),
  v.metadata({ ref: 'WebhookEventAttachment' }),
)

export type WebhookEventAttachment = v.InferOutput<typeof WebhookEventAttachmentSchema>

export const WebhookDomainRecordSchema = v.pipe(
  v.object({
    record: v.pipe(
      v.picklist(['SPF', 'DKIM', 'Receiving MX', 'Tracking', 'TrackingCAA']),
      v.description(
        'The purpose of the DNS record (SPF and DKIM for sending; Receiving MX for inbound emails; Tracking and TrackingCAA for click and open tracking).',
      ),
    ),
    name: v.pipe(v.string(), v.description('DNS record name or subdomain.')),
    value: v.pipe(v.string(), v.description('DNS record value to be set.')),
    type: v.pipe(v.picklist(['MX', 'TXT', 'CNAME', 'CAA']), v.description('DNS record type.')),
    ttl: v.pipe(v.string(), v.description('Time to live for the DNS record (e.g., `Auto`, `60`).')),
    status: v.pipe(
      v.picklist(['pending', 'verified', 'failed', 'temporary_failure', 'not_started']),
      v.description('Verification status of this specific record.'),
    ),
    priority: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Priority value (only applicable for MX records).'),
      ),
    ),
  }),
  v.metadata({ ref: 'WebhookDomainRecord' }),
)

export type WebhookDomainRecord = v.InferOutput<typeof WebhookDomainRecordSchema>

export const OutboundEmailEventDataSchema = v.pipe(
  v.object({
    email_id: v.pipe(v.string(), v.description('Unique identifier for the email.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the email was created.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    from: v.pipe(
      v.string(),
      v.description('Sender email address and name in the format `Name <email@domain.com>`.'),
    ),
    to: v.pipe(v.array(v.string()), v.description('Array of impacted recipient email addresses.')),
    subject: v.pipe(v.string(), v.description('Email subject line.')),
    broadcast_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the broadcast campaign, if applicable.'),
      ),
    ),
    template_id: v.optional(
      v.pipe(v.string(), v.description('Unique identifier for the template used, if applicable.')),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Tag key-value pairs associated with the email.'),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.array(v.object({ name: v.string(), value: v.string() })),
        v.description(
          'Custom headers included with the email (omitted when no custom headers are set).',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'OutboundEmailEventData' }),
)

export type OutboundEmailEventData = v.InferOutput<typeof OutboundEmailEventDataSchema>

export const EmailBouncedEventDataSchema = v.pipe(
  v.intersect([OutboundEmailEventDataSchema, v.object({ bounce: WebhookEventBounceSchema })]),
  v.metadata({ ref: 'EmailBouncedEventData' }),
)

export type EmailBouncedEventData = v.InferOutput<typeof EmailBouncedEventDataSchema>

export const EmailClickedEventDataSchema = v.pipe(
  v.intersect([OutboundEmailEventDataSchema, v.object({ click: WebhookEventClickSchema })]),
  v.metadata({ ref: 'EmailClickedEventData' }),
)

export type EmailClickedEventData = v.InferOutput<typeof EmailClickedEventDataSchema>

export const EmailFailedEventDataSchema = v.pipe(
  v.intersect([OutboundEmailEventDataSchema, v.object({ failed: WebhookEventFailedSchema })]),
  v.metadata({ ref: 'EmailFailedEventData' }),
)

export type EmailFailedEventData = v.InferOutput<typeof EmailFailedEventDataSchema>

export const EmailSuppressedEventDataSchema = v.pipe(
  v.intersect([
    OutboundEmailEventDataSchema,
    v.object({ suppressed: WebhookEventSuppressedSchema }),
  ]),
  v.metadata({ ref: 'EmailSuppressedEventData' }),
)

export type EmailSuppressedEventData = v.InferOutput<typeof EmailSuppressedEventDataSchema>

export const EmailReceivedEventDataSchema = v.pipe(
  v.object({
    email_id: v.pipe(v.string(), v.description('Unique identifier for the email.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the email was received.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    from: v.pipe(v.string(), v.description('Sender email address.')),
    to: v.pipe(v.array(v.string()), v.description('Array of recipient email addresses.')),
    subject: v.pipe(v.string(), v.description('Email subject line.')),
    message_id: v.pipe(v.string(), v.description('The unique message ID from the email headers.')),
    bcc: v.pipe(v.array(v.string()), v.description('BCC recipients.')),
    cc: v.pipe(v.array(v.string()), v.description('CC recipients.')),
    received_for: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
        ),
        v.metadata({ examples: [['forwarded@example.com']] }),
      ),
    ),
    attachments: v.pipe(
      v.array(WebhookEventAttachmentSchema),
      v.description('Array of attachment metadata.'),
    ),
  }),
  v.metadata({ ref: 'EmailReceivedEventData' }),
)

export type EmailReceivedEventData = v.InferOutput<typeof EmailReceivedEventDataSchema>

export const ContactEventDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for the contact.')),
    audience_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the audience this contact belongs to.'),
      ),
    ),
    segment_ids: v.optional(
      v.pipe(v.array(v.string()), v.description('Array of segment IDs the contact belongs to.')),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the contact was created.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the contact was last updated.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    email: v.pipe(v.string(), v.description("Contact's email address.")),
    first_name: v.optional(v.pipe(v.nullable(v.string()), v.description("Contact's first name."))),
    last_name: v.optional(v.pipe(v.nullable(v.string()), v.description("Contact's last name."))),
    unsubscribed: v.pipe(
      v.boolean(),
      v.description('Whether the contact has unsubscribed from all emails sent from your team.'),
    ),
  }),
  v.metadata({ ref: 'ContactEventData' }),
)

export type ContactEventData = v.InferOutput<typeof ContactEventDataSchema>

export const ContactTopicsEventDataSchema = v.pipe(
  v.object({
    email: v.pipe(v.string(), v.description("Contact's email address.")),
    topics: v.pipe(
      v.array(
        v.object({
          id: v.pipe(v.string(), v.description('Unique identifier for the topic.')),
          subscription: v.pipe(
            v.picklist(['opt_in', 'opt_out']),
            v.description('The new subscription status for this topic.'),
          ),
        }),
      ),
      v.description('Topics whose subscription changed in this update.'),
    ),
  }),
  v.metadata({ ref: 'ContactTopicsEventData' }),
)

export type ContactTopicsEventData = v.InferOutput<typeof ContactTopicsEventDataSchema>

export const DomainEventDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for the domain.')),
    name: v.pipe(v.string(), v.description('The domain name (e.g., `example.com`).')),
    status: v.pipe(
      v.picklist([
        'verified',
        'partially_verified',
        'partially_failed',
        'failed',
        'pending',
        'not_started',
      ]),
      v.description('Aggregated verification status of the domain.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the domain was created.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    region: v.pipe(
      v.picklist(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1']),
      v.description('AWS region where the domain is configured.'),
    ),
    records: v.pipe(
      v.array(WebhookDomainRecordSchema),
      v.description('DNS records required for domain verification.'),
    ),
  }),
  v.metadata({ ref: 'DomainEventData' }),
)

export type DomainEventData = v.InferOutput<typeof DomainEventDataSchema>

export const SuppressionEventDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for the suppression.')),
    email: v.pipe(v.string(), v.description('Email address that is suppressed.')),
    origin: v.pipe(
      v.picklist(['bounce', 'complaint', 'manual']),
      v.description('Origin of the suppression.'),
    ),
    source_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Identifier of the event that caused the suppression, such as the email that bounced or complained. Null for manually added suppressions.',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the suppression was created.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
  }),
  v.metadata({ ref: 'SuppressionEventData' }),
)

export type SuppressionEventData = v.InferOutput<typeof SuppressionEventDataSchema>

export const TopicEventDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for the topic.')),
    name: v.pipe(v.string(), v.description('The name of the topic.')),
    description: v.pipe(v.nullable(v.string()), v.description('A description of the topic.')),
    default_subscription: v.pipe(
      v.picklist(['opt_in', 'opt_out']),
      v.description('The default subscription status for the topic.'),
    ),
    deleted: v.pipe(v.boolean(), v.description('Whether the topic has been deleted.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the topic was created.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the topic was last updated.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
  }),
  v.metadata({ ref: 'TopicEventData' }),
)

export type TopicEventData = v.InferOutput<typeof TopicEventDataSchema>

export const EmailSentEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('email.sent'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: OutboundEmailEventDataSchema,
  }),
  v.metadata({ ref: 'EmailSentEvent' }),
)

export type EmailSentEvent = v.InferOutput<typeof EmailSentEventSchema>

export const EmailDeliveredEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('email.delivered'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: OutboundEmailEventDataSchema,
  }),
  v.metadata({ ref: 'EmailDeliveredEvent' }),
)

export type EmailDeliveredEvent = v.InferOutput<typeof EmailDeliveredEventSchema>

export const EmailDeliveryDelayedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('email.delivery_delayed'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: OutboundEmailEventDataSchema,
  }),
  v.metadata({ ref: 'EmailDeliveryDelayedEvent' }),
)

export type EmailDeliveryDelayedEvent = v.InferOutput<typeof EmailDeliveryDelayedEventSchema>

export const EmailBouncedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('email.bounced'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: EmailBouncedEventDataSchema,
  }),
  v.metadata({ ref: 'EmailBouncedEvent' }),
)

export type EmailBouncedEvent = v.InferOutput<typeof EmailBouncedEventSchema>

export const EmailComplainedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('email.complained'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: OutboundEmailEventDataSchema,
  }),
  v.metadata({ ref: 'EmailComplainedEvent' }),
)

export type EmailComplainedEvent = v.InferOutput<typeof EmailComplainedEventSchema>

export const EmailOpenedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('email.opened'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: OutboundEmailEventDataSchema,
  }),
  v.metadata({ ref: 'EmailOpenedEvent' }),
)

export type EmailOpenedEvent = v.InferOutput<typeof EmailOpenedEventSchema>

export const EmailClickedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('email.clicked'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: EmailClickedEventDataSchema,
  }),
  v.metadata({ ref: 'EmailClickedEvent' }),
)

export type EmailClickedEvent = v.InferOutput<typeof EmailClickedEventSchema>

export const EmailFailedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('email.failed'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: EmailFailedEventDataSchema,
  }),
  v.metadata({ ref: 'EmailFailedEvent' }),
)

export type EmailFailedEvent = v.InferOutput<typeof EmailFailedEventSchema>

export const EmailScheduledEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('email.scheduled'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: OutboundEmailEventDataSchema,
  }),
  v.metadata({ ref: 'EmailScheduledEvent' }),
)

export type EmailScheduledEvent = v.InferOutput<typeof EmailScheduledEventSchema>

export const EmailSuppressedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('email.suppressed'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: EmailSuppressedEventDataSchema,
  }),
  v.metadata({ ref: 'EmailSuppressedEvent' }),
)

export type EmailSuppressedEvent = v.InferOutput<typeof EmailSuppressedEventSchema>

export const EmailReceivedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('email.received'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: EmailReceivedEventDataSchema,
  }),
  v.metadata({ ref: 'EmailReceivedEvent' }),
)

export type EmailReceivedEvent = v.InferOutput<typeof EmailReceivedEventSchema>

export const ContactCreatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('contact.created'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: ContactEventDataSchema,
  }),
  v.metadata({ ref: 'ContactCreatedEvent' }),
)

export type ContactCreatedEvent = v.InferOutput<typeof ContactCreatedEventSchema>

export const ContactUpdatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('contact.updated'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: ContactEventDataSchema,
  }),
  v.metadata({ ref: 'ContactUpdatedEvent' }),
)

export type ContactUpdatedEvent = v.InferOutput<typeof ContactUpdatedEventSchema>

export const ContactDeletedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('contact.deleted'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: ContactEventDataSchema,
  }),
  v.metadata({ ref: 'ContactDeletedEvent' }),
)

export type ContactDeletedEvent = v.InferOutput<typeof ContactDeletedEventSchema>

export const ContactTopicsUpdatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('contact.topics.updated'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: ContactTopicsEventDataSchema,
  }),
  v.metadata({ ref: 'ContactTopicsUpdatedEvent' }),
)

export type ContactTopicsUpdatedEvent = v.InferOutput<typeof ContactTopicsUpdatedEventSchema>

export const DomainCreatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('domain.created'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: DomainEventDataSchema,
  }),
  v.metadata({ ref: 'DomainCreatedEvent' }),
)

export type DomainCreatedEvent = v.InferOutput<typeof DomainCreatedEventSchema>

export const DomainUpdatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('domain.updated'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: DomainEventDataSchema,
  }),
  v.metadata({ ref: 'DomainUpdatedEvent' }),
)

export type DomainUpdatedEvent = v.InferOutput<typeof DomainUpdatedEventSchema>

export const DomainDeletedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('domain.deleted'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: DomainEventDataSchema,
  }),
  v.metadata({ ref: 'DomainDeletedEvent' }),
)

export type DomainDeletedEvent = v.InferOutput<typeof DomainDeletedEventSchema>

export const SuppressionAddedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('suppression.added'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: SuppressionEventDataSchema,
  }),
  v.metadata({ ref: 'SuppressionAddedEvent' }),
)

export type SuppressionAddedEvent = v.InferOutput<typeof SuppressionAddedEventSchema>

export const SuppressionRemovedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('suppression.removed'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: SuppressionEventDataSchema,
  }),
  v.metadata({ ref: 'SuppressionRemovedEvent' }),
)

export type SuppressionRemovedEvent = v.InferOutput<typeof SuppressionRemovedEventSchema>

export const TopicCreatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('topic.created'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: TopicEventDataSchema,
  }),
  v.metadata({ ref: 'TopicCreatedEvent' }),
)

export type TopicCreatedEvent = v.InferOutput<typeof TopicCreatedEventSchema>

export const TopicUpdatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('topic.updated'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: TopicEventDataSchema,
  }),
  v.metadata({ ref: 'TopicUpdatedEvent' }),
)

export type TopicUpdatedEvent = v.InferOutput<typeof TopicUpdatedEventSchema>

export const TopicDeletedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('topic.deleted'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2023-10-06T23:47:56.678Z'] }),
    ),
    data: TopicEventDataSchema,
  }),
  v.metadata({ ref: 'TopicDeletedEvent' }),
)

export type TopicDeletedEvent = v.InferOutput<typeof TopicDeletedEventSchema>

export const CreateSuppressionOptionsSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('Email address to suppress.'),
      v.metadata({ examples: ['steve.wozniak@gmail.com'] }),
    ),
  }),
  v.metadata({ ref: 'CreateSuppressionOptions' }),
)

export type CreateSuppressionOptions = v.InferOutput<typeof CreateSuppressionOptionsSchema>

export const CreateSuppressionResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['suppression'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the created suppression.'),
        v.metadata({ examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateSuppressionResponseSuccess' }),
)

export type CreateSuppressionResponseSuccess = v.InferOutput<
  typeof CreateSuppressionResponseSuccessSchema
>

export const BatchAddSuppressionsOptionsSchema = v.pipe(
  v.object({
    emails: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
      v.description('Email addresses to suppress.'),
      v.metadata({ examples: [['steve.wozniak@gmail.com']] }),
    ),
  }),
  v.metadata({ ref: 'BatchAddSuppressionsOptions' }),
)

export type BatchAddSuppressionsOptions = v.InferOutput<typeof BatchAddSuppressionsOptionsSchema>

export const BatchAddSuppressionsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              object: v.pipe(
                v.string(),
                v.description('Type of the object.'),
                v.metadata({ examples: ['suppression'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('Unique identifier for the suppression.'),
                v.metadata({ examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'] }),
              ),
            }),
          ),
        ),
        v.description('Array containing the created suppressions.'),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchAddSuppressionsResponseSuccess' }),
)

export type BatchAddSuppressionsResponseSuccess = v.InferOutput<
  typeof BatchAddSuppressionsResponseSuccessSchema
>

export const BatchRemoveSuppressionsOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        emails: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
          v.description('Email addresses to remove from the suppression list.'),
          v.metadata({ examples: [['steve.wozniak@gmail.com']] }),
        ),
        ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
          v.description('Suppression IDs to remove from the suppression list.'),
          v.metadata({ examples: [['e169aa45-1ecf-4183-9955-b1499d5701d3']] }),
        ),
      }),
    ),
    v.description('Provide either `emails` or `ids`, but not both.'),
  ),
  v.metadata({ ref: 'BatchRemoveSuppressionsOptions' }),
)

export type BatchRemoveSuppressionsOptions = v.InferOutput<
  typeof BatchRemoveSuppressionsOptionsSchema
>

export const BatchRemoveSuppressionsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              object: v.pipe(
                v.string(),
                v.description('Type of the object.'),
                v.metadata({ examples: ['suppression'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('Unique identifier for the suppression.'),
                v.metadata({ examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'] }),
              ),
              deleted: v.pipe(
                v.boolean(),
                v.description('Indicates whether the suppression was successfully deleted.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
        ),
        v.description('Array containing the removed suppressions.'),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchRemoveSuppressionsResponseSuccess' }),
)

export type BatchRemoveSuppressionsResponseSuccess = v.InferOutput<
  typeof BatchRemoveSuppressionsResponseSuccessSchema
>

export const RemoveSuppressionResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['suppression'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the removed suppression.'),
        v.metadata({ examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates whether the suppression was successfully deleted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RemoveSuppressionResponseSuccess' }),
)

export type RemoveSuppressionResponseSuccess = v.InferOutput<
  typeof RemoveSuppressionResponseSuccessSchema
>

export const GetSuppressionResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['suppression'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the suppression.'),
        v.metadata({ examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email address that is suppressed.'),
        v.metadata({ examples: ['steve.wozniak@gmail.com'] }),
      ),
      origin: v.pipe(
        v.picklist(['bounce', 'complaint', 'manual']),
        v.description('Origin of the suppression.'),
        v.metadata({ examples: ['manual'] }),
      ),
      source_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
        ),
        v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('Timestamp indicating when the suppression was created.'),
        v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetSuppressionResponseSuccess' }),
)

export type GetSuppressionResponseSuccess = v.InferOutput<
  typeof GetSuppressionResponseSuccessSchema
>

export const ListSuppressionsResponseSuccessSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('Type of the response object.'),
        v.metadata({ examples: ['list'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more results available.'),
      ),
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Unique identifier for the suppression.'),
                v.metadata({ examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'] }),
              ),
              email: v.pipe(
                v.string(),
                v.description('Email address that is suppressed.'),
                v.metadata({ examples: ['steve.wozniak@gmail.com'] }),
              ),
              origin: v.pipe(
                v.picklist(['bounce', 'complaint', 'manual']),
                v.description('Origin of the suppression.'),
                v.metadata({ examples: ['manual'] }),
              ),
              source_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
                ),
                v.metadata({ examples: ['479e3145-dd38-476b-932c-529ceb705947'] }),
              ),
              created_at: v.pipe(
                v.string(),
                v.description('Timestamp indicating when the suppression was created.'),
                v.metadata({ examples: ['2023-10-06 23:47:56.678+00'] }),
              ),
            }),
          ),
        ),
        v.description('Array containing suppression information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListSuppressionsResponseSuccess' }),
)

export type ListSuppressionsResponseSuccess = v.InferOutput<
  typeof ListSuppressionsResponseSuccessSchema
>

export const InboxSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('The object type. Always `inbox`.'),
      v.metadata({ examples: ['inbox'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the inbox.'),
      v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Internal name for the inbox. Recipients do not see it. Falls back to the inbox email address.',
      ),
      v.metadata({ examples: ['Customer Support'] }),
    ),
    email_address: v.pipe(
      v.string(),
      v.description('The address of the inbox.'),
      v.metadata({ examples: ['support@acme.com'] }),
    ),
    domain_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the domain that owns the address.'),
      v.metadata({ examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'] }),
    ),
    receiving_address: v.pipe(
      v.nullable(v.string()),
      v.description('The address to forward mail to when forwarding is enabled. `null` otherwise.'),
      v.metadata({ examples: [null] }),
    ),
    from_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name recipients see when mail is sent from this inbox. `null` when not set.',
      ),
      v.metadata({ examples: ['Ada from Support'] }),
    ),
    unread: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of unread threads in the Inbox folder.'),
      v.metadata({ examples: [3] }),
    ),
    drafts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of unsent drafts.'),
      v.metadata({ examples: [2] }),
    ),
    last_received: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
      ),
      v.metadata({ examples: ['2026-08-05T14:03:11.229Z'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 timestamp when the inbox was created.'),
      v.metadata({ examples: ['2026-08-01T09:12:44.512Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 timestamp when the inbox was last updated.'),
      v.metadata({ examples: ['2026-08-03T10:20:05.118Z'] }),
    ),
  }),
  v.metadata({ ref: 'Inbox' }),
)

export type Inbox = v.InferOutput<typeof InboxSchema>

export const CreateInboxOptionsSchema = v.pipe(
  v.object({
    email_address: v.pipe(
      v.string(),
      v.description(
        'The inbox email address on one of your domains. The API trims and lowercases it. The part before the `@` is at most 64 characters and contains only letters, numbers, and `. _ % -`. A `+` returns a 422. It cannot start or end with a dot or contain two dots in a row.',
      ),
      v.metadata({ examples: ['support@acme.com'] }),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'Internal name for the inbox. Recipients do not see it. Max 64 characters. Defaults to `email_address`.',
        ),
        v.metadata({ examples: ['Customer Support'] }),
      ),
    ),
    from_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(78)),
        v.description(
          'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string leaves it unset.',
        ),
        v.metadata({ examples: ['Ada from Support'] }),
      ),
    ),
    forwarding: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When `true`, Resend provisions a receiving address so you can receive mail without adding an MX record. The address is returned in `receiving_address`.',
      ),
    ),
  }),
  v.metadata({ ref: 'CreateInboxOptions' }),
)

export type CreateInboxOptions = v.InferOutput<typeof CreateInboxOptionsSchema>

export const CreateInboxResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['inbox'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the inbox.'),
      v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
    ),
  }),
  v.metadata({ ref: 'CreateInboxResponseSuccess' }),
)

export type CreateInboxResponseSuccess = v.InferOutput<typeof CreateInboxResponseSuccessSchema>

export const GetInboxResponseSuccessSchema = InboxSchema

export type GetInboxResponseSuccess = v.InferOutput<typeof GetInboxResponseSuccessSchema>

export const ListInboxesResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['list'] }),
    ),
    has_more: v.pipe(
      v.boolean(),
      v.description('Indicates if there are more results available.'),
      v.metadata({ examples: [false] }),
    ),
    data: v.pipe(
      v.array(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The ID of the inbox.'),
            v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description('Internal name for the inbox. Recipients do not see it.'),
            v.metadata({ examples: ['Customer Support'] }),
          ),
          email_address: v.pipe(
            v.string(),
            v.description('The address of the inbox.'),
            v.metadata({ examples: ['support@acme.com'] }),
          ),
          from_name: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The name recipients see when mail is sent from this inbox. `null` when not set.',
            ),
            v.metadata({ examples: ['Ada from Support'] }),
          ),
          unread: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of unread threads in the Inbox folder.'),
            v.metadata({ examples: [3] }),
          ),
          last_received: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
            ),
            v.metadata({ examples: ['2026-08-05T14:03:11.229Z'] }),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 timestamp when the inbox was created.'),
            v.metadata({ examples: ['2026-08-01T09:12:44.512Z'] }),
          ),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 timestamp when the inbox was last updated.'),
            v.metadata({ examples: ['2026-08-03T10:20:05.118Z'] }),
          ),
        }),
      ),
      v.description('Array containing inbox information.'),
    ),
  }),
  v.metadata({ ref: 'ListInboxesResponseSuccess' }),
)

export type ListInboxesResponseSuccess = v.InferOutput<typeof ListInboxesResponseSuccessSchema>

export const UpdateInboxOptionsSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any()]),
    v.description('Provide at least one of `name` or `from_name`.'),
  ),
  v.metadata({ ref: 'UpdateInboxOptions' }),
)

export type UpdateInboxOptions = v.InferOutput<typeof UpdateInboxOptionsSchema>

export const UpdateInboxResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('The object type.'),
      v.metadata({ examples: ['inbox'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the inbox.'),
      v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
    ),
  }),
  v.metadata({ ref: 'UpdateInboxResponseSuccess' }),
)

export type UpdateInboxResponseSuccess = v.InferOutput<typeof UpdateInboxResponseSuccessSchema>

export const RemoveInboxResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('The object type.'),
      v.metadata({ examples: ['inbox'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the inbox.'),
      v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description('Indicates whether the inbox was successfully deleted.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'RemoveInboxResponseSuccess' }),
)

export type RemoveInboxResponseSuccess = v.InferOutput<typeof RemoveInboxResponseSuccessSchema>

export const InboxAgentSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('The object type. Always `inbox_agent`.'),
      v.metadata({ examples: ['inbox_agent'] }),
    ),
    instructions: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Instructions the agent follows when it handles the threads of the inbox. Null when no instructions are set.',
      ),
      v.metadata({ examples: ['Answer refund questions yourself. Escalate legal threats.'] }),
    ),
    tone: v.pipe(
      v.nullable(
        v.picklist([
          'concise_professional',
          'concise_casual',
          'expanded_professional',
          'expanded_casual',
        ]),
      ),
      v.description('The tone the agent writes in. Null when no tone is set.'),
      v.metadata({ examples: ['concise_professional'] }),
    ),
    actions: v.pipe(
      v.array(
        v.picklist([
          'draft_reply',
          'forward_thread',
          'add_labels',
          'assign_thread',
          'mark_as_spam',
          'archive',
          'move_to_trash',
        ]),
      ),
      v.description(
        'The actions the agent can take, in the order of the enum. Empty when no actions are enabled.',
      ),
      v.metadata({ examples: [['draft_reply', 'add_labels']] }),
    ),
  }),
  v.metadata({ ref: 'InboxAgent' }),
)

export type InboxAgent = v.InferOutput<typeof InboxAgentSchema>

export const GetInboxAgentResponseSuccessSchema = InboxAgentSchema

export type GetInboxAgentResponseSuccess = v.InferOutput<typeof GetInboxAgentResponseSuccessSchema>

export const UpdateInboxAgentOptionsSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any(), v.any()]),
    v.description(
      'At least one of `instructions`, `tone`, or `actions` must be provided. Omitted fields keep their current value.',
    ),
  ),
  v.metadata({ ref: 'UpdateInboxAgentOptions' }),
)

export type UpdateInboxAgentOptions = v.InferOutput<typeof UpdateInboxAgentOptionsSchema>

export const UpdateInboxAgentResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('The object type. Always `inbox_agent`.'),
      v.metadata({ examples: ['inbox_agent'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the inbox agent.'),
      v.metadata({ examples: ['a1f84a4e-6f2b-4f0a-9c1d-8a2e5b3c7d90'] }),
    ),
  }),
  v.metadata({ ref: 'UpdateInboxAgentResponseSuccess' }),
)

export type UpdateInboxAgentResponseSuccess = v.InferOutput<
  typeof UpdateInboxAgentResponseSuccessSchema
>

export const InboxLabelSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the label.'),
      v.metadata({ examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the label.'),
      v.metadata({ examples: ['Urgent'] }),
    ),
    color: v.pipe(
      v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
      v.description('The color of the label, as a `#RRGGBB` hex color in uppercase.'),
      v.metadata({ examples: ['#E93D82'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the label was created.'),
      v.metadata({ examples: ['2026-08-05T14:07:42.881Z'] }),
    ),
  }),
  v.metadata({ ref: 'InboxLabel' }),
)

export type InboxLabel = v.InferOutput<typeof InboxLabelSchema>

export const ListInboxLabelsResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['list'] }),
    ),
    data: v.pipe(
      v.array(InboxLabelSchema),
      v.description('The labels on the inbox, oldest first.'),
    ),
  }),
  v.metadata({ ref: 'ListInboxLabelsResponseSuccess' }),
)

export type ListInboxLabelsResponseSuccess = v.InferOutput<
  typeof ListInboxLabelsResponseSuccessSchema
>

export const CreateInboxLabelOptionsSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
      ),
      v.metadata({ examples: ['Urgent'] }),
    ),
    color: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
        v.description(
          'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
        ),
        v.metadata({ examples: ['#E93D82'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateInboxLabelOptions' }),
)

export type CreateInboxLabelOptions = v.InferOutput<typeof CreateInboxLabelOptionsSchema>

export const CreateInboxLabelResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['inbox_label'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the label.'),
      v.metadata({ examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'] }),
    ),
  }),
  v.metadata({ ref: 'CreateInboxLabelResponseSuccess' }),
)

export type CreateInboxLabelResponseSuccess = v.InferOutput<
  typeof CreateInboxLabelResponseSuccessSchema
>

export const UpdateInboxLabelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
        ),
        v.metadata({ examples: ['Billing'] }),
      ),
      color: v.pipe(
        v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
        v.description(
          'A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.',
        ),
        v.metadata({ examples: ['#F76B15'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateInboxLabelOptions' }),
)

export type UpdateInboxLabelOptions = v.InferOutput<typeof UpdateInboxLabelOptionsSchema>

export const UpdateInboxLabelResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['inbox_label'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the updated label.'),
      v.metadata({ examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'] }),
    ),
  }),
  v.metadata({ ref: 'UpdateInboxLabelResponseSuccess' }),
)

export type UpdateInboxLabelResponseSuccess = v.InferOutput<
  typeof UpdateInboxLabelResponseSuccessSchema
>

export const RemoveInboxLabelResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['inbox_label'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the removed label.'),
      v.metadata({ examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'] }),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description('Indicates whether the label was deleted.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'RemoveInboxLabelResponseSuccess' }),
)

export type RemoveInboxLabelResponseSuccess = v.InferOutput<
  typeof RemoveInboxLabelResponseSuccessSchema
>

export const InboxThreadLabelSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the label.'),
      v.metadata({ examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the label.'),
      v.metadata({ examples: ['Urgent'] }),
    ),
    color: v.pipe(
      v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
      v.description('The color of the label, as a `#RRGGBB` hex color in uppercase.'),
      v.metadata({ examples: ['#E93D82'] }),
    ),
  }),
  v.metadata({ ref: 'InboxThreadLabel' }),
)

export type InboxThreadLabel = v.InferOutput<typeof InboxThreadLabelSchema>

export const InboxThreadSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the thread.'),
        v.metadata({ examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'] }),
      ),
      subject: v.pipe(
        v.nullable(v.string()),
        v.description('The subject of the thread.'),
        v.metadata({ examples: ['Refund for order 1041'] }),
      ),
      from: v.pipe(
        v.nullable(v.string()),
        v.description('The sender email address. Can include the display name.'),
        v.metadata({ examples: ['ada@example.org'] }),
      ),
      to: v.pipe(
        v.array(v.string()),
        v.description(
          'The recipients of the most recent email. For a received email, these are the addresses it was delivered to, not the full `To` header.',
        ),
        v.metadata({ examples: [['support@example.com']] }),
      ),
      cc: v.pipe(
        v.array(v.string()),
        v.description('The CC recipients of the most recent email.'),
        v.metadata({ examples: [[]] }),
      ),
      bcc: v.pipe(
        v.array(v.string()),
        v.description(
          'The BCC recipients of the most recent email. Always empty for a received email.',
        ),
        v.metadata({ examples: [[]] }),
      ),
      labels: v.pipe(
        v.array(InboxThreadLabelSchema),
        v.description('The labels attached to the thread.'),
      ),
      email_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of emails in the thread.'),
        v.metadata({ examples: [2] }),
      ),
      has_attachment: v.pipe(
        v.boolean(),
        v.description('Whether the most recent email in the thread has an attachment.'),
        v.metadata({ examples: [true] }),
      ),
      has_draft: v.pipe(
        v.boolean(),
        v.description('Whether the thread has an unsent draft.'),
        v.metadata({ examples: [false] }),
      ),
      read: v.pipe(
        v.boolean(),
        v.description('True only when every email in the thread is read.'),
        v.metadata({ examples: [false] }),
      ),
      received_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the thread was last active.'),
        v.metadata({ examples: ['2026-08-05T14:03:11.229Z'] }),
      ),
      folder: v.pipe(
        v.picklist(['inbox', 'archive', 'spam', 'sent', 'trash']),
        v.description(
          'The folder the thread is in. Every thread is in exactly one folder. `inbox` holds threads with at least one received email. `archive` and `spam` hold threads moved there. `trash` holds threads scheduled for deletion in 30 days. `sent` holds threads whose emails are all outbound, and is assigned automatically.',
        ),
        v.metadata({ examples: ['inbox'] }),
      ),
    }),
    v.description("A thread as it appears in the list of an inbox's threads."),
  ),
  v.metadata({ ref: 'InboxThread' }),
)

export type InboxThread = v.InferOutput<typeof InboxThreadSchema>

export const InboxThreadSearchResultSchema = v.pipe(
  v.intersect([
    InboxThreadSchema,
    v.object({
      matched_email_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The ID of the email in the thread that matched the search. When `query` has words or phrases, it is the most relevant match. Otherwise, it is the newest. It is the same `id` that the list thread emails endpoint returns, so use it as `email_id` with the get, reply and forward endpoints. Null when the search index returns no matched email for the thread.',
        ),
        v.metadata({ examples: ['e8a3f1c6-2b9d-4e5a-a7c4-9d1b6f3e2a80'] }),
      ),
    }),
  ]),
  v.metadata({ ref: 'InboxThreadSearchResult' }),
)

export type InboxThreadSearchResult = v.InferOutput<typeof InboxThreadSearchResultSchema>

export const InboxThreadSummarySchema = v.pipe(
  v.pipe(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The object type.'),
        v.metadata({ examples: ['inbox_thread'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the thread.'),
        v.metadata({ examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'] }),
      ),
      subject: v.pipe(
        v.nullable(v.string()),
        v.description('The subject of the thread.'),
        v.metadata({ examples: ['Refund for order 1041'] }),
      ),
      folder: v.pipe(
        v.picklist(['inbox', 'archive', 'spam', 'sent', 'trash']),
        v.description('The folder the thread is in.'),
        v.metadata({ examples: ['inbox'] }),
      ),
      labels: v.pipe(
        v.array(InboxThreadLabelSchema),
        v.description('The labels attached to the thread.'),
      ),
      read: v.pipe(
        v.boolean(),
        v.description('True only when every email in the thread is read.'),
        v.metadata({ examples: [false] }),
      ),
    }),
    v.description('The summary of a single thread.'),
  ),
  v.metadata({ ref: 'InboxThreadSummary' }),
)

export type InboxThreadSummary = v.InferOutput<typeof InboxThreadSummarySchema>

export const ListInboxThreadsResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['list'] }),
    ),
    has_more: v.pipe(
      v.boolean(),
      v.description('Indicates if there are more results available.'),
      v.metadata({ examples: [true] }),
    ),
    data: v.pipe(
      v.array(InboxThreadSchema),
      v.description('The matching threads, most recently active first.'),
    ),
  }),
  v.metadata({ ref: 'ListInboxThreadsResponseSuccess' }),
)

export type ListInboxThreadsResponseSuccess = v.InferOutput<
  typeof ListInboxThreadsResponseSuccessSchema
>

export const SearchInboxThreadsResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['list'] }),
    ),
    has_more: v.pipe(
      v.boolean(),
      v.description('Indicates if there are more results available.'),
      v.metadata({ examples: [true] }),
    ),
    data: v.pipe(
      v.array(InboxThreadSearchResultSchema),
      v.description('The matching threads, most recently active first.'),
    ),
  }),
  v.metadata({ ref: 'SearchInboxThreadsResponseSuccess' }),
)

export type SearchInboxThreadsResponseSuccess = v.InferOutput<
  typeof SearchInboxThreadsResponseSuccessSchema
>

export const GetInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type GetInboxThreadResponseSuccess = v.InferOutput<
  typeof GetInboxThreadResponseSuccessSchema
>

export const UpdateInboxThreadOptionsSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any()]),
    v.description(
      'At least one of `read` or `folder` is required. Use the thread labels endpoints to change labels.',
    ),
  ),
  v.metadata({ ref: 'UpdateInboxThreadOptions' }),
)

export type UpdateInboxThreadOptions = v.InferOutput<typeof UpdateInboxThreadOptionsSchema>

export const UpdateInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type UpdateInboxThreadResponseSuccess = v.InferOutput<
  typeof UpdateInboxThreadResponseSuccessSchema
>

export const AddInboxThreadLabelsOptionsSchema = v.pipe(
  v.object({
    labels: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.minLength(1),
        v.maxLength(10),
      ),
      v.description(
        'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
      ),
      v.metadata({ examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']] }),
    ),
  }),
  v.metadata({ ref: 'AddInboxThreadLabelsOptions' }),
)

export type AddInboxThreadLabelsOptions = v.InferOutput<typeof AddInboxThreadLabelsOptionsSchema>

export const SetInboxThreadLabelsOptionsSchema = v.pipe(
  v.object({
    labels: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.maxLength(100),
      ),
      v.description(
        'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
      ),
      v.metadata({ examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']] }),
    ),
  }),
  v.metadata({ ref: 'SetInboxThreadLabelsOptions' }),
)

export type SetInboxThreadLabelsOptions = v.InferOutput<typeof SetInboxThreadLabelsOptionsSchema>

export const InboxThreadLabelListSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['list'] }),
    ),
    data: v.pipe(
      v.array(InboxThreadLabelSchema),
      v.description('Every label on the thread after the change.'),
    ),
  }),
  v.metadata({ ref: 'InboxThreadLabelList' }),
)

export type InboxThreadLabelList = v.InferOutput<typeof InboxThreadLabelListSchema>

export const AddInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type AddInboxThreadLabelsResponseSuccess = v.InferOutput<
  typeof AddInboxThreadLabelsResponseSuccessSchema
>

export const SetInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type SetInboxThreadLabelsResponseSuccess = v.InferOutput<
  typeof SetInboxThreadLabelsResponseSuccessSchema
>

export const RemoveInboxThreadLabelResponseSuccessSchema = InboxThreadLabelListSchema

export type RemoveInboxThreadLabelResponseSuccess = v.InferOutput<
  typeof RemoveInboxThreadLabelResponseSuccessSchema
>

export const RemoveInboxThreadResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('The object type.'),
      v.metadata({ examples: ['inbox_thread'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the thread.'),
      v.metadata({ examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'] }),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description(
        'True when this call moved the thread to `trash`. False when the thread was already there.',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'RemoveInboxThreadResponseSuccess' }),
)

export type RemoveInboxThreadResponseSuccess = v.InferOutput<
  typeof RemoveInboxThreadResponseSuccessSchema
>

export const InboxThreadEmailAttachmentSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the attachment.'),
      v.metadata({ examples: ['9d4f2b81-6c3a-4e7d-8b12-0a5c6d7e8f90'] }),
    ),
    filename: v.pipe(
      v.nullable(v.string()),
      v.description('The filename of the attachment.'),
      v.metadata({ examples: ['receipt.pdf'] }),
    ),
    size: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The size of the attachment in bytes.'),
      v.metadata({ examples: [20841] }),
    ),
  }),
  v.metadata({ ref: 'InboxThreadEmailAttachment' }),
)

export type InboxThreadEmailAttachment = v.InferOutput<typeof InboxThreadEmailAttachmentSchema>

export const InboxThreadEmailSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the message.'),
      v.metadata({ examples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'] }),
    ),
    direction: v.pipe(
      v.picklist(['inbound', 'outbound']),
      v.description(
        'Whether the inbox received the message (`inbound`) or sent it (`outbound`). A message the inbox sent to itself is `inbound`, so a reply to it goes to its sender.',
      ),
      v.metadata({ examples: ['inbound'] }),
    ),
    from: v.pipe(
      v.string(),
      v.description(
        'Sender email address. Includes the display name when the sender has one, in the format "Name <sender@domain.com>".',
      ),
      v.metadata({ examples: ['Ada Lovelace <ada@example.org>'] }),
    ),
    to: v.pipe(
      v.array(v.string()),
      v.description(
        'The recipients of the message. For a received message, these are the addresses it was delivered to, not the full `To` header.',
      ),
      v.metadata({ examples: [['support@acme.com']] }),
    ),
    cc: v.pipe(
      v.array(v.string()),
      v.description('The CC recipients of the message.'),
      v.metadata({ examples: [[]] }),
    ),
    bcc: v.pipe(
      v.array(v.string()),
      v.description('The BCC recipients of the message. Always empty for a received message.'),
      v.metadata({ examples: [[]] }),
    ),
    reply_to: v.pipe(
      v.array(v.string()),
      v.description('The Reply-To addresses of the message.'),
      v.metadata({ examples: [['replies@example.org']] }),
    ),
    subject: v.pipe(
      v.nullable(v.string()),
      v.description('The subject of the message.'),
      v.metadata({ examples: ['Refund for order 1041'] }),
    ),
    message_id: v.pipe(
      v.nullable(v.string()),
      v.description('The Message-ID header of the message.'),
      v.metadata({ examples: ['<1041@example.org>'] }),
    ),
    html: v.pipe(
      v.nullable(v.string()),
      v.description('The HTML body.'),
      v.metadata({ examples: ['<p>Could I get a refund for order 1041?</p>'] }),
    ),
    text: v.pipe(
      v.nullable(v.string()),
      v.description('The plain-text body.'),
      v.metadata({ examples: ['Could I get a refund for order 1041?'] }),
    ),
    attachments: v.pipe(
      v.array(InboxThreadEmailAttachmentSchema),
      v.description('The attachments of the message.'),
    ),
    read: v.pipe(
      v.boolean(),
      v.description('Whether the message has been read.'),
      v.metadata({ examples: [false] }),
    ),
    received_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the inbox received the message, or when the inbox sent it.'),
      v.metadata({ examples: ['2026-08-05T14:03:11.229Z'] }),
    ),
  }),
  v.metadata({ ref: 'InboxThreadEmail' }),
)

export type InboxThreadEmail = v.InferOutput<typeof InboxThreadEmailSchema>

export const ListInboxThreadEmailsResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['list'] }),
    ),
    has_more: v.pipe(
      v.boolean(),
      v.description('Indicates if there are more results available.'),
      v.metadata({ examples: [false] }),
    ),
    data: v.pipe(
      v.array(InboxThreadEmailSchema),
      v.description('The messages of the thread on this page, oldest first.'),
    ),
  }),
  v.metadata({ ref: 'ListInboxThreadEmailsResponseSuccess' }),
)

export type ListInboxThreadEmailsResponseSuccess = v.InferOutput<
  typeof ListInboxThreadEmailsResponseSuccessSchema
>

export const GetInboxThreadEmailResponseSuccessSchema = InboxThreadEmailSchema

export type GetInboxThreadEmailResponseSuccess = v.InferOutput<
  typeof GetInboxThreadEmailResponseSuccessSchema
>

export const ReplyInboxThreadEmailOptionsSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any()]),
    v.description('At least one of `html` or `text` must contain more than whitespace.'),
  ),
  v.metadata({ ref: 'ReplyInboxThreadEmailOptions' }),
)

export type ReplyInboxThreadEmailOptions = v.InferOutput<typeof ReplyInboxThreadEmailOptionsSchema>

export const ReplyInboxThreadEmailResponseSuccessSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the sent email. Use it with the emails endpoints.'),
      v.metadata({ examples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'] }),
    ),
  }),
  v.metadata({ ref: 'ReplyInboxThreadEmailResponseSuccess' }),
)

export type ReplyInboxThreadEmailResponseSuccess = v.InferOutput<
  typeof ReplyInboxThreadEmailResponseSuccessSchema
>

export const ForwardInboxThreadEmailOptionsSchema = v.pipe(
  v.object({
    to: v.pipe(
      v.union([v.string(), v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50))]),
      v.description(
        'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      ),
      v.metadata({ examples: [['colleague@example.org']] }),
    ),
    cc: v.optional(
      v.pipe(
        v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
        v.description(
          'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
        ),
        v.metadata({ examples: [['billing@acme.com']] }),
      ),
    ),
    bcc: v.optional(
      v.pipe(
        v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
        v.description(
          'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
        ),
        v.metadata({ examples: [['records@acme.com']] }),
      ),
    ),
    html: v.optional(
      v.pipe(
        v.string(),
        v.description('An HTML note sent above the quoted original.'),
        v.metadata({ examples: ['<p>Flagging this refund request for you.</p>'] }),
      ),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('A plain-text note sent above the quoted original.'),
        v.metadata({ examples: ['Flagging this refund request for you.'] }),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
        ),
        v.metadata({ examples: ['Fwd: Refund for order 1041'] }),
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.nullable(v.array(AttachmentSchema)),
        v.description(
          'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
        ),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description(
          'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
        ),
        v.metadata({ examples: [{ 'X-Ticket-Id': '4821' }] }),
      ),
    ),
  }),
  v.metadata({ ref: 'ForwardInboxThreadEmailOptions' }),
)

export type ForwardInboxThreadEmailOptions = v.InferOutput<
  typeof ForwardInboxThreadEmailOptionsSchema
>

export const ForwardInboxThreadEmailResponseSuccessSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the sent email. Use it with the emails endpoints.'),
      v.metadata({ examples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'] }),
    ),
  }),
  v.metadata({ ref: 'ForwardInboxThreadEmailResponseSuccess' }),
)

export type ForwardInboxThreadEmailResponseSuccess = v.InferOutput<
  typeof ForwardInboxThreadEmailResponseSuccessSchema
>

export const InboxDraftAttachmentInputSchema = v.pipe(
  v.pipe(
    v.object({
      content: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The content of the file, encoded in base64. It cannot be empty. Required without `path`.',
          ),
          v.metadata({ examples: ['aGVsbG8gZTJl'] }),
        ),
      ),
      path: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A URL to download the file from, starting with `http` or `https`. Required without `content`. A file that cannot be downloaded returns a 422, and so does a request whose downloads take more than 20 seconds together.',
          ),
          v.metadata({ examples: ['https://example.com/invoice.pdf'] }),
        ),
      ),
      filename: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The filename of the attachment. A blocked file type returns a 422.'),
        v.metadata({ examples: ['receipt.pdf'] }),
      ),
      content_type: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The MIME type of the attachment. It must be a valid MIME type, such as `application/pdf`, or the request returns a 422. Required with `content`. With `path`, it defaults to the content type of the downloaded file.',
          ),
          v.metadata({ examples: ['application/pdf'] }),
        ),
      ),
    }),
    v.description(
      'A file to store on a draft. Send either `content` or a `path` URL. Unlike `POST /emails` attachments, a `path` file is downloaded when the request is made, not when the draft is sent, and a draft attachment cannot use `content_id`. When both `content` and `path` are sent, `path` is ignored.',
    ),
  ),
  v.metadata({ ref: 'InboxDraftAttachmentInput' }),
)

export type InboxDraftAttachmentInput = v.InferOutput<typeof InboxDraftAttachmentInputSchema>

export const InboxDraftAttachmentSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the attachment.'),
        v.metadata({ examples: ['5c1e9d2a-7b3f-4e8a-9c6d-2f0a1b3c4d5e'] }),
      ),
      filename: v.pipe(
        v.string(),
        v.description('The filename of the attachment.'),
        v.metadata({ examples: ['receipt.pdf'] }),
      ),
      content_type: v.pipe(
        v.string(),
        v.description('The MIME type of the attachment.'),
        v.metadata({ examples: ['application/pdf'] }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The size of the attachment in bytes.'),
        v.metadata({ examples: [20841] }),
      ),
    }),
    v.description('A file stored on a draft.'),
  ),
  v.metadata({ ref: 'InboxDraftAttachment' }),
)

export type InboxDraftAttachment = v.InferOutput<typeof InboxDraftAttachmentSchema>

export const InboxDraftSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('The object type.'),
      v.metadata({ examples: ['inbox_draft'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the draft.'),
      v.metadata({ examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'] }),
    ),
    type: v.pipe(
      v.picklist(['standalone', 'reply']),
      v.description(
        '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
      ),
      v.metadata({ examples: ['standalone'] }),
    ),
    to: v.pipe(
      v.nullable(v.array(v.string())),
      v.description('The recipients. `null` or empty when no recipients are set.'),
      v.metadata({ examples: [['ada@example.org']] }),
    ),
    cc: v.pipe(
      v.array(v.string()),
      v.description('The CC recipients.'),
      v.metadata({ examples: [[]] }),
    ),
    bcc: v.pipe(
      v.array(v.string()),
      v.description('The BCC recipients.'),
      v.metadata({ examples: [[]] }),
    ),
    subject: v.pipe(
      v.nullable(v.string()),
      v.description('The subject.'),
      v.metadata({ examples: ['Refund for order 1041'] }),
    ),
    html: v.pipe(
      v.nullable(v.string()),
      v.description('The HTML body.'),
      v.metadata({ examples: ['<p>Refund issued for order 1041.</p>'] }),
    ),
    text: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The plain text body. A reply draft created without a body has an empty string.',
      ),
      v.metadata({ examples: ['Refund issued for order 1041.'] }),
    ),
    thread_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The Thread ID when the draft is a reply. `null` otherwise.'),
      v.metadata({ examples: [null] }),
    ),
    reply_to_email_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The Email ID the draft replies to. `null` otherwise.'),
      v.metadata({ examples: [null] }),
    ),
    email_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of the outbound email queued when the draft was sent. `null` until the draft is sent.',
      ),
      v.metadata({ examples: [null] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the draft was created.'),
      v.metadata({ examples: ['2026-08-05T14:12:04.110Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the draft was last saved.'),
      v.metadata({ examples: ['2026-08-05T14:12:04.110Z'] }),
    ),
    attachments: v.pipe(
      v.array(InboxDraftAttachmentSchema),
      v.description('The files stored on the draft.'),
    ),
  }),
  v.metadata({ ref: 'InboxDraft' }),
)

export type InboxDraft = v.InferOutput<typeof InboxDraftSchema>

export const InboxDraftListItemSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the draft.'),
      v.metadata({ examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'] }),
    ),
    type: v.pipe(
      v.picklist(['standalone', 'reply']),
      v.description(
        '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
      ),
      v.metadata({ examples: ['standalone'] }),
    ),
    to: v.pipe(
      v.nullable(v.array(v.string())),
      v.description('The recipients. `null` or empty when no recipients are set.'),
      v.metadata({ examples: [['ada@example.org']] }),
    ),
    cc: v.pipe(
      v.array(v.string()),
      v.description('The CC recipients.'),
      v.metadata({ examples: [[]] }),
    ),
    bcc: v.pipe(
      v.array(v.string()),
      v.description('The BCC recipients.'),
      v.metadata({ examples: [[]] }),
    ),
    subject: v.pipe(
      v.nullable(v.string()),
      v.description('The subject.'),
      v.metadata({ examples: ['Refund for order 1041'] }),
    ),
    snippet: v.pipe(
      v.nullable(v.string()),
      v.description('A short preview of the body.'),
      v.metadata({ examples: ['Refund issued for order 1041.'] }),
    ),
    thread_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The Thread ID when the draft is a reply. `null` otherwise.'),
      v.metadata({ examples: [null] }),
    ),
    reply_to_email_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The Email ID the draft replies to. `null` otherwise.'),
      v.metadata({ examples: [null] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the draft was last saved.'),
      v.metadata({ examples: ['2026-08-05T14:12:04.110Z'] }),
    ),
    attachments: v.pipe(
      v.array(InboxDraftAttachmentSchema),
      v.description('The files stored on the draft.'),
    ),
  }),
  v.metadata({ ref: 'InboxDraftListItem' }),
)

export type InboxDraftListItem = v.InferOutput<typeof InboxDraftListItemSchema>

export const ListInboxDraftsResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['list'] }),
    ),
    has_more: v.pipe(
      v.boolean(),
      v.description('Indicates if there are more results available.'),
      v.metadata({ examples: [false] }),
    ),
    data: v.pipe(
      v.array(InboxDraftListItemSchema),
      v.description('The unsent drafts on this page, most recently updated first.'),
    ),
  }),
  v.metadata({ ref: 'ListInboxDraftsResponseSuccess' }),
)

export type ListInboxDraftsResponseSuccess = v.InferOutput<
  typeof ListInboxDraftsResponseSuccessSchema
>

export const CreateInboxDraftOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        to: v.pipe(
          v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
          v.description(
            'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
          v.metadata({ examples: [['ada@example.org']] }),
        ),
        cc: v.pipe(
          v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
          v.description(
            'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        ),
        bcc: v.pipe(
          v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
          v.description(
            'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        ),
        subject: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
          v.description(
            'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
          ),
          v.metadata({ examples: ['Refund for order 1041'] }),
        ),
        html: v.pipe(
          v.nullable(v.string()),
          v.description('The HTML body.'),
          v.metadata({ examples: ['<p>Refund issued for order 1041.</p>'] }),
        ),
        text: v.pipe(
          v.nullable(v.string()),
          v.description('The plain text body.'),
          v.metadata({ examples: ['Refund issued for order 1041.'] }),
        ),
        attachments: v.pipe(
          v.nullable(v.array(InboxDraftAttachmentInputSchema)),
          v.description(
            'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422.',
          ),
        ),
        thread_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Thread ID to reply in. Must be sent with `reply_to_email_id`.'),
          v.metadata({ examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'] }),
        ),
        reply_to_email_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
          ),
          v.metadata({ examples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'] }),
        ),
      }),
    ),
    v.description(
      'At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. `thread_id` and `reply_to_email_id` must be sent together or not at all.',
    ),
  ),
  v.metadata({ ref: 'CreateInboxDraftOptions' }),
)

export type CreateInboxDraftOptions = v.InferOutput<typeof CreateInboxDraftOptionsSchema>

export const CreateInboxDraftResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('Type of the response object.'),
      v.metadata({ examples: ['inbox_draft'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the draft.'),
      v.metadata({ examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'] }),
    ),
  }),
  v.metadata({ ref: 'CreateInboxDraftResponseSuccess' }),
)

export type CreateInboxDraftResponseSuccess = v.InferOutput<
  typeof CreateInboxDraftResponseSuccessSchema
>

export const GetInboxDraftResponseSuccessSchema = InboxDraftSchema

export type GetInboxDraftResponseSuccess = v.InferOutput<typeof GetInboxDraftResponseSuccessSchema>

export const UpdateInboxDraftOptionsSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any(), v.any(), v.any(), v.any(), v.any(), v.any()]),
    v.description(
      'Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Omitted fields are left unchanged. Setting `text` or `html` replaces the whole body, so the body part you omit becomes `null`. The merged draft must contain at least one non-empty field, and its combined recipients cannot exceed 50.',
    ),
  ),
  v.metadata({ ref: 'UpdateInboxDraftOptions' }),
)

export type UpdateInboxDraftOptions = v.InferOutput<typeof UpdateInboxDraftOptionsSchema>

export const UpdateInboxDraftResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('The object type. Always `inbox_draft`.'),
      v.metadata({ examples: ['inbox_draft'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the draft.'),
      v.metadata({ examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'] }),
    ),
  }),
  v.metadata({ ref: 'UpdateInboxDraftResponseSuccess' }),
)

export type UpdateInboxDraftResponseSuccess = v.InferOutput<
  typeof UpdateInboxDraftResponseSuccessSchema
>

export const RemoveInboxDraftResponseSuccessSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.string(),
      v.description('The object type.'),
      v.metadata({ examples: ['inbox_draft'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the draft.'),
      v.metadata({ examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'] }),
    ),
    deleted: v.pipe(
      v.literal(true),
      v.description('Indicates whether the draft was successfully deleted.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'RemoveInboxDraftResponseSuccess' }),
)

export type RemoveInboxDraftResponseSuccess = v.InferOutput<
  typeof RemoveInboxDraftResponseSuccessSchema
>

export const SendInboxDraftOptionsSchema = v.pipe(
  v.partial(
    v.object({
      headers: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description(
          'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
        ),
        v.metadata({ examples: [{ 'X-Ticket-Id': '4821' }] }),
      ),
    }),
  ),
  v.metadata({ ref: 'SendInboxDraftOptions' }),
)

export type SendInboxDraftOptions = v.InferOutput<typeof SendInboxDraftOptionsSchema>

export const SendInboxDraftResponseSuccessSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the sent email. Use it with the emails endpoints.'),
      v.metadata({ examples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'] }),
    ),
  }),
  v.metadata({ ref: 'SendInboxDraftResponseSuccess' }),
)

export type SendInboxDraftResponseSuccess = v.InferOutput<
  typeof SendInboxDraftResponseSuccessSchema
>

export const InboxEventSourceSchema = v.pipe(
  v.pipe(
    v.picklist(['api', 'dashboard', 'agent', 'system']),
    v.description('What made the change.'),
    v.metadata({ examples: ['dashboard'] }),
  ),
  v.metadata({ ref: 'InboxEventSource' }),
)

export type InboxEventSource = v.InferOutput<typeof InboxEventSourceSchema>

export const InboxEventEmailAttachmentSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the attachment.'),
        v.metadata({ examples: ['2a0c9ce0-3112-4728-976e-47ddcd16a318'] }),
      ),
      filename: v.pipe(
        v.nullable(v.string()),
        v.description('The filename of the attachment.'),
        v.metadata({ examples: ['invoice.pdf'] }),
      ),
      size: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The size of the attachment in bytes.'),
        v.metadata({ examples: [48213] }),
      ),
    }),
    v.description('An attachment on an email in an inbox webhook event.'),
  ),
  v.metadata({ ref: 'InboxEventEmailAttachment' }),
)

export type InboxEventEmailAttachment = v.InferOutput<typeof InboxEventEmailAttachmentSchema>

export const InboxEventEmailSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the email.'),
        v.metadata({ examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'] }),
      ),
      direction: v.pipe(
        v.picklist(['inbound', 'outbound']),
        v.description('Whether the email was received by the inbox or sent from it.'),
        v.metadata({ examples: ['inbound'] }),
      ),
      from: v.pipe(
        v.string(),
        v.description('The sender, as an address or as `Name <address>`.'),
        v.metadata({ examples: ['Steve Wozniak <steve@acme.com>'] }),
      ),
      to: v.pipe(
        v.array(v.string()),
        v.description('The recipients of the email.'),
        v.metadata({ examples: [['support@acme.com']] }),
      ),
      cc: v.pipe(v.array(v.string()), v.description('The CC recipients of the email.')),
      bcc: v.pipe(v.array(v.string()), v.description('The BCC recipients of the email.')),
      reply_to: v.pipe(v.array(v.string()), v.description('The Reply-To addresses.')),
      subject: v.pipe(
        v.nullable(v.string()),
        v.description('The subject of the email.'),
        v.metadata({ examples: ['Question about my invoice'] }),
      ),
      message_id: v.pipe(
        v.nullable(v.string()),
        v.description('The Message-ID header of the email.'),
        v.metadata({ examples: ['<CAF7c1f0a2e5d3b@mail.acme.com>'] }),
      ),
      attachments: v.pipe(
        v.array(InboxEventEmailAttachmentSchema),
        v.description('The attachments on the email.'),
      ),
      read: v.pipe(
        v.boolean(),
        v.description('Whether the email has been read.'),
        v.metadata({ examples: [false] }),
      ),
      received_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the email arrived or was sent.'),
        v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
      ),
    }),
    v.description('The email carried by an inbox webhook event. It has no `html` or `text`.'),
  ),
  v.metadata({ ref: 'InboxEventEmail' }),
)

export type InboxEventEmail = v.InferOutput<typeof InboxEventEmailSchema>

export const InboxEventDraftSchema = v.pipe(
  v.pipe(
    v.object({
      object: v.pipe(
        v.string(),
        v.description('The object type. Always `inbox_draft`.'),
        v.metadata({ examples: ['inbox_draft'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the draft.'),
        v.metadata({ examples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'] }),
      ),
      type: v.pipe(
        v.picklist(['standalone', 'reply']),
        v.description('`standalone` for a new conversation, or `reply`.'),
        v.metadata({ examples: ['reply'] }),
      ),
      to: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('The recipients.'),
        v.metadata({ examples: [['steve@acme.com']] }),
      ),
      cc: v.pipe(v.array(v.string()), v.description('The CC recipients.')),
      bcc: v.pipe(v.array(v.string()), v.description('The BCC recipients.')),
      subject: v.pipe(
        v.nullable(v.string()),
        v.description('The subject.'),
        v.metadata({ examples: ['Re: Question about my invoice'] }),
      ),
      thread_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The ID of the thread when this draft is a reply. Null otherwise.'),
        v.metadata({ examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'] }),
      ),
      reply_to_email_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The ID of the email this draft replies to. Null otherwise.'),
        v.metadata({ examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'] }),
      ),
      email_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The ID of the queued outbound email after send. Null until then.'),
        v.metadata({ examples: [null] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the draft was created.'),
        v.metadata({ examples: ['2026-09-29T11:58:00.000Z'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the draft was last saved.'),
        v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
      ),
      attachments: v.pipe(
        v.array(InboxDraftAttachmentSchema),
        v.description('The files stored on the draft.'),
      ),
    }),
    v.description('The draft carried by an inbox webhook event. It has no `html` or `text`.'),
  ),
  v.metadata({ ref: 'InboxEventDraft' }),
)

export type InboxEventDraft = v.InferOutput<typeof InboxEventDraftSchema>

export const InboxEventDataSchema = v.pipe(
  v.pipe(
    v.object({
      source: InboxEventSourceSchema,
      inbox_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the inbox.'),
        v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
      ),
      inbox: v.optional(
        v.pipe(
          InboxSchema,
          v.description(
            'The inbox as it is when the webhook is sent. Absent when the inbox no longer exists.',
          ),
        ),
      ),
    }),
    v.description('The data of an `inbox.created` or `inbox.updated` event.'),
  ),
  v.metadata({ ref: 'InboxEventData' }),
)

export type InboxEventData = v.InferOutput<typeof InboxEventDataSchema>

export const InboxDeletedEventDataSchema = v.pipe(
  v.pipe(
    v.object({
      source: InboxEventSourceSchema,
      inbox_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the inbox.'),
        v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
      ),
    }),
    v.description('The data of an `inbox.deleted` event.'),
  ),
  v.metadata({ ref: 'InboxDeletedEventData' }),
)

export type InboxDeletedEventData = v.InferOutput<typeof InboxDeletedEventDataSchema>

export const InboxThreadEmailEventDataSchema = v.pipe(
  v.pipe(
    v.object({
      source: InboxEventSourceSchema,
      inbox_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the inbox.'),
        v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
      ),
      thread_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the thread.'),
        v.metadata({ examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'] }),
      ),
      email_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the email.'),
        v.metadata({ examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'] }),
      ),
      thread: v.optional(
        v.pipe(
          InboxThreadSummarySchema,
          v.description(
            'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
          ),
        ),
      ),
      email: v.optional(
        v.pipe(
          InboxEventEmailSchema,
          v.description(
            'The email as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Thread Email. Absent when the email no longer exists.',
          ),
        ),
      ),
    }),
    v.description(
      'The data of an `inbox.thread.created`, `inbox.email.received` or `inbox.email.sent` event.',
    ),
  ),
  v.metadata({ ref: 'InboxThreadEmailEventData' }),
)

export type InboxThreadEmailEventData = v.InferOutput<typeof InboxThreadEmailEventDataSchema>

export const InboxThreadFolderUpdatedEventDataSchema = v.pipe(
  v.pipe(
    v.object({
      from: v.pipe(
        v.picklist(['inbox', 'archive', 'spam', 'trash']),
        v.description('The folder the thread was in.'),
        v.metadata({ examples: ['inbox'] }),
      ),
      to: v.pipe(
        v.picklist(['inbox', 'archive', 'spam', 'trash']),
        v.description('The folder the thread moved to.'),
        v.metadata({ examples: ['archive'] }),
      ),
      source: InboxEventSourceSchema,
      inbox_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the inbox.'),
        v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
      ),
      thread_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the thread.'),
        v.metadata({ examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'] }),
      ),
      thread: v.optional(
        v.pipe(
          InboxThreadSummarySchema,
          v.description(
            'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
          ),
        ),
      ),
    }),
    v.description('The data of an `inbox.thread.folder.updated` event.'),
  ),
  v.metadata({ ref: 'InboxThreadFolderUpdatedEventData' }),
)

export type InboxThreadFolderUpdatedEventData = v.InferOutput<
  typeof InboxThreadFolderUpdatedEventDataSchema
>

export const InboxThreadAssignedEventDataSchema = v.pipe(
  v.pipe(
    v.object({
      assignee_email: v.pipe(
        v.nullable(v.string()),
        v.description('The email of the member the thread is now assigned to.'),
        v.metadata({ examples: ['ada@acme.com'] }),
      ),
      assigned_by_email: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The email of the member who made the assignment. Null when no member made it.',
        ),
        v.metadata({ examples: ['grace@acme.com'] }),
      ),
      previous_assignee_email: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The email of the member the thread was assigned to before. Null when it was unassigned.',
        ),
        v.metadata({ examples: [null] }),
      ),
      source: InboxEventSourceSchema,
      inbox_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the inbox.'),
        v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
      ),
      thread_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the thread.'),
        v.metadata({ examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'] }),
      ),
      thread: v.optional(
        v.pipe(
          InboxThreadSummarySchema,
          v.description(
            'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
          ),
        ),
      ),
    }),
    v.description('The data of an `inbox.thread.assigned` event.'),
  ),
  v.metadata({ ref: 'InboxThreadAssignedEventData' }),
)

export type InboxThreadAssignedEventData = v.InferOutput<typeof InboxThreadAssignedEventDataSchema>

export const InboxThreadUnassignedEventDataSchema = v.pipe(
  v.pipe(
    v.object({
      previous_assignee_email: v.pipe(
        v.nullable(v.string()),
        v.description('The email of the member the thread was assigned to.'),
        v.metadata({ examples: ['ada@acme.com'] }),
      ),
      source: InboxEventSourceSchema,
      inbox_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the inbox.'),
        v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
      ),
      thread_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the thread.'),
        v.metadata({ examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'] }),
      ),
      thread: v.optional(
        v.pipe(
          InboxThreadSummarySchema,
          v.description(
            'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
          ),
        ),
      ),
    }),
    v.description('The data of an `inbox.thread.unassigned` event.'),
  ),
  v.metadata({ ref: 'InboxThreadUnassignedEventData' }),
)

export type InboxThreadUnassignedEventData = v.InferOutput<
  typeof InboxThreadUnassignedEventDataSchema
>

export const InboxThreadLabelsUpdatedEventDataSchema = v.pipe(
  v.pipe(
    v.object({
      added: v.pipe(
        v.array(InboxThreadLabelSchema),
        v.description('The labels applied to the thread.'),
      ),
      removed: v.pipe(
        v.array(InboxThreadLabelSchema),
        v.description('The labels removed from the thread.'),
      ),
      source: InboxEventSourceSchema,
      inbox_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the inbox.'),
        v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
      ),
      thread_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the thread.'),
        v.metadata({ examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'] }),
      ),
      thread: v.optional(
        v.pipe(
          InboxThreadSummarySchema,
          v.description(
            'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
          ),
        ),
      ),
    }),
    v.description(
      'The data of an `inbox.thread.labels.updated` event. Adding labels fills only `added`. Removing one label fills only `removed`. Setting the labels of a thread can fill both.',
    ),
  ),
  v.metadata({ ref: 'InboxThreadLabelsUpdatedEventData' }),
)

export type InboxThreadLabelsUpdatedEventData = v.InferOutput<
  typeof InboxThreadLabelsUpdatedEventDataSchema
>

export const InboxDraftEventDataSchema = v.pipe(
  v.pipe(
    v.object({
      source: InboxEventSourceSchema,
      inbox_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the inbox.'),
        v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
      ),
      thread_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the thread. Only on reply drafts.'),
          v.metadata({ examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'] }),
        ),
      ),
      draft_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the draft.'),
        v.metadata({ examples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'] }),
      ),
      thread: v.optional(
        v.pipe(
          InboxThreadSummarySchema,
          v.description(
            'The thread as it is when the webhook is sent. Absent when the thread no longer exists. Only on reply drafts.',
          ),
        ),
      ),
      draft: v.optional(
        v.pipe(
          InboxEventDraftSchema,
          v.description(
            'The draft as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Draft. Absent when the draft no longer exists.',
          ),
        ),
      ),
    }),
    v.description(
      'The data of an `inbox.draft.created`, `inbox.draft.updated` or `inbox.draft.deleted` event.',
    ),
  ),
  v.metadata({ ref: 'InboxDraftEventData' }),
)

export type InboxDraftEventData = v.InferOutput<typeof InboxDraftEventDataSchema>

export const InboxDraftSentEventDataSchema = v.pipe(
  v.pipe(
    v.object({
      source: InboxEventSourceSchema,
      inbox_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the inbox.'),
        v.metadata({ examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'] }),
      ),
      thread_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the thread.'),
        v.metadata({ examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'] }),
      ),
      email_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the email.'),
        v.metadata({ examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'] }),
      ),
      draft_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the draft.'),
        v.metadata({ examples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'] }),
      ),
      thread: v.optional(
        v.pipe(
          InboxThreadSummarySchema,
          v.description(
            'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
          ),
        ),
      ),
      email: v.optional(
        v.pipe(
          InboxEventEmailSchema,
          v.description(
            'The email as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Thread Email. Only when the email is already on the thread when the webhook is sent.',
          ),
        ),
      ),
      draft: v.optional(
        v.pipe(
          InboxEventDraftSchema,
          v.description(
            'The draft as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Draft. Absent when the draft no longer exists.',
          ),
        ),
      ),
    }),
    v.description('The data of an `inbox.draft.sent` event.'),
  ),
  v.metadata({ ref: 'InboxDraftSentEventData' }),
)

export type InboxDraftSentEventData = v.InferOutput<typeof InboxDraftSentEventDataSchema>

export const InboxCreatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.created'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxEventDataSchema,
  }),
  v.metadata({ ref: 'InboxCreatedEvent' }),
)

export type InboxCreatedEvent = v.InferOutput<typeof InboxCreatedEventSchema>

export const InboxUpdatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.updated'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxEventDataSchema,
  }),
  v.metadata({ ref: 'InboxUpdatedEvent' }),
)

export type InboxUpdatedEvent = v.InferOutput<typeof InboxUpdatedEventSchema>

export const InboxDeletedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.deleted'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxDeletedEventDataSchema,
  }),
  v.metadata({ ref: 'InboxDeletedEvent' }),
)

export type InboxDeletedEvent = v.InferOutput<typeof InboxDeletedEventSchema>

export const InboxThreadCreatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.thread.created'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxThreadEmailEventDataSchema,
  }),
  v.metadata({ ref: 'InboxThreadCreatedEvent' }),
)

export type InboxThreadCreatedEvent = v.InferOutput<typeof InboxThreadCreatedEventSchema>

export const InboxEmailReceivedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.email.received'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxThreadEmailEventDataSchema,
  }),
  v.metadata({ ref: 'InboxEmailReceivedEvent' }),
)

export type InboxEmailReceivedEvent = v.InferOutput<typeof InboxEmailReceivedEventSchema>

export const InboxEmailSentEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.email.sent'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxThreadEmailEventDataSchema,
  }),
  v.metadata({ ref: 'InboxEmailSentEvent' }),
)

export type InboxEmailSentEvent = v.InferOutput<typeof InboxEmailSentEventSchema>

export const InboxThreadFolderUpdatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.thread.folder.updated'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxThreadFolderUpdatedEventDataSchema,
  }),
  v.metadata({ ref: 'InboxThreadFolderUpdatedEvent' }),
)

export type InboxThreadFolderUpdatedEvent = v.InferOutput<
  typeof InboxThreadFolderUpdatedEventSchema
>

export const InboxThreadAssignedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.thread.assigned'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxThreadAssignedEventDataSchema,
  }),
  v.metadata({ ref: 'InboxThreadAssignedEvent' }),
)

export type InboxThreadAssignedEvent = v.InferOutput<typeof InboxThreadAssignedEventSchema>

export const InboxThreadUnassignedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.thread.unassigned'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxThreadUnassignedEventDataSchema,
  }),
  v.metadata({ ref: 'InboxThreadUnassignedEvent' }),
)

export type InboxThreadUnassignedEvent = v.InferOutput<typeof InboxThreadUnassignedEventSchema>

export const InboxThreadLabelsUpdatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.thread.labels.updated'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxThreadLabelsUpdatedEventDataSchema,
  }),
  v.metadata({ ref: 'InboxThreadLabelsUpdatedEvent' }),
)

export type InboxThreadLabelsUpdatedEvent = v.InferOutput<
  typeof InboxThreadLabelsUpdatedEventSchema
>

export const InboxDraftCreatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.draft.created'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxDraftEventDataSchema,
  }),
  v.metadata({ ref: 'InboxDraftCreatedEvent' }),
)

export type InboxDraftCreatedEvent = v.InferOutput<typeof InboxDraftCreatedEventSchema>

export const InboxDraftUpdatedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.draft.updated'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxDraftEventDataSchema,
  }),
  v.metadata({ ref: 'InboxDraftUpdatedEvent' }),
)

export type InboxDraftUpdatedEvent = v.InferOutput<typeof InboxDraftUpdatedEventSchema>

export const InboxDraftSentEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.draft.sent'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxDraftSentEventDataSchema,
  }),
  v.metadata({ ref: 'InboxDraftSentEvent' }),
)

export type InboxDraftSentEvent = v.InferOutput<typeof InboxDraftSentEventSchema>

export const InboxDraftDeletedEventSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('inbox.draft.deleted'), v.description('The event type.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was emitted.'),
      v.metadata({ examples: ['2026-09-29T12:00:00.000Z'] }),
    ),
    data: InboxDraftEventDataSchema,
  }),
  v.metadata({ ref: 'InboxDraftDeletedEvent' }),
)

export type InboxDraftDeletedEvent = v.InferOutput<typeof InboxDraftDeletedEventSchema>

export const PaginationLimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(1),
    v.maxValue(100),
  ),
)
export const PaginationAfterParamsSchema = resolver(v.string())
export const PaginationBeforeParamsSchema = resolver(v.string())
export const InboxIdOrEmailAddressParamsSchema = resolver(v.string())

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
