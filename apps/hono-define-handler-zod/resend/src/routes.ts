import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmailTemplateInputSchema = z.object({
  id: z.string().meta({ description: 'The id of the published email template.' }),
  variables: z
    .record(z.string(), z.xor([z.string(), z.number()]))
    .meta({
      description: 'Template variables object with key/value pairs.',
      examples: [{ variableName: 'Sign up now', variableName2: 123 }],
    })
    .exactOptional(),
})

export type EmailTemplateInput = z.infer<typeof EmailTemplateInputSchema>

export const AttachmentSchema = z.object({
  content: z.file().meta({ description: 'Content of an attached file.' }).exactOptional(),
  filename: z.string().meta({ description: 'Name of attached file.' }).exactOptional(),
  path: z
    .string()
    .meta({ description: 'Path where the attachment file is hosted' })
    .exactOptional(),
  content_type: z
    .string()
    .meta({
      description:
        'Optional content type for the attachment, if not set it will be derived from the filename property',
    })
    .exactOptional(),
  content_id: z
    .string()
    .meta({
      description:
        'Content ID for embedding inline images using cid references (e.g., cid:image001).',
    })
    .exactOptional(),
})

export type Attachment = z.infer<typeof AttachmentSchema>

export const TagSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'The name of the email tag. It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
    })
    .exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'The value of the email tag.It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
    })
    .exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const SendEmailRequestSchema = z.object({
  from: z
    .string()
    .meta({
      description:
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
    }),
  to: z
    .xor([z.string(), z.array(z.string()).min(1).max(50)])
    .meta({
      description:
        'Recipient email address. For multiple addresses, send as an array of strings. Max 50.',
    }),
  subject: z.string().meta({ description: 'Email subject.' }),
  bcc: z
    .xor([z.string(), z.array(z.string())])
    .meta({
      description:
        'Bcc recipient email address. For multiple addresses, send as an array of strings.',
    })
    .exactOptional(),
  cc: z
    .xor([z.string(), z.array(z.string())])
    .meta({
      description:
        'Cc recipient email address. For multiple addresses, send as an array of strings.',
    })
    .exactOptional(),
  reply_to: z
    .xor([z.string(), z.array(z.string())])
    .meta({
      description: 'Reply-to email address. For multiple addresses, send as an array of strings.',
    })
    .exactOptional(),
  html: z.string().meta({ description: 'The HTML version of the message.' }).exactOptional(),
  text: z.string().meta({ description: 'The plain text version of the message.' }).exactOptional(),
  template: z
    .intersection(
      EmailTemplateInputSchema,
      z
        .any()
        .meta({
          description:
            'Use a published template to send the email. If provided, do not include html or text.',
        }),
    )
    .exactOptional(),
  headers: z
    .object({})
    .meta({ description: 'Custom headers to add to the email.' })
    .exactOptional(),
  scheduled_at: z
    .string()
    .meta({
      description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
    })
    .exactOptional(),
  attachments: z.array(AttachmentSchema).exactOptional(),
  tags: z.array(TagSchema).exactOptional(),
  topic_id: z
    .string()
    .meta({
      description:
        "The topic ID to scope the email to. If the recipient is a contact and opted-in to the topic, the email is sent. If opted-out, the email is not sent. If the recipient is not a contact, the email is sent if the topic's default subscription is opt_in.",
    })
    .exactOptional(),
})

export type SendEmailRequest = z.infer<typeof SendEmailRequestSchema>

export const SendEmailResponseSchema = z.object({
  id: z.string().meta({ description: 'The ID of the sent email.' }).exactOptional(),
})

export type SendEmailResponse = z.infer<typeof SendEmailResponseSchema>

export const UpdateEmailOptionsSchema = z.object({
  scheduled_at: z
    .string()
    .meta({
      description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
    })
    .exactOptional(),
})

export type UpdateEmailOptions = z.infer<typeof UpdateEmailOptionsSchema>

export const ShareEmailOptionsSchema = z.object({
  expires_in: z
    .string()
    .meta({
      description:
        'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
    })
    .exactOptional(),
})

export type ShareEmailOptions = z.infer<typeof ShareEmailOptionsSchema>

export const ShareEmailResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['email'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The ID of the email.',
      examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'The shareable link, valid until it expires.',
      examples: ['https://resend.com/shared?token=eyJhbGciOiJIUzI1NiJ9...'],
    })
    .exactOptional(),
})

export type ShareEmailResponse = z.infer<typeof ShareEmailResponseSchema>

export const EmailSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['email'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The ID of the email.',
      examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
    })
    .exactOptional(),
  message_id: z
    .string()
    .meta({
      description: 'The Message-ID header value of the email.',
      examples: ['<202301010000.4ef9a417@email.example.com>'],
    })
    .exactOptional(),
  to: z
    .array(z.string().meta({ description: 'The email addresses of the recipients.' }))
    .meta({ examples: [['delivered@resend.dev']] })
    .exactOptional(),
  from: z
    .string()
    .meta({
      description: 'The email address of the sender.',
      examples: ['Acme <onboarding@resend.dev>'],
    })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the email was created.',
      examples: ['2023-04-03 22:13:42.674981+00'],
    })
    .exactOptional(),
  subject: z
    .string()
    .meta({ description: 'The subject line of the email.', examples: ['Hello World'] })
    .exactOptional(),
  html: z
    .string()
    .meta({
      description: 'The HTML body of the email.',
      examples: ['Congrats on sending your <strong>first email</strong>!'],
    })
    .exactOptional(),
  text: z.string().meta({ description: 'The plain text body of the email.' }).exactOptional(),
  bcc: z
    .array(z.string())
    .meta({ description: 'The email addresses of the blind carbon copy recipients.' })
    .exactOptional(),
  cc: z
    .array(z.string())
    .meta({ description: 'The email addresses of the carbon copy recipients.' })
    .exactOptional(),
  reply_to: z
    .array(z.string())
    .meta({ description: 'The email addresses to which replies should be sent.' })
    .exactOptional(),
  last_event: z
    .enum([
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
    ])
    .meta({ description: 'The status of the email.', examples: ['delivered'] })
    .exactOptional(),
})

export type Email = z.infer<typeof EmailSchema>

export const ListEmailsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(EmailSchema)
    .meta({ description: 'Array containing email information.' })
    .exactOptional(),
})

export type ListEmailsResponse = z.infer<typeof ListEmailsResponseSchema>

export const EmailMetricsDataRowSchema = z
  .looseObject({
    period: z
      .string()
      .meta({ description: 'Present when `period` is in `dimensions`.' })
      .exactOptional(),
    domain_id: z
      .uuid()
      .meta({ description: 'Present when `domain` is in `dimensions`.' })
      .exactOptional(),
    domain_name: z
      .string()
      .meta({ description: 'Present when `domain` is in `dimensions`.' })
      .exactOptional(),
    email_id: z
      .uuid()
      .meta({ description: 'Present when `email` is in `dimensions`.' })
      .exactOptional(),
    broadcast_id: z
      .uuid()
      .meta({ description: 'Present when `broadcast` is in `dimensions`.' })
      .exactOptional(),
    broadcast_name: z
      .string()
      .meta({ description: 'Present when `broadcast` is in `dimensions`.' })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        [
          'period',
          'domain_id',
          'domain_name',
          'email_id',
          'broadcast_id',
          'broadcast_name',
        ].includes(key) || z.number().safeParse(value).success,
    ),
  )
  .meta({
    description:
      'A single breakdown row. Which dimension fields are present depends on the requested `dimensions`; which metric fields are present depends on the requested `metrics`.',
  })

export type EmailMetricsDataRow = z.infer<typeof EmailMetricsDataRowSchema>

export const GetEmailsMetricsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['metrics'] })
    .exactOptional(),
  start_date: z
    .string()
    .meta({
      description: 'The start of the requested date range, as an ISO 8601 datetime.',
      examples: ['2026-07-01T00:00:00.000Z'],
    })
    .exactOptional(),
  end_date: z
    .string()
    .meta({
      description: 'The end of the requested date range, as an ISO 8601 datetime.',
      examples: ['2026-07-08T00:00:00.000Z'],
    })
    .exactOptional(),
  metrics: z
    .array(z.string())
    .meta({ description: 'The metrics included in the response.' })
    .exactOptional(),
  dimensions: z
    .array(z.enum(['period', 'domain', 'email', 'broadcast']))
    .meta({ description: 'The dimensions the response is broken down by.' })
    .exactOptional(),
  granularity: z
    .enum(['hourly', 'daily', 'weekly', 'monthly'])
    .meta({ description: 'The bucket size used when `period` is in `dimensions`.' })
    .exactOptional(),
  totals: z
    .record(z.string(), z.number())
    .meta({ description: 'The requested metrics, totaled over the whole date range.' })
    .exactOptional(),
  data: z
    .array(EmailMetricsDataRowSchema)
    .meta({
      description:
        'One row per unique combination of the requested `dimensions`. Omitted when `dimensions` is empty.',
    })
    .exactOptional(),
})

export type GetEmailsMetricsResponse = z.infer<typeof GetEmailsMetricsResponseSchema>

export const GetUsageResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['usage'] })
    .exactOptional(),
  emails: z
    .object({
      daily: z
        .object({
          used: z
            .int()
            .meta({ description: 'Emails sent and received in the current day.' })
            .exactOptional(),
          limit: z
            .int()
            .nullable()
            .meta({
              description:
                'The daily plan limit, or `null` when the account has a monthly sending subscription.',
            })
            .exactOptional(),
          sent: z.int().meta({ description: 'Emails sent today.' }).exactOptional(),
          received: z.int().meta({ description: 'Emails received today.' }).exactOptional(),
          resets_at: z
            .string()
            .meta({ description: 'When the daily counter resets, as an ISO 8601 datetime.' })
            .exactOptional(),
        })
        .exactOptional(),
      monthly: z
        .object({
          used: z
            .int()
            .meta({ description: 'Emails sent and received in the current billing period.' })
            .exactOptional(),
          limit: z.int().meta({ description: 'The monthly plan limit.' }).exactOptional(),
          sent: z.int().meta({ description: 'Emails sent this billing period.' }).exactOptional(),
          received: z
            .int()
            .meta({ description: 'Emails received this billing period.' })
            .exactOptional(),
          resets_at: z
            .string()
            .meta({ description: 'When the monthly counter resets, as an ISO 8601 datetime.' })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  contacts: z
    .object({
      used: z.int().meta({ description: 'Contacts currently stored.' }).exactOptional(),
      limit: z.int().meta({ description: 'The plan limit.' }).exactOptional(),
    })
    .exactOptional(),
  segments: z
    .object({
      used: z.int().meta({ description: 'Segments currently created.' }).exactOptional(),
      limit: z
        .int()
        .nullable()
        .meta({
          description: 'The plan limit, or `null` when the account has a contacts subscription.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  broadcasts: z
    .object({
      used: z.int().meta({ description: 'Broadcasts sent.' }).exactOptional(),
      limit: z
        .null()
        .meta({ description: "Always `null`; broadcasts aren't limited." })
        .exactOptional(),
    })
    .exactOptional(),
  ai_credits: z
    .object({
      used: z
        .int()
        .meta({ description: 'AI credits consumed in the current period.' })
        .exactOptional(),
      limit: z
        .int()
        .nullable()
        .meta({ description: 'The plan limit, or `null` when unlimited.' })
        .exactOptional(),
      next_increase_at: z
        .string()
        .nullable()
        .meta({
          description:
            'When the AI credit balance next increases, as an ISO 8601 datetime, or `null` when unknown.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  automation_runs: z
    .object({
      used: z
        .int()
        .meta({ description: 'Automation runs in the current billing period.' })
        .exactOptional(),
      limit: z.int().meta({ description: 'The plan limit.' }).exactOptional(),
      resets_at: z
        .string()
        .meta({ description: 'When the counter resets, as an ISO 8601 datetime.' })
        .exactOptional(),
    })
    .exactOptional(),
  domains: z
    .object({
      used: z.int().meta({ description: 'Domains currently added.' }).exactOptional(),
      limit: z
        .int()
        .nullable()
        .meta({ description: 'The plan limit, or `null` when unlimited.' })
        .exactOptional(),
    })
    .exactOptional(),
  rate_limit: z
    .object({
      limit: z
        .int()
        .meta({ description: 'The number of requests allowed per `duration`.' })
        .exactOptional(),
      duration: z
        .string()
        .meta({ description: "The rate-limit window, e.g. `'1000ms'`." })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsageResponseSuccess = z.infer<typeof GetUsageResponseSuccessSchema>

export const CreateBatchEmailsResponseSchema = z.object({
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'The ID of the sent email.' }).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type CreateBatchEmailsResponse = z.infer<typeof CreateBatchEmailsResponseSchema>

export const DomainCapabilitiesSchema = z
  .object({
    sending: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'Enable or disable sending emails from this domain.' })
      .exactOptional(),
    receiving: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'Enable or disable receiving emails to this domain.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Configure the domain capabilities for sending and receiving emails. At least one capability must be enabled.',
  })

export type DomainCapabilities = z.infer<typeof DomainCapabilitiesSchema>

export const CreateDomainRequestSchema = z.object({
  name: z.string().meta({ description: 'The name of the domain you want to create.' }),
  region: z
    .enum(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1'])
    .default('us-east-1')
    .meta({
      description:
        'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
    })
    .exactOptional(),
  custom_return_path: z
    .string()
    .meta({
      description:
        "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
    })
    .exactOptional(),
  open_tracking: z
    .boolean()
    .meta({ description: 'Track the open rate of each email.' })
    .exactOptional(),
  click_tracking: z
    .boolean()
    .meta({ description: 'Track clicks within the body of each HTML email.' })
    .exactOptional(),
  tls: z
    .enum(['opportunistic', 'enforced'])
    .default('opportunistic')
    .meta({
      description:
        "TLS mode. Opportunistic attempts secure connection but falls back to unencrypted. Enforced requires TLS or email won't be sent.",
    })
    .exactOptional(),
  capabilities: DomainCapabilitiesSchema.exactOptional(),
  tracking_subdomain: z
    .string()
    .meta({ description: 'The subdomain to use for click and open tracking.' })
    .exactOptional(),
})

export type CreateDomainRequest = z.infer<typeof CreateDomainRequestSchema>

export const DomainRecordSchema = z.object({
  record: z
    .enum(['SPF', 'DKIM', 'Receiving', 'Tracking', 'TrackingCAA'])
    .meta({
      description:
        'The type of record (SPF for sending, DKIM for sending, Receiving for inbound emails, Tracking & TrackingCAA for click and open tracking).',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the DNS record.' }).exactOptional(),
  type: z
    .enum(['MX', 'TXT', 'CNAME', 'CAA'])
    .meta({ description: 'The DNS record type.' })
    .exactOptional(),
  ttl: z.string().meta({ description: 'The time to live for the record.' }).exactOptional(),
  status: z
    .enum(['pending', 'verified', 'failed', 'temporary_failure', 'not_started'])
    .meta({ description: 'The status of the record.' })
    .exactOptional(),
  value: z.string().meta({ description: 'The value of the record.' }).exactOptional(),
  priority: z
    .int()
    .meta({ description: 'The priority of the record (only applicable for MX records).' })
    .exactOptional(),
})

export type DomainRecord = z.infer<typeof DomainRecordSchema>

export const CreateDomainResponseSchema = z.object({
  id: z.string().meta({ description: 'The ID of the domain.' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the domain.' }).exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the domain was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  status: z
    .enum([
      'pending',
      'verified',
      'failed',
      'not_started',
      'partially_verified',
      'partially_failed',
    ])
    .meta({ description: 'The status of the domain.' })
    .exactOptional(),
  capabilities: DomainCapabilitiesSchema.exactOptional(),
  records: z.array(DomainRecordSchema).exactOptional(),
  region: z
    .string()
    .meta({ description: 'The region where the domain is hosted.' })
    .exactOptional(),
  open_tracking: z
    .boolean()
    .meta({ description: 'Whether open tracking is enabled for this domain.' })
    .exactOptional(),
  click_tracking: z
    .boolean()
    .meta({ description: 'Whether click tracking is enabled for this domain.' })
    .exactOptional(),
  tracking_subdomain: z
    .string()
    .meta({ description: 'The subdomain used for click and open tracking.' })
    .exactOptional(),
})

export type CreateDomainResponse = z.infer<typeof CreateDomainResponseSchema>

export const UpdateDomainOptionsSchema = z.object({
  open_tracking: z
    .boolean()
    .meta({ description: 'Track the open rate of each email.' })
    .exactOptional(),
  click_tracking: z
    .boolean()
    .meta({ description: 'Track clicks within the body of each HTML email.' })
    .exactOptional(),
  tls: z
    .enum(['opportunistic', 'enforced'])
    .default('opportunistic')
    .meta({ description: 'enforced | opportunistic.' })
    .exactOptional(),
  capabilities: DomainCapabilitiesSchema.exactOptional(),
  tracking_subdomain: z
    .string()
    .meta({ description: 'The subdomain to use for click and open tracking.' })
    .exactOptional(),
})

export type UpdateDomainOptions = z.infer<typeof UpdateDomainOptionsSchema>

export const DomainSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['domain'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The ID of the domain.',
      examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the domain.', examples: ['example.com'] })
    .exactOptional(),
  status: z
    .enum([
      'pending',
      'verified',
      'failed',
      'not_started',
      'partially_verified',
      'partially_failed',
    ])
    .meta({ description: 'The status of the domain.', examples: ['not_started'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the domain was created.',
      examples: ['2023-04-26 20:21:26.347412+00'],
    })
    .exactOptional(),
  region: z
    .string()
    .meta({ description: 'The region where the domain is hosted.', examples: ['us-east-1'] })
    .exactOptional(),
  open_tracking: z
    .boolean()
    .meta({ description: 'Whether open tracking is enabled for this domain.' })
    .exactOptional(),
  click_tracking: z
    .boolean()
    .meta({ description: 'Whether click tracking is enabled for this domain.' })
    .exactOptional(),
  tracking_subdomain: z
    .string()
    .meta({ description: 'The subdomain used for click and open tracking.' })
    .exactOptional(),
  capabilities: DomainCapabilitiesSchema.exactOptional(),
  records: z.array(DomainRecordSchema).exactOptional(),
})

export type Domain = z.infer<typeof DomainSchema>

export const EnableForgeRequestSchema = z.object({
  custom_return_path: z
    .string()
    .regex(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/)
    .min(2)
    .max(63)
    .meta({
      description:
        "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
    })
    .exactOptional(),
})

export type EnableForgeRequest = z.infer<typeof EnableForgeRequestSchema>

export const VerifyDomainOptionsSchema = z.object({
  scope: z
    .array(z.literal('forge'))
    .meta({
      description:
        'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
    })
    .exactOptional(),
})

export type VerifyDomainOptions = z.infer<typeof VerifyDomainOptionsSchema>

export const CreateDomainClaimRequestSchema = z.object({
  name: z.string().meta({ description: 'The name of the domain you want to claim.' }),
  region: z
    .enum(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1'])
    .default('us-east-1')
    .meta({
      description:
        'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
    })
    .exactOptional(),
  custom_return_path: z
    .string()
    .default('send')
    .meta({
      description:
        "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
    })
    .exactOptional(),
  open_tracking: z
    .boolean()
    .meta({ description: 'Track the open rate of each email.' })
    .exactOptional(),
  click_tracking: z
    .boolean()
    .meta({ description: 'Track clicks within the body of each HTML email.' })
    .exactOptional(),
  tracking_subdomain: z
    .string()
    .meta({ description: 'The subdomain to use for click and open tracking.' })
    .exactOptional(),
})

export type CreateDomainClaimRequest = z.infer<typeof CreateDomainClaimRequestSchema>

export const DomainClaimRecordSchema = z
  .object({
    type: z
      .literal('TXT')
      .meta({
        description: 'The DNS record type. Always TXT for domain claims.',
        examples: ['TXT'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the DNS record (the domain being claimed).',
        examples: ['example.com'],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'The value of the TXT record.',
        examples: ['resend-domain-verification=abc123'],
      })
      .exactOptional(),
    ttl: z
      .string()
      .meta({ description: 'The time to live for the record.', examples: ['Auto'] })
      .exactOptional(),
  })
  .meta({
    description: 'The TXT record to add to your DNS to prove ownership of the claimed domain.',
  })

export type DomainClaimRecord = z.infer<typeof DomainClaimRecordSchema>

export const DomainClaimSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['domain_claim'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The ID of the claim.',
      examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the domain being claimed.', examples: ['example.com'] })
    .exactOptional(),
  status: z
    .enum([
      'pending',
      'verified',
      'completed',
      'blocked',
      'expired',
      'superseded',
      'canceled',
      'failed',
    ])
    .meta({ description: 'The status of the claim.', examples: ['pending'] })
    .exactOptional(),
  domain_id: z
    .string()
    .nullable()
    .meta({
      description: 'The ID of the placeholder domain created for the claim.',
      examples: ['a1b2c3d4-1176-453e-8fc1-35364d380206'],
    })
    .exactOptional(),
  region: z
    .enum(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1'])
    .nullable()
    .meta({
      description: 'The region where the claimed domain will send from.',
      examples: ['us-east-1'],
    })
    .exactOptional(),
  record: DomainClaimRecordSchema.exactOptional(),
  blocked_reason: z
    .enum(['grace_period', 'recent_owner_activity', 'pending_scheduled_emails'])
    .nullable()
    .meta({ description: 'Why the claim is currently blocked, if applicable.', examples: [null] })
    .exactOptional(),
  failure_reason: z
    .string()
    .nullable()
    .meta({ description: 'Why the claim failed, if applicable.', examples: [null] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the claim was created.',
      examples: ['2023-04-26 20:21:26.347412+00'],
    })
    .exactOptional(),
  expires_at: z
    .string()
    .meta({
      description: 'The date and time the claim expires if not verified.',
      examples: ['2023-05-03 20:21:26.347412+00'],
    })
    .exactOptional(),
})

export type DomainClaim = z.infer<typeof DomainClaimSchema>

export const VerifyDomainResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['domain'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The ID of the domain.',
      examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    })
    .exactOptional(),
})

export type VerifyDomainResponse = z.infer<typeof VerifyDomainResponseSchema>

export const ListDomainsItemSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the domain.',
      examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the domain.', examples: ['example.com'] })
    .exactOptional(),
  status: z
    .enum([
      'pending',
      'verified',
      'failed',
      'not_started',
      'partially_verified',
      'partially_failed',
    ])
    .meta({ description: 'The status of the domain.', examples: ['not_started'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the domain was created.',
      examples: ['2023-04-26 20:21:26.347412+00'],
    })
    .exactOptional(),
  region: z
    .string()
    .meta({ description: 'The region where the domain is hosted.', examples: ['us-east-1'] })
    .exactOptional(),
  open_tracking: z
    .boolean()
    .meta({ description: 'Whether open tracking is enabled for this domain.' })
    .exactOptional(),
  click_tracking: z
    .boolean()
    .meta({ description: 'Whether click tracking is enabled for this domain.' })
    .exactOptional(),
  capabilities: DomainCapabilitiesSchema.exactOptional(),
})

export type ListDomainsItem = z.infer<typeof ListDomainsItemSchema>

export const ListDomainsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z.array(ListDomainsItemSchema).exactOptional(),
})

export type ListDomainsResponse = z.infer<typeof ListDomainsResponseSchema>

export const UpdateDomainResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the updated domain.',
      examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type representing the updated domain.', examples: ['domain'] })
    .exactOptional(),
})

export type UpdateDomainResponseSuccess = z.infer<typeof UpdateDomainResponseSuccessSchema>

export const DeleteDomainResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['domain'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The ID of the domain.',
      examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the domain was deleted successfully.',
      examples: [true],
    })
    .exactOptional(),
})

export type DeleteDomainResponse = z.infer<typeof DeleteDomainResponseSchema>

export const CreateApiKeyRequestSchema = z.object({
  name: z.string().meta({ description: 'The API key name.' }),
  permission: z
    .enum(['full_access', 'sending_access'])
    .meta({
      description:
        'The API key can have full access to Resend’s API or be only restricted to send emails. * full_access - Can create, delete, get, and update any resource. * sending_access - Can only send emails.',
    })
    .exactOptional(),
  domain_id: z
    .string()
    .meta({
      description:
        'Restrict an API key to send emails only from a specific domain. Only used when the permission is sending_access.',
    })
    .exactOptional(),
})

export type CreateApiKeyRequest = z.infer<typeof CreateApiKeyRequestSchema>

export const CreateApiKeyResponseSchema = z.object({
  id: z.string().meta({ description: 'The ID of the API key.' }).exactOptional(),
  token: z.string().meta({ description: 'The token of the API key.' }).exactOptional(),
})

export type CreateApiKeyResponse = z.infer<typeof CreateApiKeyResponseSchema>

export const ApiKeySchema = z.object({
  id: z.string().meta({ description: 'The ID of the API key.' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the API key.' }).exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the API key was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  last_used_at: z
    .string()
    .nullable()
    .meta({
      description: 'The date and time the API key was last used.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
})

export type ApiKey = z.infer<typeof ApiKeySchema>

export const ListApiKeysResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z.array(ApiKeySchema).exactOptional(),
})

export type ListApiKeysResponse = z.infer<typeof ListApiKeysResponseSchema>

export const OAuthGrantSchema = z.object({
  id: z.string().meta({ description: 'The ID of the OAuth grant.' }).exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The ID of the OAuth client the grant was issued to.' })
    .exactOptional(),
  scopes: z
    .array(z.string())
    .meta({ description: 'The scopes granted to the OAuth client.' })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the OAuth grant was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  revoked_at: z
    .string()
    .nullable()
    .meta({
      description: 'The date and time the OAuth grant was revoked, or null if it is still active.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  revoked_reason: z
    .string()
    .nullable()
    .meta({ description: 'The reason the OAuth grant was revoked, or null if it is still active.' })
    .exactOptional(),
  client: z
    .object({
      name: z.string().meta({ description: 'The name of the OAuth client.' }).exactOptional(),
      logo_uri: z
        .string()
        .nullable()
        .meta({ description: "The URL of the OAuth client's logo." })
        .exactOptional(),
    })
    .meta({ description: 'The OAuth client the grant was issued to.' })
    .exactOptional(),
})

export type OAuthGrant = z.infer<typeof OAuthGrantSchema>

export const ListOAuthGrantsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z.array(OAuthGrantSchema).exactOptional(),
})

export type ListOAuthGrantsResponse = z.infer<typeof ListOAuthGrantsResponseSchema>

export const RevokeOAuthGrantResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['oauth_grant'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the OAuth grant.' }).exactOptional(),
  revoked_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time the OAuth grant was revoked.',
      examples: ['2023-10-06T23:47:56.678Z'],
    })
    .exactOptional(),
  revoked_reason: z
    .string()
    .meta({ description: 'The reason the OAuth grant was revoked.' })
    .exactOptional(),
})

export type RevokeOAuthGrantResponse = z.infer<typeof RevokeOAuthGrantResponseSchema>

export const DeleteApiKeyResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['api_key'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the API key.' }).exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the API key was successfully deleted.',
      examples: [true],
    })
    .exactOptional(),
})

export type DeleteApiKeyResponse = z.infer<typeof DeleteApiKeyResponseSchema>

export const UpdateApiKeyRequestSchema = z.object({
  name: z.string().meta({ description: 'The API key name.' }),
})

export type UpdateApiKeyRequest = z.infer<typeof UpdateApiKeyRequestSchema>

export const UpdateApiKeyResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['api_key'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the API key.' }).exactOptional(),
})

export type UpdateApiKeyResponse = z.infer<typeof UpdateApiKeyResponseSchema>

export const CreateAudienceOptionsSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the audience you want to create.' }),
  })
  .meta({ deprecated: true })

export type CreateAudienceOptions = z.infer<typeof CreateAudienceOptionsSchema>

export const CreateAudienceResponseSuccessSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the audience.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      })
      .exactOptional(),
    object: z
      .string()
      .meta({ description: 'The object of the audience.', examples: ['audience'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the audience.', examples: ['Registered Users'] })
      .exactOptional(),
  })
  .meta({ deprecated: true })

export type CreateAudienceResponseSuccess = z.infer<typeof CreateAudienceResponseSuccessSchema>

export const GetAudienceResponseSuccessSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the audience.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      })
      .exactOptional(),
    object: z
      .string()
      .meta({ description: 'The object of the audience.', examples: ['audience'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the audience.', examples: ['Registered Users'] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'The date that the object was created.',
        examples: ['2023-10-06 22:59:55.977+00'],
      })
      .exactOptional(),
  })
  .meta({ deprecated: true })

export type GetAudienceResponseSuccess = z.infer<typeof GetAudienceResponseSuccessSchema>

export const RemoveAudienceResponseSuccessSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the audience.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      })
      .exactOptional(),
    object: z
      .string()
      .meta({ description: 'The object of the audience.', examples: ['audience'] })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description:
          'The deleted attribute indicates that the corresponding audience has been deleted.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ deprecated: true })

export type RemoveAudienceResponseSuccess = z.infer<typeof RemoveAudienceResponseSuccessSchema>

export const ListAudiencesResponseSuccessSchema = z
  .object({
    object: z
      .string()
      .meta({ description: 'Type of the response object.', examples: ['list'] })
      .exactOptional(),
    data: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'Unique identifier for the audience.',
              examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Name of the audience.', examples: ['Registered Users'] })
            .exactOptional(),
          created_at: z
            .string()
            .meta({
              description: 'Timestamp indicating when the audience was created.',
              examples: ['2023-10-06 22:59:55.977+00'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array containing audience information.' })
      .exactOptional(),
  })
  .meta({ deprecated: true })

export type ListAudiencesResponseSuccess = z.infer<typeof ListAudiencesResponseSuccessSchema>

export const CreateContactOptionsSchema = z.object({
  email: z
    .string()
    .meta({ description: 'Email address of the contact.', examples: ['steve.wozniak@gmail.com'] }),
  first_name: z
    .string()
    .meta({ description: 'First name of the contact.', examples: ['Steve'] })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ description: 'Last name of the contact.', examples: ['Wozniak'] })
    .exactOptional(),
  unsubscribed: z
    .boolean()
    .meta({
      description:
        "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
      examples: [false],
    })
    .exactOptional(),
  properties: z
    .record(z.string(), z.union([z.string(), z.number()]).nullable())
    .meta({ description: 'A map of custom property keys and values to create.' })
    .exactOptional(),
  segments: z
    .array(z.object({ id: z.string().meta({ description: 'The segment ID' }).exactOptional() }))
    .meta({ description: 'Array of segment IDs to add the contact to.' })
    .exactOptional(),
  topics: z
    .array(
      z.object({
        id: z.string().meta({ description: 'The topic ID.' }).exactOptional(),
        subscription: z
          .enum(['opt_in', 'opt_out'])
          .meta({ description: 'The subscription status for this topic.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array of topic subscriptions for the contact.' })
    .exactOptional(),
  audience_id: z
    .string()
    .meta({
      description: 'Unique identifier of the audience to which the contact belongs.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      deprecated: true,
    })
    .exactOptional(),
})

export type CreateContactOptions = z.infer<typeof CreateContactOptionsSchema>

export const CreateContactResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['contact'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the created contact.',
      examples: ['479e3145-dd38-476b-932c-529ceb705947'],
    })
    .exactOptional(),
})

export type CreateContactResponseSuccess = z.infer<typeof CreateContactResponseSuccessSchema>

export const GetContactResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['contact'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the contact.',
      examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'Email address of the contact.', examples: ['steve.wozniak@gmail.com'] })
    .exactOptional(),
  first_name: z
    .string()
    .nullable()
    .meta({ description: 'First name of the contact.', examples: ['Steve'] })
    .exactOptional(),
  last_name: z
    .string()
    .nullable()
    .meta({ description: 'Last name of the contact.', examples: ['Wozniak'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the contact was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  unsubscribed: z
    .boolean()
    .meta({ description: 'Indicates if the contact is unsubscribed.', examples: [false] })
    .exactOptional(),
  properties: z
    .any()
    .meta({ description: 'A map of custom property keys and values.' })
    .exactOptional(),
})

export type GetContactResponseSuccess = z.infer<typeof GetContactResponseSuccessSchema>

export const UpdateContactOptionsSchema = z.object({
  email: z
    .string()
    .meta({ description: 'Email address of the contact.', examples: ['steve.wozniak@gmail.com'] })
    .exactOptional(),
  first_name: z
    .string()
    .meta({ description: 'First name of the contact.', examples: ['Steve'] })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ description: 'Last name of the contact.', examples: ['Wozniak'] })
    .exactOptional(),
  unsubscribed: z
    .boolean()
    .meta({
      description:
        "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
      examples: [false],
    })
    .exactOptional(),
  properties: z
    .record(z.string(), z.union([z.string(), z.number(), z.boolean()]).nullable())
    .meta({ description: 'A map of custom property keys and values to update.' })
    .exactOptional(),
})

export type UpdateContactOptions = z.infer<typeof UpdateContactOptionsSchema>

export const UpdateContactResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['contact'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the updated contact.',
      examples: ['479e3145-dd38-476b-932c-529ceb705947'],
    })
    .exactOptional(),
})

export type UpdateContactResponseSuccess = z.infer<typeof UpdateContactResponseSuccessSchema>

export const RemoveContactResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['contact'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the removed contact.',
      examples: ['520784e2-887d-4c25-b53c-4ad46ad38100'],
    })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the contact was successfully deleted.',
      examples: [true],
    })
    .exactOptional(),
})

export type RemoveContactResponseSuccess = z.infer<typeof RemoveContactResponseSuccessSchema>

export const ListContactsResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the contact.',
            examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'Email address of the contact.',
            examples: ['steve.wozniak@gmail.com'],
          })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ description: 'First name of the contact.', examples: ['Steve'] })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ description: 'Last name of the contact.', examples: ['Wozniak'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({
            description: 'Timestamp indicating when the contact was created.',
            examples: ['2023-10-06 23:47:56.678+00'],
          })
          .exactOptional(),
        unsubscribed: z
          .boolean()
          .meta({ description: 'Indicates if the contact is unsubscribed.', examples: [false] })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing contact information.' })
    .exactOptional(),
})

export type ListContactsResponseSuccess = z.infer<typeof ListContactsResponseSuccessSchema>

export const CreateContactImportOptionsSchema = z.object({
  file: z.file().meta({ description: 'CSV file to import. Maximum size is 50MB.' }),
  column_map: z
    .string()
    .meta({
      description:
        'JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`.',
      examples: [
        '{"email":"Email","first_name":"First Name","last_name":"Last Name","unsubscribed":"Unsubscribed","properties":{"plan":{"column":"Plan","type":"string"}}}',
      ],
    })
    .exactOptional(),
  on_conflict: z
    .enum(['upsert', 'skip'])
    .default('skip')
    .meta({
      description: 'Strategy to use when an imported contact already exists.',
      examples: ['skip'],
    })
    .exactOptional(),
  segments: z
    .string()
    .meta({
      description: 'JSON-encoded array of segments to add imported contacts to.',
      examples: ['[{"id":"78261eea-8f8b-4381-83c6-79fa7120f1cf"}]'],
    })
    .exactOptional(),
  topics: z
    .string()
    .meta({
      description:
        'JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`.',
      examples: ['[{"id":"b6d24b8e-af0b-4c3c-be0c-359bbd97381e","subscription":"opt_in"}]'],
    })
    .exactOptional(),
})

export type CreateContactImportOptions = z.infer<typeof CreateContactImportOptionsSchema>

export const CreateContactImportResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['contact_import'] })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'Unique identifier for the created contact import.',
      examples: ['479e3145-dd38-476b-932c-529ceb705947'],
    })
    .exactOptional(),
})

export type CreateContactImportResponseSuccess = z.infer<
  typeof CreateContactImportResponseSuccessSchema
>

export const ContactImportCountsSchema = z.object({
  total: z
    .int()
    .meta({ description: 'Total number of rows processed by the import.', examples: [100] })
    .exactOptional(),
  created: z
    .int()
    .meta({ description: 'Number of contacts created by the import.', examples: [80] })
    .exactOptional(),
  updated: z
    .int()
    .meta({ description: 'Number of contacts updated by the import.', examples: [10] })
    .exactOptional(),
  skipped: z
    .int()
    .meta({ description: 'Number of rows skipped by the import.', examples: [5] })
    .exactOptional(),
  failed: z
    .int()
    .meta({ description: 'Number of rows that failed during the import.', examples: [5] })
    .exactOptional(),
})

export type ContactImportCounts = z.infer<typeof ContactImportCountsSchema>

export const ContactImportSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['contact_import'] })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'Unique identifier for the contact import.',
      examples: ['479e3145-dd38-476b-932c-529ceb705947'],
    })
    .exactOptional(),
  status: z
    .enum(['queued', 'in_progress', 'completed', 'failed'])
    .meta({ description: 'Current status of the contact import.', examples: ['completed'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the contact import was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  completed_at: z
    .string()
    .nullable()
    .meta({
      description: 'Timestamp indicating when the contact import completed.',
      examples: ['2023-10-06 23:50:56.678+00'],
    })
    .exactOptional(),
  counts: ContactImportCountsSchema.exactOptional(),
})

export type ContactImport = z.infer<typeof ContactImportSchema>

export const GetContactImportResponseSuccessSchema = ContactImportSchema

export type GetContactImportResponseSuccess = z.infer<typeof GetContactImportResponseSuccessSchema>

export const ListContactImportsResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(ContactImportSchema)
    .meta({ description: 'Array containing contact imports.' })
    .exactOptional(),
})

export type ListContactImportsResponseSuccess = z.infer<
  typeof ListContactImportsResponseSuccessSchema
>

export const CreateBroadcastOptionsSchema = z.object({
  name: z.string().meta({ description: 'Name of the broadcast.' }).exactOptional(),
  segment_id: z
    .string()
    .meta({ description: 'Unique identifier of the segment this broadcast will be sent to.' }),
  audience_id: z
    .string()
    .meta({
      description:
        'Use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
      deprecated: true,
    })
    .exactOptional(),
  from: z.string().meta({ description: 'The email address of the sender.' }),
  subject: z.string().meta({ description: 'The subject line of the email.' }),
  reply_to: z
    .array(z.string())
    .meta({ description: 'The email addresses to which replies should be sent.' })
    .exactOptional(),
  preview_text: z
    .string()
    .meta({
      description: 'The preview text of the email.',
      examples: ['Here are our announcements'],
    })
    .exactOptional(),
  html: z.string().meta({ description: 'The HTML version of the message.' }).exactOptional(),
  text: z.string().meta({ description: 'The plain text version of the message.' }).exactOptional(),
  topic_id: z
    .string()
    .meta({ description: 'The topic ID that the broadcast will be scoped to.' })
    .exactOptional(),
  send: z
    .boolean()
    .meta({ description: 'Whether to send the broadcast immediately or keep it as a draft.\n' })
    .exactOptional(),
  scheduled_at: z
    .string()
    .meta({
      description: 'Schedule time to send the broadcast. Can only be used if `send` is true.\n',
    })
    .exactOptional(),
})

export type CreateBroadcastOptions = z.infer<typeof CreateBroadcastOptionsSchema>

export const CreateBroadcastResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the broadcast.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type of the response.', examples: ['broadcast'] })
    .exactOptional(),
})

export type CreateBroadcastResponseSuccess = z.infer<typeof CreateBroadcastResponseSuccessSchema>

export const ListBroadcastsResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the broadcast.',
            examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the broadcast.', examples: ['November announcements'] })
          .exactOptional(),
        audience_id: z
          .string()
          .meta({
            description: 'Deprecated. Use segment_id instead.',
            examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
            deprecated: true,
          })
          .exactOptional(),
        segment_id: z
          .string()
          .meta({
            description: 'Unique identifier of the segment this broadcast will be sent to.',
            examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'The status of the broadcast.', examples: ['draft'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({
            description: 'Timestamp indicating when the broadcast was created.',
            examples: ['2023-10-06 22:59:55.977+00'],
          })
          .exactOptional(),
        scheduled_at: z
          .string()
          .meta({
            description: 'Timestamp indicating when the broadcast is scheduled to be sent.',
            examples: ['2023-10-06 22:59:55.977+00'],
          })
          .exactOptional(),
        sent_at: z
          .string()
          .meta({
            description: 'Timestamp indicating when the broadcast was sent.',
            examples: ['2023-10-06 22:59:55.977+00'],
          })
          .exactOptional(),
        topic_id: z
          .string()
          .meta({
            description: 'The topic ID that the broadcast is scoped to.',
            examples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing broadcast information.' })
    .exactOptional(),
})

export type ListBroadcastsResponseSuccess = z.infer<typeof ListBroadcastsResponseSuccessSchema>

export const GetBroadcastResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the broadcast.',
      examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the broadcast.', examples: ['November announcements'] })
    .exactOptional(),
  audience_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Deprecated: use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
      deprecated: true,
    })
    .exactOptional(),
  segment_id: z
    .string()
    .nullable()
    .meta({ description: 'Unique identifier of the segment this broadcast will be sent to.' })
    .exactOptional(),
  from: z
    .string()
    .meta({
      description: 'The email address of the sender.',
      examples: ['Acme <onboarding@resend.dev>'],
    })
    .exactOptional(),
  subject: z
    .string()
    .meta({ description: 'The subject line of the email.', examples: ['Hello World'] })
    .exactOptional(),
  reply_to: z
    .array(z.string())
    .meta({ description: 'The email addresses to which replies should be sent.' })
    .exactOptional(),
  preview_text: z
    .string()
    .meta({
      description: 'The preview text of the email.',
      examples: ['Here are our announcements'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The status of the broadcast.', examples: ['draft'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the broadcast was created.',
      examples: ['2023-10-06 22:59:55.977+00'],
    })
    .exactOptional(),
  scheduled_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the broadcast is scheduled to be sent.',
      examples: ['2023-10-06 22:59:55.977+00'],
    })
    .exactOptional(),
  sent_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the broadcast was sent.',
      examples: ['2023-10-06 22:59:55.977+00'],
    })
    .exactOptional(),
  text: z
    .string()
    .nullable()
    .meta({
      description: 'The plain text version of the broadcast content.',
      examples: ['Hello {{{FIRST_NAME|there}}}!'],
    })
    .exactOptional(),
  html: z
    .string()
    .nullable()
    .meta({
      description: 'The HTML version of the broadcast content.',
      examples: ['<p>Hello {{{FIRST_NAME|there}}}!</p>'],
    })
    .exactOptional(),
  topic_id: z
    .string()
    .nullable()
    .meta({
      description: 'The topic ID that the broadcast is scoped to.',
      examples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'],
    })
    .exactOptional(),
})

export type GetBroadcastResponseSuccess = z.infer<typeof GetBroadcastResponseSuccessSchema>

export const UpdateBroadcastOptionsSchema = z.object({
  name: z.string().meta({ description: 'Name of the broadcast.' }).exactOptional(),
  audience_id: z
    .string()
    .meta({
      description:
        'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
      deprecated: true,
    })
    .exactOptional(),
  segment_id: z
    .string()
    .meta({ description: 'Unique identifier of the segment this broadcast will be sent to.' })
    .exactOptional(),
  from: z.string().meta({ description: 'The email address of the sender.' }).exactOptional(),
  subject: z.string().meta({ description: 'The subject line of the email.' }).exactOptional(),
  reply_to: z
    .array(z.string())
    .meta({ description: 'The email addresses to which replies should be sent.' })
    .exactOptional(),
  preview_text: z.string().meta({ description: 'The preview text of the email.' }).exactOptional(),
  html: z.string().meta({ description: 'The HTML version of the message.' }).exactOptional(),
  text: z.string().meta({ description: 'The plain text version of the message.' }).exactOptional(),
  topic_id: z
    .string()
    .meta({ description: 'The topic ID that the broadcast will be scoped to.' })
    .exactOptional(),
})

export type UpdateBroadcastOptions = z.infer<typeof UpdateBroadcastOptionsSchema>

export const UpdateBroadcastResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the broadcast.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type of the response.', examples: ['broadcast'] })
    .exactOptional(),
})

export type UpdateBroadcastResponseSuccess = z.infer<typeof UpdateBroadcastResponseSuccessSchema>

export const RemoveBroadcastResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the broadcast.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['broadcast'] })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description:
        'The deleted attribute indicates that the corresponding broadcast has been deleted.',
      examples: [true],
    })
    .exactOptional(),
})

export type RemoveBroadcastResponseSuccess = z.infer<typeof RemoveBroadcastResponseSuccessSchema>

export const SendBroadcastOptionsSchema = z.object({
  scheduled_at: z
    .string()
    .meta({
      description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
    })
    .exactOptional(),
})

export type SendBroadcastOptions = z.infer<typeof SendBroadcastOptionsSchema>

export const SendBroadcastResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the broadcast.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
})

export type SendBroadcastResponseSuccess = z.infer<typeof SendBroadcastResponseSuccessSchema>

export const CancelBroadcastResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the broadcast.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type of the response.', examples: ['broadcast'] })
    .exactOptional(),
})

export type CancelBroadcastResponseSuccess = z.infer<typeof CancelBroadcastResponseSuccessSchema>

export const DuplicateBroadcastResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the duplicated broadcast.',
      examples: ['1f85ae38-f5b9-4c1f-8766-667a53970fea'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type of the response.', examples: ['broadcast'] })
    .exactOptional(),
})

export type DuplicateBroadcastResponseSuccess = z.infer<
  typeof DuplicateBroadcastResponseSuccessSchema
>

export const ListBroadcastRecipientsResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z
          .string()
          .meta({
            description: 'Opaque cursor identifying this row, used for pagination.',
            examples: ['b2Zmc2V0OjA'],
          })
          .exactOptional(),
        contact_id: z
          .string()
          .nullable()
          .meta({
            description: 'The ID of the contact associated with this recipient, if one exists.',
            examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: "The recipient's email address.",
            examples: ['steve.wozniak@gmail.com'],
          })
          .exactOptional(),
        count: z
          .int()
          .meta({
            description:
              'The number of times this recipient triggered the event. Only present when `type` is `opened` or `clicked`.',
            examples: [3],
          })
          .exactOptional(),
        bounce_type: z
          .enum(['permanent', 'transient', 'undetermined'])
          .meta({ description: 'The type of bounce. Only present when `type` is `bounced`.' })
          .exactOptional(),
        clicked_links: z
          .array(
            z.object({
              url: z
                .string()
                .meta({ description: 'The clicked URL.', examples: ['https://resend.com/pricing'] })
                .exactOptional(),
              clicks: z
                .int()
                .meta({
                  description: 'The number of times this recipient clicked this URL.',
                  examples: [2],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'The links this recipient clicked. Only present when `type` is `clicked`.',
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing broadcast recipients.' })
    .exactOptional(),
})

export type ListBroadcastRecipientsResponseSuccess = z.infer<
  typeof ListBroadcastRecipientsResponseSuccessSchema
>

export const ListBroadcastClickedLinksResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'An opaque cursor for this row, used only for pagination. It does not identify any entity in Resend.',
            examples: ['b2Zmc2V0OjA'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The URL that was clicked.',
            examples: ['https://resend.com/pricing'],
          })
          .exactOptional(),
        clicks: z
          .int()
          .meta({ description: 'Total number of clicks on this URL.', examples: [42] })
          .exactOptional(),
        unique_clicks: z
          .int()
          .meta({ description: 'Number of unique clicks on this URL.', examples: [30] })
          .exactOptional(),
      }),
    )
    .meta({ description: "Array containing the broadcast's clicked links." })
    .exactOptional(),
})

export type ListBroadcastClickedLinksResponseSuccess = z.infer<
  typeof ListBroadcastClickedLinksResponseSuccessSchema
>

export const RetrievedAttachmentSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['attachment'] })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the attachment.',
      examples: ['660e8400-e29b-41d4-a716-446655440000'],
    })
    .exactOptional(),
  filename: z
    .string()
    .nullable()
    .meta({ description: 'The filename of the attachment.', examples: ['document.pdf'] })
    .exactOptional(),
  content_type: z
    .string()
    .meta({ description: 'The MIME type of the attachment.', examples: ['application/pdf'] })
    .exactOptional(),
  content_id: z
    .string()
    .meta({ description: 'The content ID for inline attachments.', examples: ['img001'] })
    .exactOptional(),
  content_disposition: z
    .enum(['inline', 'attachment'])
    .nullable()
    .meta({ description: 'How the attachment should be displayed.', examples: ['attachment'] })
    .exactOptional(),
  download_url: z
    .string()
    .meta({
      description: 'Signed URL to download the attachment content.',
      examples: ['https://cloudfront.example.com/path?Signature=...'],
    })
    .exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the download URL expires.',
      examples: ['2024-10-27T18:30:00.000Z'],
    })
    .exactOptional(),
  size: z
    .int()
    .meta({ description: 'Size of the attachment in bytes.', examples: [2048] })
    .exactOptional(),
})

export type RetrievedAttachment = z.infer<typeof RetrievedAttachmentSchema>

export const ListAttachmentsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z
          .uuid()
          .meta({
            description: 'The ID of the attachment.',
            examples: ['660e8400-e29b-41d4-a716-446655440000'],
          })
          .exactOptional(),
        filename: z
          .string()
          .nullable()
          .meta({ description: 'The filename of the attachment.', examples: ['document.pdf'] })
          .exactOptional(),
        content_type: z
          .string()
          .meta({ description: 'The MIME type of the attachment.', examples: ['application/pdf'] })
          .exactOptional(),
        content_id: z
          .string()
          .meta({ description: 'The content ID for inline attachments.', examples: ['img001'] })
          .exactOptional(),
        content_disposition: z
          .enum(['inline', 'attachment'])
          .nullable()
          .meta({
            description: 'How the attachment should be displayed.',
            examples: ['attachment'],
          })
          .exactOptional(),
        download_url: z
          .string()
          .meta({
            description: 'Signed URL to download the attachment content.',
            examples: ['https://cloudfront.example.com/path?Signature=...'],
          })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Timestamp when the download URL expires.',
            examples: ['2024-10-27T18:30:00.000Z'],
          })
          .exactOptional(),
        size: z
          .int()
          .meta({ description: 'Size of the attachment in bytes.', examples: [2048] })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing attachment information.' })
    .exactOptional(),
})

export type ListAttachmentsResponse = z.infer<typeof ListAttachmentsResponseSchema>

export const GetReceivedEmailResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['email'] })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the received email.',
      examples: ['550e8400-e29b-41d4-a716-446655440000'],
    })
    .exactOptional(),
  to: z
    .array(z.string())
    .meta({ description: 'The recipient email addresses.', examples: [['delivered@resend.dev']] })
    .exactOptional(),
  from: z
    .string()
    .meta({ description: 'The sender email address.', examples: ['sender@example.com'] })
    .exactOptional(),
  subject: z
    .string()
    .meta({ description: 'The email subject.', examples: ['Hello World'] })
    .exactOptional(),
  message_id: z
    .string()
    .meta({
      description: 'The unique message ID from the email headers.',
      examples: ['<message-id@email.example.com>'],
    })
    .exactOptional(),
  bcc: z
    .array(z.string())
    .nullable()
    .meta({ description: 'The BCC recipients.', examples: [[]] })
    .exactOptional(),
  cc: z
    .array(z.string())
    .nullable()
    .meta({ description: 'The CC recipients.', examples: [[]] })
    .exactOptional(),
  reply_to: z
    .array(z.string())
    .nullable()
    .meta({ description: 'The reply-to addresses.', examples: [[]] })
    .exactOptional(),
  received_for: z
    .array(z.string())
    .meta({
      description:
        "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
      examples: [['forwarded@example.com']],
    })
    .exactOptional(),
  html: z
    .string()
    .nullable()
    .meta({ description: 'The HTML content of the email.', examples: ['<p>Email content</p>'] })
    .exactOptional(),
  text: z
    .string()
    .nullable()
    .meta({ description: 'The plain text content of the email.', examples: ['Email content'] })
    .exactOptional(),
  headers: z
    .record(z.string(), z.string())
    .nullable()
    .meta({
      description: 'The email headers, keyed by lowercase header name.',
      examples: [{ 'x-custom-header': 'value' }],
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the email was received.',
      examples: ['2023-10-06T23:47:56.678Z'],
    })
    .exactOptional(),
  attachments: z
    .array(
      z.object({
        id: z.uuid().meta({ description: 'The ID of the attachment.' }).exactOptional(),
        filename: z
          .string()
          .nullable()
          .meta({ description: 'The filename of the attachment.' })
          .exactOptional(),
        content_type: z
          .string()
          .meta({ description: 'The MIME type of the attachment.' })
          .exactOptional(),
        content_id: z
          .string()
          .meta({ description: 'The content ID for inline attachments.' })
          .exactOptional(),
        content_disposition: z
          .enum(['inline', 'attachment'])
          .nullable()
          .meta({ description: 'How the attachment should be displayed.' })
          .exactOptional(),
        size: z.int().meta({ description: 'Size of the attachment in bytes.' }).exactOptional(),
      }),
    )
    .meta({ description: 'Array of attachments.' })
    .exactOptional(),
})

export type GetReceivedEmailResponse = z.infer<typeof GetReceivedEmailResponseSchema>

export const ListReceivedEmailsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z
          .uuid()
          .meta({
            description: 'The ID of the received email.',
            examples: ['550e8400-e29b-41d4-a716-446655440000'],
          })
          .exactOptional(),
        to: z
          .array(z.string())
          .meta({
            description: 'The recipient email addresses.',
            examples: [['delivered@resend.dev']],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'The sender email address.', examples: ['sender@example.com'] })
          .exactOptional(),
        subject: z
          .string()
          .nullable()
          .meta({ description: 'The email subject.', examples: ['Hello World'] })
          .exactOptional(),
        message_id: z
          .string()
          .meta({
            description: 'The unique message ID from the email headers.',
            examples: ['<message-id@email.example.com>'],
          })
          .exactOptional(),
        bcc: z
          .array(z.string())
          .nullable()
          .meta({ description: 'The BCC recipients.' })
          .exactOptional(),
        cc: z
          .array(z.string())
          .nullable()
          .meta({ description: 'The CC recipients.' })
          .exactOptional(),
        reply_to: z
          .array(z.string())
          .nullable()
          .meta({ description: 'The reply-to addresses.' })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Timestamp when the email was received.',
            examples: ['2023-10-06T23:47:56.678Z'],
          })
          .exactOptional(),
        attachments: z
          .array(
            z.object({
              id: z.uuid().meta({ description: 'The ID of the attachment.' }).exactOptional(),
              filename: z
                .string()
                .nullable()
                .meta({ description: 'The filename of the attachment.' })
                .exactOptional(),
              content_type: z
                .string()
                .meta({ description: 'The MIME type of the attachment.' })
                .exactOptional(),
              content_id: z
                .string()
                .meta({ description: 'The content ID for inline attachments.' })
                .exactOptional(),
              content_disposition: z
                .enum(['inline', 'attachment'])
                .nullable()
                .meta({ description: 'How the attachment should be displayed.' })
                .exactOptional(),
              size: z
                .int()
                .meta({ description: 'Size of the attachment in bytes.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of attachments for this email.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing received email information.' })
    .exactOptional(),
})

export type ListReceivedEmailsResponse = z.infer<typeof ListReceivedEmailsResponseSchema>

export const CreateWebhookRequestSchema = z.object({
  endpoint: z
    .string()
    .meta({
      description: 'The URL where webhook events will be sent.',
      examples: ['https://webhook.example.com/handler'],
    }),
  events: z
    .array(z.string())
    .min(1)
    .meta({
      description: 'Array of event types to subscribe to.',
      examples: [['email.sent', 'email.delivered', 'email.bounced', 'email.suppressed']],
    }),
})

export type CreateWebhookRequest = z.infer<typeof CreateWebhookRequestSchema>

export const CreateWebhookResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['webhook'] })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the webhook.',
      examples: ['479e3145-dd38-476b-932c-529ceb705947'],
    })
    .exactOptional(),
  signing_secret: z
    .string()
    .meta({
      description: 'The secret key used to verify webhook payloads.',
      examples: ['whsec_...'],
    })
    .exactOptional(),
})

export type CreateWebhookResponse = z.infer<typeof CreateWebhookResponseSchema>

export const GetWebhookResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['webhook'] })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the webhook.',
      examples: ['479e3145-dd38-476b-932c-529ceb705947'],
    })
    .exactOptional(),
  endpoint: z
    .string()
    .meta({
      description: 'The URL where webhook events are sent.',
      examples: ['https://webhook.example.com/handler'],
    })
    .exactOptional(),
  events: z
    .array(z.string())
    .nullable()
    .meta({
      description: 'Array of event types subscribed to.',
      examples: [['email.sent', 'email.delivered']],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The status of the webhook.', examples: ['enabled'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the webhook was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  signing_secret: z
    .string()
    .meta({
      description: 'The secret key used to verify webhook payloads.',
      examples: ['whsec_...'],
    })
    .exactOptional(),
})

export type GetWebhookResponse = z.infer<typeof GetWebhookResponseSchema>

export const ListWebhooksResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z
          .uuid()
          .meta({
            description: 'The ID of the webhook.',
            examples: ['479e3145-dd38-476b-932c-529ceb705947'],
          })
          .exactOptional(),
        endpoint: z
          .string()
          .meta({
            description: 'The URL where webhook events are sent.',
            examples: ['https://webhook.example.com/handler'],
          })
          .exactOptional(),
        events: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Array of event types subscribed to.', examples: [['email.sent']] })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'The status of the webhook.', examples: ['enabled'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({
            description: 'Timestamp indicating when the webhook was created.',
            examples: ['2023-10-06 23:47:56.678+00'],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing webhook information.' })
    .exactOptional(),
})

export type ListWebhooksResponse = z.infer<typeof ListWebhooksResponseSchema>

export const UpdateWebhookRequestSchema = z.object({
  endpoint: z
    .string()
    .meta({
      description: 'The URL where webhook events will be sent.',
      examples: ['https://webhook.example.com/new-handler'],
    })
    .exactOptional(),
  events: z
    .array(z.string())
    .min(1)
    .meta({
      description: 'Array of event types to subscribe to.',
      examples: [['email.sent', 'email.delivered']],
    })
    .exactOptional(),
  status: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'The status of the webhook.', examples: ['enabled'] })
    .exactOptional(),
})

export type UpdateWebhookRequest = z.infer<typeof UpdateWebhookRequestSchema>

export const UpdateWebhookResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['webhook'] })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the updated webhook.',
      examples: ['479e3145-dd38-476b-932c-529ceb705947'],
    })
    .exactOptional(),
})

export type UpdateWebhookResponse = z.infer<typeof UpdateWebhookResponseSchema>

export const RotateWebhookSigningSecretResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['webhook'] })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the webhook.',
      examples: ['479e3145-dd38-476b-932c-529ceb705947'],
    })
    .exactOptional(),
  signing_secret: z
    .string()
    .meta({
      description: 'The new secret key used to verify webhook payloads.',
      examples: ['whsec_...'],
    })
    .exactOptional(),
})

export type RotateWebhookSigningSecretResponse = z.infer<
  typeof RotateWebhookSigningSecretResponseSchema
>

export const DeleteWebhookResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['webhook'] })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the deleted webhook.',
      examples: ['479e3145-dd38-476b-932c-529ceb705947'],
    })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the webhook was successfully deleted.',
      examples: [true],
    })
    .exactOptional(),
})

export type DeleteWebhookResponse = z.infer<typeof DeleteWebhookResponseSchema>

export const ListWebhookEventsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z
          .string()
          .meta({
            description: 'The ID of the webhook event.',
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The type of the event.', examples: ['email.sent'] })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Timestamp indicating when the event was created.',
            examples: ['2026-08-22T15:28:00.000Z'],
          })
          .exactOptional(),
        status: z
          .enum(['pending', 'attempting', 'success', 'failed'])
          .meta({
            description: 'The delivery status of the event for this webhook.',
            examples: ['success'],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing webhook event information.' })
    .exactOptional(),
})

export type ListWebhookEventsResponse = z.infer<typeof ListWebhookEventsResponseSchema>

export const GetWebhookEventResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['webhook_event'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The ID of the webhook event.',
      examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
    })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of the event.', examples: ['email.sent'] })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp indicating when the event was created.',
      examples: ['2026-08-22T15:28:00.000Z'],
    })
    .exactOptional(),
  status: z
    .enum(['pending', 'attempting', 'success', 'failed'])
    .meta({
      description: 'The delivery status of the event for this webhook.',
      examples: ['attempting'],
    })
    .exactOptional(),
  next_attempt_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Timestamp of the next scheduled delivery attempt, or null when none is scheduled. Always null once the event has succeeded or permanently failed.',
      examples: ['2026-08-22T15:33:00.000Z'],
    })
    .exactOptional(),
  payload: z
    .object({})
    .meta({
      description: 'The event payload sent to the webhook endpoint.',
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
    })
    .exactOptional(),
})

export type GetWebhookEventResponse = z.infer<typeof GetWebhookEventResponseSchema>

export const ListWebhookEventAttemptsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z
          .string()
          .meta({
            description: 'The ID of the webhook event attempt.',
            examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        http_status_code: z
          .int()
          .meta({
            description: 'The HTTP status code returned by the webhook endpoint.',
            examples: [200],
          })
          .exactOptional(),
        response: z
          .string()
          .meta({
            description: 'The response body returned by the webhook endpoint.',
            examples: ['{"ok":true}'],
          })
          .exactOptional(),
        sent_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Timestamp indicating when the attempt was sent.',
            examples: ['2026-08-22T15:33:12.000Z'],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing webhook event attempt information.' })
    .exactOptional(),
})

export type ListWebhookEventAttemptsResponse = z.infer<
  typeof ListWebhookEventAttemptsResponseSchema
>

export const ReplayWebhookEventResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['webhook_event'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The ID of the replayed webhook event.',
      examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
    })
    .exactOptional(),
})

export type ReplayWebhookEventResponse = z.infer<typeof ReplayWebhookEventResponseSchema>

export const TemplateVariableSchema = z.object({
  id: z.string().meta({ description: 'The ID of the template variable.' }).exactOptional(),
  key: z.string().meta({ description: 'The key of the variable.' }),
  type: z
    .enum(['string', 'number', 'boolean', 'object', 'list'])
    .meta({ description: 'The type of the variable.' }),
  fallback_value: z
    .xor([z.string(), z.number(), z.boolean(), z.object({}), z.array(z.any())])
    .meta({ description: 'The fallback value of the variable.' })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the variable was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the variable was last updated.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
})

export type TemplateVariable = z.infer<typeof TemplateVariableSchema>

export const TemplateVariableInputSchema = z.object({
  key: z.string().meta({ description: 'The key of the variable.' }),
  type: z
    .enum(['string', 'number', 'boolean', 'object', 'list'])
    .meta({ description: 'The type of the variable.' }),
  fallback_value: z
    .xor([z.string(), z.number(), z.boolean(), z.object({}), z.array(z.any())])
    .meta({ description: 'The fallback value of the variable.' })
    .exactOptional(),
})

export type TemplateVariableInput = z.infer<typeof TemplateVariableInputSchema>

export const TemplateSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The type of object.', examples: ['template'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the template.' }).exactOptional(),
  current_version_id: z
    .string()
    .meta({ description: 'The ID of the current version of the template.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the template.' }).exactOptional(),
  alias: z.string().meta({ description: 'The alias of the template.' }).exactOptional(),
  from: z
    .string()
    .meta({
      description:
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
    })
    .exactOptional(),
  subject: z.string().meta({ description: 'Email subject.' }).exactOptional(),
  reply_to: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Reply-to email addresses.' })
    .exactOptional(),
  html: z.string().meta({ description: 'The HTML version of the template.' }).exactOptional(),
  text: z.string().meta({ description: 'The plain text version of the template.' }).exactOptional(),
  variables: z.array(TemplateVariableSchema).exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the template was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the template was last updated.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  status: z
    .enum(['draft', 'published'])
    .meta({ description: 'The publication status of the template.' })
    .exactOptional(),
  published_at: z
    .string()
    .nullable()
    .meta({
      description: 'Timestamp indicating when the template was published.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  has_unpublished_versions: z
    .boolean()
    .meta({ description: 'Indicates whether the template has unpublished versions.' })
    .exactOptional(),
})

export type Template = z.infer<typeof TemplateSchema>

export const TemplateListItemSchema = z.object({
  id: z.string().meta({ description: 'The ID of the template.' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the template.' }).exactOptional(),
  status: z
    .enum(['draft', 'published'])
    .meta({ description: 'The publication status of the template.' })
    .exactOptional(),
  published_at: z
    .string()
    .nullable()
    .meta({
      description: 'Timestamp indicating when the template was published.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the template was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the template was last updated.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  alias: z.string().meta({ description: 'The alias of the template.' }).exactOptional(),
})

export type TemplateListItem = z.infer<typeof TemplateListItemSchema>

export const CreateTemplateRequestSchema = z.object({
  name: z.string().meta({ description: 'The name of the template.' }),
  alias: z.string().meta({ description: 'The alias of the template.' }).exactOptional(),
  from: z
    .string()
    .meta({
      description:
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
    })
    .exactOptional(),
  subject: z.string().meta({ description: 'Email subject.' }).exactOptional(),
  reply_to: z.array(z.string()).meta({ description: 'Reply-to email addresses.' }).exactOptional(),
  html: z.string().meta({ description: 'The HTML version of the template.' }),
  text: z.string().meta({ description: 'The plain text version of the template.' }).exactOptional(),
  variables: z.array(TemplateVariableInputSchema).exactOptional(),
})

export type CreateTemplateRequest = z.infer<typeof CreateTemplateRequestSchema>

export const CreateTemplateResponseSuccessSchema = z.object({
  id: z.string().meta({ description: 'The ID of the template.' }).exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type of the response.', examples: ['template'] })
    .exactOptional(),
})

export type CreateTemplateResponseSuccess = z.infer<typeof CreateTemplateResponseSuccessSchema>

export const ListTemplatesResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  data: z
    .array(TemplateListItemSchema)
    .meta({ description: 'Array containing templates information.' })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more templates to retrieve.' })
    .exactOptional(),
})

export type ListTemplatesResponseSuccess = z.infer<typeof ListTemplatesResponseSuccessSchema>

export const UpdateTemplateOptionsSchema = z.object({
  name: z.string().meta({ description: 'The name of the template.' }).exactOptional(),
  alias: z.string().meta({ description: 'The alias of the template.' }).exactOptional(),
  from: z
    .string()
    .meta({
      description:
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
    })
    .exactOptional(),
  subject: z.string().meta({ description: 'Email subject.' }).exactOptional(),
  reply_to: z.array(z.string()).meta({ description: 'Reply-to email addresses.' }).exactOptional(),
  html: z.string().meta({ description: 'The HTML version of the template.' }).exactOptional(),
  text: z.string().meta({ description: 'The plain text version of the template.' }).exactOptional(),
  variables: z.array(TemplateVariableInputSchema).exactOptional(),
})

export type UpdateTemplateOptions = z.infer<typeof UpdateTemplateOptionsSchema>

export const UpdateTemplateResponseSuccessSchema = z.object({
  id: z.string().meta({ description: 'The ID of the template.' }).exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type of the response.', examples: ['template'] })
    .exactOptional(),
})

export type UpdateTemplateResponseSuccess = z.infer<typeof UpdateTemplateResponseSuccessSchema>

export const RemoveTemplateResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['template'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the template.' }).exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the template was successfully deleted.',
      examples: [true],
    })
    .exactOptional(),
})

export type RemoveTemplateResponseSuccess = z.infer<typeof RemoveTemplateResponseSuccessSchema>

export const PublishTemplateResponseSuccessSchema = z.object({
  id: z.string().meta({ description: 'The ID of the template.' }).exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type of the response.', examples: ['template'] })
    .exactOptional(),
})

export type PublishTemplateResponseSuccess = z.infer<typeof PublishTemplateResponseSuccessSchema>

export const DuplicateTemplateResponseSuccessSchema = z.object({
  id: z.string().meta({ description: 'The ID of the duplicated template.' }).exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type of the response.', examples: ['template'] })
    .exactOptional(),
})

export type DuplicateTemplateResponseSuccess = z.infer<
  typeof DuplicateTemplateResponseSuccessSchema
>

export const CreateSegmentOptionsSchema = z.object({
  name: z.string().meta({ description: 'The name of the segment.' }),
  audience_id: z
    .string()
    .meta({ description: 'The ID of the audience this segment belongs to.', deprecated: true })
    .exactOptional(),
  filter: z.object({}).meta({ description: 'Filter conditions for the segment.' }).exactOptional(),
})

export type CreateSegmentOptions = z.infer<typeof CreateSegmentOptionsSchema>

export const CreateSegmentResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the segment.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type of the response.', examples: ['segment'] })
    .exactOptional(),
})

export type CreateSegmentResponseSuccess = z.infer<typeof CreateSegmentResponseSuccessSchema>

export const GetSegmentResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the segment.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['segment'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the segment.', examples: ['Active Users'] })
    .exactOptional(),
  audience_id: z
    .string()
    .meta({ description: 'The ID of the audience this segment belongs to.', deprecated: true })
    .exactOptional(),
  filter: z.object({}).meta({ description: 'Filter conditions for the segment.' }).exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the segment was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
})

export type GetSegmentResponseSuccess = z.infer<typeof GetSegmentResponseSuccessSchema>

export const UpdateSegmentOptionsSchema = z.object({
  name: z.string().meta({ description: 'The name of the segment.' }),
})

export type UpdateSegmentOptions = z.infer<typeof UpdateSegmentOptionsSchema>

export const UpdateSegmentResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the segment.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['segment'] })
    .exactOptional(),
})

export type UpdateSegmentResponseSuccess = z.infer<typeof UpdateSegmentResponseSuccessSchema>

export const ListSegmentsResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.' })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Unique identifier for the segment.' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the segment.' }).exactOptional(),
        audience_id: z
          .string()
          .meta({
            description: 'The ID of the audience this segment belongs to.',
            deprecated: true,
          })
          .exactOptional(),
        created_at: z
          .string()
          .meta({
            description: 'Timestamp indicating when the segment was created.',
            examples: ['2023-10-06 23:47:56.678+00'],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing segment information.' })
    .exactOptional(),
})

export type ListSegmentsResponseSuccess = z.infer<typeof ListSegmentsResponseSuccessSchema>

export const RemoveSegmentResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the segment.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['segment'] })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the segment was successfully deleted.',
      examples: [true],
    })
    .exactOptional(),
})

export type RemoveSegmentResponseSuccess = z.infer<typeof RemoveSegmentResponseSuccessSchema>

export const CreateTopicOptionsSchema = z.object({
  name: z.string().max(50).meta({ description: 'The name of the topic. Max 50 characters.' }),
  default_subscription: z
    .enum(['opt_in', 'opt_out'])
    .meta({
      description:
        'The default subscription status for the topic. Cannot be changed after creation.',
    }),
  description: z
    .string()
    .max(200)
    .meta({ description: 'A description of the topic. Max 200 characters.' })
    .exactOptional(),
  visibility: z
    .enum(['public', 'private'])
    .default('private')
    .meta({
      description:
        'The visibility of the topic. Public topics are visible to all contacts on the unsubscribe page. Private topics are only visible to opted-in contacts.',
    })
    .exactOptional(),
})

export type CreateTopicOptions = z.infer<typeof CreateTopicOptionsSchema>

export const CreateTopicResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the topic.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type of the response.', examples: ['topic'] })
    .exactOptional(),
})

export type CreateTopicResponseSuccess = z.infer<typeof CreateTopicResponseSuccessSchema>

export const GetTopicResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the topic.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['topic'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the topic.', examples: ['Newsletter'] })
    .exactOptional(),
  description: z.string().meta({ description: 'A description of the topic.' }).exactOptional(),
  default_subscription: z
    .enum(['opt_in', 'opt_out'])
    .meta({ description: 'The default subscription status for the topic.' })
    .exactOptional(),
  visibility: z
    .enum(['public', 'private'])
    .meta({ description: 'The visibility of the topic.' })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the topic was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
})

export type GetTopicResponseSuccess = z.infer<typeof GetTopicResponseSuccessSchema>

export const ListTopicsResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.' })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Unique identifier for the topic.' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the topic.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the topic.' })
          .exactOptional(),
        default_subscription: z
          .enum(['opt_in', 'opt_out'])
          .meta({ description: 'The default subscription status for the topic.' })
          .exactOptional(),
        visibility: z
          .enum(['public', 'private'])
          .meta({ description: 'The visibility of the topic.' })
          .exactOptional(),
        created_at: z
          .string()
          .meta({
            description: 'Timestamp indicating when the topic was created.',
            examples: ['2023-10-06 23:47:56.678+00'],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing topic information.' })
    .exactOptional(),
})

export type ListTopicsResponseSuccess = z.infer<typeof ListTopicsResponseSuccessSchema>

export const UpdateTopicOptionsSchema = z.object({
  name: z
    .string()
    .max(50)
    .meta({ description: 'The name of the topic. Max 50 characters.' })
    .exactOptional(),
  description: z
    .string()
    .max(200)
    .meta({ description: 'A description of the topic. Max 200 characters.' })
    .exactOptional(),
  visibility: z
    .enum(['public', 'private'])
    .meta({ description: 'The visibility of the topic.' })
    .exactOptional(),
})

export type UpdateTopicOptions = z.infer<typeof UpdateTopicOptionsSchema>

export const UpdateTopicResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the topic.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['topic'] })
    .exactOptional(),
})

export type UpdateTopicResponseSuccess = z.infer<typeof UpdateTopicResponseSuccessSchema>

export const RemoveTopicResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the topic.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['topic'] })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the topic was successfully deleted.',
      examples: [true],
    })
    .exactOptional(),
})

export type RemoveTopicResponseSuccess = z.infer<typeof RemoveTopicResponseSuccessSchema>

export const CreateContactPropertyOptionsSchema = z.object({
  key: z
    .string()
    .meta({
      description:
        'The property key. Max length is 50 characters. Only alphanumeric characters and underscores are allowed.',
    }),
  type: z.enum(['string', 'number']).meta({ description: 'The property type.' }),
  fallback_value: z
    .xor([z.string(), z.number()])
    .meta({
      description:
        'The default value to use when the property is not set for a contact. Must match the type specified in the type field.',
    })
    .exactOptional(),
})

export type CreateContactPropertyOptions = z.infer<typeof CreateContactPropertyOptionsSchema>

export const CreateContactPropertyResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the contact property.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type of the response.', examples: ['contact_property'] })
    .exactOptional(),
})

export type CreateContactPropertyResponseSuccess = z.infer<
  typeof CreateContactPropertyResponseSuccessSchema
>

export const GetContactPropertyResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['contact_property'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The ID of the contact property.',
      examples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'],
    })
    .exactOptional(),
  key: z
    .string()
    .meta({ description: 'The property key.', examples: ['company_name'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'The property type.', examples: ['string'] })
    .exactOptional(),
  fallback_value: z
    .xor([z.string(), z.number()])
    .meta({
      description: 'The default value when the property is not set for a contact.',
      examples: ['Acme Corp'],
    })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the contact property was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
})

export type GetContactPropertyResponseSuccess = z.infer<
  typeof GetContactPropertyResponseSuccessSchema
>

export const ListContactPropertiesResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.' })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z
          .string()
          .meta({ description: 'Unique identifier for the contact property.' })
          .exactOptional(),
        key: z.string().meta({ description: 'The property key.' }).exactOptional(),
        type: z.string().meta({ description: 'The property type.' }).exactOptional(),
        fallback_value: z
          .xor([z.string(), z.number()])
          .meta({ description: 'The default value when the property is not set for a contact.' })
          .exactOptional(),
        created_at: z
          .string()
          .meta({
            description: 'Timestamp indicating when the contact property was created.',
            examples: ['2023-10-06 23:47:56.678+00'],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing contact property information.' })
    .exactOptional(),
})

export type ListContactPropertiesResponseSuccess = z.infer<
  typeof ListContactPropertiesResponseSuccessSchema
>

export const UpdateContactPropertyOptionsSchema = z.object({
  fallback_value: z
    .xor([z.string(), z.number()])
    .meta({
      description:
        'The default value to use when the property is not set for a contact. Must match the type of the property.',
    })
    .exactOptional(),
})

export type UpdateContactPropertyOptions = z.infer<typeof UpdateContactPropertyOptionsSchema>

export const UpdateContactPropertyResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the contact property.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['contact_property'] })
    .exactOptional(),
})

export type UpdateContactPropertyResponseSuccess = z.infer<
  typeof UpdateContactPropertyResponseSuccessSchema
>

export const RemoveContactPropertyResponseSuccessSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the contact property.',
      examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['contact_property'] })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the contact property was successfully deleted.',
      examples: [true],
    })
    .exactOptional(),
})

export type RemoveContactPropertyResponseSuccess = z.infer<
  typeof RemoveContactPropertyResponseSuccessSchema
>

export const AddContactToSegmentResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['contact_segment'] })
    .exactOptional(),
  contact_id: z.string().meta({ description: 'The ID of the contact.' }).exactOptional(),
  segment_id: z.string().meta({ description: 'The ID of the segment.' }).exactOptional(),
})

export type AddContactToSegmentResponseSuccess = z.infer<
  typeof AddContactToSegmentResponseSuccessSchema
>

export const ListContactSegmentsResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.' })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Unique identifier for the segment.' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the segment.' }).exactOptional(),
        created_at: z
          .string()
          .meta({
            description: 'Timestamp indicating when the contact was added to the segment.',
            examples: ['2023-10-06 23:47:56.678+00'],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing segment information for this contact.' })
    .exactOptional(),
})

export type ListContactSegmentsResponseSuccess = z.infer<
  typeof ListContactSegmentsResponseSuccessSchema
>

export const RemoveContactFromSegmentResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['contact_segment'] })
    .exactOptional(),
  contact_id: z.string().meta({ description: 'The ID of the contact.' }).exactOptional(),
  segment_id: z.string().meta({ description: 'The ID of the segment.' }).exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the contact was successfully removed from the segment.',
      examples: [true],
    })
    .exactOptional(),
})

export type RemoveContactFromSegmentResponseSuccess = z.infer<
  typeof RemoveContactFromSegmentResponseSuccessSchema
>

export const GetContactTopicsResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.' })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Unique identifier for the topic.' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the topic.' }).exactOptional(),
        description: z.string().meta({ description: 'Description of the topic.' }).exactOptional(),
        subscription: z
          .enum(['opt_in', 'opt_out'])
          .meta({ description: 'The subscription status for this topic.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing topic subscriptions for this contact.' })
    .exactOptional(),
})

export type GetContactTopicsResponseSuccess = z.infer<typeof GetContactTopicsResponseSuccessSchema>

export const UpdateContactTopicsOptionsSchema = z.object({
  topics: z.array(
    z.object({
      id: z.string().meta({ description: 'The ID of the topic.' }).exactOptional(),
      subscription: z
        .enum(['opt_in', 'opt_out'])
        .meta({ description: 'The subscription status (opt_in or opt_out).' })
        .exactOptional(),
    }),
  ),
})

export type UpdateContactTopicsOptions = z.infer<typeof UpdateContactTopicsOptionsSchema>

export const UpdateContactTopicsResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The object type.', examples: ['contact_topics'] })
    .exactOptional(),
  contact_id: z.string().meta({ description: 'The ID of the contact.' }).exactOptional(),
  topics: z
    .array(
      z.object({
        id: z.string().meta({ description: 'The ID of the topic.' }).exactOptional(),
        subscription: z
          .enum(['opt_in', 'opt_out'])
          .meta({ description: 'The subscription status.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array of updated topic subscriptions.' })
    .exactOptional(),
})

export type UpdateContactTopicsResponseSuccess = z.infer<
  typeof UpdateContactTopicsResponseSuccessSchema
>

export const LogSummarySchema = z.object({
  id: z.uuid().meta({ description: 'The log ID.' }).exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date the log was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  endpoint: z.string().meta({ description: 'The API endpoint that was called.' }).exactOptional(),
  method: z
    .enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'])
    .meta({ description: 'The HTTP method used.' })
    .exactOptional(),
  response_status: z
    .int()
    .meta({ description: 'The HTTP status code of the response.' })
    .exactOptional(),
  user_agent: z
    .string()
    .nullable()
    .meta({ description: 'The user agent of the request.' })
    .exactOptional(),
})

export type LogSummary = z.infer<typeof LogSummarySchema>

export const LogSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['log'] })
    .exactOptional(),
  id: z.uuid().meta({ description: 'The log ID.' }).exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date the log was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  endpoint: z.string().meta({ description: 'The API endpoint that was called.' }).exactOptional(),
  method: z
    .enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'])
    .meta({ description: 'The HTTP method used.' })
    .exactOptional(),
  response_status: z
    .int()
    .meta({ description: 'The HTTP status code of the response.' })
    .exactOptional(),
  user_agent: z
    .string()
    .nullable()
    .meta({ description: 'The user agent of the request.' })
    .exactOptional(),
  request_body: z
    .object({})
    .nullable()
    .meta({ description: 'The request body sent to the API.' })
    .exactOptional(),
  response_body: z
    .object({})
    .nullable()
    .meta({ description: 'The response body returned by the API.' })
    .exactOptional(),
})

export type Log = z.infer<typeof LogSchema>

export const ListLogsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(LogSummarySchema)
    .meta({ description: 'Array containing log information.' })
    .exactOptional(),
})

export type ListLogsResponse = z.infer<typeof ListLogsResponseSchema>

export const AutomationStepSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'A unique key for this step within the automation graph.' }),
    type: z
      .enum([
        'trigger',
        'send_email',
        'delay',
        'wait_for_event',
        'condition',
        'contact_update',
        'contact_delete',
        'add_to_segment',
      ])
      .meta({ description: 'The type of automation step.' }),
    config: z
      .object({})
      .meta({
        description:
          'Configuration for the step. Shape depends on `type`: - **trigger**: `{ event_name: string }` - **send_email**: `{ template: { id: string, variables?: object }, subject?: string, from?: string, reply_to?: string, topic_id?: string }` - **delay**: `{ duration: string }` — a human-readable duration (e.g. `"30 minutes"`) - **wait_for_event**: `{ event_name: string, timeout?: string, filter_rule?: object }` — `timeout` is a human-readable duration (e.g. `"1 hour"`) - **condition**: A rule tree with `type` (`rule`, `and`, `or`), `field`, `operator`, and `value` - **contact_update**: `{ first_name?: string|object, last_name?: string|object, unsubscribed?: boolean|object, properties?: object }` - **contact_delete**: `{}` - **add_to_segment**: `{ segment_id: string }`\n',
      }),
  })
  .meta({
    description:
      'A step in an automation workflow. The `config` object varies based on the step `type`.',
  })

export type AutomationStep = z.infer<typeof AutomationStepSchema>

export const AutomationStepResponseSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The unique key of this step within the automation graph.' })
      .exactOptional(),
    type: z
      .enum([
        'trigger',
        'send_email',
        'delay',
        'wait_for_event',
        'condition',
        'contact_update',
        'contact_delete',
        'add_to_segment',
      ])
      .meta({ description: 'The type of automation step.' })
      .exactOptional(),
    config: z
      .object({})
      .meta({
        description:
          'Configuration for the step. Shape depends on `type`. For `delay` steps, config contains `{ duration: string }` with a human-readable duration (e.g. `"30 minutes"`). For `wait_for_event` steps, config contains `{ event_name: string, timeout?: string, filter_rule?: object }` where `timeout` is a human-readable duration.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'A step as returned when retrieving an automation.' })

export type AutomationStepResponse = z.infer<typeof AutomationStepResponseSchema>

export const AutomationConnectionSchema = z
  .object({
    from: z.string().meta({ description: 'The `key` of the source step.' }),
    to: z.string().meta({ description: 'The `key` of the target step.' }),
    type: z
      .enum(['default', 'condition_met', 'condition_not_met', 'timeout', 'event_received'])
      .default('default')
      .meta({ description: 'The type of connection. Defaults to `default`.' })
      .exactOptional(),
  })
  .meta({ description: 'A connection between two steps in the automation graph.' })

export type AutomationConnection = z.infer<typeof AutomationConnectionSchema>

export const CreateAutomationRequestSchema = z.object({
  name: z.string().min(1).meta({ description: 'The name of the automation.' }),
  status: z
    .enum(['enabled', 'disabled'])
    .default('disabled')
    .meta({ description: 'The initial status of the automation. Defaults to `disabled`.' })
    .exactOptional(),
  steps: z
    .array(AutomationStepSchema)
    .min(1)
    .max(150)
    .meta({
      description:
        'The steps that compose the automation workflow. Must include at least one `trigger` step.',
    }),
  connections: z
    .array(AutomationConnectionSchema)
    .meta({ description: 'The connections between steps in the automation graph.' }),
})

export type CreateAutomationRequest = z.infer<typeof CreateAutomationRequestSchema>

export const CreateAutomationResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['automation'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the created automation.' }).exactOptional(),
})

export type CreateAutomationResponse = z.infer<typeof CreateAutomationResponseSchema>

export const AutomationSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['automation'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the automation.' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the automation.' }).exactOptional(),
  status: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'The current status of the automation.' })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the automation was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({
      description: 'The date and time the automation was last updated.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  steps: z
    .array(AutomationStepResponseSchema)
    .meta({ description: 'The steps in the active version of the automation.' })
    .exactOptional(),
  connections: z
    .array(AutomationConnectionSchema)
    .meta({ description: 'The connections between steps in the active version of the automation.' })
    .exactOptional(),
})

export type Automation = z.infer<typeof AutomationSchema>

export const AutomationListItemSchema = z.object({
  id: z.string().meta({ description: 'The ID of the automation.' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the automation.' }).exactOptional(),
  status: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'The current status of the automation.' })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the automation was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({
      description: 'The date and time the automation was last updated.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
})

export type AutomationListItem = z.infer<typeof AutomationListItemSchema>

export const ListAutomationsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.' })
    .exactOptional(),
  data: z
    .array(AutomationListItemSchema)
    .meta({ description: 'Array of automations.' })
    .exactOptional(),
})

export type ListAutomationsResponse = z.infer<typeof ListAutomationsResponseSchema>

export const PatchAutomationRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: 'The name of the automation.' }).exactOptional(),
    status: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'The status of the automation.' })
      .exactOptional(),
    steps: z
      .array(AutomationStepSchema)
      .min(1)
      .max(150)
      .meta({
        description:
          'The steps that compose the automation workflow. Must be provided together with `connections`.',
      })
      .exactOptional(),
    connections: z
      .array(AutomationConnectionSchema)
      .meta({
        description:
          'The connections between steps in the automation graph. Must be provided together with `steps`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'At least one of `name`, `status`, or `steps` and `connections` must be provided. When updating the workflow graph, both `steps` and `connections` must be provided together.\n',
  })

export type PatchAutomationRequest = z.infer<typeof PatchAutomationRequestSchema>

export const PatchAutomationResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['automation'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the updated automation.' }).exactOptional(),
})

export type PatchAutomationResponse = z.infer<typeof PatchAutomationResponseSchema>

export const DeleteAutomationResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['automation'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the deleted automation.' }).exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the automation was successfully deleted.',
      examples: [true],
    })
    .exactOptional(),
})

export type DeleteAutomationResponse = z.infer<typeof DeleteAutomationResponseSchema>

export const DuplicateAutomationResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['automation'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the duplicated automation.' }).exactOptional(),
})

export type DuplicateAutomationResponse = z.infer<typeof DuplicateAutomationResponseSchema>

export const StopAutomationResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['automation'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the stopped automation.' }).exactOptional(),
  status: z
    .string()
    .meta({ description: 'The status of the automation after stopping.', examples: ['disabled'] })
    .exactOptional(),
})

export type StopAutomationResponse = z.infer<typeof StopAutomationResponseSchema>

export const CancelAutomationRunResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['automation_run'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the cancelled automation run.' }).exactOptional(),
  status: z
    .string()
    .meta({
      description: 'The status of the automation run after cancelling.',
      examples: ['cancelled'],
    })
    .exactOptional(),
})

export type CancelAutomationRunResponse = z.infer<typeof CancelAutomationRunResponseSchema>

export const AutomationRunStepSchema = z
  .object({
    key: z.string().meta({ description: 'The key of the automation step.' }).exactOptional(),
    type: z
      .enum([
        'trigger',
        'send_email',
        'delay',
        'wait_for_event',
        'condition',
        'contact_update',
        'contact_delete',
        'add_to_segment',
      ])
      .meta({ description: 'The type of automation step.' })
      .exactOptional(),
    status: z.string().meta({ description: 'The execution status of this step.' }).exactOptional(),
    started_at: z
      .string()
      .nullable()
      .meta({
        description: 'The date and time the step started executing.',
        examples: ['2023-10-06 23:47:56.678+00'],
      })
      .exactOptional(),
    completed_at: z
      .string()
      .nullable()
      .meta({
        description: 'The date and time the step completed executing.',
        examples: ['2023-10-06 23:47:56.678+00'],
      })
      .exactOptional(),
    output: z
      .object({})
      .nullable()
      .meta({ description: 'The output produced by the step, if any.' })
      .exactOptional(),
    error: z
      .object({})
      .nullable()
      .meta({ description: 'The error produced by the step, if any.' })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'The date and time the step record was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A step execution within an automation run.' })

export type AutomationRunStep = z.infer<typeof AutomationRunStepSchema>

export const AutomationRunSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['automation_run'] })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the automation run.' }).exactOptional(),
  status: z
    .enum(['running', 'completed', 'failed', 'cancelled', 'quota_exceeded', 'skipped'])
    .meta({
      description:
        'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
    })
    .exactOptional(),
  status_reason: z
    .string()
    .meta({
      description:
        "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
      examples: ['missing_variable'],
    })
    .exactOptional(),
  started_at: z
    .string()
    .nullable()
    .meta({
      description: 'The date and time the run started.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  completed_at: z
    .string()
    .nullable()
    .meta({
      description: 'The date and time the run completed.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the run was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  steps: z
    .array(AutomationRunStepSchema)
    .meta({ description: 'The steps executed in this run, sorted in graph order.' })
    .exactOptional(),
})

export type AutomationRun = z.infer<typeof AutomationRunSchema>

export const AutomationRunListItemSchema = z.object({
  id: z.string().meta({ description: 'The ID of the automation run.' }).exactOptional(),
  status: z
    .enum(['running', 'completed', 'failed', 'cancelled', 'quota_exceeded', 'skipped'])
    .meta({
      description:
        'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
    })
    .exactOptional(),
  status_reason: z
    .string()
    .meta({
      description:
        "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
      examples: ['missing_variable'],
    })
    .exactOptional(),
  started_at: z
    .string()
    .nullable()
    .meta({
      description: 'The date and time the run started.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  completed_at: z
    .string()
    .nullable()
    .meta({
      description: 'The date and time the run completed.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the run was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
})

export type AutomationRunListItem = z.infer<typeof AutomationRunListItemSchema>

export const ListAutomationRunsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.' })
    .exactOptional(),
  data: z
    .array(AutomationRunListItemSchema)
    .meta({ description: 'Array of automation runs.' })
    .exactOptional(),
})

export type ListAutomationRunsResponse = z.infer<typeof ListAutomationRunsResponseSchema>

export const EventSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['event'] })
    .exactOptional(),
  id: z.uuid().meta({ description: 'The event ID.' }).exactOptional(),
  name: z.string().meta({ description: 'The event name.' }).exactOptional(),
  schema: z
    .object({})
    .nullable()
    .meta({
      description:
        'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the event was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  updated_at: z
    .string()
    .nullable()
    .meta({
      description: 'The date and time the event was last updated.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
})

export type Event = z.infer<typeof EventSchema>

export const EventSummarySchema = z.object({
  id: z.uuid().meta({ description: 'The event ID.' }).exactOptional(),
  name: z.string().meta({ description: 'The event name.' }).exactOptional(),
  schema: z
    .object({})
    .nullable()
    .meta({
      description:
        'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'The date and time the event was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
  updated_at: z
    .string()
    .nullable()
    .meta({
      description: 'The date and time the event was last updated.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
})

export type EventSummary = z.infer<typeof EventSummarySchema>

export const CreateEventRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'The name of the event. Cannot start with the reserved `resend:` prefix.',
    }),
  schema: z
    .object({})
    .nullable()
    .meta({
      description:
        'An optional flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    })
    .exactOptional(),
})

export type CreateEventRequest = z.infer<typeof CreateEventRequestSchema>

export const CreateEventResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['event'] })
    .exactOptional(),
  id: z.uuid().meta({ description: 'The ID of the created event.' }).exactOptional(),
})

export type CreateEventResponse = z.infer<typeof CreateEventResponseSchema>

export const ListEventsResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] })
    .exactOptional(),
  data: z
    .array(EventSummarySchema)
    .meta({ description: 'Array containing event information.' })
    .exactOptional(),
})

export type ListEventsResponse = z.infer<typeof ListEventsResponseSchema>

export const UpdateEventRequestSchema = z.object({
  schema: z
    .object({})
    .nullable()
    .meta({
      description:
        'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    }),
})

export type UpdateEventRequest = z.infer<typeof UpdateEventRequestSchema>

export const UpdateEventResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['event'] })
    .exactOptional(),
  id: z.uuid().meta({ description: 'The ID of the updated event.' }).exactOptional(),
})

export type UpdateEventResponse = z.infer<typeof UpdateEventResponseSchema>

export const RemoveEventResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['event'] })
    .exactOptional(),
  id: z.uuid().meta({ description: 'The ID of the deleted event.' }).exactOptional(),
  deleted: z
    .boolean()
    .meta({ description: 'Indicates whether the event was deleted.', examples: [true] })
    .exactOptional(),
})

export type RemoveEventResponse = z.infer<typeof RemoveEventResponseSchema>

export const SendEventRequestSchema = z.object({
  event: z.string().meta({ description: 'The name of the event to send.' }),
  contact_id: z
    .uuid()
    .meta({
      description:
        'The ID of the contact to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
    })
    .exactOptional(),
  email: z
    .email()
    .meta({
      description:
        'The email address to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
    })
    .exactOptional(),
  payload: z
    .any()
    .meta({ description: 'An optional payload of key/value pairs to include with the event.' })
    .exactOptional(),
})

export type SendEventRequest = z.infer<typeof SendEventRequestSchema>

export const SendEventResponseSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['event'] })
    .exactOptional(),
  event: z.string().meta({ description: 'The name of the event that was sent.' }).exactOptional(),
})

export type SendEventResponse = z.infer<typeof SendEventResponseSchema>

export const WebhookEventBounceSchema = z.object({
  diagnosticCode: z
    .array(z.string())
    .meta({
      description:
        'Array of SMTP diagnostic responses from the receiving server, one entry per recipient (e.g., `smtp; 550 5.1.1 user unknown`).',
    }),
  message: z
    .string()
    .meta({ description: 'Detailed bounce message describing why the email bounced.' }),
  subType: z
    .enum([
      'Undetermined',
      'General',
      'NoEmail',
      'MailboxFull',
      'MessageTooLarge',
      'ContentRejected',
      'AttachmentRejected',
    ])
    .meta({ description: 'Bounce sub-type.' }),
  type: z.enum(['Undetermined', 'Transient', 'Permanent']).meta({ description: 'Bounce type.' }),
})

export type WebhookEventBounce = z.infer<typeof WebhookEventBounceSchema>

export const WebhookEventClickSchema = z.object({
  ipAddress: z.string().meta({ description: 'IP address of the user who clicked the link.' }),
  link: z.string().meta({ description: 'The URL that was clicked.' }),
  timestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the click occurred.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  userAgent: z
    .string()
    .meta({ description: 'User agent string of the browser that clicked the link.' }),
})

export type WebhookEventClick = z.infer<typeof WebhookEventClickSchema>

export const WebhookEventFailedSchema = z.object({
  reason: z
    .string()
    .meta({ description: 'Reason for the email failure (e.g., `reached_daily_quota`).' }),
})

export type WebhookEventFailed = z.infer<typeof WebhookEventFailedSchema>

export const WebhookEventSuppressedSchema = z.object({
  diagnosticCode: z
    .array(z.string())
    .meta({
      description:
        'Array of SMTP diagnostic responses from the receiving server, one entry per recipient.',
    }),
  message: z
    .string()
    .meta({ description: 'Detailed suppression message describing why the email was suppressed.' }),
  reason: z
    .enum(['previous_bounce', 'previous_complaint'])
    .meta({ description: 'Reason the address is suppressed.' }),
  type: z
    .enum(['Suppressed', 'OnAccountSuppressionList'])
    .meta({ description: 'Suppression type.' }),
})

export type WebhookEventSuppressed = z.infer<typeof WebhookEventSuppressedSchema>

export const WebhookEventAttachmentSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for the attachment.' }),
  filename: z.string().meta({ description: 'The filename of the attachment.' }).exactOptional(),
  content_type: z
    .string()
    .meta({ description: 'The MIME type of the attachment.' })
    .exactOptional(),
  content_disposition: z
    .string()
    .meta({ description: 'The content disposition (e.g., `inline` or `attachment`).' })
    .exactOptional(),
  content_id: z
    .string()
    .meta({ description: 'Content-ID header used for referencing inline images.' })
    .exactOptional(),
})

export type WebhookEventAttachment = z.infer<typeof WebhookEventAttachmentSchema>

export const WebhookDomainRecordSchema = z.object({
  record: z
    .enum(['SPF', 'DKIM', 'Receiving MX', 'Tracking', 'TrackingCAA'])
    .meta({
      description:
        'The purpose of the DNS record (SPF and DKIM for sending; Receiving MX for inbound emails; Tracking and TrackingCAA for click and open tracking).',
    }),
  name: z.string().meta({ description: 'DNS record name or subdomain.' }),
  value: z.string().meta({ description: 'DNS record value to be set.' }),
  type: z.enum(['MX', 'TXT', 'CNAME', 'CAA']).meta({ description: 'DNS record type.' }),
  ttl: z.string().meta({ description: 'Time to live for the DNS record (e.g., `Auto`, `60`).' }),
  status: z
    .enum(['pending', 'verified', 'failed', 'temporary_failure', 'not_started'])
    .meta({ description: 'Verification status of this specific record.' }),
  priority: z
    .int()
    .meta({ description: 'Priority value (only applicable for MX records).' })
    .exactOptional(),
})

export type WebhookDomainRecord = z.infer<typeof WebhookDomainRecordSchema>

export const OutboundEmailEventDataSchema = z.object({
  email_id: z.string().meta({ description: 'Unique identifier for the email.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the email was created.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  from: z
    .string()
    .meta({
      description: 'Sender email address and name in the format `Name <email@domain.com>`.',
    }),
  to: z.array(z.string()).meta({ description: 'Array of impacted recipient email addresses.' }),
  subject: z.string().meta({ description: 'Email subject line.' }),
  broadcast_id: z
    .string()
    .meta({ description: 'Unique identifier for the broadcast campaign, if applicable.' })
    .exactOptional(),
  template_id: z
    .string()
    .meta({ description: 'Unique identifier for the template used, if applicable.' })
    .exactOptional(),
  tags: z
    .record(z.string(), z.string())
    .meta({ description: 'Tag key-value pairs associated with the email.' })
    .exactOptional(),
  headers: z
    .array(z.object({ name: z.string(), value: z.string() }))
    .meta({
      description:
        'Custom headers included with the email (omitted when no custom headers are set).',
    })
    .exactOptional(),
})

export type OutboundEmailEventData = z.infer<typeof OutboundEmailEventDataSchema>

export const EmailBouncedEventDataSchema = z.intersection(
  OutboundEmailEventDataSchema,
  z.object({ bounce: WebhookEventBounceSchema }),
)

export type EmailBouncedEventData = z.infer<typeof EmailBouncedEventDataSchema>

export const EmailClickedEventDataSchema = z.intersection(
  OutboundEmailEventDataSchema,
  z.object({ click: WebhookEventClickSchema }),
)

export type EmailClickedEventData = z.infer<typeof EmailClickedEventDataSchema>

export const EmailFailedEventDataSchema = z.intersection(
  OutboundEmailEventDataSchema,
  z.object({ failed: WebhookEventFailedSchema }),
)

export type EmailFailedEventData = z.infer<typeof EmailFailedEventDataSchema>

export const EmailSuppressedEventDataSchema = z.intersection(
  OutboundEmailEventDataSchema,
  z.object({ suppressed: WebhookEventSuppressedSchema }),
)

export type EmailSuppressedEventData = z.infer<typeof EmailSuppressedEventDataSchema>

export const EmailReceivedEventDataSchema = z.object({
  email_id: z.string().meta({ description: 'Unique identifier for the email.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the email was received.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  from: z.string().meta({ description: 'Sender email address.' }),
  to: z.array(z.string()).meta({ description: 'Array of recipient email addresses.' }),
  subject: z.string().meta({ description: 'Email subject line.' }),
  message_id: z.string().meta({ description: 'The unique message ID from the email headers.' }),
  bcc: z.array(z.string()).meta({ description: 'BCC recipients.' }),
  cc: z.array(z.string()).meta({ description: 'CC recipients.' }),
  received_for: z
    .array(z.string())
    .meta({
      description:
        "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
      examples: [['forwarded@example.com']],
    })
    .exactOptional(),
  attachments: z
    .array(WebhookEventAttachmentSchema)
    .meta({ description: 'Array of attachment metadata.' }),
})

export type EmailReceivedEventData = z.infer<typeof EmailReceivedEventDataSchema>

export const ContactEventDataSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for the contact.' }),
  audience_id: z
    .string()
    .meta({ description: 'Unique identifier for the audience this contact belongs to.' })
    .exactOptional(),
  segment_ids: z
    .array(z.string())
    .meta({ description: 'Array of segment IDs the contact belongs to.' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the contact was created.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the contact was last updated.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  email: z.string().meta({ description: "Contact's email address." }),
  first_name: z.string().nullable().meta({ description: "Contact's first name." }).exactOptional(),
  last_name: z.string().nullable().meta({ description: "Contact's last name." }).exactOptional(),
  unsubscribed: z
    .boolean()
    .meta({
      description: 'Whether the contact has unsubscribed from all emails sent from your team.',
    }),
})

export type ContactEventData = z.infer<typeof ContactEventDataSchema>

export const ContactTopicsEventDataSchema = z.object({
  email: z.string().meta({ description: "Contact's email address." }),
  topics: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Unique identifier for the topic.' }),
        subscription: z
          .enum(['opt_in', 'opt_out'])
          .meta({ description: 'The new subscription status for this topic.' }),
      }),
    )
    .meta({ description: 'Topics whose subscription changed in this update.' }),
})

export type ContactTopicsEventData = z.infer<typeof ContactTopicsEventDataSchema>

export const DomainEventDataSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for the domain.' }),
  name: z.string().meta({ description: 'The domain name (e.g., `example.com`).' }),
  status: z
    .enum([
      'verified',
      'partially_verified',
      'partially_failed',
      'failed',
      'pending',
      'not_started',
    ])
    .meta({ description: 'Aggregated verification status of the domain.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the domain was created.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  region: z
    .enum(['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1'])
    .meta({ description: 'AWS region where the domain is configured.' }),
  records: z
    .array(WebhookDomainRecordSchema)
    .meta({ description: 'DNS records required for domain verification.' }),
})

export type DomainEventData = z.infer<typeof DomainEventDataSchema>

export const SuppressionEventDataSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for the suppression.' }),
  email: z.string().meta({ description: 'Email address that is suppressed.' }),
  origin: z
    .enum(['bounce', 'complaint', 'manual'])
    .meta({ description: 'Origin of the suppression.' }),
  source_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Identifier of the event that caused the suppression, such as the email that bounced or complained. Null for manually added suppressions.',
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the suppression was created.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
})

export type SuppressionEventData = z.infer<typeof SuppressionEventDataSchema>

export const TopicEventDataSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for the topic.' }),
  name: z.string().meta({ description: 'The name of the topic.' }),
  description: z.string().nullable().meta({ description: 'A description of the topic.' }),
  default_subscription: z
    .enum(['opt_in', 'opt_out'])
    .meta({ description: 'The default subscription status for the topic.' }),
  deleted: z.boolean().meta({ description: 'Whether the topic has been deleted.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the topic was created.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the topic was last updated.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
})

export type TopicEventData = z.infer<typeof TopicEventDataSchema>

export const EmailSentEventSchema = z.object({
  type: z.literal('email.sent').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: OutboundEmailEventDataSchema,
})

export type EmailSentEvent = z.infer<typeof EmailSentEventSchema>

export const EmailDeliveredEventSchema = z.object({
  type: z.literal('email.delivered').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: OutboundEmailEventDataSchema,
})

export type EmailDeliveredEvent = z.infer<typeof EmailDeliveredEventSchema>

export const EmailDeliveryDelayedEventSchema = z.object({
  type: z.literal('email.delivery_delayed').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: OutboundEmailEventDataSchema,
})

export type EmailDeliveryDelayedEvent = z.infer<typeof EmailDeliveryDelayedEventSchema>

export const EmailBouncedEventSchema = z.object({
  type: z.literal('email.bounced').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: EmailBouncedEventDataSchema,
})

export type EmailBouncedEvent = z.infer<typeof EmailBouncedEventSchema>

export const EmailComplainedEventSchema = z.object({
  type: z.literal('email.complained').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: OutboundEmailEventDataSchema,
})

export type EmailComplainedEvent = z.infer<typeof EmailComplainedEventSchema>

export const EmailOpenedEventSchema = z.object({
  type: z.literal('email.opened').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: OutboundEmailEventDataSchema,
})

export type EmailOpenedEvent = z.infer<typeof EmailOpenedEventSchema>

export const EmailClickedEventSchema = z.object({
  type: z.literal('email.clicked').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: EmailClickedEventDataSchema,
})

export type EmailClickedEvent = z.infer<typeof EmailClickedEventSchema>

export const EmailFailedEventSchema = z.object({
  type: z.literal('email.failed').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: EmailFailedEventDataSchema,
})

export type EmailFailedEvent = z.infer<typeof EmailFailedEventSchema>

export const EmailScheduledEventSchema = z.object({
  type: z.literal('email.scheduled').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: OutboundEmailEventDataSchema,
})

export type EmailScheduledEvent = z.infer<typeof EmailScheduledEventSchema>

export const EmailSuppressedEventSchema = z.object({
  type: z.literal('email.suppressed').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: EmailSuppressedEventDataSchema,
})

export type EmailSuppressedEvent = z.infer<typeof EmailSuppressedEventSchema>

export const EmailReceivedEventSchema = z.object({
  type: z.literal('email.received').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: EmailReceivedEventDataSchema,
})

export type EmailReceivedEvent = z.infer<typeof EmailReceivedEventSchema>

export const ContactCreatedEventSchema = z.object({
  type: z.literal('contact.created').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: ContactEventDataSchema,
})

export type ContactCreatedEvent = z.infer<typeof ContactCreatedEventSchema>

export const ContactUpdatedEventSchema = z.object({
  type: z.literal('contact.updated').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: ContactEventDataSchema,
})

export type ContactUpdatedEvent = z.infer<typeof ContactUpdatedEventSchema>

export const ContactDeletedEventSchema = z.object({
  type: z.literal('contact.deleted').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: ContactEventDataSchema,
})

export type ContactDeletedEvent = z.infer<typeof ContactDeletedEventSchema>

export const ContactTopicsUpdatedEventSchema = z.object({
  type: z.literal('contact.topics.updated').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: ContactTopicsEventDataSchema,
})

export type ContactTopicsUpdatedEvent = z.infer<typeof ContactTopicsUpdatedEventSchema>

export const DomainCreatedEventSchema = z.object({
  type: z.literal('domain.created').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: DomainEventDataSchema,
})

export type DomainCreatedEvent = z.infer<typeof DomainCreatedEventSchema>

export const DomainUpdatedEventSchema = z.object({
  type: z.literal('domain.updated').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: DomainEventDataSchema,
})

export type DomainUpdatedEvent = z.infer<typeof DomainUpdatedEventSchema>

export const DomainDeletedEventSchema = z.object({
  type: z.literal('domain.deleted').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: DomainEventDataSchema,
})

export type DomainDeletedEvent = z.infer<typeof DomainDeletedEventSchema>

export const SuppressionAddedEventSchema = z.object({
  type: z.literal('suppression.added').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: SuppressionEventDataSchema,
})

export type SuppressionAddedEvent = z.infer<typeof SuppressionAddedEventSchema>

export const SuppressionRemovedEventSchema = z.object({
  type: z.literal('suppression.removed').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: SuppressionEventDataSchema,
})

export type SuppressionRemovedEvent = z.infer<typeof SuppressionRemovedEventSchema>

export const TopicCreatedEventSchema = z.object({
  type: z.literal('topic.created').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: TopicEventDataSchema,
})

export type TopicCreatedEvent = z.infer<typeof TopicCreatedEventSchema>

export const TopicUpdatedEventSchema = z.object({
  type: z.literal('topic.updated').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: TopicEventDataSchema,
})

export type TopicUpdatedEvent = z.infer<typeof TopicUpdatedEventSchema>

export const TopicDeletedEventSchema = z.object({
  type: z.literal('topic.deleted').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  data: TopicEventDataSchema,
})

export type TopicDeletedEvent = z.infer<typeof TopicDeletedEventSchema>

export const CreateSuppressionOptionsSchema = z.object({
  email: z
    .string()
    .meta({ description: 'Email address to suppress.', examples: ['steve.wozniak@gmail.com'] }),
})

export type CreateSuppressionOptions = z.infer<typeof CreateSuppressionOptionsSchema>

export const CreateSuppressionResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['suppression'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the created suppression.',
      examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
    })
    .exactOptional(),
})

export type CreateSuppressionResponseSuccess = z.infer<
  typeof CreateSuppressionResponseSuccessSchema
>

export const BatchAddSuppressionsOptionsSchema = z.object({
  emails: z
    .array(z.string())
    .min(1)
    .max(100)
    .meta({ description: 'Email addresses to suppress.', examples: [['steve.wozniak@gmail.com']] }),
})

export type BatchAddSuppressionsOptions = z.infer<typeof BatchAddSuppressionsOptionsSchema>

export const BatchAddSuppressionsResponseSuccessSchema = z.object({
  data: z
    .array(
      z.object({
        object: z
          .string()
          .meta({ description: 'Type of the object.', examples: ['suppression'] })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the suppression.',
            examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing the created suppressions.' })
    .exactOptional(),
})

export type BatchAddSuppressionsResponseSuccess = z.infer<
  typeof BatchAddSuppressionsResponseSuccessSchema
>

export const BatchRemoveSuppressionsOptionsSchema = z
  .object({
    emails: z
      .array(z.string())
      .min(1)
      .max(100)
      .meta({
        description: 'Email addresses to remove from the suppression list.',
        examples: [['steve.wozniak@gmail.com']],
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .min(1)
      .max(100)
      .meta({
        description: 'Suppression IDs to remove from the suppression list.',
        examples: [['e169aa45-1ecf-4183-9955-b1499d5701d3']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Provide either `emails` or `ids`, but not both.' })

export type BatchRemoveSuppressionsOptions = z.infer<typeof BatchRemoveSuppressionsOptionsSchema>

export const BatchRemoveSuppressionsResponseSuccessSchema = z.object({
  data: z
    .array(
      z.object({
        object: z
          .string()
          .meta({ description: 'Type of the object.', examples: ['suppression'] })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the suppression.',
            examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description: 'Indicates whether the suppression was successfully deleted.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing the removed suppressions.' })
    .exactOptional(),
})

export type BatchRemoveSuppressionsResponseSuccess = z.infer<
  typeof BatchRemoveSuppressionsResponseSuccessSchema
>

export const RemoveSuppressionResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['suppression'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the removed suppression.',
      examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
    })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the suppression was successfully deleted.',
      examples: [true],
    })
    .exactOptional(),
})

export type RemoveSuppressionResponseSuccess = z.infer<
  typeof RemoveSuppressionResponseSuccessSchema
>

export const GetSuppressionResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['suppression'] })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the suppression.',
      examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description: 'Email address that is suppressed.',
      examples: ['steve.wozniak@gmail.com'],
    })
    .exactOptional(),
  origin: z
    .enum(['bounce', 'complaint', 'manual'])
    .meta({ description: 'Origin of the suppression.', examples: ['manual'] })
    .exactOptional(),
  source_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
      examples: ['479e3145-dd38-476b-932c-529ceb705947'],
    })
    .exactOptional(),
  created_at: z
    .string()
    .meta({
      description: 'Timestamp indicating when the suppression was created.',
      examples: ['2023-10-06 23:47:56.678+00'],
    })
    .exactOptional(),
})

export type GetSuppressionResponseSuccess = z.infer<typeof GetSuppressionResponseSuccessSchema>

export const ListSuppressionsResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['list'] })
    .exactOptional(),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.' })
    .exactOptional(),
  data: z
    .array(
      z.object({
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the suppression.',
            examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'Email address that is suppressed.',
            examples: ['steve.wozniak@gmail.com'],
          })
          .exactOptional(),
        origin: z
          .enum(['bounce', 'complaint', 'manual'])
          .meta({ description: 'Origin of the suppression.', examples: ['manual'] })
          .exactOptional(),
        source_id: z
          .string()
          .nullable()
          .meta({
            description:
              'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
            examples: ['479e3145-dd38-476b-932c-529ceb705947'],
          })
          .exactOptional(),
        created_at: z
          .string()
          .meta({
            description: 'Timestamp indicating when the suppression was created.',
            examples: ['2023-10-06 23:47:56.678+00'],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing suppression information.' })
    .exactOptional(),
})

export type ListSuppressionsResponseSuccess = z.infer<typeof ListSuppressionsResponseSuccessSchema>

export const InboxSchema = z.object({
  object: z.string().meta({ description: 'The object type. Always `inbox`.', examples: ['inbox'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
  name: z
    .string()
    .meta({
      description:
        'Internal name for the inbox. Recipients do not see it. Falls back to the inbox email address.',
      examples: ['Customer Support'],
    }),
  email_address: z
    .string()
    .meta({ description: 'The address of the inbox.', examples: ['support@acme.com'] }),
  domain_id: z
    .uuid()
    .meta({
      description: 'The ID of the domain that owns the address.',
      examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    }),
  receiving_address: z
    .string()
    .nullable()
    .meta({
      description: 'The address to forward mail to when forwarding is enabled. `null` otherwise.',
      examples: [null],
    }),
  from_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name recipients see when mail is sent from this inbox. `null` when not set.',
      examples: ['Ada from Support'],
    }),
  unread: z
    .int()
    .meta({ description: 'The number of unread threads in the Inbox folder.', examples: [3] }),
  drafts: z.int().meta({ description: 'The number of unsent drafts.', examples: [2] }),
  last_received: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
      examples: ['2026-08-05T14:03:11.229Z'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'ISO 8601 timestamp when the inbox was created.',
      examples: ['2026-08-01T09:12:44.512Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'ISO 8601 timestamp when the inbox was last updated.',
      examples: ['2026-08-03T10:20:05.118Z'],
    }),
})

export type Inbox = z.infer<typeof InboxSchema>

export const CreateInboxOptionsSchema = z.object({
  email_address: z
    .string()
    .meta({
      description:
        'The inbox email address on one of your domains. The API trims and lowercases it. The part before the `@` is at most 64 characters and contains only letters, numbers, and `. _ % -`. A `+` returns a 422. It cannot start or end with a dot or contain two dots in a row.',
      examples: ['support@acme.com'],
    }),
  name: z
    .string()
    .max(64)
    .meta({
      description:
        'Internal name for the inbox. Recipients do not see it. Max 64 characters. Defaults to `email_address`.',
      examples: ['Customer Support'],
    })
    .exactOptional(),
  from_name: z
    .string()
    .max(78)
    .meta({
      description:
        'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string leaves it unset.',
      examples: ['Ada from Support'],
    })
    .exactOptional(),
  forwarding: z
    .boolean()
    .default(false)
    .meta({
      description:
        'When `true`, Resend provisions a receiving address so you can receive mail without adding an MX record. The address is returned in `receiving_address`.',
    })
    .exactOptional(),
})

export type CreateInboxOptions = z.infer<typeof CreateInboxOptionsSchema>

export const CreateInboxResponseSuccessSchema = z.object({
  object: z.string().meta({ description: 'Type of the response object.', examples: ['inbox'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
})

export type CreateInboxResponseSuccess = z.infer<typeof CreateInboxResponseSuccessSchema>

export const GetInboxResponseSuccessSchema = InboxSchema

export type GetInboxResponseSuccess = z.infer<typeof GetInboxResponseSuccessSchema>

export const ListInboxesResponseSuccessSchema = z.object({
  object: z.string().meta({ description: 'Type of the response object.', examples: ['list'] }),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] }),
  data: z
    .array(
      z.object({
        id: z
          .uuid()
          .meta({
            description: 'The ID of the inbox.',
            examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
          }),
        name: z
          .string()
          .nullable()
          .meta({
            description: 'Internal name for the inbox. Recipients do not see it.',
            examples: ['Customer Support'],
          }),
        email_address: z
          .string()
          .meta({ description: 'The address of the inbox.', examples: ['support@acme.com'] }),
        from_name: z
          .string()
          .nullable()
          .meta({
            description:
              'The name recipients see when mail is sent from this inbox. `null` when not set.',
            examples: ['Ada from Support'],
          }),
        unread: z
          .int()
          .meta({
            description: 'The number of unread threads in the Inbox folder.',
            examples: [3],
          }),
        last_received: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
            examples: ['2026-08-05T14:03:11.229Z'],
          }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 timestamp when the inbox was created.',
            examples: ['2026-08-01T09:12:44.512Z'],
          }),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 timestamp when the inbox was last updated.',
            examples: ['2026-08-03T10:20:05.118Z'],
          }),
      }),
    )
    .meta({ description: 'Array containing inbox information.' }),
})

export type ListInboxesResponseSuccess = z.infer<typeof ListInboxesResponseSuccessSchema>

export const UpdateInboxOptionsSchema = z
  .union([z.any(), z.any()])
  .meta({ description: 'Provide at least one of `name` or `from_name`.' })

export type UpdateInboxOptions = z.infer<typeof UpdateInboxOptionsSchema>

export const UpdateInboxResponseSuccessSchema = z.object({
  object: z.string().meta({ description: 'The object type.', examples: ['inbox'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
})

export type UpdateInboxResponseSuccess = z.infer<typeof UpdateInboxResponseSuccessSchema>

export const RemoveInboxResponseSuccessSchema = z.object({
  object: z.string().meta({ description: 'The object type.', examples: ['inbox'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the inbox was successfully deleted.',
      examples: [true],
    }),
})

export type RemoveInboxResponseSuccess = z.infer<typeof RemoveInboxResponseSuccessSchema>

export const InboxAgentSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The object type. Always `inbox_agent`.', examples: ['inbox_agent'] }),
  instructions: z
    .string()
    .nullable()
    .meta({
      description:
        'Instructions the agent follows when it handles the threads of the inbox. Null when no instructions are set.',
      examples: ['Answer refund questions yourself. Escalate legal threats.'],
    }),
  tone: z
    .enum(['concise_professional', 'concise_casual', 'expanded_professional', 'expanded_casual'])
    .nullable()
    .meta({
      description: 'The tone the agent writes in. Null when no tone is set.',
      examples: ['concise_professional'],
    }),
  actions: z
    .array(
      z.enum([
        'draft_reply',
        'forward_thread',
        'add_labels',
        'assign_thread',
        'mark_as_spam',
        'archive',
        'move_to_trash',
      ]),
    )
    .meta({
      description:
        'The actions the agent can take, in the order of the enum. Empty when no actions are enabled.',
      examples: [['draft_reply', 'add_labels']],
    }),
})

export type InboxAgent = z.infer<typeof InboxAgentSchema>

export const GetInboxAgentResponseSuccessSchema = InboxAgentSchema

export type GetInboxAgentResponseSuccess = z.infer<typeof GetInboxAgentResponseSuccessSchema>

export const UpdateInboxAgentOptionsSchema = z
  .union([z.any(), z.any(), z.any()])
  .meta({
    description:
      'At least one of `instructions`, `tone`, or `actions` must be provided. Omitted fields keep their current value.',
  })

export type UpdateInboxAgentOptions = z.infer<typeof UpdateInboxAgentOptionsSchema>

export const UpdateInboxAgentResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The object type. Always `inbox_agent`.', examples: ['inbox_agent'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the inbox agent.',
      examples: ['a1f84a4e-6f2b-4f0a-9c1d-8a2e5b3c7d90'],
    }),
})

export type UpdateInboxAgentResponseSuccess = z.infer<typeof UpdateInboxAgentResponseSuccessSchema>

export const InboxLabelSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The ID of the label.',
      examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    }),
  name: z.string().meta({ description: 'The name of the label.', examples: ['Urgent'] }),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .meta({
      description: 'The color of the label, as a `#RRGGBB` hex color in uppercase.',
      examples: ['#E93D82'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the label was created.',
      examples: ['2026-08-05T14:07:42.881Z'],
    }),
})

export type InboxLabel = z.infer<typeof InboxLabelSchema>

export const ListInboxLabelsResponseSuccessSchema = z.object({
  object: z.string().meta({ description: 'Type of the response object.', examples: ['list'] }),
  data: z.array(InboxLabelSchema).meta({ description: 'The labels on the inbox, oldest first.' }),
})

export type ListInboxLabelsResponseSuccess = z.infer<typeof ListInboxLabelsResponseSuccessSchema>

export const CreateInboxLabelOptionsSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
      examples: ['Urgent'],
    }),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .meta({
      description:
        'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
      examples: ['#E93D82'],
    })
    .exactOptional(),
})

export type CreateInboxLabelOptions = z.infer<typeof CreateInboxLabelOptionsSchema>

export const CreateInboxLabelResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['inbox_label'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the label.',
      examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    }),
})

export type CreateInboxLabelResponseSuccess = z.infer<typeof CreateInboxLabelResponseSuccessSchema>

export const UpdateInboxLabelOptionsSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
      examples: ['Billing'],
    })
    .exactOptional(),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .meta({
      description:
        'A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.',
      examples: ['#F76B15'],
    })
    .exactOptional(),
})

export type UpdateInboxLabelOptions = z.infer<typeof UpdateInboxLabelOptionsSchema>

export const UpdateInboxLabelResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['inbox_label'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the updated label.',
      examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    }),
})

export type UpdateInboxLabelResponseSuccess = z.infer<typeof UpdateInboxLabelResponseSuccessSchema>

export const RemoveInboxLabelResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['inbox_label'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the removed label.',
      examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    }),
  deleted: z
    .boolean()
    .meta({ description: 'Indicates whether the label was deleted.', examples: [true] }),
})

export type RemoveInboxLabelResponseSuccess = z.infer<typeof RemoveInboxLabelResponseSuccessSchema>

export const InboxThreadLabelSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The ID of the label.',
      examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    }),
  name: z.string().meta({ description: 'The name of the label.', examples: ['Urgent'] }),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .meta({
      description: 'The color of the label, as a `#RRGGBB` hex color in uppercase.',
      examples: ['#E93D82'],
    }),
})

export type InboxThreadLabel = z.infer<typeof InboxThreadLabelSchema>

export const InboxThreadSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'The ID of the thread.',
        examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
      }),
    subject: z
      .string()
      .nullable()
      .meta({ description: 'The subject of the thread.', examples: ['Refund for order 1041'] }),
    from: z
      .string()
      .nullable()
      .meta({
        description: 'The sender email address. Can include the display name.',
        examples: ['ada@example.org'],
      }),
    to: z
      .array(z.string())
      .meta({
        description:
          'The recipients of the most recent email. For a received email, these are the addresses it was delivered to, not the full `To` header.',
        examples: [['support@example.com']],
      }),
    cc: z
      .array(z.string())
      .meta({ description: 'The CC recipients of the most recent email.', examples: [[]] }),
    bcc: z
      .array(z.string())
      .meta({
        description:
          'The BCC recipients of the most recent email. Always empty for a received email.',
        examples: [[]],
      }),
    labels: z
      .array(InboxThreadLabelSchema)
      .meta({ description: 'The labels attached to the thread.' }),
    email_count: z
      .int()
      .meta({ description: 'The number of emails in the thread.', examples: [2] }),
    has_attachment: z
      .boolean()
      .meta({
        description: 'Whether the most recent email in the thread has an attachment.',
        examples: [true],
      }),
    has_draft: z
      .boolean()
      .meta({ description: 'Whether the thread has an unsent draft.', examples: [false] }),
    read: z
      .boolean()
      .meta({
        description: 'True only when every email in the thread is read.',
        examples: [false],
      }),
    received_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the thread was last active.',
        examples: ['2026-08-05T14:03:11.229Z'],
      }),
    folder: z
      .enum(['inbox', 'archive', 'spam', 'sent', 'trash'])
      .meta({
        description:
          'The folder the thread is in. Every thread is in exactly one folder. `inbox` holds threads with at least one received email. `archive` and `spam` hold threads moved there. `trash` holds threads scheduled for deletion in 30 days. `sent` holds threads whose emails are all outbound, and is assigned automatically.',
        examples: ['inbox'],
      }),
  })
  .meta({ description: "A thread as it appears in the list of an inbox's threads." })

export type InboxThread = z.infer<typeof InboxThreadSchema>

export const InboxThreadSearchResultSchema = z.intersection(
  InboxThreadSchema,
  z.object({
    matched_email_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'The ID of the email in the thread that matched the search. When `query` has words or phrases, it is the most relevant match. Otherwise, it is the newest. It is the same `id` that the list thread emails endpoint returns, so use it as `email_id` with the get, reply and forward endpoints. Null when the search index returns no matched email for the thread.',
        examples: ['e8a3f1c6-2b9d-4e5a-a7c4-9d1b6f3e2a80'],
      }),
  }),
)

export type InboxThreadSearchResult = z.infer<typeof InboxThreadSearchResultSchema>

export const InboxThreadSummarySchema = z
  .object({
    object: z.string().meta({ description: 'The object type.', examples: ['inbox_thread'] }),
    id: z
      .uuid()
      .meta({
        description: 'The ID of the thread.',
        examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
      }),
    subject: z
      .string()
      .nullable()
      .meta({ description: 'The subject of the thread.', examples: ['Refund for order 1041'] }),
    folder: z
      .enum(['inbox', 'archive', 'spam', 'sent', 'trash'])
      .meta({ description: 'The folder the thread is in.', examples: ['inbox'] }),
    labels: z
      .array(InboxThreadLabelSchema)
      .meta({ description: 'The labels attached to the thread.' }),
    read: z
      .boolean()
      .meta({
        description: 'True only when every email in the thread is read.',
        examples: [false],
      }),
  })
  .meta({ description: 'The summary of a single thread.' })

export type InboxThreadSummary = z.infer<typeof InboxThreadSummarySchema>

export const ListInboxThreadsResponseSuccessSchema = z.object({
  object: z.string().meta({ description: 'Type of the response object.', examples: ['list'] }),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [true] }),
  data: z
    .array(InboxThreadSchema)
    .meta({ description: 'The matching threads, most recently active first.' }),
})

export type ListInboxThreadsResponseSuccess = z.infer<typeof ListInboxThreadsResponseSuccessSchema>

export const SearchInboxThreadsResponseSuccessSchema = z.object({
  object: z.string().meta({ description: 'Type of the response object.', examples: ['list'] }),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [true] }),
  data: z
    .array(InboxThreadSearchResultSchema)
    .meta({ description: 'The matching threads, most recently active first.' }),
})

export type SearchInboxThreadsResponseSuccess = z.infer<
  typeof SearchInboxThreadsResponseSuccessSchema
>

export const GetInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type GetInboxThreadResponseSuccess = z.infer<typeof GetInboxThreadResponseSuccessSchema>

export const UpdateInboxThreadOptionsSchema = z
  .union([z.any(), z.any()])
  .meta({
    description:
      'At least one of `read` or `folder` is required. Use the thread labels endpoints to change labels.',
  })

export type UpdateInboxThreadOptions = z.infer<typeof UpdateInboxThreadOptionsSchema>

export const UpdateInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type UpdateInboxThreadResponseSuccess = z.infer<
  typeof UpdateInboxThreadResponseSuccessSchema
>

export const AddInboxThreadLabelsOptionsSchema = z.object({
  labels: z
    .array(z.uuid())
    .min(1)
    .max(10)
    .meta({
      description:
        'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
      examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']],
    }),
})

export type AddInboxThreadLabelsOptions = z.infer<typeof AddInboxThreadLabelsOptionsSchema>

export const SetInboxThreadLabelsOptionsSchema = z.object({
  labels: z
    .array(z.uuid())
    .max(100)
    .meta({
      description:
        'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
      examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']],
    }),
})

export type SetInboxThreadLabelsOptions = z.infer<typeof SetInboxThreadLabelsOptionsSchema>

export const InboxThreadLabelListSchema = z.object({
  object: z.string().meta({ description: 'Type of the response object.', examples: ['list'] }),
  data: z
    .array(InboxThreadLabelSchema)
    .meta({ description: 'Every label on the thread after the change.' }),
})

export type InboxThreadLabelList = z.infer<typeof InboxThreadLabelListSchema>

export const AddInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type AddInboxThreadLabelsResponseSuccess = z.infer<
  typeof AddInboxThreadLabelsResponseSuccessSchema
>

export const SetInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type SetInboxThreadLabelsResponseSuccess = z.infer<
  typeof SetInboxThreadLabelsResponseSuccessSchema
>

export const RemoveInboxThreadLabelResponseSuccessSchema = InboxThreadLabelListSchema

export type RemoveInboxThreadLabelResponseSuccess = z.infer<
  typeof RemoveInboxThreadLabelResponseSuccessSchema
>

export const RemoveInboxThreadResponseSuccessSchema = z.object({
  object: z.string().meta({ description: 'The object type.', examples: ['inbox_thread'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the thread.',
      examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
    }),
  deleted: z
    .boolean()
    .meta({
      description:
        'True when this call moved the thread to `trash`. False when the thread was already there.',
      examples: [true],
    }),
})

export type RemoveInboxThreadResponseSuccess = z.infer<
  typeof RemoveInboxThreadResponseSuccessSchema
>

export const InboxThreadEmailAttachmentSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The ID of the attachment.',
      examples: ['9d4f2b81-6c3a-4e7d-8b12-0a5c6d7e8f90'],
    }),
  filename: z
    .string()
    .nullable()
    .meta({ description: 'The filename of the attachment.', examples: ['receipt.pdf'] }),
  size: z
    .int()
    .nullable()
    .meta({ description: 'The size of the attachment in bytes.', examples: [20841] }),
})

export type InboxThreadEmailAttachment = z.infer<typeof InboxThreadEmailAttachmentSchema>

export const InboxThreadEmailSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The ID of the message.',
      examples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'],
    }),
  direction: z
    .enum(['inbound', 'outbound'])
    .meta({
      description:
        'Whether the inbox received the message (`inbound`) or sent it (`outbound`). A message the inbox sent to itself is `inbound`, so a reply to it goes to its sender.',
      examples: ['inbound'],
    }),
  from: z
    .string()
    .meta({
      description:
        'Sender email address. Includes the display name when the sender has one, in the format "Name <sender@domain.com>".',
      examples: ['Ada Lovelace <ada@example.org>'],
    }),
  to: z
    .array(z.string())
    .meta({
      description:
        'The recipients of the message. For a received message, these are the addresses it was delivered to, not the full `To` header.',
      examples: [['support@acme.com']],
    }),
  cc: z
    .array(z.string())
    .meta({ description: 'The CC recipients of the message.', examples: [[]] }),
  bcc: z
    .array(z.string())
    .meta({
      description: 'The BCC recipients of the message. Always empty for a received message.',
      examples: [[]],
    }),
  reply_to: z
    .array(z.string())
    .meta({
      description: 'The Reply-To addresses of the message.',
      examples: [['replies@example.org']],
    }),
  subject: z
    .string()
    .nullable()
    .meta({ description: 'The subject of the message.', examples: ['Refund for order 1041'] }),
  message_id: z
    .string()
    .nullable()
    .meta({
      description: 'The Message-ID header of the message.',
      examples: ['<1041@example.org>'],
    }),
  html: z
    .string()
    .nullable()
    .meta({
      description: 'The HTML body.',
      examples: ['<p>Could I get a refund for order 1041?</p>'],
    }),
  text: z
    .string()
    .nullable()
    .meta({
      description: 'The plain-text body.',
      examples: ['Could I get a refund for order 1041?'],
    }),
  attachments: z
    .array(InboxThreadEmailAttachmentSchema)
    .meta({ description: 'The attachments of the message.' }),
  read: z.boolean().meta({ description: 'Whether the message has been read.', examples: [false] }),
  received_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the inbox received the message, or when the inbox sent it.',
      examples: ['2026-08-05T14:03:11.229Z'],
    }),
})

export type InboxThreadEmail = z.infer<typeof InboxThreadEmailSchema>

export const ListInboxThreadEmailsResponseSuccessSchema = z.object({
  object: z.string().meta({ description: 'Type of the response object.', examples: ['list'] }),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] }),
  data: z
    .array(InboxThreadEmailSchema)
    .meta({ description: 'The messages of the thread on this page, oldest first.' }),
})

export type ListInboxThreadEmailsResponseSuccess = z.infer<
  typeof ListInboxThreadEmailsResponseSuccessSchema
>

export const GetInboxThreadEmailResponseSuccessSchema = InboxThreadEmailSchema

export type GetInboxThreadEmailResponseSuccess = z.infer<
  typeof GetInboxThreadEmailResponseSuccessSchema
>

export const ReplyInboxThreadEmailOptionsSchema = z
  .union([z.any(), z.any()])
  .meta({ description: 'At least one of `html` or `text` must contain more than whitespace.' })

export type ReplyInboxThreadEmailOptions = z.infer<typeof ReplyInboxThreadEmailOptionsSchema>

export const ReplyInboxThreadEmailResponseSuccessSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The ID of the sent email. Use it with the emails endpoints.',
      examples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'],
    }),
})

export type ReplyInboxThreadEmailResponseSuccess = z.infer<
  typeof ReplyInboxThreadEmailResponseSuccessSchema
>

export const ForwardInboxThreadEmailOptionsSchema = z.object({
  to: z
    .xor([z.string(), z.array(z.string()).min(1).max(50)])
    .meta({
      description:
        'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      examples: [['colleague@example.org']],
    }),
  cc: z
    .xor([z.string(), z.array(z.string()).max(50), z.null()])
    .meta({
      description:
        'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      examples: [['billing@acme.com']],
    })
    .exactOptional(),
  bcc: z
    .xor([z.string(), z.array(z.string()).max(50), z.null()])
    .meta({
      description:
        'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      examples: [['records@acme.com']],
    })
    .exactOptional(),
  html: z
    .string()
    .meta({
      description: 'An HTML note sent above the quoted original.',
      examples: ['<p>Flagging this refund request for you.</p>'],
    })
    .exactOptional(),
  text: z
    .string()
    .meta({
      description: 'A plain-text note sent above the quoted original.',
      examples: ['Flagging this refund request for you.'],
    })
    .exactOptional(),
  subject: z
    .string()
    .min(1)
    .max(2000)
    .meta({
      description:
        'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
      examples: ['Fwd: Refund for order 1041'],
    })
    .exactOptional(),
  attachments: z
    .array(AttachmentSchema)
    .nullable()
    .meta({
      description:
        'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
    })
    .exactOptional(),
  headers: z
    .record(z.string(), z.string())
    .nullable()
    .meta({
      description:
        'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
      examples: [{ 'X-Ticket-Id': '4821' }],
    })
    .exactOptional(),
})

export type ForwardInboxThreadEmailOptions = z.infer<typeof ForwardInboxThreadEmailOptionsSchema>

export const ForwardInboxThreadEmailResponseSuccessSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The ID of the sent email. Use it with the emails endpoints.',
      examples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'],
    }),
})

export type ForwardInboxThreadEmailResponseSuccess = z.infer<
  typeof ForwardInboxThreadEmailResponseSuccessSchema
>

export const InboxDraftAttachmentInputSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'The content of the file, encoded in base64. It cannot be empty. Required without `path`.',
        examples: ['aGVsbG8gZTJl'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'A URL to download the file from, starting with `http` or `https`. Required without `content`. A file that cannot be downloaded returns a 422, and so does a request whose downloads take more than 20 seconds together.',
        examples: ['https://example.com/invoice.pdf'],
      })
      .exactOptional(),
    filename: z
      .string()
      .min(1)
      .meta({
        description: 'The filename of the attachment. A blocked file type returns a 422.',
        examples: ['receipt.pdf'],
      }),
    content_type: z
      .string()
      .min(1)
      .meta({
        description:
          'The MIME type of the attachment. It must be a valid MIME type, such as `application/pdf`, or the request returns a 422. Required with `content`. With `path`, it defaults to the content type of the downloaded file.',
        examples: ['application/pdf'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A file to store on a draft. Send either `content` or a `path` URL. Unlike `POST /emails` attachments, a `path` file is downloaded when the request is made, not when the draft is sent, and a draft attachment cannot use `content_id`. When both `content` and `path` are sent, `path` is ignored.',
  })

export type InboxDraftAttachmentInput = z.infer<typeof InboxDraftAttachmentInputSchema>

export const InboxDraftAttachmentSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'The ID of the attachment.',
        examples: ['5c1e9d2a-7b3f-4e8a-9c6d-2f0a1b3c4d5e'],
      }),
    filename: z
      .string()
      .meta({ description: 'The filename of the attachment.', examples: ['receipt.pdf'] }),
    content_type: z
      .string()
      .meta({ description: 'The MIME type of the attachment.', examples: ['application/pdf'] }),
    size: z.int().meta({ description: 'The size of the attachment in bytes.', examples: [20841] }),
  })
  .meta({ description: 'A file stored on a draft.' })

export type InboxDraftAttachment = z.infer<typeof InboxDraftAttachmentSchema>

export const InboxDraftSchema = z.object({
  object: z.string().meta({ description: 'The object type.', examples: ['inbox_draft'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the draft.',
      examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
    }),
  type: z
    .enum(['standalone', 'reply'])
    .meta({
      description:
        '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
      examples: ['standalone'],
    }),
  to: z
    .array(z.string())
    .nullable()
    .meta({
      description: 'The recipients. `null` or empty when no recipients are set.',
      examples: [['ada@example.org']],
    }),
  cc: z.array(z.string()).meta({ description: 'The CC recipients.', examples: [[]] }),
  bcc: z.array(z.string()).meta({ description: 'The BCC recipients.', examples: [[]] }),
  subject: z
    .string()
    .nullable()
    .meta({ description: 'The subject.', examples: ['Refund for order 1041'] }),
  html: z
    .string()
    .nullable()
    .meta({ description: 'The HTML body.', examples: ['<p>Refund issued for order 1041.</p>'] }),
  text: z
    .string()
    .nullable()
    .meta({
      description: 'The plain text body. A reply draft created without a body has an empty string.',
      examples: ['Refund issued for order 1041.'],
    }),
  thread_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'The Thread ID when the draft is a reply. `null` otherwise.',
      examples: [null],
    }),
  reply_to_email_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'The Email ID the draft replies to. `null` otherwise.',
      examples: [null],
    }),
  email_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'The ID of the outbound email queued when the draft was sent. `null` until the draft is sent.',
      examples: [null],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the draft was created.',
      examples: ['2026-08-05T14:12:04.110Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the draft was last saved.',
      examples: ['2026-08-05T14:12:04.110Z'],
    }),
  attachments: z
    .array(InboxDraftAttachmentSchema)
    .meta({ description: 'The files stored on the draft.' }),
})

export type InboxDraft = z.infer<typeof InboxDraftSchema>

export const InboxDraftListItemSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The ID of the draft.',
      examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
    }),
  type: z
    .enum(['standalone', 'reply'])
    .meta({
      description:
        '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
      examples: ['standalone'],
    }),
  to: z
    .array(z.string())
    .nullable()
    .meta({
      description: 'The recipients. `null` or empty when no recipients are set.',
      examples: [['ada@example.org']],
    }),
  cc: z.array(z.string()).meta({ description: 'The CC recipients.', examples: [[]] }),
  bcc: z.array(z.string()).meta({ description: 'The BCC recipients.', examples: [[]] }),
  subject: z
    .string()
    .nullable()
    .meta({ description: 'The subject.', examples: ['Refund for order 1041'] }),
  snippet: z
    .string()
    .nullable()
    .meta({
      description: 'A short preview of the body.',
      examples: ['Refund issued for order 1041.'],
    }),
  thread_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'The Thread ID when the draft is a reply. `null` otherwise.',
      examples: [null],
    }),
  reply_to_email_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'The Email ID the draft replies to. `null` otherwise.',
      examples: [null],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the draft was last saved.',
      examples: ['2026-08-05T14:12:04.110Z'],
    }),
  attachments: z
    .array(InboxDraftAttachmentSchema)
    .meta({ description: 'The files stored on the draft.' }),
})

export type InboxDraftListItem = z.infer<typeof InboxDraftListItemSchema>

export const ListInboxDraftsResponseSuccessSchema = z.object({
  object: z.string().meta({ description: 'Type of the response object.', examples: ['list'] }),
  has_more: z
    .boolean()
    .meta({ description: 'Indicates if there are more results available.', examples: [false] }),
  data: z
    .array(InboxDraftListItemSchema)
    .meta({ description: 'The unsent drafts on this page, most recently updated first.' }),
})

export type ListInboxDraftsResponseSuccess = z.infer<typeof ListInboxDraftsResponseSuccessSchema>

export const CreateInboxDraftOptionsSchema = z
  .object({
    to: z
      .xor([z.string(), z.array(z.string()).max(50), z.null()])
      .meta({
        description:
          'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
        examples: [['ada@example.org']],
      })
      .exactOptional(),
    cc: z
      .xor([z.string(), z.array(z.string()).max(50), z.null()])
      .meta({
        description:
          'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      })
      .exactOptional(),
    bcc: z
      .xor([z.string(), z.array(z.string()).max(50), z.null()])
      .meta({
        description:
          'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      })
      .exactOptional(),
    subject: z
      .string()
      .min(1)
      .max(2000)
      .nullable()
      .meta({
        description:
          'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
        examples: ['Refund for order 1041'],
      })
      .exactOptional(),
    html: z
      .string()
      .nullable()
      .meta({ description: 'The HTML body.', examples: ['<p>Refund issued for order 1041.</p>'] })
      .exactOptional(),
    text: z
      .string()
      .nullable()
      .meta({ description: 'The plain text body.', examples: ['Refund issued for order 1041.'] })
      .exactOptional(),
    attachments: z
      .array(InboxDraftAttachmentInputSchema)
      .nullable()
      .meta({
        description:
          'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422.',
      })
      .exactOptional(),
    thread_id: z
      .uuid()
      .meta({
        description: 'The Thread ID to reply in. Must be sent with `reply_to_email_id`.',
        examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
      })
      .exactOptional(),
    reply_to_email_id: z
      .uuid()
      .meta({
        description:
          'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
        examples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. `thread_id` and `reply_to_email_id` must be sent together or not at all.',
  })

export type CreateInboxDraftOptions = z.infer<typeof CreateInboxDraftOptionsSchema>

export const CreateInboxDraftResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'Type of the response object.', examples: ['inbox_draft'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the draft.',
      examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
    }),
})

export type CreateInboxDraftResponseSuccess = z.infer<typeof CreateInboxDraftResponseSuccessSchema>

export const GetInboxDraftResponseSuccessSchema = InboxDraftSchema

export type GetInboxDraftResponseSuccess = z.infer<typeof GetInboxDraftResponseSuccessSchema>

export const UpdateInboxDraftOptionsSchema = z
  .union([z.any(), z.any(), z.any(), z.any(), z.any(), z.any(), z.any()])
  .meta({
    description:
      'Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Omitted fields are left unchanged. Setting `text` or `html` replaces the whole body, so the body part you omit becomes `null`. The merged draft must contain at least one non-empty field, and its combined recipients cannot exceed 50.',
  })

export type UpdateInboxDraftOptions = z.infer<typeof UpdateInboxDraftOptionsSchema>

export const UpdateInboxDraftResponseSuccessSchema = z.object({
  object: z
    .string()
    .meta({ description: 'The object type. Always `inbox_draft`.', examples: ['inbox_draft'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the draft.',
      examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
    }),
})

export type UpdateInboxDraftResponseSuccess = z.infer<typeof UpdateInboxDraftResponseSuccessSchema>

export const RemoveInboxDraftResponseSuccessSchema = z.object({
  object: z.string().meta({ description: 'The object type.', examples: ['inbox_draft'] }),
  id: z
    .uuid()
    .meta({
      description: 'The ID of the draft.',
      examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
    }),
  deleted: z
    .literal(true)
    .meta({
      description: 'Indicates whether the draft was successfully deleted.',
      examples: [true],
    }),
})

export type RemoveInboxDraftResponseSuccess = z.infer<typeof RemoveInboxDraftResponseSuccessSchema>

export const SendInboxDraftOptionsSchema = z.object({
  headers: z
    .record(z.string(), z.string())
    .nullable()
    .meta({
      description:
        'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
      examples: [{ 'X-Ticket-Id': '4821' }],
    })
    .exactOptional(),
})

export type SendInboxDraftOptions = z.infer<typeof SendInboxDraftOptionsSchema>

export const SendInboxDraftResponseSuccessSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'The ID of the sent email. Use it with the emails endpoints.',
      examples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'],
    }),
})

export type SendInboxDraftResponseSuccess = z.infer<typeof SendInboxDraftResponseSuccessSchema>

export const InboxEventSourceSchema = z
  .enum(['api', 'dashboard', 'agent', 'system'])
  .meta({ description: 'What made the change.', examples: ['dashboard'] })

export type InboxEventSource = z.infer<typeof InboxEventSourceSchema>

export const InboxEventEmailAttachmentSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the attachment.',
        examples: ['2a0c9ce0-3112-4728-976e-47ddcd16a318'],
      }),
    filename: z
      .string()
      .nullable()
      .meta({ description: 'The filename of the attachment.', examples: ['invoice.pdf'] }),
    size: z
      .int()
      .nullable()
      .meta({ description: 'The size of the attachment in bytes.', examples: [48213] }),
  })
  .meta({ description: 'An attachment on an email in an inbox webhook event.' })

export type InboxEventEmailAttachment = z.infer<typeof InboxEventEmailAttachmentSchema>

export const InboxEventEmailSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'The ID of the email.',
        examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
      }),
    direction: z
      .enum(['inbound', 'outbound'])
      .meta({
        description: 'Whether the email was received by the inbox or sent from it.',
        examples: ['inbound'],
      }),
    from: z
      .string()
      .meta({
        description: 'The sender, as an address or as `Name <address>`.',
        examples: ['Steve Wozniak <steve@acme.com>'],
      }),
    to: z
      .array(z.string())
      .meta({ description: 'The recipients of the email.', examples: [['support@acme.com']] }),
    cc: z.array(z.string()).meta({ description: 'The CC recipients of the email.' }),
    bcc: z.array(z.string()).meta({ description: 'The BCC recipients of the email.' }),
    reply_to: z.array(z.string()).meta({ description: 'The Reply-To addresses.' }),
    subject: z
      .string()
      .nullable()
      .meta({ description: 'The subject of the email.', examples: ['Question about my invoice'] }),
    message_id: z
      .string()
      .nullable()
      .meta({
        description: 'The Message-ID header of the email.',
        examples: ['<CAF7c1f0a2e5d3b@mail.acme.com>'],
      }),
    attachments: z
      .array(InboxEventEmailAttachmentSchema)
      .meta({ description: 'The attachments on the email.' }),
    read: z.boolean().meta({ description: 'Whether the email has been read.', examples: [false] }),
    received_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the email arrived or was sent.',
        examples: ['2026-09-29T12:00:00.000Z'],
      }),
  })
  .meta({ description: 'The email carried by an inbox webhook event. It has no `html` or `text`.' })

export type InboxEventEmail = z.infer<typeof InboxEventEmailSchema>

export const InboxEventDraftSchema = z
  .object({
    object: z
      .string()
      .meta({ description: 'The object type. Always `inbox_draft`.', examples: ['inbox_draft'] }),
    id: z
      .uuid()
      .meta({
        description: 'The ID of the draft.',
        examples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'],
      }),
    type: z
      .enum(['standalone', 'reply'])
      .meta({
        description: '`standalone` for a new conversation, or `reply`.',
        examples: ['reply'],
      }),
    to: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The recipients.', examples: [['steve@acme.com']] }),
    cc: z.array(z.string()).meta({ description: 'The CC recipients.' }),
    bcc: z.array(z.string()).meta({ description: 'The BCC recipients.' }),
    subject: z
      .string()
      .nullable()
      .meta({ description: 'The subject.', examples: ['Re: Question about my invoice'] }),
    thread_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'The ID of the thread when this draft is a reply. Null otherwise.',
        examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
      }),
    reply_to_email_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'The ID of the email this draft replies to. Null otherwise.',
        examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
      }),
    email_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'The ID of the queued outbound email after send. Null until then.',
        examples: [null],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the draft was created.',
        examples: ['2026-09-29T11:58:00.000Z'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the draft was last saved.',
        examples: ['2026-09-29T12:00:00.000Z'],
      }),
    attachments: z
      .array(InboxDraftAttachmentSchema)
      .meta({ description: 'The files stored on the draft.' }),
  })
  .meta({ description: 'The draft carried by an inbox webhook event. It has no `html` or `text`.' })

export type InboxEventDraft = z.infer<typeof InboxEventDraftSchema>

export const InboxEventDataSchema = z
  .object({
    source: InboxEventSourceSchema,
    inbox_id: z
      .uuid()
      .meta({
        description: 'The ID of the inbox.',
        examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
      }),
    inbox: InboxSchema.meta({
      description:
        'The inbox as it is when the webhook is sent. Absent when the inbox no longer exists.',
    }).exactOptional(),
  })
  .meta({ description: 'The data of an `inbox.created` or `inbox.updated` event.' })

export type InboxEventData = z.infer<typeof InboxEventDataSchema>

export const InboxDeletedEventDataSchema = z
  .object({
    source: InboxEventSourceSchema,
    inbox_id: z
      .uuid()
      .meta({
        description: 'The ID of the inbox.',
        examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
      }),
  })
  .meta({ description: 'The data of an `inbox.deleted` event.' })

export type InboxDeletedEventData = z.infer<typeof InboxDeletedEventDataSchema>

export const InboxThreadEmailEventDataSchema = z
  .object({
    source: InboxEventSourceSchema,
    inbox_id: z
      .uuid()
      .meta({
        description: 'The ID of the inbox.',
        examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
      }),
    thread_id: z
      .uuid()
      .meta({
        description: 'The ID of the thread.',
        examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
      }),
    email_id: z
      .uuid()
      .meta({
        description: 'The ID of the email.',
        examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
      }),
    thread: InboxThreadSummarySchema.meta({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }).exactOptional(),
    email: InboxEventEmailSchema.meta({
      description:
        'The email as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Thread Email. Absent when the email no longer exists.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The data of an `inbox.thread.created`, `inbox.email.received` or `inbox.email.sent` event.',
  })

export type InboxThreadEmailEventData = z.infer<typeof InboxThreadEmailEventDataSchema>

export const InboxThreadFolderUpdatedEventDataSchema = z
  .object({
    from: z
      .enum(['inbox', 'archive', 'spam', 'trash'])
      .meta({ description: 'The folder the thread was in.', examples: ['inbox'] }),
    to: z
      .enum(['inbox', 'archive', 'spam', 'trash'])
      .meta({ description: 'The folder the thread moved to.', examples: ['archive'] }),
    source: InboxEventSourceSchema,
    inbox_id: z
      .uuid()
      .meta({
        description: 'The ID of the inbox.',
        examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
      }),
    thread_id: z
      .uuid()
      .meta({
        description: 'The ID of the thread.',
        examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
      }),
    thread: InboxThreadSummarySchema.meta({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }).exactOptional(),
  })
  .meta({ description: 'The data of an `inbox.thread.folder.updated` event.' })

export type InboxThreadFolderUpdatedEventData = z.infer<
  typeof InboxThreadFolderUpdatedEventDataSchema
>

export const InboxThreadAssignedEventDataSchema = z
  .object({
    assignee_email: z
      .string()
      .nullable()
      .meta({
        description: 'The email of the member the thread is now assigned to.',
        examples: ['ada@acme.com'],
      }),
    assigned_by_email: z
      .string()
      .nullable()
      .meta({
        description:
          'The email of the member who made the assignment. Null when no member made it.',
        examples: ['grace@acme.com'],
      }),
    previous_assignee_email: z
      .string()
      .nullable()
      .meta({
        description:
          'The email of the member the thread was assigned to before. Null when it was unassigned.',
        examples: [null],
      }),
    source: InboxEventSourceSchema,
    inbox_id: z
      .uuid()
      .meta({
        description: 'The ID of the inbox.',
        examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
      }),
    thread_id: z
      .uuid()
      .meta({
        description: 'The ID of the thread.',
        examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
      }),
    thread: InboxThreadSummarySchema.meta({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }).exactOptional(),
  })
  .meta({ description: 'The data of an `inbox.thread.assigned` event.' })

export type InboxThreadAssignedEventData = z.infer<typeof InboxThreadAssignedEventDataSchema>

export const InboxThreadUnassignedEventDataSchema = z
  .object({
    previous_assignee_email: z
      .string()
      .nullable()
      .meta({
        description: 'The email of the member the thread was assigned to.',
        examples: ['ada@acme.com'],
      }),
    source: InboxEventSourceSchema,
    inbox_id: z
      .uuid()
      .meta({
        description: 'The ID of the inbox.',
        examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
      }),
    thread_id: z
      .uuid()
      .meta({
        description: 'The ID of the thread.',
        examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
      }),
    thread: InboxThreadSummarySchema.meta({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }).exactOptional(),
  })
  .meta({ description: 'The data of an `inbox.thread.unassigned` event.' })

export type InboxThreadUnassignedEventData = z.infer<typeof InboxThreadUnassignedEventDataSchema>

export const InboxThreadLabelsUpdatedEventDataSchema = z
  .object({
    added: z
      .array(InboxThreadLabelSchema)
      .meta({ description: 'The labels applied to the thread.' }),
    removed: z
      .array(InboxThreadLabelSchema)
      .meta({ description: 'The labels removed from the thread.' }),
    source: InboxEventSourceSchema,
    inbox_id: z
      .uuid()
      .meta({
        description: 'The ID of the inbox.',
        examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
      }),
    thread_id: z
      .uuid()
      .meta({
        description: 'The ID of the thread.',
        examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
      }),
    thread: InboxThreadSummarySchema.meta({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The data of an `inbox.thread.labels.updated` event. Adding labels fills only `added`. Removing one label fills only `removed`. Setting the labels of a thread can fill both.',
  })

export type InboxThreadLabelsUpdatedEventData = z.infer<
  typeof InboxThreadLabelsUpdatedEventDataSchema
>

export const InboxDraftEventDataSchema = z
  .object({
    source: InboxEventSourceSchema,
    inbox_id: z
      .uuid()
      .meta({
        description: 'The ID of the inbox.',
        examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
      }),
    thread_id: z
      .uuid()
      .meta({
        description: 'The ID of the thread. Only on reply drafts.',
        examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
      })
      .exactOptional(),
    draft_id: z
      .uuid()
      .meta({
        description: 'The ID of the draft.',
        examples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'],
      }),
    thread: InboxThreadSummarySchema.meta({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists. Only on reply drafts.',
    }).exactOptional(),
    draft: InboxEventDraftSchema.meta({
      description:
        'The draft as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Draft. Absent when the draft no longer exists.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The data of an `inbox.draft.created`, `inbox.draft.updated` or `inbox.draft.deleted` event.',
  })

export type InboxDraftEventData = z.infer<typeof InboxDraftEventDataSchema>

export const InboxDraftSentEventDataSchema = z
  .object({
    source: InboxEventSourceSchema,
    inbox_id: z
      .uuid()
      .meta({
        description: 'The ID of the inbox.',
        examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
      }),
    thread_id: z
      .uuid()
      .meta({
        description: 'The ID of the thread.',
        examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
      }),
    email_id: z
      .uuid()
      .meta({
        description: 'The ID of the email.',
        examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
      }),
    draft_id: z
      .uuid()
      .meta({
        description: 'The ID of the draft.',
        examples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'],
      }),
    thread: InboxThreadSummarySchema.meta({
      description:
        'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
    }).exactOptional(),
    email: InboxEventEmailSchema.meta({
      description:
        'The email as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Thread Email. Only when the email is already on the thread when the webhook is sent.',
    }).exactOptional(),
    draft: InboxEventDraftSchema.meta({
      description:
        'The draft as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Draft. Absent when the draft no longer exists.',
    }).exactOptional(),
  })
  .meta({ description: 'The data of an `inbox.draft.sent` event.' })

export type InboxDraftSentEventData = z.infer<typeof InboxDraftSentEventDataSchema>

export const InboxCreatedEventSchema = z.object({
  type: z.literal('inbox.created').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxEventDataSchema,
})

export type InboxCreatedEvent = z.infer<typeof InboxCreatedEventSchema>

export const InboxUpdatedEventSchema = z.object({
  type: z.literal('inbox.updated').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxEventDataSchema,
})

export type InboxUpdatedEvent = z.infer<typeof InboxUpdatedEventSchema>

export const InboxDeletedEventSchema = z.object({
  type: z.literal('inbox.deleted').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxDeletedEventDataSchema,
})

export type InboxDeletedEvent = z.infer<typeof InboxDeletedEventSchema>

export const InboxThreadCreatedEventSchema = z.object({
  type: z.literal('inbox.thread.created').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxThreadEmailEventDataSchema,
})

export type InboxThreadCreatedEvent = z.infer<typeof InboxThreadCreatedEventSchema>

export const InboxEmailReceivedEventSchema = z.object({
  type: z.literal('inbox.email.received').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxThreadEmailEventDataSchema,
})

export type InboxEmailReceivedEvent = z.infer<typeof InboxEmailReceivedEventSchema>

export const InboxEmailSentEventSchema = z.object({
  type: z.literal('inbox.email.sent').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxThreadEmailEventDataSchema,
})

export type InboxEmailSentEvent = z.infer<typeof InboxEmailSentEventSchema>

export const InboxThreadFolderUpdatedEventSchema = z.object({
  type: z.literal('inbox.thread.folder.updated').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxThreadFolderUpdatedEventDataSchema,
})

export type InboxThreadFolderUpdatedEvent = z.infer<typeof InboxThreadFolderUpdatedEventSchema>

export const InboxThreadAssignedEventSchema = z.object({
  type: z.literal('inbox.thread.assigned').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxThreadAssignedEventDataSchema,
})

export type InboxThreadAssignedEvent = z.infer<typeof InboxThreadAssignedEventSchema>

export const InboxThreadUnassignedEventSchema = z.object({
  type: z.literal('inbox.thread.unassigned').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxThreadUnassignedEventDataSchema,
})

export type InboxThreadUnassignedEvent = z.infer<typeof InboxThreadUnassignedEventSchema>

export const InboxThreadLabelsUpdatedEventSchema = z.object({
  type: z.literal('inbox.thread.labels.updated').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxThreadLabelsUpdatedEventDataSchema,
})

export type InboxThreadLabelsUpdatedEvent = z.infer<typeof InboxThreadLabelsUpdatedEventSchema>

export const InboxDraftCreatedEventSchema = z.object({
  type: z.literal('inbox.draft.created').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxDraftEventDataSchema,
})

export type InboxDraftCreatedEvent = z.infer<typeof InboxDraftCreatedEventSchema>

export const InboxDraftUpdatedEventSchema = z.object({
  type: z.literal('inbox.draft.updated').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxDraftEventDataSchema,
})

export type InboxDraftUpdatedEvent = z.infer<typeof InboxDraftUpdatedEventSchema>

export const InboxDraftSentEventSchema = z.object({
  type: z.literal('inbox.draft.sent').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxDraftSentEventDataSchema,
})

export type InboxDraftSentEvent = z.infer<typeof InboxDraftSentEventSchema>

export const InboxDraftDeletedEventSchema = z.object({
  type: z.literal('inbox.draft.deleted').meta({ description: 'The event type.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  data: InboxDraftEventDataSchema,
})

export type InboxDraftDeletedEvent = z.infer<typeof InboxDraftDeletedEventSchema>

export const PaginationLimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(1).max(100),
)
export const PaginationAfterParamsSchema = z.string()
export const PaginationBeforeParamsSchema = z.string()
export const InboxIdOrEmailAddressParamsSchema = z.string()

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getEmailsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListEmailsResponseSchema,
})

export const postEmailsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().max(256).exactOptional() }),
  json: SendEmailRequestSchema,
  response: SendEmailResponseSchema,
})

export const getEmailsEmailIdHandler = defineHandler({
  param: z.object({ email_id: z.string() }),
  response: EmailSchema,
})

export const patchEmailsEmailIdHandler = defineHandler({
  param: z.object({ email_id: z.string() }),
  response: UpdateEmailOptionsSchema,
})

export const postEmailsEmailIdCancelHandler = defineHandler({
  param: z.object({ email_id: z.string() }),
  response: EmailSchema,
})

export const postEmailsEmailIdShareHandler = defineHandler({
  param: z.object({ email_id: z.string() }),
  json: ShareEmailOptionsSchema,
  response: ShareEmailResponseSchema,
})

export const postEmailsBatchHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().max(256).exactOptional() }),
  json: z.array(SendEmailRequestSchema),
  response: CreateBatchEmailsResponseSchema,
})

export const getEmailsEmailIdAttachmentsHandler = defineHandler({
  param: z.object({ email_id: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    after: z.uuid().exactOptional(),
    before: z.uuid().exactOptional(),
  }),
  response: ListAttachmentsResponseSchema,
})

export const getEmailsEmailIdAttachmentsAttachmentIdHandler = defineHandler({
  param: z.object({ email_id: z.uuid(), attachment_id: z.uuid() }),
  response: RetrievedAttachmentSchema,
})

export const getEmailsReceivingHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    after: z.uuid().exactOptional(),
    before: z.uuid().exactOptional(),
    to: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(20),
      )
      .exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
  }),
  response: ListReceivedEmailsResponseSchema,
})

export const getEmailsReceivingEmailIdHandler = defineHandler({
  param: z.object({ email_id: z.uuid() }),
  response: GetReceivedEmailResponseSchema,
})

export const getEmailsReceivingEmailIdAttachmentsHandler = defineHandler({
  param: z.object({ email_id: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    after: z.uuid().exactOptional(),
    before: z.uuid().exactOptional(),
  }),
  response: ListAttachmentsResponseSchema,
})

export const getEmailsReceivingEmailIdAttachmentsAttachmentIdHandler = defineHandler({
  param: z.object({ email_id: z.uuid(), attachment_id: z.uuid() }),
  response: RetrievedAttachmentSchema,
})

export const getEmailsMetricsHandler = defineHandler({
  query: z.object({
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    timezone: z.string().default('UTC').exactOptional(),
    granularity: z.enum(['hourly', 'daily', 'weekly', 'monthly']).default('daily').exactOptional(),
    metrics: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    dimensions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['period', 'domain', 'email', 'broadcast'])),
      )
      .exactOptional(),
    domain_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    email_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    broadcast_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
  }),
  response: GetEmailsMetricsResponseSchema,
})

export const getDomainsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListDomainsResponseSchema,
})

export const postDomainsHandler = defineHandler({
  json: CreateDomainRequestSchema,
  response: CreateDomainResponseSchema,
})

export const getDomainsDomainIdHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  response: DomainSchema,
})

export const deleteDomainsDomainIdHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  response: DeleteDomainResponseSchema,
})

export const patchDomainsDomainIdHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  json: UpdateDomainOptionsSchema,
  response: UpdateDomainResponseSuccessSchema,
})

export const postDomainsDomainIdVerifyHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  json: VerifyDomainOptionsSchema,
  response: VerifyDomainResponseSchema,
})

export const postDomainsDomainIdForgeHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  json: EnableForgeRequestSchema,
  response: DomainSchema,
})

export const postDomainsClaimHandler = defineHandler({
  json: CreateDomainClaimRequestSchema,
  response: DomainClaimSchema,
})

export const getDomainsDomainIdClaimHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  response: DomainClaimSchema,
})

export const postDomainsDomainIdClaimVerifyHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  response: DomainClaimSchema,
})

export const getApiKeysHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListApiKeysResponseSchema,
})

export const postApiKeysHandler = defineHandler({
  json: CreateApiKeyRequestSchema,
  response: CreateApiKeyResponseSchema,
})

export const deleteApiKeysApiKeyIdHandler = defineHandler({
  param: z.object({ api_key_id: z.string() }),
  response: DeleteApiKeyResponseSchema,
})

export const patchApiKeysApiKeyIdHandler = defineHandler({
  param: z.object({ api_key_id: z.string() }),
  json: UpdateApiKeyRequestSchema,
  response: UpdateApiKeyResponseSchema,
})

export const getOauthGrantsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListOAuthGrantsResponseSchema,
})

export const deleteOauthGrantsOauthGrantIdHandler = defineHandler({
  param: z.object({ oauth_grant_id: z.string() }),
  response: RevokeOAuthGrantResponseSchema,
})

export const getTemplatesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListTemplatesResponseSuccessSchema,
})

export const postTemplatesHandler = defineHandler({
  json: CreateTemplateRequestSchema,
  response: CreateTemplateResponseSuccessSchema,
})

export const getTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TemplateSchema,
})

export const deleteTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RemoveTemplateResponseSuccessSchema,
})

export const patchTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateTemplateOptionsSchema,
  response: UpdateTemplateResponseSuccessSchema,
})

export const postTemplatesIdPublishHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PublishTemplateResponseSuccessSchema,
})

export const postTemplatesIdDuplicateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DuplicateTemplateResponseSuccessSchema,
})

export const getAudiencesHandler = defineHandler({ response: ListAudiencesResponseSuccessSchema })

export const postAudiencesHandler = defineHandler({
  json: CreateAudienceOptionsSchema,
  response: CreateAudienceResponseSuccessSchema,
})

export const getAudiencesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetAudienceResponseSuccessSchema,
})

export const deleteAudiencesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RemoveAudienceResponseSuccessSchema,
})

export const getContactsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListContactsResponseSuccessSchema,
})

export const postContactsHandler = defineHandler({
  json: CreateContactOptionsSchema,
  response: CreateContactResponseSuccessSchema,
})

export const getContactsImportsHandler = defineHandler({
  query: z.object({
    status: z.enum(['queued', 'in_progress', 'completed', 'failed']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListContactImportsResponseSuccessSchema,
})

export const postContactsImportsHandler = defineHandler({
  form: CreateContactImportOptionsSchema,
  response: CreateContactImportResponseSuccessSchema,
})

export const getContactsImportsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: GetContactImportResponseSuccessSchema,
})

export const getContactsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetContactResponseSuccessSchema,
})

export const deleteContactsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RemoveContactResponseSuccessSchema,
})

export const patchContactsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateContactOptionsSchema,
  response: UpdateContactResponseSuccessSchema,
})

export const getContactsContactIdSegmentsHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListContactSegmentsResponseSuccessSchema,
})

export const postContactsContactIdSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ contact_id: z.string(), segment_id: z.string() }),
  response: AddContactToSegmentResponseSuccessSchema,
})

export const deleteContactsContactIdSegmentsSegmentIdHandler = defineHandler({
  param: z.object({ contact_id: z.string(), segment_id: z.string() }),
  response: RemoveContactFromSegmentResponseSuccessSchema,
})

export const getContactsContactIdTopicsHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: GetContactTopicsResponseSuccessSchema,
})

export const patchContactsContactIdTopicsHandler = defineHandler({
  param: z.object({ contact_id: z.string() }),
  json: UpdateContactTopicsOptionsSchema,
  response: UpdateContactTopicsResponseSuccessSchema,
})

export const getBroadcastsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListBroadcastsResponseSuccessSchema,
})

export const postBroadcastsHandler = defineHandler({
  json: CreateBroadcastOptionsSchema,
  response: CreateBroadcastResponseSuccessSchema,
})

export const getBroadcastsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetBroadcastResponseSuccessSchema,
})

export const deleteBroadcastsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RemoveBroadcastResponseSuccessSchema,
})

export const patchBroadcastsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateBroadcastOptionsSchema,
  response: UpdateBroadcastResponseSuccessSchema,
})

export const postBroadcastsIdSendHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SendBroadcastOptionsSchema,
  response: SendBroadcastResponseSuccessSchema,
})

export const postBroadcastsIdCancelHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: CancelBroadcastResponseSuccessSchema,
})

export const postBroadcastsIdDuplicateHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: DuplicateBroadcastResponseSuccessSchema,
})

export const getBroadcastsIdRecipientsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    type: z.enum([
      'sent',
      'delivered',
      'opened',
      'clicked',
      'bounced',
      'complained',
      'unsubscribed',
      'suppressed',
    ]),
    email: z.string().exactOptional(),
    bounce_type: z.enum(['permanent', 'transient', 'undetermined']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListBroadcastRecipientsResponseSuccessSchema,
})

export const getBroadcastsIdClickedLinksHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListBroadcastClickedLinksResponseSuccessSchema,
})

export const getWebhooksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    after: z.uuid().exactOptional(),
    before: z.uuid().exactOptional(),
  }),
  response: ListWebhooksResponseSchema,
})

export const postWebhooksHandler = defineHandler({
  json: CreateWebhookRequestSchema,
  response: CreateWebhookResponseSchema,
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid() }),
  response: GetWebhookResponseSchema,
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid() }),
  response: DeleteWebhookResponseSchema,
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid() }),
  json: UpdateWebhookRequestSchema,
  response: UpdateWebhookResponseSchema,
})

export const postWebhooksWebhookIdSigningSecretRotateHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid() }),
  response: RotateWebhookSigningSecretResponseSchema,
})

export const getWebhooksWebhookIdEventsHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: ListWebhookEventsResponseSchema,
})

export const getWebhooksWebhookIdEventsEventIdHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid(), event_id: z.string() }),
  response: GetWebhookEventResponseSchema,
})

export const postWebhooksWebhookIdEventsEventIdReplayHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid(), event_id: z.string() }),
  response: ReplayWebhookEventResponseSchema,
})

export const getWebhooksWebhookIdEventsEventIdAttemptsHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid(), event_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: ListWebhookEventAttemptsResponseSchema,
})

export const getSegmentsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListSegmentsResponseSuccessSchema,
})

export const postSegmentsHandler = defineHandler({
  json: CreateSegmentOptionsSchema,
  response: CreateSegmentResponseSuccessSchema,
})

export const getSegmentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetSegmentResponseSuccessSchema,
})

export const deleteSegmentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RemoveSegmentResponseSuccessSchema,
})

export const patchSegmentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateSegmentOptionsSchema,
  response: UpdateSegmentResponseSuccessSchema,
})

export const getSegmentsIdContactsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListContactsResponseSuccessSchema,
})

export const getTopicsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListTopicsResponseSuccessSchema,
})

export const postTopicsHandler = defineHandler({
  json: CreateTopicOptionsSchema,
  response: CreateTopicResponseSuccessSchema,
})

export const getTopicsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetTopicResponseSuccessSchema,
})

export const deleteTopicsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RemoveTopicResponseSuccessSchema,
})

export const patchTopicsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateTopicOptionsSchema,
  response: UpdateTopicResponseSuccessSchema,
})

export const getContactPropertiesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListContactPropertiesResponseSuccessSchema,
})

export const postContactPropertiesHandler = defineHandler({
  json: CreateContactPropertyOptionsSchema,
  response: CreateContactPropertyResponseSuccessSchema,
})

export const getContactPropertiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetContactPropertyResponseSuccessSchema,
})

export const deleteContactPropertiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RemoveContactPropertyResponseSuccessSchema,
})

export const patchContactPropertiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateContactPropertyOptionsSchema,
  response: UpdateContactPropertyResponseSuccessSchema,
})

export const getLogsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListLogsResponseSchema,
})

export const getLogsLogIdHandler = defineHandler({
  param: z.object({ log_id: z.uuid() }),
  response: LogSchema,
})

export const getAutomationsHandler = defineHandler({
  query: z.object({
    status: z.enum(['enabled', 'disabled']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListAutomationsResponseSchema,
})

export const postAutomationsHandler = defineHandler({
  json: CreateAutomationRequestSchema,
  response: CreateAutomationResponseSchema,
})

export const getAutomationsAutomationIdHandler = defineHandler({
  param: z.object({ automation_id: z.uuid() }),
  response: AutomationSchema,
})

export const deleteAutomationsAutomationIdHandler = defineHandler({
  param: z.object({ automation_id: z.uuid() }),
  response: DeleteAutomationResponseSchema,
})

export const patchAutomationsAutomationIdHandler = defineHandler({
  param: z.object({ automation_id: z.uuid() }),
  json: PatchAutomationRequestSchema,
  response: PatchAutomationResponseSchema,
})

export const postAutomationsAutomationIdDuplicateHandler = defineHandler({
  param: z.object({ automation_id: z.uuid() }),
  response: DuplicateAutomationResponseSchema,
})

export const postAutomationsAutomationIdStopHandler = defineHandler({
  param: z.object({ automation_id: z.uuid() }),
  response: StopAutomationResponseSchema,
})

export const getAutomationsAutomationIdRunsHandler = defineHandler({
  param: z.object({ automation_id: z.uuid() }),
  query: z.object({
    status: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListAutomationRunsResponseSchema,
})

export const getAutomationsAutomationIdRunsRunIdHandler = defineHandler({
  param: z.object({ automation_id: z.uuid(), run_id: z.uuid() }),
  response: AutomationRunSchema,
})

export const postAutomationsAutomationIdRunsRunIdCancelHandler = defineHandler({
  param: z.object({ automation_id: z.uuid(), run_id: z.uuid() }),
  response: CancelAutomationRunResponseSchema,
})

export const getEventsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListEventsResponseSchema,
})

export const postEventsHandler = defineHandler({
  json: CreateEventRequestSchema,
  response: CreateEventResponseSchema,
})

export const postEventsSendHandler = defineHandler({
  json: SendEventRequestSchema,
  response: SendEventResponseSchema,
})

export const getEventsIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string() }),
  response: EventSchema,
})

export const deleteEventsIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string() }),
  response: RemoveEventResponseSchema,
})

export const patchEventsIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string() }),
  json: UpdateEventRequestSchema,
  response: UpdateEventResponseSchema,
})

export const getSuppressionsHandler = defineHandler({
  query: z.object({
    origin: z.enum(['bounce', 'complaint', 'manual']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListSuppressionsResponseSuccessSchema,
})

export const postSuppressionsHandler = defineHandler({
  json: CreateSuppressionOptionsSchema,
  response: CreateSuppressionResponseSuccessSchema,
})

export const postSuppressionsBatchAddHandler = defineHandler({
  json: BatchAddSuppressionsOptionsSchema,
  response: BatchAddSuppressionsResponseSuccessSchema,
})

export const postSuppressionsBatchRemoveHandler = defineHandler({
  json: BatchRemoveSuppressionsOptionsSchema,
  response: BatchRemoveSuppressionsResponseSuccessSchema,
})

export const getSuppressionsSuppressionHandler = defineHandler({
  param: z.object({ suppression: z.string() }),
  response: GetSuppressionResponseSuccessSchema,
})

export const deleteSuppressionsSuppressionHandler = defineHandler({
  param: z.object({ suppression: z.string() }),
  response: RemoveSuppressionResponseSuccessSchema,
})

export const getUsageHandler = defineHandler({ response: GetUsageResponseSuccessSchema })

export const getInboxesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListInboxesResponseSuccessSchema,
})

export const postInboxesHandler = defineHandler({
  json: CreateInboxOptionsSchema,
  response: CreateInboxResponseSuccessSchema,
})

export const getInboxesInboxIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  response: InboxSchema,
})

export const deleteInboxesInboxIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  response: RemoveInboxResponseSuccessSchema,
})

export const patchInboxesInboxIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  json: UpdateInboxOptionsSchema,
  response: UpdateInboxResponseSuccessSchema,
})

export const getInboxesInboxIdAgentHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  response: InboxAgentSchema,
})

export const patchInboxesInboxIdAgentHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  json: UpdateInboxAgentOptionsSchema,
  response: UpdateInboxAgentResponseSuccessSchema,
})

export const getInboxesInboxIdLabelsHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  response: ListInboxLabelsResponseSuccessSchema,
})

export const postInboxesInboxIdLabelsHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  json: CreateInboxLabelOptionsSchema,
  response: CreateInboxLabelResponseSuccessSchema,
})

export const deleteInboxesInboxIdLabelsLabelIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), label_id: z.uuid() }),
  response: RemoveInboxLabelResponseSuccessSchema,
})

export const patchInboxesInboxIdLabelsLabelIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), label_id: z.uuid() }),
  json: UpdateInboxLabelOptionsSchema,
  response: UpdateInboxLabelResponseSuccessSchema,
})

export const getInboxesInboxIdThreadsHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  query: z.object({
    folders: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['inbox', 'archive', 'spam', 'sent', 'trash'])),
      )
      .exactOptional(),
    labels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).max(50),
      )
      .exactOptional(),
    read: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListInboxThreadsResponseSuccessSchema,
})

export const getInboxesInboxIdThreadsSearchHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  query: z.object({
    query: z.string().max(256).exactOptional(),
    from: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(20),
      )
      .exactOptional(),
    to: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(20),
      )
      .exactOptional(),
    cc: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(20),
      )
      .exactOptional(),
    bcc: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(20),
      )
      .exactOptional(),
    has_attachment: z.stringbool().exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    folders: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['inbox', 'archive', 'spam', 'sent', 'trash'])),
      )
      .exactOptional(),
    labels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).max(50),
      )
      .exactOptional(),
    read: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: SearchInboxThreadsResponseSuccessSchema,
})

export const getInboxesInboxIdThreadsThreadIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), thread_id: z.uuid() }),
  response: InboxThreadSummarySchema,
})

export const deleteInboxesInboxIdThreadsThreadIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), thread_id: z.uuid() }),
  response: RemoveInboxThreadResponseSuccessSchema,
})

export const patchInboxesInboxIdThreadsThreadIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), thread_id: z.uuid() }),
  json: UpdateInboxThreadOptionsSchema,
  response: InboxThreadSummarySchema,
})

export const putInboxesInboxIdThreadsThreadIdLabelsHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), thread_id: z.uuid() }),
  json: SetInboxThreadLabelsOptionsSchema,
  response: InboxThreadLabelListSchema,
})

export const postInboxesInboxIdThreadsThreadIdLabelsHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), thread_id: z.uuid() }),
  json: AddInboxThreadLabelsOptionsSchema,
  response: InboxThreadLabelListSchema,
})

export const deleteInboxesInboxIdThreadsThreadIdLabelsLabelIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), thread_id: z.uuid(), label_id: z.uuid() }),
  response: InboxThreadLabelListSchema,
})

export const getInboxesInboxIdThreadsThreadIdEmailsHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), thread_id: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListInboxThreadEmailsResponseSuccessSchema,
})

export const getInboxesInboxIdThreadsThreadIdEmailsEmailIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), thread_id: z.uuid(), email_id: z.uuid() }),
  response: InboxThreadEmailSchema,
})

export const postInboxesInboxIdThreadsThreadIdEmailsEmailIdReplyHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), thread_id: z.uuid(), email_id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().min(1).max(256).exactOptional() }),
  json: ReplyInboxThreadEmailOptionsSchema,
  response: ReplyInboxThreadEmailResponseSuccessSchema,
})

export const postInboxesInboxIdThreadsThreadIdEmailsEmailIdForwardHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), thread_id: z.uuid(), email_id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().min(1).max(256).exactOptional() }),
  json: ForwardInboxThreadEmailOptionsSchema,
  response: ForwardInboxThreadEmailResponseSuccessSchema,
})

export const getInboxesInboxIdDraftsHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: ListInboxDraftsResponseSuccessSchema,
})

export const postInboxesInboxIdDraftsHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  header: z.object({ 'idempotency-key': z.string().min(1).max(256).exactOptional() }),
  json: CreateInboxDraftOptionsSchema,
  response: CreateInboxDraftResponseSuccessSchema,
})

export const getInboxesInboxIdDraftsDraftIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), draft_id: z.uuid() }),
  response: InboxDraftSchema,
})

export const deleteInboxesInboxIdDraftsDraftIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), draft_id: z.uuid() }),
  response: RemoveInboxDraftResponseSuccessSchema,
})

export const patchInboxesInboxIdDraftsDraftIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), draft_id: z.uuid() }),
  json: UpdateInboxDraftOptionsSchema,
  response: UpdateInboxDraftResponseSuccessSchema,
})

export const postInboxesInboxIdDraftsDraftIdSendHandler = defineHandler({
  param: z.object({ inbox_id: z.string(), draft_id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().min(1).max(256).exactOptional() }),
  json: SendInboxDraftOptionsSchema,
  response: SendInboxDraftResponseSuccessSchema,
})
