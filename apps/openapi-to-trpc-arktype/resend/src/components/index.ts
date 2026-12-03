import { type } from 'arktype'

export const EmailTemplateInputSchema = type({
  id: type('string').describe('The id of the published email template.'),
  'variables?': type({ '[string]': 'string | number' }).describe(
    'Template variables object with key/value pairs.',
  ),
})

export type EmailTemplateInputSchema = typeof EmailTemplateInputSchema.infer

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
})

export type AttachmentSchema = typeof AttachmentSchema.infer

export const TagSchema = type({
  'name?': type('string').describe(
    'The name of the email tag. It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
  ),
  'value?': type('string').describe(
    'The value of the email tag.It can only contain ASCII letters (a–z, A–Z), numbers (0–9), underscores (_), or dashes (-). It can contain no more than 256 characters.',
  ),
})

export type TagSchema = typeof TagSchema.infer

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
})

export type SendEmailRequestSchema = typeof SendEmailRequestSchema.infer

export const SendEmailResponseSchema = type({
  'id?': type('string').describe('The ID of the sent email.'),
})

export type SendEmailResponseSchema = typeof SendEmailResponseSchema.infer

export const UpdateEmailOptionsSchema = type({
  'scheduled_at?': type('string').describe(
    'Schedule email to be sent later. The date should be in ISO 8601 format.',
  ),
})

export type UpdateEmailOptionsSchema = typeof UpdateEmailOptionsSchema.infer

export const ShareEmailOptionsSchema = type({
  'expires_in?': type('string').describe(
    'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
  ),
})

export type ShareEmailOptionsSchema = typeof ShareEmailOptionsSchema.infer

export const ShareEmailResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the email.'),
  'url?': type('string').describe('The shareable link, valid until it expires.'),
})

export type ShareEmailResponseSchema = typeof ShareEmailResponseSchema.infer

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
})

export type EmailSchema = typeof EmailSchema.infer

export const ListEmailsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(EmailSchema).array().describe('Array containing email information.'),
})

export type ListEmailsResponseSchema = typeof ListEmailsResponseSchema.infer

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

export type EmailMetricsDataRowSchema = typeof EmailMetricsDataRowSchema.infer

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
})

export type GetEmailsMetricsResponseSchema = typeof GetEmailsMetricsResponseSchema.infer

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
})

export type GetUsageResponseSuccessSchema = typeof GetUsageResponseSuccessSchema.infer

export const CreateBatchEmailsResponseSchema = type({
  'data?': type(type({ 'id?': type('string').describe('The ID of the sent email.') })).array(),
})

export type CreateBatchEmailsResponseSchema = typeof CreateBatchEmailsResponseSchema.infer

export const DomainCapabilitiesSchema = type({
  'sending?': type("'enabled' | 'disabled'").describe(
    'Enable or disable sending emails from this domain.',
  ),
  'receiving?': type("'enabled' | 'disabled'").describe(
    'Enable or disable receiving emails to this domain.',
  ),
}).describe(
  'Configure the domain capabilities for sending and receiving emails. At least one capability must be enabled.',
)

export type DomainCapabilitiesSchema = typeof DomainCapabilitiesSchema.infer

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
})

export type CreateDomainRequestSchema = typeof CreateDomainRequestSchema.infer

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
})

export type DomainRecordSchema = typeof DomainRecordSchema.infer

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
})

export type CreateDomainResponseSchema = typeof CreateDomainResponseSchema.infer

export const UpdateDomainOptionsSchema = type({
  'open_tracking?': type('boolean').describe('Track the open rate of each email.'),
  'click_tracking?': type('boolean').describe('Track clicks within the body of each HTML email.'),
  'tls?': type("'opportunistic' | 'enforced'").describe('enforced | opportunistic.'),
  'capabilities?': DomainCapabilitiesSchema,
  'tracking_subdomain?': type('string').describe(
    'The subdomain to use for click and open tracking.',
  ),
})

export type UpdateDomainOptionsSchema = typeof UpdateDomainOptionsSchema.infer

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
})

export type DomainSchema = typeof DomainSchema.infer

export const EnableForgeRequestSchema = type({
  'custom_return_path?': type('string')
    .and(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
    .describe(
      "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
    ),
})

export type EnableForgeRequestSchema = typeof EnableForgeRequestSchema.infer

export const VerifyDomainOptionsSchema = type({
  'scope?': type("'forge'[]").describe(
    'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
  ),
})

export type VerifyDomainOptionsSchema = typeof VerifyDomainOptionsSchema.infer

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
})

export type CreateDomainClaimRequestSchema = typeof CreateDomainClaimRequestSchema.infer

export const DomainClaimRecordSchema = type({
  'type?': type("'TXT'").describe('The DNS record type. Always TXT for domain claims.'),
  'name?': type('string').describe('The name of the DNS record (the domain being claimed).'),
  'value?': type('string').describe('The value of the TXT record.'),
  'ttl?': type('string').describe('The time to live for the record.'),
}).describe('The TXT record to add to your DNS to prove ownership of the claimed domain.')

export type DomainClaimRecordSchema = typeof DomainClaimRecordSchema.infer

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
})

export type DomainClaimSchema = typeof DomainClaimSchema.infer

export const VerifyDomainResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the domain.'),
})

export type VerifyDomainResponseSchema = typeof VerifyDomainResponseSchema.infer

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
})

export type ListDomainsItemSchema = typeof ListDomainsItemSchema.infer

export const ListDomainsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(ListDomainsItemSchema).array(),
})

export type ListDomainsResponseSchema = typeof ListDomainsResponseSchema.infer

export const UpdateDomainResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the updated domain.'),
  'object?': type('string').describe('The object type representing the updated domain.'),
})

export type UpdateDomainResponseSuccessSchema = typeof UpdateDomainResponseSuccessSchema.infer

export const DeleteDomainResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the domain.'),
  'deleted?': type('boolean').describe('Indicates whether the domain was deleted successfully.'),
})

export type DeleteDomainResponseSchema = typeof DeleteDomainResponseSchema.infer

export const CreateApiKeyRequestSchema = type({
  name: type('string').describe('The API key name.'),
  'permission?': type("'full_access' | 'sending_access'").describe(
    'The API key can have full access to Resend’s API or be only restricted to send emails. * full_access - Can create, delete, get, and update any resource. * sending_access - Can only send emails.',
  ),
  'domain_id?': type('string').describe(
    'Restrict an API key to send emails only from a specific domain. Only used when the permission is sending_access.',
  ),
})

export type CreateApiKeyRequestSchema = typeof CreateApiKeyRequestSchema.infer

export const CreateApiKeyResponseSchema = type({
  'id?': type('string').describe('The ID of the API key.'),
  'token?': type('string').describe('The token of the API key.'),
})

export type CreateApiKeyResponseSchema = typeof CreateApiKeyResponseSchema.infer

export const ApiKeySchema = type({
  'id?': type('string').describe('The ID of the API key.'),
  'name?': type('string').describe('The name of the API key.'),
  'created_at?': type('string').describe('The date and time the API key was created.'),
  'last_used_at?': type('string | null').describe('The date and time the API key was last used.'),
})

export type ApiKeySchema = typeof ApiKeySchema.infer

export const ListApiKeysResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(ApiKeySchema).array(),
})

export type ListApiKeysResponseSchema = typeof ListApiKeysResponseSchema.infer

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
})

export type OAuthGrantSchema = typeof OAuthGrantSchema.infer

export const ListOAuthGrantsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(OAuthGrantSchema).array(),
})

export type ListOAuthGrantsResponseSchema = typeof ListOAuthGrantsResponseSchema.infer

export const RevokeOAuthGrantResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the OAuth grant.'),
  'revoked_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the OAuth grant was revoked.'),
  'revoked_reason?': type('string').describe('The reason the OAuth grant was revoked.'),
})

export type RevokeOAuthGrantResponseSchema = typeof RevokeOAuthGrantResponseSchema.infer

export const DeleteApiKeyResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the API key.'),
  'deleted?': type('boolean').describe('Indicates whether the API key was successfully deleted.'),
})

export type DeleteApiKeyResponseSchema = typeof DeleteApiKeyResponseSchema.infer

export const UpdateApiKeyRequestSchema = type({
  name: type('string').describe('The API key name.'),
})

export type UpdateApiKeyRequestSchema = typeof UpdateApiKeyRequestSchema.infer

export const UpdateApiKeyResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the API key.'),
})

export type UpdateApiKeyResponseSchema = typeof UpdateApiKeyResponseSchema.infer

export const CreateAudienceOptionsSchema = type({
  name: type('string').describe('The name of the audience you want to create.'),
})

export type CreateAudienceOptionsSchema = typeof CreateAudienceOptionsSchema.infer

export const CreateAudienceResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the audience.'),
  'object?': type('string').describe('The object of the audience.'),
  'name?': type('string').describe('The name of the audience.'),
})

export type CreateAudienceResponseSuccessSchema = typeof CreateAudienceResponseSuccessSchema.infer

export const GetAudienceResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the audience.'),
  'object?': type('string').describe('The object of the audience.'),
  'name?': type('string').describe('The name of the audience.'),
  'created_at?': type('string').describe('The date that the object was created.'),
})

export type GetAudienceResponseSuccessSchema = typeof GetAudienceResponseSuccessSchema.infer

export const RemoveAudienceResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the audience.'),
  'object?': type('string').describe('The object of the audience.'),
  'deleted?': type('boolean').describe(
    'The deleted attribute indicates that the corresponding audience has been deleted.',
  ),
})

export type RemoveAudienceResponseSuccessSchema = typeof RemoveAudienceResponseSuccessSchema.infer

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
})

export type ListAudiencesResponseSuccessSchema = typeof ListAudiencesResponseSuccessSchema.infer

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
})

export type CreateContactOptionsSchema = typeof CreateContactOptionsSchema.infer

export const CreateContactResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the created contact.'),
})

export type CreateContactResponseSuccessSchema = typeof CreateContactResponseSuccessSchema.infer

export const GetContactResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the contact.'),
  'email?': type('string').describe('Email address of the contact.'),
  'first_name?': type('string | null').describe('First name of the contact.'),
  'last_name?': type('string | null').describe('Last name of the contact.'),
  'created_at?': type('string').describe('Timestamp indicating when the contact was created.'),
  'unsubscribed?': type('boolean').describe('Indicates if the contact is unsubscribed.'),
  'properties?': type('unknown').describe('A map of custom property keys and values.'),
})

export type GetContactResponseSuccessSchema = typeof GetContactResponseSuccessSchema.infer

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
})

export type UpdateContactOptionsSchema = typeof UpdateContactOptionsSchema.infer

export const UpdateContactResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the updated contact.'),
})

export type UpdateContactResponseSuccessSchema = typeof UpdateContactResponseSuccessSchema.infer

export const RemoveContactResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the removed contact.'),
  'deleted?': type('boolean').describe('Indicates whether the contact was successfully deleted.'),
})

export type RemoveContactResponseSuccessSchema = typeof RemoveContactResponseSuccessSchema.infer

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
})

export type ListContactsResponseSuccessSchema = typeof ListContactsResponseSuccessSchema.infer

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
})

export type CreateContactImportOptionsSchema = typeof CreateContactImportOptionsSchema.infer

export const CreateContactImportResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string.uuid').describe('Unique identifier for the created contact import.'),
})

export type CreateContactImportResponseSuccessSchema =
  typeof CreateContactImportResponseSuccessSchema.infer

export const ContactImportCountsSchema = type({
  'total?': type('number.integer').describe('Total number of rows processed by the import.'),
  'created?': type('number.integer').describe('Number of contacts created by the import.'),
  'updated?': type('number.integer').describe('Number of contacts updated by the import.'),
  'skipped?': type('number.integer').describe('Number of rows skipped by the import.'),
  'failed?': type('number.integer').describe('Number of rows that failed during the import.'),
})

export type ContactImportCountsSchema = typeof ContactImportCountsSchema.infer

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
})

export type ContactImportSchema = typeof ContactImportSchema.infer

export const GetContactImportResponseSuccessSchema = ContactImportSchema

export type GetContactImportResponseSuccessSchema =
  typeof GetContactImportResponseSuccessSchema.infer

export const ListContactImportsResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(ContactImportSchema).array().describe('Array containing contact imports.'),
})

export type ListContactImportsResponseSuccessSchema =
  typeof ListContactImportsResponseSuccessSchema.infer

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
})

export type CreateBroadcastOptionsSchema = typeof CreateBroadcastOptionsSchema.infer

export const CreateBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the broadcast.'),
  'object?': type('string').describe('The object type of the response.'),
})

export type CreateBroadcastResponseSuccessSchema = typeof CreateBroadcastResponseSuccessSchema.infer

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
})

export type ListBroadcastsResponseSuccessSchema = typeof ListBroadcastsResponseSuccessSchema.infer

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
})

export type GetBroadcastResponseSuccessSchema = typeof GetBroadcastResponseSuccessSchema.infer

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
})

export type UpdateBroadcastOptionsSchema = typeof UpdateBroadcastOptionsSchema.infer

export const UpdateBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the broadcast.'),
  'object?': type('string').describe('The object type of the response.'),
})

export type UpdateBroadcastResponseSuccessSchema = typeof UpdateBroadcastResponseSuccessSchema.infer

export const RemoveBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the broadcast.'),
  'object?': type('string').describe('Type of the response object.'),
  'deleted?': type('boolean').describe(
    'The deleted attribute indicates that the corresponding broadcast has been deleted.',
  ),
})

export type RemoveBroadcastResponseSuccessSchema = typeof RemoveBroadcastResponseSuccessSchema.infer

export const SendBroadcastOptionsSchema = type({
  'scheduled_at?': type('string').describe(
    'Schedule email to be sent later. The date should be in ISO 8601 format.',
  ),
})

export type SendBroadcastOptionsSchema = typeof SendBroadcastOptionsSchema.infer

export const SendBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the broadcast.'),
})

export type SendBroadcastResponseSuccessSchema = typeof SendBroadcastResponseSuccessSchema.infer

export const CancelBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the broadcast.'),
  'object?': type('string').describe('The object type of the response.'),
})

export type CancelBroadcastResponseSuccessSchema = typeof CancelBroadcastResponseSuccessSchema.infer

export const DuplicateBroadcastResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the duplicated broadcast.'),
  'object?': type('string').describe('The object type of the response.'),
})

export type DuplicateBroadcastResponseSuccessSchema =
  typeof DuplicateBroadcastResponseSuccessSchema.infer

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
})

export type ListBroadcastRecipientsResponseSuccessSchema =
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
})

export type ListBroadcastClickedLinksResponseSuccessSchema =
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
})

export type RetrievedAttachmentSchema = typeof RetrievedAttachmentSchema.infer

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
})

export type ListAttachmentsResponseSchema = typeof ListAttachmentsResponseSchema.infer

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
})

export type GetReceivedEmailResponseSchema = typeof GetReceivedEmailResponseSchema.infer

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
})

export type ListReceivedEmailsResponseSchema = typeof ListReceivedEmailsResponseSchema.infer

export const CreateWebhookRequestSchema = type({
  endpoint: type('string').describe('The URL where webhook events will be sent.'),
  events: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('Array of event types to subscribe to.'),
})

export type CreateWebhookRequestSchema = typeof CreateWebhookRequestSchema.infer

export const CreateWebhookResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the webhook.'),
  'signing_secret?': type('string').describe('The secret key used to verify webhook payloads.'),
})

export type CreateWebhookResponseSchema = typeof CreateWebhookResponseSchema.infer

export const GetWebhookResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the webhook.'),
  'endpoint?': type('string').describe('The URL where webhook events are sent.'),
  'events?': type('string[] | null').describe('Array of event types subscribed to.'),
  'status?': type('string').describe('The status of the webhook.'),
  'created_at?': type('string').describe('Timestamp indicating when the webhook was created.'),
  'signing_secret?': type('string').describe('The secret key used to verify webhook payloads.'),
})

export type GetWebhookResponseSchema = typeof GetWebhookResponseSchema.infer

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
})

export type ListWebhooksResponseSchema = typeof ListWebhooksResponseSchema.infer

export const UpdateWebhookRequestSchema = type({
  'endpoint?': type('string').describe('The URL where webhook events will be sent.'),
  'events?': type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('Array of event types to subscribe to.'),
  'status?': type("'enabled' | 'disabled'").describe('The status of the webhook.'),
})

export type UpdateWebhookRequestSchema = typeof UpdateWebhookRequestSchema.infer

export const UpdateWebhookResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the updated webhook.'),
})

export type UpdateWebhookResponseSchema = typeof UpdateWebhookResponseSchema.infer

export const RotateWebhookSigningSecretResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the webhook.'),
  'signing_secret?': type('string').describe('The new secret key used to verify webhook payloads.'),
})

export type RotateWebhookSigningSecretResponseSchema =
  typeof RotateWebhookSigningSecretResponseSchema.infer

export const DeleteWebhookResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string.uuid').describe('The ID of the deleted webhook.'),
  'deleted?': type('boolean').describe('Indicates whether the webhook was successfully deleted.'),
})

export type DeleteWebhookResponseSchema = typeof DeleteWebhookResponseSchema.infer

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
})

export type ListWebhookEventsResponseSchema = typeof ListWebhookEventsResponseSchema.infer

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
})

export type GetWebhookEventResponseSchema = typeof GetWebhookEventResponseSchema.infer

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
})

export type ListWebhookEventAttemptsResponseSchema =
  typeof ListWebhookEventAttemptsResponseSchema.infer

export const ReplayWebhookEventResponseSchema = type({
  'object?': type('string').describe('The type of object.'),
  'id?': type('string').describe('The ID of the replayed webhook event.'),
})

export type ReplayWebhookEventResponseSchema = typeof ReplayWebhookEventResponseSchema.infer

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
})

export type TemplateVariableSchema = typeof TemplateVariableSchema.infer

export const TemplateVariableInputSchema = type({
  key: type('string').describe('The key of the variable.'),
  type: type("'string' | 'number' | 'boolean' | 'object' | 'list'").describe(
    'The type of the variable.',
  ),
  'fallback_value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
    .or('unknown[]')
    .describe('The fallback value of the variable.'),
})

export type TemplateVariableInputSchema = typeof TemplateVariableInputSchema.infer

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
})

export type TemplateSchema = typeof TemplateSchema.infer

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
})

export type TemplateListItemSchema = typeof TemplateListItemSchema.infer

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
})

export type CreateTemplateRequestSchema = typeof CreateTemplateRequestSchema.infer

export const CreateTemplateResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the template.'),
  'object?': type('string').describe('The object type of the response.'),
})

export type CreateTemplateResponseSuccessSchema = typeof CreateTemplateResponseSuccessSchema.infer

export const ListTemplatesResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'data?': type(TemplateListItemSchema).array().describe('Array containing templates information.'),
  'has_more?': type('boolean').describe('Indicates if there are more templates to retrieve.'),
})

export type ListTemplatesResponseSuccessSchema = typeof ListTemplatesResponseSuccessSchema.infer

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
})

export type UpdateTemplateOptionsSchema = typeof UpdateTemplateOptionsSchema.infer

export const UpdateTemplateResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the template.'),
  'object?': type('string').describe('The object type of the response.'),
})

export type UpdateTemplateResponseSuccessSchema = typeof UpdateTemplateResponseSuccessSchema.infer

export const RemoveTemplateResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the template.'),
  'deleted?': type('boolean').describe('Indicates whether the template was successfully deleted.'),
})

export type RemoveTemplateResponseSuccessSchema = typeof RemoveTemplateResponseSuccessSchema.infer

export const PublishTemplateResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the template.'),
  'object?': type('string').describe('The object type of the response.'),
})

export type PublishTemplateResponseSuccessSchema = typeof PublishTemplateResponseSuccessSchema.infer

export const DuplicateTemplateResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the duplicated template.'),
  'object?': type('string').describe('The object type of the response.'),
})

export type DuplicateTemplateResponseSuccessSchema =
  typeof DuplicateTemplateResponseSuccessSchema.infer

export const CreateSegmentOptionsSchema = type({
  name: type('string').describe('The name of the segment.'),
  'audience_id?': type('string').describe('The ID of the audience this segment belongs to.'),
  'filter?': type({}).describe('Filter conditions for the segment.'),
})

export type CreateSegmentOptionsSchema = typeof CreateSegmentOptionsSchema.infer

export const CreateSegmentResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the segment.'),
  'object?': type('string').describe('The object type of the response.'),
})

export type CreateSegmentResponseSuccessSchema = typeof CreateSegmentResponseSuccessSchema.infer

export const GetSegmentResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the segment.'),
  'object?': type('string').describe('The object type.'),
  'name?': type('string').describe('The name of the segment.'),
  'audience_id?': type('string').describe('The ID of the audience this segment belongs to.'),
  'filter?': type({}).describe('Filter conditions for the segment.'),
  'created_at?': type('string').describe('Timestamp indicating when the segment was created.'),
})

export type GetSegmentResponseSuccessSchema = typeof GetSegmentResponseSuccessSchema.infer

export const UpdateSegmentOptionsSchema = type({
  name: type('string').describe('The name of the segment.'),
})

export type UpdateSegmentOptionsSchema = typeof UpdateSegmentOptionsSchema.infer

export const UpdateSegmentResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the segment.'),
  'object?': type('string').describe('The object type.'),
})

export type UpdateSegmentResponseSuccessSchema = typeof UpdateSegmentResponseSuccessSchema.infer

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
})

export type ListSegmentsResponseSuccessSchema = typeof ListSegmentsResponseSuccessSchema.infer

export const RemoveSegmentResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the segment.'),
  'object?': type('string').describe('The object type.'),
  'deleted?': type('boolean').describe('Indicates whether the segment was successfully deleted.'),
})

export type RemoveSegmentResponseSuccessSchema = typeof RemoveSegmentResponseSuccessSchema.infer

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
})

export type CreateTopicOptionsSchema = typeof CreateTopicOptionsSchema.infer

export const CreateTopicResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the topic.'),
  'object?': type('string').describe('The object type of the response.'),
})

export type CreateTopicResponseSuccessSchema = typeof CreateTopicResponseSuccessSchema.infer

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
})

export type GetTopicResponseSuccessSchema = typeof GetTopicResponseSuccessSchema.infer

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
})

export type ListTopicsResponseSuccessSchema = typeof ListTopicsResponseSuccessSchema.infer

export const UpdateTopicOptionsSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the topic. Max 50 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('A description of the topic. Max 200 characters.'),
  'visibility?': type("'public' | 'private'").describe('The visibility of the topic.'),
})

export type UpdateTopicOptionsSchema = typeof UpdateTopicOptionsSchema.infer

export const UpdateTopicResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the topic.'),
  'object?': type('string').describe('The object type.'),
})

export type UpdateTopicResponseSuccessSchema = typeof UpdateTopicResponseSuccessSchema.infer

export const RemoveTopicResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the topic.'),
  'object?': type('string').describe('The object type.'),
  'deleted?': type('boolean').describe('Indicates whether the topic was successfully deleted.'),
})

export type RemoveTopicResponseSuccessSchema = typeof RemoveTopicResponseSuccessSchema.infer

export const CreateContactPropertyOptionsSchema = type({
  key: type('string').describe(
    'The property key. Max length is 50 characters. Only alphanumeric characters and underscores are allowed.',
  ),
  type: type("'string' | 'number'").describe('The property type.'),
  'fallback_value?': type('string | number').describe(
    'The default value to use when the property is not set for a contact. Must match the type specified in the type field.',
  ),
})

export type CreateContactPropertyOptionsSchema = typeof CreateContactPropertyOptionsSchema.infer

export const CreateContactPropertyResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the contact property.'),
  'object?': type('string').describe('The object type of the response.'),
})

export type CreateContactPropertyResponseSuccessSchema =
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
})

export type GetContactPropertyResponseSuccessSchema =
  typeof GetContactPropertyResponseSuccessSchema.infer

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
})

export type ListContactPropertiesResponseSuccessSchema =
  typeof ListContactPropertiesResponseSuccessSchema.infer

export const UpdateContactPropertyOptionsSchema = type({
  'fallback_value?': type('string | number').describe(
    'The default value to use when the property is not set for a contact. Must match the type of the property.',
  ),
})

export type UpdateContactPropertyOptionsSchema = typeof UpdateContactPropertyOptionsSchema.infer

export const UpdateContactPropertyResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the contact property.'),
  'object?': type('string').describe('The object type.'),
})

export type UpdateContactPropertyResponseSuccessSchema =
  typeof UpdateContactPropertyResponseSuccessSchema.infer

export const RemoveContactPropertyResponseSuccessSchema = type({
  'id?': type('string').describe('The ID of the contact property.'),
  'object?': type('string').describe('The object type.'),
  'deleted?': type('boolean').describe(
    'Indicates whether the contact property was successfully deleted.',
  ),
})

export type RemoveContactPropertyResponseSuccessSchema =
  typeof RemoveContactPropertyResponseSuccessSchema.infer

export const AddContactToSegmentResponseSuccessSchema = type({
  'object?': type('string').describe('The object type.'),
  'contact_id?': type('string').describe('The ID of the contact.'),
  'segment_id?': type('string').describe('The ID of the segment.'),
})

export type AddContactToSegmentResponseSuccessSchema =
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
})

export type ListContactSegmentsResponseSuccessSchema =
  typeof ListContactSegmentsResponseSuccessSchema.infer

export const RemoveContactFromSegmentResponseSuccessSchema = type({
  'object?': type('string').describe('The object type.'),
  'contact_id?': type('string').describe('The ID of the contact.'),
  'segment_id?': type('string').describe('The ID of the segment.'),
  'deleted?': type('boolean').describe(
    'Indicates whether the contact was successfully removed from the segment.',
  ),
})

export type RemoveContactFromSegmentResponseSuccessSchema =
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
})

export type GetContactTopicsResponseSuccessSchema =
  typeof GetContactTopicsResponseSuccessSchema.infer

export const UpdateContactTopicsOptionsSchema = type({
  topics: type(
    type({
      'id?': type('string').describe('The ID of the topic.'),
      'subscription?': type("'opt_in' | 'opt_out'").describe(
        'The subscription status (opt_in or opt_out).',
      ),
    }),
  ).array(),
})

export type UpdateContactTopicsOptionsSchema = typeof UpdateContactTopicsOptionsSchema.infer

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
})

export type UpdateContactTopicsResponseSuccessSchema =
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
})

export type LogSummarySchema = typeof LogSummarySchema.infer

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
})

export type LogSchema = typeof LogSchema.infer

export const ListLogsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(LogSummarySchema).array().describe('Array containing log information.'),
})

export type ListLogsResponseSchema = typeof ListLogsResponseSchema.infer

export const AutomationStepSchema = type({
  key: type('string').describe('A unique key for this step within the automation graph.'),
  type: type(
    "'trigger' | 'send_email' | 'delay' | 'wait_for_event' | 'condition' | 'contact_update' | 'contact_delete' | 'add_to_segment'",
  ).describe('The type of automation step.'),
  config: type({}).describe(
    'Configuration for the step. Shape depends on `type`: - **trigger**: `{ event_name: string }` - **send_email**: `{ template: { id: string, variables?: object }, subject?: string, from?: string, reply_to?: string, topic_id?: string }` - **delay**: `{ duration: string }` — a human-readable duration (e.g. `"30 minutes"`) - **wait_for_event**: `{ event_name: string, timeout?: string, filter_rule?: object }` — `timeout` is a human-readable duration (e.g. `"1 hour"`) - **condition**: A rule tree with `type` (`rule`, `and`, `or`), `field`, `operator`, and `value` - **contact_update**: `{ first_name?: string|object, last_name?: string|object, unsubscribed?: boolean|object, properties?: object }` - **contact_delete**: `{}` - **add_to_segment**: `{ segment_id: string }`\n',
  ),
}).describe(
  'A step in an automation workflow. The `config` object varies based on the step `type`.',
)

export type AutomationStepSchema = typeof AutomationStepSchema.infer

export const AutomationStepResponseSchema = type({
  'key?': type('string').describe('The unique key of this step within the automation graph.'),
  'type?': type(
    "'trigger' | 'send_email' | 'delay' | 'wait_for_event' | 'condition' | 'contact_update' | 'contact_delete' | 'add_to_segment'",
  ).describe('The type of automation step.'),
  'config?': type({}).describe(
    'Configuration for the step. Shape depends on `type`. For `delay` steps, config contains `{ duration: string }` with a human-readable duration (e.g. `"30 minutes"`). For `wait_for_event` steps, config contains `{ event_name: string, timeout?: string, filter_rule?: object }` where `timeout` is a human-readable duration.\n',
  ),
}).describe('A step as returned when retrieving an automation.')

export type AutomationStepResponseSchema = typeof AutomationStepResponseSchema.infer

export const AutomationConnectionSchema = type({
  from: type('string').describe('The `key` of the source step.'),
  to: type('string').describe('The `key` of the target step.'),
  'type?': type(
    "'default' | 'condition_met' | 'condition_not_met' | 'timeout' | 'event_received'",
  ).describe('The type of connection. Defaults to `default`.'),
}).describe('A connection between two steps in the automation graph.')

export type AutomationConnectionSchema = typeof AutomationConnectionSchema.infer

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
})

export type CreateAutomationRequestSchema = typeof CreateAutomationRequestSchema.infer

export const CreateAutomationResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the created automation.'),
})

export type CreateAutomationResponseSchema = typeof CreateAutomationResponseSchema.infer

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
})

export type AutomationSchema = typeof AutomationSchema.infer

export const AutomationListItemSchema = type({
  'id?': type('string').describe('The ID of the automation.'),
  'name?': type('string').describe('The name of the automation.'),
  'status?': type("'enabled' | 'disabled'").describe('The current status of the automation.'),
  'created_at?': type('string').describe('The date and time the automation was created.'),
  'updated_at?': type('string').describe('The date and time the automation was last updated.'),
})

export type AutomationListItemSchema = typeof AutomationListItemSchema.infer

export const ListAutomationsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(AutomationListItemSchema).array().describe('Array of automations.'),
})

export type ListAutomationsResponseSchema = typeof ListAutomationsResponseSchema.infer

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
}).describe(
  'At least one of `name`, `status`, or `steps` and `connections` must be provided. When updating the workflow graph, both `steps` and `connections` must be provided together.\n',
)

export type PatchAutomationRequestSchema = typeof PatchAutomationRequestSchema.infer

export const PatchAutomationResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the updated automation.'),
})

export type PatchAutomationResponseSchema = typeof PatchAutomationResponseSchema.infer

export const DeleteAutomationResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the deleted automation.'),
  'deleted?': type('boolean').describe(
    'Indicates whether the automation was successfully deleted.',
  ),
})

export type DeleteAutomationResponseSchema = typeof DeleteAutomationResponseSchema.infer

export const DuplicateAutomationResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the duplicated automation.'),
})

export type DuplicateAutomationResponseSchema = typeof DuplicateAutomationResponseSchema.infer

export const StopAutomationResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the stopped automation.'),
  'status?': type('string').describe('The status of the automation after stopping.'),
})

export type StopAutomationResponseSchema = typeof StopAutomationResponseSchema.infer

export const CancelAutomationRunResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('The ID of the cancelled automation run.'),
  'status?': type('string').describe('The status of the automation run after cancelling.'),
})

export type CancelAutomationRunResponseSchema = typeof CancelAutomationRunResponseSchema.infer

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
}).describe('A step execution within an automation run.')

export type AutomationRunStepSchema = typeof AutomationRunStepSchema.infer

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
})

export type AutomationRunSchema = typeof AutomationRunSchema.infer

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
})

export type AutomationRunListItemSchema = typeof AutomationRunListItemSchema.infer

export const ListAutomationRunsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(AutomationRunListItemSchema).array().describe('Array of automation runs.'),
})

export type ListAutomationRunsResponseSchema = typeof ListAutomationRunsResponseSchema.infer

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
})

export type EventSchema = typeof EventSchema.infer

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
})

export type EventSummarySchema = typeof EventSummarySchema.infer

export const CreateEventRequestSchema = type({
  name: type('string').describe(
    'The name of the event. Cannot start with the reserved `resend:` prefix.',
  ),
  'schema?': type(type({}))
    .or('null')
    .describe(
      'An optional flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    ),
})

export type CreateEventRequestSchema = typeof CreateEventRequestSchema.infer

export const CreateEventResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string.uuid').describe('The ID of the created event.'),
})

export type CreateEventResponseSchema = typeof CreateEventResponseSchema.infer

export const ListEventsResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'has_more?': type('boolean').describe('Indicates if there are more results available.'),
  'data?': type(EventSummarySchema).array().describe('Array containing event information.'),
})

export type ListEventsResponseSchema = typeof ListEventsResponseSchema.infer

export const UpdateEventRequestSchema = type({
  schema: type(type({}))
    .or('null')
    .describe(
      'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
    ),
})

export type UpdateEventRequestSchema = typeof UpdateEventRequestSchema.infer

export const UpdateEventResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string.uuid').describe('The ID of the updated event.'),
})

export type UpdateEventResponseSchema = typeof UpdateEventResponseSchema.infer

export const RemoveEventResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string.uuid').describe('The ID of the deleted event.'),
  'deleted?': type('boolean').describe('Indicates whether the event was deleted.'),
})

export type RemoveEventResponseSchema = typeof RemoveEventResponseSchema.infer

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
})

export type SendEventRequestSchema = typeof SendEventRequestSchema.infer

export const SendEventResponseSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'event?': type('string').describe('The name of the event that was sent.'),
})

export type SendEventResponseSchema = typeof SendEventResponseSchema.infer

export const WebhookEventBounceSchema = type({
  diagnosticCode: type('string[]').describe(
    'Array of SMTP diagnostic responses from the receiving server, one entry per recipient (e.g., `smtp; 550 5.1.1 user unknown`).',
  ),
  message: type('string').describe('Detailed bounce message describing why the email bounced.'),
  subType: type(
    "'Undetermined' | 'General' | 'NoEmail' | 'MailboxFull' | 'MessageTooLarge' | 'ContentRejected' | 'AttachmentRejected'",
  ).describe('Bounce sub-type.'),
  type: type("'Undetermined' | 'Transient' | 'Permanent'").describe('Bounce type.'),
})

export type WebhookEventBounceSchema = typeof WebhookEventBounceSchema.infer

export const WebhookEventClickSchema = type({
  ipAddress: type('string').describe('IP address of the user who clicked the link.'),
  link: type('string').describe('The URL that was clicked.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the click occurred.'),
  userAgent: type('string').describe('User agent string of the browser that clicked the link.'),
})

export type WebhookEventClickSchema = typeof WebhookEventClickSchema.infer

export const WebhookEventFailedSchema = type({
  reason: type('string').describe('Reason for the email failure (e.g., `reached_daily_quota`).'),
})

export type WebhookEventFailedSchema = typeof WebhookEventFailedSchema.infer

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
})

export type WebhookEventSuppressedSchema = typeof WebhookEventSuppressedSchema.infer

export const WebhookEventAttachmentSchema = type({
  id: type('string').describe('Unique identifier for the attachment.'),
  'filename?': type('string').describe('The filename of the attachment.'),
  'content_type?': type('string').describe('The MIME type of the attachment.'),
  'content_disposition?': type('string').describe(
    'The content disposition (e.g., `inline` or `attachment`).',
  ),
  'content_id?': type('string').describe('Content-ID header used for referencing inline images.'),
})

export type WebhookEventAttachmentSchema = typeof WebhookEventAttachmentSchema.infer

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
})

export type WebhookDomainRecordSchema = typeof WebhookDomainRecordSchema.infer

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
})

export type OutboundEmailEventDataSchema = typeof OutboundEmailEventDataSchema.infer

export const EmailBouncedEventDataSchema = type(OutboundEmailEventDataSchema).and(
  type({ bounce: WebhookEventBounceSchema }),
)

export type EmailBouncedEventDataSchema = typeof EmailBouncedEventDataSchema.infer

export const EmailClickedEventDataSchema = type(OutboundEmailEventDataSchema).and(
  type({ click: WebhookEventClickSchema }),
)

export type EmailClickedEventDataSchema = typeof EmailClickedEventDataSchema.infer

export const EmailFailedEventDataSchema = type(OutboundEmailEventDataSchema).and(
  type({ failed: WebhookEventFailedSchema }),
)

export type EmailFailedEventDataSchema = typeof EmailFailedEventDataSchema.infer

export const EmailSuppressedEventDataSchema = type(OutboundEmailEventDataSchema).and(
  type({ suppressed: WebhookEventSuppressedSchema }),
)

export type EmailSuppressedEventDataSchema = typeof EmailSuppressedEventDataSchema.infer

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
})

export type EmailReceivedEventDataSchema = typeof EmailReceivedEventDataSchema.infer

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
})

export type ContactEventDataSchema = typeof ContactEventDataSchema.infer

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
})

export type ContactTopicsEventDataSchema = typeof ContactTopicsEventDataSchema.infer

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
})

export type DomainEventDataSchema = typeof DomainEventDataSchema.infer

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
})

export type SuppressionEventDataSchema = typeof SuppressionEventDataSchema.infer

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
})

export type TopicEventDataSchema = typeof TopicEventDataSchema.infer

export const EmailSentEventSchema = type({
  type: type("'email.sent'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
})

export type EmailSentEventSchema = typeof EmailSentEventSchema.infer

export const EmailDeliveredEventSchema = type({
  type: type("'email.delivered'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
})

export type EmailDeliveredEventSchema = typeof EmailDeliveredEventSchema.infer

export const EmailDeliveryDelayedEventSchema = type({
  type: type("'email.delivery_delayed'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
})

export type EmailDeliveryDelayedEventSchema = typeof EmailDeliveryDelayedEventSchema.infer

export const EmailBouncedEventSchema = type({
  type: type("'email.bounced'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: EmailBouncedEventDataSchema,
})

export type EmailBouncedEventSchema = typeof EmailBouncedEventSchema.infer

export const EmailComplainedEventSchema = type({
  type: type("'email.complained'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
})

export type EmailComplainedEventSchema = typeof EmailComplainedEventSchema.infer

export const EmailOpenedEventSchema = type({
  type: type("'email.opened'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
})

export type EmailOpenedEventSchema = typeof EmailOpenedEventSchema.infer

export const EmailClickedEventSchema = type({
  type: type("'email.clicked'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: EmailClickedEventDataSchema,
})

export type EmailClickedEventSchema = typeof EmailClickedEventSchema.infer

export const EmailFailedEventSchema = type({
  type: type("'email.failed'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: EmailFailedEventDataSchema,
})

export type EmailFailedEventSchema = typeof EmailFailedEventSchema.infer

export const EmailScheduledEventSchema = type({
  type: type("'email.scheduled'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: OutboundEmailEventDataSchema,
})

export type EmailScheduledEventSchema = typeof EmailScheduledEventSchema.infer

export const EmailSuppressedEventSchema = type({
  type: type("'email.suppressed'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: EmailSuppressedEventDataSchema,
})

export type EmailSuppressedEventSchema = typeof EmailSuppressedEventSchema.infer

export const EmailReceivedEventSchema = type({
  type: type("'email.received'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: EmailReceivedEventDataSchema,
})

export type EmailReceivedEventSchema = typeof EmailReceivedEventSchema.infer

export const ContactCreatedEventSchema = type({
  type: type("'contact.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: ContactEventDataSchema,
})

export type ContactCreatedEventSchema = typeof ContactCreatedEventSchema.infer

export const ContactUpdatedEventSchema = type({
  type: type("'contact.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: ContactEventDataSchema,
})

export type ContactUpdatedEventSchema = typeof ContactUpdatedEventSchema.infer

export const ContactDeletedEventSchema = type({
  type: type("'contact.deleted'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: ContactEventDataSchema,
})

export type ContactDeletedEventSchema = typeof ContactDeletedEventSchema.infer

export const ContactTopicsUpdatedEventSchema = type({
  type: type("'contact.topics.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: ContactTopicsEventDataSchema,
})

export type ContactTopicsUpdatedEventSchema = typeof ContactTopicsUpdatedEventSchema.infer

export const DomainCreatedEventSchema = type({
  type: type("'domain.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: DomainEventDataSchema,
})

export type DomainCreatedEventSchema = typeof DomainCreatedEventSchema.infer

export const DomainUpdatedEventSchema = type({
  type: type("'domain.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: DomainEventDataSchema,
})

export type DomainUpdatedEventSchema = typeof DomainUpdatedEventSchema.infer

export const DomainDeletedEventSchema = type({
  type: type("'domain.deleted'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: DomainEventDataSchema,
})

export type DomainDeletedEventSchema = typeof DomainDeletedEventSchema.infer

export const SuppressionAddedEventSchema = type({
  type: type("'suppression.added'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: SuppressionEventDataSchema,
})

export type SuppressionAddedEventSchema = typeof SuppressionAddedEventSchema.infer

export const SuppressionRemovedEventSchema = type({
  type: type("'suppression.removed'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: SuppressionEventDataSchema,
})

export type SuppressionRemovedEventSchema = typeof SuppressionRemovedEventSchema.infer

export const TopicCreatedEventSchema = type({
  type: type("'topic.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: TopicEventDataSchema,
})

export type TopicCreatedEventSchema = typeof TopicCreatedEventSchema.infer

export const TopicUpdatedEventSchema = type({
  type: type("'topic.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: TopicEventDataSchema,
})

export type TopicUpdatedEventSchema = typeof TopicUpdatedEventSchema.infer

export const TopicDeletedEventSchema = type({
  type: type("'topic.deleted'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: TopicEventDataSchema,
})

export type TopicDeletedEventSchema = typeof TopicDeletedEventSchema.infer

export const CreateSuppressionOptionsSchema = type({
  email: type('string').describe('Email address to suppress.'),
})

export type CreateSuppressionOptionsSchema = typeof CreateSuppressionOptionsSchema.infer

export const CreateSuppressionResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the created suppression.'),
})

export type CreateSuppressionResponseSuccessSchema =
  typeof CreateSuppressionResponseSuccessSchema.infer

export const BatchAddSuppressionsOptionsSchema = type({
  emails: type('string[]')
    .and(type('1 <= unknown[] <= 100'))
    .describe('Email addresses to suppress.'),
})

export type BatchAddSuppressionsOptionsSchema = typeof BatchAddSuppressionsOptionsSchema.infer

export const BatchAddSuppressionsResponseSuccessSchema = type({
  'data?': type(
    type({
      'object?': type('string').describe('Type of the object.'),
      'id?': type('string').describe('Unique identifier for the suppression.'),
    }),
  )
    .array()
    .describe('Array containing the created suppressions.'),
})

export type BatchAddSuppressionsResponseSuccessSchema =
  typeof BatchAddSuppressionsResponseSuccessSchema.infer

export const BatchRemoveSuppressionsOptionsSchema = type({
  'emails?': type('string[]')
    .and(type('1 <= unknown[] <= 100'))
    .describe('Email addresses to remove from the suppression list.'),
  'ids?': type('string[]')
    .and(type('1 <= unknown[] <= 100'))
    .describe('Suppression IDs to remove from the suppression list.'),
}).describe('Provide either `emails` or `ids`, but not both.')

export type BatchRemoveSuppressionsOptionsSchema = typeof BatchRemoveSuppressionsOptionsSchema.infer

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
})

export type BatchRemoveSuppressionsResponseSuccessSchema =
  typeof BatchRemoveSuppressionsResponseSuccessSchema.infer

export const RemoveSuppressionResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the removed suppression.'),
  'deleted?': type('boolean').describe(
    'Indicates whether the suppression was successfully deleted.',
  ),
})

export type RemoveSuppressionResponseSuccessSchema =
  typeof RemoveSuppressionResponseSuccessSchema.infer

export const GetSuppressionResponseSuccessSchema = type({
  'object?': type('string').describe('Type of the response object.'),
  'id?': type('string').describe('Unique identifier for the suppression.'),
  'email?': type('string').describe('Email address that is suppressed.'),
  'origin?': type("'bounce' | 'complaint' | 'manual'").describe('Origin of the suppression.'),
  'source_id?': type('string | null').describe(
    'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
  ),
  'created_at?': type('string').describe('Timestamp indicating when the suppression was created.'),
})

export type GetSuppressionResponseSuccessSchema = typeof GetSuppressionResponseSuccessSchema.infer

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
})

export type ListSuppressionsResponseSuccessSchema =
  typeof ListSuppressionsResponseSuccessSchema.infer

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
})

export type InboxSchema = typeof InboxSchema.infer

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
})

export type CreateInboxOptionsSchema = typeof CreateInboxOptionsSchema.infer

export const CreateInboxResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  id: type('string.uuid').describe('The ID of the inbox.'),
})

export type CreateInboxResponseSuccessSchema = typeof CreateInboxResponseSuccessSchema.infer

export const GetInboxResponseSuccessSchema = InboxSchema

export type GetInboxResponseSuccessSchema = typeof GetInboxResponseSuccessSchema.infer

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
})

export type ListInboxesResponseSuccessSchema = typeof ListInboxesResponseSuccessSchema.infer

export const UpdateInboxOptionsSchema = type('unknown | unknown').describe(
  'Provide at least one of `name` or `from_name`.',
)

export type UpdateInboxOptionsSchema = typeof UpdateInboxOptionsSchema.infer

export const UpdateInboxResponseSuccessSchema = type({
  object: type('string').describe('The object type.'),
  id: type('string.uuid').describe('The ID of the inbox.'),
})

export type UpdateInboxResponseSuccessSchema = typeof UpdateInboxResponseSuccessSchema.infer

export const RemoveInboxResponseSuccessSchema = type({
  object: type('string').describe('The object type.'),
  id: type('string.uuid').describe('The ID of the inbox.'),
  deleted: type('boolean').describe('Indicates whether the inbox was successfully deleted.'),
})

export type RemoveInboxResponseSuccessSchema = typeof RemoveInboxResponseSuccessSchema.infer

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
})

export type InboxAgentSchema = typeof InboxAgentSchema.infer

export const GetInboxAgentResponseSuccessSchema = InboxAgentSchema

export type GetInboxAgentResponseSuccessSchema = typeof GetInboxAgentResponseSuccessSchema.infer

export const UpdateInboxAgentOptionsSchema = type('unknown | unknown | unknown').describe(
  'At least one of `instructions`, `tone`, or `actions` must be provided. Omitted fields keep their current value.',
)

export type UpdateInboxAgentOptionsSchema = typeof UpdateInboxAgentOptionsSchema.infer

export const UpdateInboxAgentResponseSuccessSchema = type({
  object: type('string').describe('The object type. Always `inbox_agent`.'),
  id: type('string.uuid').describe('The ID of the inbox agent.'),
})

export type UpdateInboxAgentResponseSuccessSchema =
  typeof UpdateInboxAgentResponseSuccessSchema.infer

export const InboxLabelSchema = type({
  id: type('string.uuid').describe('The ID of the label.'),
  name: type('string').describe('The name of the label.'),
  color: type('string')
    .and(/^#[0-9A-Fa-f]{6}$/)
    .describe('The color of the label, as a `#RRGGBB` hex color in uppercase.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the label was created.'),
})

export type InboxLabelSchema = typeof InboxLabelSchema.infer

export const ListInboxLabelsResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  data: type(InboxLabelSchema).array().describe('The labels on the inbox, oldest first.'),
})

export type ListInboxLabelsResponseSuccessSchema = typeof ListInboxLabelsResponseSuccessSchema.infer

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
})

export type CreateInboxLabelOptionsSchema = typeof CreateInboxLabelOptionsSchema.infer

export const CreateInboxLabelResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  id: type('string.uuid').describe('The ID of the label.'),
})

export type CreateInboxLabelResponseSuccessSchema =
  typeof CreateInboxLabelResponseSuccessSchema.infer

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
})

export type UpdateInboxLabelOptionsSchema = typeof UpdateInboxLabelOptionsSchema.infer

export const UpdateInboxLabelResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  id: type('string.uuid').describe('The ID of the updated label.'),
})

export type UpdateInboxLabelResponseSuccessSchema =
  typeof UpdateInboxLabelResponseSuccessSchema.infer

export const RemoveInboxLabelResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  id: type('string.uuid').describe('The ID of the removed label.'),
  deleted: type('boolean').describe('Indicates whether the label was deleted.'),
})

export type RemoveInboxLabelResponseSuccessSchema =
  typeof RemoveInboxLabelResponseSuccessSchema.infer

export const InboxThreadLabelSchema = type({
  id: type('string.uuid').describe('The ID of the label.'),
  name: type('string').describe('The name of the label.'),
  color: type('string')
    .and(/^#[0-9A-Fa-f]{6}$/)
    .describe('The color of the label, as a `#RRGGBB` hex color in uppercase.'),
})

export type InboxThreadLabelSchema = typeof InboxThreadLabelSchema.infer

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
}).describe("A thread as it appears in the list of an inbox's threads.")

export type InboxThreadSchema = typeof InboxThreadSchema.infer

export const InboxThreadSearchResultSchema = type(InboxThreadSchema).and(
  type({
    matched_email_id: type('string.uuid | null').describe(
      'The ID of the email in the thread that matched the search. When `query` has words or phrases, it is the most relevant match. Otherwise, it is the newest. It is the same `id` that the list thread emails endpoint returns, so use it as `email_id` with the get, reply and forward endpoints. Null when the search index returns no matched email for the thread.',
    ),
  }),
)

export type InboxThreadSearchResultSchema = typeof InboxThreadSearchResultSchema.infer

export const InboxThreadSummarySchema = type({
  object: type('string').describe('The object type.'),
  id: type('string.uuid').describe('The ID of the thread.'),
  subject: type('string | null').describe('The subject of the thread.'),
  folder: type("'inbox' | 'archive' | 'spam' | 'sent' | 'trash'").describe(
    'The folder the thread is in.',
  ),
  labels: type(InboxThreadLabelSchema).array().describe('The labels attached to the thread.'),
  read: type('boolean').describe('True only when every email in the thread is read.'),
}).describe('The summary of a single thread.')

export type InboxThreadSummarySchema = typeof InboxThreadSummarySchema.infer

export const ListInboxThreadsResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  has_more: type('boolean').describe('Indicates if there are more results available.'),
  data: type(InboxThreadSchema)
    .array()
    .describe('The matching threads, most recently active first.'),
})

export type ListInboxThreadsResponseSuccessSchema =
  typeof ListInboxThreadsResponseSuccessSchema.infer

export const SearchInboxThreadsResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  has_more: type('boolean').describe('Indicates if there are more results available.'),
  data: type(InboxThreadSearchResultSchema)
    .array()
    .describe('The matching threads, most recently active first.'),
})

export type SearchInboxThreadsResponseSuccessSchema =
  typeof SearchInboxThreadsResponseSuccessSchema.infer

export const GetInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type GetInboxThreadResponseSuccessSchema = typeof GetInboxThreadResponseSuccessSchema.infer

export const UpdateInboxThreadOptionsSchema = type('unknown | unknown').describe(
  'At least one of `read` or `folder` is required. Use the thread labels endpoints to change labels.',
)

export type UpdateInboxThreadOptionsSchema = typeof UpdateInboxThreadOptionsSchema.infer

export const UpdateInboxThreadResponseSuccessSchema = InboxThreadSummarySchema

export type UpdateInboxThreadResponseSuccessSchema =
  typeof UpdateInboxThreadResponseSuccessSchema.infer

export const AddInboxThreadLabelsOptionsSchema = type({
  labels: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 10'))
    .describe(
      'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
    ),
})

export type AddInboxThreadLabelsOptionsSchema = typeof AddInboxThreadLabelsOptionsSchema.infer

export const SetInboxThreadLabelsOptionsSchema = type({
  labels: type('string.uuid[]')
    .and(type('unknown[] <= 100'))
    .describe(
      'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
    ),
})

export type SetInboxThreadLabelsOptionsSchema = typeof SetInboxThreadLabelsOptionsSchema.infer

export const InboxThreadLabelListSchema = type({
  object: type('string').describe('Type of the response object.'),
  data: type(InboxThreadLabelSchema)
    .array()
    .describe('Every label on the thread after the change.'),
})

export type InboxThreadLabelListSchema = typeof InboxThreadLabelListSchema.infer

export const AddInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type AddInboxThreadLabelsResponseSuccessSchema =
  typeof AddInboxThreadLabelsResponseSuccessSchema.infer

export const SetInboxThreadLabelsResponseSuccessSchema = InboxThreadLabelListSchema

export type SetInboxThreadLabelsResponseSuccessSchema =
  typeof SetInboxThreadLabelsResponseSuccessSchema.infer

export const RemoveInboxThreadLabelResponseSuccessSchema = InboxThreadLabelListSchema

export type RemoveInboxThreadLabelResponseSuccessSchema =
  typeof RemoveInboxThreadLabelResponseSuccessSchema.infer

export const RemoveInboxThreadResponseSuccessSchema = type({
  object: type('string').describe('The object type.'),
  id: type('string.uuid').describe('The ID of the thread.'),
  deleted: type('boolean').describe(
    'True when this call moved the thread to `trash`. False when the thread was already there.',
  ),
})

export type RemoveInboxThreadResponseSuccessSchema =
  typeof RemoveInboxThreadResponseSuccessSchema.infer

export const InboxThreadEmailAttachmentSchema = type({
  id: type('string').describe('The ID of the attachment.'),
  filename: type('string | null').describe('The filename of the attachment.'),
  size: type('number.integer | null').describe('The size of the attachment in bytes.'),
})

export type InboxThreadEmailAttachmentSchema = typeof InboxThreadEmailAttachmentSchema.infer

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
})

export type InboxThreadEmailSchema = typeof InboxThreadEmailSchema.infer

export const ListInboxThreadEmailsResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  has_more: type('boolean').describe('Indicates if there are more results available.'),
  data: type(InboxThreadEmailSchema)
    .array()
    .describe('The messages of the thread on this page, oldest first.'),
})

export type ListInboxThreadEmailsResponseSuccessSchema =
  typeof ListInboxThreadEmailsResponseSuccessSchema.infer

export const GetInboxThreadEmailResponseSuccessSchema = InboxThreadEmailSchema

export type GetInboxThreadEmailResponseSuccessSchema =
  typeof GetInboxThreadEmailResponseSuccessSchema.infer

export const ReplyInboxThreadEmailOptionsSchema = type('unknown | unknown').describe(
  'At least one of `html` or `text` must contain more than whitespace.',
)

export type ReplyInboxThreadEmailOptionsSchema = typeof ReplyInboxThreadEmailOptionsSchema.infer

export const ReplyInboxThreadEmailResponseSuccessSchema = type({
  id: type('string.uuid').describe('The ID of the sent email. Use it with the emails endpoints.'),
})

export type ReplyInboxThreadEmailResponseSuccessSchema =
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
})

export type ForwardInboxThreadEmailOptionsSchema = typeof ForwardInboxThreadEmailOptionsSchema.infer

export const ForwardInboxThreadEmailResponseSuccessSchema = type({
  id: type('string.uuid').describe('The ID of the sent email. Use it with the emails endpoints.'),
})

export type ForwardInboxThreadEmailResponseSuccessSchema =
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
}).describe(
  'A file to store on a draft. Send either `content` or a `path` URL. Unlike `POST /emails` attachments, a `path` file is downloaded when the request is made, not when the draft is sent, and a draft attachment cannot use `content_id`. When both `content` and `path` are sent, `path` is ignored.',
)

export type InboxDraftAttachmentInputSchema = typeof InboxDraftAttachmentInputSchema.infer

export const InboxDraftAttachmentSchema = type({
  id: type('string.uuid').describe('The ID of the attachment.'),
  filename: type('string').describe('The filename of the attachment.'),
  content_type: type('string').describe('The MIME type of the attachment.'),
  size: type('number.integer').describe('The size of the attachment in bytes.'),
}).describe('A file stored on a draft.')

export type InboxDraftAttachmentSchema = typeof InboxDraftAttachmentSchema.infer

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
})

export type InboxDraftSchema = typeof InboxDraftSchema.infer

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
})

export type InboxDraftListItemSchema = typeof InboxDraftListItemSchema.infer

export const ListInboxDraftsResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  has_more: type('boolean').describe('Indicates if there are more results available.'),
  data: type(InboxDraftListItemSchema)
    .array()
    .describe('The unsent drafts on this page, most recently updated first.'),
})

export type ListInboxDraftsResponseSuccessSchema = typeof ListInboxDraftsResponseSuccessSchema.infer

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
}).describe(
  'At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. `thread_id` and `reply_to_email_id` must be sent together or not at all.',
)

export type CreateInboxDraftOptionsSchema = typeof CreateInboxDraftOptionsSchema.infer

export const CreateInboxDraftResponseSuccessSchema = type({
  object: type('string').describe('Type of the response object.'),
  id: type('string.uuid').describe('The ID of the draft.'),
})

export type CreateInboxDraftResponseSuccessSchema =
  typeof CreateInboxDraftResponseSuccessSchema.infer

export const GetInboxDraftResponseSuccessSchema = InboxDraftSchema

export type GetInboxDraftResponseSuccessSchema = typeof GetInboxDraftResponseSuccessSchema.infer

export const UpdateInboxDraftOptionsSchema = type(
  'unknown | unknown | unknown | unknown | unknown | unknown | unknown',
).describe(
  'Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Omitted fields are left unchanged. Setting `text` or `html` replaces the whole body, so the body part you omit becomes `null`. The merged draft must contain at least one non-empty field, and its combined recipients cannot exceed 50.',
)

export type UpdateInboxDraftOptionsSchema = typeof UpdateInboxDraftOptionsSchema.infer

export const UpdateInboxDraftResponseSuccessSchema = type({
  object: type('string').describe('The object type. Always `inbox_draft`.'),
  id: type('string.uuid').describe('The ID of the draft.'),
})

export type UpdateInboxDraftResponseSuccessSchema =
  typeof UpdateInboxDraftResponseSuccessSchema.infer

export const RemoveInboxDraftResponseSuccessSchema = type({
  object: type('string').describe('The object type.'),
  id: type('string.uuid').describe('The ID of the draft.'),
  deleted: type('true').describe('Indicates whether the draft was successfully deleted.'),
})

export type RemoveInboxDraftResponseSuccessSchema =
  typeof RemoveInboxDraftResponseSuccessSchema.infer

export const SendInboxDraftOptionsSchema = type({
  'headers?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
    ),
})

export type SendInboxDraftOptionsSchema = typeof SendInboxDraftOptionsSchema.infer

export const SendInboxDraftResponseSuccessSchema = type({
  id: type('string.uuid').describe('The ID of the sent email. Use it with the emails endpoints.'),
})

export type SendInboxDraftResponseSuccessSchema = typeof SendInboxDraftResponseSuccessSchema.infer

export const InboxEventSourceSchema = type("'api' | 'dashboard' | 'agent' | 'system'").describe(
  'What made the change.',
)

export type InboxEventSourceSchema = typeof InboxEventSourceSchema.infer

export const InboxEventEmailAttachmentSchema = type({
  id: type('string').describe('The ID of the attachment.'),
  filename: type('string | null').describe('The filename of the attachment.'),
  size: type('number.integer | null').describe('The size of the attachment in bytes.'),
}).describe('An attachment on an email in an inbox webhook event.')

export type InboxEventEmailAttachmentSchema = typeof InboxEventEmailAttachmentSchema.infer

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
}).describe('The email carried by an inbox webhook event. It has no `html` or `text`.')

export type InboxEventEmailSchema = typeof InboxEventEmailSchema.infer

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
}).describe('The draft carried by an inbox webhook event. It has no `html` or `text`.')

export type InboxEventDraftSchema = typeof InboxEventDraftSchema.infer

export const InboxEventDataSchema = type({
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
  'inbox?': InboxSchema.describe(
    'The inbox as it is when the webhook is sent. Absent when the inbox no longer exists.',
  ),
}).describe('The data of an `inbox.created` or `inbox.updated` event.')

export type InboxEventDataSchema = typeof InboxEventDataSchema.infer

export const InboxDeletedEventDataSchema = type({
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
}).describe('The data of an `inbox.deleted` event.')

export type InboxDeletedEventDataSchema = typeof InboxDeletedEventDataSchema.infer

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
}).describe(
  'The data of an `inbox.thread.created`, `inbox.email.received` or `inbox.email.sent` event.',
)

export type InboxThreadEmailEventDataSchema = typeof InboxThreadEmailEventDataSchema.infer

export const InboxThreadFolderUpdatedEventDataSchema = type({
  from: type("'inbox' | 'archive' | 'spam' | 'trash'").describe('The folder the thread was in.'),
  to: type("'inbox' | 'archive' | 'spam' | 'trash'").describe('The folder the thread moved to.'),
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
  thread_id: type('string.uuid').describe('The ID of the thread.'),
  'thread?': InboxThreadSummarySchema.describe(
    'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
  ),
}).describe('The data of an `inbox.thread.folder.updated` event.')

export type InboxThreadFolderUpdatedEventDataSchema =
  typeof InboxThreadFolderUpdatedEventDataSchema.infer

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
}).describe('The data of an `inbox.thread.assigned` event.')

export type InboxThreadAssignedEventDataSchema = typeof InboxThreadAssignedEventDataSchema.infer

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
}).describe('The data of an `inbox.thread.unassigned` event.')

export type InboxThreadUnassignedEventDataSchema = typeof InboxThreadUnassignedEventDataSchema.infer

export const InboxThreadLabelsUpdatedEventDataSchema = type({
  added: type(InboxThreadLabelSchema).array().describe('The labels applied to the thread.'),
  removed: type(InboxThreadLabelSchema).array().describe('The labels removed from the thread.'),
  source: InboxEventSourceSchema,
  inbox_id: type('string.uuid').describe('The ID of the inbox.'),
  thread_id: type('string.uuid').describe('The ID of the thread.'),
  'thread?': InboxThreadSummarySchema.describe(
    'The thread as it is when the webhook is sent. Absent when the thread no longer exists.',
  ),
}).describe(
  'The data of an `inbox.thread.labels.updated` event. Adding labels fills only `added`. Removing one label fills only `removed`. Setting the labels of a thread can fill both.',
)

export type InboxThreadLabelsUpdatedEventDataSchema =
  typeof InboxThreadLabelsUpdatedEventDataSchema.infer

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
}).describe(
  'The data of an `inbox.draft.created`, `inbox.draft.updated` or `inbox.draft.deleted` event.',
)

export type InboxDraftEventDataSchema = typeof InboxDraftEventDataSchema.infer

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
}).describe('The data of an `inbox.draft.sent` event.')

export type InboxDraftSentEventDataSchema = typeof InboxDraftSentEventDataSchema.infer

export const InboxCreatedEventSchema = type({
  type: type("'inbox.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxEventDataSchema,
})

export type InboxCreatedEventSchema = typeof InboxCreatedEventSchema.infer

export const InboxUpdatedEventSchema = type({
  type: type("'inbox.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxEventDataSchema,
})

export type InboxUpdatedEventSchema = typeof InboxUpdatedEventSchema.infer

export const InboxDeletedEventSchema = type({
  type: type("'inbox.deleted'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxDeletedEventDataSchema,
})

export type InboxDeletedEventSchema = typeof InboxDeletedEventSchema.infer

export const InboxThreadCreatedEventSchema = type({
  type: type("'inbox.thread.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadEmailEventDataSchema,
})

export type InboxThreadCreatedEventSchema = typeof InboxThreadCreatedEventSchema.infer

export const InboxEmailReceivedEventSchema = type({
  type: type("'inbox.email.received'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadEmailEventDataSchema,
})

export type InboxEmailReceivedEventSchema = typeof InboxEmailReceivedEventSchema.infer

export const InboxEmailSentEventSchema = type({
  type: type("'inbox.email.sent'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadEmailEventDataSchema,
})

export type InboxEmailSentEventSchema = typeof InboxEmailSentEventSchema.infer

export const InboxThreadFolderUpdatedEventSchema = type({
  type: type("'inbox.thread.folder.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadFolderUpdatedEventDataSchema,
})

export type InboxThreadFolderUpdatedEventSchema = typeof InboxThreadFolderUpdatedEventSchema.infer

export const InboxThreadAssignedEventSchema = type({
  type: type("'inbox.thread.assigned'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadAssignedEventDataSchema,
})

export type InboxThreadAssignedEventSchema = typeof InboxThreadAssignedEventSchema.infer

export const InboxThreadUnassignedEventSchema = type({
  type: type("'inbox.thread.unassigned'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadUnassignedEventDataSchema,
})

export type InboxThreadUnassignedEventSchema = typeof InboxThreadUnassignedEventSchema.infer

export const InboxThreadLabelsUpdatedEventSchema = type({
  type: type("'inbox.thread.labels.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxThreadLabelsUpdatedEventDataSchema,
})

export type InboxThreadLabelsUpdatedEventSchema = typeof InboxThreadLabelsUpdatedEventSchema.infer

export const InboxDraftCreatedEventSchema = type({
  type: type("'inbox.draft.created'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxDraftEventDataSchema,
})

export type InboxDraftCreatedEventSchema = typeof InboxDraftCreatedEventSchema.infer

export const InboxDraftUpdatedEventSchema = type({
  type: type("'inbox.draft.updated'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxDraftEventDataSchema,
})

export type InboxDraftUpdatedEventSchema = typeof InboxDraftUpdatedEventSchema.infer

export const InboxDraftSentEventSchema = type({
  type: type("'inbox.draft.sent'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxDraftSentEventDataSchema,
})

export type InboxDraftSentEventSchema = typeof InboxDraftSentEventSchema.infer

export const InboxDraftDeletedEventSchema = type({
  type: type("'inbox.draft.deleted'").describe('The event type.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was emitted.'),
  data: InboxDraftEventDataSchema,
})

export type InboxDraftDeletedEventSchema = typeof InboxDraftDeletedEventSchema.infer
