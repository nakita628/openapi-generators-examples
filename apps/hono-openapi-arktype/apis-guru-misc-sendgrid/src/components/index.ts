import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SendersIdRequestBodySchema = type({
  address: type('string').describe('The physical address of the sender identity.'),
  'address_2?': type('string').describe('Additional sender identity address information.'),
  city: type('string').describe('The city of the sender identity.'),
  country: type('string').describe('The country of the sender identity.'),
  from: type({
    email: type('string').describe(
      'This is where the email will appear to originate from for your recipient',
    ),
    name: type('string').describe(
      'This is the name appended to the from email field. IE - Your name or company name.',
    ),
  }),
  nickname: type('string').describe('A nickname for the sender identity. Not used for sending.'),
  'reply_to?': type({
    email: type('string').describe('This is the email that your recipient will reply to.'),
    'name?': type('string').describe(
      'This is the name appended to the reply to email field. IE - Your name or company name.',
    ),
  }),
  'state?': type('string').describe('The state of the sender identity.'),
  'zip?': type('string').describe('The zipcode of the sender identity.'),
}).configure({ ref: 'senders-id-request-body' })

export type SendersIdRequestBody = typeof SendersIdRequestBodySchema.infer

export const TNESenderIDSchema = type(
  type(
    type({ 'id?': type('number.integer').describe('The unique identifier of the sender.') }),
  ).and(SendersIdRequestBodySchema),
)
  .and(
    type({
      'created_at?': type('number.integer').describe('The time the sender identity was created.'),
      'locked?': type('boolean').describe(
        "A sender identity is locked when it is associated with a campaign in the Draft, Scheduled, or In Progress state. You can't update or delete a locked sender identity.",
      ),
      'updated_at?': type('number.integer').describe(
        'The time the sender identity was last updated.',
      ),
      'verified?': type({
        'reason?': type('string | null').describe(
          'The reason for a verification failure, or null if verification succeeeded or has yet to take place.',
        ),
        'status?': type('boolean').describe(
          'Whether the sender identity has been verified. Only verified sender identities can be used to send email.',
        ),
      }).describe('Only verified sender identities can be used to send email.'),
    }),
  )
  .configure({ ref: 'TNE-senderID' })

export type TNESenderID = typeof TNESenderIDSchema.infer

export const MetadataSchema = type({
  'count?': 'number.integer >= 0',
  'next?': 'string.url',
  'prev?': 'string.url',
  'self?': 'string.url',
}).configure({ ref: '_metadata' })

export type Metadata = typeof MetadataSchema.infer

export const AbbvMessageSchema = type({
  clicks_count: 'number.integer',
  from_email: 'string',
  last_event_time: type('string').describe('iso 8601 format'),
  msg_id: 'string',
  opens_count: 'number.integer',
  status: "'processed' | 'delivered' | 'not_delivered'",
  subject: 'string',
  to_email: 'string',
}).configure({ ref: 'abbv-message' })

export type AbbvMessage = typeof AbbvMessageSchema.infer

export const AbtestSummarySchema = type(
  type({
    duration: type('string').describe('How long the A/B Testing will last'),
    expiration_date: type('string | null').describe('Last day to select an A/B Test Winner'),
    test_percentage: type('number.integer').describe(
      'What percentage of your recipient will be included in your A/B testing',
    ),
    type: type("'subject' | 'content'").describe('What differs between the A/B tests'),
    winner_criteria: type("'open' | 'click' | 'manual'").describe('How the winner will be decided'),
    winner_selected_at: type('string | null').describe('When the winner was selected'),
    winning_template_id: type('string').describe('Winner of the A/B Test'),
  }),
)
  .or('null')
  .configure({ ref: 'abtest_summary' })

export type AbtestSummary = typeof AbtestSummarySchema.infer

export const AdvancedStatsClicksSchema = type({
  'clicks?': type('number.integer').describe(
    'The number of links that were clicked in your emails.',
  ),
  'unique_clicks?': type('number.integer').describe(
    'The number of unique recipients who clicked links in your emails.',
  ),
})
  .describe('The individual events and their stats.')
  .configure({ ref: 'advanced_stats_clicks' })

export type AdvancedStatsClicks = typeof AdvancedStatsClicksSchema.infer

export const AdvancedStatsOpensSchema = type({
  'opens?': type('number.integer').describe(
    'The total number of times your emails were opened by recipients.',
  ),
  'unique_opens?': type('number.integer').describe(
    'The number of unique recipients who opened your emails.',
  ),
})
  .describe('The individual events and their stats.')
  .configure({ ref: 'advanced_stats_opens' })

export type AdvancedStatsOpens = typeof AdvancedStatsOpensSchema.infer

export const AdvancedStatsClicksOpensSchema = type(AdvancedStatsClicksSchema)
  .and(AdvancedStatsOpensSchema)
  .describe('The individual events and their stats.')
  .configure({ ref: 'advanced_stats_clicks_opens' })

export type AdvancedStatsClicksOpens = typeof AdvancedStatsClicksOpensSchema.infer

export const AdvancedStatsMailboxProviderSchema = type(AdvancedStatsClicksOpensSchema)
  .and(
    type({
      'blocks?': type('number.integer').describe(
        'The number of emails that were not allowed to be delivered by ISPs.',
      ),
      'bounces?': type('number.integer').describe(
        'The number of emails that bounced instead of being delivered.',
      ),
      'deferred?': type('number.integer').describe(
        'The number of emails that temporarily could not be delivered.',
      ),
      'delivered?': type('number.integer').describe(
        'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
      ),
      'drops?': type('number.integer').describe(
        'The number of emails that were not delivered due to the recipient email address being on a suppression list.',
      ),
      'processed?': type('number.integer').describe(
        'Requests from your website, application, or mail client via SMTP Relay or the Web API that SendGrid processed.',
      ),
      'requests?': type('number.integer').describe(
        'The number of emails that were requested to be delivered.',
      ),
      'spam_reports?': type('number.integer').describe(
        'The number of recipients who marked your email as spam.',
      ),
    }).describe('The individual events and their stats.'),
  )
  .describe('The individual events and their stats.')
  .configure({ ref: 'advanced_stats_mailbox_provider' })

export type AdvancedStatsMailboxProvider = typeof AdvancedStatsMailboxProviderSchema.infer

export const SegmentStatusResponseSchema = type({
  'error_message?': type('string').describe(
    'Describes any errors that were encountered during query validation',
  ),
  query_validation: type('string').describe(
    'Status of query validation. PENDING, VALID, or INVALID',
  ),
})
  .describe("Segment status indicates whether the segment's contacts will be updated periodically")
  .configure({ ref: 'segment_status_response' })

export type SegmentStatusResponse = typeof SegmentStatusResponseSchema.infer

export const AllSegmentsResponseSchema = type({
  '_metadata?': MetadataSchema,
  contacts_count: type('number.integer').describe(
    'Total number of contacts present in the segment',
  ),
  created_at: type('string').describe('ISO8601 timestamp of when the object was created'),
  id: type('string.uuid')
    .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
    .describe('ID assigned to the segment when created.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the segment.'),
  next_sample_update: type('string').describe(
    'ISO8601 timestamp of when the samples will be next updated',
  ),
  parent_list_ids: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
    ),
  query_version: type('string').describe(
    "If not set, segment contains a query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
  ),
  sample_updated_at: type('string').describe(
    'ISO8601 timestamp of when the samples were last updated',
  ),
  status: SegmentStatusResponseSchema,
  updated_at: type('string').describe('ISO8601 timestamp of when the object was last updated'),
}).configure({ ref: 'all_segments_response' })

export type AllSegmentsResponse = typeof AllSegmentsResponseSchema.infer

export const ApiErrorSchema = type({
  error_id: 'string',
  field: 'string',
  message: 'string',
}).configure({ ref: 'api-error' })

export type ApiError = typeof ApiErrorSchema.infer

export const ApiErrorsSchema = type({ 'errors?': type(ApiErrorSchema).array() }).configure({
  ref: 'api-errors',
})

export type ApiErrors = typeof ApiErrorsSchema.infer

export const ApiKeyNameIdSchema = type({
  'api_key_id?': type('string').describe('The ID of your API Key. '),
  'name?': type('string').describe('The name of your API Key.'),
}).configure({ ref: 'api_key_name_id' })

export type ApiKeyNameId = typeof ApiKeyNameIdSchema.infer

export const ApiKeyNameIdScopesSchema = type(
  type({ 'scopes?': type('string[]').describe('The permissions this API Key has access to.') }),
)
  .and(ApiKeyNameIdSchema)
  .configure({ ref: 'api_key_name_id_scopes' })

export type ApiKeyNameIdScopes = typeof ApiKeyNameIdScopesSchema.infer

export const AuthenticationDomainSchema = type({
  automatic_security: type('boolean').describe(
    'Indicates if this authenticated domain uses automated security.',
  ),
  custom_spf: type('boolean').describe(
    'Indicates whether this authenticated domain uses custom SPF.',
  ),
  default: type('boolean').describe('Indicates if this is the default authenticated domain.'),
  dns: type({
    dkim1: type({
      data: type('string').describe('The DNS record.'),
      host: type('string').describe('The domain that this DNS record was created for.'),
      type: type('string').describe('The type of DNS record.'),
      valid: type('boolean').describe('Indicates if this is a valid DNS record.'),
    }).describe('A DNS record.'),
    dkim2: type({
      data: type('string').describe('The DNS record.'),
      host: type('string').describe('The domain that this DNS record was created for.'),
      type: type('string').describe('The type of DNS record.'),
      valid: type('boolean').describe('Indicates if this is a valid DNS record.'),
    }).describe('A DNS record.'),
    mail_cname: type({
      data: type('string').describe('The CNAME record.'),
      host: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('The domain that this CNAME is created for.'),
      type: type('string').describe('The type of DNS record.'),
      valid: type('boolean').describe('Indicates if this is a valid CNAME.'),
    }).describe('The CNAME for your sending domain that points to sendgrid.net.'),
  }).describe('The DNS records used to authenticate the sending domain.'),
  domain: type('string').describe('The domain to be authenticated.'),
  id: type('number').describe('The ID of the authenticated domain.'),
  ips: type('string[]').describe(
    'The IPs to be included in the custom SPF record for this authenticated domain.',
  ),
  legacy: type('boolean').describe(
    "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
  ),
  subdomain: type('string').describe('The subdomain to use for this authenticated domain.'),
  user_id: type('number').describe('The ID of the user that this domain is associated with.'),
  username: type('string').describe('The username that this domain will be associated with.'),
  valid: type('boolean').describe('Indicates if this is a valid authenticated domain.'),
}).configure({ ref: 'authentication_domain' })

export type AuthenticationDomain = typeof AuthenticationDomainSchema.infer

export const LinkTrackingMetadataSchema = type({
  'count?': type('number').describe(
    'The number of items in the entire list, i.e., across all pages.',
  ),
  'next?': type('string.url').describe(
    "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
  ),
  'prev?': type('string.url').describe(
    "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
  ),
  'self?': type('string.url').describe('The URL of the current page of results.'),
}).configure({ ref: 'link-tracking-metadata' })

export type LinkTrackingMetadata = typeof LinkTrackingMetadataSchema.infer

export const AutomationsLinkStatsResponseSchema = type({
  _metadata: LinkTrackingMetadataSchema,
  results: type(
    type({
      clicks: type('number.integer >= 1').describe('The number of clicks on this particular link.'),
      step_id: type('string.uuid').describe(
        'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
      ),
      url: type('string.url').describe(
        'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
      ),
      'url_location?': type('number.integer >= 0').describe(
        'This is the location of the link clicked in each Automation step. Links are located according to their position within the message; the topmost link has index `0`.',
      ),
    }),
  )
    .array()
    .describe(''),
  total_clicks: 'number.integer',
}).configure({ ref: 'automations-link-stats-response' })

export type AutomationsLinkStatsResponse = typeof AutomationsLinkStatsResponseSchema.infer

export const Metadata2Schema = type({
  'count?': type('number').describe(
    'The number of items in the entire list, i.e., across all pages.',
  ),
  'next?': type('string.url').describe(
    "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
  ),
  'prev?': type('string.url').describe(
    "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
  ),
  'self?': type('string.url').describe('The URL of the current page of results.'),
}).configure({ ref: 'metadata' })

export type Metadata2 = typeof Metadata2Schema.infer

export const MetricsSchema = type({
  bounce_drops: 'number.integer',
  bounces: 'number.integer',
  clicks: 'number.integer',
  delivered: 'number.integer',
  invalid_emails: 'number.integer',
  opens: 'number.integer',
  requests: 'number.integer',
  spam_report_drops: 'number.integer',
  spam_reports: 'number.integer',
  unique_clicks: 'number.integer',
  unique_opens: 'number.integer',
  unsubscribes: 'number.integer',
}).configure({ ref: 'metrics' })

export type Metrics = typeof MetricsSchema.infer

export const AutomationsResponseSchema = type({
  '_metadata?': Metadata2Schema,
  results: type(
    type({
      aggregation: type('string').describe(
        'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
      ),
      id: type('string.uuid').describe(
        'This is the ID of the Automation you are requesting stats for.',
      ),
      'stats?': MetricsSchema,
      step_id: type('string').describe(
        'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
      ),
    }),
  ).array(),
}).configure({ ref: 'automations-response' })

export type AutomationsResponse = typeof AutomationsResponseSchema.infer

export const BlocksResponseSchema = type(
  type({
    created: type('number.integer').describe(
      'A Unix timestamp indicating when the email address was added to the blocks list.',
    ),
    email: type('string.email').describe('The email address that was added to the block list.'),
    reason: type('string').describe('An explanation for the reason of the block.'),
    status: type('string').describe('The status of the block.'),
  }),
)
  .array()
  .configure({ ref: 'blocks-response' })

export type BlocksResponse = typeof BlocksResponseSchema.infer

export const BounceResponseSchema = type({
  'created?': type('number').describe(
    'The unix timestamp for when the bounce record was created at SendGrid.',
  ),
  'email?': type('string.email').describe('The email address that was added to the bounce list.'),
  'reason?': type('string').describe(
    'The reason for the bounce. This typically will be a bounce code, an enhanced code, and a description.',
  ),
  'status?': type('string').describe('Enhanced SMTP bounce response'),
}).configure({ ref: 'bounce_response' })

export type BounceResponse = typeof BounceResponseSchema.infer

export const CampaignRequestSchema = type({
  'categories?': type('string[] | null').describe(
    'The categories you would like associated to this campaign.',
  ),
  'custom_unsubscribe_url?': type('string | null').describe(
    'This is the url of the custom unsubscribe page that you provide for customers to unsubscribe from your suppression groups.',
  ),
  'editor?': type("'code' | 'design'").describe('The editor used in the UI.'),
  'html_content?': type('string | null').describe('The HTML of your marketing email.'),
  'ip_pool?': type('string | null').describe(
    'The pool of IPs that you would like to send this email from.',
  ),
  'list_ids?': type('number.integer[] | null').describe(
    'The IDs of the lists you are sending this campaign to. You can have both segment IDs and list IDs',
  ),
  'plain_content?': type('string | null').describe('The plain text content of your emails.'),
  'segment_ids?': type('number.integer[] | null').describe(
    'The segment IDs that you are sending this list to. You can have both segment IDs and list IDs. Segments are limited to 10 segment IDs.',
  ),
  'sender_id?': type('number.integer | null').describe(
    'The ID of the "sender" identity that you have created. Your recipients will see this as the "from" on your marketing emails.',
  ),
  'subject?': type('string | null').describe(
    'The subject of your campaign that your recipients will see.',
  ),
  'suppression_group_id?': type('number.integer | null').describe(
    'The suppression group that this marketing email belongs to, allowing recipients to opt-out of emails of this type.',
  ),
  title: type('string').describe(
    'The display title of your campaign. This will be viewable by you in the Marketing Campaigns UI.',
  ),
}).configure({ ref: 'campaign_request' })

export type CampaignRequest = typeof CampaignRequestSchema.infer

export const CampaignResponseSchema = type(CampaignRequestSchema)
  .and(
    type({
      'id?': 'number.integer',
      status: type('string').describe('The status of your campaign.'),
    }),
  )
  .configure({ ref: 'campaign_response' })

export type CampaignResponse = typeof CampaignResponseSchema.infer

export const CategoryStatsSchema = type({
  date: type('string').describe('The date the statistics were gathered.'),
  'stats?': type(
    type({
      'metrics?': type({
        blocks: type('number.integer').describe(
          'The number of emails that were not allowed to be delivered by ISPs.',
        ),
        bounce_drops: type('number.integer').describe(
          'The number of emails that were dropped because of a bounce.',
        ),
        bounces: type('number.integer').describe(
          'The number of emails that bounced instead of being delivered.',
        ),
        clicks: type('number.integer').describe('The number of links that were clicked.'),
        deferred: type('number.integer').describe(
          'The number of emails that temporarily could not be delivered.',
        ),
        delivered: type('number.integer').describe(
          'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
        ),
        invalid_emails: type('number.integer').describe(
          'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
        ),
        opens: type('number.integer').describe(
          'The total number of times your emails were opened by recipients.',
        ),
        processed: type('number.integer').describe(
          'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
        ),
        requests: type('number.integer').describe(
          'The number of emails that were requested to be delivered.',
        ),
        spam_report_drops: type('number.integer').describe(
          'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
        ),
        spam_reports: type('number.integer').describe(
          'The number of recipients who marked your email as spam.',
        ),
        unique_clicks: type('number.integer').describe(
          'The number of unique recipients who clicked links in your emails.',
        ),
        unique_opens: type('number.integer').describe(
          'The number of unique recipients who opened your emails.',
        ),
        unsubscribe_drops: type('number.integer').describe(
          'The number of emails dropped due to a recipient unsubscribing from your emails.',
        ),
        unsubscribes: type('number.integer').describe(
          'The number of recipients who unsubscribed from your emails.',
        ),
      }),
      'name?': type('string').describe('The name of the category.'),
      type: type('string').describe('How you are segmenting your statistics.'),
    }),
  ).array(),
}).configure({ ref: 'category_stats' })

export type CategoryStats = typeof CategoryStatsSchema.infer

export const CcBccEmailObjectSchema = type({
  email: type('string.email').describe("The intended recipient's email address."),
  'name?': type('string').describe("The intended recipient's name."),
}).configure({ ref: 'cc_bcc_email_object' })

export type CcBccEmailObject = typeof CcBccEmailObjectSchema.infer

export const ClickTrackingSchema = type({
  enable_text: type('boolean').describe(
    'Indicates if click tracking is enabled for plain text emails.',
  ),
  enabled: type('boolean').describe('Indicates if click tracking is enabled or disabled.'),
}).configure({ ref: 'click-tracking' })

export type ClickTracking = typeof ClickTrackingSchema.infer

export const SelfmetadataSchema = type({
  'self?': type('string').describe('A link to this object.'),
}).configure({ ref: 'selfmetadata' })

export type Selfmetadata = typeof SelfmetadataSchema.infer

export const CustomFieldsByNameSchema = type({}).configure({ ref: 'custom-fields-by-name' })

export type CustomFieldsByName = typeof CustomFieldsByNameSchema.infer

export const ContactDetailsSchema = type({
  '_metadata?': SelfmetadataSchema,
  'address_line_1?': 'string',
  'address_line_2?': 'string',
  'alternate_emails?': 'string[]',
  'city?': 'string',
  'country?': 'string',
  created_at: type('string').describe('The ISO8601 timestamp when the contact was created.'),
  'custom_fields?': CustomFieldsByNameSchema,
  'email?': 'string',
  'first_name?': 'string',
  id: 'string',
  'last_name?': 'string',
  list_ids: 'string[]',
  'postal_code?': 'string',
  'state_province_region?': 'string',
  updated_at: type('string').describe('The ISO8601 timestamp when the contact was updated.'),
}).configure({ ref: 'contact-details' })

export type ContactDetails = typeof ContactDetailsSchema.infer

export const ContactDetails2Schema = type({
  '_metadata?': SelfmetadataSchema,
  'address_line_1?': 'string',
  'address_line_2?': 'string',
  'alternate_emails?': 'string.email[] | null',
  'city?': 'string',
  'country?': 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'custom_fields?': type({}),
  'email?': 'string.email',
  'facebook?': 'string',
  'first_name?': 'string',
  id: type('string.uuid').narrow(
    (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
  ),
  'last_name?': 'string',
  'line?': 'string',
  list_ids: 'string.uuid[]',
  'phone_number?': 'string',
  'postal_code?': 'string',
  'segment_ids?': 'string.uuid[]',
  'state_province_region?': 'string',
  'unique_name?': 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'whatsapp?': 'string',
}).configure({ ref: 'contact-details2' })

export type ContactDetails2 = typeof ContactDetails2Schema.infer

export const ContactDetails3Schema = type({
  '_metadata?': SelfmetadataSchema,
  'address_line_1?': 'string',
  'address_line_2?': 'string',
  'alternate_emails?': 'string[]',
  'city?': 'string',
  'country?': 'string',
  created_at: 'string',
  'custom_fields?': type({}),
  'email?': 'string',
  'facebook?': 'string',
  'first_name?': 'string',
  id: 'string',
  'last_name?': 'string',
  'line?': 'string',
  list_ids: 'string[]',
  'phone_number?': 'string',
  'postal_code?': 'string',
  segment_ids: 'string[]',
  'state_province_region?': 'string',
  'unique_name?': 'string',
  updated_at: 'string',
  'whatsapp?': 'string',
}).configure({ ref: 'contact-details3' })

export type ContactDetails3 = typeof ContactDetails3Schema.infer

export const ContactExportSchema = type({
  '_metadata?': Metadata2Schema,
  'completed_at?': type('string').describe('The ISO8601 timestamp when the export was completed.'),
  'contact_count?': type('number.integer').describe('The total number of exported contacts.'),
  created_at: type('string').describe('The ISO8601 timestamp when the export was begun.'),
  expires_at: type('string').describe(
    'The ISO8601 timestamp when the exported file on S3 will expire.',
  ),
  id: 'string',
  'message?': type('string').describe('A human readable message if the status is `failure`.'),
  status: type("'pending' | 'ready' | 'failure'").describe(
    "The export job's status. Allowed values: `pending`, `ready`, or `failure`.",
  ),
  updated_at: type('string').describe('The ISO8601 timestamp when the export was updated.'),
  'urls?': type('string[]').describe(
    'One or more download URLs for the contact file if the status is `ready`.',
  ),
}).configure({ ref: 'contact-export' })

export type ContactExport = typeof ContactExportSchema.infer

export const ContactImportSchema = type({
  'finished_at?': type('string').describe('The ISO8601 timestamp when the job was finished.'),
  'id?': type('string').describe('The job ID.'),
  'job_type?': type('string').describe('The job type. Allowed values: `upsert`, or `delete`.'),
  'results?': type({
    'created_count?': type('number').describe('Created contact count from the import.'),
    'deleted_count?': type('number').describe('Count of deleted contacts that resulted in error.'),
    'errored_count?': type('number').describe('Count of imported contacts that resulted in error.'),
    'errors_url?': type('string').describe(
      'The download URL of the file which provides information about any errors.',
    ),
    'requested_count?': type('number').describe('Requested contact count from the import.'),
    'updated_count?': type('number').describe('Updated contact count from the import.'),
  }).describe('Result map of the import job.'),
  'started_at?': type('string').describe('The ISO8601 timestamp when the job was created.'),
  'status?': type('string').describe(
    'The job state. Allowed values: `pending`, `completed`, `errored`, or `failed`.',
  ),
}).configure({ ref: 'contact-import' })

export type ContactImport = typeof ContactImportSchema.infer

export const CustomFieldsByIdSchema = type({}).configure({ ref: 'custom-fields-by-id' })

export type CustomFieldsById = typeof CustomFieldsByIdSchema.infer

export const ContactRequestSchema = type({
  'address_line_1?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The first line of the address.'),
  'address_line_2?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('An optional second line for the address.'),
  'alternate_emails?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 5'))
    .describe('Additional emails associated with the contact.'),
  'city?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe("The contact's city."),
  'country?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe("The contact's country. Can be a full name or an abbreviation."),
  'custom_fields?': CustomFieldsByIdSchema,
  email: type('string')
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe("The contact's primary email. This is required to be a valid email."),
  'first_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe("The contact's personal name."),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe("The contact's family name."),
  'postal_code?': type('string').describe("The contact's ZIP code or other postal code."),
  'state_province_region?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe("The contact's state, province, or region."),
}).configure({ ref: 'contact-request' })

export type ContactRequest = typeof ContactRequestSchema.infer

export const ContactSummarySchema = type({
  '_metadata?': SelfmetadataSchema,
  created_at: type('number').describe('Unix Epoch Timestamp.'),
  'email?': type('string').describe('Primary email address.'),
  'first_name?': 'string',
  id: type('string').describe('Contact UUID.'),
  'last_name?': 'string',
  list_ids: type('string[]').describe('List UUID linked with this contact.'),
  updated_at: type('number').describe('Unix Epoch Timestamp.'),
}).configure({ ref: 'contact-summary' })

export type ContactSummary = typeof ContactSummarySchema.infer

export const ContactResponseSchema = type({
  address_line_1: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('First line of address of the contact. This is a reserved field.'),
  address_line_2: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('Second line of address of the contact. This is a reserved field.'),
  alternate_emails: type(
    type(
      type('string.email')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Alternate emails of the contact. This is a reserved field.'),
  city: type('string')
    .and(/^[a-zA-Z\u0080-\u024F\s\/\-\)\(\`\.\"\']+$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('City associated with the contact. This is a reserved field.'),
  country: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('Country associated with the address of the contact. This is a reserved field.'),
  custom_fields: type({
    '?': 'string',
    'custom_field_name1?': type('string').narrow(
      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
    ),
    'custom_field_name2?': type('string').narrow(
      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
    ),
  })
    .narrow((data) => Object.keys(data).length >= 0)
    .describe(
      'The user may choose to create up to 120 custom fields or none at all. This is not a reserved field.',
    ),
  email: type('string.email')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe('Email of the contact. This is a reserved field.'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('First name of the contact. This is a reserved field.'),
  id: type('string.uuid')
    .and(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe('ID assigned to a contact when added to the system.'),
  last_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Last name of the contact. This is a reserved field.'),
  'list_ids?': type('string.uuid[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('IDs of all lists the contact is part of'),
  postal_code: type('number.integer').describe(
    'Zipcode associated with the address of the contact. This is a reserved field.',
  ),
  'segment_ids?': type('string.uuid[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('IDs of all segments the contact is part of'),
  state_province_region: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('State associated with the contact. This is a reserved field.'),
}).configure({ ref: 'contact_response' })

export type ContactResponse = typeof ContactResponseSchema.infer

export const ContactdbCustomFieldSchema = type({
  'name?': type('string').describe('The name of the field'),
  'type?': type("'date' | 'text' | 'number'").describe('The type of the field.'),
}).configure({ ref: 'contactdb_custom_field' })

export type ContactdbCustomField = typeof ContactdbCustomFieldSchema.infer

export const ContactdbCustomFieldWithIdSchema = type(ContactdbCustomFieldSchema)
  .and(type({ 'id?': type('number').describe('The ID of the custom field.') }))
  .configure({ ref: 'contactdb_custom_field_with_id' })

export type ContactdbCustomFieldWithId = typeof ContactdbCustomFieldWithIdSchema.infer

export const ContactdbCustomFieldWithIdValueSchema = type(ContactdbCustomFieldWithIdSchema)
  .and(
    type({
      'value?': type('string | null').describe("The value of this recipient's custom field"),
    }),
  )
  .configure({ ref: 'contactdb_custom_field_with_id_value' })

export type ContactdbCustomFieldWithIdValue = typeof ContactdbCustomFieldWithIdValueSchema.infer

export const ContactdbListSchema = type({
  id: type('number.integer').describe('The reference ID of your list.'),
  name: type('string').describe(
    'The name of your list. Must be unique against all other list and segment names.',
  ),
  recipient_count: type('number.integer').describe(
    'The count of recipients currently in the list.',
  ),
}).configure({ ref: 'contactdb_list' })

export type ContactdbList = typeof ContactdbListSchema.infer

export const ContactdbRecipientSchema = type({
  'recipients?': type(
    type({
      'created_at?': type('number').describe(
        'The time this record was created in your contactdb, in unixtime.',
      ),
      'custom_fields?': type(ContactdbCustomFieldWithIdValueSchema)
        .array()
        .describe('The custom fields assigned to this recipient and their values.'),
      email: type('string.email').describe(
        'The email address of this recipient. This is a default custom field that SendGrid provides.',
      ),
      'first_name?': type('string | null').describe(
        'The first name of this recipient. This is a default custom field that SendGrid provides.',
      ),
      'id?': type('string').describe('The ID of this recipient.'),
      'last_clicked?': type('number | null').describe(
        'The last time this recipient clicked a link from one of your campaigns, in unixtime.',
      ),
      'last_emailed?': type('number | null').describe(
        'The last time this user was emailed by one of your campaigns, in unixtime.',
      ),
      'last_name?': type('string | null').describe('The last name of the recipient.'),
      'last_opened?': type('number | null').describe(
        'The last time this recipient opened an email from you, in unixtime.',
      ),
      'updated_at?': type('number').describe("The last update date for this recipient's record."),
    }),
  ).array(),
}).configure({ ref: 'contactdb_recipient' })

export type ContactdbRecipient = typeof ContactdbRecipientSchema.infer

export const ContactdbRecipientCountSchema = type({
  recipient_count: type('number').describe('The count of recipients.'),
}).configure({ ref: 'contactdb_recipient_count' })

export type ContactdbRecipientCount = typeof ContactdbRecipientCountSchema.infer

export const ContactdbRecipientResponseSchema = type({
  error_count: type('number').describe('The number of errors found while adding recipients.'),
  'error_indices?': type('number[]').describe(
    'The indices of the recipient(s) sent that caused the error. ',
  ),
  'errors?': type(type({ 'error_indices?': 'number[]', 'message?': 'string' })).array(),
  new_count: type('number').describe('The count of new recipients added to the contactdb.'),
  persisted_recipients: type('string[]').describe(
    'The recipient IDs of the recipients that already existed from this request.',
  ),
  updated_count: type('number').describe('The recipients who were updated from this request.'),
}).configure({ ref: 'contactdb_recipient_response' })

export type ContactdbRecipientResponse = typeof ContactdbRecipientResponseSchema.infer

export const ContactdbSegmentsConditionsSchema = type({
  'and_or?': "'and' | 'or' | ''",
  field: 'string',
  operator: "'eq' | 'ne' | 'lt' | 'gt' | 'contains'",
  value: 'string',
}).configure({ ref: 'contactdb_segments_conditions' })

export type ContactdbSegmentsConditions = typeof ContactdbSegmentsConditionsSchema.infer

export const ContactdbSegmentsSchema = type({
  conditions: type(ContactdbSegmentsConditionsSchema)
    .array()
    .describe('The conditions for a recipient to be included in this segment.'),
  'list_id?': type('number.integer').describe(
    'The list id from which to make this segment. Not including this ID will mean your segment is created from the main contactdb rather than a list.',
  ),
  name: type('string').describe('The name of this segment.'),
  'recipient_count?': type('number').describe(
    'The count of recipients in this list. This is not included on creation of segments.',
  ),
}).configure({ ref: 'contactdb_segments' })

export type ContactdbSegments = typeof ContactdbSegmentsSchema.infer

export const ContactdbSegmentsWithIdSchema = type(
  type({ id: type('number').describe('The ID of the segment.') }),
)
  .and(ContactdbSegmentsSchema)
  .configure({ ref: 'contactdb_segments_with_id' })

export type ContactdbSegmentsWithId = typeof ContactdbSegmentsWithIdSchema.infer

export const ContactsSchema = type({
  'address?': 'string',
  'address2?': type({}),
  'city?': 'string',
  'company?': 'string',
  'country?': 'string',
  'email?': 'string',
  'first_name?': 'string',
  'last_name?': 'string',
  'phone?': 'string',
  'state?': 'string',
  'zip?': 'string',
}).configure({ ref: 'contacts' })

export type Contacts = typeof ContactsSchema.infer

export const CreateIntegrationRequestSchema = type({
  'completed_integration?': type('boolean').describe('Indicates if the integration is complete.'),
  enabled: type('boolean').describe('Indicates if the integration is enabled.'),
  entity_id: type('string').describe(
    'An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI.',
  ),
  name: type('string').describe(
    'The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid)',
  ),
  signin_url: type('string').describe(
    'The IdP\'s SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI.',
  ),
  signout_url: type('string').describe(
    'This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out.',
  ),
}).configure({ ref: 'create-integration-request' })

export type CreateIntegrationRequest = typeof CreateIntegrationRequestSchema.infer

export const CredentialsSchema = type({
  'permissions?': type({ 'api?': 'string', 'mail?': 'string', 'web?': 'string' }),
  'username?': 'string',
}).configure({ ref: 'credentials' })

export type Credentials = typeof CredentialsSchema.infer

export const CustomFieldDefinitionsResponseSchema = type({
  field_type: "'Text' | 'Number' | 'Date'",
  id: 'string',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
}).configure({ ref: 'custom_field_definitions_response' })

export type CustomFieldDefinitionsResponse = typeof CustomFieldDefinitionsResponseSchema.infer

export const DesignDuplicateInputSchema = type({
  'editor?': type("'code' | 'design'").describe('The editor used in the UI.'),
  'name?': type('string').describe('The name of the new design.'),
}).configure({ ref: 'design-duplicate-input' })

export type DesignDuplicateInput = typeof DesignDuplicateInputSchema.infer

export const DesignCommonFieldsSchema = type(DesignDuplicateInputSchema)
  .and(
    type({
      'categories?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('The list of categories applied to the design'),
      'generate_plain_content?': type('boolean').describe(
        'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('Subject of the Design.'),
    }),
  )
  .configure({ ref: 'design-common-fields' })

export type DesignCommonFields = typeof DesignCommonFieldsSchema.infer

export const DesignInputSchema = type(
  type(DesignDuplicateInputSchema).and(DesignCommonFieldsSchema),
)
  .and(
    type({
      html_content: type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
        )
        .describe('The HTML content of the Design.'),
      'plain_content?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
        )
        .describe('Plain text content of the Design.'),
    }),
  )
  .configure({ ref: 'design-input' })

export type DesignInput = typeof DesignInputSchema.infer

export const DesignOutputSummarySchema = type(
  type(
    type({
      'created_at?': type('string').describe('Datetime that Design was created.'),
      'id?': type('string.uuid').describe('ID of the Design.'),
      'thumbnail_url?': type('string').describe(
        "A Thumbnail preview of the template's html content.",
      ),
      'updated_at?': type('string').describe('Datetime that Design was last updated.'),
    }),
  ).and(DesignDuplicateInputSchema),
)
  .and(DesignCommonFieldsSchema)
  .configure({ ref: 'design-output-summary' })

export type DesignOutputSummary = typeof DesignOutputSummarySchema.infer

export const DesignOutputSchema = type(DesignOutputSummarySchema)
  .and(DesignInputSchema)
  .configure({ ref: 'design-output' })

export type DesignOutput = typeof DesignOutputSchema.infer

export const DomainAuthentication200ResponseSchema = type(
  type(AuthenticationDomainSchema).and(
    type({
      'last_validation_attempt_at?': type('number.integer').describe(
        'A Unix epoch timestamp representing the last time of a validation attempt.',
      ),
      'subusers?': type(
        type({
          'user_id?': type('number.integer').describe(
            'The ID of the subuser that this authenticated domain will be associated with.',
          ),
          'username?': type('string').describe(
            'The username of the subuser that this authenticated domain is associated with.',
          ),
        }),
      ).array(),
    }),
  ),
)
  .array()
  .configure({ ref: 'domain-authentication-200-response' })

export type DomainAuthentication200Response = typeof DomainAuthentication200ResponseSchema.infer

export const DomainAuthenticationDomainSpfSchema = type({
  automatic_security: type('boolean').describe(
    'Indicates if this authenticated domain uses automated security.',
  ),
  custom_spf: type('boolean').describe('Indicates if this authenticated domain uses custom SPF.'),
  default: type('boolean').describe('Indicates if this is the default domain.'),
  dns: type({
    dkim: type({
      data: type('string').describe('The DKIM record.'),
      host: type('string').describe('The DNS labels for the DKIM signature.'),
      type: type('string').describe('The type of data in the DKIM record.'),
      valid: type('boolean').describe('Indicates if the DKIM record is valid.'),
    }).describe('The DKIM record for messages sent using this authenticated domain.'),
    domain_spf: type({
      data: type('string').describe('The SPF record.'),
      host: type('string').describe(
        'The root domain that this SPF record will be used to authenticate.',
      ),
      type: type('string').describe('The type of data in the SPF record.'),
      valid: type('boolean').describe('Indicates if the SPF record is valid.'),
    }).describe('The SPF record for the root domain.'),
    mail_server: type({
      data: type('string').describe(
        'The mail server responsible for accepting messages from the sending domain.',
      ),
      host: type('string').describe('The domain sending the messages.'),
      type: type('string').describe('They type of DNS record.'),
      valid: type('boolean').describe('Indicates if this is a valid DNS record.'),
    }).describe(
      'Designates which mail server is responsible for accepting messages from a domain.',
    ),
    subdomain_spf: type({
      data: type('string').describe('The SPF record.'),
      host: type('string').describe(
        'The domain that this SPF record will be used to authenticate.',
      ),
      type: type('string').describe('The type of data in the SPF record.'),
      valid: type('boolean').describe('Indicates if this is a valid SPF record.'),
    }).describe('The SPF record for the subdomain used to create this authenticated domain.'),
  }).describe('The DNS records for this authenticated domain.'),
  domain: type('string').describe('The domain authenticated.'),
  id: type('number.integer').describe('The ID of the authenticated domain.'),
  ips: type('unknown[]').describe(
    'The IP addresses that are included in the SPF record for this authenticated domain.',
  ),
  legacy: type('boolean').describe(
    "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
  ),
  'subdomain?': type('string').describe(
    'The subdomain that was used to create this authenticated domain.',
  ),
  user_id: type('number.integer').describe(
    'The user_id of the account that this authenticated domain is associated with.',
  ),
  username: type('string').describe(
    'The username of the account that this authenticated domain is associated with.',
  ),
  valid: type('boolean').describe('Indicates if this is a valid authenticated domain .'),
}).configure({ ref: 'domain_authentication_domain_spf' })

export type DomainAuthenticationDomainSpf = typeof DomainAuthenticationDomainSpfSchema.infer

export const EmailActivityResponseCommonFieldsSchema = type({
  'from_email?': type('string.email').describe(
    "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
  ),
  'msg_id?': type('string').describe(
    'A unique ID assigned to the message. This ID can be used to retrieve activity data for the specific message.',
  ),
  'status?': type("'processed' | 'delivered' | 'not delivered'").describe("The message's status."),
  'subject?': type('string').describe("The email's subject line."),
  'to_email?': type('string.email').describe("The intended recipient's email address."),
}).configure({ ref: 'email-activity-response-common-fields' })

export type EmailActivityResponseCommonFields = typeof EmailActivityResponseCommonFieldsSchema.infer

export const EnforcedTlsRequestResponseSchema = type({
  'require_tls?': type('boolean').describe(
    'Indicates if you want to require your recipients to support TLS. ',
  ),
  'require_valid_cert?': type('boolean').describe(
    'Indicates if you want to require your recipients to have a valid certificate.',
  ),
}).configure({ ref: 'enforced-tls-request-response' })

export type EnforcedTlsRequestResponse = typeof EnforcedTlsRequestResponseSchema.infer

export const ErrorSchema = type({
  'error_id?': 'string',
  'field?': 'string',
  message: 'string',
  'parameter?': 'string',
}).configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const ErrorsSchema = type({
  errors: type(
    type({
      'field?': 'string | null',
      message: type('string | null').describe(
        'A description of what is wrong with the field passed in the request.',
      ),
      parameter: type('string').describe('The parameter in the request body that is incorrect.'),
    }),
  ).array(),
})
  .describe('If the request is incorrect, an array of errors will be returned.')
  .configure({ ref: 'errors' })

export type Errors = typeof ErrorsSchema.infer

export const ErrorsSegV2Schema = type({
  errors: type(
    type({
      field: type('string').describe('the field in the request body that is incorrect'),
      message: type('string').describe(
        'a description of what is specifically wrong with the field passed in the request',
      ),
    }),
  ).array(),
})
  .describe('If the request is incorrect, an array of errors will be returned.')
  .configure({ ref: 'errors-seg-v2' })

export type ErrorsSegV2 = typeof ErrorsSegV2Schema.infer

export const EventWebhookResponseSchema = type({
  bounce: type('boolean').describe('Receiving server could not or would not accept message.'),
  click: type('boolean').describe(
    'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
  ),
  deferred: type('boolean').describe("Recipient's email server temporarily rejected message."),
  delivered: type('boolean').describe(
    'Message has been successfully delivered to the receiving server.',
  ),
  dropped: type('boolean').describe(
    'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
  ),
  enabled: type('boolean').describe('Indicates if the event webhook is enabled.'),
  group_resubscribe: type('boolean').describe(
    'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  ),
  group_unsubscribe: type('boolean').describe(
    'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  ),
  'oauth_client_id?': type('string').describe(
    'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token.',
  ),
  'oauth_token_url?': type('string').describe(
    'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.',
  ),
  open: type('boolean').describe(
    'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
  ),
  processed: type('boolean').describe('Message has been received and is ready to be delivered.'),
  spam_report: type('boolean').describe('Recipient marked a message as spam.'),
  unsubscribe: type('boolean').describe(
    "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
  ),
  url: type('string').describe('The URL that you want the event webhook to POST to.'),
}).configure({ ref: 'event-webhook-response' })

export type EventWebhookResponse = typeof EventWebhookResponseSchema.infer

export const EventWebhookUpdateOauthRequestSchema = type({
  bounce: type('boolean').describe('Receiving server could not or would not accept message.'),
  click: type('boolean').describe(
    'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
  ),
  deferred: type('boolean').describe("Recipient's email server temporarily rejected message."),
  delivered: type('boolean').describe(
    'Message has been successfully delivered to the receiving server.',
  ),
  dropped: type('boolean').describe(
    'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
  ),
  enabled: type('boolean').describe('Indicates if the event webhook is enabled.'),
  group_resubscribe: type('boolean').describe(
    'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  ),
  group_unsubscribe: type('boolean').describe(
    'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  ),
  'oauth_client_id?': type('string').describe(
    'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
  ),
  'oauth_client_secret?': type('string').describe(
    'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
  ),
  'oauth_token_url?': type('string').describe(
    'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
  ),
  open: type('boolean').describe(
    'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
  ),
  processed: type('boolean').describe('Message has been received and is ready to be delivered.'),
  spam_report: type('boolean').describe('Recipient marked a message as spam.'),
  unsubscribe: type('boolean').describe(
    "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
  ),
  url: type('string').describe('The URL that you want the event webhook to POST to.'),
}).configure({ ref: 'event-webhook-update-oauth-request' })

export type EventWebhookUpdateOauthRequest = typeof EventWebhookUpdateOauthRequestSchema.infer

export const FromEmailObjectSchema = type({
  email: type('string.email').describe(
    "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
  ),
  'name?': type('string').describe('A name or title associated with the sending email address.'),
}).configure({ ref: 'from_email_object' })

export type FromEmailObject = typeof FromEmailObjectSchema.infer

export const SegmentSummarySchema = type({
  contacts_count: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO8601 of created timestamp\n'),
  id: type('string.uuid').narrow(
    (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'next_sample_update?': type('string').describe(
    'ISO8601 string that is equal to `sample_updated_at` plus an internally calculated offset that depends on how often contacts enter or exit segments as the scheduled pipeline updates the samples.',
  ),
  'parent_list_id?': type('string.uuid')
    .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
    .describe(
      'The id of the list if this segment is a child of a list.  This implies the query `AND CONTAINS(list_ids, ${parent_list_id})`',
    ),
  sample_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO8601 timestamp the sample was last updated'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO8601 timestamp the object was last updated'),
}).configure({ ref: 'segment_summary' })

export type SegmentSummary = typeof SegmentSummarySchema.infer

export const SegmentWriteV2Schema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the segment.'),
  'parent_list_ids?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
    ),
  query_dsl: type('string').describe(
    'SQL query which will filter contacts based on the conditions provided',
  ),
}).configure({ ref: 'segment_write_v2' })

export type SegmentWriteV2 = typeof SegmentWriteV2Schema.infer

export const FullSegmentSchema = type(
  type(SegmentSummarySchema).and(
    type({
      contacts_sample: type(ContactResponseSchema).array(),
      'query_json?': type({}).describe('AST representation of the query DSL'),
    }),
  ),
)
  .and(SegmentWriteV2Schema)
  .configure({ ref: 'full-segment' })

export type FullSegment = typeof FullSegmentSchema.infer

export const GlobalEmptyRequestSchema = type('unknown | null').configure({
  ref: 'global_empty_request',
})

export type GlobalEmptyRequest = typeof GlobalEmptyRequestSchema.infer

export const GlobalErrorResponseSchemaSchema = type({
  'errors?': type(
    type({
      'field?': type('string | null').describe('the field that generated the error'),
      'help?': type({}).describe('helper text or docs for troubleshooting'),
      message: type('string').describe('the error message'),
    }),
  ).array(),
  'id?': 'string',
}).configure({ ref: 'global_error_response_schema' })

export type GlobalErrorResponseSchema = typeof GlobalErrorResponseSchemaSchema.infer

export const GlobalIdSchema = type('number.integer').configure({ ref: 'global_id' })

export type GlobalId = typeof GlobalIdSchema.infer

export const GoogleAnalyticsSettingsSchema = type({
  'enabled?': type('boolean').describe('Indicates if Google Analytics is enabled.'),
  'utm_campaign?': type('string').describe('The name of the campaign.'),
  'utm_content?': type('string').describe('Used to differentiate ads'),
  'utm_medium?': type('string').describe('Name of the marketing medium (e.g. "Email").'),
  'utm_source?': type('string').describe('Name of the referrer source. '),
  'utm_term?': type('string').describe('Any paid keywords.'),
}).configure({ ref: 'google_analytics_settings' })

export type GoogleAnalyticsSettings = typeof GoogleAnalyticsSettingsSchema.infer

export const InvalidEmailSchema = type({
  'created?': type('number.integer').describe(
    'A Unix timestamp indicating when the email address was added to the invalid emails list.',
  ),
  'email?': type('string.email').describe('The email address that was marked as invalid.'),
  'reason?': type('string').describe('The reason that the email address was marked as invalid.'),
}).configure({ ref: 'invalid-email' })

export type InvalidEmail = typeof InvalidEmailSchema.infer

export const IpAccessResponseSchema = type({
  'result?': type(
    type({
      'created_at?': type('number.integer').describe(
        'A Unix timestamp indicating when the IP was added to the allow list.',
      ),
      'id?': type('number.integer').describe('The ID of the allowed IP.'),
      'ip?': type('string').describe('The allowed IP.'),
      'updated_at?': type('number.integer').describe(
        'A Unix timestamp indicating when the IPs allow status was most recently updated.',
      ),
    }),
  )
    .array()
    .describe('An array listing all of your allowed IPs.'),
}).configure({ ref: 'ip-access-response' })

export type IpAccessResponse = typeof IpAccessResponseSchema.infer

export const IpPoolSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The name of the IP pool.'),
}).configure({ ref: 'ip_pool' })

export type IpPool = typeof IpPoolSchema.infer

export const IpPoolResponseSchema = type({
  'name?': type('string').describe('The name of the IP pool.'),
}).configure({ ref: 'ip_pool_response' })

export type IpPoolResponse = typeof IpPoolResponseSchema.infer

export const IpWarmupResponseSchema = type(
  type({
    ip: type('string').describe('The IP address.'),
    start_date: type('number.integer').describe(
      'A Unix timestamp indicating when the IP address entered warmup mode.',
    ),
  }),
)
  .array()
  .configure({ ref: 'ip_warmup_response' })

export type IpWarmupResponse = typeof IpWarmupResponseSchema.infer

export const LinkSchema = type({ 'href?': 'string', 'rel?': 'string' }).configure({ ref: 'link' })

export type Link = typeof LinkSchema.infer

export const LinkBranding200ResponseSchema = type({
  default: type('true | false').describe('Indicates if this is the default link branding.'),
  dns: type({
    domain_cname: type({
      data: type('string').describe('The domain that the DNS record points to.'),
      host: type('string').describe(
        'The domain that this link branding will use for the links in your email.',
      ),
      type: type("'cname' | 'txt' | 'mx'").describe('The type of DNS record that was generated.'),
      valid: type('true | false').describe('Indicates if the DNS record is valid.'),
    }).describe('The DNS record generated to point to your link branding subdomain.'),
    'owner_cname?': type({
      data: type('string').describe('The domain that the DNS record points to.'),
      host: type('string').describe(
        'Used to verify the link branding. The subdomain of this domain is the ID of the user who created the link branding.',
      ),
      'type?': type("'cname' | 'txt' | 'mx'").describe('The type of DNS record generated.'),
      valid: type('true | false').describe('Indicates if the DNS record is valid.'),
    }).describe('The DNS record generated to verify who created the link branding.'),
  }).describe('The DNS records generated for this link branding.'),
  domain: type('string').describe('The root domain of the branded link.'),
  id: type('number.integer').describe('The ID of the branded link.'),
  legacy: type('true | false').describe(
    "Indicates if this link branding was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create new link branding if you need to update it.",
  ),
  'subdomain?': type('string').describe(
    'The subdomain used to generate the DNS records for this link branding. This subdomain must be different from the subdomain used for your authenticated domain.',
  ),
  user_id: type('number.integer').describe(
    'The ID of the user that this link branding is associated with.',
  ),
  username: type('string').describe(
    'The username of the account that this link branding is associated with.',
  ),
  valid: type('true | false').describe('Indicates if this link branding is valid.'),
}).configure({ ref: 'link_branding_200_response' })

export type LinkBranding200Response = typeof LinkBranding200ResponseSchema.infer

export const ListSchema = type({
  '_metadata?': SelfmetadataSchema,
  'contact_count?': type('number.integer').describe(
    'The number of contacts currently stored on the list.',
  ),
  'id?': type('string')
    .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
    .describe('The generated ID for your list.'),
  'name?': type('string').describe('The name you gave your list.'),
}).configure({ ref: 'list' })

export type List = typeof ListSchema.infer

export const MailBatchIdSchema = type({
  batch_id: type('string').and(/^[a-zA-Z0-9\-\_]/),
}).configure({ ref: 'mail_batch_id' })

export type MailBatchId = typeof MailBatchIdSchema.infer

export const MailSettingsAddressWhitelabelSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if you have an email address whitelist enabled. ',
  ),
  'list?': type('string[]').describe('All email addresses that are currently on the whitelist.'),
}).configure({ ref: 'mail_settings_address_whitelabel' })

export type MailSettingsAddressWhitelabel = typeof MailSettingsAddressWhitelabelSchema.infer

export const MailSettingsBouncePurgeSchema = type({
  'enabled?': type('boolean').describe('Indicates if the bounce purge mail setting is enabled.'),
  'hard_bounces?': type('number.integer | null').describe(
    'The number of days after which SendGrid will purge all contacts from your hard bounces suppression lists.',
  ),
  'soft_bounces?': type('number.integer | null').describe(
    'The number of days after which SendGrid will purge all contacts from your soft bounces suppression lists.',
  ),
}).configure({ ref: 'mail_settings_bounce_purge' })

export type MailSettingsBouncePurge = typeof MailSettingsBouncePurgeSchema.infer

export const MailSettingsFooterSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if the Footer mail setting is currently enabled.',
  ),
  'html_content?': type('string').describe('The custom HTML content of your email footer.'),
  'plain_content?': type('string').describe('The plain text content of your email footer.'),
}).configure({ ref: 'mail_settings_footer' })

export type MailSettingsFooter = typeof MailSettingsFooterSchema.infer

export const MailSettingsForwardBounceSchema = type({
  'email?': type('string | null').describe(
    'The email address that you would like your bounce reports forwarded to.',
  ),
  'enabled?': type('boolean').describe(
    'Indicates if the bounce forwarding mail setting is enabled.',
  ),
}).configure({ ref: 'mail_settings_forward_bounce' })

export type MailSettingsForwardBounce = typeof MailSettingsForwardBounceSchema.infer

export const MailSettingsForwardSpamSchema = type({
  'email?': type('string').describe(
    'The email address where you would like the spam reports to be forwarded.',
  ),
  'enabled?': type('boolean').describe('Indicates if the Forward Spam setting is enabled.'),
}).configure({ ref: 'mail_settings_forward_spam' })

export type MailSettingsForwardSpam = typeof MailSettingsForwardSpamSchema.infer

export const MailSettingsPatchSchema = type({
  'email?': type('string').describe('The email address of the recipient.'),
  'enabled?': type('boolean').describe('Indicates if the mail setting is enabled.'),
}).configure({ ref: 'mail_settings_patch' })

export type MailSettingsPatch = typeof MailSettingsPatchSchema.infer

export const MailSettingsTemplateSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if the legacy email template setting is enabled.',
  ),
  'html_content?': type('string').describe(
    'The HTML content that you want to use for your legacy email template.',
  ),
}).configure({ ref: 'mail_settings_template' })

export type MailSettingsTemplate = typeof MailSettingsTemplateSchema.infer

export const MakoEventSchema = type({
  'attempt_num?': type('number.integer >= 1 & number.integer <= 10').describe(
    'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
  ),
  bounce_type: type("'bounced' | 'blocked' | 'expired'").describe(
    'Use to distinguish between types of bounces',
  ),
  event_name: type(
    "'bounced' | 'opened' | 'clicked' | 'processed' | 'dropped' | 'delivered' | 'deferred' | 'spam_report' | 'unsubscribe' | 'group_unsubscribe' | 'group_resubscribe'",
  ).describe('Name of event'),
  http_user_agent: type('string').describe('Client recipient used to click or open message'),
  mx_server: type('string').describe('For example mx.gmail.com'),
  processed: type('string').describe('Date of when event occurred'),
  'reason?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
    ),
  url: type('string')
    .and(/^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/)
    .describe('Used with "clicked" event to indicate which url the user clicked.'),
}).configure({ ref: 'mako_event' })

export type MakoEvent = typeof MakoEventSchema.infer

export const MessageSchema = type({
  api_key_id: type('string')
    .and(/^[A-Za-z0-9]+/)
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  asm_group_id: 'number.integer >= 1',
  categories: type('string[]').describe('Categories users associated to the message'),
  events: type(
    type({
      'attempt_num?': type('number.integer >= 1 & number.integer <= 10').describe(
        'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
      ),
      bounce_type: type("'bounced' | 'blocked' | 'expired'").describe(
        'Use to distinguish between types of bounces',
      ),
      event_name: type(
        "'bounced' | 'opened' | 'clicked' | 'processed' | 'dropped' | 'delivered' | 'deferred' | 'spam_report' | 'unsubscribe' | 'group_unsubscribe' | 'group_resubscribe'",
      ).describe('Name of event'),
      http_user_agent: type('string').describe('Client recipient used to click or open message'),
      mx_server: type('string').describe('For example mx.gmail.com'),
      processed: type('string').describe('Date of when event occurred'),
      'reason?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
        ),
      url: type('string')
        .and(/^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/)
        .describe('Used with "clicked" event to indicate which url the user clicked.'),
    }),
  )
    .array()
    .describe('List of events related to email message'),
  from_email: type('string').and(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/),
  msg_id: type('string')
    .and(/^[A-Za-z0-9]+/)
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  originating_ip: type('string.ip.v4').describe('This is the IP of the user who sent the message.'),
  outbound_ip: type('string.ip.v4').describe(
    'IP used to send to the remote MTA. Used by UI to display IP in detailed view',
  ),
  outbound_ip_type: type("'dedicated' | 'shared'").describe(
    'Whether or not the outbound IP is dedicated vs shared',
  ),
  status: type("'processed' | 'not delivered' | 'delivered'").describe(
    'Quick summary of the status of a message',
  ),
  subject: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  teammate: type('string')
    .and(/^$|^[A-Za-z0-9]+/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("Teammate's username"),
  template_id: 'string.uuid',
  to_email: type('string').and(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/),
  unique_args: type('string').describe('JSON hash of arbitrary key-value pairs'),
}).configure({ ref: 'message' })

export type Message = typeof MessageSchema.infer

export const MonitorSchema = type({
  email: type('string.email').describe(
    'The email address to which Sendgrid should send emails for monitoring.',
  ),
  frequency: type('number').describe(
    'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
  ),
}).configure({ ref: 'monitor' })

export type Monitor = typeof MonitorSchema.infer

export const ParseSettingSchema = type({
  'hostname?': type('string').describe(
    'A specific and unique domain or subdomain that you have created to use exclusively to parse your incoming email. For example, `parse.yourdomain.com`.',
  ),
  'send_raw?': type('boolean').describe(
    'Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email.',
  ),
  'spam_check?': type('boolean').describe(
    'Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain.',
  ),
  'url?': type('string').describe(
    'The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL.',
  ),
}).configure({ ref: 'parse-setting' })

export type ParseSetting = typeof ParseSettingSchema.infer

export const PartnerSettingsNewRelicSchema = type({
  'enable_subuser_statistics?': type('boolean').describe(
    'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
  ),
  enabled: type('boolean').describe('Indicates if this setting is enabled. '),
  license_key: type('string').describe('The license key provided with your New Relic account.'),
}).configure({ ref: 'partner_settings_new_relic' })

export type PartnerSettingsNewRelic = typeof PartnerSettingsNewRelicSchema.infer

export const ReplyToEmailObjectSchema = type({
  email: type('string.email').describe(
    'The email address where any replies or bounces will be returned.',
  ),
  'name?': type('string').describe('A name or title associated with the `reply_to` email address.'),
}).configure({ ref: 'reply_to_email_object' })

export type ReplyToEmailObject = typeof ReplyToEmailObjectSchema.infer

export const ReservedFieldDefinitionsResponseSchema = type(
  type({
    'field_type?': "'Text' | 'Number' | 'Date'",
    'name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    'read_only?': type('boolean').describe(
      'When `true` this means API consumers are unable to set the value of this field on contacts.',
    ),
  }),
)
  .array()
  .configure({ ref: 'reserved_field_definitions_response' })

export type ReservedFieldDefinitionsResponse = typeof ReservedFieldDefinitionsResponseSchema.infer

export const ReverseDnsSchema = type({
  a_record: type({
    data: type('string').describe('The IP address being set up with Reverse DNS.'),
    host: type('string').describe('This is the web address that will be mapped to the IP address.'),
    type: type('string').describe('The type of DNS record.'),
    valid: type('boolean').describe('Indicates if the a_record is valid.'),
  }),
  domain: type('string').describe('The root, or sending, domain.'),
  id: type('number.integer').describe('The ID of the Reverse DNS.'),
  ip: type('string').describe('The IP address that this Reverse DNS was created for.'),
  'last_validation_attempt_at?': type('number.integer').describe(
    'A Unix epoch timestamp representing the last time of a validation attempt.',
  ),
  legacy: type('boolean').describe(
    "Indicates if this Reverse DNS was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new Reverse DNS if you need to update it.",
  ),
  rdns: type('string').describe(
    'The reverse DNS record for the IP address. This points to the Reverse DNS subdomain.',
  ),
  'subdomain?': type('string').describe(
    'The subdomain created for this reverse DNS. This is where the rDNS record points.',
  ),
  users: type(
    type({
      user_id: type('number.integer').describe(
        'The ID of a user who can send mail from the IP address.',
      ),
      username: type('string').describe(
        'The username of a user who can send mail from the IP address.',
      ),
    }),
  )
    .array()
    .describe('The users who are able to send mail from the IP address.'),
  valid: type('boolean').describe('Indicates if this is a valid Reverse DNS.'),
}).configure({ ref: 'reverse_dns' })

export type ReverseDns = typeof ReverseDnsSchema.infer

export const SegmentQueryJsonSchema = type({
  'contacts?': type({
    'l?': type({
      'l?': type({
        'l?': type({ 't?': 'string', 'v?': 'string' }),
        'op?': 'string',
        'r?': type({ 't?': 'string', 'v?': 'string' }),
      }),
      'op?': 'string',
      'r?': type({
        'l?': type({
          'args?': type(type({ 't?': 'string', 'v?': 'string' })).array(),
          't?': 'string',
          'v?': 'string',
        }),
        'op?': 'string',
        'r?': type({ 't?': 'string', 'v?': 'string' }),
      }),
    }),
    'op?': 'string',
    'r?': type({
      'l?': type({ 't?': 'string', 'v?': 'string' }),
      'op?': 'string',
      'r?': type({ 't?': 'string', 'v?': 'string[]' }),
    }),
  }),
}).configure({ ref: 'segment_query_json' })

export type SegmentQueryJson = typeof SegmentQueryJsonSchema.infer

export const SegmentResponseSchema = type({
  contacts_count: type('number.integer').describe(
    'Total number of contacts present in the segment',
  ),
  contacts_sample: type(ContactResponseSchema)
    .array()
    .describe('A subset of all contacts that are in this segment'),
  created_at: type('string').describe('ISO8601 timestamp of when the object was created'),
  id: type('string.uuid')
    .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
    .describe('ID assigned to the segment when created.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the segment.'),
  next_sample_update: type('string').describe(
    'ISO8601 timestamp of when the samples will be next updated',
  ),
  parent_list_ids: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
    ),
  query_dsl: type('string').describe(
    'SQL query which will filter contacts based on the conditions provided',
  ),
  query_version: type('string').describe(
    "If not set, segment contains a Query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
  ),
  sample_updated_at: type('string').describe(
    'ISO8601 timestamp of when the samples were last updated',
  ),
  status: SegmentStatusResponseSchema,
  updated_at: type('string').describe('ISO8601 timestamp of when the object was last updated'),
}).configure({ ref: 'segment_response' })

export type SegmentResponse = typeof SegmentResponseSchema.infer

export const SegmentSummaryV2Schema = type({ 'results?': type(SegmentSummarySchema).array() })
  .describe('')
  .configure({ ref: 'segment_summary_v2' })

export type SegmentSummaryV2 = typeof SegmentSummaryV2Schema.infer

export const SegmentUpdateSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the segment.'),
  'query_dsl?': type('string').describe(
    'SQL query which will filter contacts based on the conditions provided',
  ),
}).configure({ ref: 'segment_update' })

export type SegmentUpdate = typeof SegmentUpdateSchema.infer

export const SegmentWriteSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  query_dsl: type('string').describe('Use this field for adding your query string.'),
}).configure({ ref: 'segment_write' })

export type SegmentWrite = typeof SegmentWriteSchema.infer

export const SenderIdRequestSchema = type({
  'address?': type('string').describe('The physical address of the sender identity.'),
  'address_2?': type('string').describe('Additional sender identity address information.'),
  'city?': type('string').describe('The city of the sender identity.'),
  'country?': type('string').describe('The country of the sender identity.'),
  'from?': type({
    'email?': type('string').describe(
      'The email address from which your recipient will receive emails.',
    ),
    'name?': type('string').describe(
      'The name appended to the from email field. Typically your name or company name.',
    ),
  }),
  'nickname?': type('string').describe('A nickname for the sender identity. Not used for sending.'),
  'reply_to?': type({
    'email?': type('string').describe('The email address to which your recipient will reply.'),
    'name?': type('string').describe(
      'The name appended to the reply to email field. Typically your name or company name.',
    ),
  }),
  'state?': type('string').describe('The state of the sender identity.'),
  'zip?': type('string').describe('The zipcode of the sender identity.'),
}).configure({ ref: 'sender-id-request' })

export type SenderIdRequest = typeof SenderIdRequestSchema.infer

export const SenderIDSchema = type(
  type(SenderIdRequestSchema).and(
    type({
      'created_at?': type('number.integer').describe('The time the sender identity was created.'),
      'id?': type('number.integer').describe('The unique identifier of the sender identity.'),
      'locked?': type('boolean').describe(
        'True when the sender id is associated to a campaign in the Draft, Scheduled, or In Progress status. You cannot update or delete a locked sender identity.',
      ),
      'updated_at?': type('number.integer').describe(
        'The time the sender identity was last updated.',
      ),
      'verified?': type('boolean').describe(
        'If the sender identity is verified or not. Only verified sender identities can be used to send email.',
      ),
    }),
  ),
)
  .and(type({ nickname: 'unknown', address: 'unknown', city: 'unknown', country: 'unknown' }))
  .configure({ ref: 'senderID' })

export type SenderID = typeof SenderIDSchema.infer

export const SingleContactRequestSchema = type({
  'contact?': type({
    'address_line_1?': 'string',
    'address_line_2?': 'string',
    'alternate_emails?': 'string',
    'city?': 'string',
    'country?': 'string',
    'custom_fields?': type({ 'custom_field_name1?': 'string', 'custom_field_name2?': 'string' }),
    'first_name?': 'string',
    'last_name?': 'string',
    'postal_code?': 'string',
    'primary_email?': 'string',
    'state_province_region?': 'string',
  }),
  'list_ids?': type('string.uuid[]')
    .and(type('0 <= unknown[] <= 100'))
    .describe("The contact's list IDs."),
}).configure({ ref: 'single-contact-request' })

export type SingleContactRequest = typeof SingleContactRequestSchema.infer

export const SinglesendRequestSchema = type({
  'categories?': type('string[]')
    .and(type('unknown[] <= 10'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The categories to associate with this Single Send.'),
  'email_config?': type({
    'custom_unsubscribe_url?': type('string.url | null').describe(
      'The URL allowing recipients to unsubscribe — you must provide this or the `suppression_group_id`.',
    ),
    'design_id?': type('string').describe(
      'A `design_id` can be used in place of `html_content`, `plain_content`, and/or `subject`. You can retrieve a design\'s ID from the ["List Designs" endpoint](https://sendgrid.api-docs.io/v3.0/designs-api/list-designs) or by pulling it from the design\'s detail page URL in the Marketing Campaigns App.',
    ),
    'editor?': type("'code' | 'design'").describe(
      'The editor — `"design"` or `"code"` — used to modify the Single Send\'s design in the Marketing Campaigns App.',
    ),
    'generate_plain_content?': type('boolean').describe(
      'If set to `true`, `plain_content` is always generated from `html_content`. If set to false, `plain_content` is not altered.',
    ),
    'html_content?': type('string').describe(
      'The HTML content of the Single Send. Do not include this field when using a `design_id`.',
    ),
    'ip_pool?': type('string | null').describe(
      'The name of the IP Pool from which the Single Send emails are sent.',
    ),
    'plain_content?': type('string').describe(
      'The plain text content of the Single Send. Do not include this field when using a `design_id`.',
    ),
    'sender_id?': type('number.integer | null').describe(
      'The ID of the verified Sender. You can retrieve a verified Sender\'s ID from the ["Get Verified Senders" endpoint](https://sendgrid.api-docs.io/v3.0/sender-verification/get-verified-senders) or by pulling it from the Sender\'s detail page URL in the SendGrid App.',
    ),
    'subject?': type('string').describe(
      'The subject line of the Single Send. Do not include this field when using a `design_id`.',
    ),
    'suppression_group_id?': type('number.integer | null').describe(
      'The ID of the Suppression Group to allow recipients to unsubscribe — you must provide this or the `custom_unsubscribe_url`.',
    ),
  }),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the Single Send.'),
  'send_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The ISO 8601 time at which to send the Single Send — this must be set for a future time.',
  ),
  'send_to?': type({
    'all?': type('boolean').describe(
      'Set to `true` to send to All Contacts. If set to `false`, at least one `list_ids` or `segment_ids` value must be provided before the Single Send is scheduled to be sent to recipients.',
    ),
    'list_ids?': type('string.uuid[]')
      .and(type('unknown[] <= 10'))
      .describe('The recipient List IDs that will receive the Single Send.'),
    'segment_ids?': type('string.uuid[]')
      .and(type('unknown[] <= 10'))
      .describe('The recipient Segment IDs that will receive the Single Send.'),
  }),
}).configure({ ref: 'singlesend_request' })

export type SinglesendRequest = typeof SinglesendRequestSchema.infer

export const SinglesendResponseSchema = type(SinglesendRequestSchema)
  .and(
    type({
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('the ISO 8601 time at which the Single Send was created'),
      id: 'string.uuid',
      status: type("'draft' | 'scheduled' | 'triggered'").describe(
        'current status of the Single Send',
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('the ISO 8601 time at which the Single Send was last updated'),
      'warnings?': type(
        type({ 'field?': 'string', 'message?': 'string', 'warning_id?': 'string' }),
      ).array(),
    }),
  )
  .configure({ ref: 'singlesend_response' })

export type SinglesendResponse = typeof SinglesendResponseSchema.infer

export const SinglesendResponseShortSchema = type({
  abtest: AbtestSummarySchema,
  categories: type('string[]')
    .and(type('unknown[] <= 10'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('categories to associate with this Single Send'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('the ISO 8601 time at which the Single Send was created'),
  id: 'string.uuid',
  is_abtest: type('boolean').describe(
    "true if the Single Send's AB Test functionality has been toggled on",
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('name of the Single Send'),
  'send_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('the ISO 8601 time at which to send the Single Send; must be in future'),
  status: type("'draft' | 'scheduled' | 'triggered'").describe('current status of the Single Send'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('the ISO 8601 time at which the Single Send was last updated'),
}).configure({ ref: 'singlesend_response_short' })

export type SinglesendResponseShort = typeof SinglesendResponseShortSchema.infer

export const SinglesendScheduleSchema = type({
  send_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
  ),
  'status?': "'draft' | 'scheduled' | 'triggered'",
}).configure({ ref: 'singlesend_schedule' })

export type SinglesendSchedule = typeof SinglesendScheduleSchema.infer

export const SinglesendSearchSchema = type({
  'categories?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'categories to associate with this Single Send, match any single send that has at least one of the categories',
    ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('leading and trailing wildcard search on name of the Single Send'),
  'status?': type("'draft' | 'scheduled' | 'triggered'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('current status of the Single Send'),
}).configure({ ref: 'singlesend_search' })

export type SinglesendSearch = typeof SinglesendSearchSchema.infer

export const SinglesendWarningSchema = type({
  'warnings?': type(
    type({ 'field?': 'string', 'message?': 'string', 'warning_id?': 'string' }),
  ).array(),
}).configure({ ref: 'singlesend_warning' })

export type SinglesendWarning = typeof SinglesendWarningSchema.infer

export const SinglesendsLinkStatsResponseSchema = type({
  _metadata: LinkTrackingMetadataSchema,
  results: type(
    type({
      ab_phase: type("'send' | 'test' | 'all'").describe(
        'This is the A/B phase of the Single Send stat returned. If the `ab_phase` query parameter was not provided, it will return `"all"`.',
      ),
      ab_variation: type('string.uuid').describe(
        'This is the A/B variation of the Single Send stat returned. It is set to `"all"` if the `ab_variation` query parameter was not set in the request and `group_by` doesn\'t contain `ab_variation`.',
      ),
      clicks: type('number.integer >= 1').describe('the number of clicks on this particular link'),
      url: type('string.url').describe(
        'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
      ),
      'url_location?': type('number.integer >= 0').describe(
        'This is the location of the link clicked in each Single Send A/B variation, or in the Single Send itself if there are no variations. Links are numbered from the top down; the topmost link is index `0`.',
      ),
    }),
  )
    .array()
    .describe("This is the index of the link's location in the email contents."),
  'total_clicks?': 'number.integer',
}).configure({ ref: 'singlesends-link-stats-response' })

export type SinglesendsLinkStatsResponse = typeof SinglesendsLinkStatsResponseSchema.infer

export const SinglesendsResponseSchema = type({
  _metadata: Metadata2Schema,
  results: type(
    type({
      ab_phase: type("'send' | 'test' | 'all'").describe(
        'This is the A/B phase of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_phase` in the request, then the value is "all".',
      ),
      ab_variation: type('string.uuid').describe(
        'This is the A/B variation of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_variation` in the request, then the value is "all".',
      ),
      'aggregation?': type('string').describe(
        'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
      ),
      id: type('string.uuid').describe('This is the ID of the Single Dend you require stats for.'),
      'stats?': MetricsSchema,
    }),
  ).array(),
}).configure({ ref: 'singlesends-response' })

export type SinglesendsResponse = typeof SinglesendsResponseSchema.infer

export const SpamReportsResponseSchema = type(
  type({
    created: type('number.integer').describe(
      'A Unix timestamp that indicates when the recipient marked your message as spam.',
    ),
    email: type('string.email').describe(
      'The email address of the recipient that marked your message as spam.',
    ),
    ip: type('string').describe('The IP address that the message was sent from.'),
  }),
)
  .array()
  .configure({ ref: 'spam-reports-response' })

export type SpamReportsResponse = typeof SpamReportsResponseSchema.infer

export const SsoCertificateBodySchema = type({
  'id?': type('number').describe('A unique ID assigned to the certificate by SendGrid.'),
  'intergration_id?': type('string').describe(
    'An ID that matches a certificate to a specific IdP integration.',
  ),
  'not_after?': type('number').describe(
    'A unix timestamp (e.g., 1603915954) that indicates the time after which the certificate is no longer valid.',
  ),
  'not_before?': type('number').describe(
    'A unix timestamp (e.g., 1603915954) that indicates the time before which the certificate is not valid.',
  ),
  'public_certificate?': type('string').describe(
    'This certificate is used by Twilio SendGrid to verify that SAML requests are coming from Okta. This is called the X509 certificate in the Twilio SendGrid UI.',
  ),
}).configure({ ref: 'sso-certificate-body' })

export type SsoCertificateBody = typeof SsoCertificateBodySchema.infer

export const SsoErrorResponseSchema = type(
  type({ 'error_id?': 'string', 'field?': 'string | null', 'message?': 'string' }),
)
  .array()
  .configure({ ref: 'sso-error-response' })

export type SsoErrorResponse = typeof SsoErrorResponseSchema.infer

export const SsoIntegrationSchema = type(CreateIntegrationRequestSchema)
  .and(
    type({
      'audience_url?': type('string').describe(
        'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Single Sign-On URL when using SendGrid.',
      ),
      'id?': type('string').describe('A unique ID assigned to the configuration by SendGrid.'),
      last_updated: type('number').describe(
        'A timestamp representing the last time the configuration was modified.',
      ),
      'single_signon_url?': type('string').describe(
        'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Audience URL when using SendGrid.',
      ),
    }),
  )
  .configure({ ref: 'sso-integration' })

export type SsoIntegration = typeof SsoIntegrationSchema.infer

export const SsoTeammateCommonFieldsSchema = type({
  email: type('string.email').describe(
    'The Teammate’s email address. This email address will also function as the Teammate’s username and must match the address assigned to the user in your IdP. This address cannot be changed after the Teammate is created.',
  ),
  first_name: type('string').describe('The Teammate’s first name.'),
  'is_admin?': type('boolean').describe('Indicates if the Teammate has admin permissions.'),
  'is_read_only?': type('boolean').describe('Indicates if the Teammate has read_only permissions.'),
  last_name: type('string').describe('The Teammate’s last name.'),
}).configure({ ref: 'sso-teammate-common-fields' })

export type SsoTeammateCommonFields = typeof SsoTeammateCommonFieldsSchema.infer

export const SsoTeammateRequestSchema = type(SsoTeammateCommonFieldsSchema)
  .and(
    type({ scopes: type('string[]').describe('The permission scopes assigned to the Teammate.') }),
  )
  .configure({ ref: 'sso-teammate-request' })

export type SsoTeammateRequest = typeof SsoTeammateRequestSchema.infer

export const SsoTeammateResponseSchema = type(SsoTeammateCommonFieldsSchema)
  .and(
    type({
      'is_sso?': type('boolean').describe(
        'Indicates if the Teammate authenticates with SendGrid using SSO or with a username and password.',
      ),
      'username?': type('string').describe("This should be set to the Teammate's email address."),
    }),
  )
  .configure({ ref: 'sso-teammate-response' })

export type SsoTeammateResponse = typeof SsoTeammateResponseSchema.infer

export const SsoTeammatesPatchResponseSchema = type(SsoTeammateResponseSchema)
  .and(
    type({
      'address?': type('string').describe('The Teammate’s street address.'),
      'address2?': type('string').describe(
        'The Teammate’s apartment number, suite number, or other secondary address information that is not part of the physical street address.',
      ),
      'city?': type('string').describe("The Teammate's city."),
      'company?': type('string').describe('The Teammate’s company name.'),
      'country?': type('string').describe('The Teammate’s country of residence.'),
      'email?': 'string.email',
      'phone?': type('string').describe('The Teammate’s stored phone number.'),
      'scopes?': type('string[]').describe('The permission scopes assigned to the Teammate.'),
      'state?': type('string').describe('The Teammate’s state or province.'),
      'user_type?': type("'admin' | 'owner' | 'teammate'").describe(
        'A Teammate can be an “admin,” “owner,” or “teammate.” Each role is associated with the scope of the Teammate’s permissions.',
      ),
      'website?': type('string').describe('A website associated with the Teammate'),
      'zip?': type('string').describe('The Teammate’s zip code.'),
    }),
  )
  .configure({ ref: 'sso-teammates-patch-response' })

export type SsoTeammatesPatchResponse = typeof SsoTeammatesPatchResponseSchema.infer

export const StatsAdvancedGlobalStatsSchema = type(AdvancedStatsClicksOpensSchema)
  .and(
    type({
      'blocks?': type('number.integer').describe(
        'The number of emails that were not allowed to be delivered by ISPs.',
      ),
      'bounce_drops?': type('number.integer').describe(
        'The number of emails that were dropped because of a bounce.',
      ),
      'bounces?': type('number.integer').describe(
        'The number of emails that bounced instead of being delivered.',
      ),
      'deferred?': type('number.integer').describe(
        'The number of emails that temporarily could not be delivered. ',
      ),
      'delivered?': type('number.integer').describe(
        'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
      ),
      'invalid_emails?': type('number.integer').describe(
        'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
      ),
      'processed?': type('number.integer').describe(
        'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
      ),
      'requests?': type('number.integer').describe(
        'The number of emails that were requested to be delivered.',
      ),
      'spam_report_drops?': type('number.integer').describe(
        'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
      ),
      'spam_reports?': type('number.integer').describe(
        'The number of recipients who marked your email as spam.',
      ),
      'unsubscribe_drops?': type('number.integer').describe(
        'The number of emails dropped due to a recipient unsubscribing from your emails.',
      ),
      'unsubscribes?': type('number.integer').describe(
        'The number of recipients who unsubscribed from your emails.',
      ),
    }),
  )
  .configure({ ref: 'stats-advanced-global-stats' })

export type StatsAdvancedGlobalStats = typeof StatsAdvancedGlobalStatsSchema.infer

export const StatsAdvancedStatsBaseSchemaSchema = type(
  type({
    'date?': type('string').describe('The date the stats were gathered.'),
    'stats?': type(type({ 'metrics?': type({}) }))
      .array()
      .describe('The individual email activity stats.'),
  }),
)
  .array()
  .configure({ ref: 'stats-advanced-stats-base-schema' })

export type StatsAdvancedStatsBaseSchema = typeof StatsAdvancedStatsBaseSchemaSchema.infer

export const SubscriptionTrackingSettingsSchema = type({
  'enabled?': type('boolean').describe('Indicates if subscription tracking is enabled.'),
  'html_content?': type('string').describe('The information and HTML for your unsubscribe link. '),
  'landing?': type('string').describe(
    'The HTML that will be displayed on the page that your customers will see after clicking unsubscribe, hosted on SendGrid’s server.',
  ),
  'plain_content?': type('string').describe(
    'The information in plain text for your unsubscribe link. You should have the “<% %>” tag in your content, otherwise the user will have no URL for unsubscribing.',
  ),
  'replace?': type('string').describe(
    'Your custom defined replacement tag for your templates. Use this tag to place your unsubscribe content anywhere in your emailtemplate.',
  ),
  'url?': type('string.url').describe(
    'The URL where you would like your users sent to unsubscribe.',
  ),
}).configure({ ref: 'subscription_tracking_settings' })

export type SubscriptionTrackingSettings = typeof SubscriptionTrackingSettingsSchema.infer

export const SubuserSchema = type({
  disabled: type('boolean').describe('Whether or not the user is enabled or disabled.'),
  email: type('string.email').describe('The email address to contact this subuser.'),
  id: type('number').describe('The ID of this subuser.'),
  username: type('string').describe('The name by which this subuser will be referred.'),
}).configure({ ref: 'subuser' })

export type Subuser = typeof SubuserSchema.infer

export const SubuserPostSchema = type({
  'authorization_token?': 'string',
  'credit_allocation?': type({ 'type?': 'string' }),
  email: type('string.email').describe('The email address for this subuser.'),
  'signup_session_token?': 'string',
  user_id: type('number').describe('The user ID for this subuser.'),
  username: type('string').describe('The username of the subuser.'),
}).configure({ ref: 'subuser_post' })

export type SubuserPost = typeof SubuserPostSchema.infer

export const SubuserStatsSchema = type({
  'date?': type('string').describe('The date the statistics were gathered.'),
  'stats?': type(
    type({
      'first_name?': type('string').describe('The first name of the subuser.'),
      'last_name?': type('string').describe('The last name of the subuser.'),
      'metrics?': type({
        'blocks?': type('number.integer').describe(
          'The number of emails that were not allowed to be delivered by ISPs.',
        ),
        'bounce_drops?': type('number.integer').describe(
          'The number of emails that were dropped because of a bounce.',
        ),
        'bounces?': type('number.integer').describe(
          'The number of emails that bounced instead of being delivered.',
        ),
        'clicks?': type('number.integer').describe(
          'The number of links that were clicked in your emails.',
        ),
        'deferred?': type('number.integer').describe(
          'The number of emails that temporarily could not be delivered.',
        ),
        'delivered?': type('number.integer').describe(
          'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
        ),
        'invalid_emails?': type('number.integer').describe(
          'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
        ),
        'opens?': type('number.integer').describe(
          'The total number of times your emails were opened by recipients.',
        ),
        'processed?': type('number.integer').describe(
          'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
        ),
        'requests?': type('number.integer').describe(
          'The number of emails that were requested to be delivered.',
        ),
        'spam_report_drops?': type('number.integer').describe(
          'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
        ),
        'spam_reports?': type('number.integer').describe(
          'The number of recipients who marked your email as spam.',
        ),
        'unique_clicks?': type('number.integer').describe(
          'The number of unique recipients who clicked links in your emails.',
        ),
        'unique_opens?': type('number.integer').describe(
          'The number of unique recipients who opened your emails.',
        ),
        'unsubscribe_drops?': type('number.integer').describe(
          'The number of emails dropped due to a recipient unsubscribing from your emails.',
        ),
        'unsubscribes?': type('number.integer').describe(
          'The number of recipients who unsubscribed from your emails.',
        ),
      }),
      'name?': type('string').describe('The username of the subuser.'),
      'type?': type('string').describe('The type of account.'),
    }),
  )
    .array()
    .describe('The list of statistics.'),
}).configure({ ref: 'subuser_stats' })

export type SubuserStats = typeof SubuserStatsSchema.infer

export const SuppressionGroupRequestBaseSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('A brief description of your suppression group. Required when creating a group.'),
  'is_default?': type('boolean').describe(
    'Indicates if you would like this to be your default suppression group.',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The name of your suppression group. Required when creating a group.'),
}).configure({ ref: 'suppression-group-request-base' })

export type SuppressionGroupRequestBase = typeof SuppressionGroupRequestBaseSchema.infer

export const SuppressionGroupSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('A description of the suppression group.'),
  id: type('number').describe('The id of the suppression group.'),
  'is_default?': type('boolean').describe('Indicates if this is the default suppression group.'),
  'last_email_sent_at?': 'unknown | null',
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe(
      'The name of the suppression group. Each group created by a user must have a unique name.',
    ),
  'unsubscribes?': type('number.integer').describe('The unsubscribes associated with this group.'),
}).configure({ ref: 'suppression_group' })

export type SuppressionGroup = typeof SuppressionGroupSchema.infer

export const SuppressionsRequestSchema = type({
  recipient_emails: type('string.email[]').describe('The array of email addresses to add or find.'),
}).configure({ ref: 'suppressions-request' })

export type SuppressionsRequest = typeof SuppressionsRequestSchema.infer

export const ToEmailArraySchema = type(
  type({
    email: type('string.email').describe("The intended recipient's email address."),
    'name?': type('string').describe("The intended recipient's name."),
  }),
)
  .array()
  .configure({ ref: 'to_email_array' })

export type ToEmailArray = typeof ToEmailArraySchema.infer

export const TransactionalTemplateWarningSchema = type({
  'message?': type('string').describe('Warning message for the user'),
}).configure({ ref: 'transactional-template-warning' })

export type TransactionalTemplateWarning = typeof TransactionalTemplateWarningSchema.infer

export const TransactionalTemplatesVersionOutputLeanSchema = type({
  'active?': type('0 | 1').describe(
    'Set the version as the active version associated with the template. Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
  ),
  'editor?': type("'code' | 'design'").describe('The editor used in the UI.'),
  'generate_plain_content?': type('boolean').describe(
    'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
  ),
  'id?': type('string.uuid').describe('ID of the transactional template version.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the transactional template version.'),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Subject of the new transactional template version.'),
  'template_id?': type('string').describe('ID of the transactional template.'),
  'thumbnail_url?': type('string').describe("A Thumbnail preview of the template's html content."),
  'updated_at?': type('string').describe(
    'The date and time that this transactional template version was updated.',
  ),
}).configure({ ref: 'transactional-templates-version-output-lean' })

export type TransactionalTemplatesVersionOutputLean =
  typeof TransactionalTemplatesVersionOutputLeanSchema.infer

export const TransactionalTemplatesTemplateLeanSchema = type({
  generation: type("'legacy' | 'dynamic'").describe('Defines the generation of the template.'),
  id: type('string.uuid')
    .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
    .describe('The ID of the transactional template.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name for the transactional template.'),
  'updated_at ': type('string')
    .and(/^(\d{4}-\d{2}-\d{2}) ((\d{2}):(\d{2}):(\d{2}))$/)
    .describe('The date and time that this transactional template version was updated.'),
  'versions?': type(TransactionalTemplatesVersionOutputLeanSchema)
    .array()
    .describe('The different versions of this transactional template.'),
}).configure({ ref: 'transactional-templates-template-lean' })

export type TransactionalTemplatesTemplateLean =
  typeof TransactionalTemplatesTemplateLeanSchema.infer

export const TransactionalTemplateSchema = type(TransactionalTemplatesTemplateLeanSchema)
  .and(type({ 'warning?': TransactionalTemplateWarningSchema }))
  .configure({ ref: 'transactional_template' })

export type TransactionalTemplate = typeof TransactionalTemplateSchema.infer

export const TransactionalTemplateVersionCreateSchema = type({
  'active?': type('0 | 1').describe(
    'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
  ),
  'editor?': type("'code' | 'design'").describe('The editor used in the UI.'),
  'generate_plain_content?': type('boolean').describe(
    'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
  ),
  'html_content?': type('string')
    .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))
    .describe('The HTML content of the version. Maximum of 1048576 bytes allowed.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the transactional template version.'),
  'plain_content?': type('string')
    .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))
    .describe(
      'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
    ),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Subject of the new transactional template version.'),
  'test_data?': type('string').describe(
    'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
  ),
}).configure({ ref: 'transactional_template_version_create' })

export type TransactionalTemplateVersionCreate =
  typeof TransactionalTemplateVersionCreateSchema.infer

export const TransactionalTemplateVersionOutputSchema = type(
  type(type({ 'warnings?': type(TransactionalTemplateWarningSchema).array() })).and(
    TransactionalTemplateVersionCreateSchema,
  ),
)
  .and(TransactionalTemplatesVersionOutputLeanSchema)
  .configure({ ref: 'transactional_template_version_output' })

export type TransactionalTemplateVersionOutput =
  typeof TransactionalTemplateVersionOutputSchema.infer

export const UserProfileSchema = type({
  'address?': type('string').describe('The street address for this user profile.'),
  'address2?': type('string').describe(
    'An optional second line for the street address of this user profile.',
  ),
  'city?': type('string').describe('The city for the user profile.'),
  'company?': type('string').describe('That company that this user profile is associated with.'),
  'country?': type('string').describe('Th country of this user profile.'),
  'first_name?': type('string').describe('The first name of the user.'),
  'last_name?': type('string').describe('The last name of the user.'),
  'phone?': type('string').describe('The phone number for the user.'),
  'state?': type('string').describe('The state for this user.'),
  'website?': type('string').describe('The website associated with this user.'),
  'zip?': type('string').describe('The zip code for this user.'),
}).configure({ ref: 'user_profile' })

export type UserProfile = typeof UserProfileSchema.infer

export const UserScheduledSendStatusSchema = type(MailBatchIdSchema)
  .and(
    type({
      status: type("'cancel' | 'pause'").describe('The status of the scheduled send.'),
    }).describe('The status of the scheduled send.'),
  )
  .configure({ ref: 'user_scheduled_send_status' })

export type UserScheduledSendStatus = typeof UserScheduledSendStatusSchema.infer

export const VerifiedSenderRequestSchemaSchema = type({
  'address?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'address2?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'city?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'country?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  from_email: type('string.email').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'from_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  nickname: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  reply_to: type('string.email').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'reply_to_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'state?': type('string').narrow(
    (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
  ),
  'zip?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
}).configure({ ref: 'verified-sender-request-schema' })

export type VerifiedSenderRequestSchema = typeof VerifiedSenderRequestSchemaSchema.infer

export const VerifiedSenderResponseSchemaSchema = type({
  'address?': 'string',
  'address2?': 'string',
  'city?': 'string',
  'country?': 'string',
  'from_email?': 'string',
  'from_name?': 'string',
  'id?': 'number.integer',
  'locked?': 'boolean',
  'nickname?': 'string',
  'reply_to?': 'string',
  'reply_to_name?': 'string',
  'state?': 'string',
  'verified?': 'boolean',
  'zip?': 'string',
}).configure({ ref: 'verified-sender-response-schema' })

export type VerifiedSenderResponseSchema = typeof VerifiedSenderResponseSchemaSchema.infer

export const WebhookSchema = type({
  nonce: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The one time nonce to use when "signature" is "hmac-sha1"'),
  url: type('string').describe('The URL to invoke in the webhook'),
}).configure({ ref: 'webhook' })

export type Webhook = typeof WebhookSchema.infer

export const WebhooksEventWebhookRequestSchema = type({
  bounce: type('boolean').describe('Receiving server could not or would not accept message.'),
  click: type('boolean').describe(
    'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
  ),
  deferred: type('boolean').describe("Recipient's email server temporarily rejected message."),
  delivered: type('boolean').describe(
    'Message has been successfully delivered to the receiving server.',
  ),
  dropped: type('boolean').describe(
    'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
  ),
  enabled: type('boolean').describe('Indicates if the event webhook is enabled.'),
  group_resubscribe: type('boolean').describe(
    'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  ),
  group_unsubscribe: type('boolean').describe(
    'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  ),
  'oauth_client_id?': type('string').describe(
    'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
  ),
  'oauth_token_url?': type('string').describe(
    'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
  ),
  open: type('boolean').describe(
    'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
  ),
  processed: type('boolean').describe('Message has been received and is ready to be delivered.'),
  spam_report: type('boolean').describe('Recipient marked a message as spam.'),
  unsubscribe: type('boolean').describe(
    "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
  ),
  url: type('string').describe('The URL that you want the event webhook to POST to.'),
}).configure({ ref: 'webhooks-event-webhook-request' })

export type WebhooksEventWebhookRequest = typeof WebhooksEventWebhookRequestSchema.infer

export const TraitAuthorizationHeaderAuthorizationParamsSchema = resolver(type('string'))
export const TraitAutomationQueryParamsGroupByParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to("'step_id'[]"),
  ),
)
export const TraitAutomationQueryParamsStepIdsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const TraitBaseParamsAggregatedByParamsSchema = resolver(type("'day' | 'total'"))
export const TraitBaseParamsEndDateParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const TraitBaseParamsStartDateParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const TraitBaseParamsTimezoneParamsSchema = resolver(type('string'))
export const TraitDesignsQueryStringsPageSizeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const TraitDesignsQueryStringsPageTokenParamsSchema = resolver(type('string'))
export const TraitDesignsQueryStringsSummaryParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const TraitOnBehalfOfSubuserOnBehalfOfParamsSchema = resolver(type('string'))
export const TraitPaginationPageSizeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 100'),
)
export const TraitPaginationPageTokenParamsSchema = resolver(type('string'))
export const TraitSinglesendQueryParams2AbPhaseIdParamsSchema = resolver(type("'test' | 'send'"))
export const TraitSinglesendQueryParams2AbVariationIdParamsSchema = resolver(type('string.uuid'))
export const TraitSinglesendQueryParams2GroupByParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type("'ab_variation' | 'ab_phase'").array(),
    ),
  ),
)
export const TraitSinglesendQueryParamsGroupByParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type("'ab_variation' | 'ab_phase'").array(),
    ),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetAggregatedByParamsSchema = resolver(
  type("'day' | 'week' | 'month'"),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetEndDateParamsSchema = resolver(type('string'))
export const TraitStatsAdvancedQueryStringsLimitOffsetLimitParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetOffsetParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetStartDateParamsSchema = resolver(
  type('string'),
)
export const TraitStatsAdvancedStatsBaseQueryStringsAggregatedByParamsSchema = resolver(
  type("'day' | 'week' | 'month'"),
)
export const TraitStatsAdvancedStatsBaseQueryStringsEndDateParamsSchema = resolver(type('string'))
export const TraitStatsAdvancedStatsBaseQueryStringsStartDateParamsSchema = resolver(type('string'))

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const DELETEContactdbListsListIdBodyRequestBody = {
  content: { 'application/json': { schema: { nullable: true } } },
}
export const CreateIntegrationRequestRequestBody = {
  content: { 'application/json': { schema: resolver(CreateIntegrationRequestSchema) } },
}
export const DesignDuplicateInputRequestBody = {
  content: { 'application/json': { schema: resolver(DesignDuplicateInputSchema) } },
}
export const MonitorRequestBody = {
  content: { 'application/json': { schema: resolver(MonitorSchema) } },
}
export const ParseSettingRequestBody = {
  content: { 'application/json': { schema: resolver(ParseSettingSchema) } },
}
export const SegmentWriteV2RequestBody = {
  content: { 'application/json': { schema: resolver(SegmentWriteV2Schema) } },
}
export const SinglesendRequestRequestBody = {
  content: { 'application/json': { schema: resolver(SinglesendRequestSchema) } },
}
export const SuppressionsRequestRequestBody = {
  content: { 'application/json': { schema: resolver(SuppressionsRequestSchema) } },
}
export const TransactionalTemplateVersionCreateRequestBody = {
  content: { 'application/json': { schema: resolver(TransactionalTemplateVersionCreateSchema) } },
}
export const VerifiedSenderRequestSchemaRequestBody = {
  content: { 'application/json': { schema: resolver(VerifiedSenderRequestSchemaSchema) } },
}

export const TraitApiKeysErrors400Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitApiKeysErrors403Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitApiKeysErrors404Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitCancelScheduledSendsErrors400Response = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'errors?': type(
            type({ 'field?': 'string', 'help?': type({}), 'message?': 'string' }),
          ).array(),
          'id?': 'string',
        }),
      ),
    },
  },
  description: '',
}
export const TraitErrorResponse400Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitErrors400Response = {
  content: { 'application/json': { schema: resolver(ErrorsSegV2Schema) } },
  description: '',
}
export const TraitErrors404Response = { description: '' }
export const TraitErrors500Response = { description: '' }
export const TraitGlobalErrors401Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitGlobalErrors403Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitGlobalErrors404Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitGlobalErrors500Response = {
  content: {
    'application/json': {
      schema: resolver(type({ 'errors?': type(type({ 'message?': 'string' })).array() })),
    },
  },
  description: '',
}
export const TraitMailSendErrors400Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitMailSendErrors413Response = {
  content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
  description: '',
}
export const TraitMakoErrorResponse400Response = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'errors?': type(
            type({
              'error_id?': type('string').describe('The ID associated with the error.'),
              'field?': type('string | null').describe('The field that generated the error.'),
              message: type('string').describe('The error message.'),
              'parameter?': 'string',
            }),
          ).array(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse401Response = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'errors?': type(
            type({
              'error_id?': type('string').describe('The ID associated with the error.'),
              'field?': type('string | null').describe('The field that generated the error.'),
              message: type('string').describe('The error message.'),
              'parameter?': 'string',
            }),
          ).array(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse403Response = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'errors?': type(
            type({
              'error_id?': type('string').describe('The ID associated with the error.'),
              'field?': type('string | null').describe('The field that generated the error.'),
              message: type('string').describe('The error message.'),
              'parameter?': 'string',
            }),
          ).array(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse404Response = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'errors?': type(
            type({
              'error_id?': type('string').describe('The ID associated with the error.'),
              'field?': type('string | null').describe('The field that generated the error.'),
              message: type('string').describe('The error message.'),
              'parameter?': 'string',
            }),
          ).array(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse500Response = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'errors?': type(
            type({
              'error_id?': type('string').describe('The ID associated with the error.'),
              'field?': type('string | null').describe('The field that generated the error.'),
              message: type('string').describe('The error message.'),
              'parameter?': 'string',
            }),
          ).array(),
        }),
      ),
    },
  },
  description: '',
}
export const TraitPagination200Response = {
  content: { 'application/json': { schema: resolver(type({ '_metadata?': MetadataSchema })) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait400Response = {
  content: { 'application/json': { schema: resolver(SsoErrorResponseSchema) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait401Response = {
  content: { 'application/json': { schema: resolver(SsoErrorResponseSchema) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait403Response = {
  content: { 'application/json': { schema: resolver(SsoErrorResponseSchema) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait429Response = {
  content: { 'application/json': { schema: resolver(SsoErrorResponseSchema) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait500Response = {
  content: { 'application/json': { schema: resolver(SsoErrorResponseSchema) } },
  description: '',
}
