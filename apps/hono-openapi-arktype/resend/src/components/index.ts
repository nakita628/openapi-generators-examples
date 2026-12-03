import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const EmailTemplateInputSchema = type({
  id: type('string').describe('The id of the published email template.'),
  'variables?': type({ '[string]': 'string | number' }).describe(
    'Template variables object with key/value pairs.',
  ),
}).configure({ ref: 'EmailTemplateInput' })

export type EmailTemplateInput = typeof EmailTemplateInputSchema.infer

export const AttachmentSchema = type({
  'content?': type('File').describe('Content of an attached file.'),
  'filename?': type('string').describe('Name of attached file.'),
  'path?': type('string').describe('Path where the attachment file is hosted'),
  'content_type?': type('string').describe(
    'Optional content type for the attachment, if not set it will be derived from the filename property',
  ),
  'content_id?': type('string').describe(
    'Content ID for embedding inline images using cid references (e.g., cid:image001).',
  ),
}).configure({ ref: 'Attachment' })

export type Attachment = typeof AttachmentSchema.infer

export const TagSchema = type({
  'name?': type('string').describe(
    'The name of the email tag. It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
  ),
  'value?': type('string').describe(
    'The value of the email tag.It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
  ),
}).configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const SendEmailRequestSchema = type({
  from: type('string').describe(
    'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
  ),
  to: type('string')
    .or(type('string[]').and(type('1 <= unknown[] <= 50')))
    .describe(
      'Recipient email address. For multiple addresses, send as an array of strings. Max 50.',
    ),
  subject: type('string').describe('Email subject.'),
  'bcc?': type('string | string[]').describe(
    'Bcc recipient email address. For multiple addresses, send as an array of strings.',
  ),
  'cc?': type('string | string[]').describe(
    'Cc recipient email address. For multiple addresses, send as an array of strings.',
  ),
  'reply_to?': type('string | string[]').describe(
    'Reply-to email address. For multiple addresses, send as an array of strings.',
  ),
  'html?': type('string').describe('The HTML version of the message.'),
  'text?': type('string').describe('The plain text version of the message.'),
  'template?': type(EmailTemplateInputSchema).and(
    type('unknown').describe(
      'Use a published template to send the email. If provided, do not include html or text.',
    ),
  ),
  'headers?': type({}).describe('Custom headers to add to the email.'),
  'scheduled_at?': type('string').describe(
    'Schedule email to be sent later. The date should be in ISO 8601 format.',
  ),
  'attachments?': type(AttachmentSchema).array(),
  'tags?': type(TagSchema).array(),
  'topic_id?': type('string').describe(
    "The topic ID to scope the email to. If the recipient is a contact and opted-in to the topic, the email is sent. If opted-out, the email is not sent. If the recipient is not a contact, the email is sent if the topic's default subscription is opt_in.",
  ),
}).configure({ ref: 'SendEmailRequest' })

export type SendEmailRequest = typeof SendEmailRequestSchema.infer

export const SendEmailResponseSchema = type({
  'id?': type('string').describe('The ID of the sent email.'),
}).configure({ ref: 'SendEmailResponse' })

export type SendEmailResponse = typeof SendEmailResponseSchema.infer

export const UpdateEmailOptionsSchema = type({
  'scheduled_at?': type('string').describe(
    'Schedule email to be sent later. The date should be in ISO 8601 format.',
  ),
}).configure({ ref: 'UpdateEmailOptions' })

export type UpdateEmailOptions = typeof UpdateEmailOptionsSchema.infer

export const ShareEmailOptionsSchema = type({
  'expires_in?': type('string').describe(
    'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
  ),
}).configure({ ref: 'ShareEmailOptions' })

export type ShareEmailOptions = typeof ShareEmailOptionsSchema.infer

export const ShareEmailResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the email.'),
  'url?': type('string').describe('The shareable link, valid until it expires.'),
}).configure({ ref: 'ShareEmailResponse' })

export type ShareEmailResponse = typeof ShareEmailResponseSchema.infer

export const EmailSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the email.'),
  'message_id?': type('string').describe('The Message-ID header value of the email.'),
  'to?': type(type('string').describe('The email addresses of the recipients.')).array(),
  'from?': type('string').describe('The email address of the sender.'),
  'created_at?': type('string').describe('The date and time the email was created.'),
  'subject?': type('string').describe('The subject line of the email.'),
  'html?': type('string').describe('The HTML body of the email.'),
  'text?': type('string').describe('The plain text body of the email.'),
  'bcc?': type('string[]').describe('The email addresses of the blind carbon copy recipients.'),
  'cc?': type('string[]').describe('The email addresses of the carbon copy recipients.'),
  'reply_to?': type('string[]').describe('The email addresses to which replies should be sent.'),
  'last_event?': type(
    "'bounced' | 'canceled' | 'clicked' | 'complained' | 'delivered' | 'delivery_delayed' | 'failed' | 'opened' | 'queued' | 'scheduled' | 'sent' | 'suppressed'",
  ).describe('The status of the email.'),
}).configure({ ref: 'Email' })

export type Email = typeof EmailSchema.infer

export const ListEmailsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(EmailSchema).array().describe('Array containing email information.'),
}).configure({ ref: 'ListEmailsResponse' })

export type ListEmailsResponse = typeof ListEmailsResponseSchema.infer

export const EmailMetricsDataRowSchema = type({
  'period?': type('string').describe('Present when `period` is in `dimensions`.'),
  'domain_id?': type('string.uuid').describe('Present when `domain` is in `dimensions`.'),
  'domain_name?': type('string').describe('Present when `domain` is in `dimensions`.'),
  'email_id?': type('string.uuid').describe('Present when `email` is in `dimensions`.'),
  'broadcast_id?': type('string.uuid').describe('Present when `broadcast` is in `dimensions`.'),
  'broadcast_name?': type('string').describe('Present when `broadcast` is in `dimensions`.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'period',
          'domain_id',
          'domain_name',
          'email_id',
          'broadcast_id',
          'broadcast_name',
        ].includes(key) || type('number').allows(value),
    ),
  )
  .describe(
    'A single breakdown row. Which dimension fields are present depends on the requested `dimensions`; which metric fields are present depends on the requested `metrics`.',
  )
  .configure({ ref: 'EmailMetricsDataRow' })

export type EmailMetricsDataRow = typeof EmailMetricsDataRowSchema.infer

export const GetEmailsMetricsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'start_date?': type('string').describe(
    'The start of the requested date range, as an ISO 8601 datetime.',
  ),
  'end_date?': type('string').describe(
    'The end of the requested date range, as an ISO 8601 datetime.',
  ),
  'metrics?': type('string[]').describe('The metrics included in the response.'),
  'dimensions?': type("'period' | 'domain' | 'email' | 'broadcast'")
    .array()
    .describe('The dimensions the response is broken down by.'),
  'granularity?': type("'hourly' | 'daily' | 'weekly' | 'monthly'").describe(
    'The bucket size used when `period` is in `dimensions`.',
  ),
  'totals?': type({ '[string]': 'number' }).describe(
    'The requested metrics, totaled over the whole date range.',
  ),
  'data?': type(EmailMetricsDataRowSchema)
    .array()
    .describe(
      'One row per unique combination of the requested `dimensions`. Omitted when `dimensions` is empty.',
    ),
}).configure({ ref: 'GetEmailsMetricsResponse' })

export type GetEmailsMetricsResponse = typeof GetEmailsMetricsResponseSchema.infer

export const GetUsageResponseSuccessSchema = type({
  'object?': type('string').describe('The type of object.'),
  'emails?': type({
    'daily?': type({
      'used?': type('number.integer').describe('Emails sent and received in the current day.'),
      'limit?': type('number.integer | null').describe(
        'The daily plan limit, or `null` when the account has a monthly sending subscription.',
      ),
      'sent?': type('number.integer').describe('Emails sent today.'),
      'received?': type('number.integer').describe('Emails received today.'),
      'resets_at?': type('string').describe(
        'When the daily counter resets, as an ISO 8601 datetime.',
      ),
    }),
    'monthly?': type({
      'used?': type('number.integer').describe(
        'Emails sent and received in the current billing period.',
      ),
      'limit?': type('number.integer').describe('The monthly plan limit.'),
      'sent?': type('number.integer').describe('Emails sent this billing period.'),
      'received?': type('number.integer').describe('Emails received this billing period.'),
      'resets_at?': type('string').describe(
        'When the monthly counter resets, as an ISO 8601 datetime.',
      ),
    }),
  }),
  'contacts?': type({
    'used?': type('number.integer').describe('Contacts currently stored.'),
    'limit?': type('number.integer').describe('The plan limit.'),
  }),
  'segments?': type({
    'used?': type('number.integer').describe('Segments currently created.'),
    'limit?': type('number.integer | null').describe(
      'The plan limit, or `null` when the account has a contacts subscription.',
    ),
  }),
  'broadcasts?': type({
    'used?': type('number.integer').describe('Broadcasts sent.'),
    'limit?': type('null').describe("Always `null`; broadcasts aren't limited."),
  }),
  'ai_credits?': type({
    'used?': type('number.integer').describe('AI credits consumed in the current period.'),
    'limit?': type('number.integer | null').describe('The plan limit, or `null` when unlimited.'),
    'next_increase_at?': type('string | null').describe(
      'When the AI credit balance next increases, as an ISO 8601 datetime, or `null` when unknown.',
    ),
  }),
  'automation_runs?': type({
    'used?': type('number.integer').describe('Automation runs in the current billing period.'),
    'limit?': type('number.integer').describe('The plan limit.'),
    'resets_at?': type('string').describe('When the counter resets, as an ISO 8601 datetime.'),
  }),
  'domains?': type({
    'used?': type('number.integer').describe('Domains currently added.'),
    'limit?': type('number.integer | null').describe('The plan limit, or `null` when unlimited.'),
  }),
  'rate_limit?': type({
    'limit?': type('number.integer').describe('The number of requests allowed per `duration`.'),
    'duration?': type('string').describe("The rate-limit window, e.g. `'1000ms'`."),
  }),
}).configure({ ref: 'GetUsageResponseSuccess' })

export type GetUsageResponseSuccess = typeof GetUsageResponseSuccessSchema.infer

export const CreateBatchEmailsResponseSchema = type({
  'data?': type(type({ 'id?': type('string').describe('The ID of the sent email.') })).array(),
}).configure({ ref: 'CreateBatchEmailsResponse' })

export type CreateBatchEmailsResponse = typeof CreateBatchEmailsResponseSchema.infer

export const DomainCapabilitiesSchema = type({
  'sending?': type("'enabled' | 'disabled'").describe(
    'Enable or disable sending emails from this domain.',
  ),
  'receiving?': type("'enabled' | 'disabled'").describe(
    'Enable or disable receiving emails to this domain.',
  ),
})
  .describe(
    'Configure the domain capabilities for sending and receiving emails. At least one capability must be enabled.',
  )
  .configure({ ref: 'DomainCapabilities' })

export type DomainCapabilities = typeof DomainCapabilitiesSchema.infer

export const CreateDomainRequestSchema = type({
  name: type('string').describe('The name of the domain you want to create.'),
  'region?': type("'us-east-1' | 'eu-west-1' | 'sa-east-1' | 'ap-northeast-1'").describe(
    'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
  ),
  'custom_return_path?': type('string').describe(
    "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
  ),
  'open_tracking?': type('boolean').describe('Track the open rate of each email.'),
  'click_tracking?': type('boolean').describe('Track clicks within the body of each HTML email.'),
  'tls?': type("'opportunistic' | 'enforced'").describe(
    "TLS mode. Opportunistic attempts secure connection but falls back to unencrypted. Enforced requires TLS or email won't be sent.",
  ),
  'capabilities?': DomainCapabilitiesSchema,
  'tracking_subdomain?': type('string').describe(
    'The subdomain to use for click and open tracking.',
  ),
}).configure({ ref: 'CreateDomainRequest' })

export type CreateDomainRequest = typeof CreateDomainRequestSchema.infer

export const DomainRecordSchema = type({
  'record?': type("'SPF' | 'DKIM' | 'Receiving' | 'Tracking' | 'TrackingCAA'").describe(
    'The type of record (SPF for sending, DKIM for sending, Receiving for inbound emails, Tracking & TrackingCAA for click and open tracking).',
  ),
  'name?': type('string').describe('The name of the DNS record.'),
  'type?': type("'MX' | 'TXT' | 'CNAME' | 'CAA'").describe('The DNS record type.'),
  'ttl?': type('string').describe('The time to live for the record.'),
  'status?': type(
    "'pending' | 'verified' | 'failed' | 'temporary_failure' | 'not_started'",
  ).describe('The status of the record.'),
  'value?': type('string').describe('The value of the record.'),
  'priority?': type('number.integer').describe(
    'The priority of the record (only applicable for MX records).',
  ),
}).configure({ ref: 'DomainRecord' })

export type DomainRecord = typeof DomainRecordSchema.infer

export const CreateDomainResponseSchema = type({
  'id?': type('string').describe('The ID of the domain.'),
  'name?': type('string').describe('The name of the domain.'),
  'created_at?': type('string').describe('The date and time the domain was created.'),
  'status?': type(
    "'pending' | 'verified' | 'failed' | 'not_started' | 'partially_verified' | 'partially_failed'",
  ).describe('The status of the domain.'),
  'capabilities?': DomainCapabilitiesSchema,
  'records?': type(DomainRecordSchema).array(),
  'region?': type('string').describe('The region where the domain is hosted.'),
  'open_tracking?': type('boolean').describe('Whether open tracking is enabled for this domain.'),
  'click_tracking?': type('boolean').describe('Whether click tracking is enabled for this domain.'),
  'tracking_subdomain?': type('string').describe('The subdomain used for click and open tracking.'),
}).configure({ ref: 'CreateDomainResponse' })

export type CreateDomainResponse = typeof CreateDomainResponseSchema.infer

export const UpdateDomainOptionsSchema = type({
  'open_tracking?': type('boolean').describe('Track the open rate of each email.'),
  'click_tracking?': type('boolean').describe('Track clicks within the body of each HTML email.'),
  'tls?': type("'opportunistic' | 'enforced'").describe('enforced | opportunistic.'),
  'capabilities?': DomainCapabilitiesSchema,
  'tracking_subdomain?': type('string').describe(
    'The subdomain to use for click and open tracking.',
  ),
}).configure({ ref: 'UpdateDomainOptions' })

export type UpdateDomainOptions = typeof UpdateDomainOptionsSchema.infer

export const DomainSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the domain.'),
  'name?': type('string').describe('The name of the domain.'),
  'status?': type(
    "'pending' | 'verified' | 'failed' | 'not_started' | 'partially_verified' | 'partially_failed'",
  ).describe('The status of the domain.'),
  'created_at?': type('string').describe('The date and time the domain was created.'),
  'region?': type('string').describe('The region where the domain is hosted.'),
  'open_tracking?': type('boolean').describe('Whether open tracking is enabled for this domain.'),
  'click_tracking?': type('boolean').describe('Whether click tracking is enabled for this domain.'),
  'tracking_subdomain?': type('string').describe('The subdomain used for click and open tracking.'),
  'capabilities?': DomainCapabilitiesSchema,
  'records?': type(DomainRecordSchema).array(),
}).configure({ ref: 'Domain' })

export type Domain = typeof DomainSchema.infer

export const EnableForgeRequestSchema = type({
  'custom_return_path?': type('string')
    .and(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
    .describe(
      "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
    ),
}).configure({ ref: 'EnableForgeRequest' })

export type EnableForgeRequest = typeof EnableForgeRequestSchema.infer

export const VerifyDomainOptionsSchema = type({
  'scope?': type("'forge'[]").describe(
    'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
  ),
}).configure({ ref: 'VerifyDomainOptions' })

export type VerifyDomainOptions = typeof VerifyDomainOptionsSchema.infer

export const CreateDomainClaimRequestSchema = type({
  name: type('string').describe('The name of the domain you want to claim.'),
  'region?': type("'us-east-1' | 'eu-west-1' | 'sa-east-1' | 'ap-northeast-1'").describe(
    'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
  ),
  'custom_return_path?': type('string').describe(
    "For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
  ),
  'open_tracking?': type('boolean').describe('Track the open rate of each email.'),
  'click_tracking?': type('boolean').describe('Track clicks within the body of each HTML email.'),
  'tracking_subdomain?': type('string').describe(
    'The subdomain to use for click and open tracking.',
  ),
}).configure({ ref: 'CreateDomainClaimRequest' })

export type CreateDomainClaimRequest = typeof CreateDomainClaimRequestSchema.infer

export const DomainClaimRecordSchema = type({
  'type?': type("'TXT'").describe('The DNS record type. Always TXT for domain claims.'),
  'name?': type('string').describe('The name of the DNS record (the domain being claimed).'),
  'value?': type('string').describe('The value of the TXT record.'),
  'ttl?': type('string').describe('The time to live for the record.'),
})
  .describe('The TXT record to add to your DNS to prove ownership of the claimed domain.')
  .configure({ ref: 'DomainClaimRecord' })

export type DomainClaimRecord = typeof DomainClaimRecordSchema.infer

export const DomainClaimSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the claim.'),
  'name?': type('string').describe('The name of the domain being claimed.'),
  'status?': type(
    "'pending' | 'verified' | 'completed' | 'blocked' | 'expired' | 'superseded' | 'canceled' | 'failed'",
  ).describe('The status of the claim.'),
  'domain_id?': type('string | null').describe(
    'The ID of the placeholder domain created for the claim.',
  ),
  'region?': type("'us-east-1' | 'eu-west-1' | 'sa-east-1' | 'ap-northeast-1' | null").describe(
    'The region where the claimed domain will send from.',
  ),
  'record?': DomainClaimRecordSchema,
  'blocked_reason?': type(
    "'grace_period' | 'recent_owner_activity' | 'pending_scheduled_emails' | null",
  ).describe('Why the claim is currently blocked, if applicable.'),
  'failure_reason?': type('string | null').describe('Why the claim failed, if applicable.'),
  'created_at?': type('string').describe('The date and time the claim was created.'),
  'expires_at?': type('string').describe('The date and time the claim expires if not verified.'),
}).configure({ ref: 'DomainClaim' })

export type DomainClaim = typeof DomainClaimSchema.infer

export const VerifyDomainResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the domain.'),
}).configure({ ref: 'VerifyDomainResponse' })

export type VerifyDomainResponse = typeof VerifyDomainResponseSchema.infer

export const ListDomainsItemSchema = type({
  'id?': type('string').describe('The ID of the domain.'),
  'name?': type('string').describe('The name of the domain.'),
  'status?': type(
    "'pending' | 'verified' | 'failed' | 'not_started' | 'partially_verified' | 'partially_failed'",
  ).describe('The status of the domain.'),
  'created_at?': type('string').describe('The date and time the domain was created.'),
  'region?': type('string').describe('The region where the domain is hosted.'),
  'open_tracking?': type('boolean').describe('Whether open tracking is enabled for this domain.'),
  'click_tracking?': type('boolean').describe('Whether click tracking is enabled for this domain.'),
  'capabilities?': DomainCapabilitiesSchema,
}).configure({ ref: 'ListDomainsItem' })

export type ListDomainsItem = typeof ListDomainsItemSchema.infer

export const ListDomainsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(ListDomainsItemSchema).array(),
}).configure({ ref: 'ListDomainsResponse' })

export type ListDomainsResponse = typeof ListDomainsResponseSchema.infer

export const UpdateDomainResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the updated domain.'),
  'object?': type('string').describe('The object type representing the updated domain.'),
}).configure({ ref: 'UpdateDomainResponseSuccess' })

export type UpdateDomainResponseSuccess = typeof UpdateDomainResponseSuccessSchema.infer

export const DeleteDomainResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the domain.'),
  'deleted?': type('boolean').describe('Indicates whether the domain was deleted successfully.'),
}).configure({ ref: 'DeleteDomainResponse' })

export type DeleteDomainResponse = typeof DeleteDomainResponseSchema.infer

export const CreateApiKeyRequestSchema = type({
  name: type('string').describe('The API key name.'),
  'permission?': type("'full_access' | 'sending_access'").describe(
    'The API key can have full access to Resend’s API or be only restricted to send emails. * full_access - Can create, delete, get, and update any resource. * sending_access - Can only send emails.',
  ),
  'domain_id?': type('string').describe(
    'Restrict an API key to send emails only from a specific domain. Only used when the permission is sending_access.',
  ),
}).configure({ ref: 'CreateApiKeyRequest' })

export type CreateApiKeyRequest = typeof CreateApiKeyRequestSchema.infer

export const CreateApiKeyResponseSchema = type({
  'id?': type('string').describe('The ID of the API key.'),
  'token?': type('string').describe('The token of the API key.'),
}).configure({ ref: 'CreateApiKeyResponse' })

export type CreateApiKeyResponse = typeof CreateApiKeyResponseSchema.infer

export const ApiKeySchema = type({
  'id?': type('string').describe('The ID of the API key.'),
  'name?': type('string').describe('The name of the API key.'),
  'created_at?': type('string').describe('The date and time the API key was created.'),
  'last_used_at?': type('string | null').describe('The date and time the API key was last used.'),
}).configure({ ref: 'ApiKey' })

export type ApiKey = typeof ApiKeySchema.infer

export const ListApiKeysResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(ApiKeySchema).array(),
}).configure({ ref: 'ListApiKeysResponse' })

export type ListApiKeysResponse = typeof ListApiKeysResponseSchema.infer

export const OAuthGrantSchema = type({
  'id?': type('string').describe('The ID of the OAuth grant.'),
  'client_id?': type('string').describe('The ID of the OAuth client the grant was issued to.'),
  'scopes?': type('string[]').describe('The scopes granted to the OAuth client.'),
  'created_at?': type('string').describe('The date and time the OAuth grant was created.'),
  'revoked_at?': type('string | null').describe(
    'The date and time the OAuth grant was revoked, or null if it is still active.',
  ),
  'revoked_reason?': type('string | null').describe(
    'The reason the OAuth grant was revoked, or null if it is still active.',
  ),
  'client?': type({
    'name?': type('string').describe('The name of the OAuth client.'),
    'logo_uri?': type('string | null').describe("The URL of the OAuth client's logo."),
  }).describe('The OAuth client the grant was issued to.'),
}).configure({ ref: 'OAuthGrant' })

export type OAuthGrant = typeof OAuthGrantSchema.infer

export const ListOAuthGrantsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(OAuthGrantSchema).array(),
}).configure({ ref: 'ListOAuthGrantsResponse' })

export type ListOAuthGrantsResponse = typeof ListOAuthGrantsResponseSchema.infer

export const RevokeOAuthGrantResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the OAuth grant.'),
  'revoked_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the OAuth grant was revoked.'),
  'revoked_reason?': type('string').describe('The reason the OAuth grant was revoked.'),
}).configure({ ref: 'RevokeOAuthGrantResponse' })

export type RevokeOAuthGrantResponse = typeof RevokeOAuthGrantResponseSchema.infer

export const DeleteApiKeyResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the API key.'),
  'deleted?': type('boolean').describe('Indicates whether the API key was successfully deleted.'),
}).configure({ ref: 'DeleteApiKeyResponse' })

export type DeleteApiKeyResponse = typeof DeleteApiKeyResponseSchema.infer

export const UpdateApiKeyRequestSchema = type({
  name: type('string').describe('The API key name.'),
}).configure({ ref: 'UpdateApiKeyRequest' })

export type UpdateApiKeyRequest = typeof UpdateApiKeyRequestSchema.infer

export const UpdateApiKeyResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the API key.'),
}).configure({ ref: 'UpdateApiKeyResponse' })

export type UpdateApiKeyResponse = typeof UpdateApiKeyResponseSchema.infer

export const CreateAudienceOptionsSchema = type({
  name: type('string').describe('The name of the audience you want to create.'),
}).configure({ ref: 'CreateAudienceOptions' })

export type CreateAudienceOptions = typeof CreateAudienceOptionsSchema.infer

export const CreateAudienceResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the audience.'),
  'object?': type('string').describe('The object of the audience.'),
  'name?': type('string').describe('The name of the audience.'),
}).configure({ ref: 'CreateAudienceResponseSuccess' })

export type CreateAudienceResponseSuccess = typeof CreateAudienceResponseSuccessSchema.infer

export const GetAudienceResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the audience.'),
  'object?': type('string').describe('The object of the audience.'),
  'name?': type('string').describe('The name of the audience.'),
  'created_at?': type('string').describe('The date that the object was created.'),
}).configure({ ref: 'GetAudienceResponseSuccess' })

export type GetAudienceResponseSuccess = typeof GetAudienceResponseSuccessSchema.infer

export const RemoveAudienceResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the audience.'),
  'object?': type('string').describe('The object of the audience.'),
  'deleted?': type('boolean').describe(
    'The deleted attribute indicates that the corresponding audience has been deleted.',
  ),
}).configure({ ref: 'RemoveAudienceResponseSuccess' })

export type RemoveAudienceResponseSuccess = typeof RemoveAudienceResponseSuccessSchema.infer

export const ListAudiencesResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'data?': type(
    type({
      'id?': type('string').describe('Unique identifier for the audience.'),
      'name?': type('string').describe('Name of the audience.'),
      'created_at?': type('string').describe('Timestamp indicating when the audience was created.'),
    }),
  )
    .array()
    .describe('Array containing audience information.'),
}).configure({ ref: 'ListAudiencesResponseSuccess' })

export type ListAudiencesResponseSuccess = typeof ListAudiencesResponseSuccessSchema.infer

export const CreateContactOptionsSchema = type({
  email: type('string').describe('Email address of the contact.'),
  'first_name?': type('string').describe('First name of the contact.'),
  'last_name?': type('string').describe('Last name of the contact.'),
  'unsubscribed?': type('boolean').describe(
    "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
  ),
  'properties?': type({ '[string]': 'string | number | null' }).describe(
    'A map of custom property keys and values to create.',
  ),
  'segments?': type(type({ 'id?': type('string').describe('The segment ID') }))
    .array()
    .describe('Array of segment IDs to add the contact to.'),
  'topics?': type(
    type({
      'id?': type('string').describe('The topic ID.'),
      'subscription?': type("'opt_in' | 'opt_out'").describe(
        'The subscription status for this topic.',
      ),
    }),
  )
    .array()
    .describe('Array of topic subscriptions for the contact.'),
  'audience_id?': type('string').describe(
    'Unique identifier of the audience to which the contact belongs.',
  ),
}).configure({ ref: 'CreateContactOptions' })

export type CreateContactOptions = typeof CreateContactOptionsSchema.infer

export const CreateContactResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the created contact.'),
}).configure({ ref: 'CreateContactResponseSuccess' })

export type CreateContactResponseSuccess = typeof CreateContactResponseSuccessSchema.infer

export const GetContactResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the contact.'),
  'email?': type('string').describe('Email address of the contact.'),
  'first_name?': type('string | null').describe('First name of the contact.'),
  'last_name?': type('string | null').describe('Last name of the contact.'),
  'created_at?': type('string').describe('Timestamp indicating when the contact was created.'),
  'unsubscribed?': type('boolean').describe('Indicates if the contact is unsubscribed.'),
  'properties?': type('unknown').describe('A map of custom property keys and values.'),
}).configure({ ref: 'GetContactResponseSuccess' })

export type GetContactResponseSuccess = typeof GetContactResponseSuccessSchema.infer

export const UpdateContactOptionsSchema = type({
  'email?': type('string').describe('Email address of the contact.'),
  'first_name?': type('string').describe('First name of the contact.'),
  'last_name?': type('string').describe('Last name of the contact.'),
  'unsubscribed?': type('boolean').describe(
    "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
  ),
  'properties?': type({ '[string]': 'string | number | boolean | null' }).describe(
    'A map of custom property keys and values to update.',
  ),
}).configure({ ref: 'UpdateContactOptions' })

export type UpdateContactOptions = typeof UpdateContactOptionsSchema.infer

export const UpdateContactResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the updated contact.'),
}).configure({ ref: 'UpdateContactResponseSuccess' })

export type UpdateContactResponseSuccess = typeof UpdateContactResponseSuccessSchema.infer

export const RemoveContactResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the removed contact.'),
  'deleted?': type('boolean').describe('Indicates whether the contact was successfully deleted.'),
}).configure({ ref: 'RemoveContactResponseSuccess' })

export type RemoveContactResponseSuccess = typeof RemoveContactResponseSuccessSchema.infer

export const ListContactsResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe('Unique identifier for the contact.'),
      'email?': type('string').describe('Email address of the contact.'),
      'first_name?': type('string | null').describe('First name of the contact.'),
      'last_name?': type('string | null').describe('Last name of the contact.'),
      'created_at?': type('string').describe('Timestamp indicating when the contact was created.'),
      'unsubscribed?': type('boolean').describe('Indicates if the contact is unsubscribed.'),
    }),
  )
    .array()
    .describe('Array containing contact information.'),
}).configure({ ref: 'ListContactsResponseSuccess' })

export type ListContactsResponseSuccess = typeof ListContactsResponseSuccessSchema.infer

export const CreateContactImportOptionsSchema = type({
  file: type('File').describe('CSV file to import. Maximum size is 50MB.'),
  'column_map?': type('string').describe(
    'JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`.',
  ),
  'on_conflict?': type("'upsert' | 'skip'").describe(
    'Strategy to use when an imported contact already exists.',
  ),
  'segments?': type('string').describe(
    'JSON-encoded array of segments to add imported contacts to.',
  ),
  'topics?': type('string').describe(
    'JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`.',
  ),
}).configure({ ref: 'CreateContactImportOptions' })

export type CreateContactImportOptions = typeof CreateContactImportOptionsSchema.infer

export const CreateContactImportResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string.uuid').describe('Unique identifier for the created contact import.'),
}).configure({ ref: 'CreateContactImportResponseSuccess' })

export type CreateContactImportResponseSuccess =
  typeof CreateContactImportResponseSuccessSchema.infer

export const ContactImportCountsSchema = type({
  'total?': type('number.integer').describe('Total number of rows processed by the import.'),
  'created?': type('number.integer').describe('Number of contacts created by the import.'),
  'updated?': type('number.integer').describe('Number of contacts updated by the import.'),
  'skipped?': type('number.integer').describe('Number of rows skipped by the import.'),
  'failed?': type('number.integer').describe('Number of rows that failed during the import.'),
}).configure({ ref: 'ContactImportCounts' })

export type ContactImportCounts = typeof ContactImportCountsSchema.infer

export const ContactImportSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string.uuid').describe('Unique identifier for the contact import.'),
  'status?': type("'queued' | 'in_progress' | 'completed' | 'failed'").describe(
    'Current status of the contact import.',
  ),
  'created_at?': type('string').describe(
    'Timestamp indicating when the contact import was created.',
  ),
  'completed_at?': type('string | null').describe(
    'Timestamp indicating when the contact import completed.',
  ),
  'counts?': ContactImportCountsSchema,
}).configure({ ref: 'ContactImport' })

export type ContactImport = typeof ContactImportSchema.infer

export const GetContactImportResponseSuccessSchema = ContactImportSchema

export type GetContactImportResponseSuccess = typeof GetContactImportResponseSuccessSchema.infer

export const ListContactImportsResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(ContactImportSchema).array().describe('Array containing contact imports.'),
}).configure({ ref: 'ListContactImportsResponseSuccess' })

export type ListContactImportsResponseSuccess = typeof ListContactImportsResponseSuccessSchema.infer

export const CreateBroadcastOptionsSchema = type({
  'name?': type('string').describe('Name of the broadcast.'),
  segment_id: type('string').describe(
    'Unique identifier of the segment this broadcast will be sent to.',
  ),
  'audience_id?': type('string').describe(
    'Use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
  ),
  from: type('string').describe('The email address of the sender.'),
  subject: type('string').describe('The subject line of the email.'),
  'reply_to?': type('string[]').describe('The email addresses to which replies should be sent.'),
  'preview_text?': type('string').describe('The preview text of the email.'),
  'html?': type('string').describe('The HTML version of the message.'),
  'text?': type('string').describe('The plain text version of the message.'),
  'topic_id?': type('string').describe('The topic ID that the broadcast will be scoped to.'),
  'send?': type('boolean').describe(
    'Whether to send the broadcast immediately or keep it as a draft.\n',
  ),
  'scheduled_at?': type('string').describe(
    'Schedule time to send the broadcast. Can only be used if `send` is true.\n',
  ),
}).configure({ ref: 'CreateBroadcastOptions' })

export type CreateBroadcastOptions = typeof CreateBroadcastOptionsSchema.infer

export const CreateBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the broadcast.'),
  'object?': type('string').describe('The object type of the response.'),
}).configure({ ref: 'CreateBroadcastResponseSuccess' })

export type CreateBroadcastResponseSuccess = typeof CreateBroadcastResponseSuccessSchema.infer

export const ListBroadcastsResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe('Unique identifier for the broadcast.'),
      'name?': type('string').describe('Name of the broadcast.'),
      'audience_id?': type('string').describe('Deprecated. Use segment_id instead.'),
      'segment_id?': type('string').describe(
        'Unique identifier of the segment this broadcast will be sent to.',
      ),
      'status?': type('string').describe('The status of the broadcast.'),
      'created_at?': type('string').describe(
        'Timestamp indicating when the broadcast was created.',
      ),
      'scheduled_at?': type('string').describe(
        'Timestamp indicating when the broadcast is scheduled to be sent.',
      ),
      'sent_at?': type('string').describe('Timestamp indicating when the broadcast was sent.'),
      'topic_id?': type('string').describe('The topic ID that the broadcast is scoped to.'),
    }),
  )
    .array()
    .describe('Array containing broadcast information.'),
}).configure({ ref: 'ListBroadcastsResponseSuccess' })

export type ListBroadcastsResponseSuccess = typeof ListBroadcastsResponseSuccessSchema.infer

export const GetBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('Unique identifier for the broadcast.'),
  'name?': type('string').describe('Name of the broadcast.'),
  'audience_id?': type('string | null').describe(
    'Deprecated: use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to.',
  ),
  'segment_id?': type('string | null').describe(
    'Unique identifier of the segment this broadcast will be sent to.',
  ),
  'from?': type('string').describe('The email address of the sender.'),
  'subject?': type('string').describe('The subject line of the email.'),
  'reply_to?': type('string[]').describe('The email addresses to which replies should be sent.'),
  'preview_text?': type('string').describe('The preview text of the email.'),
  'status?': type('string').describe('The status of the broadcast.'),
  'created_at?': type('string').describe('Timestamp indicating when the broadcast was created.'),
  'scheduled_at?': type('string').describe(
    'Timestamp indicating when the broadcast is scheduled to be sent.',
  ),
  'sent_at?': type('string').describe('Timestamp indicating when the broadcast was sent.'),
  'text?': type('string | null').describe('The plain text version of the broadcast content.'),
  'html?': type('string | null').describe('The HTML version of the broadcast content.'),
  'topic_id?': type('string | null').describe('The topic ID that the broadcast is scoped to.'),
}).configure({ ref: 'GetBroadcastResponseSuccess' })

export type GetBroadcastResponseSuccess = typeof GetBroadcastResponseSuccessSchema.infer

export const UpdateBroadcastOptionsSchema = type({
  'name?': type('string').describe('Name of the broadcast.'),
  'audience_id?': type('string').describe(
    'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
  ),
  'segment_id?': type('string').describe(
    'Unique identifier of the segment this broadcast will be sent to.',
  ),
  'from?': type('string').describe('The email address of the sender.'),
  'subject?': type('string').describe('The subject line of the email.'),
  'reply_to?': type('string[]').describe('The email addresses to which replies should be sent.'),
  'preview_text?': type('string').describe('The preview text of the email.'),
  'html?': type('string').describe('The HTML version of the message.'),
  'text?': type('string').describe('The plain text version of the message.'),
  'topic_id?': type('string').describe('The topic ID that the broadcast will be scoped to.'),
}).configure({ ref: 'UpdateBroadcastOptions' })

export type UpdateBroadcastOptions = typeof UpdateBroadcastOptionsSchema.infer

export const UpdateBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the broadcast.'),
  'object?': type('string').describe('The object type of the response.'),
}).configure({ ref: 'UpdateBroadcastResponseSuccess' })

export type UpdateBroadcastResponseSuccess = typeof UpdateBroadcastResponseSuccessSchema.infer

export const RemoveBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the broadcast.'),
  'object?': type('string').describe('Type of the response object.'),
  'deleted?': type('boolean').describe(
    'The deleted attribute indicates that the corresponding broadcast has been deleted.',
  ),
}).configure({ ref: 'RemoveBroadcastResponseSuccess' })

export type RemoveBroadcastResponseSuccess = typeof RemoveBroadcastResponseSuccessSchema.infer

export const SendBroadcastOptionsSchema = type({
  'scheduled_at?': type('string').describe(
    'Schedule email to be sent later. The date should be in ISO 8601 format.',
  ),
}).configure({ ref: 'SendBroadcastOptions' })

export type SendBroadcastOptions = typeof SendBroadcastOptionsSchema.infer

export const SendBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the broadcast.'),
}).configure({ ref: 'SendBroadcastResponseSuccess' })

export type SendBroadcastResponseSuccess = typeof SendBroadcastResponseSuccessSchema.infer

export const CancelBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the broadcast.'),
  'object?': type('string').describe('The object type of the response.'),
}).configure({ ref: 'CancelBroadcastResponseSuccess' })

export type CancelBroadcastResponseSuccess = typeof CancelBroadcastResponseSuccessSchema.infer

export const DuplicateBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the duplicated broadcast.'),
  'object?': type('string').describe('The object type of the response.'),
}).configure({ ref: 'DuplicateBroadcastResponseSuccess' })

export type DuplicateBroadcastResponseSuccess = typeof DuplicateBroadcastResponseSuccessSchema.infer

export const ListBroadcastRecipientsResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe('Opaque cursor identifying this row, used for pagination.'),
      'contact_id?': type('string | null').describe(
        'The ID of the contact associated with this recipient, if one exists.',
      ),
      'email?': type('string').describe("The recipient's email address."),
      'count?': type('number.integer').describe(
        'The number of times this recipient triggered the event. Only present when `type` is `opened` or `clicked`.',
      ),
      'bounce_type?': type("'permanent' | 'transient' | 'undetermined'").describe(
        'The type of bounce. Only present when `type` is `bounced`.',
      ),
      'clicked_links?': type(
        type({
          'url?': type('string').describe('The clicked URL.'),
          'clicks?': type('number.integer').describe(
            'The number of times this recipient clicked this URL.',
          ),
        }),
      )
        .array()
        .describe('The links this recipient clicked. Only present when `type` is `clicked`.'),
    }),
  )
    .array()
    .describe('Array containing broadcast recipients.'),
}).configure({ ref: 'ListBroadcastRecipientsResponseSuccess' })

export type ListBroadcastRecipientsResponseSuccess =
  typeof ListBroadcastRecipientsResponseSuccessSchema.infer

export const ListBroadcastClickedLinksResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe(
        'An opaque cursor for this row, used only for pagination. It does not identify any entity in Resend.',
      ),
      'url?': type('string').describe('The URL that was clicked.'),
      'clicks?': type('number.integer').describe('Total number of clicks on this URL.'),
      'unique_clicks?': type('number.integer').describe('Number of unique clicks on this URL.'),
    }),
  )
    .array()
    .describe("Array containing the broadcast's clicked links."),
}).configure({ ref: 'ListBroadcastClickedLinksResponseSuccess' })

export type ListBroadcastClickedLinksResponseSuccess =
  typeof ListBroadcastClickedLinksResponseSuccessSchema.infer

export const RetrievedAttachmentSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the attachment.'),
  'filename?': type('string | null').describe('The filename of the attachment.'),
  'content_type?': type('string').describe('The MIME type of the attachment.'),
  'content_id?': type('string').describe('The content ID for inline attachments.'),
  'content_disposition?': type("'inline' | 'attachment' | null").describe(
    'How the attachment should be displayed.',
  ),
  'download_url?': type('string').describe('Signed URL to download the attachment content.'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the download URL expires.'),
  'size?': type('number.integer').describe('Size of the attachment in bytes.'),
}).configure({ ref: 'RetrievedAttachment' })

export type RetrievedAttachment = typeof RetrievedAttachmentSchema.infer

export const ListAttachmentsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string.uuid').describe('The ID of the attachment.'),
      'filename?': type('string | null').describe('The filename of the attachment.'),
      'content_type?': type('string').describe('The MIME type of the attachment.'),
      'content_id?': type('string').describe('The content ID for inline attachments.'),
      'content_disposition?': type("'inline' | 'attachment' | null").describe(
        'How the attachment should be displayed.',
      ),
      'download_url?': type('string').describe('Signed URL to download the attachment content.'),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the download URL expires.'),
      'size?': type('number.integer').describe('Size of the attachment in bytes.'),
    }),
  )
    .array()
    .describe('Array containing attachment information.'),
}).configure({ ref: 'ListAttachmentsResponse' })

export type ListAttachmentsResponse = typeof ListAttachmentsResponseSchema.infer

export const GetReceivedEmailResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the received email.'),
  'to?': type('string[]').describe('The recipient email addresses.'),
  'from?': type('string').describe('The sender email address.'),
  'subject?': type('string').describe('The email subject.'),
  'message_id?': type('string').describe('The unique message ID from the email headers.'),
  'bcc?': type('string[] | null').describe('The BCC recipients.'),
  'cc?': type('string[] | null').describe('The CC recipients.'),
  'reply_to?': type('string[] | null').describe('The reply-to addresses.'),
  'received_for?': type('string[]').describe(
    "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
  ),
  'html?': type('string | null').describe('The HTML content of the email.'),
  'text?': type('string | null').describe('The plain text content of the email.'),
  'headers?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('The email headers, keyed by lowercase header name.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the email was received.'),
  'attachments?': type(
    type({
      'id?': type('string.uuid').describe('The ID of the attachment.'),
      'filename?': type('string | null').describe('The filename of the attachment.'),
      'content_type?': type('string').describe('The MIME type of the attachment.'),
      'content_id?': type('string').describe('The content ID for inline attachments.'),
      'content_disposition?': type("'inline' | 'attachment' | null").describe(
        'How the attachment should be displayed.',
      ),
      'size?': type('number.integer').describe('Size of the attachment in bytes.'),
    }),
  )
    .array()
    .describe('Array of attachments.'),
}).configure({ ref: 'GetReceivedEmailResponse' })

export type GetReceivedEmailResponse = typeof GetReceivedEmailResponseSchema.infer

export const ListReceivedEmailsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string.uuid').describe('The ID of the received email.'),
      'to?': type('string[]').describe('The recipient email addresses.'),
      'from?': type('string').describe('The sender email address.'),
      'subject?': type('string | null').describe('The email subject.'),
      'message_id?': type('string').describe('The unique message ID from the email headers.'),
      'bcc?': type('string[] | null').describe('The BCC recipients.'),
      'cc?': type('string[] | null').describe('The CC recipients.'),
      'reply_to?': type('string[] | null').describe('The reply-to addresses.'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp when the email was received.'),
      'attachments?': type(
        type({
          'id?': type('string.uuid').describe('The ID of the attachment.'),
          'filename?': type('string | null').describe('The filename of the attachment.'),
          'content_type?': type('string').describe('The MIME type of the attachment.'),
          'content_id?': type('string').describe('The content ID for inline attachments.'),
          'content_disposition?': type("'inline' | 'attachment' | null").describe(
            'How the attachment should be displayed.',
          ),
          'size?': type('number.integer').describe('Size of the attachment in bytes.'),
        }),
      )
        .array()
        .describe('Array of attachments for this email.'),
    }),
  )
    .array()
    .describe('Array containing received email information.'),
}).configure({ ref: 'ListReceivedEmailsResponse' })

export type ListReceivedEmailsResponse = typeof ListReceivedEmailsResponseSchema.infer

export const CreateWebhookRequestSchema = type({
  endpoint: type('string').describe('The URL where webhook events will be sent.'),
  events: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('Array of event types to subscribe to.'),
}).configure({ ref: 'CreateWebhookRequest' })

export type CreateWebhookRequest = typeof CreateWebhookRequestSchema.infer

export const CreateWebhookResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the webhook.'),
  'signing_secret?': type('string').describe('The secret key used to verify webhook payloads.'),
}).configure({ ref: 'CreateWebhookResponse' })

export type CreateWebhookResponse = typeof CreateWebhookResponseSchema.infer

export const GetWebhookResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the webhook.'),
  'endpoint?': type('string').describe('The URL where webhook events are sent.'),
  'events?': type('string[] | null').describe('Array of event types subscribed to.'),
  'status?': type('string').describe('The status of the webhook.'),
  'created_at?': type('string').describe('Timestamp indicating when the webhook was created.'),
  'signing_secret?': type('string').describe('The secret key used to verify webhook payloads.'),
}).configure({ ref: 'GetWebhookResponse' })

export type GetWebhookResponse = typeof GetWebhookResponseSchema.infer

export const ListWebhooksResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string.uuid').describe('The ID of the webhook.'),
      'endpoint?': type('string').describe('The URL where webhook events are sent.'),
      'events?': type('string[] | null').describe('Array of event types subscribed to.'),
      'status?': type('string').describe('The status of the webhook.'),
      'created_at?': type('string').describe('Timestamp indicating when the webhook was created.'),
    }),
  )
    .array()
    .describe('Array containing webhook information.'),
}).configure({ ref: 'ListWebhooksResponse' })

export type ListWebhooksResponse = typeof ListWebhooksResponseSchema.infer

export const UpdateWebhookRequestSchema = type({
  'endpoint?': type('string').describe('The URL where webhook events will be sent.'),
  'events?': type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('Array of event types to subscribe to.'),
  'status?': type("'enabled' | 'disabled'").describe('The status of the webhook.'),
}).configure({ ref: 'UpdateWebhookRequest' })

export type UpdateWebhookRequest = typeof UpdateWebhookRequestSchema.infer

export const UpdateWebhookResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the updated webhook.'),
}).configure({ ref: 'UpdateWebhookResponse' })

export type UpdateWebhookResponse = typeof UpdateWebhookResponseSchema.infer

export const RotateWebhookSigningSecretResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the webhook.'),
  'signing_secret?': type('string').describe('The new secret key used to verify webhook payloads.'),
}).configure({ ref: 'RotateWebhookSigningSecretResponse' })

export type RotateWebhookSigningSecretResponse =
  typeof RotateWebhookSigningSecretResponseSchema.infer

export const DeleteWebhookResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the deleted webhook.'),
  'deleted?': type('boolean').describe('Indicates whether the webhook was successfully deleted.'),
}).configure({ ref: 'DeleteWebhookResponse' })

export type DeleteWebhookResponse = typeof DeleteWebhookResponseSchema.infer

export const ListWebhookEventsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe('The ID of the webhook event.'),
      'type?': type('string').describe('The type of the event.'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when the event was created.'),
      'status?': type("'pending' | 'attempting' | 'success' | 'failed'").describe(
        'The delivery status of the event for this webhook.',
      ),
    }),
  )
    .array()
    .describe('Array containing webhook event information.'),
}).configure({ ref: 'ListWebhookEventsResponse' })

export type ListWebhookEventsResponse = typeof ListWebhookEventsResponseSchema.infer

export const GetWebhookEventResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the webhook event.'),
  'type?': type('string').describe('The type of the event.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when the event was created.'),
  'status?': type("'pending' | 'attempting' | 'success' | 'failed'").describe(
    'The delivery status of the event for this webhook.',
  ),
  'next_attempt_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Timestamp of the next scheduled delivery attempt, or null when none is scheduled. Always null once the event has succeeded or permanently failed.',
    ),
  'payload?': type({}).describe('The event payload sent to the webhook endpoint.'),
}).configure({ ref: 'GetWebhookEventResponse' })

export type GetWebhookEventResponse = typeof GetWebhookEventResponseSchema.infer

export const ListWebhookEventAttemptsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe('The ID of the webhook event attempt.'),
      'http_status_code?': type('number.integer').describe(
        'The HTTP status code returned by the webhook endpoint.',
      ),
      'response?': type('string').describe('The response body returned by the webhook endpoint.'),
      'sent_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when the attempt was sent.'),
    }),
  )
    .array()
    .describe('Array containing webhook event attempt information.'),
}).configure({ ref: 'ListWebhookEventAttemptsResponse' })

export type ListWebhookEventAttemptsResponse = typeof ListWebhookEventAttemptsResponseSchema.infer

export const ReplayWebhookEventResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the replayed webhook event.'),
}).configure({ ref: 'ReplayWebhookEventResponse' })

export type ReplayWebhookEventResponse = typeof ReplayWebhookEventResponseSchema.infer

export const TemplateVariableSchema = type({
  'id?': type('string').describe('The ID of the template variable.'),
  key: type('string').describe('The key of the variable.'),
  type: type("'string' | 'number' | 'boolean' | 'object' | 'list'").describe(
    'The type of the variable.',
  ),
  'fallback_value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
    .or('unknown[]')
    .describe('The fallback value of the variable.'),
  'created_at?': type('string').describe('Timestamp indicating when the variable was created.'),
  'updated_at?': type('string').describe(
    'Timestamp indicating when the variable was last updated.',
  ),
}).configure({ ref: 'TemplateVariable' })

export type TemplateVariable = typeof TemplateVariableSchema.infer

export const TemplateVariableInputSchema = type({
  key: type('string').describe('The key of the variable.'),
  type: type("'string' | 'number' | 'boolean' | 'object' | 'list'").describe(
    'The type of the variable.',
  ),
  'fallback_value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
    .or('unknown[]')
    .describe('The fallback value of the variable.'),
}).configure({ ref: 'TemplateVariableInput' })

export type TemplateVariableInput = typeof TemplateVariableInputSchema.infer

export const TemplateSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the template.'),
  'current_version_id?': type('string').describe('The ID of the current version of the template.'),
  'name?': type('string').describe('The name of the template.'),
  'alias?': type('string').describe('The alias of the template.'),
  'from?': type('string').describe(
    'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
  ),
  'subject?': type('string').describe('Email subject.'),
  'reply_to?': type('string[] | null').describe('Reply-to email addresses.'),
  'html?': type('string').describe('The HTML version of the template.'),
  'text?': type('string').describe('The plain text version of the template.'),
  'variables?': type(TemplateVariableSchema).array(),
  'created_at?': type('string').describe('Timestamp indicating when the template was created.'),
  'updated_at?': type('string').describe(
    'Timestamp indicating when the template was last updated.',
  ),
  'status?': type("'draft' | 'published'").describe('The publication status of the template.'),
  'published_at?': type('string | null').describe(
    'Timestamp indicating when the template was published.',
  ),
  'has_unpublished_versions?': type('boolean').describe(
    'Indicates whether the template has unpublished versions.',
  ),
}).configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const TemplateListItemSchema = type({
  'id?': type('string').describe('The ID of the template.'),
  'name?': type('string').describe('The name of the template.'),
  'status?': type("'draft' | 'published'").describe('The publication status of the template.'),
  'published_at?': type('string | null').describe(
    'Timestamp indicating when the template was published.',
  ),
  'created_at?': type('string').describe('Timestamp indicating when the template was created.'),
  'updated_at?': type('string').describe(
    'Timestamp indicating when the template was last updated.',
  ),
  'alias?': type('string').describe('The alias of the template.'),
}).configure({ ref: 'TemplateListItem' })

export type TemplateListItem = typeof TemplateListItemSchema.infer

export const CreateTemplateRequestSchema = type({
  name: type('string').describe('The name of the template.'),
  'alias?': type('string').describe('The alias of the template.'),
  'from?': type('string').describe(
    'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
  ),
  'subject?': type('string').describe('Email subject.'),
  'reply_to?': type('string[]').describe('Reply-to email addresses.'),
  html: type('string').describe('The HTML version of the template.'),
  'text?': type('string').describe('The plain text version of the template.'),
  'variables?': type(TemplateVariableInputSchema).array(),
}).configure({ ref: 'CreateTemplateRequest' })

export type CreateTemplateRequest = typeof CreateTemplateRequestSchema.infer

export const CreateTemplateResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the template.'),
  'object?': type('string').describe('The object type of the response.'),
}).configure({ ref: 'CreateTemplateResponseSuccess' })

export type CreateTemplateResponseSuccess = typeof CreateTemplateResponseSuccessSchema.infer

export const ListTemplatesResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'data?': type(TemplateListItemSchema).array().describe('Array containing templates information.'),
  'has_more?': type('boolean').describe('Indicates if there are more templates to retrieve.'),
}).configure({ ref: 'ListTemplatesResponseSuccess' })

export type ListTemplatesResponseSuccess = typeof ListTemplatesResponseSuccessSchema.infer

export const UpdateTemplateOptionsSchema = type({
  'name?': type('string').describe('The name of the template.'),
  'alias?': type('string').describe('The alias of the template.'),
  'from?': type('string').describe(
    'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
  ),
  'subject?': type('string').describe('Email subject.'),
  'reply_to?': type('string[]').describe('Reply-to email addresses.'),
  'html?': type('string').describe('The HTML version of the template.'),
  'text?': type('string').describe('The plain text version of the template.'),
  'variables?': type(TemplateVariableInputSchema).array(),
}).configure({ ref: 'UpdateTemplateOptions' })

export type UpdateTemplateOptions = typeof UpdateTemplateOptionsSchema.infer

export const UpdateTemplateResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the template.'),
  'object?': type('string').describe('The object type of the response.'),
}).configure({ ref: 'UpdateTemplateResponseSuccess' })

export type UpdateTemplateResponseSuccess = typeof UpdateTemplateResponseSuccessSchema.infer

export const RemoveTemplateResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the template.'),
  'deleted?': type('boolean').describe('Indicates whether the template was successfully deleted.'),
}).configure({ ref: 'RemoveTemplateResponseSuccess' })

export type RemoveTemplateResponseSuccess = typeof RemoveTemplateResponseSuccessSchema.infer

export const PublishTemplateResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the template.'),
  'object?': type('string').describe('The object type of the response.'),
}).configure({ ref: 'PublishTemplateResponseSuccess' })

export type PublishTemplateResponseSuccess = typeof PublishTemplateResponseSuccessSchema.infer

export const DuplicateTemplateResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the duplicated template.'),
  'object?': type('string').describe('The object type of the response.'),
}).configure({ ref: 'DuplicateTemplateResponseSuccess' })

export type DuplicateTemplateResponseSuccess = typeof DuplicateTemplateResponseSuccessSchema.infer

export const CreateSegmentOptionsSchema = type({
  name: type('string').describe('The name of the segment.'),
  'audience_id?': type('string').describe('The ID of the audience this segment belongs to.'),
  'filter?': type({}).describe('Filter conditions for the segment.'),
}).configure({ ref: 'CreateSegmentOptions' })

export type CreateSegmentOptions = typeof CreateSegmentOptionsSchema.infer

export const CreateSegmentResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the segment.'),
  'object?': type('string').describe('The object type of the response.'),
}).configure({ ref: 'CreateSegmentResponseSuccess' })

export type CreateSegmentResponseSuccess = typeof CreateSegmentResponseSuccessSchema.infer

export const GetSegmentResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the segment.'),
  'object?': type('string').describe('The object type.'),
  'name?': type('string').describe('The name of the segment.'),
  'audience_id?': type('string').describe('The ID of the audience this segment belongs to.'),
  'filter?': type({}).describe('Filter conditions for the segment.'),
  'created_at?': type('string').describe('Timestamp indicating when the segment was created.'),
}).configure({ ref: 'GetSegmentResponseSuccess' })

export type GetSegmentResponseSuccess = typeof GetSegmentResponseSuccessSchema.infer

export const UpdateSegmentOptionsSchema = type({
  name: type('string').describe('The name of the segment.'),
}).configure({ ref: 'UpdateSegmentOptions' })

export type UpdateSegmentOptions = typeof UpdateSegmentOptionsSchema.infer

export const UpdateSegmentResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the segment.'),
  'object?': type('string').describe('The object type.'),
}).configure({ ref: 'UpdateSegmentResponseSuccess' })

export type UpdateSegmentResponseSuccess = typeof UpdateSegmentResponseSuccessSchema.infer

export const ListSegmentsResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe('Unique identifier for the segment.'),
      'name?': type('string').describe('Name of the segment.'),
      'audience_id?': type('string').describe('The ID of the audience this segment belongs to.'),
      'created_at?': type('string').describe('Timestamp indicating when the segment was created.'),
    }),
  )
    .array()
    .describe('Array containing segment information.'),
}).configure({ ref: 'ListSegmentsResponseSuccess' })

export type ListSegmentsResponseSuccess = typeof ListSegmentsResponseSuccessSchema.infer

export const RemoveSegmentResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the segment.'),
  'object?': type('string').describe('The object type.'),
  'deleted?': type('boolean').describe('Indicates whether the segment was successfully deleted.'),
}).configure({ ref: 'RemoveSegmentResponseSuccess' })

export type RemoveSegmentResponseSuccess = typeof RemoveSegmentResponseSuccessSchema.infer

export const CreateTopicOptionsSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the topic. Max 50 characters.'),
  default_subscription: type("'opt_in' | 'opt_out'").describe(
    'The default subscription status for the topic. Cannot be changed after creation.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('A description of the topic. Max 200 characters.'),
  'visibility?': type("'public' | 'private'").describe(
    'The visibility of the topic. Public topics are visible to all contacts on the unsubscribe page. Private topics are only visible to opted-in contacts.',
  ),
}).configure({ ref: 'CreateTopicOptions' })

export type CreateTopicOptions = typeof CreateTopicOptionsSchema.infer

export const CreateTopicResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the topic.'),
  'object?': type('string').describe('The object type of the response.'),
}).configure({ ref: 'CreateTopicResponseSuccess' })

export type CreateTopicResponseSuccess = typeof CreateTopicResponseSuccessSchema.infer

export const GetTopicResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the topic.'),
  'object?': type('string').describe('The object type.'),
  'name?': type('string').describe('The name of the topic.'),
  'description?': type('string').describe('A description of the topic.'),
  'default_subscription?': type("'opt_in' | 'opt_out'").describe(
    'The default subscription status for the topic.',
  ),
  'visibility?': type("'public' | 'private'").describe('The visibility of the topic.'),
  'created_at?': type('string').describe('Timestamp indicating when the topic was created.'),
}).configure({ ref: 'GetTopicResponseSuccess' })

export type GetTopicResponseSuccess = typeof GetTopicResponseSuccessSchema.infer

export const ListTopicsResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe('Unique identifier for the topic.'),
      'name?': type('string').describe('Name of the topic.'),
      'description?': type('string').describe('A description of the topic.'),
      'default_subscription?': type("'opt_in' | 'opt_out'").describe(
        'The default subscription status for the topic.',
      ),
      'visibility?': type("'public' | 'private'").describe('The visibility of the topic.'),
      'created_at?': type('string').describe('Timestamp indicating when the topic was created.'),
    }),
  )
    .array()
    .describe('Array containing topic information.'),
}).configure({ ref: 'ListTopicsResponseSuccess' })

export type ListTopicsResponseSuccess = typeof ListTopicsResponseSuccessSchema.infer

export const UpdateTopicOptionsSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the topic. Max 50 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('A description of the topic. Max 200 characters.'),
  'visibility?': type("'public' | 'private'").describe('The visibility of the topic.'),
}).configure({ ref: 'UpdateTopicOptions' })

export type UpdateTopicOptions = typeof UpdateTopicOptionsSchema.infer

export const UpdateTopicResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the topic.'),
  'object?': type('string').describe('The object type.'),
}).configure({ ref: 'UpdateTopicResponseSuccess' })

export type UpdateTopicResponseSuccess = typeof UpdateTopicResponseSuccessSchema.infer

export const RemoveTopicResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the topic.'),
  'object?': type('string').describe('The object type.'),
  'deleted?': type('boolean').describe('Indicates whether the topic was successfully deleted.'),
}).configure({ ref: 'RemoveTopicResponseSuccess' })

export type RemoveTopicResponseSuccess = typeof RemoveTopicResponseSuccessSchema.infer

export const CreateContactPropertyOptionsSchema = type({
  key: type('string').describe(
    'The property key. Max length is 50 characters. Only alphanumeric characters and underscores are allowed.',
  ),
  type: type("'string' | 'number'").describe('The property type.'),
  'fallback_value?': type('string | number').describe(
    'The default value to use when the property is not set for a contact. Must match the type specified in the type field.',
  ),
}).configure({ ref: 'CreateContactPropertyOptions' })

export type CreateContactPropertyOptions = typeof CreateContactPropertyOptionsSchema.infer

export const CreateContactPropertyResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the contact property.'),
  'object?': type('string').describe('The object type of the response.'),
}).configure({ ref: 'CreateContactPropertyResponseSuccess' })

export type CreateContactPropertyResponseSuccess =
  typeof CreateContactPropertyResponseSuccessSchema.infer

export const GetContactPropertyResponseSuccessSchema = type({
  'object?': type('string').describe('The object type.'),
  'id?': type('string').describe('The ID of the contact property.'),
  'key?': type('string').describe('The property key.'),
  'type?': type('string').describe('The property type.'),
  'fallback_value?': type('string | number').describe(
    'The default value when the property is not set for a contact.',
  ),
  'created_at?': type('string').describe(
    'Timestamp indicating when the contact property was created.',
  ),
}).configure({ ref: 'GetContactPropertyResponseSuccess' })

export type GetContactPropertyResponseSuccess = typeof GetContactPropertyResponseSuccessSchema.infer

export const ListContactPropertiesResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe('Unique identifier for the contact property.'),
      'key?': type('string').describe('The property key.'),
      'type?': type('string').describe('The property type.'),
      'fallback_value?': type('string | number').describe(
        'The default value when the property is not set for a contact.',
      ),
      'created_at?': type('string').describe(
        'Timestamp indicating when the contact property was created.',
      ),
    }),
  )
    .array()
    .describe('Array containing contact property information.'),
}).configure({ ref: 'ListContactPropertiesResponseSuccess' })

export type ListContactPropertiesResponseSuccess =
  typeof ListContactPropertiesResponseSuccessSchema.infer

export const UpdateContactPropertyOptionsSchema = type({
  'fallback_value?': type('string | number').describe(
    'The default value to use when the property is not set for a contact. Must match the type of the property.',
  ),
}).configure({ ref: 'UpdateContactPropertyOptions' })

export type UpdateContactPropertyOptions = typeof UpdateContactPropertyOptionsSchema.infer

export const UpdateContactPropertyResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the contact property.'),
  'object?': type('string').describe('The object type.'),
}).configure({ ref: 'UpdateContactPropertyResponseSuccess' })

export type UpdateContactPropertyResponseSuccess =
  typeof UpdateContactPropertyResponseSuccessSchema.infer

export const RemoveContactPropertyResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the contact property.'),
  'object?': type('string').describe('The object type.'),
  'deleted?': type('boolean').describe(
    'Indicates whether the contact property was successfully deleted.',
  ),
}).configure({ ref: 'RemoveContactPropertyResponseSuccess' })

export type RemoveContactPropertyResponseSuccess =
  typeof RemoveContactPropertyResponseSuccessSchema.infer

export const AddContactToSegmentResponseSuccessSchema = type({
  'object?': type('string').describe('The object type.'),
  'contact_id?': type('string').describe('The ID of the contact.'),
  'segment_id?': type('string').describe('The ID of the segment.'),
}).configure({ ref: 'AddContactToSegmentResponseSuccess' })

export type AddContactToSegmentResponseSuccess =
  typeof AddContactToSegmentResponseSuccessSchema.infer

export const ListContactSegmentsResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe('Unique identifier for the segment.'),
      'name?': type('string').describe('Name of the segment.'),
      'created_at?': type('string').describe(
        'Timestamp indicating when the contact was added to the segment.',
      ),
    }),
  )
    .array()
    .describe('Array containing segment information for this contact.'),
}).configure({ ref: 'ListContactSegmentsResponseSuccess' })

export type ListContactSegmentsResponseSuccess =
  typeof ListContactSegmentsResponseSuccessSchema.infer

export const RemoveContactFromSegmentResponseSuccessSchema = type({
  'object?': type('string').describe('The object type.'),
  'contact_id?': type('string').describe('The ID of the contact.'),
  'segment_id?': type('string').describe('The ID of the segment.'),
  'deleted?': type('boolean').describe(
    'Indicates whether the contact was successfully removed from the segment.',
  ),
}).configure({ ref: 'RemoveContactFromSegmentResponseSuccess' })

export type RemoveContactFromSegmentResponseSuccess =
  typeof RemoveContactFromSegmentResponseSuccessSchema.infer

export const GetContactTopicsResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe('Unique identifier for the topic.'),
      'name?': type('string').describe('Name of the topic.'),
      'description?': type('string').describe('Description of the topic.'),
      'subscription?': type("'opt_in' | 'opt_out'").describe(
        'The subscription status for this topic.',
      ),
    }),
  )
    .array()
    .describe('Array containing topic subscriptions for this contact.'),
}).configure({ ref: 'GetContactTopicsResponseSuccess' })

export type GetContactTopicsResponseSuccess = typeof GetContactTopicsResponseSuccessSchema.infer

export const UpdateContactTopicsOptionsSchema = type({
  topics: type(
    type({
      'id?': type('string').describe('The ID of the topic.'),
      'subscription?': type("'opt_in' | 'opt_out'").describe(
        'The subscription status (opt_in or opt_out).',
      ),
    }),
  ).array(),
}).configure({ ref: 'UpdateContactTopicsOptions' })

export type UpdateContactTopicsOptions = typeof UpdateContactTopicsOptionsSchema.infer

export const UpdateContactTopicsResponseSuccessSchema = type({
  'object?': type('string').describe('The object type.'),
  'contact_id?': type('string').describe('The ID of the contact.'),
  'topics?': type(
    type({
      'id?': type('string').describe('The ID of the topic.'),
      'subscription?': type("'opt_in' | 'opt_out'").describe('The subscription status.'),
    }),
  )
    .array()
    .describe('Array of updated topic subscriptions.'),
}).configure({ ref: 'UpdateContactTopicsResponseSuccess' })

export type UpdateContactTopicsResponseSuccess =
  typeof UpdateContactTopicsResponseSuccessSchema.infer

export const LogSummarySchema = type({
  'id?': type('string.uuid').describe('The log ID.'),
  'created_at?': type('string').describe('The date the log was created.'),
  'endpoint?': type('string').describe('The API endpoint that was called.'),
  'method?': type("'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'OPTIONS'").describe(
    'The HTTP method used.',
  ),
  'response_status?': type('number.integer').describe('The HTTP status code of the response.'),
  'user_agent?': type('string | null').describe('The user agent of the request.'),
}).configure({ ref: 'LogSummary' })

export type LogSummary = typeof LogSummarySchema.infer

export const LogSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string.uuid').describe('The log ID.'),
  'created_at?': type('string').describe('The date the log was created.'),
  'endpoint?': type('string').describe('The API endpoint that was called.'),
  'method?': type("'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'OPTIONS'").describe(
    'The HTTP method used.',
  ),
  'response_status?': type('number.integer').describe('The HTTP status code of the response.'),
  'user_agent?': type('string | null').describe('The user agent of the request.'),
  'request_body?': type(type({})).or('null').describe('The request body sent to the API.'),
  'response_body?': type(type({})).or('null').describe('The response body returned by the API.'),
}).configure({ ref: 'Log' })

export type Log = typeof LogSchema.infer

export const ListLogsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(LogSummarySchema).array().describe('Array containing log information.'),
}).configure({ ref: 'ListLogsResponse' })

export type ListLogsResponse = typeof ListLogsResponseSchema.infer

export const AutomationStepSchema = type({
  key: type('string').describe('A unique key for this step within the automation graph.'),
  type: type(
    "'trigger' | 'send_email' | 'delay' | 'wait_for_event' | 'condition' | 'contact_update' | 'contact_delete' | 'add_to_segment'",
  ).describe('The type of automation step.'),
  config: type({}).describe(
    'Configuration for the step. Shape depends on `type`: - **trigger**: `{ event_name: string }` - **send_email**: `{ template: { id: string, variables?: object }, subject?: string, from?: string, reply_to?: string, topic_id?: string }` - **delay**: `{ duration: string }` — a human-readable duration (e.g. `"30 minutes"`) - **wait_for_event**: `{ event_name: string, timeout?: string, filter_rule?: object }` — `timeout` is a human-readable duration (e.g. `"1 hour"`) - **condition**: A rule tree with `type` (`rule`, `and`, `or`), `field`, `operator`, and `value` - **contact_update**: `{ first_name?: string|object, last_name?: string|object, unsubscribed?: boolean|object, properties?: object }` - **contact_delete**: `{}` - **add_to_segment**: `{ segment_id: string }`\n',
  ),
})
  .describe(
    'A step in an automation workflow. The `config` object varies based on the step `type`.',
  )
  .configure({ ref: 'AutomationStep' })

export type AutomationStep = typeof AutomationStepSchema.infer

export const AutomationStepResponseSchema = type({
  'key?': type('string').describe('The unique key of this step within the automation graph.'),
  'type?': type(
    "'trigger' | 'send_email' | 'delay' | 'wait_for_event' | 'condition' | 'contact_update' | 'contact_delete' | 'add_to_segment'",
  ).describe('The type of automation step.'),
  'config?': type({}).describe(
    'Configuration for the step. Shape depends on `type`. For `delay` steps, config contains `{ duration: string }` with a human-readable duration (e.g. `"30 minutes"`). For `wait_for_event` steps, config contains `{ event_name: string, timeout?: string, filter_rule?: object }` where `timeout` is a human-readable duration.\n',
  ),
})
  .describe('A step as returned when retrieving an automation.')
  .configure({ ref: 'AutomationStepResponse' })

export type AutomationStepResponse = typeof AutomationStepResponseSchema.infer

export const AutomationConnectionSchema = type({
  from: type('string').describe('The `key` of the source step.'),
  to: type('string').describe('The `key` of the target step.'),
  'type?': type(
    "'default' | 'condition_met' | 'condition_not_met' | 'timeout' | 'event_received'",
  ).describe('The type of connection. Defaults to `default`.'),
})
  .describe('A connection between two steps in the automation graph.')
  .configure({ ref: 'AutomationConnection' })

export type AutomationConnection = typeof AutomationConnectionSchema.infer

export const CreateAutomationRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the automation.'),
  'status?': type("'enabled' | 'disabled'").describe(
    'The initial status of the automation. Defaults to `disabled`.',
  ),
  steps: type(type(AutomationStepSchema).array())
    .and(type('1 <= unknown[] <= 150'))
    .describe(
      'The steps that compose the automation workflow. Must include at least one `trigger` step.',
    ),
  connections: type(AutomationConnectionSchema)
    .array()
    .describe('The connections between steps in the automation graph.'),
}).configure({ ref: 'CreateAutomationRequest' })

export type CreateAutomationRequest = typeof CreateAutomationRequestSchema.infer

export const CreateAutomationResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the created automation.'),
}).configure({ ref: 'CreateAutomationResponse' })

export type CreateAutomationResponse = typeof CreateAutomationResponseSchema.infer

export const AutomationSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the automation.'),
  'name?': type('string').describe('The name of the automation.'),
  'status?': type("'enabled' | 'disabled'").describe('The current status of the automation.'),
  'created_at?': type('string').describe('The date and time the automation was created.'),
  'updated_at?': type('string').describe('The date and time the automation was last updated.'),
  'steps?': type(AutomationStepResponseSchema)
    .array()
    .describe('The steps in the active version of the automation.'),
  'connections?': type(AutomationConnectionSchema)
    .array()
    .describe('The connections between steps in the active version of the automation.'),
}).configure({ ref: 'Automation' })

export type Automation = typeof AutomationSchema.infer

export const AutomationListItemSchema = type({
  'id?': type('string').describe('The ID of the automation.'),
  'name?': type('string').describe('The name of the automation.'),
  'status?': type("'enabled' | 'disabled'").describe('The current status of the automation.'),
  'created_at?': type('string').describe('The date and time the automation was created.'),
  'updated_at?': type('string').describe('The date and time the automation was last updated.'),
}).configure({ ref: 'AutomationListItem' })

export type AutomationListItem = typeof AutomationListItemSchema.infer

export const ListAutomationsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(AutomationListItemSchema).array().describe('Array of automations.'),
}).configure({ ref: 'ListAutomationsResponse' })

export type ListAutomationsResponse = typeof ListAutomationsResponseSchema.infer

export const PatchAutomationRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the automation.'),
  'status?': type("'enabled' | 'disabled'").describe('The status of the automation.'),
  'steps?': type(type(AutomationStepSchema).array())
    .and(type('1 <= unknown[] <= 150'))
    .describe(
      'The steps that compose the automation workflow. Must be provided together with `connections`.',
    ),
  'connections?': type(AutomationConnectionSchema)
    .array()
    .describe(
      'The connections between steps in the automation graph. Must be provided together with `steps`.',
    ),
})
  .describe(
    'At least one of `name`, `status`, or `steps` and `connections` must be provided. When updating the workflow graph, both `steps` and `connections` must be provided together.\n',
  )
  .configure({ ref: 'PatchAutomationRequest' })

export type PatchAutomationRequest = typeof PatchAutomationRequestSchema.infer

export const PatchAutomationResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the updated automation.'),
}).configure({ ref: 'PatchAutomationResponse' })

export type PatchAutomationResponse = typeof PatchAutomationResponseSchema.infer

export const DeleteAutomationResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the deleted automation.'),
  'deleted?': type('boolean').describe(
    'Indicates whether the automation was successfully deleted.',
  ),
}).configure({ ref: 'DeleteAutomationResponse' })

export type DeleteAutomationResponse = typeof DeleteAutomationResponseSchema.infer

export const DuplicateAutomationResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the duplicated automation.'),
}).configure({ ref: 'DuplicateAutomationResponse' })

export type DuplicateAutomationResponse = typeof DuplicateAutomationResponseSchema.infer

export const StopAutomationResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the stopped automation.'),
  'status?': type('string').describe('The status of the automation after stopping.'),
}).configure({ ref: 'StopAutomationResponse' })

export type StopAutomationResponse = typeof StopAutomationResponseSchema.infer

export const CancelAutomationRunResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the cancelled automation run.'),
  'status?': type('string').describe('The status of the automation run after cancelling.'),
}).configure({ ref: 'CancelAutomationRunResponse' })

export type CancelAutomationRunResponse = typeof CancelAutomationRunResponseSchema.infer

export const AutomationRunStepSchema = type({
  'key?': type('string').describe('The key of the automation step.'),
  'type?': type(
    "'trigger' | 'send_email' | 'delay' | 'wait_for_event' | 'condition' | 'contact_update' | 'contact_delete' | 'add_to_segment'",
  ).describe('The type of automation step.'),
  'status?': type('string').describe('The execution status of this step.'),
  'started_at?': type('string | null').describe('The date and time the step started executing.'),
  'completed_at?': type('string | null').describe(
    'The date and time the step completed executing.',
  ),
  'output?': type(type({})).or('null').describe('The output produced by the step, if any.'),
  'error?': type(type({})).or('null').describe('The error produced by the step, if any.'),
  'created_at?': type('string').describe('The date and time the step record was created.'),
})
  .describe('A step execution within an automation run.')
  .configure({ ref: 'AutomationRunStep' })

export type AutomationRunStep = typeof AutomationRunStepSchema.infer

export const AutomationRunSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the automation run.'),
  'status?': type(
    "'running' | 'completed' | 'failed' | 'cancelled' | 'quota_exceeded' | 'skipped'",
  ).describe(
    'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
  ),
  'status_reason?': type('string').describe(
    "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
  ),
  'started_at?': type('string | null').describe('The date and time the run started.'),
  'completed_at?': type('string | null').describe('The date and time the run completed.'),
  'created_at?': type('string').describe('The date and time the run was created.'),
  'steps?': type(AutomationRunStepSchema)
    .array()
    .describe('The steps executed in this run, sorted in graph order.'),
}).configure({ ref: 'AutomationRun' })

export type AutomationRun = typeof AutomationRunSchema.infer

export const AutomationRunListItemSchema = type({
  'id?': type('string').describe('The ID of the automation run.'),
  'status?': type(
    "'running' | 'completed' | 'failed' | 'cancelled' | 'quota_exceeded' | 'skipped'",
  ).describe(
    'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
  ),
  'status_reason?': type('string').describe(
    "The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
  ),
  'started_at?': type('string | null').describe('The date and time the run started.'),
  'completed_at?': type('string | null').describe('The date and time the run completed.'),
  'created_at?': type('string').describe('The date and time the run was created.'),
}).configure({ ref: 'AutomationRunListItem' })

export type AutomationRunListItem = typeof AutomationRunListItemSchema.infer

export const ListAutomationRunsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(AutomationRunListItemSchema).array().describe('Array of automation runs.'),
}).configure({ ref: 'ListAutomationRunsResponse' })

export type ListAutomationRunsResponse = typeof ListAutomationRunsResponseSchema.infer

export const EventSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string.uuid').describe('The event ID.'),
  'name?': type('string').describe('The event name.'),
  'schema?': type(type({}))
    .or('null')
    .describe(
      'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    ),
  'created_at?': type('string').describe('The date and time the event was created.'),
  'updated_at?': type('string | null').describe('The date and time the event was last updated.'),
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const EventSummarySchema = type({
  'id?': type('string.uuid').describe('The event ID.'),
  'name?': type('string').describe('The event name.'),
  'schema?': type(type({}))
    .or('null')
    .describe(
      'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    ),
  'created_at?': type('string').describe('The date and time the event was created.'),
  'updated_at?': type('string | null').describe('The date and time the event was last updated.'),
}).configure({ ref: 'EventSummary' })

export type EventSummary = typeof EventSummarySchema.infer

export const CreateEventRequestSchema = type({
  name: type('string').describe(
    'The name of the event. Cannot start with the reserved `resend:` prefix.',
  ),
  'schema?': type(type({}))
    .or('null')
    .describe(
      'An optional flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    ),
}).configure({ ref: 'CreateEventRequest' })

export type CreateEventRequest = typeof CreateEventRequestSchema.infer

export const CreateEventResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string.uuid').describe('The ID of the created event.'),
}).configure({ ref: 'CreateEventResponse' })

export type CreateEventResponse = typeof CreateEventResponseSchema.infer

export const ListEventsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(EventSummarySchema).array().describe('Array containing event information.'),
}).configure({ ref: 'ListEventsResponse' })

export type ListEventsResponse = typeof ListEventsResponseSchema.infer

export const UpdateEventRequestSchema = type({
  schema: type(type({}))
    .or('null')
    .describe(
      'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    ),
}).configure({ ref: 'UpdateEventRequest' })

export type UpdateEventRequest = typeof UpdateEventRequestSchema.infer

export const UpdateEventResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string.uuid').describe('The ID of the updated event.'),
}).configure({ ref: 'UpdateEventResponse' })

export type UpdateEventResponse = typeof UpdateEventResponseSchema.infer

export const RemoveEventResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string.uuid').describe('The ID of the deleted event.'),
  'deleted?': type('boolean').describe('Indicates whether the event was deleted.'),
}).configure({ ref: 'RemoveEventResponse' })

export type RemoveEventResponse = typeof RemoveEventResponseSchema.infer

export const SendEventRequestSchema = type({
  event: type('string').describe('The name of the event to send.'),
  'contact_id?': type('string.uuid').describe(
    'The ID of the contact to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
  ),
  'email?': type('string.email').describe(
    'The email address to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
  ),
  'payload?': type('unknown').describe(
    'An optional payload of key/value pairs to include with the event.',
  ),
}).configure({ ref: 'SendEventRequest' })

export type SendEventRequest = typeof SendEventRequestSchema.infer

export const SendEventResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'event?': type('string').describe('The name of the event that was sent.'),
}).configure({ ref: 'SendEventResponse' })

export type SendEventResponse = typeof SendEventResponseSchema.infer

export const WebhookEventBounceSchema = type({
  diagnosticCode: type('string[]').describe(
    'Array of SMTP diagnostic responses from the receiving server, one entry per recipient (e.g., `smtp; 550 5.1.1 user unknown`).',
  ),
  message: type('string').describe('Detailed bounce message describing why the email bounced.'),
  subType: type(
    "'Undetermined' | 'General' | 'NoEmail' | 'MailboxFull' | 'MessageTooLarge' | 'ContentRejected' | 'AttachmentRejected'",
  ).describe('Bounce sub-type.'),
  type: type("'Undetermined' | 'Transient' | 'Permanent'").describe('Bounce type.'),
}).configure({ ref: 'WebhookEventBounce' })

export type WebhookEventBounce = typeof WebhookEventBounceSchema.infer

export const WebhookEventClickSchema = type({
  ipAddress: type('string').describe('IP address of the user who clicked the link.'),
  link: type('string').describe('The URL that was clicked.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the click occurred.'),
  userAgent: type('string').describe('User agent string of the browser that clicked the link.'),
}).configure({ ref: 'WebhookEventClick' })

export type WebhookEventClick = typeof WebhookEventClickSchema.infer

export const WebhookEventFailedSchema = type({
  reason: type('string').describe('Reason for the email failure (e.g., `reached_daily_quota`).'),
}).configure({ ref: 'WebhookEventFailed' })

export type WebhookEventFailed = typeof WebhookEventFailedSchema.infer

export const WebhookEventSuppressedSchema = type({
  diagnosticCode: type('string[]').describe(
    'Array of SMTP diagnostic responses from the receiving server, one entry per recipient.',
  ),
  message: type('string').describe(
    'Detailed suppression message describing why the email was suppressed.',
  ),
  reason: type("'previous_bounce' | 'previous_complaint'").describe(
    'Reason the address is suppressed.',
  ),
  type: type("'Suppressed' | 'OnAccountSuppressionList'").describe('Suppression type.'),
}).configure({ ref: 'WebhookEventSuppressed' })

export type WebhookEventSuppressed = typeof WebhookEventSuppressedSchema.infer

export const WebhookEventAttachmentSchema = type({
  id: type('string').describe('Unique identifier for the attachment.'),
  'filename?': type('string').describe('The filename of the attachment.'),
  'content_type?': type('string').describe('The MIME type of the attachment.'),
  'content_disposition?': type('string').describe(
    'The content disposition (e.g., `inline` or `attachment`).',
  ),
  'content_id?': type('string').describe('Content-ID header used for referencing inline images.'),
}).configure({ ref: 'WebhookEventAttachment' })

export type WebhookEventAttachment = typeof WebhookEventAttachmentSchema.infer

export const WebhookDomainRecordSchema = type({
  record: type("'SPF' | 'DKIM' | 'Receiving MX' | 'Tracking' | 'TrackingCAA'").describe(
    'The purpose of the DNS record (SPF and DKIM for sending; Receiving MX for inbound emails; Tracking and TrackingCAA for click and open tracking).',
  ),
  name: type('string').describe('DNS record name or subdomain.'),
  value: type('string').describe('DNS record value to be set.'),
  type: type("'MX' | 'TXT' | 'CNAME' | 'CAA'").describe('DNS record type.'),
  ttl: type('string').describe('Time to live for the DNS record (e.g., `Auto`, `60`).'),
  status: type("'pending' | 'verified' | 'failed' | 'temporary_failure' | 'not_started'").describe(
    'Verification status of this specific record.',
  ),
  'priority?': type('number.integer').describe('Priority value (only applicable for MX records).'),
}).configure({ ref: 'WebhookDomainRecord' })

export type WebhookDomainRecord = typeof WebhookDomainRecordSchema.infer

export const OutboundEmailEventDataSchema = type({
  email_id: type('string').describe('Unique identifier for the email.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the email was created.'),
  from: type('string').describe(
    'Sender email address and name in the format `Name <email@domain.com>`.',
  ),
  to: type('string[]').describe('Array of impacted recipient email addresses.'),
  subject: type('string').describe('Email subject line.'),
  'broadcast_id?': type('string').describe(
    'Unique identifier for the broadcast campaign, if applicable.',
  ),
  'template_id?': type('string').describe(
    'Unique identifier for the template used, if applicable.',
  ),
  'tags?': type({ '[string]': 'string' }).describe(
    'Tag key-value pairs associated with the email.',
  ),
  'headers?': type(type({ name: 'string', value: 'string' }))
    .array()
    .describe('Custom headers included with the email (omitted when no custom headers are set).'),
}).configure({ ref: 'OutboundEmailEventData' })

export type OutboundEmailEventData = typeof OutboundEmailEventDataSchema.infer

export const EmailBouncedEventDataSchema = type(OutboundEmailEventDataSchema)
  .and(type({ bounce: WebhookEventBounceSchema }))
  .configure({ ref: 'EmailBouncedEventData' })

export type EmailBouncedEventData = typeof EmailBouncedEventDataSchema.infer

export const EmailClickedEventDataSchema = type(OutboundEmailEventDataSchema)
  .and(type({ click: WebhookEventClickSchema }))
  .configure({ ref: 'EmailClickedEventData' })

export type EmailClickedEventData = typeof EmailClickedEventDataSchema.infer

export const EmailFailedEventDataSchema = type(OutboundEmailEventDataSchema)
  .and(type({ failed: WebhookEventFailedSchema }))
  .configure({ ref: 'EmailFailedEventData' })

export type EmailFailedEventData = typeof EmailFailedEventDataSchema.infer

export const EmailSuppressedEventDataSchema = type(OutboundEmailEventDataSchema)
  .and(type({ suppressed: WebhookEventSuppressedSchema }))
  .configure({ ref: 'EmailSuppressedEventData' })

export type EmailSuppressedEventData = typeof EmailSuppressedEventDataSchema.infer

export const EmailReceivedEventDataSchema = type({
  email_id: type('string').describe('Unique identifier for the email.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the email was received.'),
  from: type('string').describe('Sender email address.'),
  to: type('string[]').describe('Array of recipient email addresses.'),
  subject: type('string').describe('Email subject line.'),
  message_id: type('string').describe('The unique message ID from the email headers.'),
  bcc: type('string[]').describe('BCC recipients.'),
  cc: type('string[]').describe('CC recipients.'),
  'received_for?': type('string[]').describe(
    "The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
  ),
  attachments: type(WebhookEventAttachmentSchema).array().describe('Array of attachment metadata.'),
}).configure({ ref: 'EmailReceivedEventData' })

export type EmailReceivedEventData = typeof EmailReceivedEventDataSchema.infer

export const ContactEventDataSchema = type({
  id: type('string').describe('Unique identifier for the contact.'),
  'audience_id?': type('string').describe(
    'Unique identifier for the audience this contact belongs to.',
  ),
  'segment_ids?': type('string[]').describe('Array of segment IDs the contact belongs to.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the contact was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the contact was last updated.'),
  email: type('string').describe("Contact's email address."),
  'first_name?': type('string | null').describe("Contact's first name."),
  'last_name?': type('string | null').describe("Contact's last name."),
  unsubscribed: type('boolean').describe(
    'Whether the contact has unsubscribed from all emails sent from your team.',
  ),
}).configure({ ref: 'ContactEventData' })

export type ContactEventData = typeof ContactEventDataSchema.infer

export const ContactTopicsEventDataSchema = type({
  email: type('string').describe("Contact's email address."),
  topics: type(
    type({
      id: type('string').describe('Unique identifier for the topic.'),
      subscription: type("'opt_in' | 'opt_out'").describe(
        'The new subscription status for this topic.',
      ),
    }),
  )
    .array()
    .describe('Topics whose subscription changed in this update.'),
}).configure({ ref: 'ContactTopicsEventData' })

export type ContactTopicsEventData = typeof ContactTopicsEventDataSchema.infer

export const DomainEventDataSchema = type({
  id: type('string').describe('Unique identifier for the domain.'),
  name: type('string').describe('The domain name (e.g., `example.com`).'),
  status: type(
    "'verified' | 'partially_verified' | 'partially_failed' | 'failed' | 'pending' | 'not_started'",
  ).describe('Aggregated verification status of the domain.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the domain was created.'),
  region: type("'us-east-1' | 'eu-west-1' | 'sa-east-1' | 'ap-northeast-1'").describe(
    'AWS region where the domain is configured.',
  ),
  records: type(WebhookDomainRecordSchema)
    .array()
    .describe('DNS records required for domain verification.'),
}).configure({ ref: 'DomainEventData' })

export type DomainEventData = typeof DomainEventDataSchema.infer

export const SuppressionEventDataSchema = type({
  id: type('string').describe('Unique identifier for the suppression.'),
  email: type('string').describe('Email address that is suppressed.'),
  origin: type("'bounce' | 'complaint' | 'manual'").describe('Origin of the suppression.'),
  source_id: type('string | null').describe(
    'Identifier of the event that caused the suppression, such as the email that bounced or complained. Null for manually added suppressions.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the suppression was created.'),
}).configure({ ref: 'SuppressionEventData' })

export type SuppressionEventData = typeof SuppressionEventDataSchema.infer

export const TopicEventDataSchema = type({
  id: type('string').describe('Unique identifier for the topic.'),
  name: type('string').describe('The name of the topic.'),
  description: type('string | null').describe('A description of the topic.'),
  default_subscription: type("'opt_in' | 'opt_out'").describe(
    'The default subscription status for the topic.',
  ),
  deleted: type('boolean').describe('Whether the topic has been deleted.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the topic was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the topic was last updated.'),
}).configure({ ref: 'TopicEventData' })

export type TopicEventData = typeof TopicEventDataSchema.infer

export const EmailSentEventSchema = type({
  type: type("'email.sent'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
}).configure({ ref: 'EmailSentEvent' })

export type EmailSentEvent = typeof EmailSentEventSchema.infer

export const EmailDeliveredEventSchema = type({
  type: type("'email.delivered'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
}).configure({ ref: 'EmailDeliveredEvent' })

export type EmailDeliveredEvent = typeof EmailDeliveredEventSchema.infer

export const EmailDeliveryDelayedEventSchema = type({
  type: type("'email.delivery_delayed'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
}).configure({ ref: 'EmailDeliveryDelayedEvent' })

export type EmailDeliveryDelayedEvent = typeof EmailDeliveryDelayedEventSchema.infer

export const EmailBouncedEventSchema = type({
  type: type("'email.bounced'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: EmailBouncedEventDataSchema,
}).configure({ ref: 'EmailBouncedEvent' })

export type EmailBouncedEvent = typeof EmailBouncedEventSchema.infer

export const EmailComplainedEventSchema = type({
  type: type("'email.complained'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
}).configure({ ref: 'EmailComplainedEvent' })

export type EmailComplainedEvent = typeof EmailComplainedEventSchema.infer

export const EmailOpenedEventSchema = type({
  type: type("'email.opened'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
}).configure({ ref: 'EmailOpenedEvent' })

export type EmailOpenedEvent = typeof EmailOpenedEventSchema.infer

export const EmailClickedEventSchema = type({
  type: type("'email.clicked'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: EmailClickedEventDataSchema,
}).configure({ ref: 'EmailClickedEvent' })

export type EmailClickedEvent = typeof EmailClickedEventSchema.infer

export const EmailFailedEventSchema = type({
  type: type("'email.failed'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: EmailFailedEventDataSchema,
}).configure({ ref: 'EmailFailedEvent' })

export type EmailFailedEvent = typeof EmailFailedEventSchema.infer

export const EmailScheduledEventSchema = type({
  type: type("'email.scheduled'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
}).configure({ ref: 'EmailScheduledEvent' })

export type EmailScheduledEvent = typeof EmailScheduledEventSchema.infer

export const EmailSuppressedEventSchema = type({
  type: type("'email.suppressed'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: EmailSuppressedEventDataSchema,
}).configure({ ref: 'EmailSuppressedEvent' })

export type EmailSuppressedEvent = typeof EmailSuppressedEventSchema.infer

export const EmailReceivedEventSchema = type({
  type: type("'email.received'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: EmailReceivedEventDataSchema,
}).configure({ ref: 'EmailReceivedEvent' })

export type EmailReceivedEvent = typeof EmailReceivedEventSchema.infer

export const ContactCreatedEventSchema = type({
  type: type("'contact.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: ContactEventDataSchema,
}).configure({ ref: 'ContactCreatedEvent' })

export type ContactCreatedEvent = typeof ContactCreatedEventSchema.infer

export const ContactUpdatedEventSchema = type({
  type: type("'contact.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: ContactEventDataSchema,
}).configure({ ref: 'ContactUpdatedEvent' })

export type ContactUpdatedEvent = typeof ContactUpdatedEventSchema.infer

export const ContactDeletedEventSchema = type({
  type: type("'contact.deleted'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: ContactEventDataSchema,
}).configure({ ref: 'ContactDeletedEvent' })

export type ContactDeletedEvent = typeof ContactDeletedEventSchema.infer

export const ContactTopicsUpdatedEventSchema = type({
  type: type("'contact.topics.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: ContactTopicsEventDataSchema,
}).configure({ ref: 'ContactTopicsUpdatedEvent' })

export type ContactTopicsUpdatedEvent = typeof ContactTopicsUpdatedEventSchema.infer

export const DomainCreatedEventSchema = type({
  type: type("'domain.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: DomainEventDataSchema,
}).configure({ ref: 'DomainCreatedEvent' })

export type DomainCreatedEvent = typeof DomainCreatedEventSchema.infer

export const DomainUpdatedEventSchema = type({
  type: type("'domain.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: DomainEventDataSchema,
}).configure({ ref: 'DomainUpdatedEvent' })

export type DomainUpdatedEvent = typeof DomainUpdatedEventSchema.infer

export const DomainDeletedEventSchema = type({
  type: type("'domain.deleted'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: DomainEventDataSchema,
}).configure({ ref: 'DomainDeletedEvent' })

export type DomainDeletedEvent = typeof DomainDeletedEventSchema.infer

export const SuppressionAddedEventSchema = type({
  type: type("'suppression.added'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: SuppressionEventDataSchema,
}).configure({ ref: 'SuppressionAddedEvent' })

export type SuppressionAddedEvent = typeof SuppressionAddedEventSchema.infer

export const SuppressionRemovedEventSchema = type({
  type: type("'suppression.removed'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: SuppressionEventDataSchema,
}).configure({ ref: 'SuppressionRemovedEvent' })

export type SuppressionRemovedEvent = typeof SuppressionRemovedEventSchema.infer

export const TopicCreatedEventSchema = type({
  type: type("'topic.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: TopicEventDataSchema,
}).configure({ ref: 'TopicCreatedEvent' })

export type TopicCreatedEvent = typeof TopicCreatedEventSchema.infer

export const TopicUpdatedEventSchema = type({
  type: type("'topic.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: TopicEventDataSchema,
}).configure({ ref: 'TopicUpdatedEvent' })

export type TopicUpdatedEvent = typeof TopicUpdatedEventSchema.infer

export const TopicDeletedEventSchema = type({
  type: type("'topic.deleted'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: TopicEventDataSchema,
}).configure({ ref: 'TopicDeletedEvent' })

export type TopicDeletedEvent = typeof TopicDeletedEventSchema.infer

export const CreateSuppressionOptionsSchema = type({
  email: type('string').describe('Email address to suppress.'),
}).configure({ ref: 'CreateSuppressionOptions' })

export type CreateSuppressionOptions = typeof CreateSuppressionOptionsSchema.infer

export const CreateSuppressionResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the created suppression.'),
}).configure({ ref: 'CreateSuppressionResponseSuccess' })

export type CreateSuppressionResponseSuccess = typeof CreateSuppressionResponseSuccessSchema.infer

export const BatchAddSuppressionsOptionsSchema = type({
  emails: type('string[]')
    .and(type('1 <= unknown[] <= 100'))
    .describe('Email addresses to suppress.'),
}).configure({ ref: 'BatchAddSuppressionsOptions' })

export type BatchAddSuppressionsOptions = typeof BatchAddSuppressionsOptionsSchema.infer

export const BatchAddSuppressionsResponseSuccessSchema = type({
  'data?': type(
    type({
      'object?': type('string').describe('Type of the object.'),
      'id?': type('string').describe('Unique identifier for the suppression.'),
    }),
  )
    .array()
    .describe('Array containing the created suppressions.'),
}).configure({ ref: 'BatchAddSuppressionsResponseSuccess' })

export type BatchAddSuppressionsResponseSuccess =
  typeof BatchAddSuppressionsResponseSuccessSchema.infer

export const BatchRemoveSuppressionsOptionsSchema = type({
  'emails?': type('string[]')
    .and(type('1 <= unknown[] <= 100'))
    .describe('Email addresses to remove from the suppression list.'),
  'ids?': type('string[]')
    .and(type('1 <= unknown[] <= 100'))
    .describe('Suppression IDs to remove from the suppression list.'),
})
  .describe('Provide either `emails` or `ids`, but not both.')
  .configure({ ref: 'BatchRemoveSuppressionsOptions' })

export type BatchRemoveSuppressionsOptions = typeof BatchRemoveSuppressionsOptionsSchema.infer

export const BatchRemoveSuppressionsResponseSuccessSchema = type({
  'data?': type(
    type({
      'object?': type('string').describe('Type of the object.'),
      'id?': type('string').describe('Unique identifier for the suppression.'),
      'deleted?': type('boolean').describe(
        'Indicates whether the suppression was successfully deleted.',
      ),
    }),
  )
    .array()
    .describe('Array containing the removed suppressions.'),
}).configure({ ref: 'BatchRemoveSuppressionsResponseSuccess' })

export type BatchRemoveSuppressionsResponseSuccess =
  typeof BatchRemoveSuppressionsResponseSuccessSchema.infer

export const RemoveSuppressionResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the removed suppression.'),
  'deleted?': type('boolean').describe(
    'Indicates whether the suppression was successfully deleted.',
  ),
}).configure({ ref: 'RemoveSuppressionResponseSuccess' })

export type RemoveSuppressionResponseSuccess = typeof RemoveSuppressionResponseSuccessSchema.infer

export const GetSuppressionResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the suppression.'),
  'email?': type('string').describe('Email address that is suppressed.'),
  'origin?': type("'bounce' | 'complaint' | 'manual'").describe('Origin of the suppression.'),
  'source_id?': type('string | null').describe(
    'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
  ),
  'created_at?': type('string').describe('Timestamp indicating when the suppression was created.'),
}).configure({ ref: 'GetSuppressionResponseSuccess' })

export type GetSuppressionResponseSuccess = typeof GetSuppressionResponseSuccessSchema.infer

export const ListSuppressionsResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(
    type({
      'id?': type('string').describe('Unique identifier for the suppression.'),
      'email?': type('string').describe('Email address that is suppressed.'),
      'origin?': type("'bounce' | 'complaint' | 'manual'").describe('Origin of the suppression.'),
      'source_id?': type('string | null').describe(
        'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
      ),
      'created_at?': type('string').describe(
        'Timestamp indicating when the suppression was created.',
      ),
    }),
  )
    .array()
    .describe('Array containing suppression information.'),
}).configure({ ref: 'ListSuppressionsResponseSuccess' })

export type ListSuppressionsResponseSuccess = typeof ListSuppressionsResponseSuccessSchema.infer

export const InboxSchema = type({
  object: type('string').describe('The object type. Always `inbox`.'),
  id: type('string.uuid').describe('The ID of the inbox.'),
  name: type('string').describe(
    'Internal name for the inbox. Recipients do not see it. Falls back to the inbox email address.',
  ),
  email_address: type('string').describe('The address of the inbox.'),
  domain_id: type('string.uuid').describe('The ID of the domain that owns the address.'),
  receiving_address: type('string | null').describe(
    'The address to forward mail to when forwarding is enabled. `null` otherwise.',
  ),
  from_name: type('string | null').describe(
    'The name recipients see when mail is sent from this inbox. `null` when not set.',
  ),
  unread: type('number.integer').describe('The number of unread threads in the Inbox folder.'),
  drafts: type('number.integer').describe('The number of unsent drafts.'),
  last_received: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the inbox was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the inbox was last updated.'),
}).configure({ ref: 'Inbox' })

export type Inbox = typeof InboxSchema.infer

export const CreateInboxOptionsSchema = type({
  email_address: type('string').describe(
    'The inbox email address on one of your domains. The API trims and lowercases it. The part before the `@` is at most 64 characters and contains only letters, numbers, and `. _ % -`. A `+` returns a 422. It cannot start or end with a dot or contain two dots in a row.',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'Internal name for the inbox. Recipients do not see it. Max 64 characters. Defaults to `email_address`.',
    ),
  'from_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 78 || ctx.mustBe('at most 78 characters'))
    .describe(
      'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string leaves it unset.',
    ),
  'forwarding?': type('boolean').describe(
    'When `true`, Resend provisions a receiving address so you can receive mail without adding an MX record. The address is returned in `receiving_address`.',
  ),
}).configure({ ref: 'CreateInboxOptions' })

export type CreateInboxOptions = typeof CreateInboxOptionsSchema.infer

export const CreateInboxResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  id: type('string.uuid').describe('The ID of the inbox.'),
}).configure({ ref: 'CreateInboxResponseSuccess' })

export type CreateInboxResponseSuccess = typeof CreateInboxResponseSuccessSchema.infer

export const GetInboxResponseSuccessSchema = InboxSchema

export type GetInboxResponseSuccess = typeof GetInboxResponseSuccessSchema.infer

export const ListInboxesResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  has_more: type('boolean').describe('Indicates if there are more results available.'),
  data: type(
    type({
      id: type('string.uuid').describe('The ID of the inbox.'),
      name: type('string | null').describe(
        'Internal name for the inbox. Recipients do not see it.',
      ),
      email_address: type('string').describe('The address of the inbox.'),
      from_name: type('string | null').describe(
        'The name recipients see when mail is sent from this inbox. `null` when not set.',
      ),
      unread: type('number.integer').describe('The number of unread threads in the Inbox folder.'),
      last_received: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
        ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO 8601 timestamp when the inbox was created.'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO 8601 timestamp when the inbox was last updated.'),
    }),
  )
    .array()
    .describe('Array containing inbox information.'),
}).configure({ ref: 'ListInboxesResponseSuccess' })

export type ListInboxesResponseSuccess = typeof ListInboxesResponseSuccessSchema.infer

export const UpdateInboxOptionsSchema = type('unknown | unknown')
  .describe('Provide at least one of `name` or `from_name`.')
  .configure({ ref: 'UpdateInboxOptions' })

export type UpdateInboxOptions = typeof UpdateInboxOptionsSchema.infer

export const UpdateInboxResponseSuccessSchema = type({
  object: type('string').describe('The object type.'),
  id: type('string.uuid').describe('The ID of the inbox.'),
}).configure({ ref: 'UpdateInboxResponseSuccess' })

export type UpdateInboxResponseSuccess = typeof UpdateInboxResponseSuccessSchema.infer

export const RemoveInboxResponseSuccessSchema = type({
  object: type('string').describe('The object type.'),
  id: type('string.uuid').describe('The ID of the inbox.'),
  deleted: type('boolean').describe('Indicates whether the inbox was successfully deleted.'),
}).configure({ ref: 'RemoveInboxResponseSuccess' })

export type RemoveInboxResponseSuccess = typeof RemoveInboxResponseSuccessSchema.infer

export const InboxAgentSchema = type({
  object: type('string').describe('The object type. Always `inbox_agent`.'),
  instructions: type('string | null').describe(
    'Instructions the agent follows when it handles the threads of the inbox. Null when no instructions are set.',
  ),
  tone: type(
    "'concise_professional' | 'concise_casual' | 'expanded_professional' | 'expanded_casual' | null",
  ).describe('The tone the agent writes in. Null when no tone is set.'),
  actions: type(
    "'draft_reply' | 'forward_thread' | 'add_labels' | 'assign_thread' | 'mark_as_spam' | 'archive' | 'move_to_trash'",
  )
    .array()
    .describe(
      'The actions the agent can take, in the order of the enum. Empty when no actions are enabled.',
    ),
}).configure({ ref: 'InboxAgent' })

export type InboxAgent = typeof InboxAgentSchema.infer

export const GetInboxAgentResponseSuccessSchema = InboxAgentSchema

export type GetInboxAgentResponseSuccess = typeof GetInboxAgentResponseSuccessSchema.infer

export const UpdateInboxAgentOptionsSchema = type('unknown | unknown | unknown')
  .describe(
    'At least one of `instructions`, `tone`, or `actions` must be provided. Omitted fields keep their current value.',
  )
  .configure({ ref: 'UpdateInboxAgentOptions' })

export type UpdateInboxAgentOptions = typeof UpdateInboxAgentOptionsSchema.infer

export const UpdateInboxAgentResponseSuccessSchema = type({
  object: type('string').describe('The object type. Always `inbox_agent`.'),
  id: type('string.uuid').describe('The ID of the inbox agent.'),
}).configure({ ref: 'UpdateInboxAgentResponseSuccess' })

export type UpdateInboxAgentResponseSuccess = typeof UpdateInboxAgentResponseSuccessSchema.infer

export const InboxLabelSchema = type({
  id: type('string.uuid').describe('The ID of the label.'),
  name: type('string').describe('The name of the label.'),
  color: type('string')
    .and(/^#[0-9A-Fa-f]{6}$/)
    .describe('The color of the label, as a `#RRGGBB` hex color in uppercase.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the label was created.'),
}).configure({ ref: 'InboxLabel' })

export type InboxLabel = typeof InboxLabelSchema.infer

export const ListInboxLabelsResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  data: type(InboxLabelSchema).array().describe('The labels on the inbox, oldest first.'),
}).configure({ ref: 'ListInboxLabelsResponseSuccess' })

export type ListInboxLabelsResponseSuccess = typeof ListInboxLabelsResponseSuccessSchema.infer

export const CreateInboxLabelOptionsSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
    ),
  'color?': type('string')
    .and(/^#[0-9A-Fa-f]{6}$/)
    .describe(
      'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
    ),
}).configure({ ref: 'CreateInboxLabelOptions' })

export type CreateInboxLabelOptions = typeof CreateInboxLabelOptionsSchema.infer

export const CreateInboxLabelResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  id: type('string.uuid').describe('The ID of the label.'),
}).configure({ ref: 'CreateInboxLabelResponseSuccess' })

export type CreateInboxLabelResponseSuccess = typeof CreateInboxLabelResponseSuccessSchema.infer

export const UpdateInboxLabelOptionsSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
    ),
  'color?': type('string')
    .and(/^#[0-9A-Fa-f]{6}$/)
    .describe('A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.'),
}).configure({ ref: 'UpdateInboxLabelOptions' })

export type UpdateInboxLabelOptions = typeof UpdateInboxLabelOptionsSchema.infer

export const UpdateInboxLabelResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  id: type('string.uuid').describe('The ID of the updated label.'),
}).configure({ ref: 'UpdateInboxLabelResponseSuccess' })

export type UpdateInboxLabelResponseSuccess = typeof UpdateInboxLabelResponseSuccessSchema.infer

export const RemoveInboxLabelResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  id: type('string.uuid').describe('The ID of the removed label.'),
  deleted: type('boolean').describe('Indicates whether the label was deleted.'),
}).configure({ ref: 'RemoveInboxLabelResponseSuccess' })

export type RemoveInboxLabelResponseSuccess = typeof RemoveInboxLabelResponseSuccessSchema.infer

export const InboxThreadLabelSchema = type({
  id: type('string.uuid').describe('The ID of the label.'),
  name: type('string').describe('The name of the label.'),
  color: type('string')
    .and(/^#[0-9A-Fa-f]{6}$/)
    .describe('The color of the label, as a `#RRGGBB` hex color in uppercase.'),
}).configure({ ref: 'InboxThreadLabel' })

export type InboxThreadLabel = typeof InboxThreadLabelSchema.infer

export const InboxThreadSchema = type({
  id: type('string.uuid').describe('The ID of the thread.'),
  subject: type('string | null').describe('The subject of the thread.'),
  from: type('string | null').describe('The sender email address. Can include the display name.'),
  to: type('string[]').describe(
    'The recipients of the most recent email. For a received email, these are the addresses it was delivered to, not the full `To` header.',
  ),
  cc: type('string[]').describe('The CC recipients of the most recent email.'),
  bcc: type('string[]').describe(
    'The BCC recipients of the most recent email. Always empty for a received email.',
  ),
  labels: type(InboxThreadLabelSchema).array().describe('The labels attached to the thread.'),
  email_count: type('number.integer').describe('The number of emails in the thread.'),
  has_attachment: type('boolean').describe(
    'Whether the most recent email in the thread has an attachment.',
  ),
  has_draft: type('boolean').describe('Whether the thread has an unsent draft.'),
  read: type('boolean').describe('True only when every email in the thread is read.'),
  received_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the thread was last active.'),
  folder: type("'inbox' | 'archive' | 'spam' | 'sent' | 'trash'").describe(
    'The folder the thread is in. Every thread is in exactly one folder. `inbox` holds threads with at least one received email. `archive` and `spam` hold threads moved there. `trash` holds threads scheduled for deletion in 30 days. `sent` holds threads whose emails are all outbound, and is assigned automatically.',
  ),
})
  .describe("A thread as it appears in the list of an inbox's threads.")
  .configure({ ref: 'InboxThread' })

export type InboxThread = typeof InboxThreadSchema.infer

export const InboxThreadSearchResultSchema = type(InboxThreadSchema)
  .and(
    type({
      matched_email_id: type('string.uuid | null').describe(
        'The ID of the email in the thread that matched the search. When `query` has words or phrases, it is the most relevant match. Otherwise, it is the newest. It is the same `id` that the list thread emails endpoint returns, so use it as `email_id` with the get, reply and forward endpoints. Null when the search index returns no matched email for the thread.',
      ),
    }),
  )
  .configure({ ref: 'InboxThreadSearchResult' })

export type InboxThreadSearchResult = typeof InboxThreadSearchResultSchema.infer

export const InboxThreadSummarySchema = type({
  object: type('string').describe('The object type.'),
  id: type('string.uuid').describe('The ID of the thread.'),
  subject: type('string | null').describe('The subject of the thread.'),
  folder: type("'inbox' | 'archive' | 'spam' | 'sent' | 'trash'").describe(
    'The folder the thread is in.',
  ),
  labels: type(InboxThreadLabelSchema).array().describe('The labels attached to the thread.'),
  read: type('boolean').describe('True only when every email in the thread is read.'),
})
  .describe('The summary of a single thread.')
  .configure({ ref: 'InboxThreadSummary' })

export type InboxThreadSummary = typeof InboxThreadSummarySchema.infer

export const ListInboxThreadsResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  has_more: type('boolean').describe('Indicates if there are more results available.'),
  data: type(InboxThreadSchema)
    .array()
    .describe('The matching threads, most recently active first.'),
}).configure({ ref: 'ListInboxThreadsResponseSuccess' })

export type ListInboxThreadsResponseSuccess = typeof ListInboxThreadsResponseSuccessSchema.infer

export const SearchInboxThreadsResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  has_more: type('boolean').describe('Indicates if there are more results available.'),
  data: type(InboxThreadSearchResultSchema)
    .array()
    .describe('The matching threads, most recently active first.'),
}).configure({ ref: 'SearchInboxThreadsResponseSuccess' })

export type SearchInboxThreadsResponseSuccess = typeof SearchInboxThreadsResponseSuccessSchema.infer

export const GetInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type GetInboxThreadResponseSuccess = typeof GetInboxThreadResponseSuccessSchema.infer

export const UpdateInboxThreadOptionsSchema = type('unknown | unknown')
  .describe(
    'At least one of `read` or `folder` is required. Use the thread labels endpoints to change labels.',
  )
  .configure({ ref: 'UpdateInboxThreadOptions' })

export type UpdateInboxThreadOptions = typeof UpdateInboxThreadOptionsSchema.infer

export const UpdateInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type UpdateInboxThreadResponseSuccess = typeof UpdateInboxThreadResponseSuccessSchema.infer

export const AddInboxThreadLabelsOptionsSchema = type({
  labels: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 10'))
    .describe(
      'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
    ),
}).configure({ ref: 'AddInboxThreadLabelsOptions' })

export type AddInboxThreadLabelsOptions = typeof AddInboxThreadLabelsOptionsSchema.infer

export const SetInboxThreadLabelsOptionsSchema = type({
  labels: type('string.uuid[]')
    .and(type('unknown[] <= 100'))
    .describe(
      'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
    ),
}).configure({ ref: 'SetInboxThreadLabelsOptions' })

export type SetInboxThreadLabelsOptions = typeof SetInboxThreadLabelsOptionsSchema.infer

export const InboxThreadLabelListSchema = type({
  object: type('string').describe('Type of the response object.'),
  data: type(InboxThreadLabelSchema)
    .array()
    .describe('Every label on the thread after the change.'),
}).configure({ ref: 'InboxThreadLabelList' })

export type InboxThreadLabelList = typeof InboxThreadLabelListSchema.infer

export const AddInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type AddInboxThreadLabelsResponseSuccess =
  typeof AddInboxThreadLabelsResponseSuccessSchema.infer

export const SetInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type SetInboxThreadLabelsResponseSuccess =
  typeof SetInboxThreadLabelsResponseSuccessSchema.infer

export const RemoveInboxThreadLabelResponseSuccessSchema = InboxThreadLabelListSchema

export type RemoveInboxThreadLabelResponseSuccess =
  typeof RemoveInboxThreadLabelResponseSuccessSchema.infer

export const RemoveInboxThreadResponseSuccessSchema = type({
  object: type('string').describe('The object type.'),
  id: type('string.uuid').describe('The ID of the thread.'),
  deleted: type('boolean').describe(
    'True when this call moved the thread to `trash`. False when the thread was already there.',
  ),
}).configure({ ref: 'RemoveInboxThreadResponseSuccess' })

export type RemoveInboxThreadResponseSuccess = typeof RemoveInboxThreadResponseSuccessSchema.infer

export const InboxThreadEmailAttachmentSchema = type({
  id: type('string').describe('The ID of the attachment.'),
  filename: type('string | null').describe('The filename of the attachment.'),
  size: type('number.integer | null').describe('The size of the attachment in bytes.'),
}).configure({ ref: 'InboxThreadEmailAttachment' })

export type InboxThreadEmailAttachment = typeof InboxThreadEmailAttachmentSchema.infer

export const InboxThreadEmailSchema = type({
  id: type('string.uuid').describe('The ID of the message.'),
  direction: type("'inbound' | 'outbound'").describe(
    'Whether the inbox received the message (`inbound`) or sent it (`outbound`). A message the inbox sent to itself is `inbound`, so a reply to it goes to its sender.',
  ),
  from: type('string').describe(
    'Sender email address. Includes the display name when the sender has one, in the format "Name <sender@domain.com>".',
  ),
  to: type('string[]').describe(
    'The recipients of the message. For a received message, these are the addresses it was delivered to, not the full `To` header.',
  ),
  cc: type('string[]').describe('The CC recipients of the message.'),
  bcc: type('string[]').describe(
    'The BCC recipients of the message. Always empty for a received message.',
  ),
  reply_to: type('string[]').describe('The Reply-To addresses of the message.'),
  subject: type('string | null').describe('The subject of the message.'),
  message_id: type('string | null').describe('The Message-ID header of the message.'),
  html: type('string | null').describe('The HTML body.'),
  text: type('string | null').describe('The plain-text body.'),
  attachments: type(InboxThreadEmailAttachmentSchema)
    .array()
    .describe('The attachments of the message.'),
  read: type('boolean').describe('Whether the message has been read.'),
  received_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the inbox received the message, or when the inbox sent it.'),
}).configure({ ref: 'InboxThreadEmail' })

export type InboxThreadEmail = typeof InboxThreadEmailSchema.infer

export const ListInboxThreadEmailsResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  has_more: type('boolean').describe('Indicates if there are more results available.'),
  data: type(InboxThreadEmailSchema)
    .array()
    .describe('The messages of the thread on this page, oldest first.'),
}).configure({ ref: 'ListInboxThreadEmailsResponseSuccess' })

export type ListInboxThreadEmailsResponseSuccess =
  typeof ListInboxThreadEmailsResponseSuccessSchema.infer

export const GetInboxThreadEmailResponseSuccessSchema = InboxThreadEmailSchema

export type GetInboxThreadEmailResponseSuccess =
  typeof GetInboxThreadEmailResponseSuccessSchema.infer

export const ReplyInboxThreadEmailOptionsSchema = type('unknown | unknown')
  .describe('At least one of `html` or `text` must contain more than whitespace.')
  .configure({ ref: 'ReplyInboxThreadEmailOptions' })

export type ReplyInboxThreadEmailOptions = typeof ReplyInboxThreadEmailOptionsSchema.infer

export const ReplyInboxThreadEmailResponseSuccessSchema = type({
  id: type('string.uuid').describe('The ID of the sent email. Use it with the emails endpoints.'),
}).configure({ ref: 'ReplyInboxThreadEmailResponseSuccess' })

export type ReplyInboxThreadEmailResponseSuccess =
  typeof ReplyInboxThreadEmailResponseSuccessSchema.infer

export const ForwardInboxThreadEmailOptionsSchema = type({
  to: type('string')
    .or(type('string[]').and(type('1 <= unknown[] <= 50')))
    .describe(
      'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
    ),
  'cc?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
    .or('null')
    .describe(
      'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
    ),
  'bcc?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
    .or('null')
    .describe(
      'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
    ),
  'html?': type('string').describe('An HTML note sent above the quoted original.'),
  'text?': type('string').describe('A plain-text note sent above the quoted original.'),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
    ),
  'attachments?': type(type(AttachmentSchema).array())
    .or('null')
    .describe(
      'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
    ),
  'headers?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
    ),
}).configure({ ref: 'ForwardInboxThreadEmailOptions' })

export type ForwardInboxThreadEmailOptions = typeof ForwardInboxThreadEmailOptionsSchema.infer

export const ForwardInboxThreadEmailResponseSuccessSchema = type({
  id: type('string.uuid').describe('The ID of the sent email. Use it with the emails endpoints.'),
}).configure({ ref: 'ForwardInboxThreadEmailResponseSuccess' })

export type ForwardInboxThreadEmailResponseSuccess =
  typeof ForwardInboxThreadEmailResponseSuccessSchema.infer

export const InboxDraftAttachmentInputSchema = type({
  'content?': type('string').describe(
    'The content of the file, encoded in base64. It cannot be empty. Required without `path`.',
  ),
  'path?': type('string').describe(
    'A URL to download the file from, starting with `http` or `https`. Required without `content`. A file that cannot be downloaded returns a 422, and so does a request whose downloads take more than 20 seconds together.',
  ),
  filename: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The filename of the attachment. A blocked file type returns a 422.'),
  'content_type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The MIME type of the attachment. It must be a valid MIME type, such as `application/pdf`, or the request returns a 422. Required with `content`. With `path`, it defaults to the content type of the downloaded file.',
    ),
})
  .describe(
    'A file to store on a draft. Send either `content` or a `path` URL. Unlike `POST /emails` attachments, a `path` file is downloaded when the request is made, not when the draft is sent, and a draft attachment cannot use `content_id`. When both `content` and `path` are sent, `path` is ignored.',
  )
  .configure({ ref: 'InboxDraftAttachmentInput' })

export type InboxDraftAttachmentInput = typeof InboxDraftAttachmentInputSchema.infer

export const InboxDraftAttachmentSchema = type({
  id: type('string.uuid').describe('The ID of the attachment.'),
  filename: type('string').describe('The filename of the attachment.'),
  content_type: type('string').describe('The MIME type of the attachment.'),
  size: type('number.integer').describe('The size of the attachment in bytes.'),
})
  .describe('A file stored on a draft.')
  .configure({ ref: 'InboxDraftAttachment' })

export type InboxDraftAttachment = typeof InboxDraftAttachmentSchema.infer

export const InboxDraftSchema = type({
  object: type('string').describe('The object type.'),
  id: type('string.uuid').describe('The ID of the draft.'),
  type: type("'standalone' | 'reply'").describe(
    '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
  ),
  to: type('string[] | null').describe(
    'The recipients. `null` or empty when no recipients are set.',
  ),
  cc: type('string[]').describe('The CC recipients.'),
  bcc: type('string[]').describe('The BCC recipients.'),
  subject: type('string | null').describe('The subject.'),
  html: type('string | null').describe('The HTML body.'),
  text: type('string | null').describe(
    'The plain text body. A reply draft created without a body has an empty string.',
  ),
  thread_id: type('string.uuid | null').describe(
    'The Thread ID when the draft is a reply. `null` otherwise.',
  ),
  reply_to_email_id: type('string.uuid | null').describe(
    'The Email ID the draft replies to. `null` otherwise.',
  ),
  email_id: type('string.uuid | null').describe(
    'The ID of the outbound email queued when the draft was sent. `null` until the draft is sent.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the draft was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the draft was last saved.'),
  attachments: type(InboxDraftAttachmentSchema).array().describe('The files stored on the draft.'),
}).configure({ ref: 'InboxDraft' })

export type InboxDraft = typeof InboxDraftSchema.infer

export const InboxDraftListItemSchema = type({
  id: type('string.uuid').describe('The ID of the draft.'),
  type: type("'standalone' | 'reply'").describe(
    '`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
  ),
  to: type('string[] | null').describe(
    'The recipients. `null` or empty when no recipients are set.',
  ),
  cc: type('string[]').describe('The CC recipients.'),
  bcc: type('string[]').describe('The BCC recipients.'),
  subject: type('string | null').describe('The subject.'),
  snippet: type('string | null').describe('A short preview of the body.'),
  thread_id: type('string.uuid | null').describe(
    'The Thread ID when the draft is a reply. `null` otherwise.',
  ),
  reply_to_email_id: type('string.uuid | null').describe(
    'The Email ID the draft replies to. `null` otherwise.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the draft was last saved.'),
  attachments: type(InboxDraftAttachmentSchema).array().describe('The files stored on the draft.'),
}).configure({ ref: 'InboxDraftListItem' })

export type InboxDraftListItem = typeof InboxDraftListItemSchema.infer

export const ListInboxDraftsResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  has_more: type('boolean').describe('Indicates if there are more results available.'),
  data: type(InboxDraftListItemSchema)
    .array()
    .describe('The unsent drafts on this page, most recently updated first.'),
}).configure({ ref: 'ListInboxDraftsResponseSuccess' })

export type ListInboxDraftsResponseSuccess = typeof ListInboxDraftsResponseSuccessSchema.infer

export const CreateInboxDraftOptionsSchema = type({
  'to?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
    .or('null')
    .describe(
      'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
    ),
  'cc?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
    .or('null')
    .describe(
      'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
    ),
  'bcc?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
    .or('null')
    .describe(
      'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
    ),
  'subject?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
  )
    .or('null')
    .describe(
      'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
    ),
  'html?': type('string | null').describe('The HTML body.'),
  'text?': type('string | null').describe('The plain text body.'),
  'attachments?': type(type(InboxDraftAttachmentInputSchema).array())
    .or('null')
    .describe(
      'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422.',
    ),
  'thread_id?': type('string.uuid').describe(
    'The Thread ID to reply in. Must be sent with `reply_to_email_id`.',
  ),
  'reply_to_email_id?': type('string.uuid').describe(
    'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
  ),
})
  .describe(
    'At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. `thread_id` and `reply_to_email_id` must be sent together or not at all.',
  )
  .configure({ ref: 'CreateInboxDraftOptions' })

export type CreateInboxDraftOptions = typeof CreateInboxDraftOptionsSchema.infer

export const CreateInboxDraftResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  id: type('string.uuid').describe('The ID of the draft.'),
}).configure({ ref: 'CreateInboxDraftResponseSuccess' })

export type CreateInboxDraftResponseSuccess = typeof CreateInboxDraftResponseSuccessSchema.infer

export const GetInboxDraftResponseSuccessSchema = InboxDraftSchema

export type GetInboxDraftResponseSuccess = typeof GetInboxDraftResponseSuccessSchema.infer

export const UpdateInboxDraftOptionsSchema = type(
  'unknown | unknown | unknown | unknown | unknown | unknown | unknown',
)
  .describe(
    'Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Omitted fields are left unchanged. Setting `text` or `html` replaces the whole body, so the body part you omit becomes `null`. The merged draft must contain at least one non-empty field, and its combined recipients cannot exceed 50.',
  )
  .configure({ ref: 'UpdateInboxDraftOptions' })

export type UpdateInboxDraftOptions = typeof UpdateInboxDraftOptionsSchema.infer

export const UpdateInboxDraftResponseSuccessSchema = type({
  object: type('string').describe('The object type. Always `inbox_draft`.'),
  id: type('string.uuid').describe('The ID of the draft.'),
}).configure({ ref: 'UpdateInboxDraftResponseSuccess' })

export type UpdateInboxDraftResponseSuccess = typeof UpdateInboxDraftResponseSuccessSchema.infer

export const RemoveInboxDraftResponseSuccessSchema = type({
  object: type('string').describe('The object type.'),
  id: type('string.uuid').describe('The ID of the draft.'),
  deleted: type('true').describe('Indicates whether the draft was successfully deleted.'),
}).configure({ ref: 'RemoveInboxDraftResponseSuccess' })

export type RemoveInboxDraftResponseSuccess = typeof RemoveInboxDraftResponseSuccessSchema.infer

export const SendInboxDraftOptionsSchema = type({
  'headers?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
    ),
}).configure({ ref: 'SendInboxDraftOptions' })

export type SendInboxDraftOptions = typeof SendInboxDraftOptionsSchema.infer

export const SendInboxDraftResponseSuccessSchema = type({
  id: type('string.uuid').describe('The ID of the sent email. Use it with the emails endpoints.'),
}).configure({ ref: 'SendInboxDraftResponseSuccess' })

export type SendInboxDraftResponseSuccess = typeof SendInboxDraftResponseSuccessSchema.infer

export const InboxEventSourceSchema = type("'api' | 'dashboard' | 'agent' | 'system'")
  .describe('What made the change.')
  .configure({ ref: 'InboxEventSource' })

export type InboxEventSource = typeof InboxEventSourceSchema.infer

export const InboxEventEmailAttachmentSchema = type({
  id: type('string').describe('The ID of the attachment.'),
  filename: type('string | null').describe('The filename of the attachment.'),
  size: type('number.integer | null').describe('The size of the attachment in bytes.'),
})
  .describe('An attachment on an email in an inbox webhook event.')
  .configure({ ref: 'InboxEventEmailAttachment' })

export type InboxEventEmailAttachment = typeof InboxEventEmailAttachmentSchema.infer

export const InboxEventEmailSchema = type({
  id: type('string.uuid').describe('The ID of the email.'),
  direction: type("'inbound' | 'outbound'").describe(
    'Whether the email was received by the inbox or sent from it.',
  ),
  from: type('string').describe('The sender, as an address or as `Name <address>`.'),
  to: type('string[]').describe('The recipients of the email.'),
  cc: type('string[]').describe('The CC recipients of the email.'),
  bcc: type('string[]').describe('The BCC recipients of the email.'),
  reply_to: type('string[]').describe('The Reply-To addresses.'),
  subject: type('string | null').describe('The subject of the email.'),
  message_id: type('string | null').describe('The Message-ID header of the email.'),
  attachments: type(InboxEventEmailAttachmentSchema)
    .array()
    .describe('The attachments on the email.'),
  read: type('boolean').describe('Whether the email has been read.'),
  received_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the email arrived or was sent.'),
})
  .describe('The email carried by an inbox webhook event. It has no `html` or `text`.')
  .configure({ ref: 'InboxEventEmail' })

export type InboxEventEmail = typeof InboxEventEmailSchema.infer

export const InboxEventDraftSchema = type({
  object: type('string').describe('The object type. Always `inbox_draft`.'),
  id: type('string.uuid').describe('The ID of the draft.'),
  type: type("'standalone' | 'reply'").describe('`standalone` for a new conversation, or `reply`.'),
  to: type('string[] | null').describe('The recipients.'),
  cc: type('string[]').describe('The CC recipients.'),
  bcc: type('string[]').describe('The BCC recipients.'),
  subject: type('string | null').describe('The subject.'),
  thread_id: type('string.uuid | null').describe(
    'The ID of the thread when this draft is a reply. Null otherwise.',
  ),
  reply_to_email_id: type('string.uuid | null').describe(
    'The ID of the email this draft replies to. Null otherwise.',
  ),
  email_id: type('string.uuid | null').describe(
    'The ID of the queued outbound email after send. Null until then.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the draft was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the draft was last saved.'),
  attachments: type(InboxDraftAttachmentSchema).array().describe('The files stored on the draft.'),
})
  .describe('The draft carried by an inbox webhook event. It has no `html` or `text`.')
  .configure({ ref: 'InboxEventDraft' })

export type InboxEventDraft = typeof InboxEventDraftSchema.infer

export const InboxEventDataSchema = type({
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
  'inbox?': InboxSchema.describe(
    'The inbox as it is when the webhook is sent. Absent when the inbox no longer exists.',
  ),
})
  .describe('The data of an `inbox.created` or `inbox.updated` event.')
  .configure({ ref: 'InboxEventData' })

export type InboxEventData = typeof InboxEventDataSchema.infer

export const InboxDeletedEventDataSchema = type({
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
})
  .describe('The data of an `inbox.deleted` event.')
  .configure({ ref: 'InboxDeletedEventData' })

export type InboxDeletedEventData = typeof InboxDeletedEventDataSchema.infer

export const InboxThreadEmailEventDataSchema = type({
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
  thread_id: type('string.uuid').describe('The ID of the thread.'),
  email_id: type('string.uuid').describe('The ID of the email.'),
  'thread?': InboxThreadSummarySchema.describe(
    'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
  ),
  'email?': InboxEventEmailSchema.describe(
    'The email as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Thread Email. Absent when the email no longer exists.',
  ),
})
  .describe(
    'The data of an `inbox.thread.created`, `inbox.email.received` or `inbox.email.sent` event.',
  )
  .configure({ ref: 'InboxThreadEmailEventData' })

export type InboxThreadEmailEventData = typeof InboxThreadEmailEventDataSchema.infer

export const InboxThreadFolderUpdatedEventDataSchema = type({
  from: type("'inbox' | 'archive' | 'spam' | 'trash'").describe('The folder the thread was in.'),
  to: type("'inbox' | 'archive' | 'spam' | 'trash'").describe('The folder the thread moved to.'),
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
  thread_id: type('string.uuid').describe('The ID of the thread.'),
  'thread?': InboxThreadSummarySchema.describe(
    'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
  ),
})
  .describe('The data of an `inbox.thread.folder.updated` event.')
  .configure({ ref: 'InboxThreadFolderUpdatedEventData' })

export type InboxThreadFolderUpdatedEventData = typeof InboxThreadFolderUpdatedEventDataSchema.infer

export const InboxThreadAssignedEventDataSchema = type({
  assignee_email: type('string | null').describe(
    'The email of the member the thread is now assigned to.',
  ),
  assigned_by_email: type('string | null').describe(
    'The email of the member who made the assignment. Null when no member made it.',
  ),
  previous_assignee_email: type('string | null').describe(
    'The email of the member the thread was assigned to before. Null when it was unassigned.',
  ),
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
  thread_id: type('string.uuid').describe('The ID of the thread.'),
  'thread?': InboxThreadSummarySchema.describe(
    'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
  ),
})
  .describe('The data of an `inbox.thread.assigned` event.')
  .configure({ ref: 'InboxThreadAssignedEventData' })

export type InboxThreadAssignedEventData = typeof InboxThreadAssignedEventDataSchema.infer

export const InboxThreadUnassignedEventDataSchema = type({
  previous_assignee_email: type('string | null').describe(
    'The email of the member the thread was assigned to.',
  ),
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
  thread_id: type('string.uuid').describe('The ID of the thread.'),
  'thread?': InboxThreadSummarySchema.describe(
    'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
  ),
})
  .describe('The data of an `inbox.thread.unassigned` event.')
  .configure({ ref: 'InboxThreadUnassignedEventData' })

export type InboxThreadUnassignedEventData = typeof InboxThreadUnassignedEventDataSchema.infer

export const InboxThreadLabelsUpdatedEventDataSchema = type({
  added: type(InboxThreadLabelSchema).array().describe('The labels applied to the thread.'),
  removed: type(InboxThreadLabelSchema).array().describe('The labels removed from the thread.'),
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
  thread_id: type('string.uuid').describe('The ID of the thread.'),
  'thread?': InboxThreadSummarySchema.describe(
    'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
  ),
})
  .describe(
    'The data of an `inbox.thread.labels.updated` event. Adding labels fills only `added`. Removing one label fills only `removed`. Setting the labels of a thread can fill both.',
  )
  .configure({ ref: 'InboxThreadLabelsUpdatedEventData' })

export type InboxThreadLabelsUpdatedEventData = typeof InboxThreadLabelsUpdatedEventDataSchema.infer

export const InboxDraftEventDataSchema = type({
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
  'thread_id?': type('string.uuid').describe('The ID of the thread. Only on reply drafts.'),
  draft_id: type('string.uuid').describe('The ID of the draft.'),
  'thread?': InboxThreadSummarySchema.describe(
    'The thread as it is when the webhook is sent. Absent when the thread no longer exists. Only on reply drafts.',
  ),
  'draft?': InboxEventDraftSchema.describe(
    'The draft as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Draft. Absent when the draft no longer exists.',
  ),
})
  .describe(
    'The data of an `inbox.draft.created`, `inbox.draft.updated` or `inbox.draft.deleted` event.',
  )
  .configure({ ref: 'InboxDraftEventData' })

export type InboxDraftEventData = typeof InboxDraftEventDataSchema.infer

export const InboxDraftSentEventDataSchema = type({
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
  thread_id: type('string.uuid').describe('The ID of the thread.'),
  email_id: type('string.uuid').describe('The ID of the email.'),
  draft_id: type('string.uuid').describe('The ID of the draft.'),
  'thread?': InboxThreadSummarySchema.describe(
    'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
  ),
  'email?': InboxEventEmailSchema.describe(
    'The email as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Thread Email. Only when the email is already on the thread when the webhook is sent.',
  ),
  'draft?': InboxEventDraftSchema.describe(
    'The draft as it is when the webhook is sent, without `html` or `text`. Fetch the body with Retrieve Draft. Absent when the draft no longer exists.',
  ),
})
  .describe('The data of an `inbox.draft.sent` event.')
  .configure({ ref: 'InboxDraftSentEventData' })

export type InboxDraftSentEventData = typeof InboxDraftSentEventDataSchema.infer

export const InboxCreatedEventSchema = type({
  type: type("'inbox.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxEventDataSchema,
}).configure({ ref: 'InboxCreatedEvent' })

export type InboxCreatedEvent = typeof InboxCreatedEventSchema.infer

export const InboxUpdatedEventSchema = type({
  type: type("'inbox.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxEventDataSchema,
}).configure({ ref: 'InboxUpdatedEvent' })

export type InboxUpdatedEvent = typeof InboxUpdatedEventSchema.infer

export const InboxDeletedEventSchema = type({
  type: type("'inbox.deleted'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxDeletedEventDataSchema,
}).configure({ ref: 'InboxDeletedEvent' })

export type InboxDeletedEvent = typeof InboxDeletedEventSchema.infer

export const InboxThreadCreatedEventSchema = type({
  type: type("'inbox.thread.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadEmailEventDataSchema,
}).configure({ ref: 'InboxThreadCreatedEvent' })

export type InboxThreadCreatedEvent = typeof InboxThreadCreatedEventSchema.infer

export const InboxEmailReceivedEventSchema = type({
  type: type("'inbox.email.received'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadEmailEventDataSchema,
}).configure({ ref: 'InboxEmailReceivedEvent' })

export type InboxEmailReceivedEvent = typeof InboxEmailReceivedEventSchema.infer

export const InboxEmailSentEventSchema = type({
  type: type("'inbox.email.sent'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadEmailEventDataSchema,
}).configure({ ref: 'InboxEmailSentEvent' })

export type InboxEmailSentEvent = typeof InboxEmailSentEventSchema.infer

export const InboxThreadFolderUpdatedEventSchema = type({
  type: type("'inbox.thread.folder.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadFolderUpdatedEventDataSchema,
}).configure({ ref: 'InboxThreadFolderUpdatedEvent' })

export type InboxThreadFolderUpdatedEvent = typeof InboxThreadFolderUpdatedEventSchema.infer

export const InboxThreadAssignedEventSchema = type({
  type: type("'inbox.thread.assigned'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadAssignedEventDataSchema,
}).configure({ ref: 'InboxThreadAssignedEvent' })

export type InboxThreadAssignedEvent = typeof InboxThreadAssignedEventSchema.infer

export const InboxThreadUnassignedEventSchema = type({
  type: type("'inbox.thread.unassigned'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadUnassignedEventDataSchema,
}).configure({ ref: 'InboxThreadUnassignedEvent' })

export type InboxThreadUnassignedEvent = typeof InboxThreadUnassignedEventSchema.infer

export const InboxThreadLabelsUpdatedEventSchema = type({
  type: type("'inbox.thread.labels.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadLabelsUpdatedEventDataSchema,
}).configure({ ref: 'InboxThreadLabelsUpdatedEvent' })

export type InboxThreadLabelsUpdatedEvent = typeof InboxThreadLabelsUpdatedEventSchema.infer

export const InboxDraftCreatedEventSchema = type({
  type: type("'inbox.draft.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxDraftEventDataSchema,
}).configure({ ref: 'InboxDraftCreatedEvent' })

export type InboxDraftCreatedEvent = typeof InboxDraftCreatedEventSchema.infer

export const InboxDraftUpdatedEventSchema = type({
  type: type("'inbox.draft.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxDraftEventDataSchema,
}).configure({ ref: 'InboxDraftUpdatedEvent' })

export type InboxDraftUpdatedEvent = typeof InboxDraftUpdatedEventSchema.infer

export const InboxDraftSentEventSchema = type({
  type: type("'inbox.draft.sent'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxDraftSentEventDataSchema,
}).configure({ ref: 'InboxDraftSentEvent' })

export type InboxDraftSentEvent = typeof InboxDraftSentEventSchema.infer

export const InboxDraftDeletedEventSchema = type({
  type: type("'inbox.draft.deleted'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxDraftEventDataSchema,
}).configure({ ref: 'InboxDraftDeletedEvent' })

export type InboxDraftDeletedEvent = typeof InboxDraftDeletedEventSchema.infer

export const PaginationLimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 100'),
)
export const PaginationAfterParamsSchema = resolver(type('string'))
export const PaginationBeforeParamsSchema = resolver(type('string'))
export const InboxIdOrEmailAddressParamsSchema = resolver(type('string'))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
