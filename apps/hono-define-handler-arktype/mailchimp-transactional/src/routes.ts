import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiKeySchema = type({
  key: type('string').describe('A valid Mandrill API key'),
  '+': 'reject',
}).describe('API key field included in request bodies.')

export type ApiKey = typeof ApiKeySchema.infer

export const ErrorSchema = type({
  status: type('string').describe('Status of the response, typically "error"'),
  code: type('number.integer').describe('Numeric error code'),
  name: type('string').describe('Machine-friendly error name'),
  message: type('string').describe('Human-readable error message'),
  '+': 'reject',
}).describe('Standard error payload returned on API errors.')

export type Error = typeof ErrorSchema.infer

export const ExportNotFoundErrorSchema = ErrorSchema.describe('Unknown export job')

export type ExportNotFoundError = typeof ExportNotFoundErrorSchema.infer

export const IPInvalidCustomDnsErrorSchema = ErrorSchema.describe(
  'Invalid custom DNS configuration',
)

export type IPInvalidCustomDnsError = typeof IPInvalidCustomDnsErrorSchema.infer

export const IPInvalidDeletePoolErrorSchema = ErrorSchema.describe(
  'Cannot delete default pool or non-empty pool',
)

export type IPInvalidDeletePoolError = typeof IPInvalidDeletePoolErrorSchema.infer

export const IPInvalidEmptyDefaultPoolErrorSchema = ErrorSchema.describe(
  'Cannot leave default pool empty',
)

export type IPInvalidEmptyDefaultPoolError = typeof IPInvalidEmptyDefaultPoolErrorSchema.infer

export const IPNotFoundErrorSchema = ErrorSchema.describe('Unknown dedicated IP')

export type IPNotFoundError = typeof IPNotFoundErrorSchema.infer

export const IPOrPoolNotFoundErrorSchema = ErrorSchema.describe('Unknown IP or pool')

export type IPOrPoolNotFoundError = typeof IPOrPoolNotFoundErrorSchema.infer

export const IPPoolNotFoundErrorSchema = ErrorSchema.describe('Unknown IP pool')

export type IPPoolNotFoundError = typeof IPPoolNotFoundErrorSchema.infer

export const InboundDomainNotFoundErrorSchema = ErrorSchema.describe('Unknown inbound domain')

export type InboundDomainNotFoundError = typeof InboundDomainNotFoundErrorSchema.infer

export const InboundRouteNotFoundErrorSchema = ErrorSchema.describe('Unknown inbound route')

export type InboundRouteNotFoundError = typeof InboundRouteNotFoundErrorSchema.infer

export const InvalidKeyErrorSchema = type(ErrorSchema)
  .and(type({ 'name?': "'Invalid_Key'", 'code?': '401' }))
  .describe('The provided API key is not valid or is missing.')

export type InvalidKeyError = typeof InvalidKeyErrorSchema.infer

export const MctemplateInvalidVersionErrorSchema = ErrorSchema.describe(
  'Invalid mc_template_version parameter',
)

export type MctemplateInvalidVersionError = typeof MctemplateInvalidVersionErrorSchema.infer

export const MctemplateNotFoundErrorSchema = ErrorSchema.describe('Mailchimp template not found')

export type MctemplateNotFoundError = typeof MctemplateNotFoundErrorSchema.infer

export const MessageNotFoundErrorSchema = ErrorSchema.describe('Message not found')

export type MessageNotFoundError = typeof MessageNotFoundErrorSchema.infer

export const MessageServiceUnavailableErrorSchema = ErrorSchema.describe('Service unavailable')

export type MessageServiceUnavailableError = typeof MessageServiceUnavailableErrorSchema.infer

export const MessageSmsSubaccountNotFoundErrorSchema = ErrorSchema.describe(
  'Unknown subaccount for SMS message',
)

export type MessageSmsSubaccountNotFoundError = typeof MessageSmsSubaccountNotFoundErrorSchema.infer

export const MessageSubaccountNotFoundErrorSchema = ErrorSchema.describe('Unknown subaccount')

export type MessageSubaccountNotFoundError = typeof MessageSubaccountNotFoundErrorSchema.infer

export const MessageTemplateOrSubaccountNotFoundErrorSchema = ErrorSchema.describe(
  'Template or subaccount not found',
)

export type MessageTemplateOrSubaccountNotFoundError =
  typeof MessageTemplateOrSubaccountNotFoundErrorSchema.infer

export const MetadataNotFoundErrorSchema = ErrorSchema.describe('Unknown metadata field')

export type MetadataNotFoundError = typeof MetadataNotFoundErrorSchema.infer

export const PaymentRequiredErrorSchema = type(ErrorSchema)
  .and(type({ 'name?': "'PaymentRequired'", 'code?': '10' }))
  .describe(
    'The account does not have the required paid plan or billing status to perform this action.',
  )

export type PaymentRequiredError = typeof PaymentRequiredErrorSchema.infer

export const RejectEmailNotFoundErrorSchema = ErrorSchema.describe(
  'Email not found in rejection list or unknown subaccount',
)

export type RejectEmailNotFoundError = typeof RejectEmailNotFoundErrorSchema.infer

export const RejectPhoneNotFoundErrorSchema = ErrorSchema.describe(
  'Phone number not found in rejection list or unknown subaccount',
)

export type RejectPhoneNotFoundError = typeof RejectPhoneNotFoundErrorSchema.infer

export const RejectSubaccountNotFoundErrorSchema = ErrorSchema.describe('Unknown subaccount')

export type RejectSubaccountNotFoundError = typeof RejectSubaccountNotFoundErrorSchema.infer

export const RequestLimitExceededErrorSchema = type(ErrorSchema)
  .and(type({ 'name?': "'RequestLimitExceeded'", 'code?': '429' }))
  .describe('The request has been rate-limited. Slow down and retry after a brief delay.')

export type RequestLimitExceededError = typeof RequestLimitExceededErrorSchema.infer

export const SenderCannotDeleteVerifiedErrorSchema = ErrorSchema.describe(
  'Cannot delete verified sender domain',
)

export type SenderCannotDeleteVerifiedError = typeof SenderCannotDeleteVerifiedErrorSchema.infer

export const SenderDomainNotFoundErrorSchema = ErrorSchema.describe('Unknown sender domain')

export type SenderDomainNotFoundError = typeof SenderDomainNotFoundErrorSchema.infer

export const SenderNotFoundErrorSchema = ErrorSchema.describe('Unknown sender')

export type SenderNotFoundError = typeof SenderNotFoundErrorSchema.infer

export const ServerErrorSchema = ErrorSchema.describe(
  'An unexpected internal server error occurred.',
)

export type ServerError = typeof ServerErrorSchema.infer

export const SubaccountNotFoundErrorSchema = ErrorSchema.describe('Unknown subaccount')

export type SubaccountNotFoundError = typeof SubaccountNotFoundErrorSchema.infer

export const TagInvalidNameErrorSchema = ErrorSchema.describe('Invalid tag name')

export type TagInvalidNameError = typeof TagInvalidNameErrorSchema.infer

export const TemplateInvalidDataErrorSchema = ErrorSchema.describe('Invalid template data')

export type TemplateInvalidDataError = typeof TemplateInvalidDataErrorSchema.infer

export const TemplateNotFoundErrorSchema = ErrorSchema.describe('Template not found')

export type TemplateNotFoundError = typeof TemplateNotFoundErrorSchema.infer

export const UrlCannotDeleteVerifiedErrorSchema = ErrorSchema.describe(
  'Cannot delete verified tracking domain',
)

export type UrlCannotDeleteVerifiedError = typeof UrlCannotDeleteVerifiedErrorSchema.infer

export const UrlInvalidDomainErrorSchema = ErrorSchema.describe('Invalid tracking domain')

export type UrlInvalidDomainError = typeof UrlInvalidDomainErrorSchema.infer

export const UrlNotFoundErrorSchema = ErrorSchema.describe('Unknown tracking domain')

export type UrlNotFoundError = typeof UrlNotFoundErrorSchema.infer

export const ValidationErrorSchema = type(ErrorSchema)
  .and(type({ 'name?': "'ValidationError'" }))
  .describe('One or more request parameters failed validation.')

export type ValidationError = typeof ValidationErrorSchema.infer

export const WebhookNotFoundErrorSchema = ErrorSchema.describe('Unknown webhook')

export type WebhookNotFoundError = typeof WebhookNotFoundErrorSchema.infer

export const MergeVarSchema = type({
  'name?': type('string').describe('Merge variable name (case-insensitive, may not start with _)'),
  'content?': type('string').describe('Content value for the merge variable'),
}).describe('Merge variable for template content injection')

export type MergeVar = typeof MergeVarSchema.infer

export const SenderSchema = type({
  'address?': type('string.email').describe("The sender's email address"),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC timestamp when first seen'),
  'sent?': type('number.integer').describe('Total messages sent by this sender'),
  'hard_bounces?': type('number.integer').describe('Total number of hard bounces by this sender'),
  'soft_bounces?': type('number.integer').describe('Total number of soft bounces by this sender'),
  'rejects?': type('number.integer').describe('Total number of rejected messages by this sender'),
  'complaints?': type('number.integer').describe('Total number of spam complaints for this sender'),
  'unsubs?': type('number.integer').describe(
    'Total number of unsubscribe requests for this sender',
  ),
  'opens?': type('number.integer').describe(
    'Total number of times messages by this sender have been opened',
  ),
  'clicks?': type('number.integer').describe('Total number of tracked URL clicks by this sender'),
  'unique_clicks?': type('number.integer').describe(
    'Number of unique clicks for emails sent by this sender',
  ),
  'unique_opens?': type('number.integer').describe(
    'Number of unique opens for emails sent by this sender',
  ),
}).describe('Information about a sending address used by the account.')

export type Sender = typeof SenderSchema.infer

export const StatsWindowSchema = type({
  'sent?': type('number.integer').describe('Number of emails sent'),
  'hard_bounces?': type('number.integer').describe('Number of emails that hard bounced'),
  'soft_bounces?': type('number.integer').describe('Number of emails that soft bounced'),
  'rejects?': type('number.integer').describe('Number of emails rejected'),
  'complaints?': type('number.integer').describe('Number of spam complaints'),
  'unsubs?': type('number.integer').describe('Number of unsubscribe requests'),
  'opens?': type('number.integer').describe('Number of times emails were opened'),
  'unique_opens?': type('number.integer').describe('Number of unique opens'),
  'clicks?': type('number.integer').describe('Number of tracked URL clicks'),
  'unique_clicks?': type('number.integer').describe('Number of unique clicks'),
  '+': 'reject',
}).describe('Aggregate sending statistics for a time window')

export type StatsWindow = typeof StatsWindowSchema.infer

export const AllowlistsAddRequestSchema = type(ApiKeySchema)
  .and(
    type({
      email: type('string.email').describe('An email address to add to the allowlist'),
      'comment?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('An optional description of why the email was added to the allowlist'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for adding an email to the allowlist')

export type AllowlistsAddRequest = typeof AllowlistsAddRequestSchema.infer

export const AllowlistsAddResponseSchema = type({
  email: type('string.email').describe('The email address you provided'),
  added: type('boolean').describe('Whether the operation succeeded'),
  '+': 'reject',
}).describe('Response for adding an email to the allowlist')

export type AllowlistsAddResponse = typeof AllowlistsAddResponseSchema.infer

export const AllowlistsDeleteRequestSchema = type(ApiKeySchema)
  .and(
    type({
      email: type('string.email').describe('The email address to remove from the allowlist'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for removing an email from the allowlist')

export type AllowlistsDeleteRequest = typeof AllowlistsDeleteRequestSchema.infer

export const AllowlistsDeleteResponseSchema = type({
  email: type('string.email').describe('The email address that was removed from the allowlist'),
  deleted: type('boolean').describe('Whether the address was deleted successfully'),
  '+': 'reject',
}).describe('Response for removing an email from the allowlist')

export type AllowlistsDeleteResponse = typeof AllowlistsDeleteResponseSchema.infer

export const AllowlistsListRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'email?': type('string').describe('An optional email address or prefix to search by'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for retrieving the allowlist')

export type AllowlistsListRequest = typeof AllowlistsListRequestSchema.infer

export const AllowlistsListResponseSchema = type(
  type({
    email: type('string.email').describe('The email address that is allowlisted'),
    detail: type('string').describe('A description of why the email was allowlisted'),
    created_at: type('string')
      .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .describe('When the email was added to the allowlist'),
    '+': 'reject',
  }),
)
  .array()
  .describe('Response containing up to 1000 allowlist entries')

export type AllowlistsListResponse = typeof AllowlistsListResponseSchema.infer

export const ExportsActivityRequestSchema = type({
  key: ApiKeySchema,
  'notify_email?': type('string.email').describe(
    'Optional email address to notify when the export job has finished',
  ),
  'date_from?': type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    .describe('Start date as a UTC string in YYYY-MM-DD HH:MM:SS format'),
  'date_to?': type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    .describe('End date as a UTC string in YYYY-MM-DD HH:MM:SS format'),
  'tags?': type(type('string').describe('A tag name'))
    .array()
    .describe(
      'Array of tag names to narrow the export to; will match messages that contain ANY of the tags',
    ),
  'senders?': type(type('string.email').describe('A sender email address'))
    .array()
    .describe('Array of sender email addresses to narrow the export to'),
  'states?': type(
    type("'sent' | 'rejected' | 'bounced' | 'soft-bounced' | 'spam' | 'unsub'").describe(
      'A message state',
    ),
  )
    .array()
    .describe(
      'Array of message states to narrow the export to; messages with ANY of the states will be included',
    ),
  'api_keys?': type(type('string').describe('An API key associated with your account'))
    .array()
    .describe(
      'Array of API keys to narrow the export to; messages sent with ANY of the keys will be included',
    ),
}).describe('Request parameters for exporting activity history with optional filters')

export type ExportsActivityRequest = typeof ExportsActivityRequestSchema.infer

export const ExportSchema = type({
  id: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)
    .describe('Unique identifier for this export job'),
  created_at: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    .describe('Date and time the export job was created in UTC YYYY-MM-DD HH:MM:SS format'),
  type: type("'reject' | 'whitelist' | 'allowlist' | 'activity'").describe('Type of export job'),
  'finished_at?': type(type('string').and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/))
    .or('null')
    .describe(
      'Date and time the export job finished in UTC YYYY-MM-DD HH:MM:SS format, or null if not finished',
    ),
  state: type("'waiting' | 'working' | 'complete' | 'error'").describe(
    'Current state of the export job',
  ),
  'result_url?': type('string.url | null').describe(
    'URL to download the export results when job is complete, or null if not ready',
  ),
}).describe('Export job information including status and download URL when complete')

export type Export = typeof ExportSchema.infer

export const ExportsActivityResponseSchema = ExportSchema

export type ExportsActivityResponse = typeof ExportsActivityResponseSchema.infer

export const ExportsAllowlistRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'notify_email?': type('string.email').describe(
        'Optional email address to notify when the export job has finished',
      ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for exporting the rejection allowlist')

export type ExportsAllowlistRequest = typeof ExportsAllowlistRequestSchema.infer

export const ExportsAllowlistResponseSchema = ExportSchema

export type ExportsAllowlistResponse = typeof ExportsAllowlistResponseSchema.infer

export const ExportsInfoRequestSchema = type(ApiKeySchema)
  .and(type({ id: type('string').describe('Export job identifier'), '+': 'reject' }))
  .describe('Request payload for retrieving export job information')

export type ExportsInfoRequest = typeof ExportsInfoRequestSchema.infer

export const ExportsInfoResponseSchema = ExportSchema

export type ExportsInfoResponse = typeof ExportsInfoResponseSchema.infer

export const ExportsListRequestSchema = ApiKeySchema.describe(
  'Request payload for listing export jobs',
)

export type ExportsListRequest = typeof ExportsListRequestSchema.infer

export const ExportsListResponseSchema = type(ExportSchema)
  .array()
  .describe('List of export jobs for the account')

export type ExportsListResponse = typeof ExportsListResponseSchema.infer

export const ExportsRejectsRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'notify_email?': type('string.email').describe(
        'Optional email address to notify when the export job has finished',
      ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for exporting the rejection blacklist')

export type ExportsRejectsRequest = typeof ExportsRejectsRequestSchema.infer

export const ExportsRejectsResponseSchema = ExportSchema

export type ExportsRejectsResponse = typeof ExportsRejectsResponseSchema.infer

export const ExportsWhitelistRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'notify_email?': type('string.email').describe(
        'Optional email address to notify when the export job has finished',
      ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for exporting the rejection allowlist (legacy endpoint)')

export type ExportsWhitelistRequest = typeof ExportsWhitelistRequestSchema.infer

export const ExportsWhitelistResponseSchema = ExportSchema

export type ExportsWhitelistResponse = typeof ExportsWhitelistResponseSchema.infer

export const IPsCancelWarmupRequestSchema = type(ApiKeySchema)
  .and(type({ ip: type('string').describe('A dedicated IP address'), '+': 'reject' }))
  .describe('Request payload for cancelling the warmup process for a dedicated IP')

export type IPsCancelWarmupRequest = typeof IPsCancelWarmupRequestSchema.infer

export const IPsWarmupStatusSchema = type({
  warming_up: type('boolean').describe('Whether the IP is currently in warmup mode'),
  'start_at?': type('string | null').describe(
    'The start time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
  ),
  'end_at?': type('string | null').describe(
    'The end date and time for the warmup process as a UTC string in YYYY-MM-DD HH:MM:SS format',
  ),
}).describe("Information about an IP's warmup status and schedule")

export type IPsWarmupStatus = typeof IPsWarmupStatusSchema.infer

export const IPSchema = type({
  ip: type('string.ip.v4').describe('The IP address (IPv4)'),
  created_at: type('string').describe(
    'The date and time that the dedicated IP was created as a UTC string in YYYY-MM-DD HH:MM:SS format',
  ),
  pool: type('string').describe('The name of the pool that this dedicated IP belongs to'),
  domain: type('string').describe('The domain name (reverse DNS) of this dedicated IP'),
  custom_dns: type({
    enabled: type('boolean').describe('Whether custom DNS has been configured for this IP'),
    valid: type('boolean').describe("Whether the IP's custom DNS is currently valid"),
    'error?': type('string | null').describe(
      "If the IP's custom DNS is invalid, this will include details about the error",
    ),
  }).describe("Information about the IP's custom DNS configuration"),
  warmup: IPsWarmupStatusSchema.describe("Information about the IP's warmup status"),
}).describe(
  'Information about a dedicated IP address including warmup status and custom DNS configuration',
)

export type IP = typeof IPSchema.infer

export const IPsCancelWarmupResponseSchema = IPSchema

export type IPsCancelWarmupResponse = typeof IPsCancelWarmupResponseSchema.infer

export const IPsCheckCustomDnsRequestSchema = type(ApiKeySchema)
  .and(
    type({
      ip: type('string').describe('A dedicated IP address'),
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('The domain name to test'),
      '+': 'reject',
    }),
  )
  .describe(
    'Request payload for testing whether a domain name is valid for use as the custom reverse DNS for a dedicated IP',
  )

export type IPsCheckCustomDnsRequest = typeof IPsCheckCustomDnsRequestSchema.infer

export const IPsCheckCustomDnsResponseSchema = type({
  valid: type('boolean').describe(
    'Whether the domain name has a correctly-configured A record pointing to the IP address',
  ),
  'error?': type('string | null').describe(
    "If valid is false, this will contain details about why the domain's A record is incorrect",
  ),
}).describe('Validation results for custom DNS domain configuration')

export type IPsCheckCustomDnsResponse = typeof IPsCheckCustomDnsResponseSchema.infer

export const IPsCreatePoolRequestSchema = type(ApiKeySchema)
  .and(type({ pool: type('string').describe('The name of a pool to create'), '+': 'reject' }))
  .describe('Request payload for creating a dedicated IP pool')

export type IPsCreatePoolRequest = typeof IPsCreatePoolRequestSchema.infer

export const IPsPoolSchema = type({
  name: type('string').describe("This pool's name"),
  created_at: type('string').describe(
    'The date and time that this pool was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS format',
  ),
  ips: type(IPSchema).array().describe('The dedicated IPs in this pool'),
}).describe('Information about a dedicated IP pool including all IPs in the pool')

export type IPsPool = typeof IPsPoolSchema.infer

export const IPsCreatePoolResponseSchema = IPsPoolSchema

export type IPsCreatePoolResponse = typeof IPsCreatePoolResponseSchema.infer

export const IPsDeletePoolRequestSchema = type(ApiKeySchema)
  .and(type({ pool: type('string').describe('The name of a pool to delete'), '+': 'reject' }))
  .describe('Request payload for deleting a dedicated IP pool')

export type IPsDeletePoolRequest = typeof IPsDeletePoolRequestSchema.infer

export const IPsDeletePoolResponseSchema = type({
  pool: type('string').describe('The name of the pool that was deleted'),
  deleted: type('boolean').describe('Whether the pool was successfully deleted'),
}).describe('Response for dedicated IP pool deletion operation')

export type IPsDeletePoolResponse = typeof IPsDeletePoolResponseSchema.infer

export const IPsDeleteRequestSchema = type(ApiKeySchema)
  .and(
    type({
      ip: type('string').describe('The dedicated IP to remove from your account'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for deleting a dedicated IP')

export type IPsDeleteRequest = typeof IPsDeleteRequestSchema.infer

export const IPsDeleteResponseSchema = type({
  ip: type('string').describe('The IP address that was deleted'),
  deleted: type('boolean').describe('Whether the IP was successfully deleted'),
}).describe('Response for dedicated IP deletion operation')

export type IPsDeleteResponse = typeof IPsDeleteResponseSchema.infer

export const IPsInfoRequestSchema = type(ApiKeySchema)
  .and(type({ ip: type('string').describe('A dedicated IP address'), '+': 'reject' }))
  .describe('Request payload for retrieving information about a single dedicated IP')

export type IPsInfoRequest = typeof IPsInfoRequestSchema.infer

export const IPsInfoResponseSchema = IPSchema

export type IPsInfoResponse = typeof IPsInfoResponseSchema.infer

export const IPsListPoolsRequestSchema = ApiKeySchema.describe(
  'Request payload for listing dedicated IP pools',
)

export type IPsListPoolsRequest = typeof IPsListPoolsRequestSchema.infer

export const IPsListPoolsResponseSchema = type(IPsPoolSchema)
  .array()
  .describe('Array of dedicated IP pool information')

export type IPsListPoolsResponse = typeof IPsListPoolsResponseSchema.infer

export const IPsListRequestSchema = ApiKeySchema.describe(
  'Request payload for listing dedicated IPs',
)

export type IPsListRequest = typeof IPsListRequestSchema.infer

export const IPsListResponseSchema = type(IPSchema)
  .array()
  .describe('Array of dedicated IP information')

export type IPsListResponse = typeof IPsListResponseSchema.infer

export const IPsPoolInfoRequestSchema = type(ApiKeySchema)
  .and(type({ pool: type('string').describe('A pool name'), '+': 'reject' }))
  .describe('Request payload for describing a single dedicated IP pool')

export type IPsPoolInfoRequest = typeof IPsPoolInfoRequestSchema.infer

export const IPsPoolInfoResponseSchema = IPsPoolSchema

export type IPsPoolInfoResponse = typeof IPsPoolInfoResponseSchema.infer

export const IPsProvisionRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'warmup?': type('boolean').describe('Whether to enable warmup mode for the IP'),
      'pool?': type('string | null').describe(
        "The ID of the pool to add the dedicated IP to, or null to use your account's default pool",
      ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for provisioning an additional dedicated IP')

export type IPsProvisionRequest = typeof IPsProvisionRequestSchema.infer

export const IPsProvisionResponseSchema = type({
  requested_at: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(?:\.\d+)?$/)
    .describe(
      'The date and time that the request was created as a UTC timestamp in YYYY-MM-DD HH:MM:SS[.fraction] format',
    ),
}).describe('Response for dedicated IP provisioning request')

export type IPsProvisionResponse = typeof IPsProvisionResponseSchema.infer

export const IPsSetCustomDnsRequestSchema = type(ApiKeySchema)
  .and(
    type({
      ip: type('string').describe('A dedicated IP address'),
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe("A domain name to set as the dedicated IP's custom DNS name"),
      '+': 'reject',
    }),
  )
  .describe('Request payload for configuring the custom DNS name for a dedicated IP')

export type IPsSetCustomDnsRequest = typeof IPsSetCustomDnsRequestSchema.infer

export const IPsSetCustomDnsResponseSchema = IPSchema

export type IPsSetCustomDnsResponse = typeof IPsSetCustomDnsResponseSchema.infer

export const IPsSetPoolRequestSchema = type(ApiKeySchema)
  .and(
    type({
      ip: type('string').describe('A dedicated IP address'),
      pool: type('string').describe('The name of the new pool to add the dedicated IP to'),
      'create_pool?': type('boolean').describe(
        'Whether to create the pool if it does not exist; if false and the pool does not exist, an Unknown_Pool will be thrown',
      ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for moving a dedicated IP to a different pool')

export type IPsSetPoolRequest = typeof IPsSetPoolRequestSchema.infer

export const IPsSetPoolResponseSchema = IPSchema

export type IPsSetPoolResponse = typeof IPsSetPoolResponseSchema.infer

export const IPsStartWarmupRequestSchema = type(ApiKeySchema)
  .and(type({ ip: type('string').describe('A dedicated IP address'), '+': 'reject' }))
  .describe('Request payload for beginning the warmup process for a dedicated IP')

export type IPsStartWarmupRequest = typeof IPsStartWarmupRequestSchema.infer

export const IPsStartWarmupResponseSchema = IPSchema

export type IPsStartWarmupResponse = typeof IPsStartWarmupResponseSchema.infer

export const InboundAddDomainRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('A domain name for inbound email delivery'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for adding an inbound domain')

export type InboundAddDomainRequest = typeof InboundAddDomainRequestSchema.infer

export const InboundDomainSchema = type({
  domain: type('string').describe('The inbound domain name'),
  created_at: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)
    .describe('When the domain was added to the account (UTC YYYY-MM-DD HH:MM:SS.microseconds)'),
  valid_mx: type('boolean').describe(
    'Whether the MX records are properly configured for inbound delivery',
  ),
  '+': 'reject',
}).describe('Inbound email domain configuration and status')

export type InboundDomain = typeof InboundDomainSchema.infer

export const InboundAddDomainResponseSchema = InboundDomainSchema

export type InboundAddDomainResponse = typeof InboundAddDomainResponseSchema.infer

export const InboundAddRouteRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('An existing inbound domain'),
      pattern: type('string').describe('The search pattern that the mailbox name should match'),
      url: type('string').describe('The webhook URL where the inbound messages will be published'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for adding a new mailbox route to an inbound domain')

export type InboundAddRouteRequest = typeof InboundAddRouteRequestSchema.infer

export const InboundRouteSchema = type({
  id: type('string').describe('The unique identifier of the route'),
  pattern: type('string').describe('The search pattern that the mailbox name should match'),
  url: type('string.url').describe('The webhook URL where inbound messages will be published'),
  '+': 'reject',
}).describe('Mailbox routing rule for inbound emails')

export type InboundRoute = typeof InboundRouteSchema.infer

export const InboundAddRouteResponseSchema = InboundRouteSchema

export type InboundAddRouteResponse = typeof InboundAddRouteResponseSchema.infer

export const InboundCheckDomainRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('A domain name for inbound email delivery'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for checking an inbound domain')

export type InboundCheckDomainRequest = typeof InboundCheckDomainRequestSchema.infer

export const InboundCheckDomainResponseSchema = InboundDomainSchema

export type InboundCheckDomainResponse = typeof InboundCheckDomainResponseSchema.infer

export const InboundDeleteDomainRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('A domain name for inbound email delivery'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for deleting an inbound domain')

export type InboundDeleteDomainRequest = typeof InboundDeleteDomainRequestSchema.infer

export const InboundDeleteDomainResponseSchema = InboundDomainSchema

export type InboundDeleteDomainResponse = typeof InboundDeleteDomainResponseSchema.infer

export const InboundDeleteRouteRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string').describe('The unique identifier of an existing route'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for deleting an existing inbound mailbox route')

export type InboundDeleteRouteRequest = typeof InboundDeleteRouteRequestSchema.infer

export const InboundDeleteRouteResponseSchema = InboundRouteSchema

export type InboundDeleteRouteResponse = typeof InboundDeleteRouteResponseSchema.infer

export const InboundDomainsRequestSchema = ApiKeySchema.describe(
  'Request payload for listing inbound domains',
)

export type InboundDomainsRequest = typeof InboundDomainsRequestSchema.infer

export const InboundDomainsResponseSchema = type(InboundDomainSchema)
  .array()
  .describe('List of inbound domains associated with the account')

export type InboundDomainsResponse = typeof InboundDomainsResponseSchema.infer

export const InboundRoutesRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('The domain to check'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for listing mailbox routes for an inbound domain')

export type InboundRoutesRequest = typeof InboundRoutesRequestSchema.infer

export const InboundRoutesResponseSchema = type(InboundRouteSchema)
  .array()
  .describe('List of mailbox routes for an inbound domain')

export type InboundRoutesResponse = typeof InboundRoutesResponseSchema.infer

export const InboundSendRawRequestSchema = type(ApiKeySchema)
  .and(
    type({
      raw_message: type('string').describe('The full MIME document of an email message'),
      'to?': type('string.email[] | null').describe(
        "Optionally define the recipients to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
      ),
      'mail_from?': type('string.email | null').describe(
        'The address specified in the MAIL FROM stage of the SMTP conversation',
      ),
      'helo?': type('string | null').describe('The hostname provided during HELO'),
      'client_address?': type('string | null').describe("The remote host's IP address"),
      '+': 'reject',
    }),
  )
  .describe('Request payload for sending a raw MIME document to the inbound hook')

export type InboundSendRawRequest = typeof InboundSendRawRequestSchema.infer

export const InboundSendRawResponseSchema = type(
  type(
    type({
      email: type('string.email').describe('The email address that was processed'),
      pattern: type('string').describe('The route pattern that matched this email'),
      url: type('string.url').describe('The webhook URL where this message was sent'),
    }),
  )
    .array()
    .describe('Array of processing results showing matched routes'),
)
  .or(type('unknown').describe('Null when no recipients are processed or message is invalid'))
  .describe('Response from processing raw MIME message')

export type InboundSendRawResponse = typeof InboundSendRawResponseSchema.infer

export const InboundUpdateRouteRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string').describe('The unique identifier of an existing mailbox route'),
      'pattern?': type('string | null').describe(
        'The search pattern that the mailbox name should match (null to leave unchanged)',
      ),
      'url?': type('string.url | null').describe(
        'The webhook URL where the inbound messages will be published (null to leave unchanged)',
      ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for updating an existing inbound mailbox route')

export type InboundUpdateRouteRequest = typeof InboundUpdateRouteRequestSchema.infer

export const InboundUpdateRouteResponseSchema = InboundRouteSchema

export type InboundUpdateRouteResponse = typeof InboundUpdateRouteResponseSchema.infer

export const MctemplatesInfoRequestSchema = type(ApiKeySchema)
  .and(
    type({
      mc_template_id: type('number.integer').describe('The Mailchimp template ID'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for getting Mailchimp Transactional template information')

export type MctemplatesInfoRequest = typeof MctemplatesInfoRequestSchema.infer

export const MctemplatesMcTemplateSchema = type({
  mc_template_id: type('number.integer').describe('Mailchimp template ID'),
  mc_template_name: type('string').describe('Template name'),
  labels: type('string[]').describe('Array of labels (always empty for transactional templates)'),
  code: type('string').describe('Template HTML (draft version)'),
  subject: type('string').describe('Default subject line'),
  from_email: type('string').describe('Default sending address'),
  from_name: type('string').describe('Default from name'),
  text: type('string').describe('Template text (draft version)'),
  publish_code: type('string').describe('Template HTML (published version)'),
  publish_text: type('string').describe('Template text (published version)'),
  published_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when template was published in UTC YYYY-MM-DD HH:MM:SS format'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format'),
  draft_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
  ),
  is_broken_template: type('boolean').describe('Whether template has rendering errors'),
}).describe(
  'Mailchimp Transactional template information including content, metadata, and settings',
)

export type MctemplatesMcTemplate = typeof MctemplatesMcTemplateSchema.infer

export const MctemplatesInfoResponseSchema = MctemplatesMcTemplateSchema.describe(
  'Mailchimp Transactional template information',
)

export type MctemplatesInfoResponse = typeof MctemplatesInfoResponseSchema.infer

export const MctemplatesListRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'search_query?': type('string | null').describe('Optional search query to filter templates'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for listing Mailchimp Transactional templates')

export type MctemplatesListRequest = typeof MctemplatesListRequestSchema.infer

export const MctemplatesListResponseSchema = type(MctemplatesMcTemplateSchema)
  .array()
  .describe('Array of Mailchimp Transactional templates')

export type MctemplatesListResponse = typeof MctemplatesListResponseSchema.infer

export const MctemplatesRenderRequestSchema = type(ApiKeySchema)
  .and(
    type({
      mc_template_id: type('number.integer').describe('The Mailchimp template ID'),
      'mc_template_version?': type("'published' | 'draft'").describe(
        'The template version to render - "published" or "draft"',
      ),
      'merge_vars?': type(
        type(
          type({
            'name?': type('string').describe('Variable name'),
            'content?': type('string').describe('Variable value'),
          }),
        ).array(),
      )
        .or('null')
        .describe('Optional merge variables to inject into the template'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for rendering a Mailchimp Transactional template')

export type MctemplatesRenderRequest = typeof MctemplatesRenderRequestSchema.infer

export const MctemplatesRenderResponseSchema = type({
  html: type('string').describe('Rendered HTML with merge variables applied'),
}).describe('Rendered Mailchimp Transactional template with merge variables applied')

export type MctemplatesRenderResponse = typeof MctemplatesRenderResponseSchema.infer

export const MctemplatesTimeSeriesSchema = type({
  sent: type('number.integer').describe('Number of emails sent during the hour'),
  hard_bounces: type('number.integer').describe(
    'Number of emails that hard bounced during the hour',
  ),
  soft_bounces: type('number.integer').describe(
    'Number of emails that soft bounced during the hour',
  ),
  rejects: type('number.integer').describe('Number of emails rejected during the hour'),
  complaints: type('number.integer').describe('Number of spam complaints received during the hour'),
  unsubs: type('number.integer').describe(
    'Number of unsubscribe requests received during the hour',
  ),
  opens: type('number.integer').describe('Number of emails opened during the hour'),
  unique_opens: type('number.integer').describe(
    'Number of unique opens generated by messages sent during the hour',
  ),
  clicks: type('number.integer').describe('Number of tracked URLs clicked during the hour'),
  unique_clicks: type('number.integer').describe(
    'Number of unique clicks generated by messages sent during the hour',
  ),
  time: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    .describe('The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format'),
  '+': 'reject',
}).describe('Hourly statistics for a Mailchimp Transactional template in a specific time period')

export type MctemplatesTimeSeries = typeof MctemplatesTimeSeriesSchema.infer

export const MctemplatesTimeSeriesRequestSchema = type(ApiKeySchema)
  .and(
    type({
      mc_template_id: type('number.integer').describe('The Mailchimp template ID'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for getting Mailchimp Transactional template time series data')

export type MctemplatesTimeSeriesRequest = typeof MctemplatesTimeSeriesRequestSchema.infer

export const MctemplatesTimeSeriesResponseSchema = type(MctemplatesTimeSeriesSchema)
  .array()
  .describe('Array of hourly stats for the last 30 days for a Mailchimp Transactional template')

export type MctemplatesTimeSeriesResponse = typeof MctemplatesTimeSeriesResponseSchema.infer

export const MessagesCancelScheduledRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string').describe(
        'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
      ),
    }),
  )
  .describe('Request body for messages/cancel-scheduled')

export type MessagesCancelScheduledRequest = typeof MessagesCancelScheduledRequestSchema.infer

export const MessagesScheduledSchema = type({
  _id: type('string').describe('The message unique identifier'),
  created_at: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    .describe('When the message was created'),
  send_at: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    .describe('When the message is scheduled to be sent'),
  from_email: type('string.email').describe('The sender email address'),
  to: type('string.email').describe('The recipient email address'),
  subject: type('string').describe('The message subject'),
}).describe('Information about a scheduled message')

export type MessagesScheduled = typeof MessagesScheduledSchema.infer

export const MessagesCancelScheduledResponseSchema = MessagesScheduledSchema

export type MessagesCancelScheduledResponse = typeof MessagesCancelScheduledResponseSchema.infer

export const MessagesClickDetailSchema = type({
  ts: type('number.integer').describe('Unix timestamp when the click occurred'),
  url: type('string').describe('The URL that was clicked'),
  ip: type('string').describe('IP address of the clicker'),
  location: type('string').describe('Geographic location of the clicker'),
  ua: type('string').describe('User agent of the clicker'),
}).describe('Details about a message click event')

export type MessagesClickDetail = typeof MessagesClickDetailSchema.infer

export const MessagesContentRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string').describe(
        'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
      ),
    }),
  )
  .describe('Request body for messages/content')

export type MessagesContentRequest = typeof MessagesContentRequestSchema.infer

export const MessagesMessageBaseSchema = type({
  ts: type('number.integer').describe('Unix timestamp when the message was sent'),
  _id: type('string').describe("The message's unique id"),
  tags: type('string[]').describe('List of tags associated with the message'),
}).describe('Core message information returned by Mandrill API')

export type MessagesMessageBase = typeof MessagesMessageBaseSchema.infer

export const MessagesEmailContentSchema = type(MessagesMessageBaseSchema)
  .and(
    type({
      from_email: type('string.email').describe('The sender email address'),
      'from_name?': type('string | null').describe('The sender name'),
      subject: type('string').describe('The message subject'),
      to: type({
        email: type('string.email').describe('The recipient email address'),
        'name?': type('string').describe('The recipient name'),
      }).describe('The recipient information'),
      headers: type({ '[string]': 'string' }).describe('The message headers'),
      text: type('string').describe('The text content of the message'),
      html: type('string').describe('The full HTML content of the message'),
      attachments: type(
        type({
          name: type('string').describe('The attachment filename'),
          type: type('string').describe('The MIME type of the attachment'),
          content: type('string').describe('The attachment content'),
        }),
      )
        .array()
        .describe('List of attachments'),
    }),
  )
  .describe('The parsed content of a message')

export type MessagesEmailContent = typeof MessagesEmailContentSchema.infer

export const MessagesSmsContentSchema = type(MessagesMessageBaseSchema)
  .and(
    type({
      channel: type("'sms'").describe('The channel type for this message'),
      to: type('string')
        .and(/^\+[1-9]\d{1,14}$/)
        .describe('The recipient phone number'),
      from: type('string').describe('The SMS sender identifier'),
      text: type('string').describe('The SMS message text content'),
      state: type("'sent' | 'bounced' | 'rejected' | 'queued' | 'scheduled' | 'canceled'").describe(
        'Sending status of this message',
      ),
    }),
  )
  .describe('The content of an SMS message')

export type MessagesSmsContent = typeof MessagesSmsContentSchema.infer

export const MessagesContentResponseSchema = type(
  MessagesEmailContentSchema.describe('Email message content'),
)
  .or(MessagesSmsContentSchema.describe('SMS message content'))
  .describe('The content of the message (email or SMS)')

export type MessagesContentResponse = typeof MessagesContentResponseSchema.infer

export const MessagesEmailDetailsSchema = type({
  sender: type('string.email').describe('The sender email address'),
  'template?': type('string | null').describe('Template used if applicable'),
  'mc_template?': type('string | null').describe('Mailchimp template used if applicable'),
  subject: type('string').describe('The message subject'),
  email: type('string.email').describe('The recipient email address'),
}).describe('Details for an email')

export type MessagesEmailDetails = typeof MessagesEmailDetailsSchema.infer

export const MessagesOpenDetailSchema = type({
  ts: type('number.integer').describe('Unix timestamp when the open occurred'),
  ip: type('string').describe('IP address of the opener'),
  location: type('string').describe('Geographic location of the opener'),
  ua: type('string').describe('User agent of the opener'),
}).describe('Details about a message open event')

export type MessagesOpenDetail = typeof MessagesOpenDetailSchema.infer

export const MessagesTrackingFieldsSchema = type({
  opens: type('number.integer').describe('Number of times the message has been opened'),
  clicks: type('number.integer').describe('Number of times links in the message have been clicked'),
  opens_detail: type(MessagesOpenDetailSchema).array().describe('Details about opens, if captured'),
  clicks_detail: type(MessagesClickDetailSchema)
    .array()
    .describe('Details about clicks, if captured'),
  state: type("'sent' | 'bounced' | 'rejected' | 'queued' | 'scheduled' | 'canceled'").describe(
    'Sending status of this message',
  ),
  'metadata?': type({}).describe('Any custom metadata provided when the message was sent'),
}).describe('Fields for tracking activity of a message')

export type MessagesTrackingFields = typeof MessagesTrackingFieldsSchema.infer

export const MessagesSmtpEventSchema = type({
  ts: type('number.integer').describe('Unix timestamp when the event occurred'),
  type: type("'sent' | 'bounced' | 'rejected' | 'delivered'").describe('The type of SMTP event'),
  diag: type('string').describe(
    "The SMTP response from the recipient's server or internal diagnostic",
  ),
  source_ip: type('string.ip.v4').describe('The IP address that sent the message'),
  destination_ip: type('string').describe(
    "The IP address of the recipient's server (empty string for internal processing)",
  ),
  size: type('number.integer').describe('The size of the message in bytes'),
}).describe('Details about an SMTP event')

export type MessagesSmtpEvent = typeof MessagesSmtpEventSchema.infer

export const MessagesEmailInfoSchema = type(
  type(type(MessagesMessageBaseSchema).and(MessagesEmailDetailsSchema)).and(
    MessagesTrackingFieldsSchema,
  ),
)
  .and(
    type({
      smtp_events: type(MessagesSmtpEventSchema)
        .array()
        .describe('SMTP events related to the message'),
      diag: type('string | null').describe(
        'Diagnostic information about why the message was rejected',
      ),
      subaccount: type('string | null').describe('The subaccount used to send the message'),
      resends: type(type({})).array().describe('Array of resend attempts'),
      reject: type(
        type({
          'reason?': type('string').describe('The reason for rejection'),
          'last_event_at?': type('string').describe('When the rejection occurred'),
        }),
      )
        .or('null')
        .describe('Rejection details if message was rejected'),
      'bounce_description?': type('string').describe(
        'Description of bounce/rejection reason (only present for rejected messages)',
      ),
    }),
  )
  .describe('Detailed information about a sent email message')

export type MessagesEmailInfo = typeof MessagesEmailInfoSchema.infer

export const MessagesInfoRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string').describe(
        'the unique id of the message to get - passed as the "_id" field in webhooks, send calls, or search calls',
      ),
    }),
  )
  .describe('Request body for messages/info')

export type MessagesInfoRequest = typeof MessagesInfoRequestSchema.infer

export const MessagesSmsEventSchema = type({
  ts: type('number.integer').describe('Unix timestamp when the event occurred'),
  state: type("'sent' | 'delivered' | 'failed' | 'canceled'").describe(
    'The state of the SMS event',
  ),
  'sub_state?': type('string | null').describe('Additional state details'),
}).describe('Details about an SMS event')

export type MessagesSmsEvent = typeof MessagesSmsEventSchema.infer

export const MessagesSmsInfoSchema = type(
  type(MessagesMessageBaseSchema).and(MessagesTrackingFieldsSchema),
)
  .and(
    type({
      channel: type("'sms'").describe('The channel type for this message'),
      to: type('string')
        .and(/^\+[1-9]\d{1,14}$/)
        .describe('The recipient phone number'),
      from: type('string').describe('The SMS sender identifier'),
      text: type('string').describe('The SMS message text content'),
      consent: type("'onetime' | 'recurring' | 'recurring-no-confirm'").describe(
        'The consent type for this SMS',
      ),
      sms_events: type(MessagesSmsEventSchema)
        .array()
        .describe('SMS events related to the message'),
      'subaccount?': type('string | null').describe('The subaccount used to send the message'),
      'reject?': type(
        type({
          'reason?': type('string').describe('The reason for rejection'),
          'last_event_at?': type('string').describe('When the rejection occurred'),
        }),
      )
        .or('null')
        .describe('Rejection details if message was rejected'),
    }),
  )
  .describe('Detailed information about a sent SMS message')

export type MessagesSmsInfo = typeof MessagesSmsInfoSchema.infer

export const MessagesInfoResponseSchema = type(
  MessagesEmailInfoSchema.describe('Email message information'),
)
  .or(MessagesSmsInfoSchema.describe('SMS message information'))
  .describe('Information about the message (email or SMS)')

export type MessagesInfoResponse = typeof MessagesInfoResponseSchema.infer

export const MessagesListScheduledRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'to?': type('string.email | null').describe(
        'an optional recipient address to restrict results to',
      ),
    }),
  )
  .describe('Request body for messages/list-scheduled')

export type MessagesListScheduledRequest = typeof MessagesListScheduledRequestSchema.infer

export const MessagesListScheduledResponseSchema = type(MessagesScheduledSchema)
  .array()
  .describe('Array of scheduled messages')

export type MessagesListScheduledResponse = typeof MessagesListScheduledResponseSchema.infer

export const MessagesParseRequestSchema = type(ApiKeySchema)
  .and(type({ raw_message: type('string').describe('the full MIME document of an email message') }))
  .describe('Request body for messages/parse')

export type MessagesParseRequest = typeof MessagesParseRequestSchema.infer

export const MessagesParseResponseSchema = type({
  headers: type({ '[string]': 'string' }).describe('The parsed message headers'),
  text: type('string').describe('The text content of the message'),
  text_flowed: type('boolean').describe('Whether the text content uses format=flowed'),
  attachments: type(
    type({
      'name?': type('string').describe('The attachment filename'),
      'type?': type('string').describe('The MIME type of the attachment'),
      'content?': type('string').describe('The attachment content'),
      'binary?': type('boolean').describe('Whether the attachment is binary'),
    }),
  )
    .array()
    .describe('List of parsed attachments'),
  from_email: type('string.email').describe('The sender email address'),
  from_name: type('string').describe('The sender name'),
  'html?': type('string | null').describe('The HTML content if present'),
  'to?': type(
    type({
      'email?': type('string.email').describe('The recipient email address'),
      'name?': type('string | null').describe('The recipient name'),
    }),
  )
    .array()
    .describe('List of recipients'),
  'subject?': type('string | null').describe('The message subject'),
}).describe('The parsed components of a raw MIME message')

export type MessagesParseResponse = typeof MessagesParseResponseSchema.infer

export const MessagesRequestComponentSchema = type({
  'html?': type('string | null').describe('the full HTML content to be sent'),
  'text?': type('string | null').describe('optional full text content to be sent'),
  'subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 998 || ctx.mustBe('at most 998 characters'),
    ),
  )
    .or('null')
    .describe('the message subject'),
  'from_email?': type('string.email | null').describe('the sender email address'),
  'from_name?': type('string | null').describe('optional from name to be used'),
  'to?': type(
    type({
      'email?': type('string.email').describe('The email address of the recipient'),
      'name?': type('string | null').describe('The optional display name to use for the recipient'),
      'type?': type("'to' | 'cc' | 'bcc' | null").describe(
        'the header type to use for the recipient, defaults to "to" if not provided Possible values: "to", "cc", or "bcc".',
      ),
    }),
  )
    .array()
    .describe('an array of recipient information.'),
  'headers?': type({}).describe(
    'optional extra headers to add to the message (most headers are allowed)',
  ),
  'important?': type('boolean | null').describe(
    'whether or not this message is important, and should be delivered ahead of non-important messages',
  ),
  'track_opens?': type('boolean | null').describe(
    'whether or not to turn on open tracking for the message',
  ),
  'track_clicks?': type('boolean | null').describe(
    'whether or not to turn on click tracking for the message',
  ),
  'auto_text?': type('boolean | null').describe(
    'whether or not to automatically generate a text part for messages that are not given text',
  ),
  'auto_html?': type('boolean | null').describe(
    'whether or not to automatically generate an HTML part for messages that are not given HTML',
  ),
  'inline_css?': type('boolean | null').describe(
    'whether or not to automatically inline all CSS styles provided in the message HTML - only for HTML documents less than 256KB in size',
  ),
  'url_strip_qs?': type('boolean | null').describe(
    'whether or not to strip the query string from URLs when aggregating tracked URL data',
  ),
  'preserve_recipients?': type('boolean | null').describe(
    'whether or not to expose all recipients in to "To" header for each email',
  ),
  'view_content_link?': type('boolean | null').describe(
    'set to false to remove content logging for sensitive emails',
  ),
  'bcc_address?': type('string.email | null').describe(
    "an optional address to receive an exact copy of each recipient's email",
  ),
  'tracking_domain?': type('string | null').describe(
    'a custom domain to use for tracking opens and clicks instead of mandrillapp.com',
  ),
  'signing_domain?': type('string | null').describe(
    'a custom domain to use for SPF/DKIM signing instead of mandrill (for "via" or "on behalf of" in email clients)',
  ),
  'return_path_domain?': type('string | null').describe(
    "a custom domain to use for the messages's return-path",
  ),
  'merge?': type('boolean | null').describe(
    'whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
  ),
  'merge_language?': type("'mailchimp' | 'handlebars' | null").describe(
    'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
  ),
  'global_merge_vars?': type(MergeVarSchema)
    .array()
    .describe(
      'global merge variables to use for all recipients. You can override these per recipient.',
    ),
  'merge_vars?': type(
    type({
      'rcpt?': type('string.email').describe('Email address of the recipient'),
      'vars?': type(MergeVarSchema).array().describe('Recipient-specific merge variables'),
    }),
  )
    .array()
    .describe(
      'per-recipient merge variables, which override global merge variables with the same name.',
    ),
  'tags?': type('string[]').describe(
    'an array of string to tag the message with. Stats are accumulated using tags, though we only store the first 100 we see, so this should not be unique or change frequently. Tags should be 50 characters or less. Any tags starting with an underscore are reserved for internal use and will cause errors.',
  ),
  'subaccount?': type('string | null').describe(
    'the unique id of a subaccount for this message - must already exist or will fail with an error',
  ),
  'google_analytics_domains?': type('string[]').describe(
    'an array of strings indicating for which any matching URLs will automatically have Google Analytics parameters appended to their query string automatically.',
  ),
  'google_analytics_campaign?': type('string[] | string').describe(
    "optional string indicating the value to set for the utm_campaign tracking parameter. If this isn't provided the email's from address will be used instead.",
  ),
  'metadata?': type({}).describe(
    'metadata an associative array of user metadata. Mandrill will store this metadata and make it available for retrieval. In addition, you can select up to 10 metadata fields to index and make searchable using the Mandrill search api.',
  ),
  'recipient_metadata?': type(type({ 'rcpt?': 'string', 'values?': type({}) }))
    .array()
    .describe(
      'Per-recipient metadata that will override the global values specified in the metadata parameter.',
    ),
  'attachments?': type(
    type({
      'type?': type('string').describe('the MIME type of the attachment'),
      'name?': type('string').describe('the file name of the attachment'),
      'content?': type('string').describe(
        'the content of the attachment as a base64-encoded string',
      ),
    }),
  )
    .array()
    .describe('an array of supported attachments to add to the message'),
  'images?': type(
    type({
      'type?': type('string').describe('the MIME type of the image - must start with "image/"'),
      'name?': type('string').describe(
        'the content ID of the image - used <img src="cid:THIS_VALUE"> to reference the image in your HTML content',
      ),
      'content?': type('string').describe('the content of the image as a base64-encoded string'),
    }),
  )
    .array()
    .describe('an array of embedded images to add to the message'),
}).describe('Mandrill message payload for transactional email')

export type MessagesRequestComponent = typeof MessagesRequestComponentSchema.infer

export const MessagesRescheduleRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string').describe(
        'a scheduled email id, as returned by any of the messages/send calls or messages/list-scheduled',
      ),
      send_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "the new UTC timestamp when the message should sent. Mandrill can't time travel, so if you specify a time in past the message will be sent immediately",
      ),
    }),
  )
  .describe('Request body for messages/reschedule')

export type MessagesRescheduleRequest = typeof MessagesRescheduleRequestSchema.infer

export const MessagesRescheduleResponseSchema = MessagesScheduledSchema

export type MessagesRescheduleResponse = typeof MessagesRescheduleResponseSchema.infer

export const MessagesSearchRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'query?': type('string').describe('search terms to find matching messages'),
      'date_from?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('start date'),
      'date_to?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('end date'),
      'tags?': type('string[] | null').describe('an array of tag names to narrow the search to'),
      'senders?': type('string.email[] | null').describe(
        'an array of sender addresses to narrow the search to',
      ),
      'api_keys?': type('string[] | null').describe('an array of API keys to narrow the search to'),
      'limit?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'the maximum number of results to return, defaults to 100, upper limit of 1000',
      ),
    }),
  )
  .describe('Request body for messages/search')

export type MessagesSearchRequest = typeof MessagesSearchRequestSchema.infer

export const MessagesSearchResponseSchema = type(
  type(MessagesEmailInfoSchema.describe('Email message search result')).or(
    MessagesSmsInfoSchema.describe('SMS message search result'),
  ),
)
  .array()
  .describe('Array of messages matching the search query (can include both email and SMS messages)')

export type MessagesSearchResponse = typeof MessagesSearchResponseSchema.infer

export const MessagesSearchTimeSeriesSchema = type({
  time: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    .describe('The hour that the statistic occurred'),
  sent: type('number.integer').describe('The number of emails sent during the time period'),
  opens: type('number.integer').describe('The number of emails opened during the time period'),
  clicks: type('number.integer').describe('The number of clicks during the time period'),
  hard_bounces: type('number.integer').describe(
    'The number of hard bounces during the time period',
  ),
  soft_bounces: type('number.integer').describe(
    'The number of soft bounces during the time period',
  ),
  rejects: type('number.integer').describe('The number of emails rejected during the time period'),
  complaints: type('number.integer').describe(
    'The number of spam complaints during the time period',
  ),
  unsubs: type('number.integer').describe('The number of unsubscribes during the time period'),
  unique_opens: type('number.integer').describe(
    'The number of unique opens during the time period',
  ),
  unique_clicks: type('number.integer').describe(
    'The number of unique clicks during the time period',
  ),
}).describe('Time series data point for message search results')

export type MessagesSearchTimeSeries = typeof MessagesSearchTimeSeriesSchema.infer

export const MessagesSearchTimeSeriesRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'query?': type('string').describe('the search terms to find matching messages for'),
      'date_from?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('start date'),
      'date_to?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('end date'),
      'tags?': type('string[] | null').describe(
        'an array of tag names to narrow the search to, will return messages that contain ANY of the tags',
      ),
      'senders?': type('string.email[] | null').describe(
        'an array of sender addresses to narrow the search to, will return messages sent by ANY of the senders',
      ),
    }),
  )
  .describe('Request body for messages/search-time-series')

export type MessagesSearchTimeSeriesRequest = typeof MessagesSearchTimeSeriesRequestSchema.infer

export const MessagesSearchTimeSeriesResponseSchema = type(MessagesSearchTimeSeriesSchema)
  .array()
  .describe('Array of hourly message stats matching the search query')

export type MessagesSearchTimeSeriesResponse = typeof MessagesSearchTimeSeriesResponseSchema.infer

export const MessagesSendMcTemplateRequestSchema = type(ApiKeySchema)
  .and(
    type({
      mc_template_id: type('number.integer').describe(
        "the Mailchimp Transactional template ID from the user's account",
      ),
      'mc_template_version?': type("'draft' | 'published'").describe(
        'which version of the template to use - "draft" for draft content or "published" for published content. Defaults to "published". Note: requesting "published" when the template has not been published will return a 404 error.',
      ),
      message: MessagesRequestComponentSchema.describe(
        'the other information on the message to send - same as /messages/send',
      ),
      'async?': type('boolean | null').describe(
        'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
      ),
      'ip_pool?': type('string').describe(
        'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
      ),
      'send_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
      ),
    }),
  )
  .describe('Request body for messages/send-mc-template')

export type MessagesSendMcTemplateRequest = typeof MessagesSendMcTemplateRequestSchema.infer

export const MessagesSendResultSchema = type({
  email: type('string.email').describe('The email address of the recipient'),
  status: type("'sent' | 'queued' | 'scheduled' | 'rejected' | 'invalid'").describe(
    'The sending status of the recipient',
  ),
  'reject_reason?': type(
    "'hard-bounce' | 'soft-bounce' | 'spam' | 'unsub' | 'custom' | 'invalid-sender' | 'invalid' | 'test-mode-limit' | 'unsigned' | 'rule' | null",
  ).describe('The reason for the rejection if the recipient status is rejected'),
  'queued_reason?': type(
    "'attachments' | 'multiple-recipients' | 'free-trial-sends-exhausted' | 'hourly-quota-exhausted' | 'monthly-limit-reached' | 'sending-paused' | 'sending-suspended' | 'account-suspended' | 'sending-backlogged' | null",
  ).describe('The reason for the queuing if the recipient status is queued'),
  _id: type('string').describe("The message's unique id"),
}).describe('The sending results for a single recipient')

export type MessagesSendResult = typeof MessagesSendResultSchema.infer

export const MessagesSendResponseSchema = type(MessagesSendResultSchema)
  .array()
  .describe('Array of send results, one per recipient')

export type MessagesSendResponse = typeof MessagesSendResponseSchema.infer

export const MessagesSendMcTemplateResponseSchema = MessagesSendResponseSchema

export type MessagesSendMcTemplateResponse = typeof MessagesSendMcTemplateResponseSchema.infer

export const MessagesSendRawRequestSchema = type(ApiKeySchema)
  .and(
    type({
      raw_message: type('string').describe('the full MIME document of an email message'),
      'from_email?': type('string.email | null').describe(
        "optionally define the sender address - otherwise we'll use the address found in the provided headers",
      ),
      'from_name?': type('string | null').describe('optionally define the sender alias'),
      'to?': type('string.email[]').describe(
        "optionally define the recipient to receive the message - otherwise we'll use the To, Cc, and Bcc headers provided in the document",
      ),
      'async?': type('boolean | null').describe(
        'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
      ),
      'ip_pool?': type('string').describe(
        'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
      ),
      'send_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
      ),
      'return_path_domain?': type('string | null').describe(
        "a custom domain to use for the messages' return-path",
      ),
    }),
  )
  .describe('Request body for messages/send-raw')

export type MessagesSendRawRequest = typeof MessagesSendRawRequestSchema.infer

export const MessagesSendRawResponseSchema = MessagesSendResponseSchema

export type MessagesSendRawResponse = typeof MessagesSendRawResponseSchema.infer

export const MessagesSendRequestSchema = type(ApiKeySchema)
  .and(
    type({
      message: MessagesRequestComponentSchema.describe('the information on the message to send'),
      'async?': type('boolean | null').describe(
        'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
      ),
      'ip_pool?': type('string').describe(
        'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
      ),
      'send_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
      ),
    }),
  )
  .describe('Request body for messages/send')

export type MessagesSendRequest = typeof MessagesSendRequestSchema.infer

export const MessagesSendSmsRequestSchema = type(ApiKeySchema)
  .and(
    type({
      message: type({
        sms: type({
          text: type('string').describe('The SMS message content to be sent.'),
          to: type(type('string').and(/^\+[1-9]\d{1,14}$/))
            .array()
            .describe('The phone numbers to send the SMS to.'),
          from: type('string').describe('The phone number to send the SMS from.'),
          consent: type("'onetime' | 'recurring' | 'recurring-no-confirm'").describe(
            'The consent type for this SMS',
          ),
          'track_clicks?': type('boolean').describe(
            'whether or not to turn on click tracking for the message',
          ),
        }),
        'merge?': type('boolean').describe(
          'Whether to evaluate merge tags in the message. Will automatically be set to true if either merge_vars or global_merge_vars are provided.',
        ),
        'merge_language?': type('string').describe(
          'the merge tag language to use when evaluating merge tags, either mailchimp or handlebars Possible values: "mailchimp" or "handlebars".',
        ),
        'global_merge_vars?': type(MergeVarSchema)
          .array()
          .describe(
            'global merge variables to use for all recipients. You can override these per recipient.',
          ),
        'merge_vars?': type(
          type({
            'rcpt?': type('string')
              .and(/^\+[1-9]\d{1,14}$/)
              .describe('Phone number of the recipient'),
            'vars?': type(MergeVarSchema).array().describe('Recipient-specific merge variables'),
          }),
        )
          .array()
          .describe(
            'per-recipient merge variables, which override global merge variables with the same name.',
          ),
      }),
      'async?': type('boolean | null').describe(
        'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send-sms will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
      ),
    }),
  )
  .describe('Request body for messages/send-sms')

export type MessagesSendSmsRequest = typeof MessagesSendSmsRequestSchema.infer

export const MessagesSmsMessageSchema = type({
  to: type('string')
    .and(/^\+[1-9]\d{1,14}$/)
    .describe('The phone number of the recipient'),
  from: type('string').describe('The phone number of the sender'),
  status: type("'sent' | 'queued' | 'scheduled' | 'rejected' | 'invalid'").describe(
    'The sending status of the recipient',
  ),
  'reject_reason?': type(
    "'hard-bounce' | 'soft-bounce' | 'spam' | 'unsub' | 'custom' | 'invalid-sender' | 'invalid' | 'test-mode-limit' | 'unsigned' | 'rule' | null",
  ).describe('The reason for the rejection if the recipient status is rejected'),
  'queue_reason?': type("'async requested by user' | 'multiple recipients' | null").describe(
    'The reason for the queuing if the recipient status is queued',
  ),
  _id: type('string').describe("The message's unique id"),
}).describe('The sending results for a single SMS recipient')

export type MessagesSmsMessage = typeof MessagesSmsMessageSchema.infer

export const MessagesSendSmsResponseSchema = type(MessagesSmsMessageSchema)
  .array()
  .describe('Array of SMS send results, one per recipient')

export type MessagesSendSmsResponse = typeof MessagesSendSmsResponseSchema.infer

export const MessagesSendTemplateRequestSchema = type(ApiKeySchema)
  .and(
    type({
      template_name: type('string').describe(
        "the immutable slug of a template that exists in the user's account. Make sure you don't use the template name as this one might change.",
      ),
      template_content: type(
        type({
          'name?': type('string').describe(
            'the name of the mc:edit editable region to inject into',
          ),
          'content?': type('string').describe('the content to inject'),
        }),
      )
        .array()
        .describe(
          'an array of template content to send. Each item in the array should be a struct with two keys - name: the name of the content block to set the content for, and content: the actual content to put into the block',
        ),
      message: MessagesRequestComponentSchema.describe(
        'the other information on the message to send - same as /messages/send, but without the html content',
      ),
      'async?': type('boolean | null').describe(
        'enable a background sending mode that is optimized for bulk sending. In async mode, messages/send will immediately return a status of "queued" for every recipient. To handle rejections when sending in async mode, set up a webhook for the \'reject\' event. Defaults to false for messages with no more than 10 recipients; messages with more than 10 recipients are always sent asynchronously, regardless of the value of async.',
      ),
      'ip_pool?': type('string').describe(
        'the name of the dedicated ip pool that should be used to send the message. If you do not have any dedicated IPs, this parameter has no effect. If you specify a pool that does not exist, your default pool will be used instead.',
      ),
      'send_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "when this message should be sent as a UTC timestamp in YYYY-MM-DD HH:MM:SS format. If you specify a time in the past, the message will be sent immediately; for future dates, you're limited to one year from the date of scheduling.",
      ),
    }),
  )
  .describe('Request body for messages/send-template')

export type MessagesSendTemplateRequest = typeof MessagesSendTemplateRequestSchema.infer

export const MessagesSendTemplateResponseSchema = MessagesSendResponseSchema

export type MessagesSendTemplateResponse = typeof MessagesSendTemplateResponseSchema.infer

export const MetadataAddRequestSchema = type(ApiKeySchema)
  .and(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A unique identifier for the metadata field'),
      'view_template?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe(
          'Optional Mustache template to control how the metadata is rendered in your activity log',
        ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for adding a custom metadata field')

export type MetadataAddRequest = typeof MetadataAddRequestSchema.infer

export const MetadataResponseDataSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Unique identifier for the metadata field'),
  state: type("'active' | 'delete' | 'index' | 'failed'").describe(
    'Current state of the metadata field',
  ),
  'view_template?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe('Mustache template to control how the metadata is rendered in activity logs'),
  '+': 'reject',
}).describe('Response data for metadata field operations')

export type MetadataResponseData = typeof MetadataResponseDataSchema.infer

export const MetadataAddResponseSchema = MetadataResponseDataSchema

export type MetadataAddResponse = typeof MetadataAddResponseSchema.infer

export const MetadataDeleteRequestSchema = type(ApiKeySchema)
  .and(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The unique identifier of the metadata field to delete'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for deleting a custom metadata field')

export type MetadataDeleteRequest = typeof MetadataDeleteRequestSchema.infer

export const MetadataDeleteResponseSchema = MetadataResponseDataSchema

export type MetadataDeleteResponse = typeof MetadataDeleteResponseSchema.infer

export const MetadataListRequestSchema = ApiKeySchema.describe(
  'Request payload for listing custom metadata fields',
)

export type MetadataListRequest = typeof MetadataListRequestSchema.infer

export const MetadataListResponseSchema = type(MetadataResponseDataSchema)
  .array()
  .describe('List of custom metadata fields for the account')

export type MetadataListResponse = typeof MetadataListResponseSchema.infer

export const MetadataSchema = MetadataResponseDataSchema

export type Metadata = typeof MetadataSchema.infer

export const MetadataUpdateRequestSchema = type(ApiKeySchema)
  .and(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The unique identifier of the metadata field to update'),
      view_template: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Mustache template to control how the metadata is rendered in your activity log'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for updating a custom metadata field')

export type MetadataUpdateRequest = typeof MetadataUpdateRequestSchema.infer

export const MetadataUpdateResponseSchema = MetadataResponseDataSchema

export type MetadataUpdateResponse = typeof MetadataUpdateResponseSchema.infer

export const RejectsAddRequestSchema = type(ApiKeySchema)
  .and(
    type({
      email: type('string.email').describe('An email address to block'),
      'comment?': type('string').describe('An optional comment describing the rejection'),
      'subaccount?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('An optional unique identifier for the subaccount to limit the blacklist entry'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for adding an email to the rejection blacklist')

export type RejectsAddRequest = typeof RejectsAddRequestSchema.infer

export const RejectsAddResponseSchema = type({
  email: type('string.email').describe('The email address you provided'),
  added: type('boolean').describe('Whether the operation succeeded'),
  '+': 'reject',
}).describe('Response for adding an email to the rejection blacklist')

export type RejectsAddResponse = typeof RejectsAddResponseSchema.infer

export const RejectsAddSmsRequestSchema = type(ApiKeySchema)
  .and(
    type({
      phone: type('string').describe('A phone number to block in E.164 format'),
      'comment?': type('string').describe('An optional comment describing the rejection'),
      'subaccount?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('An optional unique identifier for the subaccount to limit the denylist entry'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for adding a phone number to the SMS rejection denylist')

export type RejectsAddSmsRequest = typeof RejectsAddSmsRequestSchema.infer

export const RejectsSmsRejectSchema = type({
  phone: type('string').describe('The phone number you provided'),
  'added?': type('boolean').describe('Whether the add operation succeeded'),
  'deleted?': type('boolean').describe('Whether the delete operation succeeded'),
  'subaccount?': type('string | null').describe(
    'The subaccount denylist that the phone number was affected in, if any',
  ),
  '+': 'reject',
}).describe('Response for adding or deleting a phone number from the SMS rejection denylist')

export type RejectsSmsReject = typeof RejectsSmsRejectSchema.infer

export const RejectsAddSmsResponseSchema = RejectsSmsRejectSchema

export type RejectsAddSmsResponse = typeof RejectsAddSmsResponseSchema.infer

export const RejectsDeleteRequestSchema = type(ApiKeySchema)
  .and(
    type({
      email: type('string.email').describe('An email address to remove from the blacklist'),
      'subaccount?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'An optional unique identifier for the subaccount to limit the blacklist deletion',
        ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for deleting an email from the rejection blacklist')

export type RejectsDeleteRequest = typeof RejectsDeleteRequestSchema.infer

export const RejectsDeleteResponseSchema = type({
  email: type('string.email').describe('The email address that was removed from the blacklist'),
  deleted: type('boolean').describe('Whether the address was deleted successfully'),
  'subaccount?': type('string').describe(
    'The subaccount blacklist that the address was removed from, if any',
  ),
  '+': 'reject',
}).describe('Response for deleting an email from the rejection blacklist')

export type RejectsDeleteResponse = typeof RejectsDeleteResponseSchema.infer

export const RejectsDeleteSmsRequestSchema = type(ApiKeySchema)
  .and(
    type({
      phone: type('string').describe('A phone number in E.164 format'),
      'subaccount?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'An optional unique identifier for the subaccount to limit the denylist deletion',
        ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for deleting a phone number from the SMS rejection denylist')

export type RejectsDeleteSmsRequest = typeof RejectsDeleteSmsRequestSchema.infer

export const RejectsDeleteSmsResponseSchema = RejectsSmsRejectSchema

export type RejectsDeleteSmsResponse = typeof RejectsDeleteSmsResponseSchema.infer

export const RejectsListRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'email?': type('string').describe('An optional email address to search by'),
      'include_expired?': type('boolean').describe(
        'Whether to include rejections that have already expired',
      ),
      'subaccount?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('An optional unique identifier for the subaccount to limit the blacklist'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for retrieving email rejection blacklist')

export type RejectsListRequest = typeof RejectsListRequestSchema.infer

export const RejectsListResponseSchema = type(
  type({
    email: type('string.email').describe('The email that is blocked'),
    reason: type("'hard-bounce' | 'soft-bounce' | 'spam' | 'unsub' | 'custom'").describe(
      'The type of event that caused this rejection',
    ),
    detail: type('string').describe(
      'Extended details about the event, such as the SMTP diagnostic for bounces or the comment for manually-created rejections',
    ),
    created_at: type('string')
      .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .describe('When the email was added to the blocklist'),
    last_event_at: type('string')
      .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .describe(
        'The timestamp of the most recent event that either created or renewed this rejection',
      ),
    expires_at: type('string')
      .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .describe('When the blocklist entry will expire (this may be in the past)'),
    expired: type('boolean').describe('Whether the blocklist entry has expired'),
    'sender?': type(
      type({
        'address?': type('string.email').describe("The sender's email address"),
        'created_at?': type('string')
          .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
          .describe(
            'The date and time that the sender was first seen by Mandrill as a UTC date string in YYYY-MM-DD HH:MM:SS format',
          ),
        'sent?': type('number.integer').describe(
          'The total number of messages sent by this sender',
        ),
        'hard_bounces?': type('number.integer').describe(
          'The total number of hard bounces by messages by this sender',
        ),
        'soft_bounces?': type('number.integer').describe(
          'The total number of soft bounces by messages by this sender',
        ),
        'rejects?': type('number.integer').describe(
          'The total number of rejected messages by this sender',
        ),
        'complaints?': type('number.integer').describe(
          'The total number of spam complaints received for messages by this sender',
        ),
        'unsubs?': type('number.integer').describe(
          'The total number of unsubscribe requests received for messages by this sender',
        ),
      }),
    )
      .or('null')
      .describe('The sender that this blocklist entry applies to, or null if none'),
    'subaccount?': type('string | null').describe(
      'The subaccount that this denylist entry applies to, or null if none',
    ),
    '+': 'reject',
  }),
)
  .array()
  .describe('Response containing up to 1000 rejection blacklist entries')

export type RejectsListResponse = typeof RejectsListResponseSchema.infer

export const RejectsListSmsRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'phone?': type('string').describe('An optional phone number to search by in E.164 format'),
      'include_expired?': type('boolean').describe(
        'Whether to include rejections that have already expired',
      ),
      'subaccount?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('An optional unique identifier for the subaccount to limit the denylist'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for retrieving the SMS rejection denylist')

export type RejectsListSmsRequest = typeof RejectsListSmsRequestSchema.infer

export const RejectsListSmsResponseSchema = type(
  type({
    phone: type('string').describe('The phone number on the denylist'),
    created_at: type('string')
      .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .describe('The date and time that the entry was created'),
    'expires_at?': type(type('string').and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/))
      .or('null')
      .describe('The date and time that the entry expires'),
    expired: type('boolean').describe('Whether the entry has expired'),
    'subaccount?': type('string | null').describe('The subaccount that the entry belongs to'),
    '+': 'reject',
  }),
)
  .array()
  .describe('Response containing up to 1000 SMS rejection denylist entries')

export type RejectsListSmsResponse = typeof RejectsListSmsResponseSchema.infer

export const SendersAddDomainRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .describe('Request body for adding a sender domain.')

export type SendersAddDomainRequest = typeof SendersAddDomainRequestSchema.infer

export const VerificationDetailSchema = type({
  'valid?': type('boolean').describe('Whether this verification is valid.'),
  'valid_after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that this verification was last tested.'),
  'error?': type('string').describe('An error message indicating why the verification failed.'),
}).describe('Details about the verification status of a domain.')

export type VerificationDetail = typeof VerificationDetailSchema.infer

export const DmarcDetailSchema = type({
  'valid?': type('boolean').describe('Whether this verification is valid.'),
  'error?': type('string').describe('An error message indicating why the verification failed.'),
}).describe('Details about the DMARC status of a domain.')

export type DmarcDetail = typeof DmarcDetailSchema.infer

export const SendersSenderDomainSchema = type({
  'domain?': type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the sending domain was first seen.'),
  'last_tested_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the sending domain was last tested.'),
  'spf?': VerificationDetailSchema.describe("Details about the domain's SPF record."),
  'dkim?': VerificationDetailSchema.describe("Details about the domain's DKIM record."),
  'dkim2?': VerificationDetailSchema.describe("Details about the domain's second DKIM record."),
  'dmarc?': DmarcDetailSchema.describe("Details about the domain's DMARC record."),
  'verified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the sending domain was verified.'),
  'valid_signing?': type('boolean').describe('Whether this domain can be used to sign messages.'),
  'verify_txt_key?': type('string').describe(
    'The key for the TXT record used to verify the domain.',
  ),
}).describe('A domain used for sending by the account, including verification status.')

export type SendersSenderDomain = typeof SendersSenderDomainSchema.infer

export const SendersAddDomainResponseSchema = SendersSenderDomainSchema

export type SendersAddDomainResponse = typeof SendersAddDomainResponseSchema.infer

export const SendersCheckDomainRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .describe('Request body for checking a sender domain.')

export type SendersCheckDomainRequest = typeof SendersCheckDomainRequestSchema.infer

export const SendersCheckDomainResponseSchema = SendersSenderDomainSchema

export type SendersCheckDomainResponse = typeof SendersCheckDomainResponseSchema.infer

export const SendersDeleteDomainRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      )
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('the domain name to delete'),
    }),
  )
  .describe('Request body for deleting a sender domain.')

export type SendersDeleteDomainRequest = typeof SendersDeleteDomainRequestSchema.infer

export const SendersDeleteDomainResponseSchema = SendersSenderDomainSchema

export type SendersDeleteDomainResponse = typeof SendersDeleteDomainResponseSchema.infer

export const SendersDomainsRequestSchema = ApiKeySchema.describe(
  'Request payload for listing sender domains',
)

export type SendersDomainsRequest = typeof SendersDomainsRequestSchema.infer

export const SendersDomainsResponseSchema = type(SendersSenderDomainSchema)
  .array()
  .describe('Array of sender domain information for each sending domain used by the account')

export type SendersDomainsResponse = typeof SendersDomainsResponseSchema.infer

export const SendersHourStatSchema = type({
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC hour in YYYY-MM-DD HH:MM:SS'),
  'sent?': 'number.integer',
  'hard_bounces?': 'number.integer',
  'soft_bounces?': 'number.integer',
  'rejects?': 'number.integer',
  'complaints?': 'number.integer',
  'opens?': 'number.integer',
  'unique_opens?': 'number.integer',
  'clicks?': 'number.integer',
  'unique_clicks?': 'number.integer',
}).describe('Hourly stats row for a sender over the last 30 days.')

export type SendersHourStat = typeof SendersHourStatSchema.infer

export const SendersInfoRequestSchema = type(ApiKeySchema)
  .and(
    type({
      address: type('string.email').describe('The email address of the sender'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for retrieving detailed information about a single sender')

export type SendersInfoRequest = typeof SendersInfoRequestSchema.infer

export const SendersInfoResponseSchema = type(SenderSchema)
  .and(
    type({
      'stats?': type({
        'today?': StatsWindowSchema,
        'last_7_days?': StatsWindowSchema,
        'last_30_days?': StatsWindowSchema,
        'last_60_days?': StatsWindowSchema,
        'last_90_days?': StatsWindowSchema,
      }),
    }),
  )
  .describe('Detailed sender info including time-window stats.')

export type SendersInfoResponse = typeof SendersInfoResponseSchema.infer

export const SendersListRequestSchema = ApiKeySchema.describe(
  'Request payload for listing senders used by this account',
)

export type SendersListRequest = typeof SendersListRequestSchema.infer

export const SendersListResponseSchema = type(SenderSchema)
  .array()
  .describe('Array of sender information for each sending address used by the account')

export type SendersListResponse = typeof SendersListResponseSchema.infer

export const SendersTimeSeriesRequestSchema = type(ApiKeySchema)
  .and(
    type({
      address: type('string.email').describe('The email address of the sender'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for retrieving hourly stats for a sender')

export type SendersTimeSeriesRequest = typeof SendersTimeSeriesRequestSchema.infer

export const SendersTimeSeriesResponseSchema = type(SendersHourStatSchema)
  .array()
  .describe('Array of hourly stats for a sender over the last 30 days')

export type SendersTimeSeriesResponse = typeof SendersTimeSeriesResponseSchema.infer

export const SendersVerifyDomainRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('A domain name at which you can receive email'),
      mailbox: type('string').describe(
        'A mailbox at the domain where the verification email should be sent',
      ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for sending a verification email to verify ownership of a domain')

export type SendersVerifyDomainRequest = typeof SendersVerifyDomainRequestSchema.infer

export const SendersVerifyDomainResponseSchema = type({
  status: "'sent' | 'already_verified'",
  domain: type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ),
  email: 'string.email',
}).describe('Result of a sender domain verification email request.')

export type SendersVerifyDomainResponse = typeof SendersVerifyDomainResponseSchema.infer

export const SubaccountsAddRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A unique identifier for the subaccount to be used in sending calls'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('An optional display name to further identify the subaccount'),
      'notes?': type('string | null').describe(
        'Optional extra text to associate with the subaccount',
      ),
      'custom_quota?': type('number.integer >= 1 | null').describe(
        'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
      ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for creating a new subaccount')

export type SubaccountsAddRequest = typeof SubaccountsAddRequestSchema.infer

export const SubaccountsSubaccountSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Unique identifier for the subaccount'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Optional display name for the subaccount'),
  created_at: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    .describe('Date and time the subaccount was created in UTC YYYY-MM-DD HH:MM:SS format'),
  'first_sent_at?': type(type('string').and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/))
    .or('null')
    .describe(
      'Date and time that the subaccount first sent as a UTC string in YYYY-MM-DD HH:MM:SS format',
    ),
  status: type("'active' | 'paused'").describe('Current sending status of the subaccount'),
  reputation: type('number.integer <= 100').describe(
    'Subaccount reputation on a scale from 0 to 100',
  ),
  sent_weekly: type('number.integer').describe(
    'Number of emails the subaccount has sent so far this week (weeks start on midnight Monday, UTC)',
  ),
  sent_monthly: type('number.integer').describe(
    'Number of emails the subaccount has sent so far this month (months start on midnight of the 1st, UTC)',
  ),
  sent_total: type('number.integer').describe(
    'Number of emails the subaccount has sent since it was created',
  ),
  'custom_quota?': type('number.integer >= 1').describe(
    'Optional manual hourly quota for the subaccount. Only present when explicitly set during creation/update',
  ),
}).describe(
  'Basic subaccount information returned by most operations (add, update, delete, pause, resume, list)',
)

export type SubaccountsSubaccount = typeof SubaccountsSubaccountSchema.infer

export const SubaccountsAddResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsAddResponse = typeof SubaccountsAddResponseSchema.infer

export const SubaccountsDeleteRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string').describe('The unique identifier of the subaccount to delete'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for deleting a subaccount')

export type SubaccountsDeleteRequest = typeof SubaccountsDeleteRequestSchema.infer

export const SubaccountsDeleteResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsDeleteResponse = typeof SubaccountsDeleteResponseSchema.infer

export const SubaccountsInfoRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string').describe('The unique identifier of the subaccount to query'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for subaccount operations requiring only a subaccount ID')

export type SubaccountsInfoRequest = typeof SubaccountsInfoRequestSchema.infer

export const SubaccountsInfoResponseSchema = type(SubaccountsSubaccountSchema)
  .and(
    type({
      sent_hourly: type('number.integer').describe(
        'Number of emails the subaccount has sent in the last hour',
      ),
      hourly_quota: type('number.integer').describe(
        'Current hourly quota for the subaccount, either manual or reputation-based',
      ),
      notes: type('string').describe('Optional extra text to associate with the subaccount'),
      last_30_days: StatsWindowSchema.describe(
        'Sending statistics for this subaccount in the last 30 days',
      ),
    }),
  )
  .describe(
    'Complete subaccount information including sending statistics and configuration (returned by info endpoint)',
  )

export type SubaccountsInfoResponse = typeof SubaccountsInfoResponseSchema.infer

export const SubaccountsListRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'q?': type('string').describe("An optional prefix to filter the subaccounts' ids and names"),
      '+': 'reject',
    }),
  )
  .describe('Request payload for listing subaccounts, optionally filtered by a prefix')

export type SubaccountsListRequest = typeof SubaccountsListRequestSchema.infer

export const SubaccountsListResponseSchema = type(SubaccountsSubaccountSchema)
  .array()
  .describe('List of subaccounts for the account, up to a maximum of 1,000')

export type SubaccountsListResponse = typeof SubaccountsListResponseSchema.infer

export const SubaccountsPauseRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string').describe('The unique identifier of the subaccount to pause'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for pausing a subaccount')

export type SubaccountsPauseRequest = typeof SubaccountsPauseRequestSchema.infer

export const SubaccountsPauseResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsPauseResponse = typeof SubaccountsPauseResponseSchema.infer

export const SubaccountsResumeRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string').describe('The unique identifier of the subaccount to resume'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for resuming a paused subaccount')

export type SubaccountsResumeRequest = typeof SubaccountsResumeRequestSchema.infer

export const SubaccountsResumeResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsResumeResponse = typeof SubaccountsResumeResponseSchema.infer

export const SubaccountsUpdateRequestSchema = type(ApiKeySchema)
  .and(
    type({
      id: type('string').describe('The unique identifier of the subaccount to update'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('An optional display name to further identify the subaccount'),
      'notes?': type('string | null').describe(
        'Optional extra text to associate with the subaccount',
      ),
      'custom_quota?': type('number.integer >= 1 | null').describe(
        'An optional manual hourly quota for the subaccount. If not specified, Mandrill will manage this based on reputation',
      ),
      '+': 'reject',
    }),
  )
  .describe('Request payload for updating an existing subaccount')

export type SubaccountsUpdateRequest = typeof SubaccountsUpdateRequestSchema.infer

export const SubaccountsUpdateResponseSchema = SubaccountsSubaccountSchema

export type SubaccountsUpdateResponse = typeof SubaccountsUpdateResponseSchema.infer

export const TagsAllTimeSeriesRequestSchema = ApiKeySchema.describe(
  'Request payload for retrieving time series data for all tags',
)

export type TagsAllTimeSeriesRequest = typeof TagsAllTimeSeriesRequestSchema.infer

export const TagsTagTimeSeriesSchema = type({
  sent: type('number.integer').describe('Number of emails sent during the hour'),
  hard_bounces: type('number.integer').describe(
    'Number of emails that hard bounced during the hour',
  ),
  soft_bounces: type('number.integer').describe(
    'Number of emails that soft bounced during the hour',
  ),
  rejects: type('number.integer').describe('Number of emails rejected during the hour'),
  complaints: type('number.integer').describe('Number of spam complaints received during the hour'),
  unsubs: type('number.integer').describe(
    'Number of unsubscribe requests received during the hour',
  ),
  opens: type('number.integer').describe('Number of emails opened during the hour'),
  unique_opens: type('number.integer').describe(
    'Number of unique opens generated by messages sent during the hour',
  ),
  clicks: type('number.integer').describe('Number of tracked URLs clicked during the hour'),
  unique_clicks: type('number.integer').describe(
    'Number of unique clicks generated by messages sent during the hour',
  ),
  time: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    .describe('The hour as a UTC date string in YYYY-MM-DD HH:MM:SS format'),
  '+': 'reject',
}).describe('Hourly statistics for a tag in a specific time period')

export type TagsTagTimeSeries = typeof TagsTagTimeSeriesSchema.infer

export const TagsTimeSeriesWithTagSchema = type(
  type(TagsTagTimeSeriesSchema).and(type({ tag: 'unknown' })),
)
  .and(type({ 'tag?': type('string').describe('Tag name for this time series entry') }))
  .describe('Hourly statistics for a tag in a specific time period, including the tag name')

export type TagsTimeSeriesWithTag = typeof TagsTimeSeriesWithTagSchema.infer

export const TagsAllTimeSeriesResponseSchema = type(TagsTimeSeriesWithTagSchema)
  .array()
  .describe('Array of hourly stats across all tags for the last 30 days')

export type TagsAllTimeSeriesResponse = typeof TagsAllTimeSeriesResponseSchema.infer

export const TagsDeleteRequestSchema = type(
  type(ApiKeySchema).and(type({ tag: 'unknown', '+': 'reject' })),
)
  .and(type({ 'tag?': type('string').describe('An existing tag name') }))
  .describe('Request payload for deleting a tag')

export type TagsDeleteRequest = typeof TagsDeleteRequestSchema.infer

export const TagsDeleteResponseSchema = type({
  tag: type('string').describe('The name of the tag that was deleted'),
  sent: type('number.integer').describe(
    'Total number of emails sent with this tag before deletion',
  ),
  hard_bounces: type('number.integer').describe(
    'Total number of hard bounces for emails with this tag before deletion',
  ),
  soft_bounces: type('number.integer').describe(
    'Total number of soft bounces for emails with this tag before deletion',
  ),
  rejects: type('number.integer').describe(
    'Total number of rejected emails with this tag before deletion',
  ),
  complaints: type('number.integer').describe(
    'Total number of spam complaints for emails with this tag before deletion',
  ),
  unsubs: type('number.integer').describe(
    'Total number of unsubscribe requests for emails with this tag before deletion',
  ),
  opens: type('number.integer').describe(
    'Total number of times emails with this tag were opened before deletion',
  ),
  clicks: type('number.integer').describe(
    'Total number of tracked URLs clicked in emails with this tag before deletion',
  ),
  unique_opens: type('number.integer').describe(
    'Total number of unique opens for emails with this tag before deletion',
  ),
  unique_clicks: type('number.integer').describe(
    'Total number of unique clicks for emails with this tag before deletion',
  ),
  reputation: type('number.integer >= 0 & number.integer <= 100').describe(
    'Final reputation score of the tag before deletion',
  ),
  '+': 'reject',
}).describe('Response containing information about a deleted tag including its final statistics')

export type TagsDeleteResponse = typeof TagsDeleteResponseSchema.infer

export const TagsInfoRequestSchema = type(
  type(ApiKeySchema).and(type({ tag: 'unknown', '+': 'reject' })),
)
  .and(type({ 'tag?': type('string').describe('An existing tag name') }))
  .describe('Request payload for getting tag info')

export type TagsInfoRequest = typeof TagsInfoRequestSchema.infer

export const TagsInfoResponseSchema = type({
  tag: type('string').describe('Tag name'),
  sent: type('number.integer').describe('Total number of emails sent with this tag'),
  hard_bounces: type('number.integer').describe(
    'Total number of hard bounces for emails with this tag',
  ),
  soft_bounces: type('number.integer').describe(
    'Total number of soft bounces for emails with this tag',
  ),
  rejects: type('number.integer').describe('Total number of rejected emails with this tag'),
  complaints: type('number.integer').describe(
    'Total number of spam complaints for emails with this tag',
  ),
  unsubs: type('number.integer').describe(
    'Total number of unsubscribe requests for emails with this tag',
  ),
  opens: type('number.integer').describe(
    'Total number of times emails with this tag have been opened',
  ),
  clicks: type('number.integer').describe(
    'Total number of tracked URLs clicked in emails with this tag',
  ),
  unique_opens: type('number.integer').describe(
    'Total number of unique opens for emails with this tag',
  ),
  unique_clicks: type('number.integer').describe(
    'Total number of unique clicks for emails with this tag',
  ),
  reputation: type('number.integer >= 0 & number.integer <= 100').describe(
    'Tag reputation score on scale 0-100',
  ),
  stats: type({
    today: StatsWindowSchema,
    last_7_days: StatsWindowSchema,
    last_30_days: StatsWindowSchema,
    last_60_days: StatsWindowSchema,
    last_90_days: StatsWindowSchema,
  }).describe("Aggregate summary of the tag's sending stats across different time windows"),
  '+': 'reject',
}).describe('Detailed tag information including aggregate statistics across different time windows')

export type TagsInfoResponse = typeof TagsInfoResponseSchema.infer

export const TagsListRequestSchema = ApiKeySchema.describe(
  'Request payload for listing all user-defined tags',
)

export type TagsListRequest = typeof TagsListRequestSchema.infer

export const TagsTagSchema = type({
  user_id: type('number.integer').describe('User ID associated with this tag'),
  tag: type('string').describe('Tag name'),
  sent: type('number.integer').describe('Total number of emails sent with this tag'),
  hard_bounces: type('number.integer').describe(
    'Total number of hard bounces for emails with this tag',
  ),
  soft_bounces: type('number.integer').describe(
    'Total number of soft bounces for emails with this tag',
  ),
  rejects: type('number.integer').describe('Total number of rejected emails with this tag'),
  complaints: type('number.integer').describe(
    'Total number of spam complaints for emails with this tag',
  ),
  unsubs: type('number.integer').describe(
    'Total number of unsubscribe requests for emails with this tag',
  ),
  opens: type('number.integer').describe(
    'Total number of times emails with this tag have been opened',
  ),
  clicks: type('number.integer').describe(
    'Total number of tracked URLs clicked in emails with this tag',
  ),
  content_reviews: type('number.integer').describe('Number of content reviews for this tag'),
  content_rejections: type('number.integer').describe('Number of content rejections for this tag'),
  reject_resets: type('number.integer').describe('Number of reject resets for this tag'),
  unique_opens: type('number.integer').describe(
    'Total number of unique opens for emails with this tag',
  ),
  unique_clicks: type('number.integer').describe(
    'Total number of unique clicks for emails with this tag',
  ),
  reputation: type('number.integer >= 0 & number.integer <= 100').describe(
    'Tag reputation score on scale 0-100',
  ),
  confidence: type('number.integer >= 0 & number.integer <= 100').describe(
    'Confidence score for this tag',
  ),
  '+': 'reject',
}).describe('Tag information including sending statistics and reputation metrics')

export type TagsTag = typeof TagsTagSchema.infer

export const TagsListResponseSchema = type(TagsTagSchema)
  .array()
  .describe('Array of tags used in the account')

export type TagsListResponse = typeof TagsListResponseSchema.infer

export const TagsTimeSeriesRequestSchema = type(
  type(ApiKeySchema).and(type({ tag: 'unknown', '+': 'reject' })),
)
  .and(type({ 'tag?': type('string').describe('An existing tag name') }))
  .describe('Request payload for getting tag time series data')

export type TagsTimeSeriesRequest = typeof TagsTimeSeriesRequestSchema.infer

export const TagsTimeSeriesResponseSchema = type(TagsTagTimeSeriesSchema)
  .array()
  .describe('Array of hourly stats for the last 30 days for a tag')

export type TagsTimeSeriesResponse = typeof TagsTimeSeriesResponseSchema.infer

export const TemplatesAddRequestSchema = type(ApiKeySchema)
  .and(
    type({
      name: type('string').describe('Name for the new template - must be unique'),
      'from_email?': type('string.email | null').describe(
        'Default sending address for emails sent using this template',
      ),
      'from_name?': type('string | null').describe('Default from name to be used'),
      'subject?': type('string | null').describe('Default subject line to be used'),
      'code?': type('string | null').describe(
        'HTML code for the template with mc:edit attributes for editable elements',
      ),
      'text?': type('string | null').describe(
        'Default text part to be used when sending with this template',
      ),
      'publish?': type('boolean').describe(
        'Set to false to add a draft template without publishing',
      ),
      'labels?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('Optional array of up to 10 labels to use for filtering templates'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for adding a new template')

export type TemplatesAddRequest = typeof TemplatesAddRequestSchema.infer

export const TemplatesTemplateSchema = type({
  slug: type('string').describe('Immutable unique identifier for the template'),
  name: type('string').describe('Human-readable name of the template'),
  labels: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 10'))
    .describe('Array of labels for filtering templates'),
  code: type('string | null').describe('Draft HTML code for the template with mc:edit attributes'),
  subject: type('string | null').describe('Draft default subject line'),
  from_email: type('string.email | null').describe('Draft default sending address'),
  from_name: type('string | null').describe('Draft default from name'),
  text: type('string | null').describe('Draft default text part'),
  publish_name: type('string').describe('Published name of the template'),
  publish_code: type('string | null').describe('Published HTML code for the template'),
  publish_subject: type('string | null').describe('Published default subject line'),
  publish_from_email: type('string.email | null').describe('Published default sending address'),
  publish_from_name: type('string | null').describe('Published default from name'),
  publish_text: type('string | null').describe('Published default text part'),
  published_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date and time when template was last published in UTC YYYY-MM-DD HH:MM:SS format'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when template was created in UTC YYYY-MM-DD HH:MM:SS format'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when template was last updated in UTC YYYY-MM-DD HH:MM:SS format'),
  draft_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time when template draft was last updated in UTC YYYY-MM-DD HH:MM:SS format',
  ),
  is_broken_template: type('boolean').describe(
    'Whether the template has broken syntax or references',
  ),
}).describe('Template information including content, metadata, and settings')

export type TemplatesTemplate = typeof TemplatesTemplateSchema.infer

export const TemplatesAddResponseSchema = TemplatesTemplateSchema

export type TemplatesAddResponse = typeof TemplatesAddResponseSchema.infer

export const TemplatesDeleteRequestSchema = type(ApiKeySchema)
  .and(
    type({
      name: type('string').describe('Immutable slug of an existing template'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for deleting a template')

export type TemplatesDeleteRequest = typeof TemplatesDeleteRequestSchema.infer

export const TemplatesDeleteResponseSchema = TemplatesTemplateSchema

export type TemplatesDeleteResponse = typeof TemplatesDeleteResponseSchema.infer

export const TemplatesInfoRequestSchema = type(ApiKeySchema)
  .and(
    type({
      name: type('string').describe('Immutable name of an existing template'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for getting template information')

export type TemplatesInfoRequest = typeof TemplatesInfoRequestSchema.infer

export const TemplatesInfoResponseSchema = TemplatesTemplateSchema

export type TemplatesInfoResponse = typeof TemplatesInfoResponseSchema.infer

export const TemplatesListRequestSchema = type(ApiKeySchema)
  .and(
    type({
      'label?': type('string | null').describe('Optional label to filter the templates'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for listing templates')

export type TemplatesListRequest = typeof TemplatesListRequestSchema.infer

export const TemplatesListResponseSchema = type(TemplatesTemplateSchema)
  .array()
  .describe('Array of templates available to the account')

export type TemplatesListResponse = typeof TemplatesListResponseSchema.infer

export const TemplatesPublishRequestSchema = type(ApiKeySchema)
  .and(
    type({
      name: type('string').describe('Immutable name of an existing template'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for publishing a template')

export type TemplatesPublishRequest = typeof TemplatesPublishRequestSchema.infer

export const TemplatesPublishResponseSchema = TemplatesTemplateSchema

export type TemplatesPublishResponse = typeof TemplatesPublishResponseSchema.infer

export const TemplateContentSchema = type({
  'name?': type('string | null').describe('Name of the mc:edit editable region to inject into'),
  'content?': type('string | null').describe('Content to inject into the editable region'),
}).describe(
  'Content injection for template editable regions. Fields are optional to allow empty objects.',
)

export type TemplateContent = typeof TemplateContentSchema.infer

export const TemplatesRenderRequestSchema = type(ApiKeySchema)
  .and(
    type({
      template_name: type('string').describe(
        "Immutable name or slug of a template that exists in the user's account",
      ),
      template_content: type(TemplateContentSchema)
        .array()
        .describe('Array of template content to render'),
      'merge_vars?': type(type(MergeVarSchema).array())
        .or('null')
        .describe('Optional merge variables to use for injecting merge field content'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for rendering a template with content and merge variables')

export type TemplatesRenderRequest = typeof TemplatesRenderRequestSchema.infer

export const TemplatesRenderResponseSchema = type({
  html: type('string').describe(
    'Rendered HTML as a string with content and merge variables injected',
  ),
}).describe('Result of rendering a template with content and merge variables')

export type TemplatesRenderResponse = typeof TemplatesRenderResponseSchema.infer

export const TemplatesTemplateHistorySchema = type({
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Hour as a UTC date string in YYYY-MM-DD HH:MM:SS format'),
  sent: type('number.integer >= 0').describe('Number of emails sent during the hour'),
  hard_bounces: type('number.integer >= 0').describe(
    'Number of emails that hard bounced during the hour',
  ),
  soft_bounces: type('number.integer >= 0').describe(
    'Number of emails that soft bounced during the hour',
  ),
  rejects: type('number.integer >= 0').describe(
    'Number of emails that were rejected during the hour',
  ),
  complaints: type('number.integer >= 0').describe(
    'Number of spam complaints received during the hour',
  ),
  opens: type('number.integer >= 0').describe('Number of emails opened during the hour'),
  unique_opens: type('number.integer >= 0').describe(
    'Number of unique opens generated by messages sent during the hour',
  ),
  clicks: type('number.integer >= 0').describe('Number of tracked URLs clicked during the hour'),
  unique_clicks: type('number.integer >= 0').describe(
    'Number of unique clicks generated by messages sent during the hour',
  ),
}).describe('Hourly statistics for template usage')

export type TemplatesTemplateHistory = typeof TemplatesTemplateHistorySchema.infer

export const TemplatesTimeSeriesRequestSchema = type(ApiKeySchema)
  .and(type({ name: type('string').describe('Name of an existing template'), '+': 'reject' }))
  .describe('Request payload for getting template time series data')

export type TemplatesTimeSeriesRequest = typeof TemplatesTimeSeriesRequestSchema.infer

export const TemplatesTimeSeriesResponseSchema = type(TemplatesTemplateHistorySchema)
  .array()
  .describe('Array of hourly stats for the last 30 days for a template')

export type TemplatesTimeSeriesResponse = typeof TemplatesTimeSeriesResponseSchema.infer

export const TemplatesUpdateRequestSchema = type(ApiKeySchema)
  .and(
    type({
      name: type('string').describe('Immutable name of an existing template'),
      'from_email?': type('string.email | null').describe('New default sending address'),
      'from_name?': type('string | null').describe('New default from name'),
      'subject?': type('string | null').describe('New default subject line'),
      'code?': type('string | null').describe('New code for the template'),
      'text?': type('string | null').describe('New default text part to be used'),
      'publish?': type('boolean').describe(
        'Set to false to update the draft version without publishing',
      ),
      'labels?': type(
        type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ).and(type('unknown[] <= 10')),
      )
        .or('null')
        .describe('Optional array of up to 10 labels to use for filtering templates'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for updating an existing template')

export type TemplatesUpdateRequest = typeof TemplatesUpdateRequestSchema.infer

export const TemplatesUpdateResponseSchema = TemplatesTemplateSchema

export type TemplatesUpdateResponse = typeof TemplatesUpdateResponseSchema.infer

export const UrlsAddTrackingDomainRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('A domain name to add for tracking'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for adding a tracking domain to your account')

export type UrlsAddTrackingDomainRequest = typeof UrlsAddTrackingDomainRequestSchema.infer

export const TrackingDomainSchema = type({
  domain: type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ).describe('The tracking domain name'),
  created_at: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)
    .describe('When the domain was added to the account'),
  last_tested_at: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)
    .describe('When the domain was last tested for CNAME configuration'),
  cname: type({
    valid: type('boolean').describe('Whether the CNAME record is properly configured'),
    valid_after: type('string | null').describe('When the CNAME will be valid (if applicable)'),
    error: type('string | null').describe(
      'An error describing the CNAME record, or null if the record is correct',
    ),
  }).describe('CNAME record verification status and details'),
  valid_tracking: type('boolean').describe('Whether this domain is ready to be used for tracking'),
}).describe('Tracking domain configuration and verification status')

export type TrackingDomain = typeof TrackingDomainSchema.infer

export const UrlsAddTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsAddTrackingDomainResponse = typeof UrlsAddTrackingDomainResponseSchema.infer

export const UrlsCheckTrackingDomainRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('An existing tracking domain name'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for checking the CNAME settings for a tracking domain')

export type UrlsCheckTrackingDomainRequest = typeof UrlsCheckTrackingDomainRequestSchema.infer

export const UrlsCheckTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsCheckTrackingDomainResponse = typeof UrlsCheckTrackingDomainResponseSchema.infer

export const UrlsDeleteTrackingDomainRequestSchema = type(ApiKeySchema)
  .and(
    type({
      domain: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('An existing tracking domain name'),
      '+': 'reject',
    }),
  )
  .describe('Request payload for deleting a tracking domain from your account')

export type UrlsDeleteTrackingDomainRequest = typeof UrlsDeleteTrackingDomainRequestSchema.infer

export const UrlsDeleteTrackingDomainResponseSchema = TrackingDomainSchema

export type UrlsDeleteTrackingDomainResponse = typeof UrlsDeleteTrackingDomainResponseSchema.infer

export const UrlsTrackingDomainsRequestSchema = ApiKeySchema.describe(
  'Request payload for listing tracking domains',
)

export type UrlsTrackingDomainsRequest = typeof UrlsTrackingDomainsRequestSchema.infer

export const UrlsTrackingDomainsResponseSchema = type(TrackingDomainSchema)
  .array()
  .describe('Array of tracking domains and their status')

export type UrlsTrackingDomainsResponse = typeof UrlsTrackingDomainsResponseSchema.infer

export const UsersInfoRequestSchema = ApiKeySchema.describe(
  'Request payload for retrieving user account information',
)

export type UsersInfoRequest = typeof UsersInfoRequestSchema.infer

export const UsersInfoResponseSchema = type({
  username: type('string').describe('Username for SMTP authentication'),
  created_at: type('string').describe('Account creation date in UTC YYYY-MM-DD HH:MM:SS format'),
  public_id: type('string').describe('Unique permanent identifier for this user'),
  reputation: type('number.integer >= 0 & number.integer <= 100').describe(
    'User reputation on scale 0-100, 75+ is generally good',
  ),
  hourly_quota: type('number.integer').describe(
    'Maximum emails delivered per hour. Any emails beyond that will be accepted and queued for later delivery. Users with higher reputations will have higher hourly quotas',
  ),
  backlog: type('number.integer').describe('Number of emails queued due to quota limits'),
  stats: type({
    today: StatsWindowSchema,
    last_7_days: StatsWindowSchema,
    last_30_days: StatsWindowSchema,
    last_60_days: StatsWindowSchema,
    last_90_days: StatsWindowSchema,
    all_time: StatsWindowSchema,
  }).describe('Aggregate sending statistics across different time windows'),
}).describe('Authenticated user account information including sending stats')

export type UsersInfoResponse = typeof UsersInfoResponseSchema.infer

export const UsersPing2RequestSchema = ApiKeySchema.describe(
  'Request payload for validating an API key with a ping (strict JSON parser version)',
)

export type UsersPing2Request = typeof UsersPing2RequestSchema.infer

export const UsersPing2ResponseSchema = type('unknown').describe(
  'Static JSON payload with PING: PONG!',
)

export type UsersPing2Response = typeof UsersPing2ResponseSchema.infer

export const UsersPingRequestSchema = ApiKeySchema.describe(
  'Request payload for validating an API key with a ping',
)

export type UsersPingRequest = typeof UsersPingRequestSchema.infer

export const UsersPingResponseSchema = type("'PONG!'").describe("The string 'PONG!'")

export type UsersPingResponse = typeof UsersPingResponseSchema.infer

export const UsersSendersRequestSchema = ApiKeySchema.describe(
  'Request payload for retrieving senders associated with this account',
)

export type UsersSendersRequest = typeof UsersSendersRequestSchema.infer

export const UsersSendersResponseSchema = type(SenderSchema)
  .array()
  .describe('Array of sender information for each sending address used by the account')

export type UsersSendersResponse = typeof UsersSendersResponseSchema.infer

export const WebhooksAddRequestSchema = type(type(ApiKeySchema).and(type({ url: 'unknown' })))
  .and(
    type({
      'url?': type('string').describe('The URL to POST batches of events'),
      'description?': type('string | null').describe('An optional description of the webhook'),
      'events?': type('string[]').describe(
        'Optional list of event types that will trigger the webhook',
      ),
    }),
  )
  .describe('Request payload for creating a new webhook.')

export type WebhooksAddRequest = typeof WebhooksAddRequestSchema.infer

export const WebhookSchema = type({
  id: type('number.integer').describe('Unique identifier for the webhook'),
  url: type('string.url').describe('The URL where webhook events will be posted'),
  'auth_key?': type('string | null').describe('The key used for webhook authentication'),
  'description?': type('string | null').describe('Optional description of the webhook'),
  events: type('string[]').describe('Array of event types that will trigger the webhook'),
  created_at: type('string')
    .and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+$/)
    .describe('When the webhook was created (UTC YYYY-MM-DD HH:MM:SS.microseconds)'),
  'last_sent_at?': type(type('string').and(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/))
    .or('null')
    .describe('When the last event was sent to this webhook (UTC YYYY-MM-DD HH:MM:SS)'),
  batches_sent: type('number.integer').describe('Number of batches sent to this webhook'),
  events_sent: type('number.integer').describe('Total number of events sent to this webhook'),
  'last_error?': type('string | null').describe(
    'Last error message received when attempting to call the webhook',
  ),
}).describe('Webhook configuration for receiving event notifications.')

export type Webhook = typeof WebhookSchema.infer

export const WebhooksAddResponseSchema = WebhookSchema

export type WebhooksAddResponse = typeof WebhooksAddResponseSchema.infer

export const WebhooksDeleteRequestSchema = type(type(ApiKeySchema).and(type({ id: 'unknown' })))
  .and(
    type({
      'id?': type('number.integer').describe(
        'The unique identifier of a webhook belonging to this account',
      ),
    }),
  )
  .describe('Request payload for deleting a webhook.')

export type WebhooksDeleteRequest = typeof WebhooksDeleteRequestSchema.infer

export const WebhooksDeleteResponseSchema = WebhookSchema

export type WebhooksDeleteResponse = typeof WebhooksDeleteResponseSchema.infer

export const WebhooksInfoRequestSchema = type(type(ApiKeySchema).and(type({ id: 'unknown' })))
  .and(
    type({
      'id?': type('number.integer').describe(
        'The unique identifier of a webhook belonging to this account',
      ),
    }),
  )
  .describe('Request payload for getting webhook info.')

export type WebhooksInfoRequest = typeof WebhooksInfoRequestSchema.infer

export const WebhooksInfoResponseSchema = WebhookSchema

export type WebhooksInfoResponse = typeof WebhooksInfoResponseSchema.infer

export const WebhooksListRequestSchema = ApiKeySchema.describe(
  'Request payload for listing all webhooks',
)

export type WebhooksListRequest = typeof WebhooksListRequestSchema.infer

export const WebhooksListResponseSchema = type(WebhookSchema)
  .array()
  .describe('Array of webhooks configured for the account')

export type WebhooksListResponse = typeof WebhooksListResponseSchema.infer

export const WebhooksUpdateRequestSchema = type(
  type(ApiKeySchema).and(type({ id: 'unknown', url: 'unknown' })),
)
  .and(
    type({
      'id?': type('number.integer').describe(
        'The unique identifier of a webhook belonging to this account',
      ),
      'url?': type('string').describe('The URL to POST batches of events'),
      'description?': type('string | null').describe('An optional description of the webhook'),
      'events?': type('string[]').describe(
        'Optional list of event types that will trigger the webhook',
      ),
    }),
  )
  .describe('Request payload for updating an existing webhook.')

export type WebhooksUpdateRequest = typeof WebhooksUpdateRequestSchema.infer

export const WebhooksUpdateResponseSchema = WebhookSchema

export type WebhooksUpdateResponse = typeof WebhooksUpdateResponseSchema.infer

export const ExportNotFoundResponse = {
  description: 'Unknown export job',
  content: { 'application/json': { schema: ExportNotFoundErrorSchema } },
}
export const IPInvalidCustomDnsResponse = {
  description: 'Invalid custom DNS configuration',
  content: { 'application/json': { schema: IPInvalidCustomDnsErrorSchema } },
}
export const IPInvalidDeletePoolResponse = {
  description: 'Cannot delete default pool or non-empty pool',
  content: { 'application/json': { schema: IPInvalidDeletePoolErrorSchema } },
}
export const IPInvalidEmptyDefaultPoolResponse = {
  description: 'Cannot leave default pool empty',
  content: { 'application/json': { schema: IPInvalidEmptyDefaultPoolErrorSchema } },
}
export const IPNotFoundResponse = {
  description: 'Unknown dedicated IP',
  content: { 'application/json': { schema: IPNotFoundErrorSchema } },
}
export const IPOrPoolNotFoundResponse = {
  description: 'Unknown IP or pool',
  content: { 'application/json': { schema: IPOrPoolNotFoundErrorSchema } },
}
export const IPPoolNotFoundResponse = {
  description: 'Unknown IP pool',
  content: { 'application/json': { schema: IPPoolNotFoundErrorSchema } },
}
export const InboundDomainNotFoundResponse = {
  description: 'Unknown inbound domain',
  content: { 'application/json': { schema: InboundDomainNotFoundErrorSchema } },
}
export const InboundRouteNotFoundResponse = {
  description: 'Unknown inbound route',
  content: { 'application/json': { schema: InboundRouteNotFoundErrorSchema } },
}
export const UnauthorizedResponse = {
  description: 'Invalid or missing API key.',
  content: { 'application/json': { schema: InvalidKeyErrorSchema } },
}
export const MctemplateInvalidVersionResponse = {
  description: 'Invalid mc_template_version parameter',
  content: { 'application/json': { schema: MctemplateInvalidVersionErrorSchema } },
}
export const MctemplateNotFoundResponse = {
  description: 'Mailchimp template not found',
  content: { 'application/json': { schema: MctemplateNotFoundErrorSchema } },
}
export const MessageNotFoundResponse = {
  description: 'Message not found',
  content: { 'application/json': { schema: MessageNotFoundErrorSchema } },
}
export const MessageServiceUnavailableResponse = {
  description: 'Service unavailable',
  content: { 'application/json': { schema: MessageServiceUnavailableErrorSchema } },
}
export const MessageSmsSubaccountNotFoundResponse = {
  description: 'Unknown subaccount for SMS message',
  content: { 'application/json': { schema: MessageSmsSubaccountNotFoundErrorSchema } },
}
export const MessageSubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: { 'application/json': { schema: MessageSubaccountNotFoundErrorSchema } },
}
export const MessageTemplateOrSubaccountNotFoundResponse = {
  description: 'Template or subaccount not found',
  content: {
    'application/json': {
      schema: type(ErrorSchema.describe('Unknown_Template: Template not found')).or(
        ErrorSchema.describe('Unknown_Subaccount: Subaccount not found'),
      ),
    },
  },
}
export const MetadataNotFoundResponse = {
  description: 'Unknown metadata field',
  content: { 'application/json': { schema: MetadataNotFoundErrorSchema } },
}
export const PaymentRequiredResponse = {
  description: 'A paid plan is required to use this feature.',
  content: { 'application/json': { schema: PaymentRequiredErrorSchema } },
}
export const RejectEmailNotFoundResponse = {
  description: 'Email not found in rejection list or unknown subaccount',
  content: { 'application/json': { schema: RejectEmailNotFoundErrorSchema } },
}
export const RejectPhoneNotFoundResponse = {
  description: 'Phone number not found in rejection list or unknown subaccount',
  content: { 'application/json': { schema: RejectPhoneNotFoundErrorSchema } },
}
export const RejectSubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: { 'application/json': { schema: RejectSubaccountNotFoundErrorSchema } },
}
export const RateLimitedResponse = {
  description: 'Request rate limit exceeded. Retry after a brief delay.',
  content: { 'application/json': { schema: RequestLimitExceededErrorSchema } },
}
export const SenderCannotDeleteVerifiedResponse = {
  description: 'Cannot delete verified sender domain — please login to confirm deletion',
  content: { 'application/json': { schema: SenderCannotDeleteVerifiedErrorSchema } },
}
export const SenderDomainNotFoundResponse = {
  description: 'Unknown sender domain',
  content: { 'application/json': { schema: SenderDomainNotFoundErrorSchema } },
}
export const SenderNotFoundResponse = {
  description: 'Unknown sender',
  content: { 'application/json': { schema: SenderNotFoundErrorSchema } },
}
export const ServerErrorResponse = {
  description: 'An unexpected internal server error occurred.',
  content: { 'application/json': { schema: ServerErrorSchema } },
}
export const SubaccountNotFoundResponse = {
  description: 'Unknown subaccount',
  content: { 'application/json': { schema: SubaccountNotFoundErrorSchema } },
}
export const TagInvalidNameResponse = {
  description: 'Invalid tag name',
  content: { 'application/json': { schema: TagInvalidNameErrorSchema } },
}
export const TemplateInvalidDataResponse = {
  description: 'Invalid template data',
  content: { 'application/json': { schema: TemplateInvalidDataErrorSchema } },
}
export const TemplateNotFoundResponse = {
  description: 'Template not found',
  content: { 'application/json': { schema: TemplateNotFoundErrorSchema } },
}
export const UrlCannotDeleteVerifiedResponse = {
  description: 'Cannot delete verified tracking domain — please login to confirm deletion',
  content: { 'application/json': { schema: UrlCannotDeleteVerifiedErrorSchema } },
}
export const UrlInvalidDomainResponse = {
  description: 'Invalid tracking domain',
  content: { 'application/json': { schema: UrlInvalidDomainErrorSchema } },
}
export const UrlNotFoundResponse = {
  description: 'Unknown tracking domain',
  content: { 'application/json': { schema: UrlNotFoundErrorSchema } },
}
export const ValidationErrorResponse = {
  description: 'One or more request parameters failed validation.',
  content: { 'application/json': { schema: ValidationErrorSchema } },
}
export const WebhookNotFoundResponse = {
  description: 'Unknown webhook',
  content: { 'application/json': { schema: WebhookNotFoundErrorSchema } },
}

export const postAllowlistsAddHandler = defineHandler({
  json: { '~standard': AllowlistsAddRequestSchema['~standard'] },
  response: { '~standard': AllowlistsAddResponseSchema['~standard'] },
})

export const postAllowlistsListHandler = defineHandler({
  json: { '~standard': AllowlistsListRequestSchema['~standard'] },
  response: { '~standard': AllowlistsListResponseSchema['~standard'] },
})

export const postAllowlistsDeleteHandler = defineHandler({
  json: { '~standard': AllowlistsDeleteRequestSchema['~standard'] },
  response: { '~standard': AllowlistsDeleteResponseSchema['~standard'] },
})

export const postExportsInfoHandler = defineHandler({
  json: { '~standard': ExportsInfoRequestSchema['~standard'] },
  response: { '~standard': ExportSchema['~standard'] },
})

export const postExportsListHandler = defineHandler({
  json: { '~standard': ExportsListRequestSchema['~standard'] },
  response: { '~standard': ExportsListResponseSchema['~standard'] },
})

export const postExportsRejectsHandler = defineHandler({
  json: { '~standard': ExportsRejectsRequestSchema['~standard'] },
  response: { '~standard': ExportSchema['~standard'] },
})

export const postExportsWhitelistHandler = defineHandler({
  json: { '~standard': ExportsWhitelistRequestSchema['~standard'] },
  response: { '~standard': ExportSchema['~standard'] },
})

export const postExportsAllowlistHandler = defineHandler({
  json: { '~standard': ExportsAllowlistRequestSchema['~standard'] },
  response: { '~standard': ExportSchema['~standard'] },
})

export const postExportsActivityHandler = defineHandler({
  json: { '~standard': ExportsActivityRequestSchema['~standard'] },
  response: { '~standard': ExportSchema['~standard'] },
})

export const postIpsListHandler = defineHandler({
  json: { '~standard': IPsListRequestSchema['~standard'] },
  response: { '~standard': IPsListResponseSchema['~standard'] },
})

export const postIpsInfoHandler = defineHandler({
  json: { '~standard': IPsInfoRequestSchema['~standard'] },
  response: { '~standard': IPSchema['~standard'] },
})

export const postIpsProvisionHandler = defineHandler({
  json: { '~standard': IPsProvisionRequestSchema['~standard'] },
  response: { '~standard': IPsProvisionResponseSchema['~standard'] },
})

export const postIpsStartWarmupHandler = defineHandler({
  json: { '~standard': IPsStartWarmupRequestSchema['~standard'] },
  response: { '~standard': IPSchema['~standard'] },
})

export const postIpsCancelWarmupHandler = defineHandler({
  json: { '~standard': IPsCancelWarmupRequestSchema['~standard'] },
  response: { '~standard': IPSchema['~standard'] },
})

export const postIpsSetPoolHandler = defineHandler({
  json: { '~standard': IPsSetPoolRequestSchema['~standard'] },
  response: { '~standard': IPSchema['~standard'] },
})

export const postIpsDeleteHandler = defineHandler({
  json: { '~standard': IPsDeleteRequestSchema['~standard'] },
  response: { '~standard': IPsDeleteResponseSchema['~standard'] },
})

export const postIpsListPoolsHandler = defineHandler({
  json: { '~standard': IPsListPoolsRequestSchema['~standard'] },
  response: { '~standard': IPsListPoolsResponseSchema['~standard'] },
})

export const postIpsPoolInfoHandler = defineHandler({
  json: { '~standard': IPsPoolInfoRequestSchema['~standard'] },
  response: { '~standard': IPsPoolSchema['~standard'] },
})

export const postIpsCreatePoolHandler = defineHandler({
  json: { '~standard': IPsCreatePoolRequestSchema['~standard'] },
  response: { '~standard': IPsPoolSchema['~standard'] },
})

export const postIpsDeletePoolHandler = defineHandler({
  json: { '~standard': IPsDeletePoolRequestSchema['~standard'] },
  response: { '~standard': IPsDeletePoolResponseSchema['~standard'] },
})

export const postIpsCheckCustomDnsHandler = defineHandler({
  json: { '~standard': IPsCheckCustomDnsRequestSchema['~standard'] },
  response: { '~standard': IPsCheckCustomDnsResponseSchema['~standard'] },
})

export const postIpsSetCustomDnsHandler = defineHandler({
  json: { '~standard': IPsSetCustomDnsRequestSchema['~standard'] },
  response: { '~standard': IPSchema['~standard'] },
})

export const postInboundDomainsHandler = defineHandler({
  json: { '~standard': InboundDomainsRequestSchema['~standard'] },
  response: { '~standard': InboundDomainsResponseSchema['~standard'] },
})

export const postInboundAddDomainHandler = defineHandler({
  json: { '~standard': InboundAddDomainRequestSchema['~standard'] },
  response: { '~standard': InboundDomainSchema['~standard'] },
})

export const postInboundCheckDomainHandler = defineHandler({
  json: { '~standard': InboundCheckDomainRequestSchema['~standard'] },
  response: { '~standard': InboundDomainSchema['~standard'] },
})

export const postInboundDeleteDomainHandler = defineHandler({
  json: { '~standard': InboundDeleteDomainRequestSchema['~standard'] },
  response: { '~standard': InboundDomainSchema['~standard'] },
})

export const postInboundRoutesHandler = defineHandler({
  json: { '~standard': InboundRoutesRequestSchema['~standard'] },
  response: { '~standard': InboundRoutesResponseSchema['~standard'] },
})

export const postInboundAddRouteHandler = defineHandler({
  json: { '~standard': InboundAddRouteRequestSchema['~standard'] },
  response: { '~standard': InboundRouteSchema['~standard'] },
})

export const postInboundUpdateRouteHandler = defineHandler({
  json: { '~standard': InboundUpdateRouteRequestSchema['~standard'] },
  response: { '~standard': InboundRouteSchema['~standard'] },
})

export const postInboundDeleteRouteHandler = defineHandler({
  json: { '~standard': InboundDeleteRouteRequestSchema['~standard'] },
  response: { '~standard': InboundRouteSchema['~standard'] },
})

export const postInboundSendRawHandler = defineHandler({
  json: { '~standard': InboundSendRawRequestSchema['~standard'] },
  response: { '~standard': InboundSendRawResponseSchema['~standard'] },
})

export const postMctemplatesInfoHandler = defineHandler({
  json: { '~standard': MctemplatesInfoRequestSchema['~standard'] },
  response: { '~standard': MctemplatesInfoResponseSchema['~standard'] },
})

export const postMctemplatesListHandler = defineHandler({
  json: { '~standard': MctemplatesListRequestSchema['~standard'] },
  response: { '~standard': MctemplatesListResponseSchema['~standard'] },
})

export const postMctemplatesRenderHandler = defineHandler({
  json: { '~standard': MctemplatesRenderRequestSchema['~standard'] },
  response: { '~standard': MctemplatesRenderResponseSchema['~standard'] },
})

export const postMctemplatesTimeSeriesHandler = defineHandler({
  json: { '~standard': MctemplatesTimeSeriesRequestSchema['~standard'] },
  response: { '~standard': MctemplatesTimeSeriesResponseSchema['~standard'] },
})

export const postMessagesSendHandler = defineHandler({
  json: { '~standard': MessagesSendRequestSchema['~standard'] },
  response: { '~standard': MessagesSendResponseSchema['~standard'] },
})

export const postMessagesSendTemplateHandler = defineHandler({
  json: { '~standard': MessagesSendTemplateRequestSchema['~standard'] },
  response: { '~standard': MessagesSendResponseSchema['~standard'] },
})

export const postMessagesSendMcTemplateHandler = defineHandler({
  json: { '~standard': MessagesSendMcTemplateRequestSchema['~standard'] },
  response: { '~standard': MessagesSendResponseSchema['~standard'] },
})

export const postMessagesSearchHandler = defineHandler({
  json: { '~standard': MessagesSearchRequestSchema['~standard'] },
  response: { '~standard': MessagesSearchResponseSchema['~standard'] },
})

export const postMessagesSearchTimeSeriesHandler = defineHandler({
  json: { '~standard': MessagesSearchTimeSeriesRequestSchema['~standard'] },
  response: { '~standard': MessagesSearchTimeSeriesResponseSchema['~standard'] },
})

export const postMessagesInfoHandler = defineHandler({
  json: { '~standard': MessagesInfoRequestSchema['~standard'] },
  response: { '~standard': MessagesInfoResponseSchema['~standard'] },
})

export const postMessagesContentHandler = defineHandler({
  json: { '~standard': MessagesContentRequestSchema['~standard'] },
  response: { '~standard': MessagesContentResponseSchema['~standard'] },
})

export const postMessagesParseHandler = defineHandler({
  json: { '~standard': MessagesParseRequestSchema['~standard'] },
  response: { '~standard': MessagesParseResponseSchema['~standard'] },
})

export const postMessagesSendRawHandler = defineHandler({
  json: { '~standard': MessagesSendRawRequestSchema['~standard'] },
  response: { '~standard': MessagesSendResponseSchema['~standard'] },
})

export const postMessagesListScheduledHandler = defineHandler({
  json: { '~standard': MessagesListScheduledRequestSchema['~standard'] },
  response: { '~standard': MessagesListScheduledResponseSchema['~standard'] },
})

export const postMessagesCancelScheduledHandler = defineHandler({
  json: { '~standard': MessagesCancelScheduledRequestSchema['~standard'] },
  response: { '~standard': MessagesScheduledSchema['~standard'] },
})

export const postMessagesRescheduleHandler = defineHandler({
  json: { '~standard': MessagesRescheduleRequestSchema['~standard'] },
  response: { '~standard': MessagesScheduledSchema['~standard'] },
})

export const postMessagesSendSmsHandler = defineHandler({
  json: { '~standard': MessagesSendSmsRequestSchema['~standard'] },
  response: { '~standard': MessagesSendSmsResponseSchema['~standard'] },
})

export const postMetadataListHandler = defineHandler({
  json: { '~standard': MetadataListRequestSchema['~standard'] },
  response: { '~standard': MetadataListResponseSchema['~standard'] },
})

export const postMetadataAddHandler = defineHandler({
  json: { '~standard': MetadataAddRequestSchema['~standard'] },
  response: { '~standard': MetadataResponseDataSchema['~standard'] },
})

export const postMetadataUpdateHandler = defineHandler({
  json: { '~standard': MetadataUpdateRequestSchema['~standard'] },
  response: { '~standard': MetadataResponseDataSchema['~standard'] },
})

export const postMetadataDeleteHandler = defineHandler({
  json: { '~standard': MetadataDeleteRequestSchema['~standard'] },
  response: { '~standard': MetadataResponseDataSchema['~standard'] },
})

export const postRejectsAddHandler = defineHandler({
  json: { '~standard': RejectsAddRequestSchema['~standard'] },
  response: { '~standard': RejectsAddResponseSchema['~standard'] },
})

export const postRejectsAddSmsHandler = defineHandler({
  json: { '~standard': RejectsAddSmsRequestSchema['~standard'] },
  response: { '~standard': RejectsSmsRejectSchema['~standard'] },
})

export const postRejectsListHandler = defineHandler({
  json: { '~standard': RejectsListRequestSchema['~standard'] },
  response: { '~standard': RejectsListResponseSchema['~standard'] },
})

export const postRejectsListSmsHandler = defineHandler({
  json: { '~standard': RejectsListSmsRequestSchema['~standard'] },
  response: { '~standard': RejectsListSmsResponseSchema['~standard'] },
})

export const postRejectsDeleteHandler = defineHandler({
  json: { '~standard': RejectsDeleteRequestSchema['~standard'] },
  response: { '~standard': RejectsDeleteResponseSchema['~standard'] },
})

export const postRejectsDeleteSmsHandler = defineHandler({
  json: { '~standard': RejectsDeleteSmsRequestSchema['~standard'] },
  response: { '~standard': RejectsSmsRejectSchema['~standard'] },
})

export const postSendersListHandler = defineHandler({
  json: { '~standard': SendersListRequestSchema['~standard'] },
  response: { '~standard': SendersListResponseSchema['~standard'] },
})

export const postSendersDomainsHandler = defineHandler({
  json: { '~standard': SendersDomainsRequestSchema['~standard'] },
  response: { '~standard': SendersDomainsResponseSchema['~standard'] },
})

export const postSendersAddDomainHandler = defineHandler({
  json: { '~standard': SendersAddDomainRequestSchema['~standard'] },
  response: { '~standard': SendersSenderDomainSchema['~standard'] },
})

export const postSendersCheckDomainHandler = defineHandler({
  json: { '~standard': SendersCheckDomainRequestSchema['~standard'] },
  response: { '~standard': SendersSenderDomainSchema['~standard'] },
})

export const postSendersVerifyDomainHandler = defineHandler({
  json: { '~standard': SendersVerifyDomainRequestSchema['~standard'] },
  response: { '~standard': SendersVerifyDomainResponseSchema['~standard'] },
})

export const postSendersInfoHandler = defineHandler({
  json: { '~standard': SendersInfoRequestSchema['~standard'] },
  response: { '~standard': SendersInfoResponseSchema['~standard'] },
})

export const postSendersTimeSeriesHandler = defineHandler({
  json: { '~standard': SendersTimeSeriesRequestSchema['~standard'] },
  response: { '~standard': SendersTimeSeriesResponseSchema['~standard'] },
})

export const postSendersDeleteDomainHandler = defineHandler({
  json: { '~standard': SendersDeleteDomainRequestSchema['~standard'] },
  response: { '~standard': SendersSenderDomainSchema['~standard'] },
})

export const postSubaccountsListHandler = defineHandler({
  json: { '~standard': SubaccountsListRequestSchema['~standard'] },
  response: { '~standard': SubaccountsListResponseSchema['~standard'] },
})

export const postSubaccountsAddHandler = defineHandler({
  json: { '~standard': SubaccountsAddRequestSchema['~standard'] },
  response: { '~standard': SubaccountsSubaccountSchema['~standard'] },
})

export const postSubaccountsInfoHandler = defineHandler({
  json: { '~standard': SubaccountsInfoRequestSchema['~standard'] },
  response: { '~standard': SubaccountsInfoResponseSchema['~standard'] },
})

export const postSubaccountsUpdateHandler = defineHandler({
  json: { '~standard': SubaccountsUpdateRequestSchema['~standard'] },
  response: { '~standard': SubaccountsSubaccountSchema['~standard'] },
})

export const postSubaccountsDeleteHandler = defineHandler({
  json: { '~standard': SubaccountsDeleteRequestSchema['~standard'] },
  response: { '~standard': SubaccountsSubaccountSchema['~standard'] },
})

export const postSubaccountsPauseHandler = defineHandler({
  json: { '~standard': SubaccountsPauseRequestSchema['~standard'] },
  response: { '~standard': SubaccountsSubaccountSchema['~standard'] },
})

export const postSubaccountsResumeHandler = defineHandler({
  json: { '~standard': SubaccountsResumeRequestSchema['~standard'] },
  response: { '~standard': SubaccountsSubaccountSchema['~standard'] },
})

export const postTagsListHandler = defineHandler({
  json: { '~standard': TagsListRequestSchema['~standard'] },
  response: { '~standard': TagsListResponseSchema['~standard'] },
})

export const postTagsDeleteHandler = defineHandler({
  json: { '~standard': TagsDeleteRequestSchema['~standard'] },
  response: { '~standard': TagsDeleteResponseSchema['~standard'] },
})

export const postTagsInfoHandler = defineHandler({
  json: { '~standard': TagsInfoRequestSchema['~standard'] },
  response: { '~standard': TagsInfoResponseSchema['~standard'] },
})

export const postTagsTimeSeriesHandler = defineHandler({
  json: { '~standard': TagsTimeSeriesRequestSchema['~standard'] },
  response: { '~standard': TagsTimeSeriesResponseSchema['~standard'] },
})

export const postTagsAllTimeSeriesHandler = defineHandler({
  json: { '~standard': TagsAllTimeSeriesRequestSchema['~standard'] },
  response: { '~standard': TagsAllTimeSeriesResponseSchema['~standard'] },
})

export const postTemplatesAddHandler = defineHandler({
  json: { '~standard': TemplatesAddRequestSchema['~standard'] },
  response: { '~standard': TemplatesTemplateSchema['~standard'] },
})

export const postTemplatesInfoHandler = defineHandler({
  json: { '~standard': TemplatesInfoRequestSchema['~standard'] },
  response: { '~standard': TemplatesTemplateSchema['~standard'] },
})

export const postTemplatesUpdateHandler = defineHandler({
  json: { '~standard': TemplatesUpdateRequestSchema['~standard'] },
  response: { '~standard': TemplatesTemplateSchema['~standard'] },
})

export const postTemplatesPublishHandler = defineHandler({
  json: { '~standard': TemplatesPublishRequestSchema['~standard'] },
  response: { '~standard': TemplatesTemplateSchema['~standard'] },
})

export const postTemplatesDeleteHandler = defineHandler({
  json: { '~standard': TemplatesDeleteRequestSchema['~standard'] },
  response: { '~standard': TemplatesTemplateSchema['~standard'] },
})

export const postTemplatesListHandler = defineHandler({
  json: { '~standard': TemplatesListRequestSchema['~standard'] },
  response: { '~standard': TemplatesListResponseSchema['~standard'] },
})

export const postTemplatesTimeSeriesHandler = defineHandler({
  json: { '~standard': TemplatesTimeSeriesRequestSchema['~standard'] },
  response: { '~standard': TemplatesTimeSeriesResponseSchema['~standard'] },
})

export const postTemplatesRenderHandler = defineHandler({
  json: { '~standard': TemplatesRenderRequestSchema['~standard'] },
  response: { '~standard': TemplatesRenderResponseSchema['~standard'] },
})

export const postUrlsTrackingDomainsHandler = defineHandler({
  json: { '~standard': UrlsTrackingDomainsRequestSchema['~standard'] },
  response: { '~standard': UrlsTrackingDomainsResponseSchema['~standard'] },
})

export const postUrlsAddTrackingDomainHandler = defineHandler({
  json: { '~standard': UrlsAddTrackingDomainRequestSchema['~standard'] },
  response: { '~standard': TrackingDomainSchema['~standard'] },
})

export const postUrlsCheckTrackingDomainHandler = defineHandler({
  json: { '~standard': UrlsCheckTrackingDomainRequestSchema['~standard'] },
  response: { '~standard': TrackingDomainSchema['~standard'] },
})

export const postUrlsDeleteTrackingDomainHandler = defineHandler({
  json: { '~standard': UrlsDeleteTrackingDomainRequestSchema['~standard'] },
  response: { '~standard': TrackingDomainSchema['~standard'] },
})

export const postUsersInfoHandler = defineHandler({
  json: { '~standard': UsersInfoRequestSchema['~standard'] },
  response: { '~standard': UsersInfoResponseSchema['~standard'] },
})

export const postUsersPingHandler = defineHandler({
  json: { '~standard': UsersPingRequestSchema['~standard'] },
  response: { '~standard': UsersPingResponseSchema['~standard'] },
})

export const postUsersPing2Handler = defineHandler({
  json: { '~standard': UsersPing2RequestSchema['~standard'] },
  response: { '~standard': UsersPing2ResponseSchema['~standard'] },
})

export const postUsersSendersHandler = defineHandler({
  json: { '~standard': UsersSendersRequestSchema['~standard'] },
  response: { '~standard': UsersSendersResponseSchema['~standard'] },
})

export const postWebhooksListHandler = defineHandler({
  json: { '~standard': WebhooksListRequestSchema['~standard'] },
  response: { '~standard': WebhooksListResponseSchema['~standard'] },
})

export const postWebhooksAddHandler = defineHandler({
  json: { '~standard': WebhooksAddRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postWebhooksInfoHandler = defineHandler({
  json: { '~standard': WebhooksInfoRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postWebhooksUpdateHandler = defineHandler({
  json: { '~standard': WebhooksUpdateRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postWebhooksDeleteHandler = defineHandler({
  json: { '~standard': WebhooksDeleteRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})
