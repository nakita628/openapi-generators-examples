import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
})

export type SendersIdRequestBody = typeof SendersIdRequestBodySchema.infer

export const TNESenderIDSchema = type(
  type(
    type({ 'id?': type('number.integer').describe('The unique identifier of the sender.') }),
  ).and(SendersIdRequestBodySchema),
).and(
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

export type TNESenderID = typeof TNESenderIDSchema.infer

export const MetadataSchema = type({
  'count?': 'number.integer >= 0',
  'next?': 'string.url',
  'prev?': 'string.url',
  'self?': 'string.url',
})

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
})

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
).or('null')

export type AbtestSummary = typeof AbtestSummarySchema.infer

export const AdvancedStatsClicksSchema = type({
  'clicks?': type('number.integer').describe(
    'The number of links that were clicked in your emails.',
  ),
  'unique_clicks?': type('number.integer').describe(
    'The number of unique recipients who clicked links in your emails.',
  ),
}).describe('The individual events and their stats.')

export type AdvancedStatsClicks = typeof AdvancedStatsClicksSchema.infer

export const AdvancedStatsOpensSchema = type({
  'opens?': type('number.integer').describe(
    'The total number of times your emails were opened by recipients.',
  ),
  'unique_opens?': type('number.integer').describe(
    'The number of unique recipients who opened your emails.',
  ),
}).describe('The individual events and their stats.')

export type AdvancedStatsOpens = typeof AdvancedStatsOpensSchema.infer

export const AdvancedStatsClicksOpensSchema = type(AdvancedStatsClicksSchema)
  .and(AdvancedStatsOpensSchema)
  .describe('The individual events and their stats.')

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

export type AdvancedStatsMailboxProvider = typeof AdvancedStatsMailboxProviderSchema.infer

export const SegmentStatusResponseSchema = type({
  'error_message?': type('string').describe(
    'Describes any errors that were encountered during query validation',
  ),
  query_validation: type('string').describe(
    'Status of query validation. PENDING, VALID, or INVALID',
  ),
}).describe("Segment status indicates whether the segment's contacts will be updated periodically")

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
})

export type AllSegmentsResponse = typeof AllSegmentsResponseSchema.infer

export const ApiErrorSchema = type({ error_id: 'string', field: 'string', message: 'string' })

export type ApiError = typeof ApiErrorSchema.infer

export const ApiErrorsSchema = type({ 'errors?': type(ApiErrorSchema).array() })

export type ApiErrors = typeof ApiErrorsSchema.infer

export const ApiKeyNameIdSchema = type({
  'api_key_id?': type('string').describe('The ID of your API Key. '),
  'name?': type('string').describe('The name of your API Key.'),
})

export type ApiKeyNameId = typeof ApiKeyNameIdSchema.infer

export const ApiKeyNameIdScopesSchema = type(
  type({ 'scopes?': type('string[]').describe('The permissions this API Key has access to.') }),
).and(ApiKeyNameIdSchema)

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
})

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
})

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
})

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
})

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
})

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
})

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
).array()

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
})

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
})

export type CampaignRequest = typeof CampaignRequestSchema.infer

export const CampaignResponseSchema = type(CampaignRequestSchema).and(
  type({
    'id?': 'number.integer',
    status: type('string').describe('The status of your campaign.'),
  }),
)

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
})

export type CategoryStats = typeof CategoryStatsSchema.infer

export const CcBccEmailObjectSchema = type({
  email: type('string.email').describe("The intended recipient's email address."),
  'name?': type('string').describe("The intended recipient's name."),
})

export type CcBccEmailObject = typeof CcBccEmailObjectSchema.infer

export const ClickTrackingSchema = type({
  enable_text: type('boolean').describe(
    'Indicates if click tracking is enabled for plain text emails.',
  ),
  enabled: type('boolean').describe('Indicates if click tracking is enabled or disabled.'),
})

export type ClickTracking = typeof ClickTrackingSchema.infer

export const SelfmetadataSchema = type({
  'self?': type('string').describe('A link to this object.'),
})

export type Selfmetadata = typeof SelfmetadataSchema.infer

export const CustomFieldsByNameSchema = type({})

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
})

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
})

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
})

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
})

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
})

export type ContactImport = typeof ContactImportSchema.infer

export const CustomFieldsByIdSchema = type({})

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
})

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
})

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
})

export type ContactResponse = typeof ContactResponseSchema.infer

export const ContactdbCustomFieldSchema = type({
  'name?': type('string').describe('The name of the field'),
  'type?': type("'date' | 'text' | 'number'").describe('The type of the field.'),
})

export type ContactdbCustomField = typeof ContactdbCustomFieldSchema.infer

export const ContactdbCustomFieldWithIdSchema = type(ContactdbCustomFieldSchema).and(
  type({ 'id?': type('number').describe('The ID of the custom field.') }),
)

export type ContactdbCustomFieldWithId = typeof ContactdbCustomFieldWithIdSchema.infer

export const ContactdbCustomFieldWithIdValueSchema = type(ContactdbCustomFieldWithIdSchema).and(
  type({ 'value?': type('string | null').describe("The value of this recipient's custom field") }),
)

export type ContactdbCustomFieldWithIdValue = typeof ContactdbCustomFieldWithIdValueSchema.infer

export const ContactdbListSchema = type({
  id: type('number.integer').describe('The reference ID of your list.'),
  name: type('string').describe(
    'The name of your list. Must be unique against all other list and segment names.',
  ),
  recipient_count: type('number.integer').describe(
    'The count of recipients currently in the list.',
  ),
})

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
})

export type ContactdbRecipient = typeof ContactdbRecipientSchema.infer

export const ContactdbRecipientCountSchema = type({
  recipient_count: type('number').describe('The count of recipients.'),
})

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
})

export type ContactdbRecipientResponse = typeof ContactdbRecipientResponseSchema.infer

export const ContactdbSegmentsConditionsSchema = type({
  'and_or?': "'and' | 'or' | ''",
  field: 'string',
  operator: "'eq' | 'ne' | 'lt' | 'gt' | 'contains'",
  value: 'string',
})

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
})

export type ContactdbSegments = typeof ContactdbSegmentsSchema.infer

export const ContactdbSegmentsWithIdSchema = type(
  type({ id: type('number').describe('The ID of the segment.') }),
).and(ContactdbSegmentsSchema)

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
})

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
})

export type CreateIntegrationRequest = typeof CreateIntegrationRequestSchema.infer

export const CredentialsSchema = type({
  'permissions?': type({ 'api?': 'string', 'mail?': 'string', 'web?': 'string' }),
  'username?': 'string',
})

export type Credentials = typeof CredentialsSchema.infer

export const CustomFieldDefinitionsResponseSchema = type({
  field_type: "'Text' | 'Number' | 'Date'",
  id: 'string',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
})

export type CustomFieldDefinitionsResponse = typeof CustomFieldDefinitionsResponseSchema.infer

export const DesignDuplicateInputSchema = type({
  'editor?': type("'code' | 'design'").describe('The editor used in the UI.'),
  'name?': type('string').describe('The name of the new design.'),
})

export type DesignDuplicateInput = typeof DesignDuplicateInputSchema.infer

export const DesignCommonFieldsSchema = type(DesignDuplicateInputSchema).and(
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

export type DesignCommonFields = typeof DesignCommonFieldsSchema.infer

export const DesignInputSchema = type(
  type(DesignDuplicateInputSchema).and(DesignCommonFieldsSchema),
).and(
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
).and(DesignCommonFieldsSchema)

export type DesignOutputSummary = typeof DesignOutputSummarySchema.infer

export const DesignOutputSchema = type(DesignOutputSummarySchema).and(DesignInputSchema)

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
).array()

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
})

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
})

export type EmailActivityResponseCommonFields = typeof EmailActivityResponseCommonFieldsSchema.infer

export const EnforcedTlsRequestResponseSchema = type({
  'require_tls?': type('boolean').describe(
    'Indicates if you want to require your recipients to support TLS. ',
  ),
  'require_valid_cert?': type('boolean').describe(
    'Indicates if you want to require your recipients to have a valid certificate.',
  ),
})

export type EnforcedTlsRequestResponse = typeof EnforcedTlsRequestResponseSchema.infer

export const ErrorSchema = type({
  'error_id?': 'string',
  'field?': 'string',
  message: 'string',
  'parameter?': 'string',
})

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
}).describe('If the request is incorrect, an array of errors will be returned.')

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
}).describe('If the request is incorrect, an array of errors will be returned.')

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
})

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
})

export type EventWebhookUpdateOauthRequest = typeof EventWebhookUpdateOauthRequestSchema.infer

export const FromEmailObjectSchema = type({
  email: type('string.email').describe(
    "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
  ),
  'name?': type('string').describe('A name or title associated with the sending email address.'),
})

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
})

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
})

export type SegmentWriteV2 = typeof SegmentWriteV2Schema.infer

export const FullSegmentSchema = type(
  type(SegmentSummarySchema).and(
    type({
      contacts_sample: type(ContactResponseSchema).array(),
      'query_json?': type({}).describe('AST representation of the query DSL'),
    }),
  ),
).and(SegmentWriteV2Schema)

export type FullSegment = typeof FullSegmentSchema.infer

export const GlobalEmptyRequestSchema = type('unknown | null')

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
})

export type GlobalErrorResponseSchema = typeof GlobalErrorResponseSchemaSchema.infer

export const GlobalIdSchema = type('number.integer')

export type GlobalId = typeof GlobalIdSchema.infer

export const GoogleAnalyticsSettingsSchema = type({
  'enabled?': type('boolean').describe('Indicates if Google Analytics is enabled.'),
  'utm_campaign?': type('string').describe('The name of the campaign.'),
  'utm_content?': type('string').describe('Used to differentiate ads'),
  'utm_medium?': type('string').describe('Name of the marketing medium (e.g. "Email").'),
  'utm_source?': type('string').describe('Name of the referrer source. '),
  'utm_term?': type('string').describe('Any paid keywords.'),
})

export type GoogleAnalyticsSettings = typeof GoogleAnalyticsSettingsSchema.infer

export const InvalidEmailSchema = type({
  'created?': type('number.integer').describe(
    'A Unix timestamp indicating when the email address was added to the invalid emails list.',
  ),
  'email?': type('string.email').describe('The email address that was marked as invalid.'),
  'reason?': type('string').describe('The reason that the email address was marked as invalid.'),
})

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
})

export type IpAccessResponse = typeof IpAccessResponseSchema.infer

export const IpPoolSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The name of the IP pool.'),
})

export type IpPool = typeof IpPoolSchema.infer

export const IpPoolResponseSchema = type({
  'name?': type('string').describe('The name of the IP pool.'),
})

export type IpPoolResponse = typeof IpPoolResponseSchema.infer

export const IpWarmupResponseSchema = type(
  type({
    ip: type('string').describe('The IP address.'),
    start_date: type('number.integer').describe(
      'A Unix timestamp indicating when the IP address entered warmup mode.',
    ),
  }),
).array()

export type IpWarmupResponse = typeof IpWarmupResponseSchema.infer

export const LinkSchema = type({ 'href?': 'string', 'rel?': 'string' })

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
})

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
})

export type List = typeof ListSchema.infer

export const MailBatchIdSchema = type({ batch_id: type('string').and(/^[a-zA-Z0-9\-\_]/) })

export type MailBatchId = typeof MailBatchIdSchema.infer

export const MailSettingsAddressWhitelabelSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if you have an email address whitelist enabled. ',
  ),
  'list?': type('string[]').describe('All email addresses that are currently on the whitelist.'),
})

export type MailSettingsAddressWhitelabel = typeof MailSettingsAddressWhitelabelSchema.infer

export const MailSettingsBouncePurgeSchema = type({
  'enabled?': type('boolean').describe('Indicates if the bounce purge mail setting is enabled.'),
  'hard_bounces?': type('number.integer | null').describe(
    'The number of days after which SendGrid will purge all contacts from your hard bounces suppression lists.',
  ),
  'soft_bounces?': type('number.integer | null').describe(
    'The number of days after which SendGrid will purge all contacts from your soft bounces suppression lists.',
  ),
})

export type MailSettingsBouncePurge = typeof MailSettingsBouncePurgeSchema.infer

export const MailSettingsFooterSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if the Footer mail setting is currently enabled.',
  ),
  'html_content?': type('string').describe('The custom HTML content of your email footer.'),
  'plain_content?': type('string').describe('The plain text content of your email footer.'),
})

export type MailSettingsFooter = typeof MailSettingsFooterSchema.infer

export const MailSettingsForwardBounceSchema = type({
  'email?': type('string | null').describe(
    'The email address that you would like your bounce reports forwarded to.',
  ),
  'enabled?': type('boolean').describe(
    'Indicates if the bounce forwarding mail setting is enabled.',
  ),
})

export type MailSettingsForwardBounce = typeof MailSettingsForwardBounceSchema.infer

export const MailSettingsForwardSpamSchema = type({
  'email?': type('string').describe(
    'The email address where you would like the spam reports to be forwarded.',
  ),
  'enabled?': type('boolean').describe('Indicates if the Forward Spam setting is enabled.'),
})

export type MailSettingsForwardSpam = typeof MailSettingsForwardSpamSchema.infer

export const MailSettingsPatchSchema = type({
  'email?': type('string').describe('The email address of the recipient.'),
  'enabled?': type('boolean').describe('Indicates if the mail setting is enabled.'),
})

export type MailSettingsPatch = typeof MailSettingsPatchSchema.infer

export const MailSettingsTemplateSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if the legacy email template setting is enabled.',
  ),
  'html_content?': type('string').describe(
    'The HTML content that you want to use for your legacy email template.',
  ),
})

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
})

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
})

export type Message = typeof MessageSchema.infer

export const MonitorSchema = type({
  email: type('string.email').describe(
    'The email address to which Sendgrid should send emails for monitoring.',
  ),
  frequency: type('number').describe(
    'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
  ),
})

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
})

export type ParseSetting = typeof ParseSettingSchema.infer

export const PartnerSettingsNewRelicSchema = type({
  'enable_subuser_statistics?': type('boolean').describe(
    'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
  ),
  enabled: type('boolean').describe('Indicates if this setting is enabled. '),
  license_key: type('string').describe('The license key provided with your New Relic account.'),
})

export type PartnerSettingsNewRelic = typeof PartnerSettingsNewRelicSchema.infer

export const ReplyToEmailObjectSchema = type({
  email: type('string.email').describe(
    'The email address where any replies or bounces will be returned.',
  ),
  'name?': type('string').describe('A name or title associated with the `reply_to` email address.'),
})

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
).array()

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
})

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
})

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
})

export type SegmentResponse = typeof SegmentResponseSchema.infer

export const SegmentSummaryV2Schema = type({
  'results?': type(SegmentSummarySchema).array(),
}).describe('')

export type SegmentSummaryV2 = typeof SegmentSummaryV2Schema.infer

export const SegmentUpdateSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the segment.'),
  'query_dsl?': type('string').describe(
    'SQL query which will filter contacts based on the conditions provided',
  ),
})

export type SegmentUpdate = typeof SegmentUpdateSchema.infer

export const SegmentWriteSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  query_dsl: type('string').describe('Use this field for adding your query string.'),
})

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
})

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
).and(type({ nickname: 'unknown', address: 'unknown', city: 'unknown', country: 'unknown' }))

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
})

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
})

export type SinglesendRequest = typeof SinglesendRequestSchema.infer

export const SinglesendResponseSchema = type(SinglesendRequestSchema).and(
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
})

export type SinglesendResponseShort = typeof SinglesendResponseShortSchema.infer

export const SinglesendScheduleSchema = type({
  send_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
  ),
  'status?': "'draft' | 'scheduled' | 'triggered'",
})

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
})

export type SinglesendSearch = typeof SinglesendSearchSchema.infer

export const SinglesendWarningSchema = type({
  'warnings?': type(
    type({ 'field?': 'string', 'message?': 'string', 'warning_id?': 'string' }),
  ).array(),
})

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
})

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
})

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
).array()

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
})

export type SsoCertificateBody = typeof SsoCertificateBodySchema.infer

export const SsoErrorResponseSchema = type(
  type({ 'error_id?': 'string', 'field?': 'string | null', 'message?': 'string' }),
).array()

export type SsoErrorResponse = typeof SsoErrorResponseSchema.infer

export const SsoIntegrationSchema = type(CreateIntegrationRequestSchema).and(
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

export type SsoIntegration = typeof SsoIntegrationSchema.infer

export const SsoTeammateCommonFieldsSchema = type({
  email: type('string.email').describe(
    'The Teammate’s email address. This email address will also function as the Teammate’s username and must match the address assigned to the user in your IdP. This address cannot be changed after the Teammate is created.',
  ),
  first_name: type('string').describe('The Teammate’s first name.'),
  'is_admin?': type('boolean').describe('Indicates if the Teammate has admin permissions.'),
  'is_read_only?': type('boolean').describe('Indicates if the Teammate has read_only permissions.'),
  last_name: type('string').describe('The Teammate’s last name.'),
})

export type SsoTeammateCommonFields = typeof SsoTeammateCommonFieldsSchema.infer

export const SsoTeammateRequestSchema = type(SsoTeammateCommonFieldsSchema).and(
  type({ scopes: type('string[]').describe('The permission scopes assigned to the Teammate.') }),
)

export type SsoTeammateRequest = typeof SsoTeammateRequestSchema.infer

export const SsoTeammateResponseSchema = type(SsoTeammateCommonFieldsSchema).and(
  type({
    'is_sso?': type('boolean').describe(
      'Indicates if the Teammate authenticates with SendGrid using SSO or with a username and password.',
    ),
    'username?': type('string').describe("This should be set to the Teammate's email address."),
  }),
)

export type SsoTeammateResponse = typeof SsoTeammateResponseSchema.infer

export const SsoTeammatesPatchResponseSchema = type(SsoTeammateResponseSchema).and(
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

export type SsoTeammatesPatchResponse = typeof SsoTeammatesPatchResponseSchema.infer

export const StatsAdvancedGlobalStatsSchema = type(AdvancedStatsClicksOpensSchema).and(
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

export type StatsAdvancedGlobalStats = typeof StatsAdvancedGlobalStatsSchema.infer

export const StatsAdvancedStatsBaseSchemaSchema = type(
  type({
    'date?': type('string').describe('The date the stats were gathered.'),
    'stats?': type(type({ 'metrics?': type({}) }))
      .array()
      .describe('The individual email activity stats.'),
  }),
).array()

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
})

export type SubscriptionTrackingSettings = typeof SubscriptionTrackingSettingsSchema.infer

export const SubuserSchema = type({
  disabled: type('boolean').describe('Whether or not the user is enabled or disabled.'),
  email: type('string.email').describe('The email address to contact this subuser.'),
  id: type('number').describe('The ID of this subuser.'),
  username: type('string').describe('The name by which this subuser will be referred.'),
})

export type Subuser = typeof SubuserSchema.infer

export const SubuserPostSchema = type({
  'authorization_token?': 'string',
  'credit_allocation?': type({ 'type?': 'string' }),
  email: type('string.email').describe('The email address for this subuser.'),
  'signup_session_token?': 'string',
  user_id: type('number').describe('The user ID for this subuser.'),
  username: type('string').describe('The username of the subuser.'),
})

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
})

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
})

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
})

export type SuppressionGroup = typeof SuppressionGroupSchema.infer

export const SuppressionsRequestSchema = type({
  recipient_emails: type('string.email[]').describe('The array of email addresses to add or find.'),
})

export type SuppressionsRequest = typeof SuppressionsRequestSchema.infer

export const ToEmailArraySchema = type(
  type({
    email: type('string.email').describe("The intended recipient's email address."),
    'name?': type('string').describe("The intended recipient's name."),
  }),
).array()

export type ToEmailArray = typeof ToEmailArraySchema.infer

export const TransactionalTemplateWarningSchema = type({
  'message?': type('string').describe('Warning message for the user'),
})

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
})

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
})

export type TransactionalTemplatesTemplateLean =
  typeof TransactionalTemplatesTemplateLeanSchema.infer

export const TransactionalTemplateSchema = type(TransactionalTemplatesTemplateLeanSchema).and(
  type({ 'warning?': TransactionalTemplateWarningSchema }),
)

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
})

export type TransactionalTemplateVersionCreate =
  typeof TransactionalTemplateVersionCreateSchema.infer

export const TransactionalTemplateVersionOutputSchema = type(
  type(type({ 'warnings?': type(TransactionalTemplateWarningSchema).array() })).and(
    TransactionalTemplateVersionCreateSchema,
  ),
).and(TransactionalTemplatesVersionOutputLeanSchema)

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
})

export type UserProfile = typeof UserProfileSchema.infer

export const UserScheduledSendStatusSchema = type(MailBatchIdSchema).and(
  type({
    status: type("'cancel' | 'pause'").describe('The status of the scheduled send.'),
  }).describe('The status of the scheduled send.'),
)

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
})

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
})

export type VerifiedSenderResponseSchema = typeof VerifiedSenderResponseSchemaSchema.infer

export const WebhookSchema = type({
  nonce: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The one time nonce to use when "signature" is "hmac-sha1"'),
  url: type('string').describe('The URL to invoke in the webhook'),
})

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
})

export type WebhooksEventWebhookRequest = typeof WebhooksEventWebhookRequestSchema.infer

export const TraitAuthorizationHeaderAuthorizationParamsSchema = type('string')
export const TraitAutomationQueryParamsGroupByParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to("'step_id'[]"),
)
export const TraitAutomationQueryParamsStepIdsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const TraitBaseParamsAggregatedByParamsSchema = type("'day' | 'total'")
export const TraitBaseParamsEndDateParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const TraitBaseParamsStartDateParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const TraitBaseParamsTimezoneParamsSchema = type('string')
export const TraitDesignsQueryStringsPageSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const TraitDesignsQueryStringsPageTokenParamsSchema = type('string')
export const TraitDesignsQueryStringsSummaryParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const TraitOnBehalfOfSubuserOnBehalfOfParamsSchema = type('string')
export const TraitPaginationPageSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 100')
export const TraitPaginationPageTokenParamsSchema = type('string')
export const TraitSinglesendQueryParams2AbPhaseIdParamsSchema = type("'test' | 'send'")
export const TraitSinglesendQueryParams2AbVariationIdParamsSchema = type('string.uuid')
export const TraitSinglesendQueryParams2GroupByParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'ab_variation' | 'ab_phase'").array(),
  ),
)
export const TraitSinglesendQueryParamsGroupByParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'ab_variation' | 'ab_phase'").array(),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetAggregatedByParamsSchema = type(
  "'day' | 'week' | 'month'",
)
export const TraitStatsAdvancedQueryStringsLimitOffsetEndDateParamsSchema = type('string')
export const TraitStatsAdvancedQueryStringsLimitOffsetLimitParamsSchema = type('string').pipe(
  (data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  },
)
export const TraitStatsAdvancedQueryStringsLimitOffsetOffsetParamsSchema = type('string').pipe(
  (data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  },
)
export const TraitStatsAdvancedQueryStringsLimitOffsetStartDateParamsSchema = type('string')
export const TraitStatsAdvancedStatsBaseQueryStringsAggregatedByParamsSchema = type(
  "'day' | 'week' | 'month'",
)
export const TraitStatsAdvancedStatsBaseQueryStringsEndDateParamsSchema = type('string')
export const TraitStatsAdvancedStatsBaseQueryStringsStartDateParamsSchema = type('string')

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const DELETEContactdbListsListIdBodyRequestBody = {
  content: { 'application/json': { schema: { nullable: true } } },
}
export const CreateIntegrationRequestRequestBody = {
  content: { 'application/json': { schema: CreateIntegrationRequestSchema } },
}
export const DesignDuplicateInputRequestBody = {
  content: { 'application/json': { schema: DesignDuplicateInputSchema } },
}
export const MonitorRequestBody = { content: { 'application/json': { schema: MonitorSchema } } }
export const ParseSettingRequestBody = {
  content: { 'application/json': { schema: ParseSettingSchema } },
}
export const SegmentWriteV2RequestBody = {
  content: { 'application/json': { schema: SegmentWriteV2Schema } },
}
export const SinglesendRequestRequestBody = {
  content: { 'application/json': { schema: SinglesendRequestSchema } },
}
export const SuppressionsRequestRequestBody = {
  content: { 'application/json': { schema: SuppressionsRequestSchema } },
}
export const TransactionalTemplateVersionCreateRequestBody = {
  content: { 'application/json': { schema: TransactionalTemplateVersionCreateSchema } },
}
export const VerifiedSenderRequestSchemaRequestBody = {
  content: { 'application/json': { schema: VerifiedSenderRequestSchemaSchema } },
}

export const TraitApiKeysErrors400Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitApiKeysErrors403Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitApiKeysErrors404Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitCancelScheduledSendsErrors400Response = {
  content: {
    'application/json': {
      schema: type({
        'errors?': type(
          type({ 'field?': 'string', 'help?': type({}), 'message?': 'string' }),
        ).array(),
        'id?': 'string',
      }),
    },
  },
  description: '',
}
export const TraitErrorResponse400Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitErrors400Response = {
  content: { 'application/json': { schema: ErrorsSegV2Schema } },
  description: '',
}
export const TraitErrors404Response = { description: '' }
export const TraitErrors500Response = { description: '' }
export const TraitGlobalErrors401Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitGlobalErrors403Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitGlobalErrors404Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitGlobalErrors500Response = {
  content: {
    'application/json': {
      schema: type({ 'errors?': type(type({ 'message?': 'string' })).array() }),
    },
  },
  description: '',
}
export const TraitMailSendErrors400Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitMailSendErrors413Response = {
  content: { 'application/json': { schema: GlobalErrorResponseSchemaSchema } },
  description: '',
}
export const TraitMakoErrorResponse400Response = {
  content: {
    'application/json': {
      schema: type({
        'errors?': type(
          type({
            'error_id?': type('string').describe('The ID associated with the error.'),
            'field?': type('string | null').describe('The field that generated the error.'),
            message: type('string').describe('The error message.'),
            'parameter?': 'string',
          }),
        ).array(),
      }),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse401Response = {
  content: {
    'application/json': {
      schema: type({
        'errors?': type(
          type({
            'error_id?': type('string').describe('The ID associated with the error.'),
            'field?': type('string | null').describe('The field that generated the error.'),
            message: type('string').describe('The error message.'),
            'parameter?': 'string',
          }),
        ).array(),
      }),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse403Response = {
  content: {
    'application/json': {
      schema: type({
        'errors?': type(
          type({
            'error_id?': type('string').describe('The ID associated with the error.'),
            'field?': type('string | null').describe('The field that generated the error.'),
            message: type('string').describe('The error message.'),
            'parameter?': 'string',
          }),
        ).array(),
      }),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse404Response = {
  content: {
    'application/json': {
      schema: type({
        'errors?': type(
          type({
            'error_id?': type('string').describe('The ID associated with the error.'),
            'field?': type('string | null').describe('The field that generated the error.'),
            message: type('string').describe('The error message.'),
            'parameter?': 'string',
          }),
        ).array(),
      }),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse500Response = {
  content: {
    'application/json': {
      schema: type({
        'errors?': type(
          type({
            'error_id?': type('string').describe('The ID associated with the error.'),
            'field?': type('string | null').describe('The field that generated the error.'),
            message: type('string').describe('The error message.'),
            'parameter?': 'string',
          }),
        ).array(),
      }),
    },
  },
  description: '',
}
export const TraitPagination200Response = {
  content: { 'application/json': { schema: type({ '_metadata?': MetadataSchema }) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait400Response = {
  content: { 'application/json': { schema: SsoErrorResponseSchema } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait401Response = {
  content: { 'application/json': { schema: SsoErrorResponseSchema } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait403Response = {
  content: { 'application/json': { schema: SsoErrorResponseSchema } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait429Response = {
  content: { 'application/json': { schema: SsoErrorResponseSchema } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait500Response = {
  content: { 'application/json': { schema: SsoErrorResponseSchema } },
  description: '',
}

export const getAccessSettingsActivityHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      result: type(
        type({
          allowed: type('boolean').describe(
            'Indicates if the IP address was granted access to the account.',
          ),
          auth_method: type('string').describe(
            'The authentication method used when attempting access.',
          ),
          first_at: type('number.integer').describe(
            'A Unix timestamp indicating when the first access attempt was made.',
          ),
          ip: type('string').describe('The IP addressed used during the access attempt.'),
          last_at: type('number.integer').describe(
            'A Unix timestamp indicating when the most recent access attempt was made',
          ),
          location: type('string').describe(
            'The geographic location from which the access attempt originated.',
          ),
        }),
      )
        .array()
        .describe('An array containing the IPs that recently attempted to access your account.'),
    })['~standard'],
  },
})

export const getAccessSettingsWhitelistHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': IpAccessResponseSchema['~standard'] },
})

export const postAccessSettingsWhitelistHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      ips: type(type({ ip: type('string').describe('An IP address that you want to allow.') }))
        .array()
        .describe('An array containing the IP(s) you want to allow.'),
    })['~standard'],
  },
  response: { '~standard': IpAccessResponseSchema['~standard'] },
})

export const deleteAccessSettingsWhitelistHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ids?': type('number.integer[]').describe(
        'An array of the IDs of the IP address that you want to remove from your allow list.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getAccessSettingsWhitelistRuleIdHandler = defineHandler({
  param: { '~standard': type({ rule_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': IpAccessResponseSchema['~standard'] },
})

export const deleteAccessSettingsWhitelistRuleIdHandler = defineHandler({
  param: { '~standard': type({ rule_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getAlertsHandler = defineHandler({
  header: {
    '~standard': type({ 'authorization?': 'string', 'on-behalf-of?': 'string' })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        created_at: type('number.integer').describe(
          'A Unix timestamp indicating when the alert was created.',
        ),
        email_to: type('string').describe('The email address that the alert will be sent to.'),
        'frequency?': type('string').describe(
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
        ),
        id: type('number.integer').describe('The ID of the alert.'),
        'percentage?': type('number.integer').describe(
          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
        ),
        type: type("'usage_limit' | 'stats_notification'").describe('The type of alert.'),
        'updated_at?': type('number.integer').describe(
          'A Unix timestamp indicating when the alert was last modified.',
        ),
      }),
    )
      .array()
      .describe('The list of alerts.')['~standard'],
  },
})

export const postAlertsHandler = defineHandler({
  header: {
    '~standard': type({ 'authorization?': 'string', 'on-behalf-of?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      email_to: type('string.email | null').describe(
        'The email address the alert will be sent to.\nExample: test@example.com',
      ),
      'frequency?': type('string').describe(
        'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
      ),
      'percentage?': type('number.integer').describe(
        'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
      ),
      type: type("'stats_notification' | 'usage_limit'").describe(
        'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      created_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was created.',
      ),
      email_to: type('string.email').describe('The email address that the alert will be sent to.'),
      'frequency?': type('string').describe(
        'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
      ),
      id: type('number.integer').describe('The ID of the alert.'),
      'percentage?': type('number.integer').describe(
        '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      ),
      type: type('string').describe('The type of alert.'),
      updated_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was last modified.',
      ),
    })['~standard'],
  },
})

export const getAlertsAlertIdHandler = defineHandler({
  param: {
    '~standard': type({
      alert_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'authorization?': 'string', 'on-behalf-of?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      created_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was created.',
      ),
      email_to: type('string').describe('The email address that the alert will be sent to.'),
      'frequency?': type('string').describe(
        'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
      ),
      id: type('number.integer').describe('The ID of the alert.'),
      'percentage?': type('number.integer').describe(
        'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      ),
      type: type("'usage_alert' | 'stats_notification'").describe('The type of alert.'),
      updated_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was last modified.',
      ),
    })['~standard'],
  },
})

export const deleteAlertsAlertIdHandler = defineHandler({
  param: {
    '~standard': type({
      alert_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchAlertsAlertIdHandler = defineHandler({
  param: {
    '~standard': type({
      alert_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'email_to?': type('string').describe(
        'The new email address you want your alert to be sent to.\nExample: test@example.com',
      ),
      'frequency?': type('string').describe(
        'The new frequency at which to send the stats_notification alert.\nExample: monthly',
      ),
      'percentage?': type('number.integer').describe(
        'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      created_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was created.',
      ),
      email_to: type('string').describe('The email address that the alert will be sent to.'),
      'frequency?': type('string').describe(
        'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
      ),
      id: type('number.integer').describe('The ID of the alert.'),
      'percentage?': type('number.integer').describe(
        'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      ),
      type: type("'usage_alert' | 'stats_notification'").describe('The type of alert.'),
      updated_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was last modified.',
      ),
    })['~standard'],
  },
})

export const getApiKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({ 'result?': type(ApiKeyNameIdSchema).array() })['~standard'] },
})

export const postApiKeysHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The name you will use to describe this API Key.'),
      'scopes?': type('string[]').describe(
        'The individual permissions that you are giving to this API Key.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'api_key?': 'string',
      'api_key_id?': 'string',
      'name?': 'string',
      'scopes?': 'string[]',
    })['~standard'],
  },
})

export const getApiKeysApiKeyIdHandler = defineHandler({
  param: { '~standard': type({ api_key_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'result?': type(ApiKeyNameIdScopesSchema).array() })['~standard'],
  },
})

export const putApiKeysApiKeyIdHandler = defineHandler({
  param: { '~standard': type({ api_key_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': type({ name: 'string', 'scopes?': 'string[]' })['~standard'] },
  response: { '~standard': ApiKeyNameIdScopesSchema['~standard'] },
})

export const deleteApiKeysApiKeyIdHandler = defineHandler({
  param: { '~standard': type({ api_key_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
})

export const patchApiKeysApiKeyIdHandler = defineHandler({
  param: { '~standard': type({ api_key_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({ name: type('string').describe('The new name of the API Key.') })[
      '~standard'
    ],
  },
  response: { '~standard': ApiKeyNameIdSchema['~standard'] },
})

export const getAsmGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type(SuppressionGroupSchema).array()['~standard'] },
})

export const postAsmGroupsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': SuppressionGroupRequestBaseSchema['~standard'] },
  response: {
    '~standard': type({
      description: type('string').describe('A brief description of the suppression group.'),
      id: type('number.integer').describe('The ID of the suppression group.'),
      is_default: type('boolean').describe('Indicates if this is the default suppression group.'),
      name: type('string').describe('The name of the suppression group.'),
    })['~standard'],
  },
})

export const getAsmGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(SuppressionGroupRequestBaseSchema).and(
      type({
        id: type('number.integer').describe('The ID of the suppression group.'),
        'last_email_sent_at?': 'string | null',
        'unsubscribes?': type('number.integer').describe(
          'The number of unsubscribes, or suppressions, in this group.',
        ),
      }),
    )['~standard'],
  },
})

export const deleteAsmGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchAsmGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': SuppressionGroupRequestBaseSchema['~standard'] },
  response: { '~standard': SuppressionGroupSchema['~standard'] },
})

export const getAsmGroupsGroupIdSuppressionsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type('string.email[]').describe(
      'The list of email addresses belonging to the given suppression group.',
    )['~standard'],
  },
})

export const postAsmGroupsGroupIdSuppressionsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': SuppressionsRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'recipient_emails?': type('string.email[]').describe(
        'The email addresses you added to the unsubscribe group',
      ),
    })['~standard'],
  },
})

export const postAsmGroupsGroupIdSuppressionsSearchHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': SuppressionsRequestSchema['~standard'] },
  response: {
    '~standard': type('string.email[]').describe(
      'The email address from your search that do exist in the suppression group.',
    )['~standard'],
  },
})

export const deleteAsmGroupsGroupIdSuppressionsEmailHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string', email: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type('unknown | null')['~standard'] },
})

export const getAsmSuppressionsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        created_at: type('number.integer').describe(
          'A UNIX timestamp indicating when the suppression was created.',
        ),
        email: type('string').describe('The email address that was suppressed.'),
        group_id: type('number.integer').describe(
          'The id of the suppression group that this email address belongs to.',
        ),
        group_name: type('string').describe(
          'The name of the suppression group that this email address belongs to.',
        ),
      }),
    ).array()['~standard'],
  },
})

export const postAsmSuppressionsGlobalHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': SuppressionsRequestSchema['~standard'] },
  response: {
    '~standard': type({
      recipient_emails: type('string.email[]').describe(
        'The email addresses that are globally suppressed',
      ),
    })['~standard'],
  },
})

export const getAsmSuppressionsGlobalEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      recipient_email: type('string.email').describe(
        'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
      ),
    })['~standard'],
  },
})

export const deleteAsmSuppressionsGlobalEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getAsmSuppressionsEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      suppressions: type(
        type({
          description: type('string').describe('The description of the suppression group.'),
          id: type('number.integer').describe('The id of the suppression group.'),
          is_default: type('boolean').describe(
            'Indicates if the suppression group  is set as the default.',
          ),
          name: type('string').describe('The name of the suppression group.'),
          suppressed: type('boolean').describe(
            'Indicates if the given email address is suppressed for this group.',
          ),
        }),
      )
        .array()
        .describe('The array of suppression groups.'),
    })['~standard'],
  },
})

export const getBrowsersStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'browsers?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': "'day' | 'week' | 'month'",
      start_date: 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'date?': type('string').describe('The date that the statistics were gathered.'),
        'stats?': type(
          type({
            'metrics?': AdvancedStatsClicksSchema,
            'name?': type('string').describe('The name of the specific segmentation.'),
            'type?': type('string').describe('The type of segmentation.'),
          }),
        )
          .array()
          .describe('The list of statistics.'),
      }),
    ).array()['~standard'],
  },
})

export const getCampaignsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({ 'result?': type(CampaignResponseSchema).array() })['~standard'] },
})

export const postCampaignsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': CampaignRequestSchema['~standard'] },
  response: { '~standard': CampaignResponseSchema['~standard'] },
})

export const getCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'categories?': 'string[]',
      'custom_unsubscribe_url?': 'string',
      'html_content?': 'string',
      'id?': 'number.integer',
      'ip_pool?': 'string',
      'list_ids?': 'number.integer[]',
      'plain_content?': 'string',
      'segment_ids?': 'number.integer[]',
      'sender_id?': 'number.integer',
      'status?': 'string',
      'subject?': 'string',
      'suppression_group_id?': 'number.integer',
      'title?': 'string',
    })['~standard'],
  },
})

export const deleteCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type('unknown | null')['~standard'] },
})

export const patchCampaignsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      categories: type('string[]').describe('The categories you want to tag on this campaign.'),
      html_content: type('string').describe('The HTML content of this campaign.'),
      plain_content: type('string').describe('The plain content of this campaign.'),
      subject: type('string').describe('The subject line for your campaign.'),
      title: type('string').describe('The title of the campaign.'),
    })['~standard'],
  },
  response: { '~standard': CampaignResponseSchema['~standard'] },
})

export const getCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      send_at: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const postCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      send_at: type('number.integer').describe(
        'The unix timestamp for the date and time you would like your campaign to be sent out.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('number.integer').describe('The campaign ID.'),
      send_at: type('number.integer').describe(
        'The date time you scheduled your campaign to be sent.',
      ),
      status: type("'Scheduled'").describe('The status of your campaign.'),
    })['~standard'],
  },
})

export const deleteCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type('unknown | null')['~standard'] },
})

export const patchCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      send_at: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('number.integer').describe('The campaign ID'),
      send_at: type('number.integer').describe('The unix timestamp to send the campaign.'),
      status: type('string').describe('The status of the schedule.'),
    })['~standard'],
  },
})

export const postCampaignsCampaignIdSchedulesNowHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      status: 'string',
    })['~standard'],
  },
})

export const postCampaignsCampaignIdSchedulesTestHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      to: type('string.email').describe('The email address that should receive the test campaign.'),
    })['~standard'],
  },
  response: { '~standard': type({ to: 'string' })['~standard'] },
})

export const getCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'category?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        category: type('string').describe('A category used to group emails by broad topic.'),
      }),
    ).array()['~standard'],
  },
})

export const getCategoriesStatsHandler = defineHandler({
  query: {
    '~standard': type({
      start_date: 'string',
      'end_date?': 'string',
      categories: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 500'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': "'day' | 'week' | 'month'",
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type(CategoryStatsSchema).array()['~standard'] },
})

export const getCategoriesStatsSumsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_by_metric?': 'string',
      'sort_by_direction?': "'desc' | 'asc'",
      start_date: 'string',
      'end_date?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': "'day' | 'week' | 'month'",
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': CategoryStatsSchema['~standard'] },
})

export const getClientsStatsHandler = defineHandler({
  query: {
    '~standard': type({
      start_date: 'string',
      'end_date?': 'string',
      'aggregated_by?': "'day' | 'week' | 'month'",
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'date?': type('string').describe('The date that the statistics were gathered.'),
        'stats?': type(
          type({
            'metrics?': AdvancedStatsOpensSchema,
            'name?': type('string').describe('The name of the specific segmentation.'),
            'type?': type('string').describe('The type of segmentation.'),
          }),
        )
          .array()
          .describe('The list of statistics.'),
      }),
    ).array()['~standard'],
  },
})

export const getClientsClientTypeStatsHandler = defineHandler({
  param: {
    '~standard': type({ client_type: "'phone' | 'tablet' | 'webmail' | 'desktop'" })['~standard'],
  },
  query: {
    '~standard': type({
      start_date: 'string',
      'end_date?': 'string',
      'aggregated_by?': "'day' | 'week' | 'month'",
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'date?': type('string').describe('The date that the statistics were gathered.'),
        'stats?': type(
          type({
            'metrics?': AdvancedStatsOpensSchema,
            'name?': type('string').describe('The name of the specific segmentation.'),
            'type?': type('string').describe('The type of segmentation.'),
          }),
        )
          .array()
          .describe('The list of statistics.'),
      }),
    ).array()['~standard'],
  },
})

export const getContactdbCustomFieldsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({ custom_fields: type(ContactdbCustomFieldWithIdSchema).array() })[
      '~standard'
    ],
  },
})

export const postContactdbCustomFieldsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': type({ 'name?': 'string', 'type?': 'string' })['~standard'] },
  response: { '~standard': ContactdbCustomFieldWithIdSchema['~standard'] },
})

export const getContactdbCustomFieldsCustomFieldIdHandler = defineHandler({
  param: {
    '~standard': type({
      custom_field_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': ContactdbCustomFieldWithIdSchema['~standard'] },
})

export const deleteContactdbCustomFieldsCustomFieldIdHandler = defineHandler({
  param: {
    '~standard': type({
      custom_field_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': GlobalErrorResponseSchemaSchema['~standard'] },
})

export const getContactdbListsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({ lists: type(ContactdbListSchema).array() })['~standard'] },
})

export const postContactdbListsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': ContactdbListSchema['~standard'] },
})

export const deleteContactdbListsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': type('number.integer[]')['~standard'] },
  response: { '~standard': type('unknown | null')['~standard'] },
})

export const getContactdbListsListIdHandler = defineHandler({
  param: { '~standard': type({ list_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'list_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': ContactdbListSchema['~standard'] },
})

export const deleteContactdbListsListIdHandler = defineHandler({
  param: { '~standard': type({ list_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'delete_contacts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': type('unknown | null')['~standard'] },
  response: { '~standard': type('unknown | null')['~standard'] },
})

export const patchContactdbListsListIdHandler = defineHandler({
  param: { '~standard': type({ list_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({ name: type('string').describe('The new name for your list. ') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'id?': type('number.integer').describe('The ID of the list'),
      'name?': type('string').describe('The new name for the list'),
      'recipient_count?': type('number.integer').describe('The number of recipients on the list'),
    })['~standard'],
  },
})

export const getContactdbListsListIdRecipientsHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'recipients?': type(ContactdbRecipientSchema).array() })['~standard'],
  },
})

export const postContactdbListsListIdRecipientsHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': type('number.integer[]')['~standard'] },
  response: { '~standard': type('unknown | null')['~standard'] },
})

export const postContactdbListsListIdRecipientsRecipientIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      recipient_id: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type('unknown | null')['~standard'] },
})

export const deleteContactdbListsListIdRecipientsRecipientIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      recipient_id: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      recipient_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': type('unknown | null')['~standard'] },
  response: { '~standard': type('unknown | null')['~standard'] },
})

export const getContactdbRecipientsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({ recipients: type(type({})).array() })['~standard'] },
})

export const postContactdbRecipientsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        'age?': 'number.integer',
        email: type('string.email').describe('The email address of the recipient.'),
        'first_name?': type('string').describe('The first name of the recipient.'),
        'last_name?': type('string').describe('The last name of the recipient.'),
      }),
    ).array()['~standard'],
  },
  response: { '~standard': ContactdbRecipientResponseSchema['~standard'] },
})

export const deleteContactdbRecipientsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchContactdbRecipientsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        email: 'string.email',
        'first_name?': type('string').describe(
          'The first name of the recipient. This is one of the default custom fields.',
        ),
        'last_name?': type('string').describe(
          'The last name of the recipient. This is one of the default custom fields.',
        ),
      }),
    ).array()['~standard'],
  },
  response: { '~standard': ContactdbRecipientResponseSchema['~standard'] },
})

export const getContactdbRecipientsBillableCountHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': ContactdbRecipientCountSchema['~standard'] },
})

export const getContactdbRecipientsCountHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': ContactdbRecipientCountSchema['~standard'] },
})

export const getContactdbRecipientsSearchHandler = defineHandler({
  query: { '~standard': type({ '{field_name}?': 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'recipients?': type(ContactdbRecipientSchema).array() })['~standard'],
  },
})

export const postContactdbRecipientsSearchHandler = defineHandler({
  json: {
    '~standard': type({
      conditions: 'unknown[]',
      list_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'recipient_count?': 'number.integer',
      'recipients?': type(
        type({
          'created_at?': 'number.integer',
          'custom_fields?': type(
            type({
              'id?': 'number.integer',
              'name?': 'string',
              'type?': 'string',
              'value?': 'number.integer | string',
            }),
          ).array(),
          'email?': 'string',
          'first_name?': 'string',
          'id?': 'string',
          'last_clicked?': 'number.integer',
          'last_emailed?': 'number.integer',
          'last_opened?': 'number.integer',
          'updated_at?': 'number.integer',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getContactdbRecipientsRecipientIdHandler = defineHandler({
  param: { '~standard': type({ recipient_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': ContactdbRecipientSchema['~standard'] },
})

export const deleteContactdbRecipientsRecipientIdHandler = defineHandler({
  param: { '~standard': type({ recipient_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getContactdbRecipientsRecipientIdListsHandler = defineHandler({
  param: { '~standard': type({ recipient_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({ 'lists?': type(ContactdbListSchema).array() })['~standard'] },
})

export const getContactdbReservedFieldsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'reserved_fields?': type(type({ 'name?': 'string', 'type?': 'string' })).array(),
    })['~standard'],
  },
})

export const getContactdbSegmentsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({ segments: type(ContactdbSegmentsSchema).array() })['~standard'] },
})

export const postContactdbSegmentsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': ContactdbSegmentsSchema['~standard'] },
  response: { '~standard': ContactdbSegmentsWithIdSchema['~standard'] },
})

export const getContactdbSegmentsSegmentIdHandler = defineHandler({
  param: { '~standard': type({ segment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      segment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': ContactdbSegmentsSchema['~standard'] },
})

export const deleteContactdbSegmentsSegmentIdHandler = defineHandler({
  param: { '~standard': type({ segment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'delete_contacts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': type('unknown | null')['~standard'] },
  response: { '~standard': type('unknown | null')['~standard'] },
})

export const patchContactdbSegmentsSegmentIdHandler = defineHandler({
  param: { '~standard': type({ segment_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'segment_id?': 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'conditions?': type(ContactdbSegmentsConditionsSchema)
        .array()
        .describe('The conditions by which this segment should be created.'),
      'list_id?': type('number').describe(
        'The list ID you would like this segment to be built from.',
      ),
      name: 'string',
    })['~standard'],
  },
  response: { '~standard': ContactdbSegmentsSchema['~standard'] },
})

export const getContactdbSegmentsSegmentIdRecipientsHandler = defineHandler({
  param: {
    '~standard': type({
      segment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({ recipients: type(ContactdbRecipientSchema).array() })['~standard'],
  },
})

export const getContactdbStatusHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'status?': type(
        type({
          '?': 'string',
          'id?': type('string').describe(
            'Valid values are "worker_delay" and "worker_delay_seconds" (the second value appears only if "worker_delay" has a value of "delayed").',
          ),
          'value?': type('string').describe(
            'Valid values for the ID "worker_delay" are "OK" or "Delayed". Valid values for the ID "worker_delay_seconds" is the time of delay to upload.',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getDesignsHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page_token?': 'string',
      'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_metadata?': MetadataSchema,
      'result?': type(DesignOutputSummarySchema).array(),
    })['~standard'],
  },
})

export const postDesignsHandler = defineHandler({
  json: { '~standard': DesignInputSchema['~standard'] },
  response: { '~standard': DesignOutputSchema['~standard'] },
})

export const getDesignsPreBuiltsHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page_token?': 'string',
      'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_metadata?': MetadataSchema,
      'result?': type(DesignOutputSummarySchema).array(),
    })['~standard'],
  },
})

export const getDesignsPreBuiltsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DesignOutputSchema['~standard'] },
})

export const postDesignsPreBuiltsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': DesignDuplicateInputSchema['~standard'] },
  response: { '~standard': DesignOutputSchema['~standard'] },
})

export const getDesignsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DesignOutputSchema['~standard'] },
})

export const postDesignsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': DesignDuplicateInputSchema['~standard'] },
  response: { '~standard': DesignOutputSchema['~standard'] },
})

export const deleteDesignsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchDesignsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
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
      'html_content?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
        )
        .describe('The HTML content of the Design.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Name of the Design.'),
      'plain_content?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
        )
        .describe('Plain text content of the Design.'),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('Subject of the Design.'),
    })['~standard'],
  },
  response: { '~standard': DesignOutputSchema['~standard'] },
})

export const getDevicesStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': "'day' | 'week' | 'month'",
      start_date: 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'date?': type('string').describe('The date that the statistics were gathered.'),
        'stats?': type(
          type({
            'metrics?': AdvancedStatsOpensSchema,
            'name?': type('string').describe('The name of the specific segmentation.'),
            'type?': type('string').describe('The type of segmentation.'),
          }),
        )
          .array()
          .describe('The list of statistics.'),
      }),
    ).array()['~standard'],
  },
})

export const getGeoStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'country?': "'US' | 'CA'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': "'day' | 'week' | 'month'",
      start_date: 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'date?': type('string').describe('The date that the statistics were gathered.'),
        'stats?': type(
          type({
            'metrics?': AdvancedStatsClicksOpensSchema,
            'name?': type('string').describe('The name of the specific segmentation.'),
            'type?': type('string').describe('The type of segmentation.'),
          }),
        )
          .array()
          .describe('The list of statistics.'),
      }),
    ).array()['~standard'],
  },
})

export const getIpsHandler = defineHandler({
  query: {
    '~standard': type({
      'ip?': 'string',
      'exclude_whitelabels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subuser?': 'string',
      'sort_by_direction?': "'desc' | 'asc'",
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        assigned_at: type('number.integer | null').describe(
          'The date that the IP address was assigned to the user.',
        ),
        ip: type('string').describe('An IP address.'),
        pools: type('string[]').describe('The IP pools that this IP has been added to.'),
        'rdns?': type('string').describe('The reverse DNS record for this IP address.'),
        start_date: type('number | null').describe(
          'The date that the IP address was entered into warmup.',
        ),
        subusers: type('string[]').describe(
          'The subusers that are able to send email from this IP.',
        ),
        warmup: type('boolean').describe('Indicates if this IP address is currently warming up.'),
        whitelabeled: type('boolean').describe(
          'Indicates if this IP address is associated with a reverse DNS record.',
        ),
      }),
    ).array()['~standard'],
  },
})

export const postIpsHandler = defineHandler({
  json: {
    '~standard': type({
      count: type('number.integer').describe('The amount of IPs to add to the account.'),
      'subusers?': type('string[]').describe('Array of usernames to be assigned a send IP.'),
      'warmup?': type('boolean').describe('Whether or not to warmup the IPs being added.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ips: type(
        type({
          ip: type('string').describe('IP added to account.'),
          subusers: type('string[]').describe('Array of usernames assigned a send IP.'),
        }),
      )
        .array()
        .describe('List of IP objects.'),
      remaining_ips: type('number.integer').describe(
        'The number of IPs that can still be added to the user.',
      ),
      warmup: type('boolean').describe('Whether or not the IPs are being warmed up.'),
    })['~standard'],
  },
})

export const getIpsAssignedHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        ip: type('string').describe('The IP address.'),
        pools: type('string[]').describe('The IP pools that this IP address has been added to.'),
        start_date: type('number.integer').describe(
          'The start date that this IP address was entered into warmup.',
        ),
        warmup: type('boolean').describe('Indicates if this IP address is currently warming up.'),
      }),
    ).array()['~standard'],
  },
})

export const getIpsPoolsHandler = defineHandler({
  response: { '~standard': type(IpPoolResponseSchema).array()['~standard'] },
})

export const postIpsPoolsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of your new IP pool.'),
    })['~standard'],
  },
  response: { '~standard': IpPoolResponseSchema['~standard'] },
})

export const getIpsPoolsPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'ips?': type('string[]').describe('The IP addresses that belong to this pool.'),
      'pool_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of the IP pool.'),
    })['~standard'],
  },
})

export const putIpsPoolsPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The new name for your IP pool.'),
    })['~standard'],
  },
  response: { '~standard': IpPoolResponseSchema['~standard'] },
})

export const deleteIpsPoolsPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postIpsPoolsPoolNameIpsHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ip?': type('string').describe('The IP address that you want to add to the named pool.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ip: type('string').describe('The IP address.'),
      pools: type('string[]').describe('The IP pools that this IP address has been added to.'),
      start_date: type('number.integer').describe(
        'A Unix timestamp indicating when the warmup process began for the added IP address.',
      ),
      warmup: type('boolean').describe('Indicates if the IP address is in warmup.'),
    })['~standard'],
  },
})

export const deleteIpsPoolsPoolNameIpsIpHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', ip: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getIpsRemainingHandler = defineHandler({
  response: {
    '~standard': type({
      results: type(
        type({
          period: type('string').describe('The length of time until user can add more IPs.'),
          price_per_ip: type('number').describe('The current cost to add an IP.'),
          remaining: type('number.integer').describe(
            'The number of IPs that can still be added to the user.',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getIpsWarmupHandler = defineHandler({
  response: { '~standard': IpWarmupResponseSchema['~standard'] },
})

export const postIpsWarmupHandler = defineHandler({
  json: {
    '~standard': type({
      'ip?': type('string').describe('The IP address that you want to begin warming up.'),
    })['~standard'],
  },
  response: { '~standard': IpWarmupResponseSchema['~standard'] },
})

export const getIpsWarmupIpAddressHandler = defineHandler({
  param: { '~standard': type({ ip_address: 'string' })['~standard'] },
  response: { '~standard': IpWarmupResponseSchema['~standard'] },
})

export const deleteIpsWarmupIpAddressHandler = defineHandler({
  param: { '~standard': type({ ip_address: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getIpsIpAddressHandler = defineHandler({
  param: { '~standard': type({ ip_address: 'string' })['~standard'] },
  response: {
    '~standard': type({
      ip: type('string').describe('The IP address.'),
      pools: type('string[]').describe('The list of IP pools that this IP address belongs to.'),
      rdns: type('string').describe('The reverse DNS record for this IP address.'),
      start_date: type('number.integer | null').describe(
        'The date that the IP address was entered into warmup.',
      ),
      subusers: type('string[]').describe(
        'The subusers that can send email using this IP address.',
      ),
      warmup: type('boolean').describe('Indicates if this IP address is currently warming up.'),
      whitelabeled: type('boolean').describe(
        'Indicates if this IP address is associated with a reverse DNS record.',
      ),
    })['~standard'],
  },
})

export const postMailBatchHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': MailBatchIdSchema['~standard'] },
})

export const getMailBatchBatchIdHandler = defineHandler({
  param: { '~standard': type({ batch_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': MailBatchIdSchema['~standard'] },
})

export const postMailSendHandler = defineHandler({
  json: {
    '~standard': type({
      'asm?': type({
        group_id: type('number.integer').describe(
          'The unsubscribe group to associate with this email.',
        ),
        'groups_to_display?': type('number.integer[]')
          .and(type('unknown[] <= 25'))
          .describe(
            'An array containing the unsubscribe groups that you would like to be displayed on the unsubscribe preferences page.',
          ),
      }).describe('An object allowing you to specify how to handle unsubscribes.'),
      'attachments?': type(
        type({
          content: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('The Base64 encoded content of the attachment.'),
          'content_id?': type('string').describe(
            "The attachment's content ID. This is used when the disposition is set to `“inline”` and the attachment is an image, allowing the file to be displayed within the body of your email.",
          ),
          'disposition?': type("'inline' | 'attachment'").describe(
            "The attachment's content-disposition, specifying how you would like the attachment to be displayed. For example, `“inline”` results in the attached file are displayed automatically within the message while `“attachment”` results in the attached file require some action to be taken before it is displayed, such as opening or downloading the file.",
          ),
          filename: type('string').describe("The attachment's filename."),
          'type?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe(
              'The MIME type of the content you are attaching (e.g., `“text/plain”` or `“text/html”`).',
            ),
        }),
      )
        .array()
        .describe('An array of objects where you can specify any attachments you want to include.'),
      'batch_id?': type('string').describe(
        'An ID representing a batch of emails to be sent at the same time. Including a `batch_id` in your request allows you include this email in that batch. It also enables you to cancel or pause the delivery of that batch. For more information, see the [Cancel Scheduled Sends API](https://sendgrid.com/docs/api-reference/).',
      ),
      'categories?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          'An array of category names for this message. Each category name may not exceed 255 characters. ',
        ),
      content: type(
        type({
          type: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe(
              'The MIME type of the content you are including in your email (e.g., `“text/plain”` or `“text/html”`).',
            ),
          value: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe(
              'The actual content of the specified MIME type that you are including in your email.',
            ),
        }),
      )
        .array()
        .describe(
          'An array where you can specify the content of your email. You can include multiple [MIME types](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of content, but you must specify at least one MIME type. To include more than one MIME type, add another object to the array containing the `type` and `value` parameters.',
        ),
      'custom_args?': type('string').describe(
        'Values that are specific to the entire send that will be carried along with the email and its activity data.  Key/value pairs must be strings. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This parameter is overridden by `custom_args` set at the personalizations level. Total `custom_args` size may not exceed 10,000 bytes.',
      ),
      from: FromEmailObjectSchema,
      'headers?': type({}).describe(
        'An object containing key/value pairs of header names and the value to substitute for them. The key/value pairs must be strings. You must ensure these are properly encoded if they contain unicode characters. These headers cannot be one of the reserved headers.',
      ),
      'ip_pool_name?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The IP Pool that you would like to send this email from.'),
      'mail_settings?': type({
        'bypass_bounce_management?': type({
          'enable?': type('boolean').describe('Indicates if this setting is enabled.'),
        }).describe(
          'Allows you to bypass the bounce list to ensure that the email is delivered to recipients. Spam report and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
        ),
        'bypass_list_management?': type({
          'enable?': type('boolean').describe('Indicates if this setting is enabled.'),
        }).describe(
          'Allows you to bypass all unsubscribe groups and suppressions to ensure that the email is delivered to every single recipient. This should only be used in emergencies when it is absolutely necessary that every recipient receives your email. This filter cannot be combined with any other bypass filters. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
        ),
        'bypass_spam_management?': type({
          'enable?': type('boolean').describe('Indicates if this setting is enabled.'),
        }).describe(
          'Allows you to bypass the spam report list to ensure that the email is delivered to recipients. Bounce and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
        ),
        'bypass_unsubscribe_management?': type({
          'enable?': type('boolean').describe('Indicates if this setting is enabled.'),
        }).describe(
          'Allows you to bypass the global unsubscribe list to ensure that the email is delivered to recipients. Bounce and spam report lists will still be checked; addresses on these other lists will not receive the message. This filter applies only to global unsubscribes and will not bypass group unsubscribes. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
        ),
        'footer?': type({
          'enable?': type('boolean').describe('Indicates if this setting is enabled.'),
          'html?': type('string').describe('The HTML content of your footer.'),
          'text?': type('string').describe('The plain text content of your footer.'),
        }).describe('The default footer that you would like included on every email.'),
        'sandbox_mode?': type({
          'enable?': type('boolean').describe('Indicates if this setting is enabled.'),
        }).describe(
          'Sandbox Mode allows you to send a test email to ensure that your request body is valid and formatted correctly.',
        ),
      }).describe(
        'A collection of different mail settings that you can use to specify how you would like this email to be handled.',
      ),
      personalizations: type(
        type(
          type({
            'bcc?': type(type(CcBccEmailObjectSchema).array())
              .and(type('unknown[] <= 1000'))
              .describe(
                "An array of recipients who will receive a blind carbon copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
              ),
            'cc?': type(type(CcBccEmailObjectSchema).array())
              .and(type('unknown[] <= 1000'))
              .describe(
                "An array of recipients who will receive a copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
              ),
            'custom_args?': type({}).describe(
              'Values that are specific to this personalization that will be carried along with the email and its activity data. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This field may not exceed 10,000 bytes.',
            ),
            'dynamic_template_data?': type({}).describe(
              'Dynamic template data is available using Handlebars syntax in Dynamic Transactional Templates. This field should be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "variable_name":"value to insert".',
            ),
            'from?': FromEmailObjectSchema,
            'headers?': type({}).describe(
              'A collection of JSON key/value pairs allowing you to specify handling instructions for your email. You may not overwrite the following headers: `x-sg-id`, `x-sg-eid`, `received`, `dkim-signature`, `Content-Type`, `Content-Transfer-Encoding`, `To`, `From`, `Subject`, `Reply-To`, `CC`, `BCC`',
            ),
            'send_at?': type('number.integer').describe(
              'A unix timestamp allowing you to specify when your email should be delivered. Scheduling delivery more than 72 hours in advance is forbidden.',
            ),
            'subject?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe(
                'The subject of your email. See character length requirements according to [RFC 2822](http://stackoverflow.com/questions/1592291/what-is-the-email-subject-length-limit#answer-1592310).',
              ),
            'substitutions?': type({}).describe(
              'Substitutions allow you to insert data without using Dynamic Transactional Templates. This field should **not** be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "substitution_tag":"value to substitute". The key/value pairs must be strings. These substitutions will apply to the text and html content of the body of your email, in addition to the `subject` and `reply-to` parameters. The total collective size of your substitutions may not exceed 10,000 bytes per personalization object.',
            ),
            to: ToEmailArraySchema,
          }),
        ).array(),
      )
        .and(type('unknown[] <= 1000'))
        .describe(
          'An array of messages and their metadata. Each object within personalizations can be thought of as an envelope - it defines who should receive an individual message and how that message should be handled. See our [Personalizations documentation](https://sendgrid.com/docs/for-developers/sending-email/personalizations/) for examples.',
        ),
      'reply_to?': ReplyToEmailObjectSchema,
      'reply_to_list?': type(
        type(
          type({
            email: type('string.email').describe(
              'The email address where any replies or bounces will be returned.',
            ),
            'name?': type('string').describe(
              'A name or title associated with the `reply_to_list` email address.',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 1000'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          "An array of recipients who will receive replies and/or bounces. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name. You can either choose to use “reply_to” field or “reply_to_list” but not both.",
        ),
      'send_at?': type('number.integer').describe(
        "A unix timestamp allowing you to specify when you want your email to be delivered. This may be overridden by the `send_at` parameter set at the personalizations level. Delivery cannot be scheduled more than 72 hours in advance. If you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid peak times — for example, scheduling at 10:53 — can result in lower deferral rates due to the reduced traffic during off-peak times.",
      ),
      subject: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "The global or 'message level' subject of your email. This may be overridden by subject lines set in personalizations.",
        ),
      'template_id?': type('string').describe(
        'An email template ID. A template that contains a subject and content — either text or html — will override any subject and content values specified at the personalizations or message level.',
      ),
      'tracking_settings?': type({
        'click_tracking?': type({
          'enable?': type('boolean').describe('Indicates if this setting is enabled.'),
          'enable_text?': type('boolean').describe(
            'Indicates if this setting should be included in the `text/plain` portion of your email.',
          ),
        }).describe('Allows you to track if a recipient clicked a link in your email.'),
        'ganalytics?': type({
          'enable?': type('boolean').describe('Indicates if this setting is enabled.'),
          'utm_campaign?': type('string').describe('The name of the campaign.'),
          'utm_content?': type('string').describe(
            'Used to differentiate your campaign from advertisements.',
          ),
          'utm_medium?': type('string').describe('Name of the marketing medium. (e.g. Email)'),
          'utm_source?': type('string').describe(
            'Name of the referrer source. (e.g. Google, SomeDomain.com, or Marketing Email)',
          ),
          'utm_term?': type('string').describe('Used to identify any paid keywords.'),
        }).describe('Allows you to enable tracking provided by Google Analytics.'),
        'open_tracking?': type({
          'enable?': type('boolean').describe('Indicates if this setting is enabled.'),
          'substitution_tag?': type('string').describe(
            'Allows you to specify a substitution tag that you can insert in the body of your email at a location that you desire. This tag will be replaced by the open tracking pixel.',
          ),
        }).describe(
          'Allows you to track if the email was opened by including a single pixel image in the body of the content. When the pixel is loaded, Twilio SendGrid can log that the email was opened.',
        ),
        'subscription_tracking?': type({
          'enable?': type('boolean').describe('Indicates if this setting is enabled.'),
          'html?': type('string').describe(
            'HTML to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
          ),
          'substitution_tag?': type('string').describe(
            'A tag that will be replaced with the unsubscribe URL. for example: `[unsubscribe_url]`. If this parameter is used, it will override both the `text` and `html` parameters. The URL of the link will be placed at the substitution tag’s location with no additional formatting.',
          ),
          'text?': type('string').describe(
            'Text to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
          ),
        }).describe(
          'Allows you to insert a subscription management link at the bottom of the text and HTML bodies of your email. If you would like to specify the location of the link within your email, you may use the `substitution_tag`.',
        ),
      }).describe(
        'Settings to determine how you would like to track the metrics of how your recipients interact with your email.',
      ),
    })['~standard'],
  },
})

export const getMailSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      result: type(
        type({
          description: type('string').describe('A description of the mail setting.'),
          enabled: type('boolean').describe('Indicates if this mail setting is currently enabled.'),
          name: type('string').describe('The name of the mail setting.'),
          title: type('string').describe('The title of the mail setting.'),
        }),
      )
        .array()
        .describe('The list of all mail settings.'),
    })['~standard'],
  },
})

export const getMailSettingsAddressWhitelistHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': MailSettingsAddressWhitelabelSchema['~standard'] },
})

export const patchMailSettingsAddressWhitelistHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'enabled?': type('boolean').describe('Indicates if your email address whitelist is enabled.'),
      'list?': type('string[]').describe(
        'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
      ),
    })['~standard'],
  },
  response: { '~standard': MailSettingsAddressWhitelabelSchema['~standard'] },
})

export const getMailSettingsBouncePurgeHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': MailSettingsBouncePurgeSchema['~standard'] },
})

export const patchMailSettingsBouncePurgeHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': MailSettingsBouncePurgeSchema['~standard'] },
  response: { '~standard': MailSettingsBouncePurgeSchema['~standard'] },
})

export const getMailSettingsFooterHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': MailSettingsFooterSchema['~standard'] },
})

export const patchMailSettingsFooterHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': MailSettingsFooterSchema['~standard'] },
  response: { '~standard': MailSettingsFooterSchema['~standard'] },
})

export const getMailSettingsForwardBounceHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': MailSettingsForwardBounceSchema['~standard'] },
})

export const patchMailSettingsForwardBounceHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': MailSettingsForwardBounceSchema['~standard'] },
  response: { '~standard': MailSettingsForwardBounceSchema['~standard'] },
})

export const getMailSettingsForwardSpamHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': MailSettingsForwardSpamSchema['~standard'] },
})

export const patchMailSettingsForwardSpamHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': MailSettingsForwardSpamSchema['~standard'] },
  response: { '~standard': MailSettingsForwardSpamSchema['~standard'] },
})

export const getMailSettingsTemplateHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': MailSettingsTemplateSchema['~standard'] },
})

export const patchMailSettingsTemplateHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'enabled?': type('boolean').describe(
        'Indicates if you want to enable the legacy email template mail setting.',
      ),
      'html_content?': type('string').describe(
        'The new HTML content for your legacy email template.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      enabled: type('boolean').describe(
        'Indicates if the legacy email template mail setting is enabled.',
      ),
      html_content: type('string').describe('The HTML content of your legacy email template.'),
    })['~standard'],
  },
})

export const getMailboxProvidersStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'mailbox_providers?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': "'day' | 'week' | 'month'",
      start_date: 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'date?': type('string').describe('The date that the statistics were gathered.'),
        'stats?': type(
          type({
            'metrics?': AdvancedStatsMailboxProviderSchema,
            'name?': type('string').describe('The name of the specific segmentation.'),
            'type?': type('string').describe('The type of segmentation.'),
          }),
        )
          .array()
          .describe('The list of statistics.'),
      }),
    ).array()['~standard'],
  },
})

export const getMarketingContactsHandler = defineHandler({
  response: {
    '~standard': type({
      '_metadata?': SelfmetadataSchema,
      'contact_count?': 'number.integer',
      'result?': type(ContactDetails3Schema).array(),
    })['~standard'],
  },
})

export const putMarketingContactsHandler = defineHandler({
  json: {
    '~standard': type({
      contacts: type(type(ContactRequestSchema).array())
        .and(type('1 <= unknown[] <= 30000'))
        .describe(
          'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
        ),
      'list_ids?': type('string.uuid[]').describe(
        'An array of List ID strings that this contact will be added to.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'job_id?': type('string').describe(
        'Indicates that the contacts are queued for processing. Check the job status with the "Import Contacts Status" endpoint.',
      ),
    })['~standard'],
  },
})

export const deleteMarketingContactsHandler = defineHandler({
  query: { '~standard': type({ 'delete_all_contacts?': 'string', 'ids?': 'string' })['~standard'] },
  response: {
    '~standard': type({ job_id: type({}).describe('The deletion job ID.') }).describe(
      'The deletion job has been accepted and is being processed.',
    )['~standard'],
  },
})

export const postMarketingContactsBatchHandler = defineHandler({
  json: {
    '~standard': type({ ids: type('string[]').and(type('unknown[] <= 100')) }).describe(
      'Array of IDs',
    )['~standard'],
  },
  response: { '~standard': type({ 'result?': type(ContactDetails3Schema).array() })['~standard'] },
})

export const getMarketingContactsCountHandler = defineHandler({
  response: {
    '~standard': type({
      'billable_breakdown?': type({
        'breakdown?': type({}).describe(
          "A map of each subuser's billable contact usage. Each key is the subuser's ID and each value is the usage thus far this month.",
        ),
        'total?': type('number.integer').describe("The sum of all the subuser's billable contacts"),
      }).describe(
        '`billable_breakdown` will only appear to the parent user in an account with subusers.',
      ),
      'billable_count?': type('number.integer >= 0').describe(
        'The count of contacts this month for billing purposes.',
      ),
      contact_count: type('number.integer').describe('The total number of contacts.'),
    })['~standard'],
  },
})

export const getMarketingContactsExportsHandler = defineHandler({
  response: {
    '~standard': type({
      '_metadata?': type({
        'next?': type('string').describe('Link to next page.'),
        'prev?': 'string',
        'self?': type('string').describe('Link to this page.'),
      }),
      'result?': type(
        type({
          '_metadata?': type({ 'next?': 'string', 'prev?': 'string', 'self?': 'string' }),
          'completed_at?': type('string').describe(
            'This ISO8601 timestamp when the export was completed.',
          ),
          'created_at?': type('string').describe(
            'This ISO8601 timestamp when the export was created.',
          ),
          'expires_at?': type('string').describe('This ISO8601 timestamp when the export expires.'),
          'export_type?': type('string').describe(
            'Allowed types: `contacts_export`, `list_export`, or `segment_export`.',
          ),
          'id?': type('string').describe('Export jobs ID.'),
          'lists?': type(type({ 'ID?': 'string', 'Name?': 'string' })).array(),
          'segments?': type(type({ 'ID?': 'string', 'Name?': 'string' })).array(),
          'status?': type('string').describe('Allowed values: `pending`, `ready`, or `failure`.'),
          'urls?': type('string[]').describe(
            'One or more download URLs for the contact file(s) if the status is `ready`.',
          ),
          'user_id?': type('string').describe('User ID.'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postMarketingContactsExportsHandler = defineHandler({
  json: {
    '~standard': type({
      'file_type?': type("'csv' | 'json'").describe(
        'File type for export file. Choose from `json` or `csv`.',
      ),
      'list_ids?': type('string.uuid[]').describe('IDs of the contact lists you want to export.'),
      'max_file_size?': type('number.integer').describe(
        'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
      ),
      'notifications?': type({ 'email?': 'boolean' }),
      'segment_ids?': type('string[]').describe('IDs of the contact segments you want to export.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      _metadata: MetadataSchema,
      'id?': type('string').describe('The ID of the export job.'),
    })['~standard'],
  },
})

export const getMarketingContactsExportsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ContactExportSchema['~standard'] },
})

export const putMarketingContactsImportsHandler = defineHandler({
  json: {
    '~standard': type({
      field_mappings: type(type('string | unknown | null').array())
        .and(type('unknown[] >= 1'))
        .describe('Import file header to reserved/custom field mapping.'),
      file_type: type("'csv'").describe('Upload file type.'),
      'list_ids?': type('string[]').describe(
        'All contacts will be added to each of the specified lists.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'job_id?': type('string').describe('The ID of the import job.'),
      'upload_headers?': type(type({ header: 'string', value: 'string' }))
        .array()
        .describe('A list of headers that must be included in PUT request.'),
      'upload_uri?': type('string').describe('The URI to PUT the upload file to.'),
    })['~standard'],
  },
})

export const getMarketingContactsImportsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ContactImportSchema['~standard'] },
})

export const postMarketingContactsSearchHandler = defineHandler({
  json: { '~standard': type({ query: 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_metadata?': SelfmetadataSchema,
      contact_count: type('number').describe('The total number of contacts matched.'),
      'result?': type(ContactDetails3Schema).array(),
    })['~standard'],
  },
})

export const postMarketingContactsSearchEmailsHandler = defineHandler({
  json: {
    '~standard': type({
      emails: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .array()
        .describe(
          'One or more primary emails and/or alternate emails to search through your contacts for.',
        ),
    }).describe('')['~standard'],
  },
  response: { '~standard': type({ 'result?': type({ '+': 'reject' }) })['~standard'] },
})

export const getMarketingContactsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ContactDetails3Schema['~standard'] },
})

export const getMarketingFieldDefinitionsHandler = defineHandler({
  response: {
    '~standard': type({
      '_metadata?': MetadataSchema,
      custom_fields: type(CustomFieldDefinitionsResponseSchema).array(),
      reserved_fields: ReservedFieldDefinitionsResponseSchema,
    })
      .narrow((data) => Object.keys(data).length >= 0)
      .narrow((data) => Object.keys(data).length <= 120)['~standard'],
  },
})

export const postMarketingFieldDefinitionsHandler = defineHandler({
  json: {
    '~standard': type({
      field_type: "'Text' | 'Number' | 'Date'",
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  response: {
    '~standard': type(CustomFieldDefinitionsResponseSchema).and(
      type({ '_metadata?': MetadataSchema }),
    )['~standard'],
  },
})

export const deleteMarketingFieldDefinitionsCustomFieldIdHandler = defineHandler({
  param: { '~standard': type({ custom_field_id: 'string' })['~standard'] },
})

export const patchMarketingFieldDefinitionsCustomFieldIdHandler = defineHandler({
  param: { '~standard': type({ custom_field_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  response: {
    '~standard': type(CustomFieldDefinitionsResponseSchema).and(
      type({ '_metadata?': MetadataSchema }),
    )['~standard'],
  },
})

export const getMarketingListsHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 1000'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ '_metadata?': MetadataSchema, 'result?': type(ListSchema).array() })[
      '~standard'
    ],
  },
})

export const postMarketingListsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Your name for your list'),
    })['~standard'],
  },
  response: { '~standard': ListSchema['~standard'] },
})

export const getMarketingListsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'contact_sample?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(ListSchema).and(type({ 'contact_sample?': ContactDetails2Schema }))[
      '~standard'
    ],
  },
})

export const deleteMarketingListsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'delete_contacts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ 'job_id?': type('string').describe('job_id of the async job') }).describe(
        'The delete has been accepted and is processing.',
      ),
    ).or(type('string').describe('The delete has been processed. '))['~standard'],
  },
})

export const patchMarketingListsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'name?': type('string').describe('Your name for your list.') })[
      '~standard'
    ],
  },
  response: { '~standard': ListSchema['~standard'] },
})

export const deleteMarketingListsIdContactsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      contact_ids: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'job_id?': type('string').describe('job_id of the async job') }).describe(
      'The removal is accepted and processing.',
    )['~standard'],
  },
})

export const getMarketingListsIdContactsCountHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'billable_count?': 'number.integer', 'contact_count?': 'number.integer' })[
      '~standard'
    ],
  },
})

export const getMarketingSegmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'parent_list_ids?': 'string',
      'no_parent_list_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      results: type(type(SegmentSummarySchema).array())
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    })['~standard'],
  },
})

export const postMarketingSegmentsHandler = defineHandler({
  json: {
    '~standard': type(SegmentWriteV2Schema).and(
      type({
        'parent_list_id?': type('string.uuid')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(
            'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
          ),
      }),
    )['~standard'],
  },
  response: { '~standard': FullSegmentSchema['~standard'] },
})

export const getMarketingSegments20Handler = defineHandler({
  query: {
    '~standard': type({
      'parent_list_ids?': 'string',
      'no_parent_list_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AllSegmentsResponseSchema['~standard'] },
})

export const postMarketingSegments20Handler = defineHandler({
  json: { '~standard': SegmentWriteV2Schema['~standard'] },
  response: { '~standard': SegmentResponseSchema['~standard'] },
})

export const getMarketingSegments20SegmentIdHandler = defineHandler({
  param: { '~standard': type({ segment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'contacts_sample?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SegmentResponseSchema['~standard'] },
})

export const deleteMarketingSegments20SegmentIdHandler = defineHandler({
  param: { '~standard': type({ segment_id: 'string' })['~standard'] },
})

export const patchMarketingSegments20SegmentIdHandler = defineHandler({
  param: { '~standard': type({ segment_id: 'string' })['~standard'] },
  json: { '~standard': SegmentUpdateSchema['~standard'] },
  response: { '~standard': SegmentResponseSchema['~standard'] },
})

export const postMarketingSegmentsDeleteHandler = defineHandler({
  json: { '~standard': type({ 'ids?': 'string.uuid[]' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'errors?': type(
          type({
            'error?': type('string').describe(
              'error message that indicates why segment cannot be deleted ("in-use", "segment not found", "invalid uuid")',
            ),
            'id?': type('string').describe('Segment ID'),
            'resources?': type({
              'ids?': type('string[]').describe('the resource ids'),
              'type?': type('string').describe('the type of resource in use (e.g., "automation")'),
            }).describe('resources in which segment is being used'),
          }),
        ).array(),
      }),
    ).or(type({}))['~standard'],
  },
})

export const getMarketingSegmentsSegmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      segment_id: type('string.uuid').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'query_json?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': FullSegmentSchema['~standard'] },
})

export const deleteMarketingSegmentsSegmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      segment_id: type('string.uuid').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const patchMarketingSegmentsSegmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      segment_id: type('string.uuid').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': SegmentWriteV2Schema['~standard'] },
  response: { '~standard': FullSegmentSchema['~standard'] },
})

export const postMarketingSendersHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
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
      nickname: type('string').describe(
        'A nickname for the sender identity. Not used for sending.',
      ),
      'reply_to?': type({
        email: type('string').describe('This is the email that your recipient will reply to.'),
        'name?': type('string').describe(
          'This is the name appended to the reply to email field. IE - Your name or company name.',
        ),
      }),
      'state?': type('string').describe('The state of the sender identity.'),
      'zip?': type('string').describe('The zipcode of the sender identity.'),
    })['~standard'],
  },
  response: { '~standard': SenderIDSchema['~standard'] },
})

export const getMarketingSinglesendsHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_token?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_metadata?': MetadataSchema,
      'result?': type(SinglesendResponseShortSchema).array(),
    })['~standard'],
  },
})

export const postMarketingSinglesendsHandler = defineHandler({
  json: { '~standard': SinglesendRequestSchema['~standard'] },
  response: { '~standard': SinglesendResponseSchema['~standard'] },
})

export const deleteMarketingSinglesendsHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
})

export const getMarketingSinglesendsCategoriesHandler = defineHandler({
  response: {
    '~standard': type({
      'categories?': type('string[]')
        .and(type('unknown[] <= 1000'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          'list of latest one thousand unique categories associated with all Single Sends in ascending order',
        ),
    })['~standard'],
  },
})

export const postMarketingSinglesendsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_token?': 'string',
    })['~standard'],
  },
  json: { '~standard': SinglesendSearchSchema['~standard'] },
  response: {
    '~standard': type({
      '_metadata?': MetadataSchema,
      'result?': type(SinglesendResponseShortSchema).array(),
    })['~standard'],
  },
})

export const getMarketingSinglesendsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SinglesendResponseSchema['~standard'] },
})

export const postMarketingSinglesendsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
        ),
    })['~standard'],
  },
  response: { '~standard': SinglesendResponseSchema['~standard'] },
})

export const deleteMarketingSinglesendsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchMarketingSinglesendsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SinglesendRequestSchema['~standard'] },
  response: { '~standard': SinglesendResponseSchema['~standard'] },
})

export const putMarketingSinglesendsIdScheduleHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      send_at: type("'now'").describe(
        'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'send_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(''),
      'status?': "'scheduled'",
    })['~standard'],
  },
})

export const deleteMarketingSinglesendsIdScheduleHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SinglesendScheduleSchema['~standard'] },
})

export const getMarketingStatsAutomationsHandler = defineHandler({
  query: {
    '~standard': type({
      'automation_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 25')),
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': AutomationsResponseSchema['~standard'] },
})

export const getMarketingStatsAutomationsExportHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 50')),
      ),
      'timezone?': 'string',
    })['~standard'],
  },
  response: { '~standard': type('string').describe('CSV data')['~standard'] },
})

export const getMarketingStatsAutomationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'group_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'step_id'[]"),
      'step_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'aggregated_by?': "'day' | 'total'",
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'timezone?': 'string',
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': AutomationsResponseSchema['~standard'] },
})

export const getMarketingStatsAutomationsIdLinksHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'group_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'step_id'[]"),
      'step_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': AutomationsLinkStatsResponseSchema['~standard'] },
})

export const getMarketingStatsSinglesendsHandler = defineHandler({
  query: {
    '~standard': type({
      'singlesend_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 25')),
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': SinglesendsResponseSchema['~standard'] },
})

export const getMarketingStatsSinglesendsExportHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 50')),
      ),
      'timezone?': 'string',
    })['~standard'],
  },
  response: { '~standard': type('string').describe('CSV data')['~standard'] },
})

export const getMarketingStatsSinglesendsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'aggregated_by?': "'day' | 'total'",
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'timezone?': 'string',
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_token?': 'string',
      'group_by?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ab_variation' | 'ab_phase'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': SinglesendsResponseSchema['~standard'] },
})

export const getMarketingStatsSinglesendsIdLinksHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_token?': 'string',
      'group_by?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ab_variation' | 'ab_phase'").array(),
      ),
      'ab_variation_id?': 'string.uuid',
      'ab_phase_id?': "'test' | 'send'",
    })['~standard'],
  },
  response: { '~standard': SinglesendsLinkStatsResponseSchema['~standard'] },
})

export const postMarketingTestSendEmailHandler = defineHandler({
  json: {
    '~standard': type({
      'custom_unsubscribe_url?': type('string').describe('A custom unsubscribe URL.'),
      emails: type('string.email[]')
        .and(type('1 <= unknown[] <= 10'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('An array of email addresses you want to send the test message to.'),
      'from_address?': type('string.email').describe(
        'You can either specify this address or specify a verified sender ID.',
      ),
      'sender_id?': type('number.integer').describe(
        'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
      ),
      'suppression_group_id?': 'number.integer',
      template_id: type('string.uuid').describe(
        'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
      ),
      'version_id_override?': type('string.uuid').describe(
        ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 1000'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-query-id?': 'string', 'x-cursor?': 'string', authorization: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'messages?': type(
        type(EmailActivityResponseCommonFieldsSchema).and(
          type({
            'clicks_count?': type('number.integer').describe(
              'The number of times links in the message were clicked.',
            ),
            'last_event_time?': type('number.integer').describe(
              'A timestamp of the last event received for the specific message.',
            ),
            'opens_count?': type('number.integer').describe(
              'The number of times the message was opened.',
            ),
          }),
        ),
      ).array(),
    })['~standard'],
  },
})

export const postMessagesDownloadHandler = defineHandler({
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': type({ 'message?': 'string', 'status?': "'pending'" })['~standard'] },
})

export const getMessagesDownloadDownloadUuidHandler = defineHandler({
  param: { '~standard': type({ download_uuid: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: {
    '~standard': type({
      csv: type('string')
        .and(/^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .describe(
          'Returns the aws signed link to the csv file which mako UI should perform a get on to trigger the csv download for the user',
        ),
      'presigned_url?': type('string.url').describe(
        'A signed link that will allow you to download the CSV file requested by the Request a CSV endpoint.',
      ),
    })['~standard'],
  },
})

export const getMessagesMsgIdHandler = defineHandler({
  param: { '~standard': type({ msg_id: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: {
    '~standard': type(EmailActivityResponseCommonFieldsSchema).and(
      type({
        api_key_id: type('string')
          .and(/^[A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The ID of the API Key used to authenticate the sending request for the message.',
          ),
        asm_group_id: type('number.integer >= 1').describe(
          'The unsubscribe group associated with this email.',
        ),
        categories: type('string[]').describe('Categories users associated to the message'),
        events: type(
          type({
            'attempt_num?': type('number.integer >= 1 & number.integer <= 10').describe(
              'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
            ),
            bounce_type: type("'soft' | 'hard'").describe(
              'Use to distinguish between types of bounces',
            ),
            event_name: type(
              "'bounced' | 'opened' | 'clicked' | 'processed' | 'dropped' | 'delivered' | 'deferred' | 'spam_report' | 'unsubscribe' | 'group_unsubscribe' | 'group_resubscribe'",
            ).describe('Name of event'),
            http_user_agent: type('string').describe(
              'Client recipient used to click or open message',
            ),
            mx_server: type('string').describe(
              'The MX server that received the email. For example, mx.gmail.com',
            ),
            processed: type('string').describe('The date when the event was processed'),
            'reason?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'Explanation of what caused the message to be "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred.',
              ),
            'url?': type('string')
              .and(
                /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
              )
              .describe('Used with "clicked" event to indicate which url the user clicked.'),
          }),
        )
          .array()
          .describe('List of events related to email message'),
        originating_ip: type('string.ip.v4').describe(
          'This is the IP of the user who sent the message.',
        ),
        outbound_ip: type('string.ip.v4').describe(
          'IP used to send to the remote Mail Transfer Agent.',
        ),
        outbound_ip_type: type("'dedicated' | 'shared'").describe(
          'Whether or not the outbound IP is dedicated vs shared',
        ),
        teammate: type('string')
          .and(/^$|^[A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("Teammate's username"),
        template_id: type('string').describe(
          'The ID associated with a Twilio SendGrid email template used to format the message.',
        ),
        unique_args: type('string').describe(
          'JSON hash of key-value pairs associated with the message.',
        ),
      }),
    )['~standard'],
  },
})

export const getPartnerSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type(
        type({
          description: type('string').describe('A description of this partner setting.'),
          enabled: type('boolean').describe('Indicates if this partner setting has been enabled.'),
          name: type('string').describe('The name of the partner setting.'),
          title: type('string').describe('The title of the partner.'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getPartnerSettingsNewRelicHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': PartnerSettingsNewRelicSchema['~standard'] },
})

export const patchPartnerSettingsNewRelicHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'enable_subuser_statistics?': type('boolean').describe(
        'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
      ),
      'enabled?': type('boolean').describe('Indicates if this partner setting is enabled.'),
      'license_key?': type('string').describe('The license key for your New Relic account.'),
    })['~standard'],
  },
  response: { '~standard': PartnerSettingsNewRelicSchema['~standard'] },
})

export const getScopesHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      scopes: type('string[]')
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('The list of scopes for which this user has access.'),
    })['~standard'],
  },
})

export const getScopesRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'email?': type('string').describe("Teammate's email"),
        'first_name?': type('string').describe("Teammate's first name"),
        'id?': type('number.integer').describe('Request ID'),
        'last_name?': type('string').describe("Teammate's last name"),
        'scope_group_name?': type('string').describe(
          'Name of group of scopes associated to page teammate is requesting access to',
        ),
        'username?': type('string').describe("Teammate's username"),
      }),
    ).array()['~standard'],
  },
})

export const deleteScopesRequestsRequestIdHandler = defineHandler({
  param: { '~standard': type({ request_id: 'string' })['~standard'] },
})

export const patchScopesRequestsRequestIdApproveHandler = defineHandler({
  param: { '~standard': type({ request_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'scope_group_name?': type('string').describe(
        'name of feature teammate will be given access to',
      ),
    })['~standard'],
  },
})

export const getSendersHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({ 'result?': type(SenderIDSchema).array() })['~standard'] },
})

export const postSendersHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type(SenderIdRequestSchema).and(
      type({
        'from?': type({ email: 'unknown' }),
        'reply_to?': type({ email: 'unknown' }),
        nickname: 'unknown',
        address: 'unknown',
        city: 'unknown',
        country: 'unknown',
      }),
    )['~standard'],
  },
  response: { '~standard': SenderIDSchema['~standard'] },
})

export const getSendersSenderIdHandler = defineHandler({
  param: {
    '~standard': type({
      sender_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': SenderIDSchema['~standard'] },
})

export const deleteSendersSenderIdHandler = defineHandler({
  param: {
    '~standard': type({
      sender_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchSendersSenderIdHandler = defineHandler({
  param: {
    '~standard': type({
      sender_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': SenderIdRequestSchema['~standard'] },
  response: { '~standard': SenderIDSchema['~standard'] },
})

export const postSendersSenderIdResendVerificationHandler = defineHandler({
  param: {
    '~standard': type({
      sender_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postSsoCertificatesHandler = defineHandler({
  json: {
    '~standard': type({
      'enabled?': type('boolean').describe('Indicates if the certificate is enabled.'),
      integration_id: type('string').describe(
        'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
      ),
      public_certificate: type('string').describe(
        'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
      ),
    }).describe('')['~standard'],
  },
  response: { '~standard': SsoCertificateBodySchema['~standard'] },
})

export const getSsoCertificatesCertIdHandler = defineHandler({
  param: { '~standard': type({ cert_id: 'string' })['~standard'] },
  response: { '~standard': SsoCertificateBodySchema['~standard'] },
})

export const deleteSsoCertificatesCertIdHandler = defineHandler({
  param: { '~standard': type({ cert_id: 'string' })['~standard'] },
  response: { '~standard': SsoCertificateBodySchema['~standard'] },
})

export const patchSsoCertificatesCertIdHandler = defineHandler({
  param: { '~standard': type({ cert_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'enabled?': type('boolean').describe('Indicates whether or not the certificate is enabled.'),
      'integration_id?': type('string').describe(
        'An ID that matches a certificate to a specific IdP integration.',
      ),
      'public_certificate?': type('string').describe(
        'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
      ),
    })['~standard'],
  },
})

export const getSsoIntegrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'si?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(SsoIntegrationSchema).array()['~standard'] },
})

export const postSsoIntegrationsHandler = defineHandler({
  json: { '~standard': CreateIntegrationRequestSchema['~standard'] },
  response: { '~standard': SsoIntegrationSchema['~standard'] },
})

export const getSsoIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'si?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SsoIntegrationSchema['~standard'] },
})

export const deleteSsoIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchSsoIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'si?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': CreateIntegrationRequestSchema['~standard'] },
  response: { '~standard': SsoIntegrationSchema['~standard'] },
})

export const getSsoIntegrationsIntegrationIdCertificatesHandler = defineHandler({
  param: { '~standard': type({ integration_id: 'string' })['~standard'] },
  response: { '~standard': type(SsoCertificateBodySchema).array()['~standard'] },
})

export const postSsoTeammatesHandler = defineHandler({
  json: { '~standard': SsoTeammateRequestSchema['~standard'] },
  response: { '~standard': SsoTeammateResponseSchema['~standard'] },
})

export const patchSsoTeammatesUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string.email' })['~standard'] },
  json: {
    '~standard': type({
      'first_name?': 'string',
      'is_admin?': 'boolean',
      'last_name?': 'string',
      'scopes?': 'string[]',
    })['~standard'],
  },
  response: { '~standard': SsoTeammatesPatchResponseSchema['~standard'] },
})

export const getStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': "'day' | 'week' | 'month'",
      start_date: 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        date: type('string').describe('The date the stats were gathered.'),
        stats: type(type({ 'metrics?': StatsAdvancedGlobalStatsSchema }))
          .array()
          .describe('The individual email activity stats.'),
      }),
    ).array()['~standard'],
  },
})

export const getSubusersHandler = defineHandler({
  query: {
    '~standard': type({
      'username?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(SubuserSchema).array()['~standard'] },
})

export const postSubusersHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string.email').describe('The email address of the subuser.'),
      ips: type('string.ip.v4[]').describe(
        'The IP addresses that should be assigned to this subuser.',
      ),
      password: type('string').describe(
        'The password this subuser will use when logging into SendGrid.',
      ),
      username: type('string').describe('The username for this subuser.'),
    })['~standard'],
  },
  response: { '~standard': SubuserPostSchema['~standard'] },
})

export const getSubusersReputationsHandler = defineHandler({
  query: { '~standard': type({ 'usernames?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        reputation: type('number').describe('The sender reputation this subuser has attained.'),
        username: type('string').describe('The subuser that has this reputation.f'),
      }),
    ).array()['~standard'],
  },
})

export const getSubusersStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': "'day' | 'week' | 'month'",
      subusers: 'string',
      start_date: 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  response: { '~standard': CategoryStatsSchema['~standard'] },
})

export const getSubusersStatsMonthlyHandler = defineHandler({
  query: {
    '~standard': type({
      date: 'string',
      'subuser?': 'string',
      'sort_by_metric?':
        "'blocks' | 'bounces' | 'clicks' | 'delivered' | 'opens' | 'requests' | 'unique_clicks' | 'unique_opens' | 'unsubscribes'",
      'sort_by_direction?': "'desc' | 'asc'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SubuserStatsSchema['~standard'] },
})

export const getSubusersStatsSumsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_by_direction?': "'desc' | 'asc'",
      start_date: 'string',
      'end_date?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': 'string',
      'sort_by_metric?': 'string',
    })['~standard'],
  },
  response: { '~standard': CategoryStatsSchema['~standard'] },
})

export const deleteSubusersSubuserNameHandler = defineHandler({
  param: { '~standard': type({ subuser_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchSubusersSubuserNameHandler = defineHandler({
  param: { '~standard': type({ subuser_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'disabled?': type('boolean').describe(
        'Whether or not this subuser is disabled. True means disabled, False means enabled.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putSubusersSubuserNameIpsHandler = defineHandler({
  param: { '~standard': type({ subuser_name: 'string' })['~standard'] },
  json: {
    '~standard': type('string.ip.v4[]').describe(
      'The IP addresses you would like to assign to the subuser.',
    )['~standard'],
  },
  response: {
    '~standard': type({
      'ips?': type('string.ip.v4[]').describe('The IP addresses that are assigned to the subuser.'),
    })['~standard'],
  },
})

export const getSubusersSubuserNameMonitorHandler = defineHandler({
  param: { '~standard': type({ subuser_name: 'string' })['~standard'] },
  response: { '~standard': MonitorSchema['~standard'] },
})

export const putSubusersSubuserNameMonitorHandler = defineHandler({
  param: { '~standard': type({ subuser_name: 'string' })['~standard'] },
  json: { '~standard': MonitorSchema['~standard'] },
  response: { '~standard': MonitorSchema['~standard'] },
})

export const postSubusersSubuserNameMonitorHandler = defineHandler({
  param: { '~standard': type({ subuser_name: 'string' })['~standard'] },
  json: { '~standard': MonitorSchema['~standard'] },
  response: { '~standard': MonitorSchema['~standard'] },
})

export const deleteSubusersSubuserNameMonitorHandler = defineHandler({
  param: { '~standard': type({ subuser_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getSubusersSubuserNameStatsMonthlyHandler = defineHandler({
  param: { '~standard': type({ subuser_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      date: 'string',
      'sort_by_metric?': 'string',
      'sort_by_direction?': "'desc' | 'asc'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SubuserStatsSchema['~standard'] },
})

export const getSuppressionBlocksHandler = defineHandler({
  query: {
    '~standard': type({
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': BlocksResponseSchema['~standard'] },
})

export const deleteSuppressionBlocksHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'delete_all?': type('boolean').describe(
        'Indicates if you want to delete all blocked email addresses.',
      ),
      'emails?': type('string[]').describe(
        'The specific blocked email addresses that you want to delete.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getSuppressionBlocksEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string.email' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': BlocksResponseSchema['~standard'] },
})

export const deleteSuppressionBlocksEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string.email' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getSuppressionBouncesHandler = defineHandler({
  query: {
    '~standard': type({
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type(BounceResponseSchema).array()['~standard'] },
})

export const deleteSuppressionBouncesHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'delete_all?': type('boolean').describe(
        'This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter.',
      ),
      'emails?': type('string[]').describe(
        'Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter.',
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown | null')['~standard'] },
})

export const getSuppressionBouncesEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type(BounceResponseSchema).array()['~standard'] },
})

export const deleteSuppressionBouncesEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  query: { '~standard': type({ email_address: 'string.email' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': type('unknown | null')['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getSuppressionInvalidEmailsHandler = defineHandler({
  query: {
    '~standard': type({
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(InvalidEmailSchema).array().describe('The list of invalid email addresses.')[
      '~standard'
    ],
  },
})

export const deleteSuppressionInvalidEmailsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'delete_all?': type('boolean').describe(
        'Indicates if you want to remove all email address from the invalid emails list.',
      ),
      'emails?': type('string.email[]').describe(
        'The list of specific email addresses that you want to remove.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getSuppressionInvalidEmailsEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(type(InvalidEmailSchema).array())
      .and(type('0 <= unknown[] <= 1'))
      .describe('A specific invalid email.')['~standard'],
  },
})

export const deleteSuppressionInvalidEmailsEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getSuppressionSpamReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': SpamReportsResponseSchema['~standard'] },
})

export const deleteSuppressionSpamReportsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'delete_all?': type('boolean').describe(
        'Indicates if you want to delete all email addresses on the spam report list.',
      ),
      'emails?': type('string[]').describe(
        'A list of specific email addresses that you want to remove from the spam report list.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getSuppressionSpamReportsEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string.email' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': SpamReportsResponseSchema['~standard'] },
})

export const deleteSuppressionSpamReportsEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string.email' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getSuppressionUnsubscribesHandler = defineHandler({
  query: {
    '~standard': type({
      'start_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end_time?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        created: type('number.integer').describe(
          'A Unix timestamp indicating when the recipient was added to the global suppression list.',
        ),
        email: type('string.email').describe(
          'The email address of the recipient who is globally suppressed.',
        ),
      }),
    ).array()['~standard'],
  },
})

export const getTeammatesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type(
        type({
          'address?': type('string').describe("(optional) Teammate's address"),
          'address2?': type('string').describe("(optional) Teammate's address"),
          'city?': type('string').describe("(optional) Teammate's city"),
          'country?': type('string').describe("(optional) Teammate's country"),
          'email?': type('string').describe("Teammate's email"),
          'first_name?': type('string').describe("Teammate's first name"),
          'is_admin?': type('boolean').describe('Set to true if teammate has admin privileges'),
          'last_name?': type('string').describe("Teammate's last name"),
          'phone?': type('string').describe("(optional) Teammate's phone number"),
          'state?': type('string').describe("(optional) Teammate's state"),
          'user_type?': type("'admin' | 'owner' | 'teammate'").describe(
            'Indicate the type of user: owner user, teammate admin user, or normal teammate',
          ),
          'username?': type('string').describe("Teammate's username"),
          'website?': type('string').describe("(optional) Teammate's website"),
          'zip?': type('string').describe("(optional) Teammate's zip"),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postTeammatesHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      email: type('string')
        .and(/^.*@.*\..*/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe("New teammate's email"),
      is_admin: type('boolean').describe('Set to true if teammate should be an admin user'),
      scopes: type('string[]').describe(
        'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'email?': type('string').describe("Teammate's email address"),
      'is_admin?': type('boolean').describe('Set to true if teammate should have admin privileges'),
      'scopes?': type('unknown[]').describe(
        'Initial set of permissions to give to teammate if they accept the invite',
      ),
      'token?': type('string').describe('Token to identify invite'),
    })['~standard'],
  },
})

export const getTeammatesPendingHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type(
        type({
          'email?': type('string').describe('Email address teammate invite will be sent to'),
          'expiration_date?': type('number.integer').describe(
            'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
          ),
          'is_admin?': type('boolean').describe(
            'Set to true to indicate teammate should have the same set of permissions as parent user',
          ),
          'scopes?': type('string[]').describe(
            'List of permissions to give teammate if they accept',
          ),
          'token?': type('string').describe('Invitation token used to identify user'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const deleteTeammatesPendingTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
})

export const postTeammatesPendingTokenResendHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'email?': type('string').describe("Teammate's email address"),
      'is_admin?': type('boolean').describe('Set to true if teammate should have admin privileges'),
      'scopes?': type('string[]').describe(
        'Initial set of permissions to give to teammate if they accept the invite',
      ),
      'token?': type('string').describe('ID to identify invite'),
    })['~standard'],
  },
})

export const getTeammatesUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'address?': type('string').describe("(optional) Teammate's address"),
      'address2?': type('string').describe("(optional) Teammate's address"),
      'city?': type('string').describe("(optional) Teammate's city"),
      'country?': type('string').describe("(optional) Teammate's country"),
      'email?': type('string').describe("Teammate's email"),
      'first_name?': type('string').describe("Teammate's first name"),
      'is_admin?': type('boolean').describe('Set to true if teammate has admin privileges'),
      'last_name?': type('string').describe("Teammate's last name"),
      'phone?': type('string').describe("(optional) Teammate's phone number"),
      'scopes?': type('unknown[]').describe('Scopes associated to teammate'),
      'state?': type('string').describe("(optional) Teammate's state"),
      'user_type?': type("'admin' | 'owner' | 'teammate'").describe(
        'Indicate the type of user: account owner, teammate admin user, or normal teammate',
      ),
      'username?': type('string').describe("Teammate's username"),
      'website?': type('string').describe("(optional) Teammate's website"),
      'zip?': type('string').describe("(optional) Teammate's zip"),
    })['~standard'],
  },
})

export const deleteTeammatesUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
    })['~standard'],
  },
})

export const patchTeammatesUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      is_admin: type('boolean').describe(
        'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
      ),
      scopes: type('string[]').describe(
        'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'address?': type('string').describe("(optional) Teammate's address"),
      'address2?': type('string').describe("(optional) Teammate's address"),
      'city?': type('string').describe("(optional) Teammate's city"),
      'country?': type('string').describe("(optional) Teammate's country"),
      'email?': type('string').describe("Teammate's email address"),
      'first_name?': type('string').describe("Teammate's first name"),
      'is_admin?': type('boolean').describe('Set to true if teammate has admin priveleges'),
      'last_name?': type('string').describe("Teammate's last name"),
      'phone?': type('string').describe("(optional) Teammate's phone number"),
      'scopes?': type('string[]').describe('Scopes given to teammate'),
      'state?': type('string').describe("(optional) Teammate's state"),
      'user_type?': type("'admin' | 'owner' | 'teammate'").describe(
        'Indicate the type of user: owner user, teammate admin user, or normal teammate',
      ),
      'username?': type('string').describe("Teammate's username"),
      'website?': type('string').describe("(optional) Teammate's website"),
      'zip?': type('string').describe("(optional) Teammate's zip"),
    })['~standard'],
  },
})

export const getTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'generations?': "'legacy' | 'dynamic' | 'legacy,dynamic'",
      page_size: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 200'),
      'page_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_metadata?': MetadataSchema,
      'result?': type(TransactionalTemplatesTemplateLeanSchema).array().describe(''),
    })['~standard'],
  },
})

export const postTemplatesHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'generation?': type("'legacy' | 'dynamic'").describe(
        'Defines whether the template supports dynamic replacement.',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name for the new transactional template.'),
    })['~standard'],
  },
  response: { '~standard': TransactionalTemplateSchema['~standard'] },
})

export const getTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': TransactionalTemplateSchema['~standard'] },
})

export const postTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name for the new transactional template.'),
    })['~standard'],
  },
  response: { '~standard': TransactionalTemplateSchema['~standard'] },
})

export const deleteTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the transactional template.'),
    })['~standard'],
  },
  response: { '~standard': TransactionalTemplateSchema['~standard'] },
})

export const postTemplatesTemplateIdVersionsHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': TransactionalTemplateVersionCreateSchema['~standard'] },
  response: { '~standard': TransactionalTemplateVersionOutputSchema['~standard'] },
})

export const getTemplatesTemplateIdVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({ template_id: 'string.uuid', version_id: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': TransactionalTemplateVersionOutputSchema['~standard'] },
})

export const deleteTemplatesTemplateIdVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({ template_id: 'string.uuid', version_id: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
})

export const patchTemplatesTemplateIdVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({ template_id: 'string.uuid', version_id: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': TransactionalTemplateVersionCreateSchema['~standard'] },
  response: { '~standard': TransactionalTemplateVersionOutputSchema['~standard'] },
})

export const postTemplatesTemplateIdVersionsVersionIdActivateHandler = defineHandler({
  param: {
    '~standard': type({ template_id: 'string.uuid', version_id: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': TransactionalTemplateVersionOutputSchema['~standard'] },
})

export const getTrackingSettingsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type(
        type({
          'description?': type('string').describe(
            'A description about the event that is being tracked.',
          ),
          'enabled?': type('boolean').describe(
            'Indicates if this tracking setting is currently enabled.',
          ),
          'name?': type('string').describe('The name of the event being tracked.'),
          'title?': type('string').describe('The title of the tracking setting.'),
        }),
      )
        .array()
        .describe('The list of all tracking settings.'),
    })['~standard'],
  },
})

export const getTrackingSettingsClickHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': ClickTrackingSchema['~standard'] },
})

export const patchTrackingSettingsClickHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'enabled?': type('boolean').describe('The setting you want to use for click tracking.'),
    })['~standard'],
  },
  response: { '~standard': ClickTrackingSchema['~standard'] },
})

export const getTrackingSettingsGoogleAnalyticsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': GoogleAnalyticsSettingsSchema['~standard'] },
})

export const patchTrackingSettingsGoogleAnalyticsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': GoogleAnalyticsSettingsSchema['~standard'] },
  response: { '~standard': GoogleAnalyticsSettingsSchema['~standard'] },
})

export const getTrackingSettingsOpenHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      enabled: type('boolean').describe('Indicates if open tracking is enabled.'),
    })['~standard'],
  },
})

export const patchTrackingSettingsOpenHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'enabled?': type('boolean').describe(
        'The new status that you want to set for open tracking.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      enabled: type('boolean').describe('Indicates if open tracking is enabled.'),
    })['~standard'],
  },
})

export const getTrackingSettingsSubscriptionHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': SubscriptionTrackingSettingsSchema['~standard'] },
})

export const patchTrackingSettingsSubscriptionHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': SubscriptionTrackingSettingsSchema['~standard'] },
  response: { '~standard': SubscriptionTrackingSettingsSchema['~standard'] },
})

export const getUserAccountHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      reputation: type('number').describe('The sender reputation for this user.'),
      type: type("'free' | 'paid'").describe('The type of account for this user.'),
    })['~standard'],
  },
})

export const getUserCreditsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      last_reset: type('string').describe('The date that your credit balance was last reset.'),
      next_reset: type('string').describe('The next date that your credit balance will be reset.'),
      overage: type('number.integer').describe('The number of overdrawn credits for your account.'),
      remain: type('number.integer').describe(
        'The remaining number of credits available on your account.',
      ),
      reset_frequency: type('string').describe(
        'The frequency at which your credit balance will be reset.',
      ),
      total: type('number.integer').describe(
        'The total number of credits assigned to your account.',
      ),
      used: type('number.integer').describe('The number of credits that you have used.'),
    })['~standard'],
  },
})

export const getUserEmailHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      email: type('string.email').describe('The email address currently on file for your account.'),
    })['~standard'],
  },
})

export const putUserEmailHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'email?': type('string').describe(
        'The new email address that you would like to use for your account.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      email: type('string.email').describe('The current email address on file for your account.'),
    })['~standard'],
  },
})

export const putUserPasswordHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      new_password: type('string').describe(
        'The new password you would like to use for your account.',
      ),
      old_password: type('string').describe('The old password for your account.'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getUserProfileHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      address: type('string').describe("The user's address."),
      'address2?': type('string').describe("The second line of the user's address."),
      city: type('string').describe("The user's city."),
      company: type('string').describe("The name of the user's company."),
      country: type('string').describe("The user's country."),
      first_name: type('string').describe("The user's first name."),
      last_name: type('string').describe("The user's last name."),
      phone: type('string').describe("The user's phone number."),
      state: type('string').describe("The user's state."),
      website: type('string').describe("The user's website URL."),
      zip: type('string').describe("The user's zip code."),
    })['~standard'],
  },
})

export const patchUserProfileHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': UserProfileSchema['~standard'] },
  response: { '~standard': UserProfileSchema['~standard'] },
})

export const getUserScheduledSendsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type(UserScheduledSendStatusSchema).array()['~standard'] },
})

export const postUserScheduledSendsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      batch_id: type('string')
        .and(/^[a-zA-Z0-9]/)
        .describe('The batch ID is the identifier that your scheduled mail sends share.'),
      status: type("'pause' | 'cancel'").describe(
        'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
      ),
    })['~standard'],
  },
  response: { '~standard': UserScheduledSendStatusSchema['~standard'] },
})

export const getUserScheduledSendsBatchIdHandler = defineHandler({
  param: { '~standard': type({ batch_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type(UserScheduledSendStatusSchema).array()['~standard'] },
})

export const deleteUserScheduledSendsBatchIdHandler = defineHandler({
  param: { '~standard': type({ batch_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
})

export const patchUserScheduledSendsBatchIdHandler = defineHandler({
  param: { '~standard': type({ batch_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      status: type("'cancel' | 'pause'").describe(
        'The status you would like the scheduled send to have.',
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown | null')['~standard'] },
})

export const getUserSettingsEnforcedTlsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': EnforcedTlsRequestResponseSchema['~standard'] },
})

export const patchUserSettingsEnforcedTlsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': EnforcedTlsRequestResponseSchema['~standard'] },
  response: { '~standard': EnforcedTlsRequestResponseSchema['~standard'] },
})

export const getUserUsernameHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      user_id: type('number.integer').describe('The user ID for your account.'),
      username: type('string').describe('Your account username.'),
    })['~standard'],
  },
})

export const putUserUsernameHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'username?': type('string').describe(
        'The new username you would like to use for your account.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      username: type('string').describe('The current username on file for your account.'),
    })['~standard'],
  },
})

export const getUserWebhooksEventSettingsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': EventWebhookResponseSchema['~standard'] },
})

export const patchUserWebhooksEventSettingsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': EventWebhookUpdateOauthRequestSchema['~standard'] },
  response: { '~standard': EventWebhookResponseSchema['~standard'] },
})

export const getUserWebhooksEventSettingsSignedHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      public_key: type('string').describe(
        'The public key you can use to verify the Twilio SendGrid signature.',
      ),
    })['~standard'],
  },
})

export const patchUserWebhooksEventSettingsSignedHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': type({ enabled: 'boolean' })['~standard'] },
  response: {
    '~standard': type({
      public_key: type('string').describe(
        'The public key you can use to verify the Twilio SendGrid signature.',
      ),
    })['~standard'],
  },
})

export const postUserWebhooksEventTestHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'oauth_client_id?': type('string').describe(
        'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
      ),
      'oauth_client_secret?': type('string').describe(
        'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
      ),
      'oauth_token_url?': type('string').describe(
        'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
      ),
      'url?': type('string').describe(
        'The URL where you would like the test notification to be sent.',
      ),
    })['~standard'],
  },
})

export const getUserWebhooksParseSettingsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type(ParseSettingSchema)
        .array()
        .describe('The list of your current inbound parse settings.'),
    })['~standard'],
  },
})

export const postUserWebhooksParseSettingsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': ParseSettingSchema['~standard'] },
  response: { '~standard': ParseSettingSchema['~standard'] },
})

export const getUserWebhooksParseSettingsHostnameHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': ParseSettingSchema['~standard'] },
})

export const deleteUserWebhooksParseSettingsHostnameHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchUserWebhooksParseSettingsHostnameHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: { '~standard': ParseSettingSchema['~standard'] },
  response: { '~standard': ParseSettingSchema['~standard'] },
})

export const getUserWebhooksParseStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': 'string',
      'offset?': 'string',
      'aggregated_by?': "'day' | 'week' | 'month'",
      start_date: 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        date: type('string').describe('The date that the stats were collected.'),
        stats: type(
          type({
            'metrics?': type({
              received: type('number').describe(
                'The number of emails received and parsed by the Parse Webhook.',
              ),
            }),
          }),
        )
          .array()
          .describe('The Parse Webhook usage statistics.'),
      }),
    ).array()['~standard'],
  },
})

export const postValidationsEmailHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string').describe('The email address that you want to validate.'),
      'source?': type('string').describe(
        'A one-word classifier for where this validation originated.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      result: type({
        checks: type({
          additional: type({
            has_known_bounces: type('boolean').describe(
              'WHether email sent to this address from your account has bounced.',
            ),
            has_suspected_bounces: type('boolean').describe(
              'Whether our model predicts that the email address might bounce.',
            ),
          }).describe('Additional checks on the email address.'),
          domain: type({
            has_mx_or_a_record: type('boolean').describe(
              'Whether the email has appropriate DNS records to deliver a message. ',
            ),
            has_valid_address_syntax: type('boolean').describe(
              'Whether the email address syntax is valid.',
            ),
            is_suspected_disposable_address: type('boolean').describe(
              'Whether the domain appears to be from a disposable email address service.',
            ),
          }).describe('Checks on the domain portion of the email address.'),
          local_part: type({
            is_suspected_role_address: type('boolean').describe(
              'Whether the local part of email appears to be a role or group (e.g., hr, admin)',
            ),
          }).describe('Checks on the local part of the email address.'),
        }).describe('Granular checks for email address validity.'),
        email: type('string.email').describe('The email being validated'),
        host: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).describe('The domain of the email address.'),
        ip_address: type('string').describe('The IP address associated with this email.'),
        local: type('string').describe('The local part of the email address.'),
        score: type('number').describe('A numeric representation of the email validity.'),
        'source?': type('string').describe('The source of the validation, as per the API request.'),
        'suggestion?': type('string').describe(
          'A suggested correction in the event of domain name typos (e.g., gmial.com)',
        ),
        verdict: type("'Valid' | 'Risky' | 'Invalid'").describe(
          'A generic classification of whether or not the email address is valid.',
        ),
      }),
    })['~standard'],
  },
})

export const getVerifiedSendersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'lastSeenID?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'results?': type(VerifiedSenderResponseSchemaSchema).array() })[
      '~standard'
    ],
  },
})

export const postVerifiedSendersHandler = defineHandler({
  json: { '~standard': VerifiedSenderRequestSchemaSchema['~standard'] },
  response: { '~standard': VerifiedSenderResponseSchemaSchema['~standard'] },
})

export const getVerifiedSendersDomainsHandler = defineHandler({
  response: {
    '~standard': type({ results: type({ hard_failures: 'string[]', soft_failures: 'string[]' }) })[
      '~standard'
    ],
  },
})

export const postVerifiedSendersResendIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getVerifiedSendersStepsCompletedHandler = defineHandler({
  response: {
    '~standard': type({
      'results?': type({ 'domain_verified?': 'boolean', 'sender_verified?': 'boolean' }),
    })['~standard'],
  },
})

export const getVerifiedSendersVerifyTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
})

export const deleteVerifiedSendersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchVerifiedSendersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': VerifiedSenderRequestSchemaSchema['~standard'] },
  response: { '~standard': VerifiedSenderResponseSchemaSchema['~standard'] },
})

export const postWhitelabelDnsEmailHandler = defineHandler({
  json: {
    '~standard': type({
      domain_id: type('number.integer >= 0').describe('The ID of your SendGrid domain record.'),
      email: type('string.email').describe('The email address to send the DNS information to.'),
      link_id: 'number.integer >= 0',
      'message?': type('string').describe(
        'A custom text block to include in the email body sent with the records.',
      ),
    })['~standard'],
  },
})

export const getWhitelabelDomainsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'exclude_subusers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'username?': 'string',
      'domain?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': DomainAuthentication200ResponseSchema['~standard'] },
})

export const postWhitelabelDomainsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'automatic_security?': type('boolean').describe(
        'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
      ),
      'custom_dkim_selector?': type('string').describe(
        'Add a custom DKIM selector. Accepts three letters or numbers.',
      ),
      'custom_spf?': type('boolean').describe(
        'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
      ),
      'default?': type('boolean').describe(
        "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
      ),
      domain: type('string').describe('Domain being authenticated.'),
      'ips?': type('string[]').describe(
        'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
      ),
      'subdomain?': type('string').describe('The subdomain to use for this authenticated domain.'),
      'username?': type('string').describe('The username associated with this domain.'),
    })['~standard'],
  },
  response: { '~standard': AuthenticationDomainSchema['~standard'] },
})

export const getWhitelabelDomainsDefaultHandler = defineHandler({
  query: { '~standard': type({ 'domain?': 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': DomainAuthentication200ResponseSchema['~standard'] },
})

export const getWhitelabelDomainsSubuserHandler = defineHandler({
  query: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': DomainAuthenticationDomainSpfSchema['~standard'] },
})

export const deleteWhitelabelDomainsSubuserHandler = defineHandler({
  query: { '~standard': type({ 'username?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getWhitelabelDomainsDomainIdHandler = defineHandler({
  param: { '~standard': type({ domain_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': AuthenticationDomainSchema['~standard'] },
})

export const deleteWhitelabelDomainsDomainIdHandler = defineHandler({
  param: { '~standard': type({ domain_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchWhitelabelDomainsDomainIdHandler = defineHandler({
  param: { '~standard': type({ domain_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'custom_spf?': type('boolean').describe(
        'Indicates whether to generate a custom SPF record for manual security.',
      ),
      'default?': type('boolean').describe(
        'Indicates whether this is the default authenticated domain.',
      ),
    })['~standard'],
  },
  response: { '~standard': DomainAuthentication200ResponseSchema['~standard'] },
})

export const postWhitelabelDomainsDomainIdSubuserHandler = defineHandler({
  param: {
    '~standard': type({
      domain_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      username: type('string').describe('Username to associate with the authenticated domain.'),
    })['~standard'],
  },
  response: { '~standard': DomainAuthenticationDomainSpfSchema['~standard'] },
})

export const postWhitelabelDomainsIdIpsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      ip: type('string').describe(
        'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
      ),
    })['~standard'],
  },
  response: { '~standard': DomainAuthenticationDomainSpfSchema['~standard'] },
})

export const deleteWhitelabelDomainsIdIpsIpHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      ip: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': DomainAuthenticationDomainSpfSchema['~standard'] },
})

export const postWhitelabelDomainsIdValidateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'id?': type('number.integer').describe('The ID of the authenticated domain.'),
      'valid?': type('boolean').describe('Indicates if this is a valid authenticated domain.'),
      'validation_results?': type({
        'dkim1?': type({
          'reason?': 'string | null',
          'valid?': type('boolean').describe('Indicates if the DNS record is valid.'),
        }).describe('A DNS record for this authenticated domain.'),
        'dkim2?': type({
          'reason?': 'string | null',
          'valid?': type('boolean').describe('Indicates if the DNS record is valid.'),
        }).describe('A DNS record for this authenticated domain.'),
        'mail_cname?': type({
          'reason?': type('string | null').describe('The reason this record is invalid.'),
          'valid?': type('boolean').describe('Indicates if this DNS record is valid.'),
        }).describe('The CNAME record for the authenticated domain.'),
        'spf?': type({
          'reason?': 'string | null',
          'valid?': type('boolean').describe('Indicates if the SPF record is valid.'),
        }).describe('The SPF record for the authenticated domain.'),
      }).describe(
        'The individual DNS records that are checked when validating, including the reason for any invalid DNS records.',
      ),
    })['~standard'],
  },
})

export const getWhitelabelIpsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ip?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type(ReverseDnsSchema).array()['~standard'] },
})

export const postWhitelabelIpsHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      domain: type('string').describe(
        'The root, or sending, domain that will be used to send message from the IP address.',
      ),
      ip: type('string').describe('The IP address for which you want to set up reverse DNS.'),
      'subdomain?': type('string').describe(
        'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
      ),
    })['~standard'],
  },
  response: { '~standard': ReverseDnsSchema['~standard'] },
})

export const getWhitelabelIpsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': ReverseDnsSchema['~standard'] },
})

export const deleteWhitelabelIpsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postWhitelabelIpsIdValidateHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: type('number.integer').describe('The ID of the reverse DNS record.'),
      valid: type('true | false').describe('Indicates if the reverse DNS record is valid.'),
      validation_results: type({
        'a_record?': type({
          reason: type('string | null').describe(
            'The reason the reverse DNS record could not be validated. Is `null` if the reverse DNS record was validated.',
          ),
          valid: type('true | false').describe(
            'Indicates if the reverse DNS record could be validated.',
          ),
        }),
      }).describe('The specific results of the validation.'),
    })['~standard'],
  },
})

export const getWhitelabelLinksHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type(LinkBranding200ResponseSchema).array()['~standard'] },
})

export const postWhitelabelLinksHandler = defineHandler({
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'default?': type('true | false').describe(
        'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
      ),
      domain: type('string').describe(
        'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
      ),
      'subdomain?': type('string').describe(
        'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
      ),
    })['~standard'],
  },
  response: { '~standard': LinkBranding200ResponseSchema['~standard'] },
})

export const getWhitelabelLinksDefaultHandler = defineHandler({
  query: { '~standard': type({ 'domain?': 'string' })['~standard'] },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': LinkBranding200ResponseSchema['~standard'] },
})

export const getWhitelabelLinksSubuserHandler = defineHandler({
  query: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': LinkBranding200ResponseSchema['~standard'] },
})

export const deleteWhitelabelLinksSubuserHandler = defineHandler({
  query: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getWhitelabelLinksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': LinkBranding200ResponseSchema['~standard'] },
})

export const deleteWhitelabelLinksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchWhitelabelLinksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'default?': type('true | false').describe(
        'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
      ),
    })['~standard'],
  },
  response: { '~standard': LinkBranding200ResponseSchema['~standard'] },
})

export const postWhitelabelLinksIdValidateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'on-behalf-of?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: type('number.integer').describe('The ID of the branded link.'),
      valid: type('true | false').describe('Indicates if the link branding is valid.'),
      validation_results: type({
        domain_cname: type({
          reason: type('string | null').describe(
            'Null if the DNS record is valid. If the DNS record is invalid, this will explain why.',
          ),
          valid: type('true | false').describe('Indicates if this DNS record is valid.'),
        }).describe('The DNS record generated for the sending domain used for this branded link.'),
        'owner_cname?': type({
          reason: type('string | null').describe(
            'Null if valid. If the DNS record is invalid, this will explain why.',
          ),
          valid: type('true | false').describe('Indicates if the DNS record is valid.'),
        }).describe('The DNS record created to verify the branded link.'),
      }).describe(
        'The individual validation results for each of the DNS records associated with this branded link.',
      ),
    })['~standard'],
  },
})

export const postWhitelabelLinksLinkIdSubuserHandler = defineHandler({
  param: {
    '~standard': type({
      link_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'username?': type('string').describe(
        'The username of the subuser account that you want to associate the branded link with.',
      ),
    })['~standard'],
  },
  response: { '~standard': LinkBranding200ResponseSchema['~standard'] },
})
