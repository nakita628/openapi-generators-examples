import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const EmailTemplateInputSchema = Type.Object(
  {
    id: Type.String({ description: 'The id of the published email template.' }),
    variables: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.String(), Type.Number()]), {
        description: 'Template variables object with key/value pairs.',
        examples: [{ variableName: 'Sign up now', variableName2: 123 }],
      }),
    ),
  },
  { ref: 'EmailTemplateInput' },
)

export type EmailTemplateInput = Static<typeof EmailTemplateInputSchema>

export const AttachmentSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'Content of an attached file.' })),
    filename: Type.Optional(Type.String({ description: 'Name of attached file.' })),
    path: Type.Optional(Type.String({ description: 'Path where the attachment file is hosted' })),
    content_type: Type.Optional(
      Type.String({
        description:
          'Optional content type for the attachment, if not set it will be derived from the filename property',
      }),
    ),
    content_id: Type.Optional(
      Type.String({
        description:
          'Content ID for embedding inline images using cid references (e.g., cid:image001).',
      }),
    ),
  },
  { ref: 'Attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const TagSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the email tag. It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the email tag.It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
      }),
    ),
  },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const SendEmailRequestSchema = Type.Object(
  {
    from: Type.String({
      description:
        'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
    }),
    to: Type.Union([Type.String(), Type.Array(Type.String(), { minItems: 1, maxItems: 50 })], {
      description:
        'Recipient email address. For multiple addresses, send as an array of strings. Max 50.',
    }),
    subject: Type.String({ description: 'Email subject.' }),
    bcc: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String())], {
        description:
          'Bcc recipient email address. For multiple addresses, send as an array of strings.',
      }),
    ),
    cc: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String())], {
        description:
          'Cc recipient email address. For multiple addresses, send as an array of strings.',
      }),
    ),
    reply_to: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String())], {
        description: 'Reply-to email address. For multiple addresses, send as an array of strings.',
      }),
    ),
    html: Type.Optional(Type.String({ description: 'The HTML version of the message.' })),
    text: Type.Optional(Type.String({ description: 'The plain text version of the message.' })),
    template: Type.Optional(
      Type.Intersect([
        EmailTemplateInputSchema,
        Type.Any({
          description:
            'Use a published template to send the email. If provided, do not include html or text.',
        }),
      ]),
    ),
    headers: Type.Optional(Type.Object({}, { description: 'Custom headers to add to the email.' })),
    scheduled_at: Type.Optional(
      Type.String({
        description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
      }),
    ),
    attachments: Type.Optional(Type.Array(AttachmentSchema)),
    tags: Type.Optional(Type.Array(TagSchema)),
    topic_id: Type.Optional(
      Type.String({
        description:
          "The topic ID to scope the email to. If the recipient is a contact and opted-in to the topic, the email is sent. If opted-out, the email is not sent. If the recipient is not a contact, the email is sent if the topic's default subscription is opt_in.",
      }),
    ),
  },
  { ref: 'SendEmailRequest' },
)

export type SendEmailRequest = Static<typeof SendEmailRequestSchema>

export const SendEmailResponseSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'The ID of the sent email.' })) },
  { ref: 'SendEmailResponse' },
)

export type SendEmailResponse = Static<typeof SendEmailResponseSchema>

export const UpdateEmailOptionsSchema = Type.Object(
  {
    scheduled_at: Type.Optional(
      Type.String({
        description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
      }),
    ),
  },
  { ref: 'UpdateEmailOptions' },
)

export type UpdateEmailOptions = Static<typeof UpdateEmailOptionsSchema>

export const ShareEmailOptionsSchema = Type.Object(
  {
    expires_in: Type.Optional(
      Type.String({
        description:
          'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
      }),
    ),
  },
  { ref: 'ShareEmailOptions' },
)

export type ShareEmailOptions = Static<typeof ShareEmailOptionsSchema>

export const ShareEmailResponseSchema = Type.Object(
  {
    object: Type.Optional(Type.String({ description: 'The type of object.', examples: ['email'] })),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the email.',
        examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The shareable link, valid until it expires.',
        examples: ['https://resend.com/shared?token=eyJhbGciOiJIUzI1NiJ9...'],
      }),
    ),
  },
  { ref: 'ShareEmailResponse' },
)

export type ShareEmailResponse = Static<typeof ShareEmailResponseSchema>

export const EmailSchema = Type.Object(
  {
    object: Type.Optional(Type.String({ description: 'The type of object.', examples: ['email'] })),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the email.',
        examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
      }),
    ),
    message_id: Type.Optional(
      Type.String({
        description: 'The Message-ID header value of the email.',
        examples: ['<202301010000.4ef9a417@email.example.com>'],
      }),
    ),
    to: Type.Optional(
      Type.Array(Type.String({ description: 'The email addresses of the recipients.' }), {
        examples: [['delivered@resend.dev']],
      }),
    ),
    from: Type.Optional(
      Type.String({
        description: 'The email address of the sender.',
        examples: ['Acme <onboarding@resend.dev>'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the email was created.',
        examples: ['2023-04-03 22:13:42.674981+00'],
      }),
    ),
    subject: Type.Optional(
      Type.String({ description: 'The subject line of the email.', examples: ['Hello World'] }),
    ),
    html: Type.Optional(
      Type.String({
        description: 'The HTML body of the email.',
        examples: ['Congrats on sending your <strong>first email</strong>!'],
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The plain text body of the email.' })),
    bcc: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The email addresses of the blind carbon copy recipients.',
      }),
    ),
    cc: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The email addresses of the carbon copy recipients.',
      }),
    ),
    reply_to: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The email addresses to which replies should be sent.',
      }),
    ),
    last_event: Type.Optional(
      Type.Union(
        [
          Type.Literal('bounced'),
          Type.Literal('canceled'),
          Type.Literal('clicked'),
          Type.Literal('complained'),
          Type.Literal('delivered'),
          Type.Literal('delivery_delayed'),
          Type.Literal('failed'),
          Type.Literal('opened'),
          Type.Literal('queued'),
          Type.Literal('scheduled'),
          Type.Literal('sent'),
          Type.Literal('suppressed'),
        ],
        { description: 'The status of the email.', examples: ['delivered'] },
      ),
    ),
  },
  { ref: 'Email' },
)

export type Email = Static<typeof EmailSchema>

export const ListEmailsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(EmailSchema, { description: 'Array containing email information.' }),
    ),
  },
  { ref: 'ListEmailsResponse' },
)

export type ListEmailsResponse = Static<typeof ListEmailsResponseSchema>

export const EmailMetricsDataRowSchema = Type.Object(
  {
    period: Type.Optional(
      Type.String({ description: 'Present when `period` is in `dimensions`.' }),
    ),
    domain_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Present when `domain` is in `dimensions`.' }),
    ),
    domain_name: Type.Optional(
      Type.String({ description: 'Present when `domain` is in `dimensions`.' }),
    ),
    email_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Present when `email` is in `dimensions`.' }),
    ),
    broadcast_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Present when `broadcast` is in `dimensions`.' }),
    ),
    broadcast_name: Type.Optional(
      Type.String({ description: 'Present when `broadcast` is in `dimensions`.' }),
    ),
  },
  {
    ref: 'EmailMetricsDataRow',
    additionalProperties: Type.Number(),
    description:
      'A single breakdown row. Which dimension fields are present depends on the requested `dimensions`; which metric fields are present depends on the requested `metrics`.',
  },
)

export type EmailMetricsDataRow = Static<typeof EmailMetricsDataRowSchema>

export const GetEmailsMetricsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['metrics'] }),
    ),
    start_date: Type.Optional(
      Type.String({
        description: 'The start of the requested date range, as an ISO 8601 datetime.',
        examples: ['2026-07-01T00:00:00.000Z'],
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        description: 'The end of the requested date range, as an ISO 8601 datetime.',
        examples: ['2026-07-08T00:00:00.000Z'],
      }),
    ),
    metrics: Type.Optional(
      Type.Array(Type.String(), { description: 'The metrics included in the response.' }),
    ),
    dimensions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('period'),
          Type.Literal('domain'),
          Type.Literal('email'),
          Type.Literal('broadcast'),
        ]),
        { description: 'The dimensions the response is broken down by.' },
      ),
    ),
    granularity: Type.Optional(
      Type.Union(
        [
          Type.Literal('hourly'),
          Type.Literal('daily'),
          Type.Literal('weekly'),
          Type.Literal('monthly'),
        ],
        { description: 'The bucket size used when `period` is in `dimensions`.' },
      ),
    ),
    totals: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description: 'The requested metrics, totaled over the whole date range.',
      }),
    ),
    data: Type.Optional(
      Type.Array(EmailMetricsDataRowSchema, {
        description:
          'One row per unique combination of the requested `dimensions`. Omitted when `dimensions` is empty.',
      }),
    ),
  },
  { ref: 'GetEmailsMetricsResponse' },
)

export type GetEmailsMetricsResponse = Static<typeof GetEmailsMetricsResponseSchema>

export const GetUsageResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(Type.String({ description: 'The type of object.', examples: ['usage'] })),
    emails: Type.Optional(
      Type.Object({
        daily: Type.Optional(
          Type.Object({
            used: Type.Optional(
              Type.Integer({ description: 'Emails sent and received in the current day.' }),
            ),
            limit: Type.Optional(
              Type.Union([
                Type.Integer({
                  description:
                    'The daily plan limit, or `null` when the account has a monthly sending subscription.',
                }),
                Type.Null(),
              ]),
            ),
            sent: Type.Optional(Type.Integer({ description: 'Emails sent today.' })),
            received: Type.Optional(Type.Integer({ description: 'Emails received today.' })),
            resets_at: Type.Optional(
              Type.String({
                description: 'When the daily counter resets, as an ISO 8601 datetime.',
              }),
            ),
          }),
        ),
        monthly: Type.Optional(
          Type.Object({
            used: Type.Optional(
              Type.Integer({
                description: 'Emails sent and received in the current billing period.',
              }),
            ),
            limit: Type.Optional(Type.Integer({ description: 'The monthly plan limit.' })),
            sent: Type.Optional(Type.Integer({ description: 'Emails sent this billing period.' })),
            received: Type.Optional(
              Type.Integer({ description: 'Emails received this billing period.' }),
            ),
            resets_at: Type.Optional(
              Type.String({
                description: 'When the monthly counter resets, as an ISO 8601 datetime.',
              }),
            ),
          }),
        ),
      }),
    ),
    contacts: Type.Optional(
      Type.Object({
        used: Type.Optional(Type.Integer({ description: 'Contacts currently stored.' })),
        limit: Type.Optional(Type.Integer({ description: 'The plan limit.' })),
      }),
    ),
    segments: Type.Optional(
      Type.Object({
        used: Type.Optional(Type.Integer({ description: 'Segments currently created.' })),
        limit: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'The plan limit, or `null` when the account has a contacts subscription.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    broadcasts: Type.Optional(
      Type.Object({
        used: Type.Optional(Type.Integer({ description: 'Broadcasts sent.' })),
        limit: Type.Optional(
          Type.Null({ description: "Always `null`; broadcasts aren't limited." }),
        ),
      }),
    ),
    ai_credits: Type.Optional(
      Type.Object({
        used: Type.Optional(
          Type.Integer({ description: 'AI credits consumed in the current period.' }),
        ),
        limit: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'The plan limit, or `null` when unlimited.' }),
            Type.Null(),
          ]),
        ),
        next_increase_at: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'When the AI credit balance next increases, as an ISO 8601 datetime, or `null` when unknown.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    automation_runs: Type.Optional(
      Type.Object({
        used: Type.Optional(
          Type.Integer({ description: 'Automation runs in the current billing period.' }),
        ),
        limit: Type.Optional(Type.Integer({ description: 'The plan limit.' })),
        resets_at: Type.Optional(
          Type.String({ description: 'When the counter resets, as an ISO 8601 datetime.' }),
        ),
      }),
    ),
    domains: Type.Optional(
      Type.Object({
        used: Type.Optional(Type.Integer({ description: 'Domains currently added.' })),
        limit: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'The plan limit, or `null` when unlimited.' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    rate_limit: Type.Optional(
      Type.Object({
        limit: Type.Optional(
          Type.Integer({ description: 'The number of requests allowed per `duration`.' }),
        ),
        duration: Type.Optional(
          Type.String({ description: "The rate-limit window, e.g. `'1000ms'`." }),
        ),
      }),
    ),
  },
  { ref: 'GetUsageResponseSuccess' },
)

export type GetUsageResponseSuccess = Static<typeof GetUsageResponseSuccessSchema>

export const CreateBatchEmailsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ description: 'The ID of the sent email.' })),
        }),
      ),
    ),
  },
  { ref: 'CreateBatchEmailsResponse' },
)

export type CreateBatchEmailsResponse = Static<typeof CreateBatchEmailsResponseSchema>

export const DomainCapabilitiesSchema = Type.Object(
  {
    sending: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enable or disable sending emails from this domain.',
      }),
    ),
    receiving: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enable or disable receiving emails to this domain.',
      }),
    ),
  },
  {
    ref: 'DomainCapabilities',
    description:
      'Configure the domain capabilities for sending and receiving emails. At least one capability must be enabled.',
  },
)

export type DomainCapabilities = Static<typeof DomainCapabilitiesSchema>

export const CreateDomainRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the domain you want to create.' }),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('us-east-1'),
          Type.Literal('eu-west-1'),
          Type.Literal('sa-east-1'),
          Type.Literal('ap-northeast-1'),
        ],
        {
          description:
            'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
          default: 'us-east-1',
        },
      ),
    ),
    custom_return_path: Type.Optional(
      Type.String({
        description:
          "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
      }),
    ),
    open_tracking: Type.Optional(
      Type.Boolean({ description: 'Track the open rate of each email.' }),
    ),
    click_tracking: Type.Optional(
      Type.Boolean({ description: 'Track clicks within the body of each HTML email.' }),
    ),
    tls: Type.Optional(
      Type.Union([Type.Literal('opportunistic'), Type.Literal('enforced')], {
        description:
          "TLS mode. Opportunistic attempts secure connection but falls back to unencrypted. Enforced requires TLS or email won't be sent.",
        default: 'opportunistic',
      }),
    ),
    capabilities: Type.Optional(DomainCapabilitiesSchema),
    tracking_subdomain: Type.Optional(
      Type.String({ description: 'The subdomain to use for click and open tracking.' }),
    ),
  },
  { ref: 'CreateDomainRequest' },
)

export type CreateDomainRequest = Static<typeof CreateDomainRequestSchema>

export const DomainRecordSchema = Type.Object(
  {
    record: Type.Optional(
      Type.Union(
        [
          Type.Literal('SPF'),
          Type.Literal('DKIM'),
          Type.Literal('Receiving'),
          Type.Literal('Tracking'),
          Type.Literal('TrackingCAA'),
        ],
        {
          description:
            'The type of record (SPF for sending, DKIM for sending, Receiving for inbound emails, Tracking & TrackingCAA for click and open tracking).',
        },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the DNS record.' })),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('MX'), Type.Literal('TXT'), Type.Literal('CNAME'), Type.Literal('CAA')],
        { description: 'The DNS record type.' },
      ),
    ),
    ttl: Type.Optional(Type.String({ description: 'The time to live for the record.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('verified'),
          Type.Literal('failed'),
          Type.Literal('temporary_failure'),
          Type.Literal('not_started'),
        ],
        { description: 'The status of the record.' },
      ),
    ),
    value: Type.Optional(Type.String({ description: 'The value of the record.' })),
    priority: Type.Optional(
      Type.Integer({ description: 'The priority of the record (only applicable for MX records).' }),
    ),
  },
  { ref: 'DomainRecord' },
)

export type DomainRecord = Static<typeof DomainRecordSchema>

export const CreateDomainResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the domain.' })),
    name: Type.Optional(Type.String({ description: 'The name of the domain.' })),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the domain was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('verified'),
          Type.Literal('failed'),
          Type.Literal('not_started'),
          Type.Literal('partially_verified'),
          Type.Literal('partially_failed'),
        ],
        { description: 'The status of the domain.' },
      ),
    ),
    capabilities: Type.Optional(DomainCapabilitiesSchema),
    records: Type.Optional(Type.Array(DomainRecordSchema)),
    region: Type.Optional(Type.String({ description: 'The region where the domain is hosted.' })),
    open_tracking: Type.Optional(
      Type.Boolean({ description: 'Whether open tracking is enabled for this domain.' }),
    ),
    click_tracking: Type.Optional(
      Type.Boolean({ description: 'Whether click tracking is enabled for this domain.' }),
    ),
    tracking_subdomain: Type.Optional(
      Type.String({ description: 'The subdomain used for click and open tracking.' }),
    ),
  },
  { ref: 'CreateDomainResponse' },
)

export type CreateDomainResponse = Static<typeof CreateDomainResponseSchema>

export const UpdateDomainOptionsSchema = Type.Object(
  {
    open_tracking: Type.Optional(
      Type.Boolean({ description: 'Track the open rate of each email.' }),
    ),
    click_tracking: Type.Optional(
      Type.Boolean({ description: 'Track clicks within the body of each HTML email.' }),
    ),
    tls: Type.Optional(
      Type.Union([Type.Literal('opportunistic'), Type.Literal('enforced')], {
        description: 'enforced | opportunistic.',
        default: 'opportunistic',
      }),
    ),
    capabilities: Type.Optional(DomainCapabilitiesSchema),
    tracking_subdomain: Type.Optional(
      Type.String({ description: 'The subdomain to use for click and open tracking.' }),
    ),
  },
  { ref: 'UpdateDomainOptions' },
)

export type UpdateDomainOptions = Static<typeof UpdateDomainOptionsSchema>

export const DomainSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['domain'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the domain.',
        examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the domain.', examples: ['example.com'] }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('verified'),
          Type.Literal('failed'),
          Type.Literal('not_started'),
          Type.Literal('partially_verified'),
          Type.Literal('partially_failed'),
        ],
        { description: 'The status of the domain.', examples: ['not_started'] },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the domain was created.',
        examples: ['2023-04-26 20:21:26.347412+00'],
      }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'The region where the domain is hosted.',
        examples: ['us-east-1'],
      }),
    ),
    open_tracking: Type.Optional(
      Type.Boolean({ description: 'Whether open tracking is enabled for this domain.' }),
    ),
    click_tracking: Type.Optional(
      Type.Boolean({ description: 'Whether click tracking is enabled for this domain.' }),
    ),
    tracking_subdomain: Type.Optional(
      Type.String({ description: 'The subdomain used for click and open tracking.' }),
    ),
    capabilities: Type.Optional(DomainCapabilitiesSchema),
    records: Type.Optional(Type.Array(DomainRecordSchema)),
  },
  { ref: 'Domain' },
)

export type Domain = Static<typeof DomainSchema>

export const EnableForgeRequestSchema = Type.Object(
  {
    custom_return_path: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$',
        minLength: 2,
        maxLength: 63,
        description:
          "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
      }),
    ),
  },
  { ref: 'EnableForgeRequest' },
)

export type EnableForgeRequest = Static<typeof EnableForgeRequestSchema>

export const VerifyDomainOptionsSchema = Type.Object(
  {
    scope: Type.Optional(
      Type.Array(Type.Literal('forge'), {
        description:
          'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
      }),
    ),
  },
  { ref: 'VerifyDomainOptions' },
)

export type VerifyDomainOptions = Static<typeof VerifyDomainOptionsSchema>

export const CreateDomainClaimRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the domain you want to claim.' }),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('us-east-1'),
          Type.Literal('eu-west-1'),
          Type.Literal('sa-east-1'),
          Type.Literal('ap-northeast-1'),
        ],
        {
          description:
            'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
          default: 'us-east-1',
        },
      ),
    ),
    custom_return_path: Type.Optional(
      Type.String({
        description:
          "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
        default: 'send',
      }),
    ),
    open_tracking: Type.Optional(
      Type.Boolean({ description: 'Track the open rate of each email.' }),
    ),
    click_tracking: Type.Optional(
      Type.Boolean({ description: 'Track clicks within the body of each HTML email.' }),
    ),
    tracking_subdomain: Type.Optional(
      Type.String({ description: 'The subdomain to use for click and open tracking.' }),
    ),
  },
  { ref: 'CreateDomainClaimRequest' },
)

export type CreateDomainClaimRequest = Static<typeof CreateDomainClaimRequestSchema>

export const DomainClaimRecordSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('TXT', {
        description: 'The DNS record type. Always TXT for domain claims.',
        examples: ['TXT'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the DNS record (the domain being claimed).',
        examples: ['example.com'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'The value of the TXT record.',
        examples: ['resend-domain-verification=abc123'],
      }),
    ),
    ttl: Type.Optional(
      Type.String({ description: 'The time to live for the record.', examples: ['Auto'] }),
    ),
  },
  {
    ref: 'DomainClaimRecord',
    description: 'The TXT record to add to your DNS to prove ownership of the claimed domain.',
  },
)

export type DomainClaimRecord = Static<typeof DomainClaimRecordSchema>

export const DomainClaimSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['domain_claim'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the claim.',
        examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the domain being claimed.',
        examples: ['example.com'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('verified'),
          Type.Literal('completed'),
          Type.Literal('blocked'),
          Type.Literal('expired'),
          Type.Literal('superseded'),
          Type.Literal('canceled'),
          Type.Literal('failed'),
        ],
        { description: 'The status of the claim.', examples: ['pending'] },
      ),
    ),
    domain_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The ID of the placeholder domain created for the claim.',
          examples: ['a1b2c3d4-1176-453e-8fc1-35364d380206'],
        }),
        Type.Null(),
      ]),
    ),
    region: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('us-east-1'),
            Type.Literal('eu-west-1'),
            Type.Literal('sa-east-1'),
            Type.Literal('ap-northeast-1'),
          ],
          {
            description: 'The region where the claimed domain will send from.',
            examples: ['us-east-1'],
          },
        ),
        Type.Null(),
      ]),
    ),
    record: Type.Optional(DomainClaimRecordSchema),
    blocked_reason: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('grace_period'),
            Type.Literal('recent_owner_activity'),
            Type.Literal('pending_scheduled_emails'),
          ],
          { description: 'Why the claim is currently blocked, if applicable.', examples: [null] },
        ),
        Type.Null(),
      ]),
    ),
    failure_reason: Type.Optional(
      Type.Union([
        Type.String({ description: 'Why the claim failed, if applicable.', examples: [null] }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the claim was created.',
        examples: ['2023-04-26 20:21:26.347412+00'],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        description: 'The date and time the claim expires if not verified.',
        examples: ['2023-05-03 20:21:26.347412+00'],
      }),
    ),
  },
  { ref: 'DomainClaim' },
)

export type DomainClaim = Static<typeof DomainClaimSchema>

export const VerifyDomainResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['domain'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the domain.',
        examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
      }),
    ),
  },
  { ref: 'VerifyDomainResponse' },
)

export type VerifyDomainResponse = Static<typeof VerifyDomainResponseSchema>

export const ListDomainsItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the domain.',
        examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the domain.', examples: ['example.com'] }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('verified'),
          Type.Literal('failed'),
          Type.Literal('not_started'),
          Type.Literal('partially_verified'),
          Type.Literal('partially_failed'),
        ],
        { description: 'The status of the domain.', examples: ['not_started'] },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the domain was created.',
        examples: ['2023-04-26 20:21:26.347412+00'],
      }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'The region where the domain is hosted.',
        examples: ['us-east-1'],
      }),
    ),
    open_tracking: Type.Optional(
      Type.Boolean({ description: 'Whether open tracking is enabled for this domain.' }),
    ),
    click_tracking: Type.Optional(
      Type.Boolean({ description: 'Whether click tracking is enabled for this domain.' }),
    ),
    capabilities: Type.Optional(DomainCapabilitiesSchema),
  },
  { ref: 'ListDomainsItem' },
)

export type ListDomainsItem = Static<typeof ListDomainsItemSchema>

export const ListDomainsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(Type.Array(ListDomainsItemSchema)),
  },
  { ref: 'ListDomainsResponse' },
)

export type ListDomainsResponse = Static<typeof ListDomainsResponseSchema>

export const UpdateDomainResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the updated domain.',
        examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
      }),
    ),
    object: Type.Optional(
      Type.String({
        description: 'The object type representing the updated domain.',
        examples: ['domain'],
      }),
    ),
  },
  { ref: 'UpdateDomainResponseSuccess' },
)

export type UpdateDomainResponseSuccess = Static<typeof UpdateDomainResponseSuccessSchema>

export const DeleteDomainResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['domain'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the domain.',
        examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the domain was deleted successfully.',
        examples: [true],
      }),
    ),
  },
  { ref: 'DeleteDomainResponse' },
)

export type DeleteDomainResponse = Static<typeof DeleteDomainResponseSchema>

export const CreateApiKeyRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The API key name.' }),
    permission: Type.Optional(
      Type.Union([Type.Literal('full_access'), Type.Literal('sending_access')], {
        description:
          'The API key can have full access to Resend’s API or be only restricted to send emails. * full_access - Can create, delete, get, and update any resource. * sending_access - Can only send emails.',
      }),
    ),
    domain_id: Type.Optional(
      Type.String({
        description:
          'Restrict an API key to send emails only from a specific domain. Only used when the permission is sending_access.',
      }),
    ),
  },
  { ref: 'CreateApiKeyRequest' },
)

export type CreateApiKeyRequest = Static<typeof CreateApiKeyRequestSchema>

export const CreateApiKeyResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the API key.' })),
    token: Type.Optional(Type.String({ description: 'The token of the API key.' })),
  },
  { ref: 'CreateApiKeyResponse' },
)

export type CreateApiKeyResponse = Static<typeof CreateApiKeyResponseSchema>

export const ApiKeySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the API key.' })),
    name: Type.Optional(Type.String({ description: 'The name of the API key.' })),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the API key was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    last_used_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time the API key was last used.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiKey' },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const ListApiKeysResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(Type.Array(ApiKeySchema)),
  },
  { ref: 'ListApiKeysResponse' },
)

export type ListApiKeysResponse = Static<typeof ListApiKeysResponseSchema>

export const OAuthGrantSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the OAuth grant.' })),
    client_id: Type.Optional(
      Type.String({ description: 'The ID of the OAuth client the grant was issued to.' }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), { description: 'The scopes granted to the OAuth client.' }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the OAuth grant was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    revoked_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the OAuth grant was revoked, or null if it is still active.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
    revoked_reason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The reason the OAuth grant was revoked, or null if it is still active.',
        }),
        Type.Null(),
      ]),
    ),
    client: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'The name of the OAuth client.' })),
          logo_uri: Type.Optional(
            Type.Union([
              Type.String({ description: "The URL of the OAuth client's logo." }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'The OAuth client the grant was issued to.' },
      ),
    ),
  },
  { ref: 'OAuthGrant' },
)

export type OAuthGrant = Static<typeof OAuthGrantSchema>

export const ListOAuthGrantsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(Type.Array(OAuthGrantSchema)),
  },
  { ref: 'ListOAuthGrantsResponse' },
)

export type ListOAuthGrantsResponse = Static<typeof ListOAuthGrantsResponseSchema>

export const RevokeOAuthGrantResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['oauth_grant'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the OAuth grant.' })),
    revoked_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the OAuth grant was revoked.',
        examples: ['2023-10-06T23:47:56.678Z'],
      }),
    ),
    revoked_reason: Type.Optional(
      Type.String({ description: 'The reason the OAuth grant was revoked.' }),
    ),
  },
  { ref: 'RevokeOAuthGrantResponse' },
)

export type RevokeOAuthGrantResponse = Static<typeof RevokeOAuthGrantResponseSchema>

export const DeleteApiKeyResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['api_key'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the API key.' })),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the API key was successfully deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'DeleteApiKeyResponse' },
)

export type DeleteApiKeyResponse = Static<typeof DeleteApiKeyResponseSchema>

export const UpdateApiKeyRequestSchema = Type.Object(
  { name: Type.String({ description: 'The API key name.' }) },
  { ref: 'UpdateApiKeyRequest' },
)

export type UpdateApiKeyRequest = Static<typeof UpdateApiKeyRequestSchema>

export const UpdateApiKeyResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['api_key'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the API key.' })),
  },
  { ref: 'UpdateApiKeyResponse' },
)

export type UpdateApiKeyResponse = Static<typeof UpdateApiKeyResponseSchema>

export const CreateAudienceOptionsSchema = Type.Object(
  { name: Type.String({ description: 'The name of the audience you want to create.' }) },
  { ref: 'CreateAudienceOptions', deprecated: true },
)

export type CreateAudienceOptions = Static<typeof CreateAudienceOptionsSchema>

export const CreateAudienceResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the audience.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The object of the audience.', examples: ['audience'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the audience.', examples: ['Registered Users'] }),
    ),
  },
  { ref: 'CreateAudienceResponseSuccess', deprecated: true },
)

export type CreateAudienceResponseSuccess = Static<typeof CreateAudienceResponseSuccessSchema>

export const GetAudienceResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the audience.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The object of the audience.', examples: ['audience'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the audience.', examples: ['Registered Users'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date that the object was created.',
        examples: ['2023-10-06 22:59:55.977+00'],
      }),
    ),
  },
  { ref: 'GetAudienceResponseSuccess', deprecated: true },
)

export type GetAudienceResponseSuccess = Static<typeof GetAudienceResponseSuccessSchema>

export const RemoveAudienceResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the audience.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The object of the audience.', examples: ['audience'] }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description:
          'The deleted attribute indicates that the corresponding audience has been deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'RemoveAudienceResponseSuccess', deprecated: true },
)

export type RemoveAudienceResponseSuccess = Static<typeof RemoveAudienceResponseSuccessSchema>

export const ListAudiencesResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'Unique identifier for the audience.',
              examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'Name of the audience.', examples: ['Registered Users'] }),
          ),
          created_at: Type.Optional(
            Type.String({
              description: 'Timestamp indicating when the audience was created.',
              examples: ['2023-10-06 22:59:55.977+00'],
            }),
          ),
        }),
        { description: 'Array containing audience information.' },
      ),
    ),
  },
  { ref: 'ListAudiencesResponseSuccess', deprecated: true },
)

export type ListAudiencesResponseSuccess = Static<typeof ListAudiencesResponseSuccessSchema>

export const CreateContactOptionsSchema = Type.Object(
  {
    email: Type.String({
      description: 'Email address of the contact.',
      examples: ['steve.wozniak@gmail.com'],
    }),
    first_name: Type.Optional(
      Type.String({ description: 'First name of the contact.', examples: ['Steve'] }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'Last name of the contact.', examples: ['Wozniak'] }),
    ),
    unsubscribed: Type.Optional(
      Type.Boolean({
        description:
          "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
        examples: [false],
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
        description: 'A map of custom property keys and values to create.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(
        Type.Object({ id: Type.Optional(Type.String({ description: 'The segment ID' })) }),
        { description: 'Array of segment IDs to add the contact to.' },
      ),
    ),
    topics: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ description: 'The topic ID.' })),
          subscription: Type.Optional(
            Type.Union([Type.Literal('opt_in'), Type.Literal('opt_out')], {
              description: 'The subscription status for this topic.',
            }),
          ),
        }),
        { description: 'Array of topic subscriptions for the contact.' },
      ),
    ),
    audience_id: Type.Optional(
      Type.String({
        description: 'Unique identifier of the audience to which the contact belongs.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
        deprecated: true,
      }),
    ),
  },
  { ref: 'CreateContactOptions' },
)

export type CreateContactOptions = Static<typeof CreateContactOptionsSchema>

export const CreateContactResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['contact'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the created contact.',
        examples: ['479e3145-dd38-476b-932c-529ceb705947'],
      }),
    ),
  },
  { ref: 'CreateContactResponseSuccess' },
)

export type CreateContactResponseSuccess = Static<typeof CreateContactResponseSuccessSchema>

export const GetContactResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['contact'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the contact.',
        examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'Email address of the contact.',
        examples: ['steve.wozniak@gmail.com'],
      }),
    ),
    first_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'First name of the contact.', examples: ['Steve'] }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Last name of the contact.', examples: ['Wozniak'] }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the contact was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    unsubscribed: Type.Optional(
      Type.Boolean({ description: 'Indicates if the contact is unsubscribed.', examples: [false] }),
    ),
    properties: Type.Optional(
      Type.Any({ description: 'A map of custom property keys and values.' }),
    ),
  },
  { ref: 'GetContactResponseSuccess' },
)

export type GetContactResponseSuccess = Static<typeof GetContactResponseSuccessSchema>

export const UpdateContactOptionsSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'Email address of the contact.',
        examples: ['steve.wozniak@gmail.com'],
      }),
    ),
    first_name: Type.Optional(
      Type.String({ description: 'First name of the contact.', examples: ['Steve'] }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'Last name of the contact.', examples: ['Wozniak'] }),
    ),
    unsubscribed: Type.Optional(
      Type.Boolean({
        description:
          "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
        examples: [false],
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
        description: 'A map of custom property keys and values to update.',
      }),
    ),
  },
  { ref: 'UpdateContactOptions' },
)

export type UpdateContactOptions = Static<typeof UpdateContactOptionsSchema>

export const UpdateContactResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['contact'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the updated contact.',
        examples: ['479e3145-dd38-476b-932c-529ceb705947'],
      }),
    ),
  },
  { ref: 'UpdateContactResponseSuccess' },
)

export type UpdateContactResponseSuccess = Static<typeof UpdateContactResponseSuccessSchema>

export const RemoveContactResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['contact'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the removed contact.',
        examples: ['520784e2-887d-4c25-b53c-4ad46ad38100'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the contact was successfully deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'RemoveContactResponseSuccess' },
)

export type RemoveContactResponseSuccess = Static<typeof RemoveContactResponseSuccessSchema>

export const ListContactsResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'Unique identifier for the contact.',
              examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
            }),
          ),
          email: Type.Optional(
            Type.String({
              description: 'Email address of the contact.',
              examples: ['steve.wozniak@gmail.com'],
            }),
          ),
          first_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'First name of the contact.', examples: ['Steve'] }),
              Type.Null(),
            ]),
          ),
          last_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'Last name of the contact.', examples: ['Wozniak'] }),
              Type.Null(),
            ]),
          ),
          created_at: Type.Optional(
            Type.String({
              description: 'Timestamp indicating when the contact was created.',
              examples: ['2023-10-06 23:47:56.678+00'],
            }),
          ),
          unsubscribed: Type.Optional(
            Type.Boolean({
              description: 'Indicates if the contact is unsubscribed.',
              examples: [false],
            }),
          ),
        }),
        { description: 'Array containing contact information.' },
      ),
    ),
  },
  { ref: 'ListContactsResponseSuccess' },
)

export type ListContactsResponseSuccess = Static<typeof ListContactsResponseSuccessSchema>

export const CreateContactImportOptionsSchema = Type.Object(
  {
    file: Type.String({ description: 'CSV file to import. Maximum size is 50MB.' }),
    column_map: Type.Optional(
      Type.String({
        description:
          'JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`.',
        examples: [
          '{"email":"Email","first_name":"First Name","last_name":"Last Name","unsubscribed":"Unsubscribed","properties":{"plan":{"column":"Plan","type":"string"}}}',
        ],
      }),
    ),
    on_conflict: Type.Optional(
      Type.Union([Type.Literal('upsert'), Type.Literal('skip')], {
        description: 'Strategy to use when an imported contact already exists.',
        examples: ['skip'],
        default: 'skip',
      }),
    ),
    segments: Type.Optional(
      Type.String({
        description: 'JSON-encoded array of segments to add imported contacts to.',
        examples: ['[{"id":"78261eea-8f8b-4381-83c6-79fa7120f1cf"}]'],
      }),
    ),
    topics: Type.Optional(
      Type.String({
        description:
          'JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`.',
        examples: ['[{"id":"b6d24b8e-af0b-4c3c-be0c-359bbd97381e","subscription":"opt_in"}]'],
      }),
    ),
  },
  { ref: 'CreateContactImportOptions' },
)

export type CreateContactImportOptions = Static<typeof CreateContactImportOptionsSchema>

export const CreateContactImportResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['contact_import'] }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the created contact import.',
        examples: ['479e3145-dd38-476b-932c-529ceb705947'],
      }),
    ),
  },
  { ref: 'CreateContactImportResponseSuccess' },
)

export type CreateContactImportResponseSuccess = Static<
  typeof CreateContactImportResponseSuccessSchema
>

export const ContactImportCountsSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Integer({
        description: 'Total number of rows processed by the import.',
        examples: [100],
      }),
    ),
    created: Type.Optional(
      Type.Integer({ description: 'Number of contacts created by the import.', examples: [80] }),
    ),
    updated: Type.Optional(
      Type.Integer({ description: 'Number of contacts updated by the import.', examples: [10] }),
    ),
    skipped: Type.Optional(
      Type.Integer({ description: 'Number of rows skipped by the import.', examples: [5] }),
    ),
    failed: Type.Optional(
      Type.Integer({ description: 'Number of rows that failed during the import.', examples: [5] }),
    ),
  },
  { ref: 'ContactImportCounts' },
)

export type ContactImportCounts = Static<typeof ContactImportCountsSchema>

export const ContactImportSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['contact_import'] }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the contact import.',
        examples: ['479e3145-dd38-476b-932c-529ceb705947'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('queued'),
          Type.Literal('in_progress'),
          Type.Literal('completed'),
          Type.Literal('failed'),
        ],
        { description: 'Current status of the contact import.', examples: ['completed'] },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the contact import was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Timestamp indicating when the contact import completed.',
          examples: ['2023-10-06 23:50:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
    counts: Type.Optional(ContactImportCountsSchema),
  },
  { ref: 'ContactImport' },
)

export type ContactImport = Static<typeof ContactImportSchema>

export const GetContactImportResponseSuccessSchema = ContactImportSchema

export type GetContactImportResponseSuccess = Static<typeof GetContactImportResponseSuccessSchema>

export const ListContactImportsResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(ContactImportSchema, { description: 'Array containing contact imports.' }),
    ),
  },
  { ref: 'ListContactImportsResponseSuccess' },
)

export type ListContactImportsResponseSuccess = Static<
  typeof ListContactImportsResponseSuccessSchema
>

export const CreateBroadcastOptionsSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the broadcast.' })),
    segment_id: Type.String({
      description: 'Unique identifier of the segment this broadcast will be sent to.',
    }),
    audience_id: Type.Optional(
      Type.String({
        description:
          'Use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
        deprecated: true,
      }),
    ),
    from: Type.String({ description: 'The email address of the sender.' }),
    subject: Type.String({ description: 'The subject line of the email.' }),
    reply_to: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The email addresses to which replies should be sent.',
      }),
    ),
    preview_text: Type.Optional(
      Type.String({
        description: 'The preview text of the email.',
        examples: ['Here are our announcements'],
      }),
    ),
    html: Type.Optional(Type.String({ description: 'The HTML version of the message.' })),
    text: Type.Optional(Type.String({ description: 'The plain text version of the message.' })),
    topic_id: Type.Optional(
      Type.String({ description: 'The topic ID that the broadcast will be scoped to.' }),
    ),
    send: Type.Optional(
      Type.Boolean({
        description: 'Whether to send the broadcast immediately or keep it as a draft.\n',
      }),
    ),
    scheduled_at: Type.Optional(
      Type.String({
        description: 'Schedule time to send the broadcast. Can only be used if `send` is true.\n',
      }),
    ),
  },
  { ref: 'CreateBroadcastOptions' },
)

export type CreateBroadcastOptions = Static<typeof CreateBroadcastOptionsSchema>

export const CreateBroadcastResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the broadcast.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The object type of the response.', examples: ['broadcast'] }),
    ),
  },
  { ref: 'CreateBroadcastResponseSuccess' },
)

export type CreateBroadcastResponseSuccess = Static<typeof CreateBroadcastResponseSuccessSchema>

export const ListBroadcastsResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'Unique identifier for the broadcast.',
              examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Name of the broadcast.',
              examples: ['November announcements'],
            }),
          ),
          audience_id: Type.Optional(
            Type.String({
              description: 'Deprecated. Use segment_id instead.',
              examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
              deprecated: true,
            }),
          ),
          segment_id: Type.Optional(
            Type.String({
              description: 'Unique identifier of the segment this broadcast will be sent to.',
              examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
            }),
          ),
          status: Type.Optional(
            Type.String({ description: 'The status of the broadcast.', examples: ['draft'] }),
          ),
          created_at: Type.Optional(
            Type.String({
              description: 'Timestamp indicating when the broadcast was created.',
              examples: ['2023-10-06 22:59:55.977+00'],
            }),
          ),
          scheduled_at: Type.Optional(
            Type.String({
              description: 'Timestamp indicating when the broadcast is scheduled to be sent.',
              examples: ['2023-10-06 22:59:55.977+00'],
            }),
          ),
          sent_at: Type.Optional(
            Type.String({
              description: 'Timestamp indicating when the broadcast was sent.',
              examples: ['2023-10-06 22:59:55.977+00'],
            }),
          ),
          topic_id: Type.Optional(
            Type.String({
              description: 'The topic ID that the broadcast is scoped to.',
              examples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'],
            }),
          ),
        }),
        { description: 'Array containing broadcast information.' },
      ),
    ),
  },
  { ref: 'ListBroadcastsResponseSuccess' },
)

export type ListBroadcastsResponseSuccess = Static<typeof ListBroadcastsResponseSuccessSchema>

export const GetBroadcastResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the broadcast.',
        examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the broadcast.', examples: ['November announcements'] }),
    ),
    audience_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Deprecated: use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    segment_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique identifier of the segment this broadcast will be sent to.',
        }),
        Type.Null(),
      ]),
    ),
    from: Type.Optional(
      Type.String({
        description: 'The email address of the sender.',
        examples: ['Acme <onboarding@resend.dev>'],
      }),
    ),
    subject: Type.Optional(
      Type.String({ description: 'The subject line of the email.', examples: ['Hello World'] }),
    ),
    reply_to: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The email addresses to which replies should be sent.',
      }),
    ),
    preview_text: Type.Optional(
      Type.String({
        description: 'The preview text of the email.',
        examples: ['Here are our announcements'],
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the broadcast.', examples: ['draft'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the broadcast was created.',
        examples: ['2023-10-06 22:59:55.977+00'],
      }),
    ),
    scheduled_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the broadcast is scheduled to be sent.',
        examples: ['2023-10-06 22:59:55.977+00'],
      }),
    ),
    sent_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the broadcast was sent.',
        examples: ['2023-10-06 22:59:55.977+00'],
      }),
    ),
    text: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The plain text version of the broadcast content.',
          examples: ['Hello {{{FIRST_NAME|there}}}!'],
        }),
        Type.Null(),
      ]),
    ),
    html: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The HTML version of the broadcast content.',
          examples: ['<p>Hello {{{FIRST_NAME|there}}}!</p>'],
        }),
        Type.Null(),
      ]),
    ),
    topic_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The topic ID that the broadcast is scoped to.',
          examples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'GetBroadcastResponseSuccess' },
)

export type GetBroadcastResponseSuccess = Static<typeof GetBroadcastResponseSuccessSchema>

export const UpdateBroadcastOptionsSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the broadcast.' })),
    audience_id: Type.Optional(
      Type.String({
        description:
          'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
        deprecated: true,
      }),
    ),
    segment_id: Type.Optional(
      Type.String({
        description: 'Unique identifier of the segment this broadcast will be sent to.',
      }),
    ),
    from: Type.Optional(Type.String({ description: 'The email address of the sender.' })),
    subject: Type.Optional(Type.String({ description: 'The subject line of the email.' })),
    reply_to: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The email addresses to which replies should be sent.',
      }),
    ),
    preview_text: Type.Optional(Type.String({ description: 'The preview text of the email.' })),
    html: Type.Optional(Type.String({ description: 'The HTML version of the message.' })),
    text: Type.Optional(Type.String({ description: 'The plain text version of the message.' })),
    topic_id: Type.Optional(
      Type.String({ description: 'The topic ID that the broadcast will be scoped to.' }),
    ),
  },
  { ref: 'UpdateBroadcastOptions' },
)

export type UpdateBroadcastOptions = Static<typeof UpdateBroadcastOptionsSchema>

export const UpdateBroadcastResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the broadcast.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The object type of the response.', examples: ['broadcast'] }),
    ),
  },
  { ref: 'UpdateBroadcastResponseSuccess' },
)

export type UpdateBroadcastResponseSuccess = Static<typeof UpdateBroadcastResponseSuccessSchema>

export const RemoveBroadcastResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the broadcast.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['broadcast'] }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description:
          'The deleted attribute indicates that the corresponding broadcast has been deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'RemoveBroadcastResponseSuccess' },
)

export type RemoveBroadcastResponseSuccess = Static<typeof RemoveBroadcastResponseSuccessSchema>

export const SendBroadcastOptionsSchema = Type.Object(
  {
    scheduled_at: Type.Optional(
      Type.String({
        description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
      }),
    ),
  },
  { ref: 'SendBroadcastOptions' },
)

export type SendBroadcastOptions = Static<typeof SendBroadcastOptionsSchema>

export const SendBroadcastResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the broadcast.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
  },
  { ref: 'SendBroadcastResponseSuccess' },
)

export type SendBroadcastResponseSuccess = Static<typeof SendBroadcastResponseSuccessSchema>

export const CancelBroadcastResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the broadcast.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The object type of the response.', examples: ['broadcast'] }),
    ),
  },
  { ref: 'CancelBroadcastResponseSuccess' },
)

export type CancelBroadcastResponseSuccess = Static<typeof CancelBroadcastResponseSuccessSchema>

export const DuplicateBroadcastResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the duplicated broadcast.',
        examples: ['1f85ae38-f5b9-4c1f-8766-667a53970fea'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The object type of the response.', examples: ['broadcast'] }),
    ),
  },
  { ref: 'DuplicateBroadcastResponseSuccess' },
)

export type DuplicateBroadcastResponseSuccess = Static<
  typeof DuplicateBroadcastResponseSuccessSchema
>

export const ListBroadcastRecipientsResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'Opaque cursor identifying this row, used for pagination.',
              examples: ['b2Zmc2V0OjA'],
            }),
          ),
          contact_id: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The ID of the contact associated with this recipient, if one exists.',
                examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
              }),
              Type.Null(),
            ]),
          ),
          email: Type.Optional(
            Type.String({
              description: "The recipient's email address.",
              examples: ['steve.wozniak@gmail.com'],
            }),
          ),
          count: Type.Optional(
            Type.Integer({
              description:
                'The number of times this recipient triggered the event. Only present when `type` is `opened` or `clicked`.',
              examples: [3],
            }),
          ),
          bounce_type: Type.Optional(
            Type.Union(
              [Type.Literal('permanent'), Type.Literal('transient'), Type.Literal('undetermined')],
              { description: 'The type of bounce. Only present when `type` is `bounced`.' },
            ),
          ),
          clicked_links: Type.Optional(
            Type.Array(
              Type.Object({
                url: Type.Optional(
                  Type.String({
                    description: 'The clicked URL.',
                    examples: ['https://resend.com/pricing'],
                  }),
                ),
                clicks: Type.Optional(
                  Type.Integer({
                    description: 'The number of times this recipient clicked this URL.',
                    examples: [2],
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
  },
  { ref: 'ListBroadcastRecipientsResponseSuccess' },
)

export type ListBroadcastRecipientsResponseSuccess = Static<
  typeof ListBroadcastRecipientsResponseSuccessSchema
>

export const ListBroadcastClickedLinksResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description:
                'An opaque cursor for this row, used only for pagination. It does not identify any entity in Resend.',
              examples: ['b2Zmc2V0OjA'],
            }),
          ),
          url: Type.Optional(
            Type.String({
              description: 'The URL that was clicked.',
              examples: ['https://resend.com/pricing'],
            }),
          ),
          clicks: Type.Optional(
            Type.Integer({ description: 'Total number of clicks on this URL.', examples: [42] }),
          ),
          unique_clicks: Type.Optional(
            Type.Integer({ description: 'Number of unique clicks on this URL.', examples: [30] }),
          ),
        }),
        { description: "Array containing the broadcast's clicked links." },
      ),
    ),
  },
  { ref: 'ListBroadcastClickedLinksResponseSuccess' },
)

export type ListBroadcastClickedLinksResponseSuccess = Static<
  typeof ListBroadcastClickedLinksResponseSuccessSchema
>

export const RetrievedAttachmentSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['attachment'] }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the attachment.',
        examples: ['660e8400-e29b-41d4-a716-446655440000'],
      }),
    ),
    filename: Type.Optional(
      Type.Union([
        Type.String({ description: 'The filename of the attachment.', examples: ['document.pdf'] }),
        Type.Null(),
      ]),
    ),
    content_type: Type.Optional(
      Type.String({
        description: 'The MIME type of the attachment.',
        examples: ['application/pdf'],
      }),
    ),
    content_id: Type.Optional(
      Type.String({ description: 'The content ID for inline attachments.', examples: ['img001'] }),
    ),
    content_disposition: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('inline'), Type.Literal('attachment')], {
          description: 'How the attachment should be displayed.',
          examples: ['attachment'],
        }),
        Type.Null(),
      ]),
    ),
    download_url: Type.Optional(
      Type.String({
        description: 'Signed URL to download the attachment content.',
        examples: ['https://cloudfront.example.com/path?Signature=...'],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the download URL expires.',
        examples: ['2024-10-27T18:30:00.000Z'],
      }),
    ),
    size: Type.Optional(
      Type.Integer({ description: 'Size of the attachment in bytes.', examples: [2048] }),
    ),
  },
  { ref: 'RetrievedAttachment' },
)

export type RetrievedAttachment = Static<typeof RetrievedAttachmentSchema>

export const ListAttachmentsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'The ID of the attachment.',
              examples: ['660e8400-e29b-41d4-a716-446655440000'],
            }),
          ),
          filename: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The filename of the attachment.',
                examples: ['document.pdf'],
              }),
              Type.Null(),
            ]),
          ),
          content_type: Type.Optional(
            Type.String({
              description: 'The MIME type of the attachment.',
              examples: ['application/pdf'],
            }),
          ),
          content_id: Type.Optional(
            Type.String({
              description: 'The content ID for inline attachments.',
              examples: ['img001'],
            }),
          ),
          content_disposition: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('inline'), Type.Literal('attachment')], {
                description: 'How the attachment should be displayed.',
                examples: ['attachment'],
              }),
              Type.Null(),
            ]),
          ),
          download_url: Type.Optional(
            Type.String({
              description: 'Signed URL to download the attachment content.',
              examples: ['https://cloudfront.example.com/path?Signature=...'],
            }),
          ),
          expires_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp when the download URL expires.',
              examples: ['2024-10-27T18:30:00.000Z'],
            }),
          ),
          size: Type.Optional(
            Type.Integer({ description: 'Size of the attachment in bytes.', examples: [2048] }),
          ),
        }),
        { description: 'Array containing attachment information.' },
      ),
    ),
  },
  { ref: 'ListAttachmentsResponse' },
)

export type ListAttachmentsResponse = Static<typeof ListAttachmentsResponseSchema>

export const GetReceivedEmailResponseSchema = Type.Object(
  {
    object: Type.Optional(Type.String({ description: 'The type of object.', examples: ['email'] })),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the received email.',
        examples: ['550e8400-e29b-41d4-a716-446655440000'],
      }),
    ),
    to: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The recipient email addresses.',
        examples: [['delivered@resend.dev']],
      }),
    ),
    from: Type.Optional(
      Type.String({ description: 'The sender email address.', examples: ['sender@example.com'] }),
    ),
    subject: Type.Optional(
      Type.String({ description: 'The email subject.', examples: ['Hello World'] }),
    ),
    message_id: Type.Optional(
      Type.String({
        description: 'The unique message ID from the email headers.',
        examples: ['<message-id@email.example.com>'],
      }),
    ),
    bcc: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'The BCC recipients.', examples: [[]] }),
        Type.Null(),
      ]),
    ),
    cc: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'The CC recipients.', examples: [[]] }),
        Type.Null(),
      ]),
    ),
    reply_to: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'The reply-to addresses.', examples: [[]] }),
        Type.Null(),
      ]),
    ),
    received_for: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
        examples: [['forwarded@example.com']],
      }),
    ),
    html: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The HTML content of the email.',
          examples: ['<p>Email content</p>'],
        }),
        Type.Null(),
      ]),
    ),
    text: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The plain text content of the email.',
          examples: ['Email content'],
        }),
        Type.Null(),
      ]),
    ),
    headers: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'The email headers, keyed by lowercase header name.',
          examples: [{ 'x-custom-header': 'value' }],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the email was received.',
        examples: ['2023-10-06T23:47:56.678Z'],
      }),
    ),
    attachments: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({ format: 'uuid', description: 'The ID of the attachment.' }),
          ),
          filename: Type.Optional(
            Type.Union([
              Type.String({ description: 'The filename of the attachment.' }),
              Type.Null(),
            ]),
          ),
          content_type: Type.Optional(
            Type.String({ description: 'The MIME type of the attachment.' }),
          ),
          content_id: Type.Optional(
            Type.String({ description: 'The content ID for inline attachments.' }),
          ),
          content_disposition: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('inline'), Type.Literal('attachment')], {
                description: 'How the attachment should be displayed.',
              }),
              Type.Null(),
            ]),
          ),
          size: Type.Optional(Type.Integer({ description: 'Size of the attachment in bytes.' })),
        }),
        { description: 'Array of attachments.' },
      ),
    ),
  },
  { ref: 'GetReceivedEmailResponse' },
)

export type GetReceivedEmailResponse = Static<typeof GetReceivedEmailResponseSchema>

export const ListReceivedEmailsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'The ID of the received email.',
              examples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
          ),
          to: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The recipient email addresses.',
              examples: [['delivered@resend.dev']],
            }),
          ),
          from: Type.Optional(
            Type.String({
              description: 'The sender email address.',
              examples: ['sender@example.com'],
            }),
          ),
          subject: Type.Optional(
            Type.Union([
              Type.String({ description: 'The email subject.', examples: ['Hello World'] }),
              Type.Null(),
            ]),
          ),
          message_id: Type.Optional(
            Type.String({
              description: 'The unique message ID from the email headers.',
              examples: ['<message-id@email.example.com>'],
            }),
          ),
          bcc: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), { description: 'The BCC recipients.' }),
              Type.Null(),
            ]),
          ),
          cc: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), { description: 'The CC recipients.' }),
              Type.Null(),
            ]),
          ),
          reply_to: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), { description: 'The reply-to addresses.' }),
              Type.Null(),
            ]),
          ),
          created_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp when the email was received.',
              examples: ['2023-10-06T23:47:56.678Z'],
            }),
          ),
          attachments: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({ format: 'uuid', description: 'The ID of the attachment.' }),
                ),
                filename: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'The filename of the attachment.' }),
                    Type.Null(),
                  ]),
                ),
                content_type: Type.Optional(
                  Type.String({ description: 'The MIME type of the attachment.' }),
                ),
                content_id: Type.Optional(
                  Type.String({ description: 'The content ID for inline attachments.' }),
                ),
                content_disposition: Type.Optional(
                  Type.Union([
                    Type.Union([Type.Literal('inline'), Type.Literal('attachment')], {
                      description: 'How the attachment should be displayed.',
                    }),
                    Type.Null(),
                  ]),
                ),
                size: Type.Optional(
                  Type.Integer({ description: 'Size of the attachment in bytes.' }),
                ),
              }),
              { description: 'Array of attachments for this email.' },
            ),
          ),
        }),
        { description: 'Array containing received email information.' },
      ),
    ),
  },
  { ref: 'ListReceivedEmailsResponse' },
)

export type ListReceivedEmailsResponse = Static<typeof ListReceivedEmailsResponseSchema>

export const CreateWebhookRequestSchema = Type.Object(
  {
    endpoint: Type.String({
      description: 'The URL where webhook events will be sent.',
      examples: ['https://webhook.example.com/handler'],
    }),
    events: Type.Array(Type.String(), {
      minItems: 1,
      description: 'Array of event types to subscribe to.',
      examples: [['email.sent', 'email.delivered', 'email.bounced', 'email.suppressed']],
    }),
  },
  { ref: 'CreateWebhookRequest' },
)

export type CreateWebhookRequest = Static<typeof CreateWebhookRequestSchema>

export const CreateWebhookResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['webhook'] }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the webhook.',
        examples: ['479e3145-dd38-476b-932c-529ceb705947'],
      }),
    ),
    signing_secret: Type.Optional(
      Type.String({
        description: 'The secret key used to verify webhook payloads.',
        examples: ['whsec_...'],
      }),
    ),
  },
  { ref: 'CreateWebhookResponse' },
)

export type CreateWebhookResponse = Static<typeof CreateWebhookResponseSchema>

export const GetWebhookResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['webhook'] }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the webhook.',
        examples: ['479e3145-dd38-476b-932c-529ceb705947'],
      }),
    ),
    endpoint: Type.Optional(
      Type.String({
        description: 'The URL where webhook events are sent.',
        examples: ['https://webhook.example.com/handler'],
      }),
    ),
    events: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Array of event types subscribed to.',
          examples: [['email.sent', 'email.delivered']],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the webhook.', examples: ['enabled'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the webhook was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    signing_secret: Type.Optional(
      Type.String({
        description: 'The secret key used to verify webhook payloads.',
        examples: ['whsec_...'],
      }),
    ),
  },
  { ref: 'GetWebhookResponse' },
)

export type GetWebhookResponse = Static<typeof GetWebhookResponseSchema>

export const ListWebhooksResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'The ID of the webhook.',
              examples: ['479e3145-dd38-476b-932c-529ceb705947'],
            }),
          ),
          endpoint: Type.Optional(
            Type.String({
              description: 'The URL where webhook events are sent.',
              examples: ['https://webhook.example.com/handler'],
            }),
          ),
          events: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description: 'Array of event types subscribed to.',
                examples: [['email.sent']],
              }),
              Type.Null(),
            ]),
          ),
          status: Type.Optional(
            Type.String({ description: 'The status of the webhook.', examples: ['enabled'] }),
          ),
          created_at: Type.Optional(
            Type.String({
              description: 'Timestamp indicating when the webhook was created.',
              examples: ['2023-10-06 23:47:56.678+00'],
            }),
          ),
        }),
        { description: 'Array containing webhook information.' },
      ),
    ),
  },
  { ref: 'ListWebhooksResponse' },
)

export type ListWebhooksResponse = Static<typeof ListWebhooksResponseSchema>

export const UpdateWebhookRequestSchema = Type.Object(
  {
    endpoint: Type.Optional(
      Type.String({
        description: 'The URL where webhook events will be sent.',
        examples: ['https://webhook.example.com/new-handler'],
      }),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        description: 'Array of event types to subscribe to.',
        examples: [['email.sent', 'email.delivered']],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the webhook.',
        examples: ['enabled'],
      }),
    ),
  },
  { ref: 'UpdateWebhookRequest' },
)

export type UpdateWebhookRequest = Static<typeof UpdateWebhookRequestSchema>

export const UpdateWebhookResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['webhook'] }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the updated webhook.',
        examples: ['479e3145-dd38-476b-932c-529ceb705947'],
      }),
    ),
  },
  { ref: 'UpdateWebhookResponse' },
)

export type UpdateWebhookResponse = Static<typeof UpdateWebhookResponseSchema>

export const RotateWebhookSigningSecretResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['webhook'] }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the webhook.',
        examples: ['479e3145-dd38-476b-932c-529ceb705947'],
      }),
    ),
    signing_secret: Type.Optional(
      Type.String({
        description: 'The new secret key used to verify webhook payloads.',
        examples: ['whsec_...'],
      }),
    ),
  },
  { ref: 'RotateWebhookSigningSecretResponse' },
)

export type RotateWebhookSigningSecretResponse = Static<
  typeof RotateWebhookSigningSecretResponseSchema
>

export const DeleteWebhookResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['webhook'] }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the deleted webhook.',
        examples: ['479e3145-dd38-476b-932c-529ceb705947'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the webhook was successfully deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'DeleteWebhookResponse' },
)

export type DeleteWebhookResponse = Static<typeof DeleteWebhookResponseSchema>

export const ListWebhookEventsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'The ID of the webhook event.',
              examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          type: Type.Optional(
            Type.String({ description: 'The type of the event.', examples: ['email.sent'] }),
          ),
          created_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp indicating when the event was created.',
              examples: ['2026-08-22T15:28:00.000Z'],
            }),
          ),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('attempting'),
                Type.Literal('success'),
                Type.Literal('failed'),
              ],
              {
                description: 'The delivery status of the event for this webhook.',
                examples: ['success'],
              },
            ),
          ),
        }),
        { description: 'Array containing webhook event information.' },
      ),
    ),
  },
  { ref: 'ListWebhookEventsResponse' },
)

export type ListWebhookEventsResponse = Static<typeof ListWebhookEventsResponseSchema>

export const GetWebhookEventResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['webhook_event'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the webhook event.',
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type of the event.', examples: ['email.sent'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when the event was created.',
        examples: ['2026-08-22T15:28:00.000Z'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('attempting'),
          Type.Literal('success'),
          Type.Literal('failed'),
        ],
        {
          description: 'The delivery status of the event for this webhook.',
          examples: ['attempting'],
        },
      ),
    ),
    next_attempt_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Timestamp of the next scheduled delivery attempt, or null when none is scheduled. Always null once the event has succeeded or permanently failed.',
          examples: ['2026-08-22T15:33:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    payload: Type.Optional(
      Type.Object(
        {},
        {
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
        },
      ),
    ),
  },
  { ref: 'GetWebhookEventResponse' },
)

export type GetWebhookEventResponse = Static<typeof GetWebhookEventResponseSchema>

export const ListWebhookEventAttemptsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'The ID of the webhook event attempt.',
              examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          http_status_code: Type.Optional(
            Type.Integer({
              description: 'The HTTP status code returned by the webhook endpoint.',
              examples: [200],
            }),
          ),
          response: Type.Optional(
            Type.String({
              description: 'The response body returned by the webhook endpoint.',
              examples: ['{"ok":true}'],
            }),
          ),
          sent_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp indicating when the attempt was sent.',
              examples: ['2026-08-22T15:33:12.000Z'],
            }),
          ),
        }),
        { description: 'Array containing webhook event attempt information.' },
      ),
    ),
  },
  { ref: 'ListWebhookEventAttemptsResponse' },
)

export type ListWebhookEventAttemptsResponse = Static<typeof ListWebhookEventAttemptsResponseSchema>

export const ReplayWebhookEventResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['webhook_event'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the replayed webhook event.',
        examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    ),
  },
  { ref: 'ReplayWebhookEventResponse' },
)

export type ReplayWebhookEventResponse = Static<typeof ReplayWebhookEventResponseSchema>

export const TemplateVariableSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the template variable.' })),
    key: Type.String({ description: 'The key of the variable.' }),
    type: Type.Union(
      [
        Type.Literal('string'),
        Type.Literal('number'),
        Type.Literal('boolean'),
        Type.Literal('object'),
        Type.Literal('list'),
      ],
      { description: 'The type of the variable.' },
    ),
    fallback_value: Type.Optional(
      Type.Union(
        [Type.String(), Type.Number(), Type.Boolean(), Type.Object({}), Type.Array(Type.Any())],
        { description: 'The fallback value of the variable.' },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the variable was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the variable was last updated.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
  },
  { ref: 'TemplateVariable' },
)

export type TemplateVariable = Static<typeof TemplateVariableSchema>

export const TemplateVariableInputSchema = Type.Object(
  {
    key: Type.String({ description: 'The key of the variable.' }),
    type: Type.Union(
      [
        Type.Literal('string'),
        Type.Literal('number'),
        Type.Literal('boolean'),
        Type.Literal('object'),
        Type.Literal('list'),
      ],
      { description: 'The type of the variable.' },
    ),
    fallback_value: Type.Optional(
      Type.Union(
        [Type.String(), Type.Number(), Type.Boolean(), Type.Object({}), Type.Array(Type.Any())],
        { description: 'The fallback value of the variable.' },
      ),
    ),
  },
  { ref: 'TemplateVariableInput' },
)

export type TemplateVariableInput = Static<typeof TemplateVariableInputSchema>

export const TemplateSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['template'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the template.' })),
    current_version_id: Type.Optional(
      Type.String({ description: 'The ID of the current version of the template.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the template.' })),
    alias: Type.Optional(Type.String({ description: 'The alias of the template.' })),
    from: Type.Optional(
      Type.String({
        description:
          'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
      }),
    ),
    subject: Type.Optional(Type.String({ description: 'Email subject.' })),
    reply_to: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Reply-to email addresses.' }),
        Type.Null(),
      ]),
    ),
    html: Type.Optional(Type.String({ description: 'The HTML version of the template.' })),
    text: Type.Optional(Type.String({ description: 'The plain text version of the template.' })),
    variables: Type.Optional(Type.Array(TemplateVariableSchema)),
    created_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the template was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the template was last updated.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('published')], {
        description: 'The publication status of the template.',
      }),
    ),
    published_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Timestamp indicating when the template was published.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
    has_unpublished_versions: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the template has unpublished versions.' }),
    ),
  },
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const TemplateListItemSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the template.' })),
    name: Type.Optional(Type.String({ description: 'The name of the template.' })),
    status: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('published')], {
        description: 'The publication status of the template.',
      }),
    ),
    published_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Timestamp indicating when the template was published.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the template was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the template was last updated.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    alias: Type.Optional(Type.String({ description: 'The alias of the template.' })),
  },
  { ref: 'TemplateListItem' },
)

export type TemplateListItem = Static<typeof TemplateListItemSchema>

export const CreateTemplateRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the template.' }),
    alias: Type.Optional(Type.String({ description: 'The alias of the template.' })),
    from: Type.Optional(
      Type.String({
        description:
          'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
      }),
    ),
    subject: Type.Optional(Type.String({ description: 'Email subject.' })),
    reply_to: Type.Optional(
      Type.Array(Type.String(), { description: 'Reply-to email addresses.' }),
    ),
    html: Type.String({ description: 'The HTML version of the template.' }),
    text: Type.Optional(Type.String({ description: 'The plain text version of the template.' })),
    variables: Type.Optional(Type.Array(TemplateVariableInputSchema)),
  },
  { ref: 'CreateTemplateRequest' },
)

export type CreateTemplateRequest = Static<typeof CreateTemplateRequestSchema>

export const CreateTemplateResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the template.' })),
    object: Type.Optional(
      Type.String({ description: 'The object type of the response.', examples: ['template'] }),
    ),
  },
  { ref: 'CreateTemplateResponseSuccess' },
)

export type CreateTemplateResponseSuccess = Static<typeof CreateTemplateResponseSuccessSchema>

export const ListTemplatesResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(TemplateListItemSchema, {
        description: 'Array containing templates information.',
      }),
    ),
    has_more: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are more templates to retrieve.' }),
    ),
  },
  { ref: 'ListTemplatesResponseSuccess' },
)

export type ListTemplatesResponseSuccess = Static<typeof ListTemplatesResponseSuccessSchema>

export const UpdateTemplateOptionsSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the template.' })),
    alias: Type.Optional(Type.String({ description: 'The alias of the template.' })),
    from: Type.Optional(
      Type.String({
        description:
          'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
      }),
    ),
    subject: Type.Optional(Type.String({ description: 'Email subject.' })),
    reply_to: Type.Optional(
      Type.Array(Type.String(), { description: 'Reply-to email addresses.' }),
    ),
    html: Type.Optional(Type.String({ description: 'The HTML version of the template.' })),
    text: Type.Optional(Type.String({ description: 'The plain text version of the template.' })),
    variables: Type.Optional(Type.Array(TemplateVariableInputSchema)),
  },
  { ref: 'UpdateTemplateOptions' },
)

export type UpdateTemplateOptions = Static<typeof UpdateTemplateOptionsSchema>

export const UpdateTemplateResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the template.' })),
    object: Type.Optional(
      Type.String({ description: 'The object type of the response.', examples: ['template'] }),
    ),
  },
  { ref: 'UpdateTemplateResponseSuccess' },
)

export type UpdateTemplateResponseSuccess = Static<typeof UpdateTemplateResponseSuccessSchema>

export const RemoveTemplateResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['template'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the template.' })),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the template was successfully deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'RemoveTemplateResponseSuccess' },
)

export type RemoveTemplateResponseSuccess = Static<typeof RemoveTemplateResponseSuccessSchema>

export const PublishTemplateResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the template.' })),
    object: Type.Optional(
      Type.String({ description: 'The object type of the response.', examples: ['template'] }),
    ),
  },
  { ref: 'PublishTemplateResponseSuccess' },
)

export type PublishTemplateResponseSuccess = Static<typeof PublishTemplateResponseSuccessSchema>

export const DuplicateTemplateResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the duplicated template.' })),
    object: Type.Optional(
      Type.String({ description: 'The object type of the response.', examples: ['template'] }),
    ),
  },
  { ref: 'DuplicateTemplateResponseSuccess' },
)

export type DuplicateTemplateResponseSuccess = Static<typeof DuplicateTemplateResponseSuccessSchema>

export const CreateSegmentOptionsSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the segment.' }),
    audience_id: Type.Optional(
      Type.String({
        description: 'The ID of the audience this segment belongs to.',
        deprecated: true,
      }),
    ),
    filter: Type.Optional(Type.Object({}, { description: 'Filter conditions for the segment.' })),
  },
  { ref: 'CreateSegmentOptions' },
)

export type CreateSegmentOptions = Static<typeof CreateSegmentOptionsSchema>

export const CreateSegmentResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the segment.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The object type of the response.', examples: ['segment'] }),
    ),
  },
  { ref: 'CreateSegmentResponseSuccess' },
)

export type CreateSegmentResponseSuccess = Static<typeof CreateSegmentResponseSuccessSchema>

export const GetSegmentResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the segment.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(Type.String({ description: 'The object type.', examples: ['segment'] })),
    name: Type.Optional(
      Type.String({ description: 'The name of the segment.', examples: ['Active Users'] }),
    ),
    audience_id: Type.Optional(
      Type.String({
        description: 'The ID of the audience this segment belongs to.',
        deprecated: true,
      }),
    ),
    filter: Type.Optional(Type.Object({}, { description: 'Filter conditions for the segment.' })),
    created_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the segment was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
  },
  { ref: 'GetSegmentResponseSuccess' },
)

export type GetSegmentResponseSuccess = Static<typeof GetSegmentResponseSuccessSchema>

export const UpdateSegmentOptionsSchema = Type.Object(
  { name: Type.String({ description: 'The name of the segment.' }) },
  { ref: 'UpdateSegmentOptions' },
)

export type UpdateSegmentOptions = Static<typeof UpdateSegmentOptionsSchema>

export const UpdateSegmentResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the segment.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(Type.String({ description: 'The object type.', examples: ['segment'] })),
  },
  { ref: 'UpdateSegmentResponseSuccess' },
)

export type UpdateSegmentResponseSuccess = Static<typeof UpdateSegmentResponseSuccessSchema>

export const ListSegmentsResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are more results available.' }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ description: 'Unique identifier for the segment.' })),
          name: Type.Optional(Type.String({ description: 'Name of the segment.' })),
          audience_id: Type.Optional(
            Type.String({
              description: 'The ID of the audience this segment belongs to.',
              deprecated: true,
            }),
          ),
          created_at: Type.Optional(
            Type.String({
              description: 'Timestamp indicating when the segment was created.',
              examples: ['2023-10-06 23:47:56.678+00'],
            }),
          ),
        }),
        { description: 'Array containing segment information.' },
      ),
    ),
  },
  { ref: 'ListSegmentsResponseSuccess' },
)

export type ListSegmentsResponseSuccess = Static<typeof ListSegmentsResponseSuccessSchema>

export const RemoveSegmentResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the segment.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(Type.String({ description: 'The object type.', examples: ['segment'] })),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the segment was successfully deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'RemoveSegmentResponseSuccess' },
)

export type RemoveSegmentResponseSuccess = Static<typeof RemoveSegmentResponseSuccessSchema>

export const CreateTopicOptionsSchema = Type.Object(
  {
    name: Type.String({ maxLength: 50, description: 'The name of the topic. Max 50 characters.' }),
    default_subscription: Type.Union([Type.Literal('opt_in'), Type.Literal('opt_out')], {
      description:
        'The default subscription status for the topic. Cannot be changed after creation.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 200,
        description: 'A description of the topic. Max 200 characters.',
      }),
    ),
    visibility: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('private')], {
        description:
          'The visibility of the topic. Public topics are visible to all contacts on the unsubscribe page. Private topics are only visible to opted-in contacts.',
        default: 'private',
      }),
    ),
  },
  { ref: 'CreateTopicOptions' },
)

export type CreateTopicOptions = Static<typeof CreateTopicOptionsSchema>

export const CreateTopicResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the topic.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The object type of the response.', examples: ['topic'] }),
    ),
  },
  { ref: 'CreateTopicResponseSuccess' },
)

export type CreateTopicResponseSuccess = Static<typeof CreateTopicResponseSuccessSchema>

export const GetTopicResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the topic.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(Type.String({ description: 'The object type.', examples: ['topic'] })),
    name: Type.Optional(
      Type.String({ description: 'The name of the topic.', examples: ['Newsletter'] }),
    ),
    description: Type.Optional(Type.String({ description: 'A description of the topic.' })),
    default_subscription: Type.Optional(
      Type.Union([Type.Literal('opt_in'), Type.Literal('opt_out')], {
        description: 'The default subscription status for the topic.',
      }),
    ),
    visibility: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('private')], {
        description: 'The visibility of the topic.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the topic was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
  },
  { ref: 'GetTopicResponseSuccess' },
)

export type GetTopicResponseSuccess = Static<typeof GetTopicResponseSuccessSchema>

export const ListTopicsResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are more results available.' }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ description: 'Unique identifier for the topic.' })),
          name: Type.Optional(Type.String({ description: 'Name of the topic.' })),
          description: Type.Optional(Type.String({ description: 'A description of the topic.' })),
          default_subscription: Type.Optional(
            Type.Union([Type.Literal('opt_in'), Type.Literal('opt_out')], {
              description: 'The default subscription status for the topic.',
            }),
          ),
          visibility: Type.Optional(
            Type.Union([Type.Literal('public'), Type.Literal('private')], {
              description: 'The visibility of the topic.',
            }),
          ),
          created_at: Type.Optional(
            Type.String({
              description: 'Timestamp indicating when the topic was created.',
              examples: ['2023-10-06 23:47:56.678+00'],
            }),
          ),
        }),
        { description: 'Array containing topic information.' },
      ),
    ),
  },
  { ref: 'ListTopicsResponseSuccess' },
)

export type ListTopicsResponseSuccess = Static<typeof ListTopicsResponseSuccessSchema>

export const UpdateTopicOptionsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ maxLength: 50, description: 'The name of the topic. Max 50 characters.' }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 200,
        description: 'A description of the topic. Max 200 characters.',
      }),
    ),
    visibility: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('private')], {
        description: 'The visibility of the topic.',
      }),
    ),
  },
  { ref: 'UpdateTopicOptions' },
)

export type UpdateTopicOptions = Static<typeof UpdateTopicOptionsSchema>

export const UpdateTopicResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the topic.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(Type.String({ description: 'The object type.', examples: ['topic'] })),
  },
  { ref: 'UpdateTopicResponseSuccess' },
)

export type UpdateTopicResponseSuccess = Static<typeof UpdateTopicResponseSuccessSchema>

export const RemoveTopicResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the topic.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(Type.String({ description: 'The object type.', examples: ['topic'] })),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the topic was successfully deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'RemoveTopicResponseSuccess' },
)

export type RemoveTopicResponseSuccess = Static<typeof RemoveTopicResponseSuccessSchema>

export const CreateContactPropertyOptionsSchema = Type.Object(
  {
    key: Type.String({
      description:
        'The property key. Max length is 50 characters. Only alphanumeric characters and underscores are allowed.',
    }),
    type: Type.Union([Type.Literal('string'), Type.Literal('number')], {
      description: 'The property type.',
    }),
    fallback_value: Type.Optional(
      Type.Union([Type.String(), Type.Number()], {
        description:
          'The default value to use when the property is not set for a contact. Must match the type specified in the type field.',
      }),
    ),
  },
  { ref: 'CreateContactPropertyOptions' },
)

export type CreateContactPropertyOptions = Static<typeof CreateContactPropertyOptionsSchema>

export const CreateContactPropertyResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the contact property.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({
        description: 'The object type of the response.',
        examples: ['contact_property'],
      }),
    ),
  },
  { ref: 'CreateContactPropertyResponseSuccess' },
)

export type CreateContactPropertyResponseSuccess = Static<
  typeof CreateContactPropertyResponseSuccessSchema
>

export const GetContactPropertyResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The object type.', examples: ['contact_property'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the contact property.',
        examples: ['b6d24b8e-af0b-4c3c-be0c-359bbd97381e'],
      }),
    ),
    key: Type.Optional(
      Type.String({ description: 'The property key.', examples: ['company_name'] }),
    ),
    type: Type.Optional(Type.String({ description: 'The property type.', examples: ['string'] })),
    fallback_value: Type.Optional(
      Type.Union([Type.String(), Type.Number()], {
        description: 'The default value when the property is not set for a contact.',
        examples: ['Acme Corp'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the contact property was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
  },
  { ref: 'GetContactPropertyResponseSuccess' },
)

export type GetContactPropertyResponseSuccess = Static<
  typeof GetContactPropertyResponseSuccessSchema
>

export const ListContactPropertiesResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are more results available.' }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({ description: 'Unique identifier for the contact property.' }),
          ),
          key: Type.Optional(Type.String({ description: 'The property key.' })),
          type: Type.Optional(Type.String({ description: 'The property type.' })),
          fallback_value: Type.Optional(
            Type.Union([Type.String(), Type.Number()], {
              description: 'The default value when the property is not set for a contact.',
            }),
          ),
          created_at: Type.Optional(
            Type.String({
              description: 'Timestamp indicating when the contact property was created.',
              examples: ['2023-10-06 23:47:56.678+00'],
            }),
          ),
        }),
        { description: 'Array containing contact property information.' },
      ),
    ),
  },
  { ref: 'ListContactPropertiesResponseSuccess' },
)

export type ListContactPropertiesResponseSuccess = Static<
  typeof ListContactPropertiesResponseSuccessSchema
>

export const UpdateContactPropertyOptionsSchema = Type.Object(
  {
    fallback_value: Type.Optional(
      Type.Union([Type.String(), Type.Number()], {
        description:
          'The default value to use when the property is not set for a contact. Must match the type of the property.',
      }),
    ),
  },
  { ref: 'UpdateContactPropertyOptions' },
)

export type UpdateContactPropertyOptions = Static<typeof UpdateContactPropertyOptionsSchema>

export const UpdateContactPropertyResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the contact property.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The object type.', examples: ['contact_property'] }),
    ),
  },
  { ref: 'UpdateContactPropertyResponseSuccess' },
)

export type UpdateContactPropertyResponseSuccess = Static<
  typeof UpdateContactPropertyResponseSuccessSchema
>

export const RemoveContactPropertyResponseSuccessSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the contact property.',
        examples: ['78261eea-8f8b-4381-83c6-79fa7120f1cf'],
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The object type.', examples: ['contact_property'] }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the contact property was successfully deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'RemoveContactPropertyResponseSuccess' },
)

export type RemoveContactPropertyResponseSuccess = Static<
  typeof RemoveContactPropertyResponseSuccessSchema
>

export const AddContactToSegmentResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The object type.', examples: ['contact_segment'] }),
    ),
    contact_id: Type.Optional(Type.String({ description: 'The ID of the contact.' })),
    segment_id: Type.Optional(Type.String({ description: 'The ID of the segment.' })),
  },
  { ref: 'AddContactToSegmentResponseSuccess' },
)

export type AddContactToSegmentResponseSuccess = Static<
  typeof AddContactToSegmentResponseSuccessSchema
>

export const ListContactSegmentsResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are more results available.' }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ description: 'Unique identifier for the segment.' })),
          name: Type.Optional(Type.String({ description: 'Name of the segment.' })),
          created_at: Type.Optional(
            Type.String({
              description: 'Timestamp indicating when the contact was added to the segment.',
              examples: ['2023-10-06 23:47:56.678+00'],
            }),
          ),
        }),
        { description: 'Array containing segment information for this contact.' },
      ),
    ),
  },
  { ref: 'ListContactSegmentsResponseSuccess' },
)

export type ListContactSegmentsResponseSuccess = Static<
  typeof ListContactSegmentsResponseSuccessSchema
>

export const RemoveContactFromSegmentResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The object type.', examples: ['contact_segment'] }),
    ),
    contact_id: Type.Optional(Type.String({ description: 'The ID of the contact.' })),
    segment_id: Type.Optional(Type.String({ description: 'The ID of the segment.' })),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the contact was successfully removed from the segment.',
        examples: [true],
      }),
    ),
  },
  { ref: 'RemoveContactFromSegmentResponseSuccess' },
)

export type RemoveContactFromSegmentResponseSuccess = Static<
  typeof RemoveContactFromSegmentResponseSuccessSchema
>

export const GetContactTopicsResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are more results available.' }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ description: 'Unique identifier for the topic.' })),
          name: Type.Optional(Type.String({ description: 'Name of the topic.' })),
          description: Type.Optional(Type.String({ description: 'Description of the topic.' })),
          subscription: Type.Optional(
            Type.Union([Type.Literal('opt_in'), Type.Literal('opt_out')], {
              description: 'The subscription status for this topic.',
            }),
          ),
        }),
        { description: 'Array containing topic subscriptions for this contact.' },
      ),
    ),
  },
  { ref: 'GetContactTopicsResponseSuccess' },
)

export type GetContactTopicsResponseSuccess = Static<typeof GetContactTopicsResponseSuccessSchema>

export const UpdateContactTopicsOptionsSchema = Type.Object(
  {
    topics: Type.Array(
      Type.Object({
        id: Type.Optional(Type.String({ description: 'The ID of the topic.' })),
        subscription: Type.Optional(
          Type.Union([Type.Literal('opt_in'), Type.Literal('opt_out')], {
            description: 'The subscription status (opt_in or opt_out).',
          }),
        ),
      }),
    ),
  },
  { ref: 'UpdateContactTopicsOptions' },
)

export type UpdateContactTopicsOptions = Static<typeof UpdateContactTopicsOptionsSchema>

export const UpdateContactTopicsResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'The object type.', examples: ['contact_topics'] }),
    ),
    contact_id: Type.Optional(Type.String({ description: 'The ID of the contact.' })),
    topics: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ description: 'The ID of the topic.' })),
          subscription: Type.Optional(
            Type.Union([Type.Literal('opt_in'), Type.Literal('opt_out')], {
              description: 'The subscription status.',
            }),
          ),
        }),
        { description: 'Array of updated topic subscriptions.' },
      ),
    ),
  },
  { ref: 'UpdateContactTopicsResponseSuccess' },
)

export type UpdateContactTopicsResponseSuccess = Static<
  typeof UpdateContactTopicsResponseSuccessSchema
>

export const LogSummarySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The log ID.' })),
    created_at: Type.Optional(
      Type.String({
        description: 'The date the log was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    endpoint: Type.Optional(Type.String({ description: 'The API endpoint that was called.' })),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('PATCH'),
          Type.Literal('OPTIONS'),
        ],
        { description: 'The HTTP method used.' },
      ),
    ),
    response_status: Type.Optional(
      Type.Integer({ description: 'The HTTP status code of the response.' }),
    ),
    user_agent: Type.Optional(
      Type.Union([Type.String({ description: 'The user agent of the request.' }), Type.Null()]),
    ),
  },
  { ref: 'LogSummary' },
)

export type LogSummary = Static<typeof LogSummarySchema>

export const LogSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['log'] }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The log ID.' })),
    created_at: Type.Optional(
      Type.String({
        description: 'The date the log was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    endpoint: Type.Optional(Type.String({ description: 'The API endpoint that was called.' })),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('PATCH'),
          Type.Literal('OPTIONS'),
        ],
        { description: 'The HTTP method used.' },
      ),
    ),
    response_status: Type.Optional(
      Type.Integer({ description: 'The HTTP status code of the response.' }),
    ),
    user_agent: Type.Optional(
      Type.Union([Type.String({ description: 'The user agent of the request.' }), Type.Null()]),
    ),
    request_body: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The request body sent to the API.' }),
        Type.Null(),
      ]),
    ),
    response_body: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The response body returned by the API.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Log' },
)

export type Log = Static<typeof LogSchema>

export const ListLogsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(LogSummarySchema, { description: 'Array containing log information.' }),
    ),
  },
  { ref: 'ListLogsResponse' },
)

export type ListLogsResponse = Static<typeof ListLogsResponseSchema>

export const AutomationStepSchema = Type.Object(
  {
    key: Type.String({ description: 'A unique key for this step within the automation graph.' }),
    type: Type.Union(
      [
        Type.Literal('trigger'),
        Type.Literal('send_email'),
        Type.Literal('delay'),
        Type.Literal('wait_for_event'),
        Type.Literal('condition'),
        Type.Literal('contact_update'),
        Type.Literal('contact_delete'),
        Type.Literal('add_to_segment'),
      ],
      { description: 'The type of automation step.' },
    ),
    config: Type.Object(
      {},
      {
        description:
          'Configuration for the step. Shape depends on `type`: - **trigger**: `{ event_name: string }` - **send_email**: `{ template: { id: string, variables?: object }, subject?: string, from?: string, reply_to?: string, topic_id?: string }` - **delay**: `{ duration: string }` — a human-readable duration (e.g. `"30 minutes"`) - **wait_for_event**: `{ event_name: string, timeout?: string, filter_rule?: object }` — `timeout` is a human-readable duration (e.g. `"1 hour"`) - **condition**: A rule tree with `type` (`rule`, `and`, `or`), `field`, `operator`, and `value` - **contact_update**: `{ first_name?: string|object, last_name?: string|object, unsubscribed?: boolean|object, properties?: object }` - **contact_delete**: `{}` - **add_to_segment**: `{ segment_id: string }`\n',
      },
    ),
  },
  {
    ref: 'AutomationStep',
    description:
      'A step in an automation workflow. The `config` object varies based on the step `type`.',
  },
)

export type AutomationStep = Static<typeof AutomationStepSchema>

export const AutomationStepResponseSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'The unique key of this step within the automation graph.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('trigger'),
          Type.Literal('send_email'),
          Type.Literal('delay'),
          Type.Literal('wait_for_event'),
          Type.Literal('condition'),
          Type.Literal('contact_update'),
          Type.Literal('contact_delete'),
          Type.Literal('add_to_segment'),
        ],
        { description: 'The type of automation step.' },
      ),
    ),
    config: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Configuration for the step. Shape depends on `type`. For `delay` steps, config contains `{ duration: string }` with a human-readable duration (e.g. `"30 minutes"`). For `wait_for_event` steps, config contains `{ event_name: string, timeout?: string, filter_rule?: object }` where `timeout` is a human-readable duration.\n',
        },
      ),
    ),
  },
  {
    ref: 'AutomationStepResponse',
    description: 'A step as returned when retrieving an automation.',
  },
)

export type AutomationStepResponse = Static<typeof AutomationStepResponseSchema>

export const AutomationConnectionSchema = Type.Object(
  {
    from: Type.String({ description: 'The `key` of the source step.' }),
    to: Type.String({ description: 'The `key` of the target step.' }),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('default'),
          Type.Literal('condition_met'),
          Type.Literal('condition_not_met'),
          Type.Literal('timeout'),
          Type.Literal('event_received'),
        ],
        { description: 'The type of connection. Defaults to `default`.', default: 'default' },
      ),
    ),
  },
  {
    ref: 'AutomationConnection',
    description: 'A connection between two steps in the automation graph.',
  },
)

export type AutomationConnection = Static<typeof AutomationConnectionSchema>

export const CreateAutomationRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: 'The name of the automation.' }),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The initial status of the automation. Defaults to `disabled`.',
        default: 'disabled',
      }),
    ),
    steps: Type.Array(AutomationStepSchema, {
      minItems: 1,
      maxItems: 150,
      description:
        'The steps that compose the automation workflow. Must include at least one `trigger` step.',
    }),
    connections: Type.Array(AutomationConnectionSchema, {
      description: 'The connections between steps in the automation graph.',
    }),
  },
  { ref: 'CreateAutomationRequest' },
)

export type CreateAutomationRequest = Static<typeof CreateAutomationRequestSchema>

export const CreateAutomationResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['automation'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the created automation.' })),
  },
  { ref: 'CreateAutomationResponse' },
)

export type CreateAutomationResponse = Static<typeof CreateAutomationResponseSchema>

export const AutomationSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['automation'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the automation.' })),
    name: Type.Optional(Type.String({ description: 'The name of the automation.' })),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The current status of the automation.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the automation was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'The date and time the automation was last updated.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    steps: Type.Optional(
      Type.Array(AutomationStepResponseSchema, {
        description: 'The steps in the active version of the automation.',
      }),
    ),
    connections: Type.Optional(
      Type.Array(AutomationConnectionSchema, {
        description: 'The connections between steps in the active version of the automation.',
      }),
    ),
  },
  { ref: 'Automation' },
)

export type Automation = Static<typeof AutomationSchema>

export const AutomationListItemSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the automation.' })),
    name: Type.Optional(Type.String({ description: 'The name of the automation.' })),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The current status of the automation.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the automation was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'The date and time the automation was last updated.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
  },
  { ref: 'AutomationListItem' },
)

export type AutomationListItem = Static<typeof AutomationListItemSchema>

export const ListAutomationsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are more results available.' }),
    ),
    data: Type.Optional(
      Type.Array(AutomationListItemSchema, { description: 'Array of automations.' }),
    ),
  },
  { ref: 'ListAutomationsResponse' },
)

export type ListAutomationsResponse = Static<typeof ListAutomationsResponseSchema>

export const PatchAutomationRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, description: 'The name of the automation.' })),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the automation.',
      }),
    ),
    steps: Type.Optional(
      Type.Array(AutomationStepSchema, {
        minItems: 1,
        maxItems: 150,
        description:
          'The steps that compose the automation workflow. Must be provided together with `connections`.',
      }),
    ),
    connections: Type.Optional(
      Type.Array(AutomationConnectionSchema, {
        description:
          'The connections between steps in the automation graph. Must be provided together with `steps`.',
      }),
    ),
  },
  {
    ref: 'PatchAutomationRequest',
    description:
      'At least one of `name`, `status`, or `steps` and `connections` must be provided. When updating the workflow graph, both `steps` and `connections` must be provided together.\n',
  },
)

export type PatchAutomationRequest = Static<typeof PatchAutomationRequestSchema>

export const PatchAutomationResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['automation'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the updated automation.' })),
  },
  { ref: 'PatchAutomationResponse' },
)

export type PatchAutomationResponse = Static<typeof PatchAutomationResponseSchema>

export const DeleteAutomationResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['automation'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the deleted automation.' })),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the automation was successfully deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'DeleteAutomationResponse' },
)

export type DeleteAutomationResponse = Static<typeof DeleteAutomationResponseSchema>

export const DuplicateAutomationResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['automation'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the duplicated automation.' })),
  },
  { ref: 'DuplicateAutomationResponse' },
)

export type DuplicateAutomationResponse = Static<typeof DuplicateAutomationResponseSchema>

export const StopAutomationResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['automation'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the stopped automation.' })),
    status: Type.Optional(
      Type.String({
        description: 'The status of the automation after stopping.',
        examples: ['disabled'],
      }),
    ),
  },
  { ref: 'StopAutomationResponse' },
)

export type StopAutomationResponse = Static<typeof StopAutomationResponseSchema>

export const CancelAutomationRunResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['automation_run'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the cancelled automation run.' })),
    status: Type.Optional(
      Type.String({
        description: 'The status of the automation run after cancelling.',
        examples: ['cancelled'],
      }),
    ),
  },
  { ref: 'CancelAutomationRunResponse' },
)

export type CancelAutomationRunResponse = Static<typeof CancelAutomationRunResponseSchema>

export const AutomationRunStepSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The key of the automation step.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('trigger'),
          Type.Literal('send_email'),
          Type.Literal('delay'),
          Type.Literal('wait_for_event'),
          Type.Literal('condition'),
          Type.Literal('contact_update'),
          Type.Literal('contact_delete'),
          Type.Literal('add_to_segment'),
        ],
        { description: 'The type of automation step.' },
      ),
    ),
    status: Type.Optional(Type.String({ description: 'The execution status of this step.' })),
    started_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time the step started executing.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time the step completed executing.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
    output: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The output produced by the step, if any.' }),
        Type.Null(),
      ]),
    ),
    error: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The error produced by the step, if any.' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the step record was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
  },
  { ref: 'AutomationRunStep', description: 'A step execution within an automation run.' },
)

export type AutomationRunStep = Static<typeof AutomationRunStepSchema>

export const AutomationRunSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['automation_run'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the automation run.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('running'),
          Type.Literal('completed'),
          Type.Literal('failed'),
          Type.Literal('cancelled'),
          Type.Literal('quota_exceeded'),
          Type.Literal('skipped'),
        ],
        {
          description:
            'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
        },
      ),
    ),
    status_reason: Type.Optional(
      Type.String({
        description:
          "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
        examples: ['missing_variable'],
      }),
    ),
    started_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time the run started.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time the run completed.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the run was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    steps: Type.Optional(
      Type.Array(AutomationRunStepSchema, {
        description: 'The steps executed in this run, sorted in graph order.',
      }),
    ),
  },
  { ref: 'AutomationRun' },
)

export type AutomationRun = Static<typeof AutomationRunSchema>

export const AutomationRunListItemSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the automation run.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('running'),
          Type.Literal('completed'),
          Type.Literal('failed'),
          Type.Literal('cancelled'),
          Type.Literal('quota_exceeded'),
          Type.Literal('skipped'),
        ],
        {
          description:
            'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
        },
      ),
    ),
    status_reason: Type.Optional(
      Type.String({
        description:
          "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
        examples: ['missing_variable'],
      }),
    ),
    started_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time the run started.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time the run completed.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the run was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
  },
  { ref: 'AutomationRunListItem' },
)

export type AutomationRunListItem = Static<typeof AutomationRunListItemSchema>

export const ListAutomationRunsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are more results available.' }),
    ),
    data: Type.Optional(
      Type.Array(AutomationRunListItemSchema, { description: 'Array of automation runs.' }),
    ),
  },
  { ref: 'ListAutomationRunsResponse' },
)

export type ListAutomationRunsResponse = Static<typeof ListAutomationRunsResponseSchema>

export const EventSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['event'] }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The event ID.' })),
    name: Type.Optional(Type.String({ description: 'The event name.' })),
    schema: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
          },
        ),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the event was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    updated_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time the event was last updated.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const EventSummarySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The event ID.' })),
    name: Type.Optional(Type.String({ description: 'The event name.' })),
    schema: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
          },
        ),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the event was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
    updated_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time the event was last updated.',
          examples: ['2023-10-06 23:47:56.678+00'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EventSummary' },
)

export type EventSummary = Static<typeof EventSummarySchema>

export const CreateEventRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the event. Cannot start with the reserved `resend:` prefix.',
    }),
    schema: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'An optional flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateEventRequest' },
)

export type CreateEventRequest = Static<typeof CreateEventRequestSchema>

export const CreateEventResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['event'] }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The ID of the created event.' })),
  },
  { ref: 'CreateEventResponse' },
)

export type CreateEventResponse = Static<typeof CreateEventResponseSchema>

export const ListEventsResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are more results available.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(EventSummarySchema, { description: 'Array containing event information.' }),
    ),
  },
  { ref: 'ListEventsResponse' },
)

export type ListEventsResponse = Static<typeof ListEventsResponseSchema>

export const UpdateEventRequestSchema = Type.Object(
  {
    schema: Type.Union([
      Type.Object(
        {},
        {
          description:
            'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
        },
      ),
      Type.Null(),
    ]),
  },
  { ref: 'UpdateEventRequest' },
)

export type UpdateEventRequest = Static<typeof UpdateEventRequestSchema>

export const UpdateEventResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['event'] }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The ID of the updated event.' })),
  },
  { ref: 'UpdateEventResponse' },
)

export type UpdateEventResponse = Static<typeof UpdateEventResponseSchema>

export const RemoveEventResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['event'] }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The ID of the deleted event.' })),
    deleted: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the event was deleted.', examples: [true] }),
    ),
  },
  { ref: 'RemoveEventResponse' },
)

export type RemoveEventResponse = Static<typeof RemoveEventResponseSchema>

export const SendEventRequestSchema = Type.Object(
  {
    event: Type.String({ description: 'The name of the event to send.' }),
    contact_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of the contact to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description:
          'The email address to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
      }),
    ),
    payload: Type.Optional(
      Type.Any({
        description: 'An optional payload of key/value pairs to include with the event.',
      }),
    ),
  },
  { ref: 'SendEventRequest' },
)

export type SendEventRequest = Static<typeof SendEventRequestSchema>

export const SendEventResponseSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['event'] }),
    ),
    event: Type.Optional(Type.String({ description: 'The name of the event that was sent.' })),
  },
  { ref: 'SendEventResponse' },
)

export type SendEventResponse = Static<typeof SendEventResponseSchema>

export const WebhookEventBounceSchema = Type.Object(
  {
    diagnosticCode: Type.Array(Type.String(), {
      description:
        'Array of SMTP diagnostic responses from the receiving server, one entry per recipient (e.g., `smtp; 550 5.1.1 user unknown`).',
    }),
    message: Type.String({
      description: 'Detailed bounce message describing why the email bounced.',
    }),
    subType: Type.Union(
      [
        Type.Literal('Undetermined'),
        Type.Literal('General'),
        Type.Literal('NoEmail'),
        Type.Literal('MailboxFull'),
        Type.Literal('MessageTooLarge'),
        Type.Literal('ContentRejected'),
        Type.Literal('AttachmentRejected'),
      ],
      { description: 'Bounce sub-type.' },
    ),
    type: Type.Union(
      [Type.Literal('Undetermined'), Type.Literal('Transient'), Type.Literal('Permanent')],
      { description: 'Bounce type.' },
    ),
  },
  { ref: 'WebhookEventBounce' },
)

export type WebhookEventBounce = Static<typeof WebhookEventBounceSchema>

export const WebhookEventClickSchema = Type.Object(
  {
    ipAddress: Type.String({ description: 'IP address of the user who clicked the link.' }),
    link: Type.String({ description: 'The URL that was clicked.' }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp when the click occurred.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    userAgent: Type.String({
      description: 'User agent string of the browser that clicked the link.',
    }),
  },
  { ref: 'WebhookEventClick' },
)

export type WebhookEventClick = Static<typeof WebhookEventClickSchema>

export const WebhookEventFailedSchema = Type.Object(
  {
    reason: Type.String({
      description: 'Reason for the email failure (e.g., `reached_daily_quota`).',
    }),
  },
  { ref: 'WebhookEventFailed' },
)

export type WebhookEventFailed = Static<typeof WebhookEventFailedSchema>

export const WebhookEventSuppressedSchema = Type.Object(
  {
    diagnosticCode: Type.Array(Type.String(), {
      description:
        'Array of SMTP diagnostic responses from the receiving server, one entry per recipient.',
    }),
    message: Type.String({
      description: 'Detailed suppression message describing why the email was suppressed.',
    }),
    reason: Type.Union([Type.Literal('previous_bounce'), Type.Literal('previous_complaint')], {
      description: 'Reason the address is suppressed.',
    }),
    type: Type.Union([Type.Literal('Suppressed'), Type.Literal('OnAccountSuppressionList')], {
      description: 'Suppression type.',
    }),
  },
  { ref: 'WebhookEventSuppressed' },
)

export type WebhookEventSuppressed = Static<typeof WebhookEventSuppressedSchema>

export const WebhookEventAttachmentSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the attachment.' }),
    filename: Type.Optional(Type.String({ description: 'The filename of the attachment.' })),
    content_type: Type.Optional(Type.String({ description: 'The MIME type of the attachment.' })),
    content_disposition: Type.Optional(
      Type.String({ description: 'The content disposition (e.g., `inline` or `attachment`).' }),
    ),
    content_id: Type.Optional(
      Type.String({ description: 'Content-ID header used for referencing inline images.' }),
    ),
  },
  { ref: 'WebhookEventAttachment' },
)

export type WebhookEventAttachment = Static<typeof WebhookEventAttachmentSchema>

export const WebhookDomainRecordSchema = Type.Object(
  {
    record: Type.Union(
      [
        Type.Literal('SPF'),
        Type.Literal('DKIM'),
        Type.Literal('Receiving MX'),
        Type.Literal('Tracking'),
        Type.Literal('TrackingCAA'),
      ],
      {
        description:
          'The purpose of the DNS record (SPF and DKIM for sending; Receiving MX for inbound emails; Tracking and TrackingCAA for click and open tracking).',
      },
    ),
    name: Type.String({ description: 'DNS record name or subdomain.' }),
    value: Type.String({ description: 'DNS record value to be set.' }),
    type: Type.Union(
      [Type.Literal('MX'), Type.Literal('TXT'), Type.Literal('CNAME'), Type.Literal('CAA')],
      { description: 'DNS record type.' },
    ),
    ttl: Type.String({ description: 'Time to live for the DNS record (e.g., `Auto`, `60`).' }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('verified'),
        Type.Literal('failed'),
        Type.Literal('temporary_failure'),
        Type.Literal('not_started'),
      ],
      { description: 'Verification status of this specific record.' },
    ),
    priority: Type.Optional(
      Type.Integer({ description: 'Priority value (only applicable for MX records).' }),
    ),
  },
  { ref: 'WebhookDomainRecord' },
)

export type WebhookDomainRecord = Static<typeof WebhookDomainRecordSchema>

export const OutboundEmailEventDataSchema = Type.Object(
  {
    email_id: Type.String({ description: 'Unique identifier for the email.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the email was created.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    from: Type.String({
      description: 'Sender email address and name in the format `Name <email@domain.com>`.',
    }),
    to: Type.Array(Type.String(), { description: 'Array of impacted recipient email addresses.' }),
    subject: Type.String({ description: 'Email subject line.' }),
    broadcast_id: Type.Optional(
      Type.String({ description: 'Unique identifier for the broadcast campaign, if applicable.' }),
    ),
    template_id: Type.Optional(
      Type.String({ description: 'Unique identifier for the template used, if applicable.' }),
    ),
    tags: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Tag key-value pairs associated with the email.',
      }),
    ),
    headers: Type.Optional(
      Type.Array(Type.Object({ name: Type.String(), value: Type.String() }), {
        description:
          'Custom headers included with the email (omitted when no custom headers are set).',
      }),
    ),
  },
  { ref: 'OutboundEmailEventData' },
)

export type OutboundEmailEventData = Static<typeof OutboundEmailEventDataSchema>

export const EmailBouncedEventDataSchema = Type.Intersect(
  [OutboundEmailEventDataSchema, Type.Object({ bounce: WebhookEventBounceSchema })],
  { ref: 'EmailBouncedEventData' },
)

export type EmailBouncedEventData = Static<typeof EmailBouncedEventDataSchema>

export const EmailClickedEventDataSchema = Type.Intersect(
  [OutboundEmailEventDataSchema, Type.Object({ click: WebhookEventClickSchema })],
  { ref: 'EmailClickedEventData' },
)

export type EmailClickedEventData = Static<typeof EmailClickedEventDataSchema>

export const EmailFailedEventDataSchema = Type.Intersect(
  [OutboundEmailEventDataSchema, Type.Object({ failed: WebhookEventFailedSchema })],
  { ref: 'EmailFailedEventData' },
)

export type EmailFailedEventData = Static<typeof EmailFailedEventDataSchema>

export const EmailSuppressedEventDataSchema = Type.Intersect(
  [OutboundEmailEventDataSchema, Type.Object({ suppressed: WebhookEventSuppressedSchema })],
  { ref: 'EmailSuppressedEventData' },
)

export type EmailSuppressedEventData = Static<typeof EmailSuppressedEventDataSchema>

export const EmailReceivedEventDataSchema = Type.Object(
  {
    email_id: Type.String({ description: 'Unique identifier for the email.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the email was received.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    from: Type.String({ description: 'Sender email address.' }),
    to: Type.Array(Type.String(), { description: 'Array of recipient email addresses.' }),
    subject: Type.String({ description: 'Email subject line.' }),
    message_id: Type.String({ description: 'The unique message ID from the email headers.' }),
    bcc: Type.Array(Type.String(), { description: 'BCC recipients.' }),
    cc: Type.Array(Type.String(), { description: 'CC recipients.' }),
    received_for: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
        examples: [['forwarded@example.com']],
      }),
    ),
    attachments: Type.Array(WebhookEventAttachmentSchema, {
      description: 'Array of attachment metadata.',
    }),
  },
  { ref: 'EmailReceivedEventData' },
)

export type EmailReceivedEventData = Static<typeof EmailReceivedEventDataSchema>

export const ContactEventDataSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the contact.' }),
    audience_id: Type.Optional(
      Type.String({ description: 'Unique identifier for the audience this contact belongs to.' }),
    ),
    segment_ids: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of segment IDs the contact belongs to.' }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the contact was created.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the contact was last updated.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    email: Type.String({ description: "Contact's email address." }),
    first_name: Type.Optional(
      Type.Union([Type.String({ description: "Contact's first name." }), Type.Null()]),
    ),
    last_name: Type.Optional(
      Type.Union([Type.String({ description: "Contact's last name." }), Type.Null()]),
    ),
    unsubscribed: Type.Boolean({
      description: 'Whether the contact has unsubscribed from all emails sent from your team.',
    }),
  },
  { ref: 'ContactEventData' },
)

export type ContactEventData = Static<typeof ContactEventDataSchema>

export const ContactTopicsEventDataSchema = Type.Object(
  {
    email: Type.String({ description: "Contact's email address." }),
    topics: Type.Array(
      Type.Object({
        id: Type.String({ description: 'Unique identifier for the topic.' }),
        subscription: Type.Union([Type.Literal('opt_in'), Type.Literal('opt_out')], {
          description: 'The new subscription status for this topic.',
        }),
      }),
      { description: 'Topics whose subscription changed in this update.' },
    ),
  },
  { ref: 'ContactTopicsEventData' },
)

export type ContactTopicsEventData = Static<typeof ContactTopicsEventDataSchema>

export const DomainEventDataSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the domain.' }),
    name: Type.String({ description: 'The domain name (e.g., `example.com`).' }),
    status: Type.Union(
      [
        Type.Literal('verified'),
        Type.Literal('partially_verified'),
        Type.Literal('partially_failed'),
        Type.Literal('failed'),
        Type.Literal('pending'),
        Type.Literal('not_started'),
      ],
      { description: 'Aggregated verification status of the domain.' },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the domain was created.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    region: Type.Union(
      [
        Type.Literal('us-east-1'),
        Type.Literal('eu-west-1'),
        Type.Literal('sa-east-1'),
        Type.Literal('ap-northeast-1'),
      ],
      { description: 'AWS region where the domain is configured.' },
    ),
    records: Type.Array(WebhookDomainRecordSchema, {
      description: 'DNS records required for domain verification.',
    }),
  },
  { ref: 'DomainEventData' },
)

export type DomainEventData = Static<typeof DomainEventDataSchema>

export const SuppressionEventDataSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the suppression.' }),
    email: Type.String({ description: 'Email address that is suppressed.' }),
    origin: Type.Union(
      [Type.Literal('bounce'), Type.Literal('complaint'), Type.Literal('manual')],
      { description: 'Origin of the suppression.' },
    ),
    source_id: Type.Union([
      Type.String({
        description:
          'Identifier of the event that caused the suppression, such as the email that bounced or complained. Null for manually added suppressions.',
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the suppression was created.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  },
  { ref: 'SuppressionEventData' },
)

export type SuppressionEventData = Static<typeof SuppressionEventDataSchema>

export const TopicEventDataSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the topic.' }),
    name: Type.String({ description: 'The name of the topic.' }),
    description: Type.Union([
      Type.String({ description: 'A description of the topic.' }),
      Type.Null(),
    ]),
    default_subscription: Type.Union([Type.Literal('opt_in'), Type.Literal('opt_out')], {
      description: 'The default subscription status for the topic.',
    }),
    deleted: Type.Boolean({ description: 'Whether the topic has been deleted.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the topic was created.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the topic was last updated.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
  },
  { ref: 'TopicEventData' },
)

export type TopicEventData = Static<typeof TopicEventDataSchema>

export const EmailSentEventSchema = Type.Object(
  {
    type: Type.Literal('email.sent', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: OutboundEmailEventDataSchema,
  },
  { ref: 'EmailSentEvent' },
)

export type EmailSentEvent = Static<typeof EmailSentEventSchema>

export const EmailDeliveredEventSchema = Type.Object(
  {
    type: Type.Literal('email.delivered', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: OutboundEmailEventDataSchema,
  },
  { ref: 'EmailDeliveredEvent' },
)

export type EmailDeliveredEvent = Static<typeof EmailDeliveredEventSchema>

export const EmailDeliveryDelayedEventSchema = Type.Object(
  {
    type: Type.Literal('email.delivery_delayed', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: OutboundEmailEventDataSchema,
  },
  { ref: 'EmailDeliveryDelayedEvent' },
)

export type EmailDeliveryDelayedEvent = Static<typeof EmailDeliveryDelayedEventSchema>

export const EmailBouncedEventSchema = Type.Object(
  {
    type: Type.Literal('email.bounced', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: EmailBouncedEventDataSchema,
  },
  { ref: 'EmailBouncedEvent' },
)

export type EmailBouncedEvent = Static<typeof EmailBouncedEventSchema>

export const EmailComplainedEventSchema = Type.Object(
  {
    type: Type.Literal('email.complained', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: OutboundEmailEventDataSchema,
  },
  { ref: 'EmailComplainedEvent' },
)

export type EmailComplainedEvent = Static<typeof EmailComplainedEventSchema>

export const EmailOpenedEventSchema = Type.Object(
  {
    type: Type.Literal('email.opened', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: OutboundEmailEventDataSchema,
  },
  { ref: 'EmailOpenedEvent' },
)

export type EmailOpenedEvent = Static<typeof EmailOpenedEventSchema>

export const EmailClickedEventSchema = Type.Object(
  {
    type: Type.Literal('email.clicked', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: EmailClickedEventDataSchema,
  },
  { ref: 'EmailClickedEvent' },
)

export type EmailClickedEvent = Static<typeof EmailClickedEventSchema>

export const EmailFailedEventSchema = Type.Object(
  {
    type: Type.Literal('email.failed', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: EmailFailedEventDataSchema,
  },
  { ref: 'EmailFailedEvent' },
)

export type EmailFailedEvent = Static<typeof EmailFailedEventSchema>

export const EmailScheduledEventSchema = Type.Object(
  {
    type: Type.Literal('email.scheduled', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: OutboundEmailEventDataSchema,
  },
  { ref: 'EmailScheduledEvent' },
)

export type EmailScheduledEvent = Static<typeof EmailScheduledEventSchema>

export const EmailSuppressedEventSchema = Type.Object(
  {
    type: Type.Literal('email.suppressed', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: EmailSuppressedEventDataSchema,
  },
  { ref: 'EmailSuppressedEvent' },
)

export type EmailSuppressedEvent = Static<typeof EmailSuppressedEventSchema>

export const EmailReceivedEventSchema = Type.Object(
  {
    type: Type.Literal('email.received', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: EmailReceivedEventDataSchema,
  },
  { ref: 'EmailReceivedEvent' },
)

export type EmailReceivedEvent = Static<typeof EmailReceivedEventSchema>

export const ContactCreatedEventSchema = Type.Object(
  {
    type: Type.Literal('contact.created', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: ContactEventDataSchema,
  },
  { ref: 'ContactCreatedEvent' },
)

export type ContactCreatedEvent = Static<typeof ContactCreatedEventSchema>

export const ContactUpdatedEventSchema = Type.Object(
  {
    type: Type.Literal('contact.updated', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: ContactEventDataSchema,
  },
  { ref: 'ContactUpdatedEvent' },
)

export type ContactUpdatedEvent = Static<typeof ContactUpdatedEventSchema>

export const ContactDeletedEventSchema = Type.Object(
  {
    type: Type.Literal('contact.deleted', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: ContactEventDataSchema,
  },
  { ref: 'ContactDeletedEvent' },
)

export type ContactDeletedEvent = Static<typeof ContactDeletedEventSchema>

export const ContactTopicsUpdatedEventSchema = Type.Object(
  {
    type: Type.Literal('contact.topics.updated', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: ContactTopicsEventDataSchema,
  },
  { ref: 'ContactTopicsUpdatedEvent' },
)

export type ContactTopicsUpdatedEvent = Static<typeof ContactTopicsUpdatedEventSchema>

export const DomainCreatedEventSchema = Type.Object(
  {
    type: Type.Literal('domain.created', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: DomainEventDataSchema,
  },
  { ref: 'DomainCreatedEvent' },
)

export type DomainCreatedEvent = Static<typeof DomainCreatedEventSchema>

export const DomainUpdatedEventSchema = Type.Object(
  {
    type: Type.Literal('domain.updated', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: DomainEventDataSchema,
  },
  { ref: 'DomainUpdatedEvent' },
)

export type DomainUpdatedEvent = Static<typeof DomainUpdatedEventSchema>

export const DomainDeletedEventSchema = Type.Object(
  {
    type: Type.Literal('domain.deleted', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: DomainEventDataSchema,
  },
  { ref: 'DomainDeletedEvent' },
)

export type DomainDeletedEvent = Static<typeof DomainDeletedEventSchema>

export const SuppressionAddedEventSchema = Type.Object(
  {
    type: Type.Literal('suppression.added', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: SuppressionEventDataSchema,
  },
  { ref: 'SuppressionAddedEvent' },
)

export type SuppressionAddedEvent = Static<typeof SuppressionAddedEventSchema>

export const SuppressionRemovedEventSchema = Type.Object(
  {
    type: Type.Literal('suppression.removed', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: SuppressionEventDataSchema,
  },
  { ref: 'SuppressionRemovedEvent' },
)

export type SuppressionRemovedEvent = Static<typeof SuppressionRemovedEventSchema>

export const TopicCreatedEventSchema = Type.Object(
  {
    type: Type.Literal('topic.created', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: TopicEventDataSchema,
  },
  { ref: 'TopicCreatedEvent' },
)

export type TopicCreatedEvent = Static<typeof TopicCreatedEventSchema>

export const TopicUpdatedEventSchema = Type.Object(
  {
    type: Type.Literal('topic.updated', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: TopicEventDataSchema,
  },
  { ref: 'TopicUpdatedEvent' },
)

export type TopicUpdatedEvent = Static<typeof TopicUpdatedEventSchema>

export const TopicDeletedEventSchema = Type.Object(
  {
    type: Type.Literal('topic.deleted', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2023-10-06T23:47:56.678Z'],
    }),
    data: TopicEventDataSchema,
  },
  { ref: 'TopicDeletedEvent' },
)

export type TopicDeletedEvent = Static<typeof TopicDeletedEventSchema>

export const CreateSuppressionOptionsSchema = Type.Object(
  {
    email: Type.String({
      description: 'Email address to suppress.',
      examples: ['steve.wozniak@gmail.com'],
    }),
  },
  { ref: 'CreateSuppressionOptions' },
)

export type CreateSuppressionOptions = Static<typeof CreateSuppressionOptionsSchema>

export const CreateSuppressionResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['suppression'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the created suppression.',
        examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
      }),
    ),
  },
  { ref: 'CreateSuppressionResponseSuccess' },
)

export type CreateSuppressionResponseSuccess = Static<typeof CreateSuppressionResponseSuccessSchema>

export const BatchAddSuppressionsOptionsSchema = Type.Object(
  {
    emails: Type.Array(Type.String(), {
      minItems: 1,
      maxItems: 100,
      description: 'Email addresses to suppress.',
      examples: [['steve.wozniak@gmail.com']],
    }),
  },
  { ref: 'BatchAddSuppressionsOptions' },
)

export type BatchAddSuppressionsOptions = Static<typeof BatchAddSuppressionsOptionsSchema>

export const BatchAddSuppressionsResponseSuccessSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          object: Type.Optional(
            Type.String({ description: 'Type of the object.', examples: ['suppression'] }),
          ),
          id: Type.Optional(
            Type.String({
              description: 'Unique identifier for the suppression.',
              examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
            }),
          ),
        }),
        { description: 'Array containing the created suppressions.' },
      ),
    ),
  },
  { ref: 'BatchAddSuppressionsResponseSuccess' },
)

export type BatchAddSuppressionsResponseSuccess = Static<
  typeof BatchAddSuppressionsResponseSuccessSchema
>

export const BatchRemoveSuppressionsOptionsSchema = Type.Object(
  {
    emails: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        maxItems: 100,
        description: 'Email addresses to remove from the suppression list.',
        examples: [['steve.wozniak@gmail.com']],
      }),
    ),
    ids: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        maxItems: 100,
        description: 'Suppression IDs to remove from the suppression list.',
        examples: [['e169aa45-1ecf-4183-9955-b1499d5701d3']],
      }),
    ),
  },
  {
    ref: 'BatchRemoveSuppressionsOptions',
    description: 'Provide either `emails` or `ids`, but not both.',
  },
)

export type BatchRemoveSuppressionsOptions = Static<typeof BatchRemoveSuppressionsOptionsSchema>

export const BatchRemoveSuppressionsResponseSuccessSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          object: Type.Optional(
            Type.String({ description: 'Type of the object.', examples: ['suppression'] }),
          ),
          id: Type.Optional(
            Type.String({
              description: 'Unique identifier for the suppression.',
              examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
            }),
          ),
          deleted: Type.Optional(
            Type.Boolean({
              description: 'Indicates whether the suppression was successfully deleted.',
              examples: [true],
            }),
          ),
        }),
        { description: 'Array containing the removed suppressions.' },
      ),
    ),
  },
  { ref: 'BatchRemoveSuppressionsResponseSuccess' },
)

export type BatchRemoveSuppressionsResponseSuccess = Static<
  typeof BatchRemoveSuppressionsResponseSuccessSchema
>

export const RemoveSuppressionResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['suppression'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the removed suppression.',
        examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the suppression was successfully deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'RemoveSuppressionResponseSuccess' },
)

export type RemoveSuppressionResponseSuccess = Static<typeof RemoveSuppressionResponseSuccessSchema>

export const GetSuppressionResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['suppression'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the suppression.',
        examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'Email address that is suppressed.',
        examples: ['steve.wozniak@gmail.com'],
      }),
    ),
    origin: Type.Optional(
      Type.Union([Type.Literal('bounce'), Type.Literal('complaint'), Type.Literal('manual')], {
        description: 'Origin of the suppression.',
        examples: ['manual'],
      }),
    ),
    source_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
          examples: ['479e3145-dd38-476b-932c-529ceb705947'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'Timestamp indicating when the suppression was created.',
        examples: ['2023-10-06 23:47:56.678+00'],
      }),
    ),
  },
  { ref: 'GetSuppressionResponseSuccess' },
)

export type GetSuppressionResponseSuccess = Static<typeof GetSuppressionResponseSuccessSchema>

export const ListSuppressionsResponseSuccessSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are more results available.' }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'Unique identifier for the suppression.',
              examples: ['e169aa45-1ecf-4183-9955-b1499d5701d3'],
            }),
          ),
          email: Type.Optional(
            Type.String({
              description: 'Email address that is suppressed.',
              examples: ['steve.wozniak@gmail.com'],
            }),
          ),
          origin: Type.Optional(
            Type.Union(
              [Type.Literal('bounce'), Type.Literal('complaint'), Type.Literal('manual')],
              { description: 'Origin of the suppression.', examples: ['manual'] },
            ),
          ),
          source_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
                examples: ['479e3145-dd38-476b-932c-529ceb705947'],
              }),
              Type.Null(),
            ]),
          ),
          created_at: Type.Optional(
            Type.String({
              description: 'Timestamp indicating when the suppression was created.',
              examples: ['2023-10-06 23:47:56.678+00'],
            }),
          ),
        }),
        { description: 'Array containing suppression information.' },
      ),
    ),
  },
  { ref: 'ListSuppressionsResponseSuccess' },
)

export type ListSuppressionsResponseSuccess = Static<typeof ListSuppressionsResponseSuccessSchema>

export const InboxSchema = Type.Object(
  {
    object: Type.String({ description: 'The object type. Always `inbox`.', examples: ['inbox'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
    name: Type.String({
      description:
        'Internal name for the inbox. Recipients do not see it. Falls back to the inbox email address.',
      examples: ['Customer Support'],
    }),
    email_address: Type.String({
      description: 'The address of the inbox.',
      examples: ['support@acme.com'],
    }),
    domain_id: Type.String({
      format: 'uuid',
      description: 'The ID of the domain that owns the address.',
      examples: ['d91cd9bd-1176-453e-8fc1-35364d380206'],
    }),
    receiving_address: Type.Union([
      Type.String({
        description: 'The address to forward mail to when forwarding is enabled. `null` otherwise.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    from_name: Type.Union([
      Type.String({
        description:
          'The name recipients see when mail is sent from this inbox. `null` when not set.',
        examples: ['Ada from Support'],
      }),
      Type.Null(),
    ]),
    unread: Type.Integer({
      description: 'The number of unread threads in the Inbox folder.',
      examples: [3],
    }),
    drafts: Type.Integer({ description: 'The number of unsent drafts.', examples: [2] }),
    last_received: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
        examples: ['2026-08-05T14:03:11.229Z'],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'ISO 8601 timestamp when the inbox was created.',
      examples: ['2026-08-01T09:12:44.512Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'ISO 8601 timestamp when the inbox was last updated.',
      examples: ['2026-08-03T10:20:05.118Z'],
    }),
  },
  { ref: 'Inbox' },
)

export type Inbox = Static<typeof InboxSchema>

export const CreateInboxOptionsSchema = Type.Object(
  {
    email_address: Type.String({
      description:
        'The inbox email address on one of your domains. The API trims and lowercases it. The part before the `@` is at most 64 characters and contains only letters, numbers, and `. _ % -`. A `+` returns a 422. It cannot start or end with a dot or contain two dots in a row.',
      examples: ['support@acme.com'],
    }),
    name: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'Internal name for the inbox. Recipients do not see it. Max 64 characters. Defaults to `email_address`.',
        examples: ['Customer Support'],
      }),
    ),
    from_name: Type.Optional(
      Type.String({
        maxLength: 78,
        description:
          'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string leaves it unset.',
        examples: ['Ada from Support'],
      }),
    ),
    forwarding: Type.Optional(
      Type.Boolean({
        description:
          'When `true`, Resend provisions a receiving address so you can receive mail without adding an MX record. The address is returned in `receiving_address`.',
        default: false,
      }),
    ),
  },
  { ref: 'CreateInboxOptions' },
)

export type CreateInboxOptions = Static<typeof CreateInboxOptionsSchema>

export const CreateInboxResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['inbox'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
  },
  { ref: 'CreateInboxResponseSuccess' },
)

export type CreateInboxResponseSuccess = Static<typeof CreateInboxResponseSuccessSchema>

export const GetInboxResponseSuccessSchema = InboxSchema

export type GetInboxResponseSuccess = Static<typeof GetInboxResponseSuccessSchema>

export const ListInboxesResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    has_more: Type.Boolean({
      description: 'Indicates if there are more results available.',
      examples: [false],
    }),
    data: Type.Array(
      Type.Object({
        id: Type.String({
          format: 'uuid',
          description: 'The ID of the inbox.',
          examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
        }),
        name: Type.Union([
          Type.String({
            description: 'Internal name for the inbox. Recipients do not see it.',
            examples: ['Customer Support'],
          }),
          Type.Null(),
        ]),
        email_address: Type.String({
          description: 'The address of the inbox.',
          examples: ['support@acme.com'],
        }),
        from_name: Type.Union([
          Type.String({
            description:
              'The name recipients see when mail is sent from this inbox. `null` when not set.',
            examples: ['Ada from Support'],
          }),
          Type.Null(),
        ]),
        unread: Type.Integer({
          description: 'The number of unread threads in the Inbox folder.',
          examples: [3],
        }),
        last_received: Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
            examples: ['2026-08-05T14:03:11.229Z'],
          }),
          Type.Null(),
        ]),
        created_at: Type.String({
          format: 'date-time',
          description: 'ISO 8601 timestamp when the inbox was created.',
          examples: ['2026-08-01T09:12:44.512Z'],
        }),
        updated_at: Type.String({
          format: 'date-time',
          description: 'ISO 8601 timestamp when the inbox was last updated.',
          examples: ['2026-08-03T10:20:05.118Z'],
        }),
      }),
      { description: 'Array containing inbox information.' },
    ),
  },
  { ref: 'ListInboxesResponseSuccess' },
)

export type ListInboxesResponseSuccess = Static<typeof ListInboxesResponseSuccessSchema>

export const UpdateInboxOptionsSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'UpdateInboxOptions',
  description: 'Provide at least one of `name` or `from_name`.',
})

export type UpdateInboxOptions = Static<typeof UpdateInboxOptionsSchema>

export const UpdateInboxResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'The object type.', examples: ['inbox'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
  },
  { ref: 'UpdateInboxResponseSuccess' },
)

export type UpdateInboxResponseSuccess = Static<typeof UpdateInboxResponseSuccessSchema>

export const RemoveInboxResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'The object type.', examples: ['inbox'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
    deleted: Type.Boolean({
      description: 'Indicates whether the inbox was successfully deleted.',
      examples: [true],
    }),
  },
  { ref: 'RemoveInboxResponseSuccess' },
)

export type RemoveInboxResponseSuccess = Static<typeof RemoveInboxResponseSuccessSchema>

export const InboxAgentSchema = Type.Object(
  {
    object: Type.String({
      description: 'The object type. Always `inbox_agent`.',
      examples: ['inbox_agent'],
    }),
    instructions: Type.Union([
      Type.String({
        description:
          'Instructions the agent follows when it handles the threads of the inbox. Null when no instructions are set.',
        examples: ['Answer refund questions yourself. Escalate legal threats.'],
      }),
      Type.Null(),
    ]),
    tone: Type.Union([
      Type.Union(
        [
          Type.Literal('concise_professional'),
          Type.Literal('concise_casual'),
          Type.Literal('expanded_professional'),
          Type.Literal('expanded_casual'),
        ],
        {
          description: 'The tone the agent writes in. Null when no tone is set.',
          examples: ['concise_professional'],
        },
      ),
      Type.Null(),
    ]),
    actions: Type.Array(
      Type.Union([
        Type.Literal('draft_reply'),
        Type.Literal('forward_thread'),
        Type.Literal('add_labels'),
        Type.Literal('assign_thread'),
        Type.Literal('mark_as_spam'),
        Type.Literal('archive'),
        Type.Literal('move_to_trash'),
      ]),
      {
        description:
          'The actions the agent can take, in the order of the enum. Empty when no actions are enabled.',
        examples: [['draft_reply', 'add_labels']],
      },
    ),
  },
  { ref: 'InboxAgent' },
)

export type InboxAgent = Static<typeof InboxAgentSchema>

export const GetInboxAgentResponseSuccessSchema = InboxAgentSchema

export type GetInboxAgentResponseSuccess = Static<typeof GetInboxAgentResponseSuccessSchema>

export const UpdateInboxAgentOptionsSchema = Type.Union([Type.Any(), Type.Any(), Type.Any()], {
  ref: 'UpdateInboxAgentOptions',
  description:
    'At least one of `instructions`, `tone`, or `actions` must be provided. Omitted fields keep their current value.',
})

export type UpdateInboxAgentOptions = Static<typeof UpdateInboxAgentOptionsSchema>

export const UpdateInboxAgentResponseSuccessSchema = Type.Object(
  {
    object: Type.String({
      description: 'The object type. Always `inbox_agent`.',
      examples: ['inbox_agent'],
    }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox agent.',
      examples: ['a1f84a4e-6f2b-4f0a-9c1d-8a2e5b3c7d90'],
    }),
  },
  { ref: 'UpdateInboxAgentResponseSuccess' },
)

export type UpdateInboxAgentResponseSuccess = Static<typeof UpdateInboxAgentResponseSuccessSchema>

export const InboxLabelSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the label.',
      examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    }),
    name: Type.String({ description: 'The name of the label.', examples: ['Urgent'] }),
    color: Type.String({
      pattern: '^#[0-9A-Fa-f]{6}$',
      description: 'The color of the label, as a `#RRGGBB` hex color in uppercase.',
      examples: ['#E93D82'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the label was created.',
      examples: ['2026-08-05T14:07:42.881Z'],
    }),
  },
  { ref: 'InboxLabel' },
)

export type InboxLabel = Static<typeof InboxLabelSchema>

export const ListInboxLabelsResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    data: Type.Array(InboxLabelSchema, { description: 'The labels on the inbox, oldest first.' }),
  },
  { ref: 'ListInboxLabelsResponseSuccess' },
)

export type ListInboxLabelsResponseSuccess = Static<typeof ListInboxLabelsResponseSuccessSchema>

export const CreateInboxLabelOptionsSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
      examples: ['Urgent'],
    }),
    color: Type.Optional(
      Type.String({
        pattern: '^#[0-9A-Fa-f]{6}$',
        description:
          'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
        examples: ['#E93D82'],
      }),
    ),
  },
  { ref: 'CreateInboxLabelOptions' },
)

export type CreateInboxLabelOptions = Static<typeof CreateInboxLabelOptionsSchema>

export const CreateInboxLabelResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['inbox_label'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the label.',
      examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    }),
  },
  { ref: 'CreateInboxLabelResponseSuccess' },
)

export type CreateInboxLabelResponseSuccess = Static<typeof CreateInboxLabelResponseSuccessSchema>

export const UpdateInboxLabelOptionsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description:
          'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
        examples: ['Billing'],
      }),
    ),
    color: Type.Optional(
      Type.String({
        pattern: '^#[0-9A-Fa-f]{6}$',
        description:
          'A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.',
        examples: ['#F76B15'],
      }),
    ),
  },
  { ref: 'UpdateInboxLabelOptions' },
)

export type UpdateInboxLabelOptions = Static<typeof UpdateInboxLabelOptionsSchema>

export const UpdateInboxLabelResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['inbox_label'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the updated label.',
      examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    }),
  },
  { ref: 'UpdateInboxLabelResponseSuccess' },
)

export type UpdateInboxLabelResponseSuccess = Static<typeof UpdateInboxLabelResponseSuccessSchema>

export const RemoveInboxLabelResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['inbox_label'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the removed label.',
      examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    }),
    deleted: Type.Boolean({
      description: 'Indicates whether the label was deleted.',
      examples: [true],
    }),
  },
  { ref: 'RemoveInboxLabelResponseSuccess' },
)

export type RemoveInboxLabelResponseSuccess = Static<typeof RemoveInboxLabelResponseSuccessSchema>

export const InboxThreadLabelSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the label.',
      examples: ['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34'],
    }),
    name: Type.String({ description: 'The name of the label.', examples: ['Urgent'] }),
    color: Type.String({
      pattern: '^#[0-9A-Fa-f]{6}$',
      description: 'The color of the label, as a `#RRGGBB` hex color in uppercase.',
      examples: ['#E93D82'],
    }),
  },
  { ref: 'InboxThreadLabel' },
)

export type InboxThreadLabel = Static<typeof InboxThreadLabelSchema>

export const InboxThreadSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the thread.',
      examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
    }),
    subject: Type.Union([
      Type.String({
        description: 'The subject of the thread.',
        examples: ['Refund for order 1041'],
      }),
      Type.Null(),
    ]),
    from: Type.Union([
      Type.String({
        description: 'The sender email address. Can include the display name.',
        examples: ['ada@example.org'],
      }),
      Type.Null(),
    ]),
    to: Type.Array(Type.String(), {
      description:
        'The recipients of the most recent email. For a received email, these are the addresses it was delivered to, not the full `To` header.',
      examples: [['support@example.com']],
    }),
    cc: Type.Array(Type.String(), {
      description: 'The CC recipients of the most recent email.',
      examples: [[]],
    }),
    bcc: Type.Array(Type.String(), {
      description:
        'The BCC recipients of the most recent email. Always empty for a received email.',
      examples: [[]],
    }),
    labels: Type.Array(InboxThreadLabelSchema, {
      description: 'The labels attached to the thread.',
    }),
    email_count: Type.Integer({
      description: 'The number of emails in the thread.',
      examples: [2],
    }),
    has_attachment: Type.Boolean({
      description: 'Whether the most recent email in the thread has an attachment.',
      examples: [true],
    }),
    has_draft: Type.Boolean({
      description: 'Whether the thread has an unsent draft.',
      examples: [false],
    }),
    read: Type.Boolean({
      description: 'True only when every email in the thread is read.',
      examples: [false],
    }),
    received_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the thread was last active.',
      examples: ['2026-08-05T14:03:11.229Z'],
    }),
    folder: Type.Union(
      [
        Type.Literal('inbox'),
        Type.Literal('archive'),
        Type.Literal('spam'),
        Type.Literal('sent'),
        Type.Literal('trash'),
      ],
      {
        description:
          'The folder the thread is in. Every thread is in exactly one folder. `inbox` holds threads with at least one received email. `archive` and `spam` hold threads moved there. `trash` holds threads scheduled for deletion in 30 days. `sent` holds threads whose emails are all outbound, and is assigned automatically.',
        examples: ['inbox'],
      },
    ),
  },
  { ref: 'InboxThread', description: "A thread as it appears in the list of an inbox's threads." },
)

export type InboxThread = Static<typeof InboxThreadSchema>

export const InboxThreadSearchResultSchema = Type.Intersect(
  [
    InboxThreadSchema,
    Type.Object({
      matched_email_id: Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of the email in the thread that matched the search. When `query` has words or phrases, it is the most relevant match. Otherwise, it is the newest. It is the same `id` that the list thread emails endpoint returns, so use it as `email_id` with the get, reply and forward endpoints. Null when the search index returns no matched email for the thread.',
          examples: ['e8a3f1c6-2b9d-4e5a-a7c4-9d1b6f3e2a80'],
        }),
        Type.Null(),
      ]),
    }),
  ],
  { ref: 'InboxThreadSearchResult' },
)

export type InboxThreadSearchResult = Static<typeof InboxThreadSearchResultSchema>

export const InboxThreadSummarySchema = Type.Object(
  {
    object: Type.String({ description: 'The object type.', examples: ['inbox_thread'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the thread.',
      examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
    }),
    subject: Type.Union([
      Type.String({
        description: 'The subject of the thread.',
        examples: ['Refund for order 1041'],
      }),
      Type.Null(),
    ]),
    folder: Type.Union(
      [
        Type.Literal('inbox'),
        Type.Literal('archive'),
        Type.Literal('spam'),
        Type.Literal('sent'),
        Type.Literal('trash'),
      ],
      { description: 'The folder the thread is in.', examples: ['inbox'] },
    ),
    labels: Type.Array(InboxThreadLabelSchema, {
      description: 'The labels attached to the thread.',
    }),
    read: Type.Boolean({
      description: 'True only when every email in the thread is read.',
      examples: [false],
    }),
  },
  { ref: 'InboxThreadSummary', description: 'The summary of a single thread.' },
)

export type InboxThreadSummary = Static<typeof InboxThreadSummarySchema>

export const ListInboxThreadsResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    has_more: Type.Boolean({
      description: 'Indicates if there are more results available.',
      examples: [true],
    }),
    data: Type.Array(InboxThreadSchema, {
      description: 'The matching threads, most recently active first.',
    }),
  },
  { ref: 'ListInboxThreadsResponseSuccess' },
)

export type ListInboxThreadsResponseSuccess = Static<typeof ListInboxThreadsResponseSuccessSchema>

export const SearchInboxThreadsResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    has_more: Type.Boolean({
      description: 'Indicates if there are more results available.',
      examples: [true],
    }),
    data: Type.Array(InboxThreadSearchResultSchema, {
      description: 'The matching threads, most recently active first.',
    }),
  },
  { ref: 'SearchInboxThreadsResponseSuccess' },
)

export type SearchInboxThreadsResponseSuccess = Static<
  typeof SearchInboxThreadsResponseSuccessSchema
>

export const GetInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type GetInboxThreadResponseSuccess = Static<typeof GetInboxThreadResponseSuccessSchema>

export const UpdateInboxThreadOptionsSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'UpdateInboxThreadOptions',
  description:
    'At least one of `read` or `folder` is required. Use the thread labels endpoints to change labels.',
})

export type UpdateInboxThreadOptions = Static<typeof UpdateInboxThreadOptionsSchema>

export const UpdateInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type UpdateInboxThreadResponseSuccess = Static<typeof UpdateInboxThreadResponseSuccessSchema>

export const AddInboxThreadLabelsOptionsSchema = Type.Object(
  {
    labels: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 10,
      description:
        'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
      examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']],
    }),
  },
  { ref: 'AddInboxThreadLabelsOptions' },
)

export type AddInboxThreadLabelsOptions = Static<typeof AddInboxThreadLabelsOptionsSchema>

export const SetInboxThreadLabelsOptionsSchema = Type.Object(
  {
    labels: Type.Array(Type.String({ format: 'uuid' }), {
      maxItems: 100,
      description:
        'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
      examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']],
    }),
  },
  { ref: 'SetInboxThreadLabelsOptions' },
)

export type SetInboxThreadLabelsOptions = Static<typeof SetInboxThreadLabelsOptionsSchema>

export const InboxThreadLabelListSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    data: Type.Array(InboxThreadLabelSchema, {
      description: 'Every label on the thread after the change.',
    }),
  },
  { ref: 'InboxThreadLabelList' },
)

export type InboxThreadLabelList = Static<typeof InboxThreadLabelListSchema>

export const AddInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type AddInboxThreadLabelsResponseSuccess = Static<
  typeof AddInboxThreadLabelsResponseSuccessSchema
>

export const SetInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type SetInboxThreadLabelsResponseSuccess = Static<
  typeof SetInboxThreadLabelsResponseSuccessSchema
>

export const RemoveInboxThreadLabelResponseSuccessSchema = InboxThreadLabelListSchema

export type RemoveInboxThreadLabelResponseSuccess = Static<
  typeof RemoveInboxThreadLabelResponseSuccessSchema
>

export const RemoveInboxThreadResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'The object type.', examples: ['inbox_thread'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the thread.',
      examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
    }),
    deleted: Type.Boolean({
      description:
        'True when this call moved the thread to `trash`. False when the thread was already there.',
      examples: [true],
    }),
  },
  { ref: 'RemoveInboxThreadResponseSuccess' },
)

export type RemoveInboxThreadResponseSuccess = Static<typeof RemoveInboxThreadResponseSuccessSchema>

export const InboxThreadEmailAttachmentSchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the attachment.',
      examples: ['9d4f2b81-6c3a-4e7d-8b12-0a5c6d7e8f90'],
    }),
    filename: Type.Union([
      Type.String({ description: 'The filename of the attachment.', examples: ['receipt.pdf'] }),
      Type.Null(),
    ]),
    size: Type.Union([
      Type.Integer({ description: 'The size of the attachment in bytes.', examples: [20841] }),
      Type.Null(),
    ]),
  },
  { ref: 'InboxThreadEmailAttachment' },
)

export type InboxThreadEmailAttachment = Static<typeof InboxThreadEmailAttachmentSchema>

export const InboxThreadEmailSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the message.',
      examples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'],
    }),
    direction: Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
      description:
        'Whether the inbox received the message (`inbound`) or sent it (`outbound`). A message the inbox sent to itself is `inbound`, so a reply to it goes to its sender.',
      examples: ['inbound'],
    }),
    from: Type.String({
      description:
        'Sender email address. Includes the display name when the sender has one, in the format "Name <sender@domain.com>".',
      examples: ['Ada Lovelace <ada@example.org>'],
    }),
    to: Type.Array(Type.String(), {
      description:
        'The recipients of the message. For a received message, these are the addresses it was delivered to, not the full `To` header.',
      examples: [['support@acme.com']],
    }),
    cc: Type.Array(Type.String(), {
      description: 'The CC recipients of the message.',
      examples: [[]],
    }),
    bcc: Type.Array(Type.String(), {
      description: 'The BCC recipients of the message. Always empty for a received message.',
      examples: [[]],
    }),
    reply_to: Type.Array(Type.String(), {
      description: 'The Reply-To addresses of the message.',
      examples: [['replies@example.org']],
    }),
    subject: Type.Union([
      Type.String({
        description: 'The subject of the message.',
        examples: ['Refund for order 1041'],
      }),
      Type.Null(),
    ]),
    message_id: Type.Union([
      Type.String({
        description: 'The Message-ID header of the message.',
        examples: ['<1041@example.org>'],
      }),
      Type.Null(),
    ]),
    html: Type.Union([
      Type.String({
        description: 'The HTML body.',
        examples: ['<p>Could I get a refund for order 1041?</p>'],
      }),
      Type.Null(),
    ]),
    text: Type.Union([
      Type.String({
        description: 'The plain-text body.',
        examples: ['Could I get a refund for order 1041?'],
      }),
      Type.Null(),
    ]),
    attachments: Type.Array(InboxThreadEmailAttachmentSchema, {
      description: 'The attachments of the message.',
    }),
    read: Type.Boolean({ description: 'Whether the message has been read.', examples: [false] }),
    received_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the inbox received the message, or when the inbox sent it.',
      examples: ['2026-08-05T14:03:11.229Z'],
    }),
  },
  { ref: 'InboxThreadEmail' },
)

export type InboxThreadEmail = Static<typeof InboxThreadEmailSchema>

export const ListInboxThreadEmailsResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    has_more: Type.Boolean({
      description: 'Indicates if there are more results available.',
      examples: [false],
    }),
    data: Type.Array(InboxThreadEmailSchema, {
      description: 'The messages of the thread on this page, oldest first.',
    }),
  },
  { ref: 'ListInboxThreadEmailsResponseSuccess' },
)

export type ListInboxThreadEmailsResponseSuccess = Static<
  typeof ListInboxThreadEmailsResponseSuccessSchema
>

export const GetInboxThreadEmailResponseSuccessSchema = InboxThreadEmailSchema

export type GetInboxThreadEmailResponseSuccess = Static<
  typeof GetInboxThreadEmailResponseSuccessSchema
>

export const ReplyInboxThreadEmailOptionsSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'ReplyInboxThreadEmailOptions',
  description: 'At least one of `html` or `text` must contain more than whitespace.',
})

export type ReplyInboxThreadEmailOptions = Static<typeof ReplyInboxThreadEmailOptionsSchema>

export const ReplyInboxThreadEmailResponseSuccessSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the sent email. Use it with the emails endpoints.',
      examples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'],
    }),
  },
  { ref: 'ReplyInboxThreadEmailResponseSuccess' },
)

export type ReplyInboxThreadEmailResponseSuccess = Static<
  typeof ReplyInboxThreadEmailResponseSuccessSchema
>

export const ForwardInboxThreadEmailOptionsSchema = Type.Object(
  {
    to: Type.Union([Type.String(), Type.Array(Type.String(), { minItems: 1, maxItems: 50 })], {
      description:
        'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      examples: [['colleague@example.org']],
    }),
    cc: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 50 }), Type.Null()], {
        description:
          'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
        examples: [['billing@acme.com']],
      }),
    ),
    bcc: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 50 }), Type.Null()], {
        description:
          'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
        examples: [['records@acme.com']],
      }),
    ),
    html: Type.Optional(
      Type.String({
        description: 'An HTML note sent above the quoted original.',
        examples: ['<p>Flagging this refund request for you.</p>'],
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'A plain-text note sent above the quoted original.',
        examples: ['Flagging this refund request for you.'],
      }),
    ),
    subject: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2000,
        description:
          'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
        examples: ['Fwd: Refund for order 1041'],
      }),
    ),
    attachments: Type.Optional(
      Type.Union([
        Type.Array(AttachmentSchema, {
          description:
            'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
        }),
        Type.Null(),
      ]),
    ),
    headers: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
          examples: [{ 'X-Ticket-Id': '4821' }],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ForwardInboxThreadEmailOptions' },
)

export type ForwardInboxThreadEmailOptions = Static<typeof ForwardInboxThreadEmailOptionsSchema>

export const ForwardInboxThreadEmailResponseSuccessSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the sent email. Use it with the emails endpoints.',
      examples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'],
    }),
  },
  { ref: 'ForwardInboxThreadEmailResponseSuccess' },
)

export type ForwardInboxThreadEmailResponseSuccess = Static<
  typeof ForwardInboxThreadEmailResponseSuccessSchema
>

export const InboxDraftAttachmentInputSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'The content of the file, encoded in base64. It cannot be empty. Required without `path`.',
        examples: ['aGVsbG8gZTJl'],
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'A URL to download the file from, starting with `http` or `https`. Required without `content`. A file that cannot be downloaded returns a 422, and so does a request whose downloads take more than 20 seconds together.',
        examples: ['https://example.com/invoice.pdf'],
      }),
    ),
    filename: Type.String({
      minLength: 1,
      description: 'The filename of the attachment. A blocked file type returns a 422.',
      examples: ['receipt.pdf'],
    }),
    content_type: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The MIME type of the attachment. It must be a valid MIME type, such as `application/pdf`, or the request returns a 422. Required with `content`. With `path`, it defaults to the content type of the downloaded file.',
        examples: ['application/pdf'],
      }),
    ),
  },
  {
    ref: 'InboxDraftAttachmentInput',
    description:
      'A file to store on a draft. Send either `content` or a `path` URL. Unlike `POST /emails` attachments, a `path` file is downloaded when the request is made, not when the draft is sent, and a draft attachment cannot use `content_id`. When both `content` and `path` are sent, `path` is ignored.',
  },
)

export type InboxDraftAttachmentInput = Static<typeof InboxDraftAttachmentInputSchema>

export const InboxDraftAttachmentSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the attachment.',
      examples: ['5c1e9d2a-7b3f-4e8a-9c6d-2f0a1b3c4d5e'],
    }),
    filename: Type.String({
      description: 'The filename of the attachment.',
      examples: ['receipt.pdf'],
    }),
    content_type: Type.String({
      description: 'The MIME type of the attachment.',
      examples: ['application/pdf'],
    }),
    size: Type.Integer({ description: 'The size of the attachment in bytes.', examples: [20841] }),
  },
  { ref: 'InboxDraftAttachment', description: 'A file stored on a draft.' },
)

export type InboxDraftAttachment = Static<typeof InboxDraftAttachmentSchema>

export const InboxDraftSchema = Type.Object(
  {
    object: Type.String({ description: 'The object type.', examples: ['inbox_draft'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the draft.',
      examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
    }),
    type: Type.Union([Type.Literal('standalone'), Type.Literal('reply')], {
      description:
        '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
      examples: ['standalone'],
    }),
    to: Type.Union([
      Type.Array(Type.String(), {
        description: 'The recipients. `null` or empty when no recipients are set.',
        examples: [['ada@example.org']],
      }),
      Type.Null(),
    ]),
    cc: Type.Array(Type.String(), { description: 'The CC recipients.', examples: [[]] }),
    bcc: Type.Array(Type.String(), { description: 'The BCC recipients.', examples: [[]] }),
    subject: Type.Union([
      Type.String({ description: 'The subject.', examples: ['Refund for order 1041'] }),
      Type.Null(),
    ]),
    html: Type.Union([
      Type.String({
        description: 'The HTML body.',
        examples: ['<p>Refund issued for order 1041.</p>'],
      }),
      Type.Null(),
    ]),
    text: Type.Union([
      Type.String({
        description:
          'The plain text body. A reply draft created without a body has an empty string.',
        examples: ['Refund issued for order 1041.'],
      }),
      Type.Null(),
    ]),
    thread_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The Thread ID when the draft is a reply. `null` otherwise.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    reply_to_email_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The Email ID the draft replies to. `null` otherwise.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    email_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ID of the outbound email queued when the draft was sent. `null` until the draft is sent.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the draft was created.',
      examples: ['2026-08-05T14:12:04.110Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the draft was last saved.',
      examples: ['2026-08-05T14:12:04.110Z'],
    }),
    attachments: Type.Array(InboxDraftAttachmentSchema, {
      description: 'The files stored on the draft.',
    }),
  },
  { ref: 'InboxDraft' },
)

export type InboxDraft = Static<typeof InboxDraftSchema>

export const InboxDraftListItemSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the draft.',
      examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
    }),
    type: Type.Union([Type.Literal('standalone'), Type.Literal('reply')], {
      description:
        '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
      examples: ['standalone'],
    }),
    to: Type.Union([
      Type.Array(Type.String(), {
        description: 'The recipients. `null` or empty when no recipients are set.',
        examples: [['ada@example.org']],
      }),
      Type.Null(),
    ]),
    cc: Type.Array(Type.String(), { description: 'The CC recipients.', examples: [[]] }),
    bcc: Type.Array(Type.String(), { description: 'The BCC recipients.', examples: [[]] }),
    subject: Type.Union([
      Type.String({ description: 'The subject.', examples: ['Refund for order 1041'] }),
      Type.Null(),
    ]),
    snippet: Type.Union([
      Type.String({
        description: 'A short preview of the body.',
        examples: ['Refund issued for order 1041.'],
      }),
      Type.Null(),
    ]),
    thread_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The Thread ID when the draft is a reply. `null` otherwise.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    reply_to_email_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The Email ID the draft replies to. `null` otherwise.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the draft was last saved.',
      examples: ['2026-08-05T14:12:04.110Z'],
    }),
    attachments: Type.Array(InboxDraftAttachmentSchema, {
      description: 'The files stored on the draft.',
    }),
  },
  { ref: 'InboxDraftListItem' },
)

export type InboxDraftListItem = Static<typeof InboxDraftListItemSchema>

export const ListInboxDraftsResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['list'] }),
    has_more: Type.Boolean({
      description: 'Indicates if there are more results available.',
      examples: [false],
    }),
    data: Type.Array(InboxDraftListItemSchema, {
      description: 'The unsent drafts on this page, most recently updated first.',
    }),
  },
  { ref: 'ListInboxDraftsResponseSuccess' },
)

export type ListInboxDraftsResponseSuccess = Static<typeof ListInboxDraftsResponseSuccessSchema>

export const CreateInboxDraftOptionsSchema = Type.Object(
  {
    to: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 50 }), Type.Null()], {
        description:
          'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
        examples: [['ada@example.org']],
      }),
    ),
    cc: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 50 }), Type.Null()], {
        description:
          'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      }),
    ),
    bcc: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 50 }), Type.Null()], {
        description:
          'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
      }),
    ),
    subject: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 2000,
          description:
            'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
          examples: ['Refund for order 1041'],
        }),
        Type.Null(),
      ]),
    ),
    html: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The HTML body.',
          examples: ['<p>Refund issued for order 1041.</p>'],
        }),
        Type.Null(),
      ]),
    ),
    text: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The plain text body.',
          examples: ['Refund issued for order 1041.'],
        }),
        Type.Null(),
      ]),
    ),
    attachments: Type.Optional(
      Type.Union([
        Type.Array(InboxDraftAttachmentInputSchema, {
          description:
            'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422.',
        }),
        Type.Null(),
      ]),
    ),
    thread_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Thread ID to reply in. Must be sent with `reply_to_email_id`.',
        examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'],
      }),
    ),
    reply_to_email_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
        examples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'],
      }),
    ),
  },
  {
    ref: 'CreateInboxDraftOptions',
    description:
      'At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. `thread_id` and `reply_to_email_id` must be sent together or not at all.',
  },
)

export type CreateInboxDraftOptions = Static<typeof CreateInboxDraftOptionsSchema>

export const CreateInboxDraftResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'Type of the response object.', examples: ['inbox_draft'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the draft.',
      examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
    }),
  },
  { ref: 'CreateInboxDraftResponseSuccess' },
)

export type CreateInboxDraftResponseSuccess = Static<typeof CreateInboxDraftResponseSuccessSchema>

export const GetInboxDraftResponseSuccessSchema = InboxDraftSchema

export type GetInboxDraftResponseSuccess = Static<typeof GetInboxDraftResponseSuccessSchema>

export const UpdateInboxDraftOptionsSchema = Type.Union(
  [Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any()],
  {
    ref: 'UpdateInboxDraftOptions',
    description:
      'Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Omitted fields are left unchanged. Setting `text` or `html` replaces the whole body, so the body part you omit becomes `null`. The merged draft must contain at least one non-empty field, and its combined recipients cannot exceed 50.',
  },
)

export type UpdateInboxDraftOptions = Static<typeof UpdateInboxDraftOptionsSchema>

export const UpdateInboxDraftResponseSuccessSchema = Type.Object(
  {
    object: Type.String({
      description: 'The object type. Always `inbox_draft`.',
      examples: ['inbox_draft'],
    }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the draft.',
      examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
    }),
  },
  { ref: 'UpdateInboxDraftResponseSuccess' },
)

export type UpdateInboxDraftResponseSuccess = Static<typeof UpdateInboxDraftResponseSuccessSchema>

export const RemoveInboxDraftResponseSuccessSchema = Type.Object(
  {
    object: Type.String({ description: 'The object type.', examples: ['inbox_draft'] }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the draft.',
      examples: ['c3a1e8b4-2d5f-4a7c-9e10-6b8d7f5a4c32'],
    }),
    deleted: Type.Literal(true, {
      description: 'Indicates whether the draft was successfully deleted.',
      examples: [true],
    }),
  },
  { ref: 'RemoveInboxDraftResponseSuccess' },
)

export type RemoveInboxDraftResponseSuccess = Static<typeof RemoveInboxDraftResponseSuccessSchema>

export const SendInboxDraftOptionsSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
          examples: [{ 'X-Ticket-Id': '4821' }],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SendInboxDraftOptions' },
)

export type SendInboxDraftOptions = Static<typeof SendInboxDraftOptionsSchema>

export const SendInboxDraftResponseSuccessSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the sent email. Use it with the emails endpoints.',
      examples: ['6a0c8e58-3d9e-4f7a-8b14-2e3f4a5b6c71'],
    }),
  },
  { ref: 'SendInboxDraftResponseSuccess' },
)

export type SendInboxDraftResponseSuccess = Static<typeof SendInboxDraftResponseSuccessSchema>

export const InboxEventSourceSchema = Type.Union(
  [Type.Literal('api'), Type.Literal('dashboard'), Type.Literal('agent'), Type.Literal('system')],
  { ref: 'InboxEventSource', description: 'What made the change.', examples: ['dashboard'] },
)

export type InboxEventSource = Static<typeof InboxEventSourceSchema>

export const InboxEventEmailAttachmentSchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the attachment.',
      examples: ['2a0c9ce0-3112-4728-976e-47ddcd16a318'],
    }),
    filename: Type.Union([
      Type.String({ description: 'The filename of the attachment.', examples: ['invoice.pdf'] }),
      Type.Null(),
    ]),
    size: Type.Union([
      Type.Integer({ description: 'The size of the attachment in bytes.', examples: [48213] }),
      Type.Null(),
    ]),
  },
  {
    ref: 'InboxEventEmailAttachment',
    description: 'An attachment on an email in an inbox webhook event.',
  },
)

export type InboxEventEmailAttachment = Static<typeof InboxEventEmailAttachmentSchema>

export const InboxEventEmailSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the email.',
      examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
    }),
    direction: Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
      description: 'Whether the email was received by the inbox or sent from it.',
      examples: ['inbound'],
    }),
    from: Type.String({
      description: 'The sender, as an address or as `Name <address>`.',
      examples: ['Steve Wozniak <steve@acme.com>'],
    }),
    to: Type.Array(Type.String(), {
      description: 'The recipients of the email.',
      examples: [['support@acme.com']],
    }),
    cc: Type.Array(Type.String(), { description: 'The CC recipients of the email.' }),
    bcc: Type.Array(Type.String(), { description: 'The BCC recipients of the email.' }),
    reply_to: Type.Array(Type.String(), { description: 'The Reply-To addresses.' }),
    subject: Type.Union([
      Type.String({
        description: 'The subject of the email.',
        examples: ['Question about my invoice'],
      }),
      Type.Null(),
    ]),
    message_id: Type.Union([
      Type.String({
        description: 'The Message-ID header of the email.',
        examples: ['<CAF7c1f0a2e5d3b@mail.acme.com>'],
      }),
      Type.Null(),
    ]),
    attachments: Type.Array(InboxEventEmailAttachmentSchema, {
      description: 'The attachments on the email.',
    }),
    read: Type.Boolean({ description: 'Whether the email has been read.', examples: [false] }),
    received_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the email arrived or was sent.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
  },
  {
    ref: 'InboxEventEmail',
    description: 'The email carried by an inbox webhook event. It has no `html` or `text`.',
  },
)

export type InboxEventEmail = Static<typeof InboxEventEmailSchema>

export const InboxEventDraftSchema = Type.Object(
  {
    object: Type.String({
      description: 'The object type. Always `inbox_draft`.',
      examples: ['inbox_draft'],
    }),
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the draft.',
      examples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'],
    }),
    type: Type.Union([Type.Literal('standalone'), Type.Literal('reply')], {
      description: '`standalone` for a new conversation, or `reply`.',
      examples: ['reply'],
    }),
    to: Type.Union([
      Type.Array(Type.String(), { description: 'The recipients.', examples: [['steve@acme.com']] }),
      Type.Null(),
    ]),
    cc: Type.Array(Type.String(), { description: 'The CC recipients.' }),
    bcc: Type.Array(Type.String(), { description: 'The BCC recipients.' }),
    subject: Type.Union([
      Type.String({ description: 'The subject.', examples: ['Re: Question about my invoice'] }),
      Type.Null(),
    ]),
    thread_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the thread when this draft is a reply. Null otherwise.',
        examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
      }),
      Type.Null(),
    ]),
    reply_to_email_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the email this draft replies to. Null otherwise.',
        examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
      }),
      Type.Null(),
    ]),
    email_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the queued outbound email after send. Null until then.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the draft was created.',
      examples: ['2026-09-29T11:58:00.000Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the draft was last saved.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    attachments: Type.Array(InboxDraftAttachmentSchema, {
      description: 'The files stored on the draft.',
    }),
  },
  {
    ref: 'InboxEventDraft',
    description: 'The draft carried by an inbox webhook event. It has no `html` or `text`.',
  },
)

export type InboxEventDraft = Static<typeof InboxEventDraftSchema>

export const InboxEventDataSchema = Type.Object(
  {
    source: InboxEventSourceSchema,
    inbox_id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
    inbox: Type.Optional(InboxSchema),
  },
  {
    ref: 'InboxEventData',
    description: 'The data of an `inbox.created` or `inbox.updated` event.',
  },
)

export type InboxEventData = Static<typeof InboxEventDataSchema>

export const InboxDeletedEventDataSchema = Type.Object(
  {
    source: InboxEventSourceSchema,
    inbox_id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
  },
  { ref: 'InboxDeletedEventData', description: 'The data of an `inbox.deleted` event.' },
)

export type InboxDeletedEventData = Static<typeof InboxDeletedEventDataSchema>

export const InboxThreadEmailEventDataSchema = Type.Object(
  {
    source: InboxEventSourceSchema,
    inbox_id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
    thread_id: Type.String({
      format: 'uuid',
      description: 'The ID of the thread.',
      examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
    }),
    email_id: Type.String({
      format: 'uuid',
      description: 'The ID of the email.',
      examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
    }),
    thread: Type.Optional(InboxThreadSummarySchema),
    email: Type.Optional(InboxEventEmailSchema),
  },
  {
    ref: 'InboxThreadEmailEventData',
    description:
      'The data of an `inbox.thread.created`, `inbox.email.received` or `inbox.email.sent` event.',
  },
)

export type InboxThreadEmailEventData = Static<typeof InboxThreadEmailEventDataSchema>

export const InboxThreadFolderUpdatedEventDataSchema = Type.Object(
  {
    from: Type.Union(
      [Type.Literal('inbox'), Type.Literal('archive'), Type.Literal('spam'), Type.Literal('trash')],
      { description: 'The folder the thread was in.', examples: ['inbox'] },
    ),
    to: Type.Union(
      [Type.Literal('inbox'), Type.Literal('archive'), Type.Literal('spam'), Type.Literal('trash')],
      { description: 'The folder the thread moved to.', examples: ['archive'] },
    ),
    source: InboxEventSourceSchema,
    inbox_id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
    thread_id: Type.String({
      format: 'uuid',
      description: 'The ID of the thread.',
      examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
    }),
    thread: Type.Optional(InboxThreadSummarySchema),
  },
  {
    ref: 'InboxThreadFolderUpdatedEventData',
    description: 'The data of an `inbox.thread.folder.updated` event.',
  },
)

export type InboxThreadFolderUpdatedEventData = Static<
  typeof InboxThreadFolderUpdatedEventDataSchema
>

export const InboxThreadAssignedEventDataSchema = Type.Object(
  {
    assignee_email: Type.Union([
      Type.String({
        description: 'The email of the member the thread is now assigned to.',
        examples: ['ada@acme.com'],
      }),
      Type.Null(),
    ]),
    assigned_by_email: Type.Union([
      Type.String({
        description:
          'The email of the member who made the assignment. Null when no member made it.',
        examples: ['grace@acme.com'],
      }),
      Type.Null(),
    ]),
    previous_assignee_email: Type.Union([
      Type.String({
        description:
          'The email of the member the thread was assigned to before. Null when it was unassigned.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    source: InboxEventSourceSchema,
    inbox_id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
    thread_id: Type.String({
      format: 'uuid',
      description: 'The ID of the thread.',
      examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
    }),
    thread: Type.Optional(InboxThreadSummarySchema),
  },
  {
    ref: 'InboxThreadAssignedEventData',
    description: 'The data of an `inbox.thread.assigned` event.',
  },
)

export type InboxThreadAssignedEventData = Static<typeof InboxThreadAssignedEventDataSchema>

export const InboxThreadUnassignedEventDataSchema = Type.Object(
  {
    previous_assignee_email: Type.Union([
      Type.String({
        description: 'The email of the member the thread was assigned to.',
        examples: ['ada@acme.com'],
      }),
      Type.Null(),
    ]),
    source: InboxEventSourceSchema,
    inbox_id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
    thread_id: Type.String({
      format: 'uuid',
      description: 'The ID of the thread.',
      examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
    }),
    thread: Type.Optional(InboxThreadSummarySchema),
  },
  {
    ref: 'InboxThreadUnassignedEventData',
    description: 'The data of an `inbox.thread.unassigned` event.',
  },
)

export type InboxThreadUnassignedEventData = Static<typeof InboxThreadUnassignedEventDataSchema>

export const InboxThreadLabelsUpdatedEventDataSchema = Type.Object(
  {
    added: Type.Array(InboxThreadLabelSchema, { description: 'The labels applied to the thread.' }),
    removed: Type.Array(InboxThreadLabelSchema, {
      description: 'The labels removed from the thread.',
    }),
    source: InboxEventSourceSchema,
    inbox_id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
    thread_id: Type.String({
      format: 'uuid',
      description: 'The ID of the thread.',
      examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
    }),
    thread: Type.Optional(InboxThreadSummarySchema),
  },
  {
    ref: 'InboxThreadLabelsUpdatedEventData',
    description:
      'The data of an `inbox.thread.labels.updated` event. Adding labels fills only `added`. Removing one label fills only `removed`. Setting the labels of a thread can fill both.',
  },
)

export type InboxThreadLabelsUpdatedEventData = Static<
  typeof InboxThreadLabelsUpdatedEventDataSchema
>

export const InboxDraftEventDataSchema = Type.Object(
  {
    source: InboxEventSourceSchema,
    inbox_id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
    thread_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the thread. Only on reply drafts.',
        examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
      }),
    ),
    draft_id: Type.String({
      format: 'uuid',
      description: 'The ID of the draft.',
      examples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'],
    }),
    thread: Type.Optional(InboxThreadSummarySchema),
    draft: Type.Optional(InboxEventDraftSchema),
  },
  {
    ref: 'InboxDraftEventData',
    description:
      'The data of an `inbox.draft.created`, `inbox.draft.updated` or `inbox.draft.deleted` event.',
  },
)

export type InboxDraftEventData = Static<typeof InboxDraftEventDataSchema>

export const InboxDraftSentEventDataSchema = Type.Object(
  {
    source: InboxEventSourceSchema,
    inbox_id: Type.String({
      format: 'uuid',
      description: 'The ID of the inbox.',
      examples: ['b3e2b2b6-3f0e-4c8e-9ad3-2f43a1e2c7f1'],
    }),
    thread_id: Type.String({
      format: 'uuid',
      description: 'The ID of the thread.',
      examples: ['7c1f0a2e-5d3b-4e8a-9f61-2b8d4c6e1a90'],
    }),
    email_id: Type.String({
      format: 'uuid',
      description: 'The ID of the email.',
      examples: ['4ef9a417-02e9-4d39-ad75-9611e0fcc33c'],
    }),
    draft_id: Type.String({
      format: 'uuid',
      description: 'The ID of the draft.',
      examples: ['9a2b7c4d-1e3f-4a5b-8c6d-0e1f2a3b4c5d'],
    }),
    thread: Type.Optional(InboxThreadSummarySchema),
    email: Type.Optional(InboxEventEmailSchema),
    draft: Type.Optional(InboxEventDraftSchema),
  },
  { ref: 'InboxDraftSentEventData', description: 'The data of an `inbox.draft.sent` event.' },
)

export type InboxDraftSentEventData = Static<typeof InboxDraftSentEventDataSchema>

export const InboxCreatedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.created', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxEventDataSchema,
  },
  { ref: 'InboxCreatedEvent' },
)

export type InboxCreatedEvent = Static<typeof InboxCreatedEventSchema>

export const InboxUpdatedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.updated', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxEventDataSchema,
  },
  { ref: 'InboxUpdatedEvent' },
)

export type InboxUpdatedEvent = Static<typeof InboxUpdatedEventSchema>

export const InboxDeletedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.deleted', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxDeletedEventDataSchema,
  },
  { ref: 'InboxDeletedEvent' },
)

export type InboxDeletedEvent = Static<typeof InboxDeletedEventSchema>

export const InboxThreadCreatedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.thread.created', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxThreadEmailEventDataSchema,
  },
  { ref: 'InboxThreadCreatedEvent' },
)

export type InboxThreadCreatedEvent = Static<typeof InboxThreadCreatedEventSchema>

export const InboxEmailReceivedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.email.received', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxThreadEmailEventDataSchema,
  },
  { ref: 'InboxEmailReceivedEvent' },
)

export type InboxEmailReceivedEvent = Static<typeof InboxEmailReceivedEventSchema>

export const InboxEmailSentEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.email.sent', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxThreadEmailEventDataSchema,
  },
  { ref: 'InboxEmailSentEvent' },
)

export type InboxEmailSentEvent = Static<typeof InboxEmailSentEventSchema>

export const InboxThreadFolderUpdatedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.thread.folder.updated', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxThreadFolderUpdatedEventDataSchema,
  },
  { ref: 'InboxThreadFolderUpdatedEvent' },
)

export type InboxThreadFolderUpdatedEvent = Static<typeof InboxThreadFolderUpdatedEventSchema>

export const InboxThreadAssignedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.thread.assigned', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxThreadAssignedEventDataSchema,
  },
  { ref: 'InboxThreadAssignedEvent' },
)

export type InboxThreadAssignedEvent = Static<typeof InboxThreadAssignedEventSchema>

export const InboxThreadUnassignedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.thread.unassigned', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxThreadUnassignedEventDataSchema,
  },
  { ref: 'InboxThreadUnassignedEvent' },
)

export type InboxThreadUnassignedEvent = Static<typeof InboxThreadUnassignedEventSchema>

export const InboxThreadLabelsUpdatedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.thread.labels.updated', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxThreadLabelsUpdatedEventDataSchema,
  },
  { ref: 'InboxThreadLabelsUpdatedEvent' },
)

export type InboxThreadLabelsUpdatedEvent = Static<typeof InboxThreadLabelsUpdatedEventSchema>

export const InboxDraftCreatedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.draft.created', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxDraftEventDataSchema,
  },
  { ref: 'InboxDraftCreatedEvent' },
)

export type InboxDraftCreatedEvent = Static<typeof InboxDraftCreatedEventSchema>

export const InboxDraftUpdatedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.draft.updated', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxDraftEventDataSchema,
  },
  { ref: 'InboxDraftUpdatedEvent' },
)

export type InboxDraftUpdatedEvent = Static<typeof InboxDraftUpdatedEventSchema>

export const InboxDraftSentEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.draft.sent', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxDraftSentEventDataSchema,
  },
  { ref: 'InboxDraftSentEvent' },
)

export type InboxDraftSentEvent = Static<typeof InboxDraftSentEventSchema>

export const InboxDraftDeletedEventSchema = Type.Object(
  {
    type: Type.Literal('inbox.draft.deleted', { description: 'The event type.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was emitted.',
      examples: ['2026-09-29T12:00:00.000Z'],
    }),
    data: InboxDraftEventDataSchema,
  },
  { ref: 'InboxDraftDeletedEvent' },
)

export type InboxDraftDeletedEvent = Static<typeof InboxDraftDeletedEventSchema>

export const PaginationLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
        (value) => Number(value) <= 100,
        () => 'must be <= 100',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PaginationAfterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PaginationBeforeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const InboxIdOrEmailAddressParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
