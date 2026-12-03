import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SendersIdRequestBodySchema = v.object({
  address: v.pipe(v.string(), v.description('The physical address of the sender identity.')),
  address_2: v.optional(
    v.pipe(v.string(), v.description('Additional sender identity address information.')),
  ),
  city: v.pipe(v.string(), v.description('The city of the sender identity.')),
  country: v.pipe(v.string(), v.description('The country of the sender identity.')),
  from: v.object({
    email: v.pipe(
      v.string(),
      v.description('This is where the email will appear to originate from for your recipient'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'This is the name appended to the from email field. IE - Your name or company name.',
      ),
    ),
  }),
  nickname: v.pipe(
    v.string(),
    v.description('A nickname for the sender identity. Not used for sending.'),
  ),
  reply_to: v.optional(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('This is the email that your recipient will reply to.'),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'This is the name appended to the reply to email field. IE - Your name or company name.',
          ),
        ),
      ),
    }),
  ),
  state: v.optional(v.pipe(v.string(), v.description('The state of the sender identity.'))),
  zip: v.optional(v.pipe(v.string(), v.description('The zipcode of the sender identity.'))),
})

export type SendersIdRequestBody = v.InferOutput<typeof SendersIdRequestBodySchema>

export const TNESenderIDSchema = v.intersect([
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier of the sender.'),
      ),
    }),
  ),
  SendersIdRequestBodySchema,
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the sender identity was created.'),
      ),
      locked: v.pipe(
        v.boolean(),
        v.description(
          "A sender identity is locked when it is associated with a campaign in the Draft, Scheduled, or In Progress state. You can't update or delete a locked sender identity.",
        ),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the sender identity was last updated.'),
      ),
      verified: v.pipe(
        v.partial(
          v.object({
            reason: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The reason for a verification failure, or null if verification succeeeded or has yet to take place.',
              ),
            ),
            status: v.pipe(
              v.boolean(),
              v.description(
                'Whether the sender identity has been verified. Only verified sender identities can be used to send email.',
              ),
            ),
          }),
        ),
        v.description('Only verified sender identities can be used to send email.'),
      ),
    }),
  ),
])

export type TNESenderID = v.InferOutput<typeof TNESenderIDSchema>

export const MetadataSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer(), v.minValue(0)),
    next: v.pipe(v.string(), v.url()),
    prev: v.pipe(v.string(), v.url()),
    self: v.pipe(v.string(), v.url()),
  }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const AbbvMessageSchema = v.pipe(
  v.object({
    clicks_count: v.pipe(v.number(), v.integer()),
    from_email: v.string(),
    last_event_time: v.pipe(v.string(), v.description('iso 8601 format')),
    msg_id: v.string(),
    opens_count: v.pipe(v.number(), v.integer()),
    status: v.picklist(['processed', 'delivered', 'not_delivered']),
    subject: v.string(),
    to_email: v.string(),
  }),
  v.metadata({
    examples: [
      {
        clicks_count: 2,
        from_email: 'from@test.com',
        last_event_time: '2017-10-13T18:56:21Z',
        msg_id: 'abc123',
        opens_count: 1,
        status: 'processed',
        subject: 'anim Duis sint veniam',
        to_email: 'test@test.com',
      },
    ],
  }),
)

export type AbbvMessage = v.InferOutput<typeof AbbvMessageSchema>

export const AbtestSummarySchema = v.nullable(
  v.object({
    duration: v.pipe(v.string(), v.description('How long the A/B Testing will last')),
    expiration_date: v.pipe(
      v.nullable(v.string()),
      v.description('Last day to select an A/B Test Winner'),
    ),
    test_percentage: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('What percentage of your recipient will be included in your A/B testing'),
    ),
    type: v.pipe(
      v.picklist(['subject', 'content']),
      v.description('What differs between the A/B tests'),
    ),
    winner_criteria: v.pipe(
      v.picklist(['open', 'click', 'manual']),
      v.description('How the winner will be decided'),
    ),
    winner_selected_at: v.pipe(
      v.nullable(v.string()),
      v.description('When the winner was selected'),
    ),
    winning_template_id: v.pipe(v.string(), v.description('Winner of the A/B Test')),
  }),
)

export type AbtestSummary = v.InferOutput<typeof AbtestSummarySchema>

export const AdvancedStatsClicksSchema = v.pipe(
  v.partial(
    v.object({
      clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of links that were clicked in your emails.'),
      ),
      unique_clicks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of unique recipients who clicked links in your emails.'),
      ),
    }),
  ),
  v.description('The individual events and their stats.'),
)

export type AdvancedStatsClicks = v.InferOutput<typeof AdvancedStatsClicksSchema>

export const AdvancedStatsOpensSchema = v.pipe(
  v.partial(
    v.object({
      opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of times your emails were opened by recipients.'),
      ),
      unique_opens: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of unique recipients who opened your emails.'),
      ),
    }),
  ),
  v.description('The individual events and their stats.'),
)

export type AdvancedStatsOpens = v.InferOutput<typeof AdvancedStatsOpensSchema>

export const AdvancedStatsClicksOpensSchema = v.pipe(
  v.intersect([AdvancedStatsClicksSchema, AdvancedStatsOpensSchema]),
  v.description('The individual events and their stats.'),
)

export type AdvancedStatsClicksOpens = v.InferOutput<typeof AdvancedStatsClicksOpensSchema>

export const AdvancedStatsMailboxProviderSchema = v.pipe(
  v.intersect([
    AdvancedStatsClicksOpensSchema,
    v.pipe(
      v.partial(
        v.object({
          blocks: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of emails that were not allowed to be delivered by ISPs.'),
          ),
          bounces: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of emails that bounced instead of being delivered.'),
          ),
          deferred: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of emails that temporarily could not be delivered.'),
          ),
          delivered: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
            ),
          ),
          drops: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of emails that were not delivered due to the recipient email address being on a suppression list.',
            ),
          ),
          processed: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Requests from your website, application, or mail client via SMTP Relay or the Web API that SendGrid processed.',
            ),
          ),
          requests: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of emails that were requested to be delivered.'),
          ),
          spam_reports: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of recipients who marked your email as spam.'),
          ),
        }),
      ),
      v.description('The individual events and their stats.'),
    ),
  ]),
  v.description('The individual events and their stats.'),
)

export type AdvancedStatsMailboxProvider = v.InferOutput<typeof AdvancedStatsMailboxProviderSchema>

export const SegmentStatusResponseSchema = v.pipe(
  v.object({
    error_message: v.optional(
      v.pipe(
        v.string(),
        v.description('Describes any errors that were encountered during query validation'),
      ),
    ),
    query_validation: v.pipe(
      v.string(),
      v.description('Status of query validation. PENDING, VALID, or INVALID'),
    ),
  }),
  v.description(
    "Segment status indicates whether the segment's contacts will be updated periodically",
  ),
)

export type SegmentStatusResponse = v.InferOutput<typeof SegmentStatusResponseSchema>

export const AllSegmentsResponseSchema = v.object({
  _metadata: v.optional(MetadataSchema),
  contacts_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of contacts present in the segment'),
  ),
  created_at: v.pipe(v.string(), v.description('ISO8601 timestamp of when the object was created')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.codePoints(36),
    ),
    v.description('ID assigned to the segment when created.'),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('Name of the segment.'),
  ),
  next_sample_update: v.pipe(
    v.string(),
    v.description('ISO8601 timestamp of when the samples will be next updated'),
  ),
  parent_list_ids: v.pipe(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(
      'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
    ),
  ),
  query_version: v.pipe(
    v.string(),
    v.description(
      "If not set, segment contains a query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
    ),
  ),
  sample_updated_at: v.pipe(
    v.string(),
    v.description('ISO8601 timestamp of when the samples were last updated'),
  ),
  status: SegmentStatusResponseSchema,
  updated_at: v.pipe(
    v.string(),
    v.description('ISO8601 timestamp of when the object was last updated'),
  ),
})

export type AllSegmentsResponse = v.InferOutput<typeof AllSegmentsResponseSchema>

export const ApiErrorSchema = v.object({
  error_id: v.string(),
  field: v.string(),
  message: v.string(),
})

export type ApiError = v.InferOutput<typeof ApiErrorSchema>

export const ApiErrorsSchema = v.partial(v.object({ errors: v.array(ApiErrorSchema) }))

export type ApiErrors = v.InferOutput<typeof ApiErrorsSchema>

export const ApiKeyNameIdSchema = v.pipe(
  v.partial(
    v.object({
      api_key_id: v.pipe(v.string(), v.description('The ID of your API Key. ')),
      name: v.pipe(v.string(), v.description('The name of your API Key.')),
    }),
  ),
  v.metadata({ examples: [{ api_key_id: 'qfTQ6KG0QBiwWdJ0-pCLCA', name: 'Mail Send' }] }),
)

export type ApiKeyNameId = v.InferOutput<typeof ApiKeyNameIdSchema>

export const ApiKeyNameIdScopesSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        scopes: v.pipe(
          v.array(v.string()),
          v.description('The permissions this API Key has access to.'),
        ),
      }),
    ),
    ApiKeyNameIdSchema,
  ]),
  v.metadata({
    examples: [
      {
        api_key_id: 'qfTQ6KG0QBiwWdJ0-pCLCA',
        name: 'Mail Send',
        scopes: [
          'mail.send',
          'mail.batch.create',
          'mail.batch.read',
          'mail.batch.update',
          'mail.batch.delete',
          'user.scheduled_sends.create',
          'user.scheduled_sends.read',
          'user.scheduled_sends.update',
          'user.scheduled_sends.delete',
          'sender_verification_eligible',
          'sender_verification_legacy',
          '2fa_required',
        ],
      },
    ],
  }),
)

export type ApiKeyNameIdScopes = v.InferOutput<typeof ApiKeyNameIdScopesSchema>

export const AuthenticationDomainSchema = v.pipe(
  v.object({
    automatic_security: v.pipe(
      v.boolean(),
      v.description('Indicates if this authenticated domain uses automated security.'),
    ),
    custom_spf: v.pipe(
      v.boolean(),
      v.description('Indicates whether this authenticated domain uses custom SPF.'),
    ),
    default: v.pipe(
      v.boolean(),
      v.description('Indicates if this is the default authenticated domain.'),
    ),
    dns: v.pipe(
      v.object({
        dkim1: v.pipe(
          v.object({
            data: v.pipe(v.string(), v.description('The DNS record.')),
            host: v.pipe(
              v.string(),
              v.description('The domain that this DNS record was created for.'),
            ),
            type: v.pipe(v.string(), v.description('The type of DNS record.')),
            valid: v.pipe(v.boolean(), v.description('Indicates if this is a valid DNS record.')),
          }),
          v.description('A DNS record.'),
        ),
        dkim2: v.pipe(
          v.object({
            data: v.pipe(v.string(), v.description('The DNS record.')),
            host: v.pipe(
              v.string(),
              v.description('The domain that this DNS record was created for.'),
            ),
            type: v.pipe(v.string(), v.description('The type of DNS record.')),
            valid: v.pipe(v.boolean(), v.description('Indicates if this is a valid DNS record.')),
          }),
          v.description('A DNS record.'),
        ),
        mail_cname: v.pipe(
          v.object({
            data: v.pipe(v.string(), v.description('The CNAME record.')),
            host: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
              v.description('The domain that this CNAME is created for.'),
            ),
            type: v.pipe(v.string(), v.description('The type of DNS record.')),
            valid: v.pipe(v.boolean(), v.description('Indicates if this is a valid CNAME.')),
          }),
          v.description('The CNAME for your sending domain that points to sendgrid.net.'),
        ),
      }),
      v.description('The DNS records used to authenticate the sending domain.'),
    ),
    domain: v.pipe(v.string(), v.description('The domain to be authenticated.')),
    id: v.pipe(v.number(), v.description('The ID of the authenticated domain.')),
    ips: v.pipe(
      v.array(v.string()),
      v.description(
        'The IPs to be included in the custom SPF record for this authenticated domain.',
      ),
    ),
    legacy: v.pipe(
      v.boolean(),
      v.description(
        "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
      ),
    ),
    subdomain: v.pipe(
      v.string(),
      v.description('The subdomain to use for this authenticated domain.'),
    ),
    user_id: v.pipe(
      v.number(),
      v.description('The ID of the user that this domain is associated with.'),
    ),
    username: v.pipe(
      v.string(),
      v.description('The username that this domain will be associated with.'),
    ),
    valid: v.pipe(v.boolean(), v.description('Indicates if this is a valid authenticated domain.')),
  }),
  v.metadata({
    examples: [
      {
        automatic_security: true,
        custom_spf: false,
        default: true,
        dns: {
          dkim1: {
            data: 's1._domainkey.u7.wl.sendgrid.net',
            host: 's1._domainkey.example.com',
            type: 'cname',
            valid: true,
          },
          dkim2: {
            data: 's2._domainkey.u7.wl.sendgrid.net',
            host: 's2._domainkey.example.com',
            type: 'cname',
            valid: true,
          },
          mail_cname: {
            data: 'u7.wl.sendgrid.net',
            host: 'mail.example.com',
            type: 'cname',
            valid: true,
          },
        },
        domain: 'example.com',
        id: 45373692,
        ips: ['127.0.0.1'],
        legacy: false,
        subdomain: 'sub',
        user_id: 66036447,
        username: 'jdoe',
        valid: true,
      },
    ],
  }),
)

export type AuthenticationDomain = v.InferOutput<typeof AuthenticationDomainSchema>

export const LinkTrackingMetadataSchema = v.partial(
  v.object({
    count: v.pipe(
      v.number(),
      v.description('The number of items in the entire list, i.e., across all pages.'),
    ),
    next: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
      ),
    ),
    prev: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
      ),
    ),
    self: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL of the current page of results.'),
    ),
  }),
)

export type LinkTrackingMetadata = v.InferOutput<typeof LinkTrackingMetadataSchema>

export const AutomationsLinkStatsResponseSchema = v.object({
  _metadata: LinkTrackingMetadataSchema,
  results: v.pipe(
    v.array(
      v.object({
        clicks: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The number of clicks on this particular link.'),
        ),
        step_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
          ),
        ),
        url_location: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'This is the location of the link clicked in each Automation step. Links are located according to their position within the message; the topmost link has index `0`.',
            ),
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  total_clicks: v.pipe(v.number(), v.integer()),
})

export type AutomationsLinkStatsResponse = v.InferOutput<typeof AutomationsLinkStatsResponseSchema>

export const Metadata2Schema = v.partial(
  v.object({
    count: v.pipe(
      v.number(),
      v.description('The number of items in the entire list, i.e., across all pages.'),
    ),
    next: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
      ),
    ),
    prev: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
      ),
    ),
    self: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL of the current page of results.'),
    ),
  }),
)

export type Metadata2 = v.InferOutput<typeof Metadata2Schema>

export const MetricsSchema = v.object({
  bounce_drops: v.pipe(v.number(), v.integer()),
  bounces: v.pipe(v.number(), v.integer()),
  clicks: v.pipe(v.number(), v.integer()),
  delivered: v.pipe(v.number(), v.integer()),
  invalid_emails: v.pipe(v.number(), v.integer()),
  opens: v.pipe(v.number(), v.integer()),
  requests: v.pipe(v.number(), v.integer()),
  spam_report_drops: v.pipe(v.number(), v.integer()),
  spam_reports: v.pipe(v.number(), v.integer()),
  unique_clicks: v.pipe(v.number(), v.integer()),
  unique_opens: v.pipe(v.number(), v.integer()),
  unsubscribes: v.pipe(v.number(), v.integer()),
})

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const AutomationsResponseSchema = v.object({
  _metadata: v.optional(Metadata2Schema),
  results: v.array(
    v.object({
      aggregation: v.pipe(
        v.optional(v.string(), 'total'),
        v.description(
          'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('This is the ID of the Automation you are requesting stats for.'),
      ),
      stats: v.optional(MetricsSchema),
      step_id: v.pipe(
        v.optional(v.string(), 'all'),
        v.description(
          'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
        ),
      ),
    }),
  ),
})

export type AutomationsResponse = v.InferOutput<typeof AutomationsResponseSchema>

export const BlocksResponseSchema = v.pipe(
  v.array(
    v.object({
      created: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A Unix timestamp indicating when the email address was added to the blocks list.',
        ),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address that was added to the block list.'),
      ),
      reason: v.pipe(v.string(), v.description('An explanation for the reason of the block.')),
      status: v.pipe(v.string(), v.description('The status of the block.')),
    }),
  ),
  v.metadata({
    examples: [
      [
        {
          created: 1443651154,
          email: 'example@example.com',
          reason: 'error dialing remote address: dial tcp 10.57.152.165:25: no route to host',
          status: '4.0.0',
        },
      ],
    ],
  }),
)

export type BlocksResponse = v.InferOutput<typeof BlocksResponseSchema>

export const BounceResponseSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.number(),
        v.description('The unix timestamp for when the bounce record was created at SendGrid.'),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address that was added to the bounce list.'),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for the bounce. This typically will be a bounce code, an enhanced code, and a description.',
        ),
      ),
      status: v.pipe(v.string(), v.description('Enhanced SMTP bounce response')),
    }),
  ),
  v.metadata({
    examples: [
      {
        created: 1250337600,
        email: 'example@example.com',
        reason:
          "550 5.1.1 The email account that you tried to reach does not exist. Please try double-checking the recipient's email address for typos or unnecessary spaces. Learn more at  https://support.google.com/mail/answer/6596 o186si2389584ioe.63 - gsmtp ",
        status: '5.1.1',
      },
    ],
  }),
)

export type BounceResponse = v.InferOutput<typeof BounceResponseSchema>

export const CampaignRequestSchema = v.pipe(
  v.object({
    categories: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description('The categories you would like associated to this campaign.'),
      ),
    ),
    custom_unsubscribe_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'This is the url of the custom unsubscribe page that you provide for customers to unsubscribe from your suppression groups.',
        ),
      ),
    ),
    editor: v.optional(
      v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
    ),
    html_content: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The HTML of your marketing email.')),
    ),
    ip_pool: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The pool of IPs that you would like to send this email from.'),
      ),
    ),
    list_ids: v.optional(
      v.pipe(
        v.nullable(v.array(v.pipe(v.number(), v.integer()))),
        v.description(
          'The IDs of the lists you are sending this campaign to. You can have both segment IDs and list IDs',
        ),
      ),
    ),
    plain_content: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The plain text content of your emails.')),
    ),
    segment_ids: v.optional(
      v.pipe(
        v.nullable(v.array(v.pipe(v.number(), v.integer()))),
        v.description(
          'The segment IDs that you are sending this list to. You can have both segment IDs and list IDs. Segments are limited to 10 segment IDs.',
        ),
      ),
    ),
    sender_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The ID of the "sender" identity that you have created. Your recipients will see this as the "from" on your marketing emails.',
        ),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The subject of your campaign that your recipients will see.'),
      ),
    ),
    suppression_group_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The suppression group that this marketing email belongs to, allowing recipients to opt-out of emails of this type.',
        ),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'The display title of your campaign. This will be viewable by you in the Marketing Campaigns UI.',
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        categories: ['summer line'],
        custom_unsubscribe_url: '',
        html_content:
          '<html><head><title></title></head><body><p>Check out our summer line!</p></body></html>',
        id: 986724,
        ip_pool: 'marketing',
        list_ids: [110, 124],
        plain_content: 'Check out our summer line!',
        segment_ids: [110],
        sender_id: 124451,
        status: 'Draft',
        subject: 'New Products for Summer!',
        suppression_group_id: 42,
        title: 'May Newsletter',
      },
    ],
  }),
)

export type CampaignRequest = v.InferOutput<typeof CampaignRequestSchema>

export const CampaignResponseSchema = v.intersect([
  CampaignRequestSchema,
  v.object({
    id: v.optional(v.pipe(v.number(), v.integer())),
    status: v.pipe(v.string(), v.description('The status of your campaign.')),
  }),
])

export type CampaignResponse = v.InferOutput<typeof CampaignResponseSchema>

export const CategoryStatsSchema = v.pipe(
  v.object({
    date: v.pipe(v.string(), v.description('The date the statistics were gathered.')),
    stats: v.optional(
      v.array(
        v.object({
          metrics: v.optional(
            v.object({
              blocks: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The number of emails that were not allowed to be delivered by ISPs.',
                ),
              ),
              bounce_drops: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of emails that were dropped because of a bounce.'),
              ),
              bounces: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of emails that bounced instead of being delivered.'),
              ),
              clicks: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of links that were clicked.'),
              ),
              deferred: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of emails that temporarily could not be delivered.'),
              ),
              delivered: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
                ),
              ),
              invalid_emails: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
                ),
              ),
              opens: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The total number of times your emails were opened by recipients.'),
              ),
              processed: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
                ),
              ),
              requests: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of emails that were requested to be delivered.'),
              ),
              spam_report_drops: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
                ),
              ),
              spam_reports: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of recipients who marked your email as spam.'),
              ),
              unique_clicks: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of unique recipients who clicked links in your emails.'),
              ),
              unique_opens: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of unique recipients who opened your emails.'),
              ),
              unsubscribe_drops: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The number of emails dropped due to a recipient unsubscribing from your emails.',
                ),
              ),
              unsubscribes: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of recipients who unsubscribed from your emails.'),
              ),
            }),
          ),
          name: v.optional(v.pipe(v.string(), v.description('The name of the category.'))),
          type: v.pipe(v.string(), v.description('How you are segmenting your statistics.')),
        }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        date: '2015-01-01',
        stats: [
          {
            metrics: {
              blocks: 0,
              bounce_drops: 0,
              bounces: 0,
              clicks: 0,
              deferred: 0,
              delivered: 0,
              invalid_emails: 0,
              opens: 0,
              processed: 0,
              requests: 0,
              spam_report_drops: 0,
              spam_reports: 0,
              unique_clicks: 0,
              unique_opens: 0,
              unsubscribe_drops: 0,
              unsubscribes: 0,
            },
            name: 'cat1',
            type: 'category',
          },
          {
            metrics: {
              blocks: 0,
              bounce_drops: 0,
              bounces: 0,
              clicks: 0,
              deferred: 0,
              delivered: 0,
              invalid_emails: 0,
              opens: 0,
              processed: 0,
              requests: 0,
              spam_report_drops: 0,
              spam_reports: 0,
              unique_clicks: 0,
              unique_opens: 0,
              unsubscribe_drops: 0,
              unsubscribes: 0,
            },
            name: 'cat2',
            type: 'category',
          },
        ],
      },
    ],
  }),
)

export type CategoryStats = v.InferOutput<typeof CategoryStatsSchema>

export const CcBccEmailObjectSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description("The intended recipient's email address."),
    ),
    name: v.optional(v.pipe(v.string(), v.description("The intended recipient's name."))),
  }),
  v.metadata({ examples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] }),
)

export type CcBccEmailObject = v.InferOutput<typeof CcBccEmailObjectSchema>

export const ClickTrackingSchema = v.pipe(
  v.object({
    enable_text: v.pipe(
      v.boolean(),
      v.description('Indicates if click tracking is enabled for plain text emails.'),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Indicates if click tracking is enabled or disabled.'),
    ),
  }),
  v.metadata({ examples: [{ enable_text: false, enabled: false }] }),
)

export type ClickTracking = v.InferOutput<typeof ClickTrackingSchema>

export const SelfmetadataSchema = v.partial(
  v.object({ self: v.pipe(v.string(), v.description('A link to this object.')) }),
)

export type Selfmetadata = v.InferOutput<typeof SelfmetadataSchema>

export const CustomFieldsByNameSchema = v.pipe(
  v.object({}),
  v.metadata({
    examples: [
      {
        birthday: '2002-10-02T15:00:00Z',
        favoriteQuote: 'Coffee is a beverage that puts one to sleep when not drank.',
        shoe_size: 9.5,
      },
    ],
  }),
)

export type CustomFieldsByName = v.InferOutput<typeof CustomFieldsByNameSchema>

export const ContactDetailsSchema = v.object({
  _metadata: v.optional(SelfmetadataSchema),
  address_line_1: v.optional(v.string()),
  address_line_2: v.optional(v.string()),
  alternate_emails: v.optional(v.array(v.string())),
  city: v.optional(v.string()),
  country: v.optional(v.string()),
  created_at: v.pipe(
    v.string(),
    v.description('The ISO8601 timestamp when the contact was created.'),
  ),
  custom_fields: v.optional(CustomFieldsByNameSchema),
  email: v.optional(v.string()),
  first_name: v.optional(v.string()),
  id: v.string(),
  last_name: v.optional(v.string()),
  list_ids: v.array(v.string()),
  postal_code: v.optional(v.string()),
  state_province_region: v.optional(v.string()),
  updated_at: v.pipe(
    v.string(),
    v.description('The ISO8601 timestamp when the contact was updated.'),
  ),
})

export type ContactDetails = v.InferOutput<typeof ContactDetailsSchema>

export const ContactDetails2Schema = v.object({
  _metadata: v.optional(SelfmetadataSchema),
  address_line_1: v.optional(v.string()),
  address_line_2: v.optional(v.string()),
  alternate_emails: v.optional(v.nullable(v.array(v.pipe(v.string(), v.email())))),
  city: v.optional(v.string()),
  country: v.optional(v.string()),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  custom_fields: v.optional(v.object({})),
  email: v.optional(v.pipe(v.string(), v.email())),
  facebook: v.optional(v.string()),
  first_name: v.optional(v.string()),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.codePoints(36),
  ),
  last_name: v.optional(v.string()),
  line: v.optional(v.string()),
  list_ids: v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  phone_number: v.optional(v.string()),
  postal_code: v.optional(v.string()),
  segment_ids: v.optional(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  state_province_region: v.optional(v.string()),
  unique_name: v.optional(v.string()),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  whatsapp: v.optional(v.string()),
})

export type ContactDetails2 = v.InferOutput<typeof ContactDetails2Schema>

export const ContactDetails3Schema = v.object({
  _metadata: v.optional(SelfmetadataSchema),
  address_line_1: v.optional(v.string()),
  address_line_2: v.optional(v.string()),
  alternate_emails: v.optional(v.array(v.string())),
  city: v.optional(v.string()),
  country: v.optional(v.string()),
  created_at: v.string(),
  custom_fields: v.optional(v.object({})),
  email: v.optional(v.string()),
  facebook: v.optional(v.string()),
  first_name: v.optional(v.string()),
  id: v.string(),
  last_name: v.optional(v.string()),
  line: v.optional(v.string()),
  list_ids: v.array(v.string()),
  phone_number: v.optional(v.string()),
  postal_code: v.optional(v.string()),
  segment_ids: v.array(v.string()),
  state_province_region: v.optional(v.string()),
  unique_name: v.optional(v.string()),
  updated_at: v.string(),
  whatsapp: v.optional(v.string()),
})

export type ContactDetails3 = v.InferOutput<typeof ContactDetails3Schema>

export const ContactExportSchema = v.object({
  _metadata: v.optional(Metadata2Schema),
  completed_at: v.optional(
    v.pipe(v.string(), v.description('The ISO8601 timestamp when the export was completed.')),
  ),
  contact_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of exported contacts.'),
    ),
  ),
  created_at: v.pipe(v.string(), v.description('The ISO8601 timestamp when the export was begun.')),
  expires_at: v.pipe(
    v.string(),
    v.description('The ISO8601 timestamp when the exported file on S3 will expire.'),
  ),
  id: v.string(),
  message: v.optional(
    v.pipe(v.string(), v.description('A human readable message if the status is `failure`.')),
  ),
  status: v.pipe(
    v.picklist(['pending', 'ready', 'failure']),
    v.description("The export job's status. Allowed values: `pending`, `ready`, or `failure`."),
  ),
  updated_at: v.pipe(
    v.string(),
    v.description('The ISO8601 timestamp when the export was updated.'),
  ),
  urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('One or more download URLs for the contact file if the status is `ready`.'),
    ),
  ),
})

export type ContactExport = v.InferOutput<typeof ContactExportSchema>

export const ContactImportSchema = v.partial(
  v.object({
    finished_at: v.pipe(
      v.string(),
      v.description('The ISO8601 timestamp when the job was finished.'),
    ),
    id: v.pipe(v.string(), v.description('The job ID.')),
    job_type: v.pipe(
      v.string(),
      v.description('The job type. Allowed values: `upsert`, or `delete`.'),
    ),
    results: v.pipe(
      v.partial(
        v.object({
          created_count: v.pipe(
            v.number(),
            v.description('Created contact count from the import.'),
          ),
          deleted_count: v.pipe(
            v.number(),
            v.description('Count of deleted contacts that resulted in error.'),
          ),
          errored_count: v.pipe(
            v.number(),
            v.description('Count of imported contacts that resulted in error.'),
          ),
          errors_url: v.pipe(
            v.string(),
            v.description(
              'The download URL of the file which provides information about any errors.',
            ),
          ),
          requested_count: v.pipe(
            v.number(),
            v.description('Requested contact count from the import.'),
          ),
          updated_count: v.pipe(
            v.number(),
            v.description('Updated contact count from the import.'),
          ),
        }),
      ),
      v.description('Result map of the import job.'),
    ),
    started_at: v.pipe(
      v.string(),
      v.description('The ISO8601 timestamp when the job was created.'),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The job state. Allowed values: `pending`, `completed`, `errored`, or `failed`.',
      ),
    ),
  }),
)

export type ContactImport = v.InferOutput<typeof ContactImportSchema>

export const CustomFieldsByIdSchema = v.pipe(
  v.object({}),
  v.metadata({
    examples: [
      {
        e2: 'Coffee is a beverage that puts one to sleep when not drank.',
        w1: '2002-10-02T15:00:00Z',
        w33: 9.5,
      },
    ],
  }),
)

export type CustomFieldsById = v.InferOutput<typeof CustomFieldsByIdSchema>

export const ContactRequestSchema = v.object({
  address_line_1: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('The first line of the address.'),
    ),
  ),
  address_line_2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('An optional second line for the address.'),
    ),
  ),
  alternate_emails: v.optional(
    v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(254))), v.minLength(0), v.maxLength(5)),
      v.description('Additional emails associated with the contact.'),
    ),
  ),
  city: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(60)), v.description("The contact's city.")),
  ),
  country: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description("The contact's country. Can be a full name or an abbreviation."),
    ),
  ),
  custom_fields: v.optional(CustomFieldsByIdSchema),
  email: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(254)),
    v.description("The contact's primary email. This is required to be a valid email."),
  ),
  first_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description("The contact's personal name.")),
  ),
  last_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description("The contact's family name.")),
  ),
  postal_code: v.optional(
    v.pipe(v.string(), v.description("The contact's ZIP code or other postal code.")),
  ),
  state_province_region: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description("The contact's state, province, or region."),
    ),
  ),
})

export type ContactRequest = v.InferOutput<typeof ContactRequestSchema>

export const ContactSummarySchema = v.object({
  _metadata: v.optional(SelfmetadataSchema),
  created_at: v.pipe(v.number(), v.description('Unix Epoch Timestamp.')),
  email: v.optional(v.pipe(v.string(), v.description('Primary email address.'))),
  first_name: v.optional(v.string()),
  id: v.pipe(v.string(), v.description('Contact UUID.')),
  last_name: v.optional(v.string()),
  list_ids: v.pipe(v.array(v.string()), v.description('List UUID linked with this contact.')),
  updated_at: v.pipe(v.number(), v.description('Unix Epoch Timestamp.')),
})

export type ContactSummary = v.InferOutput<typeof ContactSummarySchema>

export const ContactResponseSchema = v.pipe(
  v.object({
    address_line_1: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0)),
      v.description('First line of address of the contact. This is a reserved field.'),
    ),
    address_line_2: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0)),
      v.description('Second line of address of the contact. This is a reserved field.'),
    ),
    alternate_emails: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.email(), v.minCodePoints(3), v.maxCodePoints(254))),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Alternate emails of the contact. This is a reserved field.'),
    ),
    city: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z\u0080-\u024F\s\/\-\)\(\`\.\"\']+$/), v.minCodePoints(0)),
      v.description('City associated with the contact. This is a reserved field.'),
    ),
    country: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0)),
      v.description(
        'Country associated with the address of the contact. This is a reserved field.',
      ),
    ),
    custom_fields: v.pipe(
      v.pipe(
        v.partial(
          v.looseObject({
            '': v.string(),
            custom_field_name1: v.pipe(v.string(), v.minCodePoints(0)),
            custom_field_name2: v.pipe(v.string(), v.minCodePoints(0)),
          }),
        ),
        v.check((input) => Object.keys(input).length >= 0),
      ),
      v.description(
        'The user may choose to create up to 120 custom fields or none at all. This is not a reserved field.',
      ),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email(), v.minCodePoints(3), v.maxCodePoints(254)),
      v.description('Email of the contact. This is a reserved field.'),
    ),
    first_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('First name of the contact. This is a reserved field.'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        v.maxCodePoints(36),
      ),
      v.description('ID assigned to a contact when added to the system.'),
    ),
    last_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Last name of the contact. This is a reserved field.'),
    ),
    list_ids: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('IDs of all lists the contact is part of'),
      ),
    ),
    postal_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Zipcode associated with the address of the contact. This is a reserved field.',
      ),
    ),
    segment_ids: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('IDs of all segments the contact is part of'),
      ),
    ),
    state_province_region: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0)),
      v.description('State associated with the contact. This is a reserved field.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        address_line_1: 'street address / P.O. box / CompanyName / c/o',
        address_line_2: 'apartment, suite, unit, building, floor etc',
        alternate_emails: ['abcd@yahoo.com', 'abcd@hotmail.com'],
        city: 'Redwood City',
        country: 'USA',
        custom_fields: {
          custom_field_name1: 'custom_field_value1',
          custom_field_name2: 'custom_field_value2',
        },
        email: 'abcd@gmail.com',
        first_name: 'Ab',
        id: '47d23ab0-d895-4359-a0d1-ffc7a6fc7e70',
        last_name: 'Cd',
        postal_code: 94063,
        state_province_region: 'CA',
      },
    ],
  }),
)

export type ContactResponse = v.InferOutput<typeof ContactResponseSchema>

export const ContactdbCustomFieldSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the field')),
      type: v.pipe(v.picklist(['date', 'text', 'number']), v.description('The type of the field.')),
    }),
  ),
  v.metadata({ examples: [{ name: 'first_name', type: 'text' }] }),
)

export type ContactdbCustomField = v.InferOutput<typeof ContactdbCustomFieldSchema>

export const ContactdbCustomFieldWithIdSchema = v.intersect([
  ContactdbCustomFieldSchema,
  v.partial(v.object({ id: v.pipe(v.number(), v.description('The ID of the custom field.')) })),
])

export type ContactdbCustomFieldWithId = v.InferOutput<typeof ContactdbCustomFieldWithIdSchema>

export const ContactdbCustomFieldWithIdValueSchema = v.intersect([
  ContactdbCustomFieldWithIdSchema,
  v.partial(
    v.object({
      value: v.pipe(
        v.nullable(v.string()),
        v.description("The value of this recipient's custom field"),
      ),
    }),
  ),
])

export type ContactdbCustomFieldWithIdValue = v.InferOutput<
  typeof ContactdbCustomFieldWithIdValueSchema
>

export const ContactdbListSchema = v.pipe(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The reference ID of your list.')),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of your list. Must be unique against all other list and segment names.',
      ),
    ),
    recipient_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The count of recipients currently in the list.'),
    ),
  }),
  v.metadata({ examples: [{ id: 1, name: 'listname', recipient_count: 0 }] }),
)

export type ContactdbList = v.InferOutput<typeof ContactdbListSchema>

export const ContactdbRecipientSchema = v.partial(
  v.object({
    recipients: v.array(
      v.object({
        created_at: v.optional(
          v.pipe(
            v.number(),
            v.description('The time this record was created in your contactdb, in unixtime.'),
          ),
        ),
        custom_fields: v.optional(
          v.pipe(
            v.array(ContactdbCustomFieldWithIdValueSchema),
            v.description('The custom fields assigned to this recipient and their values.'),
          ),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The email address of this recipient. This is a default custom field that SendGrid provides.',
          ),
        ),
        first_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The first name of this recipient. This is a default custom field that SendGrid provides.',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of this recipient.'))),
        last_clicked: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'The last time this recipient clicked a link from one of your campaigns, in unixtime.',
            ),
          ),
        ),
        last_emailed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'The last time this user was emailed by one of your campaigns, in unixtime.',
            ),
          ),
        ),
        last_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The last name of the recipient.')),
        ),
        last_opened: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The last time this recipient opened an email from you, in unixtime.'),
          ),
        ),
        updated_at: v.optional(
          v.pipe(v.number(), v.description("The last update date for this recipient's record.")),
        ),
      }),
    ),
  }),
)

export type ContactdbRecipient = v.InferOutput<typeof ContactdbRecipientSchema>

export const ContactdbRecipientCountSchema = v.pipe(
  v.object({ recipient_count: v.pipe(v.number(), v.description('The count of recipients.')) }),
  v.metadata({ examples: [{ recipient_count: 1234 }] }),
)

export type ContactdbRecipientCount = v.InferOutput<typeof ContactdbRecipientCountSchema>

export const ContactdbRecipientResponseSchema = v.pipe(
  v.object({
    error_count: v.pipe(
      v.optional(v.number(), 0),
      v.description('The number of errors found while adding recipients.'),
    ),
    error_indices: v.pipe(
      v.optional(v.array(v.number()), []),
      v.description('The indices of the recipient(s) sent that caused the error. '),
    ),
    errors: v.optional(
      v.array(v.partial(v.object({ error_indices: v.array(v.number()), message: v.string() }))),
    ),
    new_count: v.pipe(
      v.optional(v.number(), 0),
      v.description('The count of new recipients added to the contactdb.'),
    ),
    persisted_recipients: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('The recipient IDs of the recipients that already existed from this request.'),
    ),
    updated_count: v.pipe(
      v.optional(v.number(), 0),
      v.description('The recipients who were updated from this request.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        error_count: 1,
        error_indices: [2],
        errors: [{ error_indices: [2], message: 'Invalid email.' }],
        new_count: 2,
        persisted_recipients: ['YUBh', 'bWlsbGVyQG1pbGxlci50ZXN0'],
        updated_count: 0,
      },
    ],
  }),
)

export type ContactdbRecipientResponse = v.InferOutput<typeof ContactdbRecipientResponseSchema>

export const ContactdbSegmentsConditionsSchema = v.object({
  and_or: v.optional(v.picklist(['and', 'or', ''])),
  field: v.string(),
  operator: v.picklist(['eq', 'ne', 'lt', 'gt', 'contains']),
  value: v.string(),
})

export type ContactdbSegmentsConditions = v.InferOutput<typeof ContactdbSegmentsConditionsSchema>

export const ContactdbSegmentsSchema = v.pipe(
  v.object({
    conditions: v.pipe(
      v.array(ContactdbSegmentsConditionsSchema),
      v.description('The conditions for a recipient to be included in this segment.'),
    ),
    list_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The list id from which to make this segment. Not including this ID will mean your segment is created from the main contactdb rather than a list.',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of this segment.')),
    recipient_count: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The count of recipients in this list. This is not included on creation of segments.',
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        conditions: [
          { and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' },
          { and_or: 'and', field: 'last_clicked', operator: 'gt', value: '01/02/2015' },
          { and_or: 'or', field: 'clicks.campaign_identifier', operator: 'eq', value: '513' },
        ],
        list_id: 4,
        name: 'Last Name Miller',
        recipient_count: 1234,
      },
    ],
  }),
)

export type ContactdbSegments = v.InferOutput<typeof ContactdbSegmentsSchema>

export const ContactdbSegmentsWithIdSchema = v.intersect([
  v.object({ id: v.pipe(v.number(), v.description('The ID of the segment.')) }),
  ContactdbSegmentsSchema,
])

export type ContactdbSegmentsWithId = v.InferOutput<typeof ContactdbSegmentsWithIdSchema>

export const ContactsSchema = v.partial(
  v.object({
    address: v.string(),
    address2: v.object({}),
    city: v.string(),
    company: v.string(),
    country: v.string(),
    email: v.string(),
    first_name: v.string(),
    last_name: v.string(),
    phone: v.string(),
    state: v.string(),
    zip: v.string(),
  }),
)

export type Contacts = v.InferOutput<typeof ContactsSchema>

export const CreateIntegrationRequestSchema = v.object({
  completed_integration: v.optional(
    v.pipe(v.boolean(), v.description('Indicates if the integration is complete.')),
  ),
  enabled: v.pipe(v.boolean(), v.description('Indicates if the integration is enabled.')),
  entity_id: v.pipe(
    v.string(),
    v.description(
      'An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI.',
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid)',
    ),
  ),
  signin_url: v.pipe(
    v.string(),
    v.description(
      'The IdP\'s SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI.',
    ),
  ),
  signout_url: v.pipe(
    v.string(),
    v.description(
      'This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out.',
    ),
  ),
})

export type CreateIntegrationRequest = v.InferOutput<typeof CreateIntegrationRequestSchema>

export const CredentialsSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.partial(v.object({ api: v.string(), mail: v.string(), web: v.string() })),
      username: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        address: '1234 example street',
        address2: null,
        city: 'Denver',
        company: 'Company name',
        country: 'US',
        email: 'example@example.com',
        first_name: 'Example',
        last_name: 'User',
        phone: '(555) 555-5555',
        state: 'CO',
        zip: '55555',
      },
    ],
  }),
)

export type Credentials = v.InferOutput<typeof CredentialsSchema>

export const CustomFieldDefinitionsResponseSchema = v.pipe(
  v.object({
    field_type: v.picklist(['Text', 'Number', 'Date']),
    id: v.string(),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  v.metadata({ examples: [{ field_type: 'Date', id: 'a1_D', name: 'custom_field_name' }] }),
)

export type CustomFieldDefinitionsResponse = v.InferOutput<
  typeof CustomFieldDefinitionsResponseSchema
>

export const DesignDuplicateInputSchema = v.pipe(
  v.object({
    editor: v.optional(
      v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
    ),
    name: v.pipe(
      v.optional(v.string(), 'Duplicate: <original design name>'),
      v.description('The name of the new design.'),
    ),
  }),
  v.metadata({ examples: [{ editor: 'design', name: 'Ahoy, Cake or Pie Cafe!' }] }),
)

export type DesignDuplicateInput = v.InferOutput<typeof DesignDuplicateInputSchema>

export const DesignCommonFieldsSchema = v.intersect([
  DesignDuplicateInputSchema,
  v.object({
    categories: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.maxCodePoints(255))),
          v.maxLength(10),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The list of categories applied to the design'),
      ),
    ),
    generate_plain_content: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
      ),
    ),
    subject: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(5000)), v.description('Subject of the Design.')),
    ),
  }),
])

export type DesignCommonFields = v.InferOutput<typeof DesignCommonFieldsSchema>

export const DesignInputSchema = v.pipe(
  v.intersect([
    DesignDuplicateInputSchema,
    DesignCommonFieldsSchema,
    v.object({
      html_content: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1048576)),
        v.description('The HTML content of the Design.'),
      ),
      plain_content: v.pipe(
        v.optional(
          v.pipe(v.string(), v.maxCodePoints(1048576)),
          '<generated from html_content if left empty>',
        ),
        v.description('Plain text content of the Design.'),
      ),
    }),
  ]),
  v.metadata({
    examples: [
      {
        editor: 'design',
        html_content:
          '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">\n<html data-editor-version="2" class="sg-campaigns" xmlns="http://www.w3.org/1999/xhtml">\n    <head>\n      <meta http-equiv="Content-Type" content="text/html; charset=utf-8">\n      <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1">\n      <!--[if !mso]><!-->\n      <meta http-equiv="X-UA-Compatible" content="IE=Edge">\n      <!--<![endif]-->\n      <!--[if (gte mso 9)|(IE)]>\n      <xml>\n        <o:OfficeDocumentSettings>\n          <o:AllowPNG/>\n          <o:PixelsPerInch>96</o:PixelsPerInch>\n        </o:OfficeDocumentSettings>\n      </xml>\n      <![endif]-->\n      <!--[if (gte mso 9)|(IE)]>\n  <style type="text/css">\n    body {width: 600px;margin: 0 auto;}\n    table {border-collapse: collapse;}\n    table, td {mso-table-lspace: 0pt;mso-table-rspace: 0pt;}\n    img {-ms-interpolation-mode: bicubic;}\n  </style>\n<![endif]-->\n      <style type="text/css">\n    body, p, div {\n      font-family: arial,helvetica,sans-serif;\n      font-size: 14px;\n    }\n    body {\n      color: #000000;\n    }\n    body a {\n      color: #1188E6;\n      text-decoration: none;\n    }\n    p { margin: 0; padding: 0; }\n    table.wrapper {\n      width:100% !important;\n      table-layout: fixed;\n      -webkit-font-smoothing: antialiased;\n      -webkit-text-size-adjust: 100%;\n      -moz-text-size-adjust: 100%;\n      -ms-text-size-adjust: 100%;\n    }\n    img.max-width {\n      max-width: 100% !important;\n    }\n    .column.of-2 {\n      width: 50%;\n    }\n    .column.of-3 {\n      width: 33.333%;\n    }\n    .column.of-4 {\n      width: 25%;\n    }\n    ul ul ul ul  {\n      list-style-type: disc !important;\n    }\n    ol ol {\n      list-style-type: lower-roman !important;\n    }\n    ol ol ol {\n      list-style-type: lower-latin !important;\n    }\n    ol ol ol ol {\n      list-style-type: decimal !important;\n    }\n    @media screen and (max-width:480px) {\n      .preheader .rightColumnContent,\n      .footer .rightColumnContent {\n        text-align: left !important;\n      }\n      .preheader .rightColumnContent div,\n      .preheader .rightColumnContent span,\n      .footer .rightColumnContent div,\n      .footer .rightColumnContent span {\n        text-align: left !important;\n      }\n      .preheader .rightColumnContent,\n      .preheader .leftColumnContent {\n        font-size: 80% !important;\n        padding: 5px 0;\n      }\n      table.wrapper-mobile {\n        width: 100% !important;\n        table-layout: fixed;\n      }\n      img.max-width {\n        height: auto !important;\n        max-width: 100% !important;\n      }\n      a.bulletproof-button {\n        display: block !important;\n        width: auto !important;\n        font-size: 80%;\n        padding-left: 0 !important;\n        padding-right: 0 !important;\n      }\n      .columns {\n        width: 100% !important;\n      }\n      .column {\n        display: block !important;\n        width: 100% !important;\n        padding-left: 0 !important;\n        padding-right: 0 !important;\n        margin-left: 0 !important;\n        margin-right: 0 !important;\n      }\n      .social-icon-column {\n        display: inline-block !important;\n      }\n    }\n  </style>\n      <!--user entered Head Start--><!--End Head user entered-->\n    </head>\n    <body>\n      <center class="wrapper" data-link-color="#1188E6" data-body-style="font-size:14px; font-family:arial,helvetica,sans-serif; color:#000000; background-color:#FFFFFF;">\n        <div class="webkit">\n          <table cellpadding="0" cellspacing="0" border="0" width="100%" class="wrapper" bgcolor="#FFFFFF">\n            <tr>\n              <td valign="top" bgcolor="#FFFFFF" width="100%">\n                <table width="100%" role="content-container" class="outer" align="center" cellpadding="0" cellspacing="0" border="0">\n                  <tr>\n                    <td width="100%">\n                      <table width="100%" cellpadding="0" cellspacing="0" border="0">\n                        <tr>\n                          <td>\n                            <!--[if mso]>\n    <center>\n    <table><tr><td width="600">\n  <![endif]-->\n                                    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px;" align="center">\n                                      <tr>\n                                        <td role="modules-container" style="padding:0px 0px 0px 0px; color:#000000; text-align:left;" bgcolor="#FFFFFF" width="100%" align="left"><table class="module preheader preheader-hide" role="module" data-type="preheader" border="0" cellpadding="0" cellspacing="0" width="100%" style="display: none !important; mso-hide: all; visibility: hidden; opacity: 0; color: transparent; height: 0; width: 0;">\n    <tr>\n      <td role="module-content">\n        <p></p>\n      </td>\n    </tr>\n  </table><table class="module" role="module" data-type="text" border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout: fixed;" data-muid="41f90842-501c-4f08-96c9-17c0f74cb841" data-mc-module-version="2019-10-22">\n    <tbody>\n      <tr>\n        <td style="padding:18px 0px 18px 0px; line-height:22px; text-align:inherit;" height="100%" valign="top" bgcolor="" role="module-content"><div><div style="font-family: inherit; text-align: inherit">Ahoy, World!</div><div></div></div></td>\n      </tr>\n    </tbody>\n  </table><div data-role="module-unsubscribe" class="module" role="module" data-type="unsubscribe" style="color:#444444; font-size:12px; line-height:20px; padding:16px 16px 16px 16px; text-align:Center;" data-muid="4e838cf3-9892-4a6d-94d6-170e474d21e5"><div class="Unsubscribe--addressLine"><p class="Unsubscribe--senderName" style="font-size:12px; line-height:20px;">{{Sender_Name}}</p><p style="font-size:12px; line-height:20px;"><span class="Unsubscribe--senderAddress">{{Sender_Address}}</span>, <span class="Unsubscribe--senderCity">{{Sender_City}}</span>, <span class="Unsubscribe--senderState">{{Sender_State}}</span> <span class="Unsubscribe--senderZip">{{Sender_Zip}}</span></p></div><p style="font-size:12px; line-height:20px;"><a class="Unsubscribe--unsubscribeLink" href="{{{unsubscribe}}}" target="_blank" style="">Unsubscribe</a> - <a href="{{{unsubscribe_preferences}}}" target="_blank" class="Unsubscribe--unsubscribePreferences" style="">Unsubscribe Preferences</a></p></div></td>\n                                      </tr>\n                                    </table>\n                                    <!--[if mso]>\n                                  </td>\n                                </tr>\n                              </table>\n                            </center>\n                            <![endif]-->\n                          </td>\n                        </tr>\n                      </table>\n                    </td>\n                  </tr>\n                </table>\n              </td>\n            </tr>\n          </table>\n        </div>\n      </center>\n    </body>\n  </html>',
        name: 'Ahoy, World!',
        plain_content:
          'Ahoy, World!\n\n{{Sender_Name}}\n\n{{Sender_Address}} , {{Sender_City}} , {{Sender_State}} {{Sender_Zip}}\n\nUnsubscribe ( {{{unsubscribe}}} ) - Unsubscribe Preferences ( {{{unsubscribe_preferences}}} )',
        subject: 'Getting Started',
      },
    ],
  }),
)

export type DesignInput = v.InferOutput<typeof DesignInputSchema>

export const DesignOutputSummarySchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        created_at: v.pipe(v.string(), v.description('Datetime that Design was created.')),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('ID of the Design.'),
        ),
        thumbnail_url: v.pipe(
          v.string(),
          v.description("A Thumbnail preview of the template's html content."),
        ),
        updated_at: v.pipe(v.string(), v.description('Datetime that Design was last updated.')),
      }),
    ),
    DesignDuplicateInputSchema,
    DesignCommonFieldsSchema,
  ]),
  v.metadata({
    examples: [
      {
        _metadata: {
          count: 3,
          self: 'https://api.sendgrid.com/v3/designs?page_token=vHdvHCg0w1F-TmWJcPNpTEnFY2aPEmRBHONwOgZ6TgJbX2_I',
        },
        result: [
          {
            categories: ['welcome', 'new customer'],
            created_at: '2021-04-09T17:29:46Z',
            editor: 'code',
            generate_plain_content: true,
            id: '3247eaea-c912-42a3-b0bc-60bdaf210396',
            name: 'Welcome Email',
            subject: 'Welcom to the Cake or Pie Cafe',
            thumbnail_url:
              '//us-east-2-production-thumbnail-bucket.s3.amazonaws.com/llny8o5b3m636z92p7hbjnmq1jvpka39p370jwtin2s1wxv7x1sgm0y5fk518d0s.png',
            updated_at: '2021-04-09T17:29:55Z',
          },
          {
            categories: ['promo', 'coupon'],
            created_at: '2021-04-09T17:29:21Z',
            editor: 'design',
            generate_plain_content: true,
            id: '02dfd792-f31f-439a-a79e-5c47fbcfdbac',
            name: 'Monthly Promo',
            subject: 'Free Dozen Cupcakes',
            thumbnail_url:
              '//us-east-2-production-thumbnail-bucket.s3.amazonaws.com/hfyxahd7ues2ajuoeoqq2xe6ibdasl1q89ox0y9ncya2ftpoicssmtf9ddus4c39.png',
            updated_at: '2021-04-09T17:29:42Z',
          },
          {
            categories: [],
            created_at: '2020-10-09T17:33:46Z',
            editor: 'design',
            generate_plain_content: true,
            id: 'e54be823-19ef-4c6f-8b60-efd7514f492d',
            name: 'Duplicate: Ingrid & Anders',
            subject: 'Welcome to Ingrid & Anders!',
            thumbnail_url:
              '//us-east-2-production-thumbnail-bucket.s3.amazonaws.com/12kni9gjpyb9uxmwr9vk7unycjr70u95zoyhe9sg2zounul2zg7dih1s20k13q2z.png',
            updated_at: '2021-04-07T19:57:52Z',
          },
        ],
      },
    ],
  }),
)

export type DesignOutputSummary = v.InferOutput<typeof DesignOutputSummarySchema>

export const DesignOutputSchema = v.intersect([DesignOutputSummarySchema, DesignInputSchema])

export type DesignOutput = v.InferOutput<typeof DesignOutputSchema>

export const DomainAuthentication200ResponseSchema = v.pipe(
  v.array(
    v.intersect([
      AuthenticationDomainSchema,
      v.partial(
        v.object({
          last_validation_attempt_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'A Unix epoch timestamp representing the last time of a validation attempt.',
            ),
          ),
          subusers: v.array(
            v.partial(
              v.object({
                user_id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The ID of the subuser that this authenticated domain will be associated with.',
                  ),
                ),
                username: v.pipe(
                  v.string(),
                  v.description(
                    'The username of the subuser that this authenticated domain is associated with.',
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    ]),
  ),
  v.metadata({
    examples: [
      [
        {
          automatic_security: true,
          custom_spf: true,
          default: true,
          dns: {
            dkim1: {
              data: 's1._domainkey.u7.wl.sendgrid.net',
              host: 's1._domainkey.example.com',
              type: 'cname',
              valid: true,
            },
            dkim2: {
              data: 's2._domainkey.u7.wl.sendgrid.net',
              host: 's2._domainkey.example.com',
              type: 'cname',
              valid: true,
            },
            mail_cname: {
              data: 'u7.wl.sendgrid.net',
              host: 'mail.example.com',
              type: 'cname',
              valid: true,
            },
          },
          domain: 'example.com',
          id: 1,
          ips: ['192.168.1.1', '192.168.1.2'],
          legacy: false,
          subdomain: 'mail',
          user_id: 7,
          username: 'jane@example.com',
          valid: true,
        },
        {
          automatic_security: true,
          custom_spf: false,
          default: true,
          dns: {
            dkim1: {
              data: 'k=rsa; t=s; p=publicKey',
              host: 'example2.com',
              type: 'txt',
              valid: false,
            },
            dkim2: {
              data: 'k=rsa; t=s p=publicKey',
              host: 'example2.com',
              type: 'txt',
              valid: false,
            },
            mail_cname: {
              data: 'sendgrid.net',
              host: 'news.example2.com',
              type: 'mx',
              valid: false,
            },
          },
          domain: 'example2.com',
          id: 2,
          ips: [],
          legacy: false,
          subdomain: 'new',
          user_id: 8,
          username: 'john@example2.com',
          valid: false,
        },
      ],
    ],
  }),
)

export type DomainAuthentication200Response = v.InferOutput<
  typeof DomainAuthentication200ResponseSchema
>

export const DomainAuthenticationDomainSpfSchema = v.object({
  automatic_security: v.pipe(
    v.boolean(),
    v.description('Indicates if this authenticated domain uses automated security.'),
  ),
  custom_spf: v.pipe(
    v.boolean(),
    v.description('Indicates if this authenticated domain uses custom SPF.'),
  ),
  default: v.pipe(v.boolean(), v.description('Indicates if this is the default domain.')),
  dns: v.pipe(
    v.object({
      dkim: v.pipe(
        v.object({
          data: v.pipe(v.string(), v.description('The DKIM record.')),
          host: v.pipe(v.string(), v.description('The DNS labels for the DKIM signature.')),
          type: v.pipe(v.string(), v.description('The type of data in the DKIM record.')),
          valid: v.pipe(v.boolean(), v.description('Indicates if the DKIM record is valid.')),
        }),
        v.description('The DKIM record for messages sent using this authenticated domain.'),
      ),
      domain_spf: v.pipe(
        v.object({
          data: v.pipe(v.string(), v.description('The SPF record.')),
          host: v.pipe(
            v.string(),
            v.description('The root domain that this SPF record will be used to authenticate.'),
          ),
          type: v.pipe(v.string(), v.description('The type of data in the SPF record.')),
          valid: v.pipe(v.boolean(), v.description('Indicates if the SPF record is valid.')),
        }),
        v.description('The SPF record for the root domain.'),
      ),
      mail_server: v.pipe(
        v.object({
          data: v.pipe(
            v.string(),
            v.description(
              'The mail server responsible for accepting messages from the sending domain.',
            ),
          ),
          host: v.pipe(v.string(), v.description('The domain sending the messages.')),
          type: v.pipe(v.string(), v.description('They type of DNS record.')),
          valid: v.pipe(v.boolean(), v.description('Indicates if this is a valid DNS record.')),
        }),
        v.description(
          'Designates which mail server is responsible for accepting messages from a domain.',
        ),
      ),
      subdomain_spf: v.pipe(
        v.object({
          data: v.pipe(v.string(), v.description('The SPF record.')),
          host: v.pipe(
            v.string(),
            v.description('The domain that this SPF record will be used to authenticate.'),
          ),
          type: v.pipe(v.string(), v.description('The type of data in the SPF record.')),
          valid: v.pipe(v.boolean(), v.description('Indicates if this is a valid SPF record.')),
        }),
        v.description('The SPF record for the subdomain used to create this authenticated domain.'),
      ),
    }),
    v.description('The DNS records for this authenticated domain.'),
  ),
  domain: v.pipe(v.string(), v.description('The domain authenticated.')),
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the authenticated domain.')),
  ips: v.pipe(
    v.array(v.any()),
    v.description(
      'The IP addresses that are included in the SPF record for this authenticated domain.',
    ),
  ),
  legacy: v.pipe(
    v.boolean(),
    v.description(
      "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
    ),
  ),
  subdomain: v.optional(
    v.pipe(
      v.string(),
      v.description('The subdomain that was used to create this authenticated domain.'),
    ),
  ),
  user_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The user_id of the account that this authenticated domain is associated with.'),
  ),
  username: v.pipe(
    v.string(),
    v.description('The username of the account that this authenticated domain is associated with.'),
  ),
  valid: v.pipe(v.boolean(), v.description('Indicates if this is a valid authenticated domain .')),
})

export type DomainAuthenticationDomainSpf = v.InferOutput<
  typeof DomainAuthenticationDomainSpfSchema
>

export const EmailActivityResponseCommonFieldsSchema = v.object({
  from_email: v.pipe(
    v.optional(v.pipe(v.string(), v.email()), ''),
    v.description(
      "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
    ),
  ),
  msg_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A unique ID assigned to the message. This ID can be used to retrieve activity data for the specific message.',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['processed', 'delivered', 'not delivered']),
      v.description("The message's status."),
    ),
  ),
  subject: v.optional(v.pipe(v.string(), v.description("The email's subject line."))),
  to_email: v.optional(
    v.pipe(v.pipe(v.string(), v.email()), v.description("The intended recipient's email address.")),
  ),
})

export type EmailActivityResponseCommonFields = v.InferOutput<
  typeof EmailActivityResponseCommonFieldsSchema
>

export const EnforcedTlsRequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      require_tls: v.pipe(
        v.boolean(),
        v.description('Indicates if you want to require your recipients to support TLS. '),
      ),
      require_valid_cert: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if you want to require your recipients to have a valid certificate.',
        ),
      ),
    }),
  ),
  v.metadata({ examples: [{ require_tls: true, require_valid_cert: true }] }),
)

export type EnforcedTlsRequestResponse = v.InferOutput<typeof EnforcedTlsRequestResponseSchema>

export const ErrorSchema = v.object({
  error_id: v.optional(v.string()),
  field: v.optional(v.string()),
  message: v.string(),
  parameter: v.optional(v.string()),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.pipe(
  v.object({
    errors: v.array(
      v.object({
        field: v.optional(v.nullable(v.string())),
        message: v.pipe(
          v.nullable(v.string()),
          v.description('A description of what is wrong with the field passed in the request.'),
        ),
        parameter: v.pipe(
          v.string(),
          v.description('The parameter in the request body that is incorrect.'),
        ),
      }),
    ),
  }),
  v.description('If the request is incorrect, an array of errors will be returned.'),
)

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const ErrorsSegV2Schema = v.pipe(
  v.object({
    errors: v.array(
      v.object({
        field: v.pipe(v.string(), v.description('the field in the request body that is incorrect')),
        message: v.pipe(
          v.string(),
          v.description(
            'a description of what is specifically wrong with the field passed in the request',
          ),
        ),
      }),
    ),
  }),
  v.description('If the request is incorrect, an array of errors will be returned.'),
)

export type ErrorsSegV2 = v.InferOutput<typeof ErrorsSegV2Schema>

export const EventWebhookResponseSchema = v.object({
  bounce: v.pipe(
    v.boolean(),
    v.description('Receiving server could not or would not accept message.'),
  ),
  click: v.pipe(
    v.boolean(),
    v.description(
      'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
    ),
  ),
  deferred: v.pipe(
    v.boolean(),
    v.description("Recipient's email server temporarily rejected message."),
  ),
  delivered: v.pipe(
    v.boolean(),
    v.description('Message has been successfully delivered to the receiving server.'),
  ),
  dropped: v.pipe(
    v.boolean(),
    v.description(
      'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
    ),
  ),
  enabled: v.pipe(v.boolean(), v.description('Indicates if the event webhook is enabled.')),
  group_resubscribe: v.pipe(
    v.boolean(),
    v.description(
      'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    ),
  ),
  group_unsubscribe: v.pipe(
    v.boolean(),
    v.description(
      'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    ),
  ),
  oauth_client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token.',
      ),
    ),
  ),
  oauth_token_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.',
      ),
    ),
  ),
  open: v.pipe(
    v.boolean(),
    v.description(
      'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
    ),
  ),
  processed: v.pipe(
    v.boolean(),
    v.description('Message has been received and is ready to be delivered.'),
  ),
  spam_report: v.pipe(v.boolean(), v.description('Recipient marked a message as spam.')),
  unsubscribe: v.pipe(
    v.boolean(),
    v.description(
      "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
    ),
  ),
  url: v.pipe(v.string(), v.description('The URL that you want the event webhook to POST to.')),
})

export type EventWebhookResponse = v.InferOutput<typeof EventWebhookResponseSchema>

export const EventWebhookUpdateOauthRequestSchema = v.object({
  bounce: v.pipe(
    v.boolean(),
    v.description('Receiving server could not or would not accept message.'),
  ),
  click: v.pipe(
    v.boolean(),
    v.description(
      'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
    ),
  ),
  deferred: v.pipe(
    v.boolean(),
    v.description("Recipient's email server temporarily rejected message."),
  ),
  delivered: v.pipe(
    v.boolean(),
    v.description('Message has been successfully delivered to the receiving server.'),
  ),
  dropped: v.pipe(
    v.boolean(),
    v.description(
      'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
    ),
  ),
  enabled: v.pipe(v.boolean(), v.description('Indicates if the event webhook is enabled.')),
  group_resubscribe: v.pipe(
    v.boolean(),
    v.description(
      'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    ),
  ),
  group_unsubscribe: v.pipe(
    v.boolean(),
    v.description(
      'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    ),
  ),
  oauth_client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
      ),
    ),
  ),
  oauth_client_secret: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
      ),
    ),
  ),
  oauth_token_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
      ),
    ),
  ),
  open: v.pipe(
    v.boolean(),
    v.description(
      'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
    ),
  ),
  processed: v.pipe(
    v.boolean(),
    v.description('Message has been received and is ready to be delivered.'),
  ),
  spam_report: v.pipe(v.boolean(), v.description('Recipient marked a message as spam.')),
  unsubscribe: v.pipe(
    v.boolean(),
    v.description(
      "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
    ),
  ),
  url: v.pipe(v.string(), v.description('The URL that you want the event webhook to POST to.')),
})

export type EventWebhookUpdateOauthRequest = v.InferOutput<
  typeof EventWebhookUpdateOauthRequestSchema
>

export const FromEmailObjectSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A name or title associated with the sending email address.'),
      ),
    ),
  }),
  v.metadata({ examples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] }),
)

export type FromEmailObject = v.InferOutput<typeof FromEmailObjectSchema>

export const SegmentSummarySchema = v.object({
  contacts_count: v.pipe(v.number(), v.integer()),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('ISO8601 of created timestamp\n'),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.codePoints(36),
  ),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
  next_sample_update: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'ISO8601 string that is equal to `sample_updated_at` plus an internally calculated offset that depends on how often contacts enter or exit segments as the scheduled pipeline updates the samples.',
      ),
    ),
  ),
  parent_list_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.codePoints(36),
      ),
      v.description(
        'The id of the list if this segment is a child of a list.  This implies the query `AND CONTAINS(list_ids, ${parent_list_id})`',
      ),
    ),
  ),
  sample_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('ISO8601 timestamp the sample was last updated'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('ISO8601 timestamp the object was last updated'),
  ),
})

export type SegmentSummary = v.InferOutput<typeof SegmentSummarySchema>

export const SegmentWriteV2Schema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('Name of the segment.'),
  ),
  parent_list_ids: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
      ),
    ),
  ),
  query_dsl: v.pipe(
    v.string(),
    v.description('SQL query which will filter contacts based on the conditions provided'),
  ),
})

export type SegmentWriteV2 = v.InferOutput<typeof SegmentWriteV2Schema>

export const FullSegmentSchema = v.pipe(
  v.intersect([
    SegmentSummarySchema,
    v.object({
      contacts_sample: v.array(ContactResponseSchema),
      query_json: v.optional(
        v.pipe(v.object({}), v.description('AST representation of the query DSL')),
      ),
    }),
    SegmentWriteV2Schema,
  ]),
  v.metadata({
    examples: [
      {
        contacts_count: 9266921,
        contacts_sample: [
          {
            address_line_1: 'sunt aliqua',
            address_line_2: 'sit proident Lorem veniam labore',
            alternate_emails: [
              'yKDUP11FDch@QoU.vwy',
              'ZNSN5@czAMqPi.at',
              '7wr51kFVVKlcBSH@DWxOueOZepetzBrku.qosk',
              'iib-ObtO7Fxz5@vLJPRIFKPOqJGCEqcIDab.ypn',
            ],
            city: 'ȎţȸÛ\tč\u000bCŁ',
            contact_id: 'c1183ada-b784-49ac-9b1f-50e73578a6dc',
            country: 'do reprehenderit qui',
            custom_fields: {
              custom_field_name1: 'esse',
              custom_field_name2: 'in consectetur ut aliqua sint',
            },
            first_name: 'est',
            last_name: 'eiusmod in laboris velit cupidatat',
            postal_code: 30296612,
            primary_email: 'ft88@d.izxx',
            state_province_region: 'ut proident',
          },
        ],
        created_at: '2085-08-08T21:07:05.692Z',
        id: '58567a46-305e-48d1-b4f8-a006c906920e',
        name: 'culpa',
        next_sample_update: '',
        parent_list_id: '2357714d-3d82-4c80-826c-b44a4147f81c',
        query_dsl: 'cillum eiusmod',
        sample_updated_at: '3407-09-25T04:25:02.140Z',
        updated_at: '4431-05-07T22:23:22.352Z',
      },
    ],
  }),
)

export type FullSegment = v.InferOutput<typeof FullSegmentSchema>

export const GlobalEmptyRequestSchema = v.nullable(v.any())

export type GlobalEmptyRequest = v.InferOutput<typeof GlobalEmptyRequestSchema>

export const GlobalErrorResponseSchemaSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.array(
        v.object({
          field: v.optional(
            v.pipe(v.nullable(v.string()), v.description('the field that generated the error')),
          ),
          help: v.optional(
            v.pipe(v.object({}), v.description('helper text or docs for troubleshooting')),
          ),
          message: v.pipe(v.string(), v.description('the error message')),
        }),
      ),
      id: v.string(),
    }),
  ),
  v.metadata({ examples: [{ errors: [{ field: 'field_name', message: 'error message' }] }] }),
)

export type GlobalErrorResponseSchema = v.InferOutput<typeof GlobalErrorResponseSchemaSchema>

export const GlobalIdSchema = v.pipe(v.number(), v.integer())

export type GlobalId = v.InferOutput<typeof GlobalIdSchema>

export const GoogleAnalyticsSettingsSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Indicates if Google Analytics is enabled.')),
      utm_campaign: v.pipe(v.string(), v.description('The name of the campaign.')),
      utm_content: v.pipe(v.string(), v.description('Used to differentiate ads')),
      utm_medium: v.pipe(v.string(), v.description('Name of the marketing medium (e.g. "Email").')),
      utm_source: v.pipe(v.string(), v.description('Name of the referrer source. ')),
      utm_term: v.pipe(v.string(), v.description('Any paid keywords.')),
    }),
  ),
  v.metadata({
    examples: [
      {
        enabled: true,
        utm_campaign: 'website',
        utm_content: '',
        utm_medium: 'email',
        utm_source: 'sendgrid.com',
        utm_term: '',
      },
    ],
  }),
)

export type GoogleAnalyticsSettings = v.InferOutput<typeof GoogleAnalyticsSettingsSchema>

export const InvalidEmailSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A Unix timestamp indicating when the email address was added to the invalid emails list.',
        ),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address that was marked as invalid.'),
      ),
      reason: v.pipe(
        v.string(),
        v.description('The reason that the email address was marked as invalid.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        created: 1620141015,
        email: 'invalid@example.com',
        reason: 'Mail domain mentioned in email address is unknown',
      },
    ],
  }),
)

export type InvalidEmail = v.InferOutput<typeof InvalidEmailSchema>

export const IpAccessResponseSchema = v.pipe(
  v.partial(
    v.object({
      result: v.pipe(
        v.array(
          v.partial(
            v.object({
              created_at: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'A Unix timestamp indicating when the IP was added to the allow list.',
                ),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The ID of the allowed IP.'),
              ),
              ip: v.pipe(v.string(), v.description('The allowed IP.')),
              updated_at: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'A Unix timestamp indicating when the IPs allow status was most recently updated.',
                ),
              ),
            }),
          ),
        ),
        v.description('An array listing all of your allowed IPs.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        result: [
          { created_at: 1441824715, id: 1, ip: '192.168.1.1/32', updated_at: 1441824715 },
          { created_at: 1441824715, id: 2, ip: '192.0.0.0/8', updated_at: 1441824715 },
          { created_at: 1441824715, id: 3, ip: '192.168.1.3/32', updated_at: 1441824715 },
        ],
      },
    ],
  }),
)

export type IpAccessResponse = v.InferOutput<typeof IpAccessResponseSchema>

export const IpPoolSchema = v.object({
  name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('The name of the IP pool.')),
})

export type IpPool = v.InferOutput<typeof IpPoolSchema>

export const IpPoolResponseSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('The name of the IP pool.')) })),
  v.metadata({ examples: [{ name: 'sunt sint enim' }] }),
)

export type IpPoolResponse = v.InferOutput<typeof IpPoolResponseSchema>

export const IpWarmupResponseSchema = v.pipe(
  v.array(
    v.object({
      ip: v.pipe(v.string(), v.description('The IP address.')),
      start_date: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A Unix timestamp indicating when the IP address entered warmup mode.'),
      ),
    }),
  ),
  v.metadata({ examples: [[{ ip: '0.0.0.0', start_date: 1409616000 }]] }),
)

export type IpWarmupResponse = v.InferOutput<typeof IpWarmupResponseSchema>

export const LinkSchema = v.partial(v.object({ href: v.string(), rel: v.string() }))

export type Link = v.InferOutput<typeof LinkSchema>

export const LinkBranding200ResponseSchema = v.object({
  default: v.pipe(
    v.union([v.literal(true), v.literal(false)]),
    v.description('Indicates if this is the default link branding.'),
  ),
  dns: v.pipe(
    v.object({
      domain_cname: v.pipe(
        v.object({
          data: v.pipe(v.string(), v.description('The domain that the DNS record points to.')),
          host: v.pipe(
            v.string(),
            v.description(
              'The domain that this link branding will use for the links in your email.',
            ),
          ),
          type: v.pipe(
            v.picklist(['cname', 'txt', 'mx']),
            v.description('The type of DNS record that was generated.'),
          ),
          valid: v.pipe(
            v.union([v.literal(true), v.literal(false)]),
            v.description('Indicates if the DNS record is valid.'),
          ),
        }),
        v.description('The DNS record generated to point to your link branding subdomain.'),
      ),
      owner_cname: v.optional(
        v.pipe(
          v.object({
            data: v.pipe(v.string(), v.description('The domain that the DNS record points to.')),
            host: v.pipe(
              v.string(),
              v.description(
                'Used to verify the link branding. The subdomain of this domain is the ID of the user who created the link branding.',
              ),
            ),
            type: v.optional(
              v.pipe(
                v.picklist(['cname', 'txt', 'mx']),
                v.description('The type of DNS record generated.'),
              ),
            ),
            valid: v.pipe(
              v.union([v.literal(true), v.literal(false)]),
              v.description('Indicates if the DNS record is valid.'),
            ),
          }),
          v.description('The DNS record generated to verify who created the link branding.'),
        ),
      ),
    }),
    v.description('The DNS records generated for this link branding.'),
  ),
  domain: v.pipe(v.string(), v.description('The root domain of the branded link.')),
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the branded link.')),
  legacy: v.pipe(
    v.union([v.literal(true), v.literal(false)]),
    v.description(
      "Indicates if this link branding was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create new link branding if you need to update it.",
    ),
  ),
  subdomain: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The subdomain used to generate the DNS records for this link branding. This subdomain must be different from the subdomain used for your authenticated domain.',
      ),
    ),
  ),
  user_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The ID of the user that this link branding is associated with.'),
  ),
  username: v.pipe(
    v.string(),
    v.description('The username of the account that this link branding is associated with.'),
  ),
  valid: v.pipe(
    v.union([v.literal(true), v.literal(false)]),
    v.description('Indicates if this link branding is valid.'),
  ),
})

export type LinkBranding200Response = v.InferOutput<typeof LinkBranding200ResponseSchema>

export const ListSchema = v.partial(
  v.object({
    _metadata: SelfmetadataSchema,
    contact_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of contacts currently stored on the list.'),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(36)),
      v.description('The generated ID for your list.'),
    ),
    name: v.pipe(v.string(), v.description('The name you gave your list.')),
  }),
)

export type List = v.InferOutput<typeof ListSchema>

export const MailBatchIdSchema = v.pipe(
  v.object({ batch_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]/)) }),
  v.metadata({ examples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' }] }),
)

export type MailBatchId = v.InferOutput<typeof MailBatchIdSchema>

export const MailSettingsAddressWhitelabelSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Indicates if you have an email address whitelist enabled. '),
      ),
      list: v.pipe(
        v.array(v.string()),
        v.description('All email addresses that are currently on the whitelist.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }] }),
)

export type MailSettingsAddressWhitelabel = v.InferOutput<
  typeof MailSettingsAddressWhitelabelSchema
>

export const MailSettingsBouncePurgeSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Indicates if the bounce purge mail setting is enabled.'),
      ),
      hard_bounces: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The number of days after which SendGrid will purge all contacts from your hard bounces suppression lists.',
        ),
      ),
      soft_bounces: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The number of days after which SendGrid will purge all contacts from your soft bounces suppression lists.',
        ),
      ),
    }),
  ),
  v.metadata({ examples: [{ enabled: false, hard_bounces: null, soft_bounces: 1234 }] }),
)

export type MailSettingsBouncePurge = v.InferOutput<typeof MailSettingsBouncePurgeSchema>

export const MailSettingsFooterSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Indicates if the Footer mail setting is currently enabled.'),
      ),
      html_content: v.pipe(
        v.string(),
        v.description('The custom HTML content of your email footer.'),
      ),
      plain_content: v.pipe(
        v.string(),
        v.description('The plain text content of your email footer.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        enabled: true,
        html_content: 'Example HTML content',
        plain_content: 'Example plain content',
      },
    ],
  }),
)

export type MailSettingsFooter = v.InferOutput<typeof MailSettingsFooterSchema>

export const MailSettingsForwardBounceSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.nullable(v.string()),
        v.description('The email address that you would like your bounce reports forwarded to.'),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Indicates if the bounce forwarding mail setting is enabled.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ email: null, enabled: false }] }),
)

export type MailSettingsForwardBounce = v.InferOutput<typeof MailSettingsForwardBounceSchema>

export const MailSettingsForwardSpamSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('The email address where you would like the spam reports to be forwarded.'),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Indicates if the Forward Spam setting is enabled.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ email: '', enabled: true }] }),
)

export type MailSettingsForwardSpam = v.InferOutput<typeof MailSettingsForwardSpamSchema>

export const MailSettingsPatchSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('The email address of the recipient.')),
      enabled: v.pipe(v.boolean(), v.description('Indicates if the mail setting is enabled.')),
    }),
  ),
  v.metadata({ examples: [{ email: 'email@example.com', enabled: true }] }),
)

export type MailSettingsPatch = v.InferOutput<typeof MailSettingsPatchSchema>

export const MailSettingsTemplateSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Indicates if the legacy email template setting is enabled.'),
      ),
      html_content: v.pipe(
        v.string(),
        v.description('The HTML content that you want to use for your legacy email template.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ enabled: false, html_content: '<p><% body %>Example</p>\n' }] }),
)

export type MailSettingsTemplate = v.InferOutput<typeof MailSettingsTemplateSchema>

export const MakoEventSchema = v.pipe(
  v.object({
    attempt_num: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
        v.description(
          'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
        ),
      ),
    ),
    bounce_type: v.pipe(
      v.picklist(['bounced', 'blocked', 'expired']),
      v.description('Use to distinguish between types of bounces'),
    ),
    event_name: v.pipe(
      v.picklist([
        'bounced',
        'opened',
        'clicked',
        'processed',
        'dropped',
        'delivered',
        'deferred',
        'spam_report',
        'unsubscribe',
        'group_unsubscribe',
        'group_resubscribe',
      ]),
      v.description('Name of event'),
    ),
    http_user_agent: v.pipe(
      v.string(),
      v.description('Client recipient used to click or open message'),
    ),
    mx_server: v.pipe(v.string(), v.description('For example mx.gmail.com')),
    processed: v.pipe(v.string(), v.description('Date of when event occurred')),
    reason: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description(
          'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
        ),
      ),
    ),
    url: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
        ),
      ),
      v.description('Used with "clicked" event to indicate which url the user clicked.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        bounce_type: 'blocked',
        event_name: 'bounced',
        http_user_agent: 'in tempor ex dolore est',
        mx_server: 'quis proident',
        processed: '2017-10-13T18:56:21Z',
        reason: 'some reason',
        url: 'http://3LX,MU}N=B8\'d,K}>bEma{l~!ad%peIF}y>qHfLPWQ$l9b\\!6.1H?$Z9H"il-_gZD>/JPYsGqH4x4_3v090TCtnFalXGFiAdooDxgrDAYNXShUywSxwYr8gKeyc/4sal4VJ3IxEWsG74V5MYQ0mz27jhy7n5DHsUtApQ6zXHS13uO5vYBlJHpJRfuT6/F5nIpkHre2w3eTtN7M6pg9V5stjnnsavKkzQxyTv15CMSDLFwR_BTZwofhWpyBU7B9ypYL79vT97N3LDZyoaM/fNsOLPIqfGBer_Mx9_StergbQYANyOmOSjR6pZof01ky/ZcNDhpu3CkSl4MTtQ3NMCX780pOKQ5SYIPigyvz9IC9WtrCNcOkTxdOPdY0_4MJU4EuTTPmGvO/14KaJCDjIjgrbIqpzuUEL5mET0t2VeVlwvtnOnlHaBE8sic20ze2E0Xt3ETqXyzVJRjLDKh/LWkW8OVp_xkLBCCW7LQngRukKcOiWjMXeCEhYI9HoZ0RsMEWZC8KzRaHc4OI0uXPD4M9pav1LGrI/_0t_RnBnfnqGKsBJr0kdQi/Y6QN_aeawIqX5hDNIU3MF/wWKVWLS0ZFbDfK6KVv5oAid83EpwKoazAMA8MTfEXvHQLO7k7XYWX1Il3eGXL6/wCA96I1SOabzJkZHo2HsFpIC/VBk52Lnpp0xtDH/OCdlQ5e4PpxXQeklp70LPOndr7QKSYEQNUc48n36ixvTjhgpgO8wHsFFYqGcuBMHg9oaCARppQomiQDWYuVPVDynJHdsM1_gWl4/NSs8Y9PL7DrQXOu0UiFRRE0TUsvgqyUgJzlGjUnRziyYeROO75D0K_3aTtbGbCmhaxecos40a1w0PDCNkFp1W/iHwY7922drhsoM6ShwqqwGpAh5HLuU6Q5gqyckeai6YN7HCh9DdHPhhJcatgtMHZDKfQUBVt9ecUlDgiCFF_OnRX/GpzttcsL8E2FoXL9_eAWvSqjodROqx7MZCA/ORdnR/IssPCYP1kTHTIL5mZxv4UGEpyNjUzt4GdSJJTm0nztltWDYX8_Ezl2JvpLVnGVTJxobb4yQIJhe3n64khbOFyFLKHWEniIolm/AxpZQYmseWlVqrIz3YXU59XaSbTTrdCHNhvwF1ogXiiggN6TZ2B3QY_mBEtAp/SD0ONPVqEUkTNAFWTgnnlv6ZIMdMbTw5uZwtFRlB7qDvQouml9kujGmRu6k7zZMTOwWowRNtpboLUcL2NzkVgK6N1Zi2vq/Nt4NJvM5_l1dpIIbwJv_CIcZQZOqPtRWULa2iVxfmJJQaqgLQPwSHQH1zuRJMhraEsPjqVQRC0pZpSt/24VBDN8y31Ye/y_ekWxMdZCvr978C/WrdcTi29kxjJLyT9BII7BsgT5vLuI2l7ntqRAhAUWMs/h9JR0i8RbX5OfB46q41/TfmSdgi97bCR2HfgflyypXwKhRfKYU2MVpu2Dd90WQUlm7hZV8dSfGusuMj/nPMpRVWcbnvlAdsehJCPbLv6n4qdLSPeoMBo32acAGgu1BwBG8JsBgbH43yYi5X7UdGRWKqm_ZbqaDEKH3ncU/uA8EOJb41VfGho4LUeOi1IeYwVAhFEyO6YbteYZecEubrNFZrWWjZUqhzouzY95TeWU8E4StCXVPKlYPiFiwUSX20kG0lVtDbAy/7u4f4x0cYlFOvI1UN1qoOExmNxnxzQQFeM5exWfW2JrRXq5e0UdAJr4q2o9Y_0WaGfhL/nP6Ei06YajDKr11dK5H0LX/9CGTC37HFZeopyopzP_7fvGFkqIRoGTS48pLaIFz3gwpQNlWXUFCsd/PnRlsqJ3SBQSgp_AQe2cP6iBNy2bJI8lkxwY5YVDDdjxusuCcafdjfs2aUa/4tr_iMnNBnd27GxjQI28_JGJlfbOaajVJOxuPMT4ELpYCfPiFjdSbJyE0/gCwtj0rgDKSLWJnOPJ5TAJ935gCqeIsBhOhfcZX413GdilBZRRYEjCVKfOuWzHZ3GW/8yjyk5e_WMNv5F6xggl07w90DBwpx/Q/iWfncqMuSfoeFeqHQkDL9F5W19j1cGuAcyfIYMAXztHXpgTKh9vZcsLYC7LcgKr4FQj3JjEvtnDG2PjcMjGF/MnbCRCz22Ho410_vE9M1Hpq0wdk_i5DbZKNoSwlPgey9URkpuX146TcDdsx_VWDenCepY5HwMr9CPOY9hzUs/c5AWeUMXk/gvsI81Jkv5rHpEnNBUZXYzfqkwQfffhmrc/StLCtzRRlja8dpsEWdkzoKR9Kdxq1qAs5f0sdrGjVRLTT_s1Q2P59zhA/QmS4bubi64cYot3gSIgdNnkjA2GjCp1ETVa548_U9B6boTKDVmaKJlVIDvqL84RC3WI7Er/8opi2lZ48W83Ur47BRh38oOnI0agrCyZz8bp1w_gfVRlSO8PS0i/l_/qxq5xpLbhPkdxVoyZVsNAZchfnmkIHyIk5IK6EUDXdMR21y6OvKW50ZbooAtk9ymynBj4dAYMsd25RV7FE1I1vRTsiDw52/.E5WC0Ymo2zn.qelSbhzr-4laArYiWP.dwJB6qm_6rs0Rm5UXYaYtUNbh76_jJp_X1xQUCDSgbr2KOkDU0"Q/-4dV"Yk3QGg[(O86=Pf"e17K4\'r{)kicofHSXcMmP@>VF^`~4j4F*L/1]tD+Lw!WI!@]*OZm6C`M$u96}*O<U;_cZ84k.|nIqpAaeiroItOenDBL',
      },
    ],
  }),
)

export type MakoEvent = v.InferOutput<typeof MakoEventSchema>

export const MessageSchema = v.pipe(
  v.object({
    api_key_id: v.pipe(
      v.string(),
      v.regex(/^[A-Za-z0-9]+/),
      v.minCodePoints(3),
      v.maxCodePoints(50),
    ),
    asm_group_id: v.pipe(v.number(), v.integer(), v.minValue(1)),
    categories: v.pipe(
      v.array(v.string()),
      v.description('Categories users associated to the message'),
    ),
    events: v.pipe(
      v.array(
        v.pipe(
          v.object({
            attempt_num: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
                v.description(
                  'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
                ),
              ),
            ),
            bounce_type: v.pipe(
              v.picklist(['bounced', 'blocked', 'expired']),
              v.description('Use to distinguish between types of bounces'),
            ),
            event_name: v.pipe(
              v.picklist([
                'bounced',
                'opened',
                'clicked',
                'processed',
                'dropped',
                'delivered',
                'deferred',
                'spam_report',
                'unsubscribe',
                'group_unsubscribe',
                'group_resubscribe',
              ]),
              v.description('Name of event'),
            ),
            http_user_agent: v.pipe(
              v.string(),
              v.description('Client recipient used to click or open message'),
            ),
            mx_server: v.pipe(v.string(), v.description('For example mx.gmail.com')),
            processed: v.pipe(v.string(), v.description('Date of when event occurred')),
            reason: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1024)),
                v.description(
                  'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
                ),
              ),
            ),
            url: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
                ),
              ),
              v.description('Used with "clicked" event to indicate which url the user clicked.'),
            ),
          }),
          v.metadata({
            examples: [
              {
                bounce_type: 'blocked',
                event_name: 'bounced',
                http_user_agent: 'in tempor ex dolore est',
                mx_server: 'quis proident',
                processed: '2017-10-13T18:56:21Z',
                reason: 'some reason',
                url: 'http://3LX,MU}N=B8\'d,K}>bEma{l~!ad%peIF}y>qHfLPWQ$l9b\\!6.1H?$Z9H"il-_gZD>/JPYsGqH4x4_3v090TCtnFalXGFiAdooDxgrDAYNXShUywSxwYr8gKeyc/4sal4VJ3IxEWsG74V5MYQ0mz27jhy7n5DHsUtApQ6zXHS13uO5vYBlJHpJRfuT6/F5nIpkHre2w3eTtN7M6pg9V5stjnnsavKkzQxyTv15CMSDLFwR_BTZwofhWpyBU7B9ypYL79vT97N3LDZyoaM/fNsOLPIqfGBer_Mx9_StergbQYANyOmOSjR6pZof01ky/ZcNDhpu3CkSl4MTtQ3NMCX780pOKQ5SYIPigyvz9IC9WtrCNcOkTxdOPdY0_4MJU4EuTTPmGvO/14KaJCDjIjgrbIqpzuUEL5mET0t2VeVlwvtnOnlHaBE8sic20ze2E0Xt3ETqXyzVJRjLDKh/LWkW8OVp_xkLBCCW7LQngRukKcOiWjMXeCEhYI9HoZ0RsMEWZC8KzRaHc4OI0uXPD4M9pav1LGrI/_0t_RnBnfnqGKsBJr0kdQi/Y6QN_aeawIqX5hDNIU3MF/wWKVWLS0ZFbDfK6KVv5oAid83EpwKoazAMA8MTfEXvHQLO7k7XYWX1Il3eGXL6/wCA96I1SOabzJkZHo2HsFpIC/VBk52Lnpp0xtDH/OCdlQ5e4PpxXQeklp70LPOndr7QKSYEQNUc48n36ixvTjhgpgO8wHsFFYqGcuBMHg9oaCARppQomiQDWYuVPVDynJHdsM1_gWl4/NSs8Y9PL7DrQXOu0UiFRRE0TUsvgqyUgJzlGjUnRziyYeROO75D0K_3aTtbGbCmhaxecos40a1w0PDCNkFp1W/iHwY7922drhsoM6ShwqqwGpAh5HLuU6Q5gqyckeai6YN7HCh9DdHPhhJcatgtMHZDKfQUBVt9ecUlDgiCFF_OnRX/GpzttcsL8E2FoXL9_eAWvSqjodROqx7MZCA/ORdnR/IssPCYP1kTHTIL5mZxv4UGEpyNjUzt4GdSJJTm0nztltWDYX8_Ezl2JvpLVnGVTJxobb4yQIJhe3n64khbOFyFLKHWEniIolm/AxpZQYmseWlVqrIz3YXU59XaSbTTrdCHNhvwF1ogXiiggN6TZ2B3QY_mBEtAp/SD0ONPVqEUkTNAFWTgnnlv6ZIMdMbTw5uZwtFRlB7qDvQouml9kujGmRu6k7zZMTOwWowRNtpboLUcL2NzkVgK6N1Zi2vq/Nt4NJvM5_l1dpIIbwJv_CIcZQZOqPtRWULa2iVxfmJJQaqgLQPwSHQH1zuRJMhraEsPjqVQRC0pZpSt/24VBDN8y31Ye/y_ekWxMdZCvr978C/WrdcTi29kxjJLyT9BII7BsgT5vLuI2l7ntqRAhAUWMs/h9JR0i8RbX5OfB46q41/TfmSdgi97bCR2HfgflyypXwKhRfKYU2MVpu2Dd90WQUlm7hZV8dSfGusuMj/nPMpRVWcbnvlAdsehJCPbLv6n4qdLSPeoMBo32acAGgu1BwBG8JsBgbH43yYi5X7UdGRWKqm_ZbqaDEKH3ncU/uA8EOJb41VfGho4LUeOi1IeYwVAhFEyO6YbteYZecEubrNFZrWWjZUqhzouzY95TeWU8E4StCXVPKlYPiFiwUSX20kG0lVtDbAy/7u4f4x0cYlFOvI1UN1qoOExmNxnxzQQFeM5exWfW2JrRXq5e0UdAJr4q2o9Y_0WaGfhL/nP6Ei06YajDKr11dK5H0LX/9CGTC37HFZeopyopzP_7fvGFkqIRoGTS48pLaIFz3gwpQNlWXUFCsd/PnRlsqJ3SBQSgp_AQe2cP6iBNy2bJI8lkxwY5YVDDdjxusuCcafdjfs2aUa/4tr_iMnNBnd27GxjQI28_JGJlfbOaajVJOxuPMT4ELpYCfPiFjdSbJyE0/gCwtj0rgDKSLWJnOPJ5TAJ935gCqeIsBhOhfcZX413GdilBZRRYEjCVKfOuWzHZ3GW/8yjyk5e_WMNv5F6xggl07w90DBwpx/Q/iWfncqMuSfoeFeqHQkDL9F5W19j1cGuAcyfIYMAXztHXpgTKh9vZcsLYC7LcgKr4FQj3JjEvtnDG2PjcMjGF/MnbCRCz22Ho410_vE9M1Hpq0wdk_i5DbZKNoSwlPgey9URkpuX146TcDdsx_VWDenCepY5HwMr9CPOY9hzUs/c5AWeUMXk/gvsI81Jkv5rHpEnNBUZXYzfqkwQfffhmrc/StLCtzRRlja8dpsEWdkzoKR9Kdxq1qAs5f0sdrGjVRLTT_s1Q2P59zhA/QmS4bubi64cYot3gSIgdNnkjA2GjCp1ETVa548_U9B6boTKDVmaKJlVIDvqL84RC3WI7Er/8opi2lZ48W83Ur47BRh38oOnI0agrCyZz8bp1w_gfVRlSO8PS0i/l_/qxq5xpLbhPkdxVoyZVsNAZchfnmkIHyIk5IK6EUDXdMR21y6OvKW50ZbooAtk9ymynBj4dAYMsd25RV7FE1I1vRTsiDw52/.E5WC0Ymo2zn.qelSbhzr-4laArYiWP.dwJB6qm_6rs0Rm5UXYaYtUNbh76_jJp_X1xQUCDSgbr2KOkDU0"Q/-4dV"Yk3QGg[(O86=Pf"e17K4\'r{)kicofHSXcMmP@>VF^`~4j4F*L/1]tD+Lw!WI!@]*OZm6C`M$u96}*O<U;_cZ84k.|nIqpAaeiroItOenDBL',
              },
            ],
          }),
        ),
      ),
      v.description('List of events related to email message'),
    ),
    from_email: v.pipe(v.string(), v.regex(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/)),
    msg_id: v.pipe(v.string(), v.regex(/^[A-Za-z0-9]+/), v.minCodePoints(5), v.maxCodePoints(50)),
    originating_ip: v.pipe(
      v.pipe(v.string(), v.ipv4()),
      v.description('This is the IP of the user who sent the message.'),
    ),
    outbound_ip: v.pipe(
      v.pipe(v.string(), v.ipv4()),
      v.description('IP used to send to the remote MTA. Used by UI to display IP in detailed view'),
    ),
    outbound_ip_type: v.pipe(
      v.picklist(['dedicated', 'shared']),
      v.description('Whether or not the outbound IP is dedicated vs shared'),
    ),
    status: v.pipe(
      v.picklist(['processed', 'not delivered', 'delivered']),
      v.description('Quick summary of the status of a message'),
    ),
    subject: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)),
    teammate: v.pipe(
      v.pipe(v.string(), v.regex(/^$|^[A-Za-z0-9]+/), v.minCodePoints(0), v.maxCodePoints(64)),
      v.description("Teammate's username"),
    ),
    template_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    to_email: v.pipe(v.string(), v.regex(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/)),
    unique_args: v.pipe(
      v.optional(v.string(), 'Null'),
      v.description('JSON hash of arbitrary key-value pairs'),
    ),
  }),
  v.metadata({
    examples: [
      {
        api_key_id: 'sdfsdfsdf123',
        asm_group_id: 11376349,
        categories: ['hi', 'bye'],
        events: [
          { event_name: 'bounced', processed: 1492453589, server_response: 'some error message' },
        ],
        from_email: 'test@test.com',
        msg_id: 'in aliquip id aliqua',
        originating_ip: '2.3.4.5',
        outbound_ip: '1.2.3.4',
        outbound_ip_type: 'dedicated',
        status: 'not delivered',
        subject: 'est incididunt adipisicing pariatur',
        teammate: '',
        template_id: '123e4567-e89b-12d3-a456-426655440000',
        to_email: 'send@test.com',
        unique_args: "{'key': 'value'}",
      },
    ],
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MonitorSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email address to which Sendgrid should send emails for monitoring.'),
    ),
    frequency: v.pipe(
      v.number(),
      v.description(
        'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
      ),
    ),
  }),
  v.metadata({ examples: [{ email: 'example@example.com', frequency: 50000 }] }),
)

export type Monitor = v.InferOutput<typeof MonitorSchema>

export const ParseSettingSchema = v.pipe(
  v.partial(
    v.object({
      hostname: v.pipe(
        v.string(),
        v.description(
          'A specific and unique domain or subdomain that you have created to use exclusively to parse your incoming email. For example, `parse.yourdomain.com`.',
        ),
      ),
      send_raw: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email.',
        ),
      ),
      spam_check: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain.',
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL.',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        hostname: 'myhostname.com',
        send_raw: true,
        spam_check: false,
        url: 'http://email.myhostname.com',
      },
    ],
  }),
)

export type ParseSetting = v.InferOutput<typeof ParseSettingSchema>

export const PartnerSettingsNewRelicSchema = v.object({
  enable_subuser_statistics: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
      ),
    ),
  ),
  enabled: v.pipe(v.boolean(), v.description('Indicates if this setting is enabled. ')),
  license_key: v.pipe(
    v.string(),
    v.description('The license key provided with your New Relic account.'),
  ),
})

export type PartnerSettingsNewRelic = v.InferOutput<typeof PartnerSettingsNewRelicSchema>

export const ReplyToEmailObjectSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email address where any replies or bounces will be returned.'),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A name or title associated with the `reply_to` email address.'),
      ),
    ),
  }),
  v.metadata({ examples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] }),
)

export type ReplyToEmailObject = v.InferOutput<typeof ReplyToEmailObjectSchema>

export const ReservedFieldDefinitionsResponseSchema = v.pipe(
  v.array(
    v.object({
      field_type: v.optional(v.picklist(['Text', 'Number', 'Date'])),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      read_only: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'When `true` this means API consumers are unable to set the value of this field on contacts.',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [[{ field_type: 'Text', id: '_rf20_T', name: 'automation_id', read_only: true }]],
  }),
)

export type ReservedFieldDefinitionsResponse = v.InferOutput<
  typeof ReservedFieldDefinitionsResponseSchema
>

export const ReverseDnsSchema = v.pipe(
  v.object({
    a_record: v.object({
      data: v.pipe(v.string(), v.description('The IP address being set up with Reverse DNS.')),
      host: v.pipe(
        v.string(),
        v.description('This is the web address that will be mapped to the IP address.'),
      ),
      type: v.pipe(v.string(), v.description('The type of DNS record.')),
      valid: v.pipe(v.boolean(), v.description('Indicates if the a_record is valid.')),
    }),
    domain: v.pipe(v.string(), v.description('The root, or sending, domain.')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the Reverse DNS.')),
    ip: v.pipe(v.string(), v.description('The IP address that this Reverse DNS was created for.')),
    last_validation_attempt_at: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A Unix epoch timestamp representing the last time of a validation attempt.'),
      ),
    ),
    legacy: v.pipe(
      v.boolean(),
      v.description(
        "Indicates if this Reverse DNS was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new Reverse DNS if you need to update it.",
      ),
    ),
    rdns: v.pipe(
      v.string(),
      v.description(
        'The reverse DNS record for the IP address. This points to the Reverse DNS subdomain.',
      ),
    ),
    subdomain: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The subdomain created for this reverse DNS. This is where the rDNS record points.',
        ),
      ),
    ),
    users: v.pipe(
      v.array(
        v.object({
          user_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID of a user who can send mail from the IP address.'),
          ),
          username: v.pipe(
            v.string(),
            v.description('The username of a user who can send mail from the IP address.'),
          ),
        }),
      ),
      v.description('The users who are able to send mail from the IP address.'),
    ),
    valid: v.pipe(v.boolean(), v.description('Indicates if this is a valid Reverse DNS.')),
  }),
  v.metadata({
    examples: [
      {
        a_record: { data: '192.168.1.1', host: 'o1.email.example.com', type: 'a', valid: true },
        domain: 'example.com',
        id: 1,
        ip: '192.168.1.1',
        legacy: false,
        rdns: 'o1.email.example.com',
        subdomain: 'email',
        users: [
          { user_id: 7, username: 'john@example.com' },
          { user_id: 8, username: 'jane@example.com' },
        ],
        valid: true,
      },
    ],
  }),
)

export type ReverseDns = v.InferOutput<typeof ReverseDnsSchema>

export const SegmentQueryJsonSchema = v.partial(
  v.object({
    contacts: v.partial(
      v.object({
        l: v.partial(
          v.object({
            l: v.partial(
              v.object({
                l: v.partial(v.object({ t: v.string(), v: v.string() })),
                op: v.string(),
                r: v.partial(v.object({ t: v.string(), v: v.string() })),
              }),
            ),
            op: v.string(),
            r: v.partial(
              v.object({
                l: v.partial(
                  v.object({
                    args: v.array(v.partial(v.object({ t: v.string(), v: v.string() }))),
                    t: v.string(),
                    v: v.string(),
                  }),
                ),
                op: v.string(),
                r: v.partial(v.object({ t: v.string(), v: v.string() })),
              }),
            ),
          }),
        ),
        op: v.string(),
        r: v.partial(
          v.object({
            l: v.partial(v.object({ t: v.string(), v: v.string() })),
            op: v.string(),
            r: v.partial(v.object({ t: v.string(), v: v.array(v.string()) })),
          }),
        ),
      }),
    ),
  }),
)

export type SegmentQueryJson = v.InferOutput<typeof SegmentQueryJsonSchema>

export const SegmentResponseSchema = v.object({
  contacts_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of contacts present in the segment'),
  ),
  contacts_sample: v.pipe(
    v.array(ContactResponseSchema),
    v.description('A subset of all contacts that are in this segment'),
  ),
  created_at: v.pipe(v.string(), v.description('ISO8601 timestamp of when the object was created')),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.codePoints(36),
    ),
    v.description('ID assigned to the segment when created.'),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('Name of the segment.'),
  ),
  next_sample_update: v.pipe(
    v.string(),
    v.description('ISO8601 timestamp of when the samples will be next updated'),
  ),
  parent_list_ids: v.pipe(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(
      'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
    ),
  ),
  query_dsl: v.pipe(
    v.string(),
    v.description('SQL query which will filter contacts based on the conditions provided'),
  ),
  query_version: v.pipe(
    v.string(),
    v.description(
      "If not set, segment contains a Query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
    ),
  ),
  sample_updated_at: v.pipe(
    v.string(),
    v.description('ISO8601 timestamp of when the samples were last updated'),
  ),
  status: SegmentStatusResponseSchema,
  updated_at: v.pipe(
    v.string(),
    v.description('ISO8601 timestamp of when the object was last updated'),
  ),
})

export type SegmentResponse = v.InferOutput<typeof SegmentResponseSchema>

export const SegmentSummaryV2Schema = v.pipe(
  v.partial(v.object({ results: v.array(SegmentSummarySchema) })),
  v.description(''),
)

export type SegmentSummaryV2 = v.InferOutput<typeof SegmentSummaryV2Schema>

export const SegmentUpdateSchema = v.partial(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('Name of the segment.'),
    ),
    query_dsl: v.pipe(
      v.string(),
      v.description('SQL query which will filter contacts based on the conditions provided'),
    ),
  }),
)

export type SegmentUpdate = v.InferOutput<typeof SegmentUpdateSchema>

export const SegmentWriteSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  query_dsl: v.pipe(v.string(), v.description('Use this field for adding your query string.')),
})

export type SegmentWrite = v.InferOutput<typeof SegmentWriteSchema>

export const SenderIdRequestSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(v.string(), v.description('The physical address of the sender identity.')),
      address_2: v.pipe(
        v.string(),
        v.description('Additional sender identity address information.'),
      ),
      city: v.pipe(v.string(), v.description('The city of the sender identity.')),
      country: v.pipe(v.string(), v.description('The country of the sender identity.')),
      from: v.partial(
        v.object({
          email: v.pipe(
            v.string(),
            v.description('The email address from which your recipient will receive emails.'),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'The name appended to the from email field. Typically your name or company name.',
            ),
          ),
        }),
      ),
      nickname: v.pipe(
        v.string(),
        v.description('A nickname for the sender identity. Not used for sending.'),
      ),
      reply_to: v.partial(
        v.object({
          email: v.pipe(
            v.string(),
            v.description('The email address to which your recipient will reply.'),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'The name appended to the reply to email field. Typically your name or company name.',
            ),
          ),
        }),
      ),
      state: v.pipe(v.string(), v.description('The state of the sender identity.')),
      zip: v.pipe(v.string(), v.description('The zipcode of the sender identity.')),
    }),
  ),
  v.metadata({
    examples: [
      {
        address: '123 Elm St.',
        address_2: 'Apt. 456',
        city: 'Denver',
        country: 'United States',
        from: { email: 'from@example.com', name: 'Example INC' },
        nickname: 'My Sender ID',
        reply_to: { email: 'replyto@example.com', name: 'Example INC' },
        state: 'Colorado',
        zip: '80202',
      },
    ],
  }),
)

export type SenderIdRequest = v.InferOutput<typeof SenderIdRequestSchema>

export const SenderIDSchema = v.pipe(
  v.intersect([
    SenderIdRequestSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the sender identity was created.'),
        ),
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The unique identifier of the sender identity.'),
        ),
        locked: v.pipe(
          v.boolean(),
          v.description(
            'True when the sender id is associated to a campaign in the Draft, Scheduled, or In Progress status. You cannot update or delete a locked sender identity.',
          ),
        ),
        updated_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the sender identity was last updated.'),
        ),
        verified: v.pipe(
          v.boolean(),
          v.description(
            'If the sender identity is verified or not. Only verified sender identities can be used to send email.',
          ),
        ),
      }),
    ),
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['nickname', 'address', 'city', 'country'].every((key) => key in input)),
    ),
  ]),
  v.metadata({
    examples: [
      {
        address: '123 Elm St.',
        address_2: 'Apt. 456',
        city: 'Denver',
        country: 'United States',
        created_at: 1449872165,
        from: { email: 'from@example.com', name: 'Example INC' },
        id: 1,
        locked: false,
        nickname: 'My Sender ID',
        reply_to: { email: 'replyto@example.com', name: 'Example INC' },
        state: 'Colorado',
        updated_at: 1449872165,
        verified: true,
        zip: '80202',
      },
    ],
  }),
)

export type SenderID = v.InferOutput<typeof SenderIDSchema>

export const SingleContactRequestSchema = v.partial(
  v.object({
    contact: v.partial(
      v.object({
        address_line_1: v.string(),
        address_line_2: v.string(),
        alternate_emails: v.string(),
        city: v.string(),
        country: v.string(),
        custom_fields: v.partial(
          v.object({ custom_field_name1: v.string(), custom_field_name2: v.string() }),
        ),
        first_name: v.string(),
        last_name: v.string(),
        postal_code: v.string(),
        primary_email: v.string(),
        state_province_region: v.string(),
      }),
    ),
    list_ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.minLength(0),
        v.maxLength(100),
      ),
      v.description("The contact's list IDs."),
    ),
  }),
)

export type SingleContactRequest = v.InferOutput<typeof SingleContactRequestSchema>

export const SinglesendRequestSchema = v.object({
  categories: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.maxLength(10),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('The categories to associate with this Single Send.'),
    ),
  ),
  email_config: v.optional(
    v.object({
      custom_unsubscribe_url: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description(
            'The URL allowing recipients to unsubscribe — you must provide this or the `suppression_group_id`.',
          ),
        ),
      ),
      design_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A `design_id` can be used in place of `html_content`, `plain_content`, and/or `subject`. You can retrieve a design\'s ID from the ["List Designs" endpoint](https://sendgrid.api-docs.io/v3.0/designs-api/list-designs) or by pulling it from the design\'s detail page URL in the Marketing Campaigns App.',
          ),
        ),
      ),
      editor: v.pipe(
        v.optional(v.picklist(['code', 'design']), 'code'),
        v.description(
          'The editor — `"design"` or `"code"` — used to modify the Single Send\'s design in the Marketing Campaigns App.',
        ),
      ),
      generate_plain_content: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'If set to `true`, `plain_content` is always generated from `html_content`. If set to false, `plain_content` is not altered.',
        ),
      ),
      html_content: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The HTML content of the Single Send. Do not include this field when using a `design_id`.',
          ),
        ),
      ),
      ip_pool: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The name of the IP Pool from which the Single Send emails are sent.'),
        ),
      ),
      plain_content: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The plain text content of the Single Send. Do not include this field when using a `design_id`.',
          ),
        ),
      ),
      sender_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The ID of the verified Sender. You can retrieve a verified Sender\'s ID from the ["Get Verified Senders" endpoint](https://sendgrid.api-docs.io/v3.0/sender-verification/get-verified-senders) or by pulling it from the Sender\'s detail page URL in the SendGrid App.',
          ),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The subject line of the Single Send. Do not include this field when using a `design_id`.',
          ),
        ),
      ),
      suppression_group_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The ID of the Suppression Group to allow recipients to unsubscribe — you must provide this or the `custom_unsubscribe_url`.',
          ),
        ),
      ),
    }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('The name of the Single Send.'),
  ),
  send_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The ISO 8601 time at which to send the Single Send — this must be set for a future time.',
      ),
    ),
  ),
  send_to: v.optional(
    v.object({
      all: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Set to `true` to send to All Contacts. If set to `false`, at least one `list_ids` or `segment_ids` value must be provided before the Single Send is scheduled to be sent to recipients.',
        ),
      ),
      list_ids: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('The recipient List IDs that will receive the Single Send.'),
        ),
      ),
      segment_ids: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('The recipient Segment IDs that will receive the Single Send.'),
        ),
      ),
    }),
  ),
})

export type SinglesendRequest = v.InferOutput<typeof SinglesendRequestSchema>

export const SinglesendResponseSchema = v.pipe(
  v.intersect([
    SinglesendRequestSchema,
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('the ISO 8601 time at which the Single Send was created'),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      status: v.pipe(
        v.picklist(['draft', 'scheduled', 'triggered']),
        v.description('current status of the Single Send'),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('the ISO 8601 time at which the Single Send was last updated'),
        ),
      ),
      warnings: v.optional(
        v.array(
          v.partial(v.object({ field: v.string(), message: v.string(), warning_id: v.string() })),
        ),
      ),
    }),
  ]),
  v.metadata({
    examples: [
      {
        categories: ['unique opens'],
        created_at: '2020-05-18T17:28:27.272Z',
        email_config: {
          custom_unsubscribe_url: null,
          editor: 'code',
          generate_plain_content: true,
          html_content: '',
          ip_pool: null,
          plain_content: '',
          sender_id: null,
          subject: '',
          suppression_group_id: null,
        },
        id: '27c21bbf-a12c-440b-b8bf-c526975328ca',
        name: 'Example API Created Single Send',
        send_at: '2020-06-16T00:19:55.106Z',
        send_to: { list_ids: ['f2fe66a1-43f3-4e3a-87b1-c6a600d805f0'] },
        status: 'scheduled',
      },
    ],
  }),
)

export type SinglesendResponse = v.InferOutput<typeof SinglesendResponseSchema>

export const SinglesendResponseShortSchema = v.object({
  abtest: AbtestSummarySchema,
  categories: v.pipe(
    v.pipe(
      v.array(v.string()),
      v.maxLength(10),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('categories to associate with this Single Send'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('the ISO 8601 time at which the Single Send was created'),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  is_abtest: v.pipe(
    v.boolean(),
    v.description("true if the Single Send's AB Test functionality has been toggled on"),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('name of the Single Send'),
  ),
  send_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('the ISO 8601 time at which to send the Single Send; must be in future'),
    ),
  ),
  status: v.pipe(
    v.picklist(['draft', 'scheduled', 'triggered']),
    v.description('current status of the Single Send'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('the ISO 8601 time at which the Single Send was last updated'),
  ),
})

export type SinglesendResponseShort = v.InferOutput<typeof SinglesendResponseShortSchema>

export const SinglesendScheduleSchema = v.object({
  send_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
    ),
  ),
  status: v.optional(v.picklist(['draft', 'scheduled', 'triggered'])),
})

export type SinglesendSchedule = v.InferOutput<typeof SinglesendScheduleSchema>

export const SinglesendSearchSchema = v.partial(
  v.object({
    categories: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'categories to associate with this Single Send, match any single send that has at least one of the categories',
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('leading and trailing wildcard search on name of the Single Send'),
    ),
    status: v.pipe(
      v.pipe(
        v.array(v.picklist(['draft', 'scheduled', 'triggered'])),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('current status of the Single Send'),
    ),
  }),
)

export type SinglesendSearch = v.InferOutput<typeof SinglesendSearchSchema>

export const SinglesendWarningSchema = v.partial(
  v.object({
    warnings: v.array(
      v.partial(v.object({ field: v.string(), message: v.string(), warning_id: v.string() })),
    ),
  }),
)

export type SinglesendWarning = v.InferOutput<typeof SinglesendWarningSchema>

export const SinglesendsLinkStatsResponseSchema = v.object({
  _metadata: LinkTrackingMetadataSchema,
  results: v.pipe(
    v.array(
      v.object({
        ab_phase: v.pipe(
          v.picklist(['send', 'test', 'all']),
          v.description(
            'This is the A/B phase of the Single Send stat returned. If the `ab_phase` query parameter was not provided, it will return `"all"`.',
          ),
        ),
        ab_variation: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'This is the A/B variation of the Single Send stat returned. It is set to `"all"` if the `ab_variation` query parameter was not set in the request and `group_by` doesn\'t contain `ab_variation`.',
          ),
        ),
        clicks: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('the number of clicks on this particular link'),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
          ),
        ),
        url_location: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'This is the location of the link clicked in each Single Send A/B variation, or in the Single Send itself if there are no variations. Links are numbered from the top down; the topmost link is index `0`.',
            ),
          ),
        ),
      }),
    ),
    v.description("This is the index of the link's location in the email contents."),
  ),
  total_clicks: v.optional(v.pipe(v.number(), v.integer())),
})

export type SinglesendsLinkStatsResponse = v.InferOutput<typeof SinglesendsLinkStatsResponseSchema>

export const SinglesendsResponseSchema = v.object({
  _metadata: Metadata2Schema,
  results: v.array(
    v.object({
      ab_phase: v.pipe(
        v.optional(v.picklist(['send', 'test', 'all']), 'all'),
        v.description(
          'This is the A/B phase of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_phase` in the request, then the value is "all".',
        ),
      ),
      ab_variation: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          'all',
        ),
        v.description(
          'This is the A/B variation of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_variation` in the request, then the value is "all".',
        ),
      ),
      aggregation: v.pipe(
        v.optional(v.string(), 'total'),
        v.description(
          'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('This is the ID of the Single Dend you require stats for.'),
      ),
      stats: v.optional(MetricsSchema),
    }),
  ),
})

export type SinglesendsResponse = v.InferOutput<typeof SinglesendsResponseSchema>

export const SpamReportsResponseSchema = v.pipe(
  v.array(
    v.object({
      created: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A Unix timestamp that indicates when the recipient marked your message as spam.',
        ),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address of the recipient that marked your message as spam.'),
      ),
      ip: v.pipe(v.string(), v.description('The IP address that the message was sent from.')),
    }),
  ),
  v.metadata({
    examples: [
      [
        { created: 1443651141, email: 'user1@example.com', ip: '10.63.202.100' },
        { created: 1443651154, email: 'user2@example.com', ip: '10.63.202.100' },
      ],
    ],
  }),
)

export type SpamReportsResponse = v.InferOutput<typeof SpamReportsResponseSchema>

export const SsoCertificateBodySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.description('A unique ID assigned to the certificate by SendGrid.')),
      intergration_id: v.pipe(
        v.string(),
        v.description('An ID that matches a certificate to a specific IdP integration.'),
      ),
      not_after: v.pipe(
        v.number(),
        v.description(
          'A unix timestamp (e.g., 1603915954) that indicates the time after which the certificate is no longer valid.',
        ),
      ),
      not_before: v.pipe(
        v.number(),
        v.description(
          'A unix timestamp (e.g., 1603915954) that indicates the time before which the certificate is not valid.',
        ),
      ),
      public_certificate: v.pipe(
        v.string(),
        v.description(
          'This certificate is used by Twilio SendGrid to verify that SAML requests are coming from Okta. This is called the X509 certificate in the Twilio SendGrid UI.',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        id: 66138975,
        intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
        not_after: 1621289880,
        not_before: 1621289880,
        public_certificate: '<your x509 certificate>',
      },
    ],
  }),
)

export type SsoCertificateBody = v.InferOutput<typeof SsoCertificateBodySchema>

export const SsoErrorResponseSchema = v.array(
  v.partial(v.object({ error_id: v.string(), field: v.nullable(v.string()), message: v.string() })),
)

export type SsoErrorResponse = v.InferOutput<typeof SsoErrorResponseSchema>

export const SsoIntegrationSchema = v.intersect([
  CreateIntegrationRequestSchema,
  v.object({
    audience_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Single Sign-On URL when using SendGrid.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('A unique ID assigned to the configuration by SendGrid.')),
    ),
    last_updated: v.pipe(
      v.number(),
      v.description('A timestamp representing the last time the configuration was modified.'),
    ),
    single_signon_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Audience URL when using SendGrid.',
        ),
      ),
    ),
  }),
])

export type SsoIntegration = v.InferOutput<typeof SsoIntegrationSchema>

export const SsoTeammateCommonFieldsSchema = v.object({
  email: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description(
      'The Teammate’s email address. This email address will also function as the Teammate’s username and must match the address assigned to the user in your IdP. This address cannot be changed after the Teammate is created.',
    ),
  ),
  first_name: v.pipe(v.string(), v.description('The Teammate’s first name.')),
  is_admin: v.optional(
    v.pipe(v.boolean(), v.description('Indicates if the Teammate has admin permissions.')),
  ),
  is_read_only: v.optional(
    v.pipe(v.boolean(), v.description('Indicates if the Teammate has read_only permissions.')),
  ),
  last_name: v.pipe(v.string(), v.description('The Teammate’s last name.')),
})

export type SsoTeammateCommonFields = v.InferOutput<typeof SsoTeammateCommonFieldsSchema>

export const SsoTeammateRequestSchema = v.intersect([
  SsoTeammateCommonFieldsSchema,
  v.object({
    scopes: v.pipe(
      v.array(v.string()),
      v.description('The permission scopes assigned to the Teammate.'),
    ),
  }),
])

export type SsoTeammateRequest = v.InferOutput<typeof SsoTeammateRequestSchema>

export const SsoTeammateResponseSchema = v.intersect([
  SsoTeammateCommonFieldsSchema,
  v.partial(
    v.object({
      is_sso: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the Teammate authenticates with SendGrid using SSO or with a username and password.',
        ),
      ),
      username: v.pipe(
        v.string(),
        v.description("This should be set to the Teammate's email address."),
      ),
    }),
  ),
])

export type SsoTeammateResponse = v.InferOutput<typeof SsoTeammateResponseSchema>

export const SsoTeammatesPatchResponseSchema = v.intersect([
  SsoTeammateResponseSchema,
  v.partial(
    v.object({
      address: v.pipe(v.string(), v.description('The Teammate’s street address.')),
      address2: v.pipe(
        v.string(),
        v.description(
          'The Teammate’s apartment number, suite number, or other secondary address information that is not part of the physical street address.',
        ),
      ),
      city: v.pipe(v.string(), v.description("The Teammate's city.")),
      company: v.pipe(v.string(), v.description('The Teammate’s company name.')),
      country: v.pipe(v.string(), v.description('The Teammate’s country of residence.')),
      email: v.pipe(v.string(), v.email()),
      phone: v.pipe(v.string(), v.description('The Teammate’s stored phone number.')),
      scopes: v.pipe(
        v.array(v.string()),
        v.description('The permission scopes assigned to the Teammate.'),
      ),
      state: v.pipe(v.string(), v.description('The Teammate’s state or province.')),
      user_type: v.pipe(
        v.picklist(['admin', 'owner', 'teammate']),
        v.description(
          'A Teammate can be an “admin,” “owner,” or “teammate.” Each role is associated with the scope of the Teammate’s permissions.',
        ),
      ),
      website: v.pipe(v.string(), v.description('A website associated with the Teammate')),
      zip: v.pipe(v.string(), v.description('The Teammate’s zip code.')),
    }),
  ),
])

export type SsoTeammatesPatchResponse = v.InferOutput<typeof SsoTeammatesPatchResponseSchema>

export const StatsAdvancedGlobalStatsSchema = v.intersect([
  AdvancedStatsClicksOpensSchema,
  v.partial(
    v.object({
      blocks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of emails that were not allowed to be delivered by ISPs.'),
      ),
      bounce_drops: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of emails that were dropped because of a bounce.'),
      ),
      bounces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of emails that bounced instead of being delivered.'),
      ),
      deferred: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of emails that temporarily could not be delivered. '),
      ),
      delivered: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
        ),
      ),
      invalid_emails: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
        ),
      ),
      processed: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
        ),
      ),
      requests: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of emails that were requested to be delivered.'),
      ),
      spam_report_drops: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
        ),
      ),
      spam_reports: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of recipients who marked your email as spam.'),
      ),
      unsubscribe_drops: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of emails dropped due to a recipient unsubscribing from your emails.',
        ),
      ),
      unsubscribes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of recipients who unsubscribed from your emails.'),
      ),
    }),
  ),
])

export type StatsAdvancedGlobalStats = v.InferOutput<typeof StatsAdvancedGlobalStatsSchema>

export const StatsAdvancedStatsBaseSchemaSchema = v.array(
  v.partial(
    v.object({
      date: v.pipe(v.string(), v.description('The date the stats were gathered.')),
      stats: v.pipe(
        v.array(v.partial(v.object({ metrics: v.object({}) }))),
        v.description('The individual email activity stats.'),
      ),
    }),
  ),
)

export type StatsAdvancedStatsBaseSchema = v.InferOutput<typeof StatsAdvancedStatsBaseSchemaSchema>

export const SubscriptionTrackingSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Indicates if subscription tracking is enabled.')),
    html_content: v.pipe(
      v.string(),
      v.description('The information and HTML for your unsubscribe link. '),
    ),
    landing: v.pipe(
      v.string(),
      v.description(
        'The HTML that will be displayed on the page that your customers will see after clicking unsubscribe, hosted on SendGrid’s server.',
      ),
    ),
    plain_content: v.pipe(
      v.string(),
      v.description(
        'The information in plain text for your unsubscribe link. You should have the “<% %>” tag in your content, otherwise the user will have no URL for unsubscribing.',
      ),
    ),
    replace: v.pipe(
      v.string(),
      v.description(
        'Your custom defined replacement tag for your templates. Use this tag to place your unsubscribe content anywhere in your emailtemplate.',
      ),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL where you would like your users sent to unsubscribe.'),
    ),
  }),
)

export type SubscriptionTrackingSettings = v.InferOutput<typeof SubscriptionTrackingSettingsSchema>

export const SubuserSchema = v.pipe(
  v.object({
    disabled: v.pipe(v.boolean(), v.description('Whether or not the user is enabled or disabled.')),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email address to contact this subuser.'),
    ),
    id: v.pipe(v.number(), v.description('The ID of this subuser.')),
    username: v.pipe(v.string(), v.description('The name by which this subuser will be referred.')),
  }),
  v.metadata({
    examples: [
      { disabled: false, email: 'example@example.com', id: 1234, username: 'example_subuser' },
    ],
  }),
)

export type Subuser = v.InferOutput<typeof SubuserSchema>

export const SubuserPostSchema = v.pipe(
  v.object({
    authorization_token: v.optional(v.string()),
    credit_allocation: v.optional(v.partial(v.object({ type: v.string() }))),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email address for this subuser.'),
    ),
    signup_session_token: v.optional(v.string()),
    user_id: v.pipe(v.number(), v.description('The user ID for this subuser.')),
    username: v.pipe(v.string(), v.description('The username of the subuser.')),
  }),
  v.metadata({
    examples: [
      {
        authorization_token: '',
        credit_allocation: { type: 'unlimited' },
        email: 'example@example.com',
        signup_session_token: '',
        user_id: 1234,
        username: 'example_subuser',
      },
    ],
  }),
)

export type SubuserPost = v.InferOutput<typeof SubuserPostSchema>

export const SubuserStatsSchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(v.string(), v.description('The date the statistics were gathered.')),
      stats: v.pipe(
        v.array(
          v.partial(
            v.object({
              first_name: v.pipe(v.string(), v.description('The first name of the subuser.')),
              last_name: v.pipe(v.string(), v.description('The last name of the subuser.')),
              metrics: v.partial(
                v.object({
                  blocks: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The number of emails that were not allowed to be delivered by ISPs.',
                    ),
                  ),
                  bounce_drops: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of emails that were dropped because of a bounce.'),
                  ),
                  bounces: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of emails that bounced instead of being delivered.'),
                  ),
                  clicks: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of links that were clicked in your emails.'),
                  ),
                  deferred: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of emails that temporarily could not be delivered.'),
                  ),
                  delivered: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
                    ),
                  ),
                  invalid_emails: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
                    ),
                  ),
                  opens: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The total number of times your emails were opened by recipients.',
                    ),
                  ),
                  processed: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
                    ),
                  ),
                  requests: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of emails that were requested to be delivered.'),
                  ),
                  spam_report_drops: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
                    ),
                  ),
                  spam_reports: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of recipients who marked your email as spam.'),
                  ),
                  unique_clicks: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The number of unique recipients who clicked links in your emails.',
                    ),
                  ),
                  unique_opens: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of unique recipients who opened your emails.'),
                  ),
                  unsubscribe_drops: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The number of emails dropped due to a recipient unsubscribing from your emails.',
                    ),
                  ),
                  unsubscribes: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of recipients who unsubscribed from your emails.'),
                  ),
                }),
              ),
              name: v.pipe(v.string(), v.description('The username of the subuser.')),
              type: v.pipe(v.string(), v.description('The type of account.')),
            }),
          ),
        ),
        v.description('The list of statistics.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        date: '2016-02-01',
        stats: [
          {
            first_name: 'John',
            last_name: 'Doe',
            metrics: {
              blocks: 0,
              bounce_drops: 0,
              bounces: 0,
              clicks: 5,
              deferred: 0,
              delivered: 0,
              invalid_emails: 0,
              opens: 10,
              processed: 10,
              requests: 10,
              spam_report_drops: 0,
              spam_reports: 0,
              unique_clicks: 0,
              unique_opens: 0,
              unsubscribe_drops: 0,
              unsubscribes: 0,
            },
            name: 'user1',
            type: 'subuser',
          },
        ],
      },
    ],
  }),
)

export type SubuserStats = v.InferOutput<typeof SubuserStatsSchema>

export const SuppressionGroupRequestBaseSchema = v.partial(
  v.object({
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description(
        'A brief description of your suppression group. Required when creating a group.',
      ),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Indicates if you would like this to be your default suppression group.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(30)),
      v.description('The name of your suppression group. Required when creating a group.'),
    ),
  }),
)

export type SuppressionGroupRequestBase = v.InferOutput<typeof SuppressionGroupRequestBaseSchema>

export const SuppressionGroupSchema = v.object({
  description: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(100)),
    v.description('A description of the suppression group.'),
  ),
  id: v.pipe(v.number(), v.description('The id of the suppression group.')),
  is_default: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Indicates if this is the default suppression group.'),
  ),
  last_email_sent_at: v.optional(v.nullable(v.any())),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(30)),
    v.description(
      'The name of the suppression group. Each group created by a user must have a unique name.',
    ),
  ),
  unsubscribes: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unsubscribes associated with this group.'),
    ),
  ),
})

export type SuppressionGroup = v.InferOutput<typeof SuppressionGroupSchema>

export const SuppressionsRequestSchema = v.pipe(
  v.object({
    recipient_emails: v.pipe(
      v.array(v.pipe(v.string(), v.email())),
      v.description('The array of email addresses to add or find.'),
    ),
  }),
  v.metadata({ examples: [{ recipient_emails: ['test1@example.com', 'test2@example.com'] }] }),
)

export type SuppressionsRequest = v.InferOutput<typeof SuppressionsRequestSchema>

export const ToEmailArraySchema = v.pipe(
  v.array(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description("The intended recipient's email address."),
      ),
      name: v.optional(v.pipe(v.string(), v.description("The intended recipient's name."))),
    }),
  ),
  v.metadata({ examples: [[{ email: 'john_doe@example.com', name: 'John Doe' }]] }),
)

export type ToEmailArray = v.InferOutput<typeof ToEmailArraySchema>

export const TransactionalTemplateWarningSchema = v.pipe(
  v.partial(
    v.object({ message: v.pipe(v.string(), v.description('Warning message for the user')) }),
  ),
  v.metadata({ examples: [{ message: 'A sample warning message.' }] }),
)

export type TransactionalTemplateWarning = v.InferOutput<typeof TransactionalTemplateWarningSchema>

export const TransactionalTemplatesVersionOutputLeanSchema = v.object({
  active: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Set the version as the active version associated with the template. Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
      ),
    ),
  ),
  editor: v.optional(
    v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
  ),
  generate_plain_content: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
    ),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the transactional template version.'),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Name of the transactional template version.'),
    ),
  ),
  subject: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Subject of the new transactional template version.'),
    ),
  ),
  template_id: v.optional(v.pipe(v.string(), v.description('ID of the transactional template.'))),
  thumbnail_url: v.optional(
    v.pipe(v.string(), v.description("A Thumbnail preview of the template's html content.")),
  ),
  updated_at: v.optional(
    v.pipe(
      v.string(),
      v.description('The date and time that this transactional template version was updated.'),
    ),
  ),
})

export type TransactionalTemplatesVersionOutputLean = v.InferOutput<
  typeof TransactionalTemplatesVersionOutputLeanSchema
>

export const TransactionalTemplatesTemplateLeanSchema = v.pipe(
  v.object({
    generation: v.pipe(
      v.picklist(['legacy', 'dynamic']),
      v.description('Defines the generation of the template.'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.codePoints(36),
      ),
      v.description('The ID of the transactional template.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('The name for the transactional template.'),
    ),
    'updated_at ': v.pipe(
      v.pipe(v.string(), v.regex(/^(\d{4}-\d{2}-\d{2}) ((\d{2}):(\d{2}):(\d{2}))$/)),
      v.description('The date and time that this transactional template version was updated.'),
    ),
    versions: v.optional(
      v.pipe(
        v.array(TransactionalTemplatesVersionOutputLeanSchema),
        v.description('The different versions of this transactional template.'),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        generation: 'legacy',
        id: '0c314114-a2b7-4523-8cbc-a293d7d19007',
        name: 'example_name',
        'updated_at ': '2021-04-28 13:12:46',
        versions: [],
      },
    ],
  }),
)

export type TransactionalTemplatesTemplateLean = v.InferOutput<
  typeof TransactionalTemplatesTemplateLeanSchema
>

export const TransactionalTemplateSchema = v.pipe(
  v.intersect([
    TransactionalTemplatesTemplateLeanSchema,
    v.partial(v.object({ warning: TransactionalTemplateWarningSchema })),
  ]),
  v.metadata({
    examples: [
      {
        generation: 'legacy',
        id: '33feeff2-5069-43fe-8853-428651e5be79',
        name: 'example_name',
        'updated_at ': '2021-04-28 13:12:46',
        warning: { message: 'Sample warning message' },
      },
    ],
  }),
)

export type TransactionalTemplate = v.InferOutput<typeof TransactionalTemplateSchema>

export const TransactionalTemplateVersionCreateSchema = v.pipe(
  v.object({
    active: v.optional(
      v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
        ),
      ),
    ),
    editor: v.optional(
      v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
    ),
    generate_plain_content: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
      ),
    ),
    html_content: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1048576)),
        v.description('The HTML content of the version. Maximum of 1048576 bytes allowed.'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Name of the transactional template version.'),
    ),
    plain_content: v.pipe(
      v.optional(
        v.pipe(v.string(), v.maxCodePoints(1048576)),
        '<generated from html_content if left empty>',
      ),
      v.description(
        'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
      ),
    ),
    subject: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Subject of the new transactional template version.'),
    ),
    test_data: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        active: 1,
        editor: 'design',
        generate_plain_content: false,
        html_content: 'dolor',
        name: 'pariatur non incididunt commodo',
        plain_content: 'labore dolore',
        subject: 'aliquip nulla Ut',
        template_id: 'Excepteur Ut qui',
      },
    ],
  }),
)

export type TransactionalTemplateVersionCreate = v.InferOutput<
  typeof TransactionalTemplateVersionCreateSchema
>

export const TransactionalTemplateVersionOutputSchema = v.intersect([
  v.partial(v.object({ warnings: v.array(TransactionalTemplateWarningSchema) })),
  TransactionalTemplateVersionCreateSchema,
  TransactionalTemplatesVersionOutputLeanSchema,
])

export type TransactionalTemplateVersionOutput = v.InferOutput<
  typeof TransactionalTemplateVersionOutputSchema
>

export const UserProfileSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(v.string(), v.description('The street address for this user profile.')),
      address2: v.pipe(
        v.string(),
        v.description('An optional second line for the street address of this user profile.'),
      ),
      city: v.pipe(v.string(), v.description('The city for the user profile.')),
      company: v.pipe(
        v.string(),
        v.description('That company that this user profile is associated with.'),
      ),
      country: v.pipe(v.string(), v.description('Th country of this user profile.')),
      first_name: v.pipe(v.string(), v.description('The first name of the user.')),
      last_name: v.pipe(v.string(), v.description('The last name of the user.')),
      phone: v.pipe(v.string(), v.description('The phone number for the user.')),
      state: v.pipe(v.string(), v.description('The state for this user.')),
      website: v.pipe(v.string(), v.description('The website associated with this user.')),
      zip: v.pipe(v.string(), v.description('The zip code for this user.')),
    }),
  ),
  v.metadata({
    examples: [
      {
        address: '1451 Larimer Street, 3rd floor',
        address2: '',
        city: 'Denver, CO',
        company: 'SendGrid',
        country: 'US',
        first_name: 'Matthew',
        last_name: 'Bernier',
        phone: '7208788003',
        state: 'CO',
        website: 'http://sendgrid.com',
        zip: '80202',
      },
    ],
  }),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const UserScheduledSendStatusSchema = v.pipe(
  v.intersect([
    MailBatchIdSchema,
    v.pipe(
      v.object({
        status: v.pipe(
          v.picklist(['cancel', 'pause']),
          v.description('The status of the scheduled send.'),
        ),
      }),
      v.description('The status of the scheduled send.'),
    ),
  ]),
  v.metadata({ examples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi', status: 'pause' }] }),
)

export type UserScheduledSendStatus = v.InferOutput<typeof UserScheduledSendStatusSchema>

export const VerifiedSenderRequestSchemaSchema = v.pipe(
  v.object({
    address: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    address2: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    city: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
    country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    from_email: v.pipe(v.string(), v.email(), v.maxCodePoints(256)),
    from_name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
    nickname: v.pipe(v.string(), v.maxCodePoints(100)),
    reply_to: v.pipe(v.string(), v.email(), v.maxCodePoints(256)),
    reply_to_name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
    state: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
    zip: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
  }),
  v.metadata({
    examples: [
      {
        address: '1234 Fake St',
        address2: 'PO Box 1234',
        city: 'San Francisco',
        country: 'USA',
        from_email: 'orders@example.com',
        from_name: 'Example Orders',
        nickname: 'Orders',
        reply_to: 'orders@example.com',
        reply_to_name: 'Example Orders',
        state: 'CA',
        zip: '94105',
      },
    ],
  }),
)

export type VerifiedSenderRequestSchema = v.InferOutput<typeof VerifiedSenderRequestSchemaSchema>

export const VerifiedSenderResponseSchemaSchema = v.pipe(
  v.partial(
    v.object({
      address: v.string(),
      address2: v.string(),
      city: v.string(),
      country: v.string(),
      from_email: v.string(),
      from_name: v.string(),
      id: v.pipe(v.number(), v.integer()),
      locked: v.boolean(),
      nickname: v.string(),
      reply_to: v.string(),
      reply_to_name: v.string(),
      state: v.string(),
      verified: v.boolean(),
      zip: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        address: '1234 Fake St.',
        address2: 'PO Box 1234',
        city: 'San Francisco',
        country: 'USA',
        from_email: 'orders@example.com',
        from_name: 'Example Orders',
        id: 1234,
        locked: false,
        nickname: 'Example Orders',
        reply_to: 'orders@example.com',
        reply_to_name: 'Example Orders',
        state: 'CA',
        verified: true,
        zip: '94105',
      },
    ],
  }),
)

export type VerifiedSenderResponseSchema = v.InferOutput<typeof VerifiedSenderResponseSchemaSchema>

export const WebhookSchema = v.object({
  nonce: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(32)),
    v.description('The one time nonce to use when "signature" is "hmac-sha1"'),
  ),
  url: v.pipe(v.string(), v.description('The URL to invoke in the webhook')),
})

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhooksEventWebhookRequestSchema = v.object({
  bounce: v.pipe(
    v.boolean(),
    v.description('Receiving server could not or would not accept message.'),
  ),
  click: v.pipe(
    v.boolean(),
    v.description(
      'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
    ),
  ),
  deferred: v.pipe(
    v.boolean(),
    v.description("Recipient's email server temporarily rejected message."),
  ),
  delivered: v.pipe(
    v.boolean(),
    v.description('Message has been successfully delivered to the receiving server.'),
  ),
  dropped: v.pipe(
    v.boolean(),
    v.description(
      'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
    ),
  ),
  enabled: v.pipe(v.boolean(), v.description('Indicates if the event webhook is enabled.')),
  group_resubscribe: v.pipe(
    v.boolean(),
    v.description(
      'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    ),
  ),
  group_unsubscribe: v.pipe(
    v.boolean(),
    v.description(
      'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    ),
  ),
  oauth_client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
      ),
    ),
  ),
  oauth_token_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
      ),
    ),
  ),
  open: v.pipe(
    v.boolean(),
    v.description(
      'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
    ),
  ),
  processed: v.pipe(
    v.boolean(),
    v.description('Message has been received and is ready to be delivered.'),
  ),
  spam_report: v.pipe(v.boolean(), v.description('Recipient marked a message as spam.')),
  unsubscribe: v.pipe(
    v.boolean(),
    v.description(
      "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
    ),
  ),
  url: v.pipe(v.string(), v.description('The URL that you want the event webhook to POST to.')),
})

export type WebhooksEventWebhookRequest = v.InferOutput<typeof WebhooksEventWebhookRequestSchema>

export const TraitAuthorizationHeaderAuthorizationParamsSchema = v.optional(
  v.string(),
  'Bearer <<YOUR_API_KEY_HERE>>',
)
export const TraitAutomationQueryParamsGroupByParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.literal('step_id')),
)
export const TraitAutomationQueryParamsStepIdsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  v.check((input) => new Set(input).size === input.length),
)
export const TraitBaseParamsAggregatedByParamsSchema = v.optional(
  v.picklist(['day', 'total']),
  'total',
)
export const TraitBaseParamsEndDateParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  '',
)
export const TraitBaseParamsStartDateParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  '',
)
export const TraitBaseParamsTimezoneParamsSchema = v.optional(v.string(), 'UTC')
export const TraitDesignsQueryStringsPageSizeParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
)
export const TraitDesignsQueryStringsPageTokenParamsSchema = v.string()
export const TraitDesignsQueryStringsSummaryParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const TraitOnBehalfOfSubuserOnBehalfOfParamsSchema = v.optional(
  v.string(),
  "The subuser's username. This header generates the API call as if the subuser account was making the call.",
)
export const TraitPaginationPageSizeParamsSchema = v.pipe(
  v.optional(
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
    '50',
  ),
  v.metadata({ default: 50 }),
)
export const TraitPaginationPageTokenParamsSchema = v.string()
export const TraitSinglesendQueryParams2AbPhaseIdParamsSchema = v.picklist(['test', 'send'])
export const TraitSinglesendQueryParams2AbVariationIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const TraitSinglesendQueryParams2GroupByParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['ab_variation', 'ab_phase'])),
)
export const TraitSinglesendQueryParamsGroupByParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['ab_variation', 'ab_phase'])),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetAggregatedByParamsSchema = v.picklist([
  'day',
  'week',
  'month',
])
export const TraitStatsAdvancedQueryStringsLimitOffsetEndDateParamsSchema = v.string()
export const TraitStatsAdvancedQueryStringsLimitOffsetLimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetOffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetStartDateParamsSchema = v.string()
export const TraitStatsAdvancedStatsBaseQueryStringsAggregatedByParamsSchema = v.picklist([
  'day',
  'week',
  'month',
])
export const TraitStatsAdvancedStatsBaseQueryStringsEndDateParamsSchema = v.string()
export const TraitStatsAdvancedStatsBaseQueryStringsStartDateParamsSchema = v.string()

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
      schema: v.partial(
        v.object({
          errors: v.array(
            v.partial(v.object({ field: v.string(), help: v.object({}), message: v.string() })),
          ),
          id: v.string(),
        }),
      ),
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
      schema: v.partial(
        v.object({ errors: v.array(v.partial(v.object({ message: v.string() }))) }),
      ),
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
      schema: v.partial(
        v.object({
          errors: v.array(
            v.object({
              error_id: v.optional(
                v.pipe(v.string(), v.description('The ID associated with the error.')),
              ),
              field: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The field that generated the error.'),
                ),
              ),
              message: v.pipe(v.string(), v.description('The error message.')),
              parameter: v.optional(v.string()),
            }),
          ),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse401Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          errors: v.array(
            v.object({
              error_id: v.optional(
                v.pipe(v.string(), v.description('The ID associated with the error.')),
              ),
              field: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The field that generated the error.'),
                ),
              ),
              message: v.pipe(v.string(), v.description('The error message.')),
              parameter: v.optional(v.string()),
            }),
          ),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse403Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          errors: v.array(
            v.object({
              error_id: v.optional(
                v.pipe(v.string(), v.description('The ID associated with the error.')),
              ),
              field: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The field that generated the error.'),
                ),
              ),
              message: v.pipe(v.string(), v.description('The error message.')),
              parameter: v.optional(v.string()),
            }),
          ),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse404Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          errors: v.array(
            v.object({
              error_id: v.optional(
                v.pipe(v.string(), v.description('The ID associated with the error.')),
              ),
              field: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The field that generated the error.'),
                ),
              ),
              message: v.pipe(v.string(), v.description('The error message.')),
              parameter: v.optional(v.string()),
            }),
          ),
        }),
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse500Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          errors: v.array(
            v.object({
              error_id: v.optional(
                v.pipe(v.string(), v.description('The ID associated with the error.')),
              ),
              field: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The field that generated the error.'),
                ),
              ),
              message: v.pipe(v.string(), v.description('The error message.')),
              parameter: v.optional(v.string()),
            }),
          ),
        }),
      ),
    },
  },
  description: '',
}
export const TraitPagination200Response = {
  content: { 'application/json': { schema: v.partial(v.object({ _metadata: MetadataSchema })) } },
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
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    result: v.pipe(
      v.array(
        v.object({
          allowed: v.pipe(
            v.boolean(),
            v.description('Indicates if the IP address was granted access to the account.'),
          ),
          auth_method: v.pipe(
            v.string(),
            v.description('The authentication method used when attempting access.'),
          ),
          first_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('A Unix timestamp indicating when the first access attempt was made.'),
          ),
          ip: v.pipe(v.string(), v.description('The IP addressed used during the access attempt.')),
          last_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'A Unix timestamp indicating when the most recent access attempt was made',
            ),
          ),
          location: v.pipe(
            v.string(),
            v.description('The geographic location from which the access attempt originated.'),
          ),
        }),
      ),
      v.description('An array containing the IPs that recently attempted to access your account.'),
    ),
  }),
})

export const getAccessSettingsWhitelistHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: IpAccessResponseSchema,
})

export const postAccessSettingsWhitelistHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      ips: v.pipe(
        v.array(
          v.object({
            ip: v.pipe(v.string(), v.description('An IP address that you want to allow.')),
          }),
        ),
        v.description('An array containing the IP(s) you want to allow.'),
      ),
    }),
    v.metadata({
      examples: [{ ips: [{ ip: '192.168.1.1' }, { ip: '192.*.*.*' }, { ip: '192.168.1.3/32' }] }],
    }),
  ),
  response: IpAccessResponseSchema,
})

export const deleteAccessSettingsWhitelistHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            'An array of the IDs of the IP address that you want to remove from your allow list.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ ids: [1, 2, 3] }] }),
  ),
  response: v.partial(v.object({})),
})

export const getAccessSettingsWhitelistRuleIdHandler = defineHandler({
  param: v.object({ rule_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: IpAccessResponseSchema,
})

export const deleteAccessSettingsWhitelistRuleIdHandler = defineHandler({
  param: v.object({ rule_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({})),
})

export const getAlertsHandler = defineHandler({
  header: v.object({
    authorization: v.optional(v.string()),
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.pipe(
    v.array(
      v.object({
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A Unix timestamp indicating when the alert was created.'),
        ),
        email_to: v.pipe(
          v.string(),
          v.description('The email address that the alert will be sent to.'),
        ),
        frequency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
            ),
          ),
        ),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
        percentage: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['usage_limit', 'stats_notification']),
          v.description('The type of alert.'),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('A Unix timestamp indicating when the alert was last modified.'),
          ),
        ),
      }),
    ),
    v.description('The list of alerts.'),
  ),
})

export const postAlertsHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string(), 'on-behalf-of': v.string() })),
  json: v.pipe(
    v.object({
      email_to: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description('The email address the alert will be sent to.\nExample: test@example.com'),
      ),
      frequency: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
          ),
        ),
      ),
      percentage: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['stats_notification', 'usage_limit']),
        v.description(
          'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
        ),
      ),
    }),
    v.metadata({
      examples: [
        { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
      ],
    }),
  ),
  response: v.object({
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('A Unix timestamp indicating when the alert was created.'),
    ),
    email_to: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email address that the alert will be sent to.'),
    ),
    frequency: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
        ),
      ),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
    percentage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
        ),
      ),
    ),
    type: v.pipe(v.string(), v.description('The type of alert.')),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('A Unix timestamp indicating when the alert was last modified.'),
    ),
  }),
})

export const getAlertsAlertIdHandler = defineHandler({
  param: v.object({
    alert_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    authorization: v.optional(v.string()),
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('A Unix timestamp indicating when the alert was created.'),
    ),
    email_to: v.pipe(
      v.string(),
      v.description('The email address that the alert will be sent to.'),
    ),
    frequency: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
        ),
      ),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
    percentage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist(['usage_alert', 'stats_notification']),
      v.description('The type of alert.'),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('A Unix timestamp indicating when the alert was last modified.'),
    ),
  }),
})

export const deleteAlertsAlertIdHandler = defineHandler({
  param: v.object({
    alert_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({})),
})

export const patchAlertsAlertIdHandler = defineHandler({
  param: v.object({
    alert_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        email_to: v.pipe(
          v.string(),
          v.description(
            'The new email address you want your alert to be sent to.\nExample: test@example.com',
          ),
        ),
        frequency: v.pipe(
          v.string(),
          v.description(
            'The new frequency at which to send the stats_notification alert.\nExample: monthly',
          ),
        ),
        percentage: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ email_to: 'example@example.com' }] }),
  ),
  response: v.object({
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('A Unix timestamp indicating when the alert was created.'),
    ),
    email_to: v.pipe(
      v.string(),
      v.description('The email address that the alert will be sent to.'),
    ),
    frequency: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
        ),
      ),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
    percentage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist(['usage_alert', 'stats_notification']),
      v.description('The type of alert.'),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('A Unix timestamp indicating when the alert was last modified.'),
    ),
  }),
})

export const getApiKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({ result: v.array(ApiKeyNameIdSchema) })),
})

export const postApiKeysHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('The name you will use to describe this API Key.')),
      scopes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The individual permissions that you are giving to this API Key.'),
        ),
      ),
    }),
    v.metadata({
      examples: [{ name: 'My API Key', scopes: ['mail.send', 'alerts.create', 'alerts.read'] }],
    }),
  ),
  response: v.partial(
    v.object({
      api_key: v.string(),
      api_key_id: v.string(),
      name: v.string(),
      scopes: v.array(v.string()),
    }),
  ),
})

export const getApiKeysApiKeyIdHandler = defineHandler({
  param: v.object({ api_key_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({ result: v.array(ApiKeyNameIdScopesSchema) })),
})

export const putApiKeysApiKeyIdHandler = defineHandler({
  param: v.object({ api_key_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({ name: v.string(), scopes: v.optional(v.array(v.string())) }),
    v.metadata({
      examples: [{ name: 'Profiles key', scopes: ['user.profile.read', 'user.profile.update'] }],
    }),
  ),
  response: ApiKeyNameIdScopesSchema,
})

export const deleteApiKeysApiKeyIdHandler = defineHandler({
  param: v.object({ api_key_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
})

export const patchApiKeysApiKeyIdHandler = defineHandler({
  param: v.object({ api_key_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({ name: v.pipe(v.string(), v.description('The new name of the API Key.')) }),
    v.metadata({ examples: [{ name: 'A New Hope' }] }),
  ),
  response: ApiKeyNameIdSchema,
})

export const getAsmGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(SuppressionGroupSchema),
})

export const postAsmGroupsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: SuppressionGroupRequestBaseSchema,
  response: v.object({
    description: v.pipe(v.string(), v.description('A brief description of the suppression group.')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the suppression group.')),
    is_default: v.pipe(
      v.boolean(),
      v.description('Indicates if this is the default suppression group.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the suppression group.')),
  }),
})

export const getAsmGroupsGroupIdHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.intersect([
    SuppressionGroupRequestBaseSchema,
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the suppression group.'),
      ),
      last_email_sent_at: v.optional(v.nullable(v.string())),
      unsubscribes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of unsubscribes, or suppressions, in this group.'),
        ),
      ),
    }),
  ]),
})

export const deleteAsmGroupsGroupIdHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({}),
})

export const patchAsmGroupsGroupIdHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    SuppressionGroupRequestBaseSchema,
    v.metadata({
      examples: [
        {
          description: 'Suggestions for items our users might like.',
          id: 103,
          name: 'Item Suggestions',
        },
      ],
    }),
  ),
  response: SuppressionGroupSchema,
})

export const getAsmGroupsGroupIdSuppressionsHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.pipe(
    v.array(v.pipe(v.string(), v.email())),
    v.description('The list of email addresses belonging to the given suppression group.'),
  ),
})

export const postAsmGroupsGroupIdSuppressionsHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: SuppressionsRequestSchema,
  response: v.partial(
    v.object({
      recipient_emails: v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.description('The email addresses you added to the unsubscribe group'),
      ),
    }),
  ),
})

export const postAsmGroupsGroupIdSuppressionsSearchHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: SuppressionsRequestSchema,
  response: v.pipe(
    v.array(v.pipe(v.string(), v.email())),
    v.description('The email address from your search that do exist in the suppression group.'),
  ),
})

export const deleteAsmGroupsGroupIdSuppressionsEmailHandler = defineHandler({
  param: v.object({ group_id: v.string(), email: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.nullable(v.any()),
})

export const getAsmSuppressionsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(
    v.object({
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A UNIX timestamp indicating when the suppression was created.'),
      ),
      email: v.pipe(v.string(), v.description('The email address that was suppressed.')),
      group_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the suppression group that this email address belongs to.'),
      ),
      group_name: v.pipe(
        v.string(),
        v.description('The name of the suppression group that this email address belongs to.'),
      ),
    }),
  ),
})

export const postAsmSuppressionsGlobalHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: SuppressionsRequestSchema,
  response: v.object({
    recipient_emails: v.pipe(
      v.array(v.pipe(v.string(), v.email())),
      v.description('The email addresses that are globally suppressed'),
    ),
  }),
})

export const getAsmSuppressionsGlobalEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    recipient_email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
      ),
    ),
  }),
})

export const deleteAsmSuppressionsGlobalEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({}),
})

export const getAsmSuppressionsEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    suppressions: v.pipe(
      v.array(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('The description of the suppression group.'),
          ),
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the suppression group.'),
          ),
          is_default: v.pipe(
            v.boolean(),
            v.description('Indicates if the suppression group  is set as the default.'),
          ),
          name: v.pipe(v.string(), v.description('The name of the suppression group.')),
          suppressed: v.pipe(
            v.boolean(),
            v.description('Indicates if the given email address is suppressed for this group.'),
          ),
        }),
      ),
      v.description('The array of suppression groups.'),
    ),
  }),
})

export const getBrowsersStatsHandler = defineHandler({
  query: v.object({
    browsers: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
    start_date: v.string(),
    end_date: v.optional(v.string()),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(
    v.partial(
      v.object({
        date: v.pipe(v.string(), v.description('The date that the statistics were gathered.')),
        stats: v.pipe(
          v.array(
            v.partial(
              v.object({
                metrics: AdvancedStatsClicksSchema,
                name: v.pipe(v.string(), v.description('The name of the specific segmentation.')),
                type: v.pipe(v.string(), v.description('The type of segmentation.')),
              }),
            ),
          ),
          v.description('The list of statistics.'),
        ),
      }),
    ),
  ),
})

export const getCampaignsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({ result: v.array(CampaignResponseSchema) })),
})

export const postCampaignsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: CampaignRequestSchema,
  response: CampaignResponseSchema,
})

export const getCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      categories: v.array(v.string()),
      custom_unsubscribe_url: v.string(),
      html_content: v.string(),
      id: v.pipe(v.number(), v.integer()),
      ip_pool: v.string(),
      list_ids: v.array(v.pipe(v.number(), v.integer())),
      plain_content: v.string(),
      segment_ids: v.array(v.pipe(v.number(), v.integer())),
      sender_id: v.pipe(v.number(), v.integer()),
      status: v.string(),
      subject: v.string(),
      suppression_group_id: v.pipe(v.number(), v.integer()),
      title: v.string(),
    }),
  ),
})

export const deleteCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.nullable(v.any()),
})

export const patchCampaignsCampaignIdHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      categories: v.pipe(
        v.array(v.string()),
        v.description('The categories you want to tag on this campaign.'),
      ),
      html_content: v.pipe(v.string(), v.description('The HTML content of this campaign.')),
      plain_content: v.pipe(v.string(), v.description('The plain content of this campaign.')),
      subject: v.pipe(v.string(), v.description('The subject line for your campaign.')),
      title: v.pipe(v.string(), v.description('The title of the campaign.')),
    }),
    v.metadata({
      examples: [
        {
          categories: ['summer line'],
          html_content:
            '<html><head><title></title></head><body><p>Check out our summer line!</p></body></html>',
          plain_content: 'Check out our summer line!',
          subject: 'New Products for Summer!',
          title: 'May Newsletter',
        },
      ],
    }),
  ),
  response: CampaignResponseSchema,
})

export const getCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    send_at: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      send_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The unix timestamp for the date and time you would like your campaign to be sent out.',
        ),
      ),
    }),
    v.metadata({ examples: [{ send_at: 1489771528 }] }),
  ),
  response: v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The campaign ID.')),
    send_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The date time you scheduled your campaign to be sent.'),
    ),
    status: v.pipe(v.literal('Scheduled'), v.description('The status of your campaign.')),
  }),
})

export const deleteCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.nullable(v.any()),
})

export const patchCampaignsCampaignIdSchedulesHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      send_at: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    v.metadata({ examples: [{ send_at: 1489451436 }] }),
  ),
  response: v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The campaign ID')),
    send_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unix timestamp to send the campaign.'),
    ),
    status: v.pipe(v.string(), v.description('The status of the schedule.')),
  }),
})

export const postCampaignsCampaignIdSchedulesNowHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.string(),
  }),
})

export const postCampaignsCampaignIdSchedulesTestHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      to: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address that should receive the test campaign.'),
      ),
    }),
    v.metadata({ examples: [{ to: 'your.email@example.com' }] }),
  ),
  response: v.object({ to: v.string() }),
})

export const getCategoriesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    category: v.optional(v.string()),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('A category used to group emails by broad topic.'),
      ),
    }),
  ),
})

export const getCategoriesStatsHandler = defineHandler({
  query: v.object({
    start_date: v.string(),
    end_date: v.optional(v.string()),
    categories: v.string(),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(500),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(CategoryStatsSchema),
})

export const getCategoriesStatsSumsHandler = defineHandler({
  query: v.object({
    sort_by_metric: v.optional(v.string(), 'delivered'),
    sort_by_direction: v.optional(v.picklist(['desc', 'asc']), 'desc'),
    start_date: v.string(),
    end_date: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: CategoryStatsSchema,
})

export const getClientsStatsHandler = defineHandler({
  query: v.object({
    start_date: v.string(),
    end_date: v.optional(v.string()),
    aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(
    v.partial(
      v.object({
        date: v.pipe(v.string(), v.description('The date that the statistics were gathered.')),
        stats: v.pipe(
          v.array(
            v.partial(
              v.object({
                metrics: AdvancedStatsOpensSchema,
                name: v.pipe(v.string(), v.description('The name of the specific segmentation.')),
                type: v.pipe(v.string(), v.description('The type of segmentation.')),
              }),
            ),
          ),
          v.description('The list of statistics.'),
        ),
      }),
    ),
  ),
})

export const getClientsClientTypeStatsHandler = defineHandler({
  param: v.object({ client_type: v.picklist(['phone', 'tablet', 'webmail', 'desktop']) }),
  query: v.object({
    start_date: v.string(),
    end_date: v.optional(v.string()),
    aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(
    v.partial(
      v.object({
        date: v.pipe(v.string(), v.description('The date that the statistics were gathered.')),
        stats: v.pipe(
          v.array(
            v.partial(
              v.object({
                metrics: AdvancedStatsOpensSchema,
                name: v.pipe(v.string(), v.description('The name of the specific segmentation.')),
                type: v.pipe(v.string(), v.description('The type of segmentation.')),
              }),
            ),
          ),
          v.description('The list of statistics.'),
        ),
      }),
    ),
  ),
})

export const getContactdbCustomFieldsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({ custom_fields: v.array(ContactdbCustomFieldWithIdSchema) }),
})

export const postContactdbCustomFieldsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(v.object({ name: v.string(), type: v.string() })),
    v.metadata({ examples: [{ name: 'pet', type: 'text' }] }),
  ),
  response: ContactdbCustomFieldWithIdSchema,
})

export const getContactdbCustomFieldsCustomFieldIdHandler = defineHandler({
  param: v.object({
    custom_field_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: ContactdbCustomFieldWithIdSchema,
})

export const deleteContactdbCustomFieldsCustomFieldIdHandler = defineHandler({
  param: v.object({
    custom_field_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: GlobalErrorResponseSchemaSchema,
})

export const getContactdbListsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({ lists: v.array(ContactdbListSchema) }),
})

export const postContactdbListsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({ name: v.string() }),
    v.metadata({ examples: [{ name: 'your list name' }] }),
  ),
  response: ContactdbListSchema,
})

export const deleteContactdbListsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.metadata({ examples: [[1, 2, 3, 4]] })),
  response: v.nullable(v.any()),
})

export const getContactdbListsListIdHandler = defineHandler({
  param: v.object({ list_id: v.string() }),
  query: v.partial(
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: ContactdbListSchema,
})

export const deleteContactdbListsListIdHandler = defineHandler({
  param: v.object({ list_id: v.string() }),
  query: v.partial(
    v.object({
      delete_contacts: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.nullable(v.any()),
  response: v.nullable(v.any()),
})

export const patchContactdbListsListIdHandler = defineHandler({
  param: v.object({ list_id: v.string() }),
  query: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({ name: v.pipe(v.string(), v.description('The new name for your list. ')) }),
    v.metadata({ examples: [{ name: 'newlistname' }] }),
  ),
  response: v.partial(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the list')),
      name: v.pipe(v.string(), v.description('The new name for the list')),
      recipient_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of recipients on the list'),
      ),
    }),
  ),
})

export const getContactdbListsListIdRecipientsHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({ recipients: v.array(ContactdbRecipientSchema) })),
})

export const postContactdbListsListIdRecipientsHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.array(v.pipe(v.number(), v.integer())),
    v.metadata({ examples: [['recipient_id1', 'recipient_id2']] }),
  ),
  response: v.nullable(v.any()),
})

export const postContactdbListsListIdRecipientsRecipientIdHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    recipient_id: v.string(),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.nullable(v.any()),
})

export const deleteContactdbListsListIdRecipientsRecipientIdHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    recipient_id: v.string(),
  }),
  query: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    recipient_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.nullable(v.any()),
  response: v.nullable(v.any()),
})

export const getContactdbRecipientsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({ recipients: v.array(v.object({})) }),
})

export const postContactdbRecipientsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.array(
      v.object({
        age: v.optional(v.pipe(v.number(), v.integer())),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address of the recipient.'),
        ),
        first_name: v.optional(
          v.pipe(v.string(), v.description('The first name of the recipient.')),
        ),
        last_name: v.optional(v.pipe(v.string(), v.description('The last name of the recipient.'))),
      }),
    ),
    v.metadata({
      examples: [
        [
          { age: 25, email: 'example@example.com', first_name: '', last_name: 'User' },
          { age: 25, email: 'example2@example.com', first_name: 'Example', last_name: 'User' },
        ],
      ],
    }),
  ),
  response: ContactdbRecipientResponseSchema,
})

export const deleteContactdbRecipientsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(v.array(v.string()), v.metadata({ examples: [['recipient_id1', 'recipient_id2']] })),
  response: v.object({}),
})

export const patchContactdbRecipientsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.array(
      v.object({
        email: v.pipe(v.string(), v.email()),
        first_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The first name of the recipient. This is one of the default custom fields.',
            ),
          ),
        ),
        last_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The last name of the recipient. This is one of the default custom fields.',
            ),
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [[{ email: 'jones@example.com', first_name: 'Guy', last_name: 'Jones' }]],
    }),
  ),
  response: ContactdbRecipientResponseSchema,
})

export const getContactdbRecipientsBillableCountHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: ContactdbRecipientCountSchema,
})

export const getContactdbRecipientsCountHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: ContactdbRecipientCountSchema,
})

export const getContactdbRecipientsSearchHandler = defineHandler({
  query: v.partial(v.object({ '{field_name}': v.string() })),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({ recipients: v.array(ContactdbRecipientSchema) })),
})

export const postContactdbRecipientsSearchHandler = defineHandler({
  json: v.pipe(
    v.object({
      conditions: v.array(v.any()),
      list_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
      examples: [
        {
          conditions: [
            { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
            { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
            { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
            { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
          ],
          list_id: -27497588,
        },
      ],
    }),
  ),
  response: v.partial(
    v.object({
      recipient_count: v.pipe(v.number(), v.integer()),
      recipients: v.array(
        v.partial(
          v.object({
            created_at: v.pipe(v.number(), v.integer()),
            custom_fields: v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.number(), v.integer()),
                  name: v.string(),
                  type: v.string(),
                  value: v.union([v.pipe(v.number(), v.integer()), v.string()]),
                }),
              ),
            ),
            email: v.string(),
            first_name: v.string(),
            id: v.string(),
            last_clicked: v.pipe(v.number(), v.integer()),
            last_emailed: v.pipe(v.number(), v.integer()),
            last_opened: v.pipe(v.number(), v.integer()),
            updated_at: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
    }),
  ),
})

export const getContactdbRecipientsRecipientIdHandler = defineHandler({
  param: v.object({ recipient_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: ContactdbRecipientSchema,
})

export const deleteContactdbRecipientsRecipientIdHandler = defineHandler({
  param: v.object({ recipient_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({}),
})

export const getContactdbRecipientsRecipientIdListsHandler = defineHandler({
  param: v.object({ recipient_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({ lists: v.array(ContactdbListSchema) })),
})

export const getContactdbReservedFieldsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      reserved_fields: v.array(v.partial(v.object({ name: v.string(), type: v.string() }))),
    }),
  ),
})

export const getContactdbSegmentsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({ segments: v.array(ContactdbSegmentsSchema) }),
})

export const postContactdbSegmentsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: ContactdbSegmentsSchema,
  response: ContactdbSegmentsWithIdSchema,
})

export const getContactdbSegmentsSegmentIdHandler = defineHandler({
  param: v.object({ segment_id: v.string() }),
  query: v.object({
    segment_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: ContactdbSegmentsSchema,
})

export const deleteContactdbSegmentsSegmentIdHandler = defineHandler({
  param: v.object({ segment_id: v.string() }),
  query: v.partial(
    v.object({
      delete_contacts: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.nullable(v.any()),
  response: v.nullable(v.any()),
})

export const patchContactdbSegmentsSegmentIdHandler = defineHandler({
  param: v.object({ segment_id: v.string() }),
  query: v.partial(v.object({ segment_id: v.string() })),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      conditions: v.optional(
        v.pipe(
          v.array(ContactdbSegmentsConditionsSchema),
          v.description('The conditions by which this segment should be created.'),
        ),
      ),
      list_id: v.optional(
        v.pipe(
          v.number(),
          v.description('The list ID you would like this segment to be built from.'),
        ),
      ),
      name: v.string(),
    }),
    v.metadata({
      examples: [
        {
          conditions: [{ and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' }],
          list_id: 5,
          name: 'The Millers',
        },
      ],
    }),
  ),
  response: ContactdbSegmentsSchema,
})

export const getContactdbSegmentsSegmentIdRecipientsHandler = defineHandler({
  param: v.object({
    segment_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({ recipients: v.array(ContactdbRecipientSchema) }),
})

export const getContactdbStatusHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      status: v.array(
        v.object({
          '': v.optional(v.string()),
          id: v.pipe(
            v.optional(v.string(), ''),
            v.description(
              'Valid values are "worker_delay" and "worker_delay_seconds" (the second value appears only if "worker_delay" has a value of "delayed").',
            ),
          ),
          value: v.pipe(
            v.optional(v.string(), ''),
            v.description(
              'Valid values for the ID "worker_delay" are "OK" or "Delayed". Valid values for the ID "worker_delay_seconds" is the time of delay to upload.',
            ),
          ),
        }),
      ),
    }),
  ),
})

export const getDesignsHandler = defineHandler({
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    page_token: v.optional(v.string()),
    summary: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({ _metadata: MetadataSchema, result: v.array(DesignOutputSummarySchema) }),
  ),
})

export const postDesignsHandler = defineHandler({
  json: DesignInputSchema,
  response: DesignOutputSchema,
})

export const getDesignsPreBuiltsHandler = defineHandler({
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    page_token: v.optional(v.string()),
    summary: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({ _metadata: MetadataSchema, result: v.array(DesignOutputSummarySchema) }),
  ),
})

export const getDesignsPreBuiltsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DesignOutputSchema,
})

export const postDesignsPreBuiltsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DesignDuplicateInputSchema,
  response: DesignOutputSchema,
})

export const getDesignsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DesignOutputSchema,
})

export const postDesignsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DesignDuplicateInputSchema,
  response: DesignOutputSchema,
})

export const deleteDesignsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({}),
})

export const patchDesignsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    v.object({
      categories: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('The list of categories applied to the design'),
        ),
      ),
      generate_plain_content: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        ),
      ),
      html_content: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1048576)),
          v.description('The HTML content of the Design.'),
        ),
      ),
      name: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(100)), 'My Design'),
        v.description('Name of the Design.'),
      ),
      plain_content: v.pipe(
        v.optional(
          v.pipe(v.string(), v.maxCodePoints(1048576)),
          '<generated from html_content if left empty>',
        ),
        v.description('Plain text content of the Design.'),
      ),
      subject: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(5000)), v.description('Subject of the Design.')),
      ),
    }),
    v.metadata({
      examples: [
        {
          categories: ['promotions'],
          generate_plain_content: false,
          html_content:
            '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">\n<html data-editor-version="2" class="sg-campaigns" xmlns="http://www.w3.org/1999/xhtml">\n    <head>\n      <meta http-equiv="Content-Type" content="text/html; charset=utf-8">\n      <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1">\n      <!--[if !mso]><!-->\n      <meta http-equiv="X-UA-Compatible" content="IE=Edge">\n      <!--<![endif]-->\n      <!--[if (gte mso 9)|(IE)]>\n      <xml>\n        <o:OfficeDocumentSettings>\n          <o:AllowPNG/>\n          <o:PixelsPerInch>96</o:PixelsPerInch>\n        </o:OfficeDocumentSettings>\n      </xml>\n      <![endif]-->\n      <!--[if (gte mso 9)|(IE)]>\n  <style type="text/css">\n    body {width: 600px;margin: 0 auto;}\n    table {border-collapse: collapse;}\n    table, td {mso-table-lspace: 0pt;mso-table-rspace: 0pt;}\n    img {-ms-interpolation-mode: bicubic;}\n  </style>\n<![endif]-->\n      <style type="text/css">\n    body, p, div {\n      font-family: arial,helvetica,sans-serif;\n      font-size: 14px;\n    }\n    body {\n      color: #000000;\n    }\n    body a {\n      color: #1188E6;\n      text-decoration: none;\n    }\n    p { margin: 0; padding: 0; }\n    table.wrapper {\n      width:100% !important;\n      table-layout: fixed;\n      -webkit-font-smoothing: antialiased;\n      -webkit-text-size-adjust: 100%;\n      -moz-text-size-adjust: 100%;\n      -ms-text-size-adjust: 100%;\n    }\n    img.max-width {\n      max-width: 100% !important;\n    }\n    .column.of-2 {\n      width: 50%;\n    }\n    .column.of-3 {\n      width: 33.333%;\n    }\n    .column.of-4 {\n      width: 25%;\n    }\n    ul ul ul ul  {\n      list-style-type: disc !important;\n    }\n    ol ol {\n      list-style-type: lower-roman !important;\n    }\n    ol ol ol {\n      list-style-type: lower-latin !important;\n    }\n    ol ol ol ol {\n      list-style-type: decimal !important;\n    }\n    @media screen and (max-width:480px) {\n      .preheader .rightColumnContent,\n      .footer .rightColumnContent {\n        text-align: left !important;\n      }\n      .preheader .rightColumnContent div,\n      .preheader .rightColumnContent span,\n      .footer .rightColumnContent div,\n      .footer .rightColumnContent span {\n        text-align: left !important;\n      }\n      .preheader .rightColumnContent,\n      .preheader .leftColumnContent {\n        font-size: 80% !important;\n        padding: 5px 0;\n      }\n      table.wrapper-mobile {\n        width: 100% !important;\n        table-layout: fixed;\n      }\n      img.max-width {\n        height: auto !important;\n        max-width: 100% !important;\n      }\n      a.bulletproof-button {\n        display: block !important;\n        width: auto !important;\n        font-size: 80%;\n        padding-left: 0 !important;\n        padding-right: 0 !important;\n      }\n      .columns {\n        width: 100% !important;\n      }\n      .column {\n        display: block !important;\n        width: 100% !important;\n        padding-left: 0 !important;\n        padding-right: 0 !important;\n        margin-left: 0 !important;\n        margin-right: 0 !important;\n      }\n      .social-icon-column {\n        display: inline-block !important;\n      }\n    }\n  </style>\n      <!--user entered Head Start--><!--End Head user entered-->\n    </head>\n    <body>\n      <center class="wrapper" data-link-color="#1188E6" data-body-style="font-size:14px; font-family:arial,helvetica,sans-serif; color:#000000; background-color:#FFFFFF;">\n        <div class="webkit">\n          <table cellpadding="0" cellspacing="0" border="0" width="100%" class="wrapper" bgcolor="#FFFFFF">\n            <tr>\n              <td valign="top" bgcolor="#FFFFFF" width="100%">\n                <table width="100%" role="content-container" class="outer" align="center" cellpadding="0" cellspacing="0" border="0">\n                  <tr>\n                    <td width="100%">\n                      <table width="100%" cellpadding="0" cellspacing="0" border="0">\n                        <tr>\n                          <td>\n                            <!--[if mso]>\n    <center>\n    <table><tr><td width="600">\n  <![endif]-->\n                                    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px;" align="center">\n                                      <tr>\n                                        <td role="modules-container" style="padding:0px 0px 0px 0px; color:#000000; text-align:left;" bgcolor="#FFFFFF" width="100%" align="left"><table class="module preheader preheader-hide" role="module" data-type="preheader" border="0" cellpadding="0" cellspacing="0" width="100%" style="display: none !important; mso-hide: all; visibility: hidden; opacity: 0; color: transparent; height: 0; width: 0;">\n    <tr>\n      <td role="module-content">\n        <p></p>\n      </td>\n    </tr>\n  </table><table class="module" role="module" data-type="text" border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout: fixed;" data-muid="41f90842-501c-4f08-96c9-17c0f74cb841" data-mc-module-version="2019-10-22">\n    <tbody>\n      <tr>\n        <td style="padding:18px 0px 18px 0px; line-height:22px; text-align:inherit;" height="100%" valign="top" bgcolor="" role="module-content"><div><div style="font-family: inherit; text-align: inherit">Ahoy, World!</div><div></div></div></td>\n      </tr>\n    </tbody>\n  </table><div data-role="module-unsubscribe" class="module" role="module" data-type="unsubscribe" style="color:#444444; font-size:12px; line-height:20px; padding:16px 16px 16px 16px; text-align:Center;" data-muid="4e838cf3-9892-4a6d-94d6-170e474d21e5"><div class="Unsubscribe--addressLine"><p class="Unsubscribe--senderName" style="font-size:12px; line-height:20px;">{{Sender_Name}}</p><p style="font-size:12px; line-height:20px;"><span class="Unsubscribe--senderAddress">{{Sender_Address}}</span>, <span class="Unsubscribe--senderCity">{{Sender_City}}</span>, <span class="Unsubscribe--senderState">{{Sender_State}}</span> <span class="Unsubscribe--senderZip">{{Sender_Zip}}</span></p></div><p style="font-size:12px; line-height:20px;"><a class="Unsubscribe--unsubscribeLink" href="{{{unsubscribe}}}" target="_blank" style="">Unsubscribe</a> - <a href="{{{unsubscribe_preferences}}}" target="_blank" class="Unsubscribe--unsubscribePreferences" style="">Unsubscribe Preferences</a></p></div></td>\n                                      </tr>\n                                    </table>\n                                    <!--[if mso]>\n                                  </td>\n                                </tr>\n                              </table>\n                            </center>\n                            <![endif]-->\n                          </td>\n                        </tr>\n                      </table>\n                    </td>\n                  </tr>\n                </table>\n              </td>\n            </tr>\n          </table>\n        </div>\n      </center>\n    </body>\n  </html>',
          name: 'Ahoy, World!',
          subject: 'Getting Started',
        },
      ],
    }),
  ),
  response: DesignOutputSchema,
})

export const getDevicesStatsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
    start_date: v.string(),
    end_date: v.optional(v.string()),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(
    v.partial(
      v.object({
        date: v.pipe(v.string(), v.description('The date that the statistics were gathered.')),
        stats: v.pipe(
          v.array(
            v.partial(
              v.object({
                metrics: AdvancedStatsOpensSchema,
                name: v.pipe(v.string(), v.description('The name of the specific segmentation.')),
                type: v.pipe(v.string(), v.description('The type of segmentation.')),
              }),
            ),
          ),
          v.description('The list of statistics.'),
        ),
      }),
    ),
  ),
})

export const getGeoStatsHandler = defineHandler({
  query: v.object({
    country: v.optional(v.picklist(['US', 'CA'])),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
    start_date: v.string(),
    end_date: v.optional(v.string()),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(
    v.partial(
      v.object({
        date: v.pipe(v.string(), v.description('The date that the statistics were gathered.')),
        stats: v.pipe(
          v.array(
            v.partial(
              v.object({
                metrics: AdvancedStatsClicksOpensSchema,
                name: v.pipe(v.string(), v.description('The name of the specific segmentation.')),
                type: v.pipe(v.string(), v.description('The type of segmentation.')),
              }),
            ),
          ),
          v.description('The list of statistics.'),
        ),
      }),
    ),
  ),
})

export const getIpsHandler = defineHandler({
  query: v.object({
    ip: v.optional(v.string()),
    exclude_whitelabels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    subuser: v.optional(v.string()),
    sort_by_direction: v.optional(v.picklist(['desc', 'asc'])),
  }),
  response: v.array(
    v.object({
      assigned_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The date that the IP address was assigned to the user.'),
      ),
      ip: v.pipe(v.string(), v.description('An IP address.')),
      pools: v.pipe(
        v.array(v.string()),
        v.description('The IP pools that this IP has been added to.'),
      ),
      rdns: v.optional(
        v.pipe(v.string(), v.description('The reverse DNS record for this IP address.')),
      ),
      start_date: v.pipe(
        v.nullable(v.number()),
        v.description('The date that the IP address was entered into warmup.'),
      ),
      subusers: v.pipe(
        v.array(v.string()),
        v.description('The subusers that are able to send email from this IP.'),
      ),
      warmup: v.pipe(
        v.boolean(),
        v.description('Indicates if this IP address is currently warming up.'),
      ),
      whitelabeled: v.pipe(
        v.boolean(),
        v.description('Indicates if this IP address is associated with a reverse DNS record.'),
      ),
    }),
  ),
})

export const postIpsHandler = defineHandler({
  json: v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The amount of IPs to add to the account.'),
      ),
      subusers: v.optional(
        v.pipe(v.array(v.string()), v.description('Array of usernames to be assigned a send IP.')),
      ),
      warmup: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether or not to warmup the IPs being added.'),
      ),
    }),
    v.metadata({
      examples: [
        { count: 90323478, subusers: ['subuser1', 'subuser2'], user_can_send: true, warmup: true },
      ],
    }),
  ),
  response: v.object({
    ips: v.pipe(
      v.array(
        v.object({
          ip: v.pipe(v.string(), v.description('IP added to account.')),
          subusers: v.pipe(
            v.array(v.string()),
            v.description('Array of usernames assigned a send IP.'),
          ),
        }),
      ),
      v.description('List of IP objects.'),
    ),
    remaining_ips: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of IPs that can still be added to the user.'),
    ),
    warmup: v.pipe(v.boolean(), v.description('Whether or not the IPs are being warmed up.')),
  }),
})

export const getIpsAssignedHandler = defineHandler({
  response: v.array(
    v.object({
      ip: v.pipe(v.string(), v.description('The IP address.')),
      pools: v.pipe(
        v.array(v.string()),
        v.description('The IP pools that this IP address has been added to.'),
      ),
      start_date: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The start date that this IP address was entered into warmup.'),
      ),
      warmup: v.pipe(
        v.boolean(),
        v.description('Indicates if this IP address is currently warming up.'),
      ),
    }),
  ),
})

export const getIpsPoolsHandler = defineHandler({ response: v.array(IpPoolResponseSchema) })

export const postIpsPoolsHandler = defineHandler({
  json: v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('The name of your new IP pool.'),
      ),
    }),
    v.metadata({ examples: [{ name: 'marketing' }] }),
  ),
  response: IpPoolResponseSchema,
})

export const getIpsPoolsPoolNameHandler = defineHandler({
  param: v.object({ pool_name: v.string() }),
  response: v.partial(
    v.object({
      ips: v.pipe(v.array(v.string()), v.description('The IP addresses that belong to this pool.')),
      pool_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('The name of the IP pool.'),
      ),
    }),
  ),
})

export const putIpsPoolsPoolNameHandler = defineHandler({
  param: v.object({ pool_name: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('The new name for your IP pool.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ name: 'new_pool_name' }] }),
  ),
  response: IpPoolResponseSchema,
})

export const deleteIpsPoolsPoolNameHandler = defineHandler({
  param: v.object({ pool_name: v.string() }),
  response: v.object({}),
})

export const postIpsPoolsPoolNameIpsHandler = defineHandler({
  param: v.object({ pool_name: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        ip: v.pipe(
          v.string(),
          v.description('The IP address that you want to add to the named pool.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ ip: '0.0.0.0' }] }),
  ),
  response: v.object({
    ip: v.pipe(v.string(), v.description('The IP address.')),
    pools: v.pipe(
      v.array(v.string()),
      v.description('The IP pools that this IP address has been added to.'),
    ),
    start_date: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'A Unix timestamp indicating when the warmup process began for the added IP address.',
      ),
    ),
    warmup: v.pipe(v.boolean(), v.description('Indicates if the IP address is in warmup.')),
  }),
})

export const deleteIpsPoolsPoolNameIpsIpHandler = defineHandler({
  param: v.object({ pool_name: v.string(), ip: v.string() }),
  response: v.object({}),
})

export const getIpsRemainingHandler = defineHandler({
  response: v.object({
    results: v.array(
      v.object({
        period: v.pipe(
          v.string(),
          v.description('The length of time until user can add more IPs.'),
        ),
        price_per_ip: v.pipe(v.number(), v.description('The current cost to add an IP.')),
        remaining: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of IPs that can still be added to the user.'),
        ),
      }),
    ),
  }),
})

export const getIpsWarmupHandler = defineHandler({ response: IpWarmupResponseSchema })

export const postIpsWarmupHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        ip: v.pipe(v.string(), v.description('The IP address that you want to begin warming up.')),
      }),
    ),
    v.metadata({ examples: [{ ip: '0.0.0.0' }] }),
  ),
  response: IpWarmupResponseSchema,
})

export const getIpsWarmupIpAddressHandler = defineHandler({
  param: v.object({ ip_address: v.string() }),
  response: IpWarmupResponseSchema,
})

export const deleteIpsWarmupIpAddressHandler = defineHandler({
  param: v.object({ ip_address: v.string() }),
  response: v.object({}),
})

export const getIpsIpAddressHandler = defineHandler({
  param: v.object({ ip_address: v.string() }),
  response: v.object({
    ip: v.pipe(v.string(), v.description('The IP address.')),
    pools: v.pipe(
      v.array(v.string()),
      v.description('The list of IP pools that this IP address belongs to.'),
    ),
    rdns: v.pipe(v.string(), v.description('The reverse DNS record for this IP address.')),
    start_date: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The date that the IP address was entered into warmup.'),
    ),
    subusers: v.pipe(
      v.array(v.string()),
      v.description('The subusers that can send email using this IP address.'),
    ),
    warmup: v.pipe(
      v.boolean(),
      v.description('Indicates if this IP address is currently warming up.'),
    ),
    whitelabeled: v.pipe(
      v.boolean(),
      v.description('Indicates if this IP address is associated with a reverse DNS record.'),
    ),
  }),
})

export const postMailBatchHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: MailBatchIdSchema,
})

export const getMailBatchBatchIdHandler = defineHandler({
  param: v.object({ batch_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: MailBatchIdSchema,
})

export const postMailSendHandler = defineHandler({
  json: v.pipe(
    v.object({
      asm: v.optional(
        v.pipe(
          v.object({
            group_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The unsubscribe group to associate with this email.'),
            ),
            groups_to_display: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(25)),
                v.description(
                  'An array containing the unsubscribe groups that you would like to be displayed on the unsubscribe preferences page.',
                ),
              ),
            ),
          }),
          v.description('An object allowing you to specify how to handle unsubscribes.'),
        ),
      ),
      attachments: v.optional(
        v.pipe(
          v.array(
            v.object({
              content: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('The Base64 encoded content of the attachment.'),
              ),
              content_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The attachment's content ID. This is used when the disposition is set to `“inline”` and the attachment is an image, allowing the file to be displayed within the body of your email.",
                  ),
                ),
              ),
              disposition: v.pipe(
                v.optional(v.picklist(['inline', 'attachment']), 'attachment'),
                v.description(
                  "The attachment's content-disposition, specifying how you would like the attachment to be displayed. For example, `“inline”` results in the attached file are displayed automatically within the message while `“attachment”` results in the attached file require some action to be taken before it is displayed, such as opening or downloading the file.",
                ),
              ),
              filename: v.pipe(v.string(), v.description("The attachment's filename.")),
              type: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description(
                    'The MIME type of the content you are attaching (e.g., `“text/plain”` or `“text/html”`).',
                  ),
                ),
              ),
            }),
          ),
          v.description(
            'An array of objects where you can specify any attachments you want to include.',
          ),
        ),
      ),
      batch_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An ID representing a batch of emails to be sent at the same time. Including a `batch_id` in your request allows you include this email in that batch. It also enables you to cancel or pause the delivery of that batch. For more information, see the [Cancel Scheduled Sends API](https://sendgrid.com/docs/api-reference/).',
          ),
        ),
      ),
      categories: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'An array of category names for this message. Each category name may not exceed 255 characters. ',
          ),
        ),
      ),
      content: v.pipe(
        v.array(
          v.object({
            type: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description(
                'The MIME type of the content you are including in your email (e.g., `“text/plain”` or `“text/html”`).',
              ),
            ),
            value: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description(
                'The actual content of the specified MIME type that you are including in your email.',
              ),
            ),
          }),
        ),
        v.description(
          'An array where you can specify the content of your email. You can include multiple [MIME types](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of content, but you must specify at least one MIME type. To include more than one MIME type, add another object to the array containing the `type` and `value` parameters.',
        ),
      ),
      custom_args: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Values that are specific to the entire send that will be carried along with the email and its activity data.  Key/value pairs must be strings. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This parameter is overridden by `custom_args` set at the personalizations level. Total `custom_args` size may not exceed 10,000 bytes.',
          ),
        ),
      ),
      from: FromEmailObjectSchema,
      headers: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'An object containing key/value pairs of header names and the value to substitute for them. The key/value pairs must be strings. You must ensure these are properly encoded if they contain unicode characters. These headers cannot be one of the reserved headers.',
          ),
        ),
      ),
      ip_pool_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The IP Pool that you would like to send this email from.'),
        ),
      ),
      mail_settings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              bypass_bounce_management: v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Indicates if this setting is enabled.'),
                    ),
                  }),
                ),
                v.description(
                  'Allows you to bypass the bounce list to ensure that the email is delivered to recipients. Spam report and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                ),
              ),
              bypass_list_management: v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Indicates if this setting is enabled.'),
                    ),
                  }),
                ),
                v.description(
                  'Allows you to bypass all unsubscribe groups and suppressions to ensure that the email is delivered to every single recipient. This should only be used in emergencies when it is absolutely necessary that every recipient receives your email. This filter cannot be combined with any other bypass filters. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                ),
              ),
              bypass_spam_management: v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Indicates if this setting is enabled.'),
                    ),
                  }),
                ),
                v.description(
                  'Allows you to bypass the spam report list to ensure that the email is delivered to recipients. Bounce and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                ),
              ),
              bypass_unsubscribe_management: v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Indicates if this setting is enabled.'),
                    ),
                  }),
                ),
                v.description(
                  'Allows you to bypass the global unsubscribe list to ensure that the email is delivered to recipients. Bounce and spam report lists will still be checked; addresses on these other lists will not receive the message. This filter applies only to global unsubscribes and will not bypass group unsubscribes. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                ),
              ),
              footer: v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Indicates if this setting is enabled.'),
                    ),
                    html: v.pipe(v.string(), v.description('The HTML content of your footer.')),
                    text: v.pipe(
                      v.string(),
                      v.description('The plain text content of your footer.'),
                    ),
                  }),
                ),
                v.description('The default footer that you would like included on every email.'),
              ),
              sandbox_mode: v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Indicates if this setting is enabled.'),
                    ),
                  }),
                ),
                v.description(
                  'Sandbox Mode allows you to send a test email to ensure that your request body is valid and formatted correctly.',
                ),
              ),
            }),
          ),
          v.description(
            'A collection of different mail settings that you can use to specify how you would like this email to be handled.',
          ),
        ),
      ),
      personalizations: v.pipe(
        v.pipe(
          v.array(
            v.object({
              bcc: v.optional(
                v.pipe(
                  v.pipe(v.array(CcBccEmailObjectSchema), v.maxLength(1000)),
                  v.description(
                    "An array of recipients who will receive a blind carbon copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
                  ),
                ),
              ),
              cc: v.optional(
                v.pipe(
                  v.pipe(v.array(CcBccEmailObjectSchema), v.maxLength(1000)),
                  v.description(
                    "An array of recipients who will receive a copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
                  ),
                ),
              ),
              custom_args: v.optional(
                v.pipe(
                  v.object({}),
                  v.description(
                    'Values that are specific to this personalization that will be carried along with the email and its activity data. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This field may not exceed 10,000 bytes.',
                  ),
                ),
              ),
              dynamic_template_data: v.optional(
                v.pipe(
                  v.object({}),
                  v.description(
                    'Dynamic template data is available using Handlebars syntax in Dynamic Transactional Templates. This field should be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "variable_name":"value to insert".',
                  ),
                ),
              ),
              from: v.optional(FromEmailObjectSchema),
              headers: v.optional(
                v.pipe(
                  v.object({}),
                  v.description(
                    'A collection of JSON key/value pairs allowing you to specify handling instructions for your email. You may not overwrite the following headers: `x-sg-id`, `x-sg-eid`, `received`, `dkim-signature`, `Content-Type`, `Content-Transfer-Encoding`, `To`, `From`, `Subject`, `Reply-To`, `CC`, `BCC`',
                  ),
                ),
              ),
              send_at: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'A unix timestamp allowing you to specify when your email should be delivered. Scheduling delivery more than 72 hours in advance is forbidden.',
                  ),
                ),
              ),
              subject: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description(
                    'The subject of your email. See character length requirements according to [RFC 2822](http://stackoverflow.com/questions/1592291/what-is-the-email-subject-length-limit#answer-1592310).',
                  ),
                ),
              ),
              substitutions: v.optional(
                v.pipe(
                  v.object({}),
                  v.description(
                    'Substitutions allow you to insert data without using Dynamic Transactional Templates. This field should **not** be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "substitution_tag":"value to substitute". The key/value pairs must be strings. These substitutions will apply to the text and html content of the body of your email, in addition to the `subject` and `reply-to` parameters. The total collective size of your substitutions may not exceed 10,000 bytes per personalization object.',
                  ),
                ),
              ),
              to: ToEmailArraySchema,
            }),
          ),
          v.maxLength(1000),
        ),
        v.description(
          'An array of messages and their metadata. Each object within personalizations can be thought of as an envelope - it defines who should receive an individual message and how that message should be handled. See our [Personalizations documentation](https://sendgrid.com/docs/for-developers/sending-email/personalizations/) for examples.',
        ),
      ),
      reply_to: v.optional(ReplyToEmailObjectSchema),
      reply_to_list: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('The email address where any replies or bounces will be returned.'),
                ),
                name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'A name or title associated with the `reply_to_list` email address.',
                    ),
                  ),
                ),
              }),
            ),
            v.maxLength(1000),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            "An array of recipients who will receive replies and/or bounces. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name. You can either choose to use “reply_to” field or “reply_to_list” but not both.",
          ),
        ),
      ),
      send_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "A unix timestamp allowing you to specify when you want your email to be delivered. This may be overridden by the `send_at` parameter set at the personalizations level. Delivery cannot be scheduled more than 72 hours in advance. If you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid peak times — for example, scheduling at 10:53 — can result in lower deferral rates due to the reduced traffic during off-peak times.",
          ),
        ),
      ),
      subject: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          "The global or 'message level' subject of your email. This may be overridden by subject lines set in personalizations.",
        ),
      ),
      template_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An email template ID. A template that contains a subject and content — either text or html — will override any subject and content values specified at the personalizations or message level.',
          ),
        ),
      ),
      tracking_settings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              click_tracking: v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Indicates if this setting is enabled.'),
                    ),
                    enable_text: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates if this setting should be included in the `text/plain` portion of your email.',
                      ),
                    ),
                  }),
                ),
                v.description('Allows you to track if a recipient clicked a link in your email.'),
              ),
              ganalytics: v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Indicates if this setting is enabled.'),
                    ),
                    utm_campaign: v.pipe(v.string(), v.description('The name of the campaign.')),
                    utm_content: v.pipe(
                      v.string(),
                      v.description('Used to differentiate your campaign from advertisements.'),
                    ),
                    utm_medium: v.pipe(
                      v.string(),
                      v.description('Name of the marketing medium. (e.g. Email)'),
                    ),
                    utm_source: v.pipe(
                      v.string(),
                      v.description(
                        'Name of the referrer source. (e.g. Google, SomeDomain.com, or Marketing Email)',
                      ),
                    ),
                    utm_term: v.pipe(
                      v.string(),
                      v.description('Used to identify any paid keywords.'),
                    ),
                  }),
                ),
                v.description('Allows you to enable tracking provided by Google Analytics.'),
              ),
              open_tracking: v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Indicates if this setting is enabled.'),
                    ),
                    substitution_tag: v.pipe(
                      v.string(),
                      v.description(
                        'Allows you to specify a substitution tag that you can insert in the body of your email at a location that you desire. This tag will be replaced by the open tracking pixel.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Allows you to track if the email was opened by including a single pixel image in the body of the content. When the pixel is loaded, Twilio SendGrid can log that the email was opened.',
                ),
              ),
              subscription_tracking: v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Indicates if this setting is enabled.'),
                    ),
                    html: v.pipe(
                      v.string(),
                      v.description(
                        'HTML to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
                      ),
                    ),
                    substitution_tag: v.pipe(
                      v.string(),
                      v.description(
                        'A tag that will be replaced with the unsubscribe URL. for example: `[unsubscribe_url]`. If this parameter is used, it will override both the `text` and `html` parameters. The URL of the link will be placed at the substitution tag’s location with no additional formatting.',
                      ),
                    ),
                    text: v.pipe(
                      v.string(),
                      v.description(
                        'Text to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Allows you to insert a subscription management link at the bottom of the text and HTML bodies of your email. If you would like to specify the location of the link within your email, you may use the `substitution_tag`.',
                ),
              ),
            }),
          ),
          v.description(
            'Settings to determine how you would like to track the metrics of how your recipients interact with your email.',
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          asm: { group_id: 12345, groups_to_display: [12345] },
          attachments: [
            {
              content:
                'PCFET0NUWVBFIGh0bWw+CjxodG1sIGxhbmc9ImVuIj4KCiAgICA8aGVhZD4KICAgICAgICA8bWV0YSBjaGFyc2V0PSJVVEYtOCI+CiAgICAgICAgPG1ldGEgaHR0cC1lcXVpdj0iWC1VQS1Db21wYXRpYmxlIiBjb250ZW50PSJJRT1lZGdlIj4KICAgICAgICA8bWV0YSBuYW1lPSJ2aWV3cG9ydCIgY29udGVudD0id2lkdGg9ZGV2aWNlLXdpZHRoLCBpbml0aWFsLXNjYWxlPTEuMCI+CiAgICAgICAgPHRpdGxlPkRvY3VtZW50PC90aXRsZT4KICAgIDwvaGVhZD4KCiAgICA8Ym9keT4KCiAgICA8L2JvZHk+Cgo8L2h0bWw+Cg==',
              disposition: 'attachment',
              filename: 'index.html',
              type: 'text/html',
            },
          ],
          batch_id: 'AsdFgHjklQweRTYuIopzXcVBNm0aSDfGHjklmZcVbNMqWert1znmOP2asDFjkl',
          categories: ['cake', 'pie', 'baking'],
          content: [
            {
              type: 'text/html',
              value:
                '<p>Hello from Twilio SendGrid!</p><p>Sending with the email service trusted by developers and marketers for <strong>time-savings</strong>, <strong>scalability</strong>, and <strong>delivery expertise</strong>.</p><p>%open-track%</p>',
            },
          ],
          from: { email: 'orders@example.com', name: 'Example Order Confirmation' },
          ip_pool_name: 'transactional email',
          mail_settings: {
            bypass_list_management: { enable: false },
            footer: { enable: false },
            sandbox_mode: { enable: false },
          },
          personalizations: [
            {
              bcc: [{ email: 'james_doe@example.com', name: 'Jim Doe' }],
              cc: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }],
              to: [
                { email: 'john_doe@example.com', name: 'John Doe' },
                { email: 'julia_doe@example.com', name: 'Julia Doe' },
              ],
            },
            {
              bcc: [{ email: 'jordan_doe@example.com', name: 'Jordan Doe' }],
              from: { email: 'sales@example.com', name: 'Example Sales Team' },
              to: [{ email: 'janice_doe@example.com', name: 'Janice Doe' }],
            },
          ],
          reply_to: {
            email: 'customer_service@example.com',
            name: 'Example Customer Service Team',
          },
          send_at: 1617260400,
          subject: 'Your Example Order Confirmation',
          tracking_settings: {
            click_tracking: { enable: true, enable_text: false },
            open_tracking: { enable: true, substitution_tag: '%open-track%' },
            subscription_tracking: { enable: false },
          },
        },
      ],
    }),
  ),
})

export const getMailSettingsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    result: v.pipe(
      v.array(
        v.object({
          description: v.pipe(v.string(), v.description('A description of the mail setting.')),
          enabled: v.pipe(
            v.boolean(),
            v.description('Indicates if this mail setting is currently enabled.'),
          ),
          name: v.pipe(v.string(), v.description('The name of the mail setting.')),
          title: v.pipe(v.string(), v.description('The title of the mail setting.')),
        }),
      ),
      v.description('The list of all mail settings.'),
    ),
  }),
})

export const getMailSettingsAddressWhitelistHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: MailSettingsAddressWhitelabelSchema,
})

export const patchMailSettingsAddressWhitelistHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description('Indicates if your email address whitelist is enabled.'),
        ),
        list: v.pipe(
          v.array(v.string()),
          v.description(
            'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }] }),
  ),
  response: MailSettingsAddressWhitelabelSchema,
})

export const getMailSettingsBouncePurgeHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: MailSettingsBouncePurgeSchema,
})

export const patchMailSettingsBouncePurgeHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: MailSettingsBouncePurgeSchema,
  response: MailSettingsBouncePurgeSchema,
})

export const getMailSettingsFooterHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: MailSettingsFooterSchema,
})

export const patchMailSettingsFooterHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: MailSettingsFooterSchema,
  response: MailSettingsFooterSchema,
})

export const getMailSettingsForwardBounceHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: MailSettingsForwardBounceSchema,
})

export const patchMailSettingsForwardBounceHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: MailSettingsForwardBounceSchema,
  response: MailSettingsForwardBounceSchema,
})

export const getMailSettingsForwardSpamHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: MailSettingsForwardSpamSchema,
})

export const patchMailSettingsForwardSpamHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: MailSettingsForwardSpamSchema,
  response: MailSettingsForwardSpamSchema,
})

export const getMailSettingsTemplateHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: MailSettingsTemplateSchema,
})

export const patchMailSettingsTemplateHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description('Indicates if you want to enable the legacy email template mail setting.'),
        ),
        html_content: v.pipe(
          v.string(),
          v.description('The new HTML content for your legacy email template.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ enabled: true, html_content: '<% body %>' }] }),
  ),
  response: v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Indicates if the legacy email template mail setting is enabled.'),
    ),
    html_content: v.pipe(
      v.string(),
      v.description('The HTML content of your legacy email template.'),
    ),
  }),
})

export const getMailboxProvidersStatsHandler = defineHandler({
  query: v.object({
    mailbox_providers: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
    start_date: v.string(),
    end_date: v.optional(v.string()),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(
    v.partial(
      v.object({
        date: v.pipe(v.string(), v.description('The date that the statistics were gathered.')),
        stats: v.pipe(
          v.array(
            v.partial(
              v.object({
                metrics: AdvancedStatsMailboxProviderSchema,
                name: v.pipe(v.string(), v.description('The name of the specific segmentation.')),
                type: v.pipe(v.string(), v.description('The type of segmentation.')),
              }),
            ),
          ),
          v.description('The list of statistics.'),
        ),
      }),
    ),
  ),
})

export const getMarketingContactsHandler = defineHandler({
  response: v.partial(
    v.object({
      _metadata: SelfmetadataSchema,
      contact_count: v.pipe(v.number(), v.integer()),
      result: v.array(ContactDetails3Schema),
    }),
  ),
})

export const putMarketingContactsHandler = defineHandler({
  json: v.object({
    contacts: v.pipe(
      v.pipe(v.array(ContactRequestSchema), v.minLength(1), v.maxLength(30000)),
      v.description(
        'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
      ),
    ),
    list_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('An array of List ID strings that this contact will be added to.'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      job_id: v.pipe(
        v.string(),
        v.description(
          'Indicates that the contacts are queued for processing. Check the job status with the "Import Contacts Status" endpoint.',
        ),
      ),
    }),
  ),
})

export const deleteMarketingContactsHandler = defineHandler({
  query: v.partial(v.object({ delete_all_contacts: v.string(), ids: v.string() })),
  response: v.pipe(
    v.object({ job_id: v.pipe(v.object({}), v.description('The deletion job ID.')) }),
    v.description('The deletion job has been accepted and is being processed.'),
  ),
})

export const postMarketingContactsBatchHandler = defineHandler({
  json: v.pipe(
    v.object({ ids: v.pipe(v.array(v.string()), v.maxLength(100)) }),
    v.description('Array of IDs'),
    v.metadata({ examples: [{ ids: ['1234', '1235'] }] }),
  ),
  response: v.partial(v.object({ result: v.array(ContactDetails3Schema) })),
})

export const getMarketingContactsCountHandler = defineHandler({
  response: v.object({
    billable_breakdown: v.optional(
      v.pipe(
        v.partial(
          v.object({
            breakdown: v.pipe(
              v.object({}),
              v.description(
                "A map of each subuser's billable contact usage. Each key is the subuser's ID and each value is the usage thus far this month.",
              ),
            ),
            total: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("The sum of all the subuser's billable contacts"),
            ),
          }),
        ),
        v.description(
          '`billable_breakdown` will only appear to the parent user in an account with subusers.',
        ),
      ),
    ),
    billable_count: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      v.description('The count of contacts this month for billing purposes.'),
    ),
    contact_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of contacts.'),
    ),
  }),
})

export const getMarketingContactsExportsHandler = defineHandler({
  response: v.partial(
    v.object({
      _metadata: v.partial(
        v.object({
          next: v.pipe(v.string(), v.description('Link to next page.')),
          prev: v.string(),
          self: v.pipe(v.string(), v.description('Link to this page.')),
        }),
      ),
      result: v.array(
        v.partial(
          v.object({
            _metadata: v.partial(
              v.object({ next: v.string(), prev: v.string(), self: v.string() }),
            ),
            completed_at: v.pipe(
              v.string(),
              v.description('This ISO8601 timestamp when the export was completed.'),
            ),
            created_at: v.pipe(
              v.string(),
              v.description('This ISO8601 timestamp when the export was created.'),
            ),
            expires_at: v.pipe(
              v.string(),
              v.description('This ISO8601 timestamp when the export expires.'),
            ),
            export_type: v.pipe(
              v.string(),
              v.description(
                'Allowed types: `contacts_export`, `list_export`, or `segment_export`.',
              ),
            ),
            id: v.pipe(v.string(), v.description('Export jobs ID.')),
            lists: v.array(v.partial(v.object({ ID: v.string(), Name: v.string() }))),
            segments: v.array(v.partial(v.object({ ID: v.string(), Name: v.string() }))),
            status: v.pipe(
              v.string(),
              v.description('Allowed values: `pending`, `ready`, or `failure`.'),
            ),
            urls: v.pipe(
              v.array(v.string()),
              v.description(
                'One or more download URLs for the contact file(s) if the status is `ready`.',
              ),
            ),
            user_id: v.pipe(v.string(), v.description('User ID.')),
          }),
        ),
      ),
    }),
  ),
})

export const postMarketingContactsExportsHandler = defineHandler({
  json: v.object({
    file_type: v.pipe(
      v.optional(v.picklist(['csv', 'json']), 'csv'),
      v.description('File type for export file. Choose from `json` or `csv`.'),
    ),
    list_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('IDs of the contact lists you want to export.'),
      ),
    ),
    max_file_size: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 5000),
      v.description(
        'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
      ),
    ),
    notifications: v.optional(v.partial(v.object({ email: v.boolean() }))),
    segment_ids: v.optional(
      v.pipe(v.array(v.string()), v.description('IDs of the contact segments you want to export.')),
    ),
  }),
  response: v.object({
    _metadata: MetadataSchema,
    id: v.optional(v.pipe(v.string(), v.description('The ID of the export job.'))),
  }),
})

export const getMarketingContactsExportsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ContactExportSchema,
})

export const putMarketingContactsImportsHandler = defineHandler({
  json: v.object({
    field_mappings: v.pipe(
      v.pipe(v.array(v.union([v.string(), v.nullable(v.any())])), v.minLength(1)),
      v.description('Import file header to reserved/custom field mapping.'),
    ),
    file_type: v.pipe(v.literal('csv'), v.description('Upload file type.')),
    list_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('All contacts will be added to each of the specified lists.'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      job_id: v.pipe(v.string(), v.description('The ID of the import job.')),
      upload_headers: v.pipe(
        v.array(v.object({ header: v.string(), value: v.string() })),
        v.description('A list of headers that must be included in PUT request.'),
      ),
      upload_uri: v.pipe(v.string(), v.description('The URI to PUT the upload file to.')),
    }),
  ),
})

export const getMarketingContactsImportsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ContactImportSchema,
})

export const postMarketingContactsSearchHandler = defineHandler({
  json: v.pipe(
    v.object({ query: v.string() }),
    v.metadata({
      examples: [
        {
          query:
            "email LIKE 'ENTER_COMPLETE_OR_PARTIAL_EMAIL_ADDRESS_HERE%' AND CONTAINS(list_ids, 'YOUR_LIST_IDs')",
        },
      ],
    }),
  ),
  response: v.object({
    _metadata: v.optional(SelfmetadataSchema),
    contact_count: v.pipe(v.number(), v.description('The total number of contacts matched.')),
    result: v.optional(v.array(ContactDetails3Schema)),
  }),
})

export const postMarketingContactsSearchEmailsHandler = defineHandler({
  json: v.pipe(
    v.object({
      emails: v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(100))),
        v.description(
          'One or more primary emails and/or alternate emails to search through your contacts for.',
        ),
      ),
    }),
    v.description(''),
    v.metadata({
      examples: [
        { emails: ['jane_doe@example.com', 'john_doe@example.com', 'joann_doe@example.com'] },
      ],
    }),
  ),
  response: v.partial(v.object({ result: v.partial(v.strictObject({})) })),
})

export const getMarketingContactsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ContactDetails3Schema,
})

export const getMarketingFieldDefinitionsHandler = defineHandler({
  response: v.pipe(
    v.looseObject({
      _metadata: v.optional(MetadataSchema),
      custom_fields: v.array(CustomFieldDefinitionsResponseSchema),
      reserved_fields: ReservedFieldDefinitionsResponseSchema,
    }),
    v.check((input) => Object.keys(input).length >= 0),
    v.check((input) => Object.keys(input).length <= 120),
  ),
})

export const postMarketingFieldDefinitionsHandler = defineHandler({
  json: v.pipe(
    v.object({
      field_type: v.picklist(['Text', 'Number', 'Date']),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    }),
    v.metadata({ examples: [{ field_type: 'Text', name: 'custom_field_name' }] }),
  ),
  response: v.intersect([
    CustomFieldDefinitionsResponseSchema,
    v.partial(v.object({ _metadata: MetadataSchema })),
  ]),
})

export const deleteMarketingFieldDefinitionsCustomFieldIdHandler = defineHandler({
  param: v.object({ custom_field_id: v.string() }),
})

export const patchMarketingFieldDefinitionsCustomFieldIdHandler = defineHandler({
  param: v.object({ custom_field_id: v.string() }),
  json: v.pipe(
    v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    v.metadata({ examples: [{ name: 'new_custom_field_name' }] }),
  ),
  response: v.intersect([
    CustomFieldDefinitionsResponseSchema,
    v.partial(v.object({ _metadata: MetadataSchema })),
  ]),
})

export const getMarketingListsHandler = defineHandler({
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    page_token: v.optional(v.string()),
  }),
  response: v.partial(v.object({ _metadata: MetadataSchema, result: v.array(ListSchema) })),
})

export const postMarketingListsHandler = defineHandler({
  json: v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('Your name for your list'),
      ),
    }),
    v.metadata({ examples: [{ name: 'list-name' }] }),
  ),
  response: ListSchema,
})

export const getMarketingListsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    contact_sample: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(v.object({ contact_sample: ContactDetails2Schema })),
  ]),
})

export const deleteMarketingListsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    delete_contacts: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.union([
    v.pipe(
      v.partial(v.object({ job_id: v.pipe(v.string(), v.description('job_id of the async job')) })),
      v.description('The delete has been accepted and is processing.'),
    ),
    v.pipe(v.string(), v.description('The delete has been processed. ')),
  ]),
})

export const patchMarketingListsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(v.object({ name: v.pipe(v.string(), v.description('Your name for your list.')) })),
    v.metadata({ examples: [{ name: 'updated-list-name' }] }),
  ),
  response: ListSchema,
})

export const deleteMarketingListsIdContactsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ contact_ids: v.pipe(v.string(), v.minCodePoints(1)) }),
  response: v.pipe(
    v.partial(v.object({ job_id: v.pipe(v.string(), v.description('job_id of the async job')) })),
    v.description('The removal is accepted and processing.'),
  ),
})

export const getMarketingListsIdContactsCountHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.partial(
    v.object({
      billable_count: v.pipe(v.number(), v.integer()),
      contact_count: v.pipe(v.number(), v.integer()),
    }),
  ),
})

export const getMarketingSegmentsHandler = defineHandler({
  query: v.object({
    parent_list_ids: v.optional(v.string()),
    no_parent_list_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.object({
    results: v.pipe(
      v.array(SegmentSummarySchema),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
})

export const postMarketingSegmentsHandler = defineHandler({
  json: v.intersect([
    SegmentWriteV2Schema,
    v.partial(
      v.object({
        parent_list_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.codePoints(36),
          ),
          v.description(
            'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
          ),
        ),
      }),
    ),
  ]),
  response: FullSegmentSchema,
})

export const getMarketingSegments20Handler = defineHandler({
  query: v.object({
    parent_list_ids: v.optional(v.string()),
    no_parent_list_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: AllSegmentsResponseSchema,
})

export const postMarketingSegments20Handler = defineHandler({
  json: SegmentWriteV2Schema,
  response: SegmentResponseSchema,
})

export const getMarketingSegments20SegmentIdHandler = defineHandler({
  param: v.object({ segment_id: v.string() }),
  query: v.partial(
    v.object({
      contacts_sample: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SegmentResponseSchema,
})

export const deleteMarketingSegments20SegmentIdHandler = defineHandler({
  param: v.object({ segment_id: v.string() }),
})

export const patchMarketingSegments20SegmentIdHandler = defineHandler({
  param: v.object({ segment_id: v.string() }),
  json: SegmentUpdateSchema,
  response: SegmentResponseSchema,
})

export const postMarketingSegmentsDeleteHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        ids: v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          ids: [
            'a14dcc63-d651-4c57-9826-4a3705f5c78d',
            'f3de551e-dc5c-4d42-bd08-c7f87f87f0e8',
            '1b8107b5-adf4-401c-8865-fa84ba178fb9',
            'd7900715-c904-4728-acff-9ab79627579e',
            '16641f5b-cfa3-41b9-9626-244488ee85b1',
          ],
        },
      ],
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        errors: v.array(
          v.partial(
            v.object({
              error: v.pipe(
                v.string(),
                v.description(
                  'error message that indicates why segment cannot be deleted ("in-use", "segment not found", "invalid uuid")',
                ),
              ),
              id: v.pipe(v.string(), v.description('Segment ID')),
              resources: v.pipe(
                v.partial(
                  v.object({
                    ids: v.pipe(v.array(v.string()), v.description('the resource ids')),
                    type: v.pipe(
                      v.string(),
                      v.description('the type of resource in use (e.g., "automation")'),
                    ),
                  }),
                ),
                v.description('resources in which segment is being used'),
              ),
            }),
          ),
        ),
      }),
    ),
    v.object({}),
  ]),
})

export const getMarketingSegmentsSegmentIdHandler = defineHandler({
  param: v.object({
    segment_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      query_json: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: FullSegmentSchema,
})

export const deleteMarketingSegmentsSegmentIdHandler = defineHandler({
  param: v.object({
    segment_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.codePoints(36),
    ),
  }),
  response: v.object({}),
})

export const patchMarketingSegmentsSegmentIdHandler = defineHandler({
  param: v.object({
    segment_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.codePoints(36),
    ),
  }),
  json: SegmentWriteV2Schema,
  response: FullSegmentSchema,
})

export const postMarketingSendersHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      address: v.pipe(v.string(), v.description('The physical address of the sender identity.')),
      address_2: v.optional(
        v.pipe(v.string(), v.description('Additional sender identity address information.')),
      ),
      city: v.pipe(v.string(), v.description('The city of the sender identity.')),
      country: v.pipe(v.string(), v.description('The country of the sender identity.')),
      from: v.object({
        email: v.pipe(
          v.string(),
          v.description('This is where the email will appear to originate from for your recipient'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'This is the name appended to the from email field. IE - Your name or company name.',
          ),
        ),
      }),
      nickname: v.pipe(
        v.string(),
        v.description('A nickname for the sender identity. Not used for sending.'),
      ),
      reply_to: v.optional(
        v.object({
          email: v.pipe(
            v.string(),
            v.description('This is the email that your recipient will reply to.'),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'This is the name appended to the reply to email field. IE - Your name or company name.',
              ),
            ),
          ),
        }),
      ),
      state: v.optional(v.pipe(v.string(), v.description('The state of the sender identity.'))),
      zip: v.optional(v.pipe(v.string(), v.description('The zipcode of the sender identity.'))),
    }),
    v.metadata({
      examples: [
        {
          address: '1234 Fake St.',
          address_2: '',
          city: 'San Francisco',
          country: 'United States',
          from: { email: 'orders@example.com', name: 'Example Orders' },
          nickname: 'Example Orders',
          reply_to: { email: 'support@example.com', name: 'Example Support' },
          state: 'CA',
          zip: '94105',
        },
      ],
    }),
  ),
  response: SenderIDSchema,
})

export const getMarketingSinglesendsHandler = defineHandler({
  query: v.partial(
    v.object({
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_token: v.string(),
    }),
  ),
  response: v.partial(
    v.object({ _metadata: MetadataSchema, result: v.array(SinglesendResponseShortSchema) }),
  ),
})

export const postMarketingSinglesendsHandler = defineHandler({
  json: SinglesendRequestSchema,
  response: SinglesendResponseSchema,
})

export const deleteMarketingSinglesendsHandler = defineHandler({
  query: v.partial(
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(50),
      ),
    }),
  ),
})

export const getMarketingSinglesendsCategoriesHandler = defineHandler({
  response: v.partial(
    v.object({
      categories: v.pipe(
        v.pipe(
          v.array(v.string()),
          v.maxLength(1000),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'list of latest one thousand unique categories associated with all Single Sends in ascending order',
        ),
      ),
    }),
  ),
})

export const postMarketingSinglesendsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_token: v.string(),
    }),
  ),
  json: SinglesendSearchSchema,
  response: v.partial(
    v.object({ _metadata: MetadataSchema, result: v.array(SinglesendResponseShortSchema) }),
  ),
})

export const getMarketingSinglesendsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SinglesendResponseSchema,
})

export const postMarketingSinglesendsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
        ),
      ),
    }),
  ),
  response: SinglesendResponseSchema,
})

export const deleteMarketingSinglesendsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchMarketingSinglesendsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SinglesendRequestSchema,
  response: SinglesendResponseSchema,
})

export const putMarketingSinglesendsIdScheduleHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.object({
      send_at: v.pipe(
        v.literal('now'),
        v.description(
          'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
        ),
      ),
    }),
    v.metadata({ examples: [{ send_at: '3752-01-28T23:21:52.575Z' }] }),
  ),
  response: v.partial(
    v.object({
      send_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(''),
      ),
      status: v.literal('scheduled'),
    }),
  ),
})

export const deleteMarketingSinglesendsIdScheduleHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SinglesendScheduleSchema,
})

export const getMarketingStatsAutomationsHandler = defineHandler({
  query: v.object({
    automation_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(25),
      ),
    ),
    page_size: v.pipe(
      v.optional(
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
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    page_token: v.optional(v.string()),
  }),
  response: AutomationsResponseSchema,
})

export const getMarketingStatsAutomationsExportHandler = defineHandler({
  query: v.object({
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(50),
      ),
    ),
    timezone: v.optional(v.string(), 'UTC'),
  }),
  response: v.pipe(v.string(), v.description('CSV data')),
})

export const getMarketingStatsAutomationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    group_by: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('step_id')),
      ),
    ),
    step_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    aggregated_by: v.optional(v.picklist(['day', 'total']), 'total'),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      '',
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      '',
    ),
    timezone: v.optional(v.string(), 'UTC'),
    page_size: v.pipe(
      v.optional(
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
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    page_token: v.optional(v.string()),
  }),
  response: AutomationsResponseSchema,
})

export const getMarketingStatsAutomationsIdLinksHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    group_by: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('step_id')),
      ),
    ),
    step_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    page_size: v.pipe(
      v.optional(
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
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    page_token: v.optional(v.string()),
  }),
  response: AutomationsLinkStatsResponseSchema,
})

export const getMarketingStatsSinglesendsHandler = defineHandler({
  query: v.object({
    singlesend_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(25),
      ),
    ),
    page_size: v.pipe(
      v.optional(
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
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    page_token: v.optional(v.string()),
  }),
  response: SinglesendsResponseSchema,
})

export const getMarketingStatsSinglesendsExportHandler = defineHandler({
  query: v.object({
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(50),
      ),
    ),
    timezone: v.optional(v.string(), 'UTC'),
  }),
  response: v.pipe(v.string(), v.description('CSV data')),
})

export const getMarketingStatsSinglesendsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    aggregated_by: v.optional(v.picklist(['day', 'total']), 'total'),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      '',
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      '',
    ),
    timezone: v.optional(v.string(), 'UTC'),
    page_size: v.pipe(
      v.optional(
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
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    page_token: v.optional(v.string()),
    group_by: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ab_variation', 'ab_phase'])),
      ),
    ),
  }),
  response: SinglesendsResponseSchema,
})

export const getMarketingStatsSinglesendsIdLinksHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    page_size: v.pipe(
      v.optional(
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
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    page_token: v.optional(v.string()),
    group_by: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ab_variation', 'ab_phase'])),
      ),
    ),
    ab_variation_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    ab_phase_id: v.optional(v.picklist(['test', 'send'])),
  }),
  response: SinglesendsLinkStatsResponseSchema,
})

export const postMarketingTestSendEmailHandler = defineHandler({
  json: v.pipe(
    v.object({
      custom_unsubscribe_url: v.optional(
        v.pipe(v.string(), v.description('A custom unsubscribe URL.')),
      ),
      emails: v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.email())),
          v.minLength(1),
          v.maxLength(10),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('An array of email addresses you want to send the test message to.'),
      ),
      from_address: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('You can either specify this address or specify a verified sender ID.'),
        ),
      ),
      sender_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
          ),
        ),
      ),
      suppression_group_id: v.optional(v.pipe(v.number(), v.integer())),
      template_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
        ),
      ),
      version_id_override: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          custom_unsubscribe_url: 'https://example.com/unsubscribe',
          emails: ['janedoe@example.com', 'tiramisu@example.com', 'bundt@example.com'],
          sender_id: 6060664,
          suppression_group_id: 21865513,
          template_id: 'f8f77db8-b9fa-4b3c-9ee8-de3d582016b8',
          version_id_override: '7734f757-8eb8-4d22-b7f0-779a72f32986',
        },
      ],
    }),
  ),
  response: v.object({}),
})

export const getMessagesHandler = defineHandler({
  query: v.object({
    query: v.string(),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  header: v.object({
    'x-query-id': v.optional(v.string()),
    'x-cursor': v.optional(v.string()),
    authorization: v.optional(v.string(), 'Bearer <<YOUR_API_KEY_HERE>>'),
  }),
  response: v.partial(
    v.object({
      messages: v.array(
        v.pipe(
          v.intersect([
            EmailActivityResponseCommonFieldsSchema,
            v.partial(
              v.object({
                clicks_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of times links in the message were clicked.'),
                ),
                last_event_time: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('A timestamp of the last event received for the specific message.'),
                ),
                opens_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of times the message was opened.'),
                ),
              }),
            ),
          ]),
          v.metadata({
            examples: [
              {
                clicks_count: 2,
                from_email: 'from@test.com',
                last_event_time: '2017-10-13T18:56:21Z',
                msg_id: 'abc123',
                opens_count: 1,
                status: 'processed',
                subject: 'anim Duis sint veniam',
                to_email: 'test@test.com',
              },
            ],
          }),
        ),
      ),
    }),
  ),
})

export const postMessagesDownloadHandler = defineHandler({
  query: v.partial(v.object({ query: v.string() })),
  header: v.object({ authorization: v.optional(v.string(), 'Bearer <<YOUR_API_KEY_HERE>>') }),
  response: v.partial(v.object({ message: v.string(), status: v.literal('pending') })),
})

export const getMessagesDownloadDownloadUuidHandler = defineHandler({
  param: v.object({
    download_uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ authorization: v.optional(v.string(), 'Bearer <<YOUR_API_KEY_HERE>>') }),
  response: v.object({
    csv: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
        ),
        v.minCodePoints(5),
      ),
      v.description(
        'Returns the aws signed link to the csv file which mako UI should perform a get on to trigger the csv download for the user',
      ),
    ),
    presigned_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'A signed link that will allow you to download the CSV file requested by the Request a CSV endpoint.',
        ),
      ),
    ),
  }),
})

export const getMessagesMsgIdHandler = defineHandler({
  param: v.object({ msg_id: v.string() }),
  header: v.object({ authorization: v.optional(v.string(), 'Bearer <<YOUR_API_KEY_HERE>>') }),
  response: v.pipe(
    v.intersect([
      EmailActivityResponseCommonFieldsSchema,
      v.pipe(
        v.object({
          api_key_id: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9]+/), v.minCodePoints(3), v.maxCodePoints(50)),
            v.description(
              'The ID of the API Key used to authenticate the sending request for the message.',
            ),
          ),
          asm_group_id: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The unsubscribe group associated with this email.'),
          ),
          categories: v.pipe(
            v.array(v.string()),
            v.description('Categories users associated to the message'),
          ),
          events: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  attempt_num: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
                      v.description(
                        'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
                      ),
                    ),
                  ),
                  bounce_type: v.pipe(
                    v.picklist(['soft', 'hard']),
                    v.description('Use to distinguish between types of bounces'),
                  ),
                  event_name: v.pipe(
                    v.picklist([
                      'bounced',
                      'opened',
                      'clicked',
                      'processed',
                      'dropped',
                      'delivered',
                      'deferred',
                      'spam_report',
                      'unsubscribe',
                      'group_unsubscribe',
                      'group_resubscribe',
                    ]),
                    v.description('Name of event'),
                  ),
                  http_user_agent: v.pipe(
                    v.string(),
                    v.description('Client recipient used to click or open message'),
                  ),
                  mx_server: v.pipe(
                    v.string(),
                    v.description(
                      'The MX server that received the email. For example, mx.gmail.com',
                    ),
                  ),
                  processed: v.pipe(
                    v.string(),
                    v.description('The date when the event was processed'),
                  ),
                  reason: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(1024)),
                      v.description(
                        'Explanation of what caused the message to be "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred.',
                      ),
                    ),
                  ),
                  url: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
                        ),
                      ),
                      v.description(
                        'Used with "clicked" event to indicate which url the user clicked.',
                      ),
                    ),
                  ),
                }),
                v.metadata({
                  examples: [
                    {
                      bounce_type: 'blocked',
                      event_name: 'bounced',
                      http_user_agent: 'in tempor ex dolore est',
                      mx_server: 'quis proident',
                      processed: '2017-10-13T18:56:21Z',
                      reason: 'some reason',
                      url: 'http://3LX,MU}N=B8\'d,K}>bEma{l~!ad%peIF}y>qHfLPWQ$l9b\\!6.1H?$Z9H"il-_gZD>/JPYsGqH4x4_3v090TCtnFalXGFiAdooDxgrDAYNXShUywSxwYr8gKeyc/4sal4VJ3IxEWsG74V5MYQ0mz27jhy7n5DHsUtApQ6zXHS13uO5vYBlJHpJRfuT6/F5nIpkHre2w3eTtN7M6pg9V5stjnnsavKkzQxyTv15CMSDLFwR_BTZwofhWpyBU7B9ypYL79vT97N3LDZyoaM/fNsOLPIqfGBer_Mx9_StergbQYANyOmOSjR6pZof01ky/ZcNDhpu3CkSl4MTtQ3NMCX780pOKQ5SYIPigyvz9IC9WtrCNcOkTxdOPdY0_4MJU4EuTTPmGvO/14KaJCDjIjgrbIqpzuUEL5mET0t2VeVlwvtnOnlHaBE8sic20ze2E0Xt3ETqXyzVJRjLDKh/LWkW8OVp_xkLBCCW7LQngRukKcOiWjMXeCEhYI9HoZ0RsMEWZC8KzRaHc4OI0uXPD4M9pav1LGrI/_0t_RnBnfnqGKsBJr0kdQi/Y6QN_aeawIqX5hDNIU3MF/wWKVWLS0ZFbDfK6KVv5oAid83EpwKoazAMA8MTfEXvHQLO7k7XYWX1Il3eGXL6/wCA96I1SOabzJkZHo2HsFpIC/VBk52Lnpp0xtDH/OCdlQ5e4PpxXQeklp70LPOndr7QKSYEQNUc48n36ixvTjhgpgO8wHsFFYqGcuBMHg9oaCARppQomiQDWYuVPVDynJHdsM1_gWl4/NSs8Y9PL7DrQXOu0UiFRRE0TUsvgqyUgJzlGjUnRziyYeROO75D0K_3aTtbGbCmhaxecos40a1w0PDCNkFp1W/iHwY7922drhsoM6ShwqqwGpAh5HLuU6Q5gqyckeai6YN7HCh9DdHPhhJcatgtMHZDKfQUBVt9ecUlDgiCFF_OnRX/GpzttcsL8E2FoXL9_eAWvSqjodROqx7MZCA/ORdnR/IssPCYP1kTHTIL5mZxv4UGEpyNjUzt4GdSJJTm0nztltWDYX8_Ezl2JvpLVnGVTJxobb4yQIJhe3n64khbOFyFLKHWEniIolm/AxpZQYmseWlVqrIz3YXU59XaSbTTrdCHNhvwF1ogXiiggN6TZ2B3QY_mBEtAp/SD0ONPVqEUkTNAFWTgnnlv6ZIMdMbTw5uZwtFRlB7qDvQouml9kujGmRu6k7zZMTOwWowRNtpboLUcL2NzkVgK6N1Zi2vq/Nt4NJvM5_l1dpIIbwJv_CIcZQZOqPtRWULa2iVxfmJJQaqgLQPwSHQH1zuRJMhraEsPjqVQRC0pZpSt/24VBDN8y31Ye/y_ekWxMdZCvr978C/WrdcTi29kxjJLyT9BII7BsgT5vLuI2l7ntqRAhAUWMs/h9JR0i8RbX5OfB46q41/TfmSdgi97bCR2HfgflyypXwKhRfKYU2MVpu2Dd90WQUlm7hZV8dSfGusuMj/nPMpRVWcbnvlAdsehJCPbLv6n4qdLSPeoMBo32acAGgu1BwBG8JsBgbH43yYi5X7UdGRWKqm_ZbqaDEKH3ncU/uA8EOJb41VfGho4LUeOi1IeYwVAhFEyO6YbteYZecEubrNFZrWWjZUqhzouzY95TeWU8E4StCXVPKlYPiFiwUSX20kG0lVtDbAy/7u4f4x0cYlFOvI1UN1qoOExmNxnxzQQFeM5exWfW2JrRXq5e0UdAJr4q2o9Y_0WaGfhL/nP6Ei06YajDKr11dK5H0LX/9CGTC37HFZeopyopzP_7fvGFkqIRoGTS48pLaIFz3gwpQNlWXUFCsd/PnRlsqJ3SBQSgp_AQe2cP6iBNy2bJI8lkxwY5YVDDdjxusuCcafdjfs2aUa/4tr_iMnNBnd27GxjQI28_JGJlfbOaajVJOxuPMT4ELpYCfPiFjdSbJyE0/gCwtj0rgDKSLWJnOPJ5TAJ935gCqeIsBhOhfcZX413GdilBZRRYEjCVKfOuWzHZ3GW/8yjyk5e_WMNv5F6xggl07w90DBwpx/Q/iWfncqMuSfoeFeqHQkDL9F5W19j1cGuAcyfIYMAXztHXpgTKh9vZcsLYC7LcgKr4FQj3JjEvtnDG2PjcMjGF/MnbCRCz22Ho410_vE9M1Hpq0wdk_i5DbZKNoSwlPgey9URkpuX146TcDdsx_VWDenCepY5HwMr9CPOY9hzUs/c5AWeUMXk/gvsI81Jkv5rHpEnNBUZXYzfqkwQfffhmrc/StLCtzRRlja8dpsEWdkzoKR9Kdxq1qAs5f0sdrGjVRLTT_s1Q2P59zhA/QmS4bubi64cYot3gSIgdNnkjA2GjCp1ETVa548_U9B6boTKDVmaKJlVIDvqL84RC3WI7Er/8opi2lZ48W83Ur47BRh38oOnI0agrCyZz8bp1w_gfVRlSO8PS0i/l_/qxq5xpLbhPkdxVoyZVsNAZchfnmkIHyIk5IK6EUDXdMR21y6OvKW50ZbooAtk9ymynBj4dAYMsd25RV7FE1I1vRTsiDw52/.E5WC0Ymo2zn.qelSbhzr-4laArYiWP.dwJB6qm_6rs0Rm5UXYaYtUNbh76_jJp_X1xQUCDSgbr2KOkDU0"Q/-4dV"Yk3QGg[(O86=Pf"e17K4\'r{)kicofHSXcMmP@>VF^`~4j4F*L/1]tD+Lw!WI!@]*OZm6C`M$u96}*O<U;_cZ84k.|nIqpAaeiroItOenDBL',
                    },
                  ],
                }),
              ),
            ),
            v.description('List of events related to email message'),
          ),
          originating_ip: v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('This is the IP of the user who sent the message.'),
          ),
          outbound_ip: v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('IP used to send to the remote Mail Transfer Agent.'),
          ),
          outbound_ip_type: v.pipe(
            v.picklist(['dedicated', 'shared']),
            v.description('Whether or not the outbound IP is dedicated vs shared'),
          ),
          teammate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^$|^[A-Za-z0-9]+/),
              v.minCodePoints(0),
              v.maxCodePoints(64),
            ),
            v.description("Teammate's username"),
          ),
          template_id: v.pipe(
            v.string(),
            v.description(
              'The ID associated with a Twilio SendGrid email template used to format the message.',
            ),
          ),
          unique_args: v.pipe(
            v.optional(v.string(), 'Null'),
            v.description('JSON hash of key-value pairs associated with the message.'),
          ),
        }),
        v.metadata({
          examples: [
            {
              api_key_id: 'sdfsdfsdf123',
              asm_group_id: 11376349,
              categories: ['hi', 'bye'],
              events: [
                {
                  event_name: 'bounced',
                  processed: 1492453589,
                  server_response: 'some error message',
                },
              ],
              from_email: 'jane_doe@example.com',
              msg_id: 'in aliquip id aliqua',
              originating_ip: '2.3.4.5',
              outbound_ip: '1.2.3.4',
              outbound_ip_type: 'dedicated',
              status: 'not delivered',
              subject: 'est incididunt adipisicing pariatur',
              teammate: '',
              template_id: '123e4567-e89b-12d3-a456-426655440000',
              to_email: 'send@test.com',
              unique_args: "{'key': 'value'}",
            },
          ],
        }),
      ),
    ]),
    v.metadata({
      examples: [
        {
          api_key_id: 'sdfsdfsdf123',
          asm_group_id: 11376349,
          categories: ['hi', 'bye'],
          events: [
            { event_name: 'bounced', processed: 1492453589, server_response: 'some error message' },
          ],
          from_email: 'test@test.com',
          msg_id: 'in aliquip id aliqua',
          originating_ip: '2.3.4.5',
          outbound_ip: '1.2.3.4',
          outbound_ip_type: 'dedicated',
          status: 'not delivered',
          subject: 'est incididunt adipisicing pariatur',
          teammate: '',
          template_id: '123e4567-e89b-12d3-a456-426655440000',
          to_email: 'send@test.com',
          unique_args: "{'key': 'value'}",
        },
      ],
    }),
  ),
})

export const getPartnerSettingsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      result: v.array(
        v.object({
          description: v.pipe(v.string(), v.description('A description of this partner setting.')),
          enabled: v.pipe(
            v.boolean(),
            v.description('Indicates if this partner setting has been enabled.'),
          ),
          name: v.pipe(v.string(), v.description('The name of the partner setting.')),
          title: v.pipe(v.string(), v.description('The title of the partner.')),
        }),
      ),
    }),
  ),
})

export const getPartnerSettingsNewRelicHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: PartnerSettingsNewRelicSchema,
})

export const patchPartnerSettingsNewRelicHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        enable_subuser_statistics: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
          ),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description('Indicates if this partner setting is enabled.'),
        ),
        license_key: v.pipe(
          v.string(),
          v.description('The license key for your New Relic account.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ enable_subuser_statistics: true, enabled: true, license_key: '' }] }),
  ),
  response: PartnerSettingsNewRelicSchema,
})

export const getScopesHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    scopes: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('The list of scopes for which this user has access.'),
    ),
  }),
})

export const getScopesRequestsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.array(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description("Teammate's email")),
        first_name: v.pipe(v.string(), v.description("Teammate's first name")),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Request ID')),
        last_name: v.pipe(v.string(), v.description("Teammate's last name")),
        scope_group_name: v.pipe(
          v.string(),
          v.description(
            'Name of group of scopes associated to page teammate is requesting access to',
          ),
        ),
        username: v.pipe(v.string(), v.description("Teammate's username")),
      }),
    ),
  ),
})

export const deleteScopesRequestsRequestIdHandler = defineHandler({
  param: v.object({ request_id: v.string() }),
})

export const patchScopesRequestsRequestIdApproveHandler = defineHandler({
  param: v.object({ request_id: v.string() }),
  response: v.partial(
    v.object({
      scope_group_name: v.pipe(
        v.string(),
        v.description('name of feature teammate will be given access to'),
      ),
    }),
  ),
})

export const getSendersHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({ result: v.array(SenderIDSchema) })),
})

export const postSendersHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.intersect([
      SenderIdRequestSchema,
      v.pipe(
        v.looseObject({
          from: v.optional(
            v.pipe(
              v.looseObject({}),
              v.check((input) => ['email'].every((key) => key in input)),
            ),
          ),
          reply_to: v.optional(
            v.pipe(
              v.looseObject({}),
              v.check((input) => ['email'].every((key) => key in input)),
            ),
          ),
        }),
        v.check((input) => ['nickname', 'address', 'city', 'country'].every((key) => key in input)),
      ),
    ]),
    v.metadata({
      examples: [
        {
          address: '123 Elm St.',
          address_2: 'Apt. 456',
          city: 'Denver',
          country: 'United States',
          from: { email: 'from@example.com', name: 'Example INC' },
          nickname: 'My Sender ID',
          reply_to: { email: 'replyto@example.com', name: 'Example INC' },
          state: 'Colorado',
          zip: '80202',
        },
      ],
    }),
  ),
  response: SenderIDSchema,
})

export const getSendersSenderIdHandler = defineHandler({
  param: v.object({
    sender_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: SenderIDSchema,
})

export const deleteSendersSenderIdHandler = defineHandler({
  param: v.object({
    sender_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({})),
})

export const patchSendersSenderIdHandler = defineHandler({
  param: v.object({
    sender_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: SenderIdRequestSchema,
  response: SenderIDSchema,
})

export const postSendersSenderIdResendVerificationHandler = defineHandler({
  param: v.object({
    sender_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({})),
})

export const postSsoCertificatesHandler = defineHandler({
  json: v.pipe(
    v.object({
      enabled: v.optional(
        v.pipe(v.boolean(), v.description('Indicates if the certificate is enabled.')),
      ),
      integration_id: v.pipe(
        v.string(),
        v.description(
          'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
        ),
      ),
      public_certificate: v.pipe(
        v.string(),
        v.description(
          'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
        ),
      ),
    }),
    v.description(''),
    v.metadata({
      examples: [
        {
          enabled: false,
          integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
          public_certificate: '<your x509 certificate>',
        },
      ],
    }),
  ),
  response: SsoCertificateBodySchema,
})

export const getSsoCertificatesCertIdHandler = defineHandler({
  param: v.object({ cert_id: v.string() }),
  response: SsoCertificateBodySchema,
})

export const deleteSsoCertificatesCertIdHandler = defineHandler({
  param: v.object({ cert_id: v.string() }),
  response: SsoCertificateBodySchema,
})

export const patchSsoCertificatesCertIdHandler = defineHandler({
  param: v.object({ cert_id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not the certificate is enabled.'),
        ),
        integration_id: v.pipe(
          v.string(),
          v.description('An ID that matches a certificate to a specific IdP integration.'),
        ),
        public_certificate: v.pipe(
          v.string(),
          v.description(
            'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          enabled: false,
          intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
          public_certificate: '<your x509 certificate>',
        },
      ],
    }),
  ),
})

export const getSsoIntegrationsHandler = defineHandler({
  query: v.partial(
    v.object({
      si: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(SsoIntegrationSchema),
})

export const postSsoIntegrationsHandler = defineHandler({
  json: CreateIntegrationRequestSchema,
  response: SsoIntegrationSchema,
})

export const getSsoIntegrationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      si: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SsoIntegrationSchema,
})

export const deleteSsoIntegrationsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchSsoIntegrationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      si: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: CreateIntegrationRequestSchema,
  response: SsoIntegrationSchema,
})

export const getSsoIntegrationsIntegrationIdCertificatesHandler = defineHandler({
  param: v.object({ integration_id: v.string() }),
  response: v.array(SsoCertificateBodySchema),
})

export const postSsoTeammatesHandler = defineHandler({
  json: SsoTeammateRequestSchema,
  response: SsoTeammateResponseSchema,
})

export const patchSsoTeammatesUsernameHandler = defineHandler({
  param: v.object({ username: v.pipe(v.string(), v.email()) }),
  json: v.pipe(
    v.partial(
      v.object({
        first_name: v.string(),
        is_admin: v.boolean(),
        last_name: v.string(),
        scopes: v.array(v.string()),
      }),
    ),
    v.metadata({
      examples: [
        {
          email: 'jane_doe@example.com',
          first_name: 'Jane',
          is_admin: false,
          last_name: 'Doe',
          scopes: [
            'mail.batch.create',
            'mail.batch.delete',
            'mail.batch.read',
            'mail.batch.update',
            'mail.send',
          ],
        },
      ],
    }),
  ),
  response: SsoTeammatesPatchResponseSchema,
})

export const getStatsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
    start_date: v.string(),
    end_date: v.optional(v.string()),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(
    v.object({
      date: v.pipe(v.string(), v.description('The date the stats were gathered.')),
      stats: v.pipe(
        v.array(v.partial(v.object({ metrics: StatsAdvancedGlobalStatsSchema }))),
        v.description('The individual email activity stats.'),
      ),
    }),
  ),
})

export const getSubusersHandler = defineHandler({
  query: v.partial(
    v.object({
      username: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(SubuserSchema),
})

export const postSubusersHandler = defineHandler({
  json: v.pipe(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address of the subuser.'),
      ),
      ips: v.pipe(
        v.array(v.pipe(v.string(), v.ipv4())),
        v.description('The IP addresses that should be assigned to this subuser.'),
      ),
      password: v.pipe(
        v.string(),
        v.description('The password this subuser will use when logging into SendGrid.'),
      ),
      username: v.pipe(v.string(), v.description('The username for this subuser.')),
    }),
    v.metadata({
      examples: [
        {
          email: 'John@example.com',
          ips: ['1.1.1.1', '2.2.2.2'],
          password: 'johns_password',
          username: 'John@example.com',
        },
      ],
    }),
  ),
  response: SubuserPostSchema,
})

export const getSubusersReputationsHandler = defineHandler({
  query: v.partial(v.object({ usernames: v.string() })),
  response: v.array(
    v.object({
      reputation: v.pipe(
        v.number(),
        v.description('The sender reputation this subuser has attained.'),
      ),
      username: v.pipe(v.string(), v.description('The subuser that has this reputation.f')),
    }),
  ),
})

export const getSubusersStatsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
    subusers: v.string(),
    start_date: v.string(),
    end_date: v.optional(v.string()),
  }),
  response: CategoryStatsSchema,
})

export const getSubusersStatsMonthlyHandler = defineHandler({
  query: v.object({
    date: v.string(),
    subuser: v.optional(v.string()),
    sort_by_metric: v.optional(
      v.picklist([
        'blocks',
        'bounces',
        'clicks',
        'delivered',
        'opens',
        'requests',
        'unique_clicks',
        'unique_opens',
        'unsubscribes',
      ]),
      'delivered',
    ),
    sort_by_direction: v.optional(v.picklist(['desc', 'asc']), 'desc'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: SubuserStatsSchema,
})

export const getSubusersStatsSumsHandler = defineHandler({
  query: v.object({
    sort_by_direction: v.optional(v.picklist(['desc', 'asc']), 'desc'),
    start_date: v.string(),
    end_date: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    aggregated_by: v.optional(v.string()),
    sort_by_metric: v.optional(v.string(), 'delivered'),
  }),
  response: CategoryStatsSchema,
})

export const deleteSubusersSubuserNameHandler = defineHandler({
  param: v.object({ subuser_name: v.string() }),
  response: v.partial(v.object({})),
})

export const patchSubusersSubuserNameHandler = defineHandler({
  param: v.object({ subuser_name: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        disabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not this subuser is disabled. True means disabled, False means enabled.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ disabled: false }] }),
  ),
  response: v.partial(v.object({})),
})

export const putSubusersSubuserNameIpsHandler = defineHandler({
  param: v.object({ subuser_name: v.string() }),
  json: v.pipe(
    v.array(v.pipe(v.string(), v.ipv4())),
    v.description('The IP addresses you would like to assign to the subuser.'),
    v.metadata({ examples: [['127.0.0.1']] }),
  ),
  response: v.partial(
    v.object({
      ips: v.pipe(
        v.array(v.pipe(v.string(), v.ipv4())),
        v.description('The IP addresses that are assigned to the subuser.'),
      ),
    }),
  ),
})

export const getSubusersSubuserNameMonitorHandler = defineHandler({
  param: v.object({ subuser_name: v.string() }),
  response: MonitorSchema,
})

export const putSubusersSubuserNameMonitorHandler = defineHandler({
  param: v.object({ subuser_name: v.string() }),
  json: MonitorSchema,
  response: MonitorSchema,
})

export const postSubusersSubuserNameMonitorHandler = defineHandler({
  param: v.object({ subuser_name: v.string() }),
  json: MonitorSchema,
  response: MonitorSchema,
})

export const deleteSubusersSubuserNameMonitorHandler = defineHandler({
  param: v.object({ subuser_name: v.string() }),
  response: v.partial(v.object({})),
})

export const getSubusersSubuserNameStatsMonthlyHandler = defineHandler({
  param: v.object({ subuser_name: v.string() }),
  query: v.object({
    date: v.string(),
    sort_by_metric: v.optional(v.string(), 'delivered'),
    sort_by_direction: v.optional(v.picklist(['desc', 'asc']), 'desc'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: SubuserStatsSchema,
})

export const getSuppressionBlocksHandler = defineHandler({
  query: v.partial(
    v.object({
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: BlocksResponseSchema,
})

export const deleteSuppressionBlocksHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        delete_all: v.pipe(
          v.boolean(),
          v.description('Indicates if you want to delete all blocked email addresses.'),
        ),
        emails: v.pipe(
          v.array(v.string()),
          v.description('The specific blocked email addresses that you want to delete.'),
        ),
      }),
    ),
    v.metadata({
      examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
    }),
  ),
  response: v.partial(v.object({})),
})

export const getSuppressionBlocksEmailHandler = defineHandler({
  param: v.object({ email: v.pipe(v.string(), v.email()) }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: BlocksResponseSchema,
})

export const deleteSuppressionBlocksEmailHandler = defineHandler({
  param: v.object({ email: v.pipe(v.string(), v.email()) }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({})),
})

export const getSuppressionBouncesHandler = defineHandler({
  query: v.partial(
    v.object({
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(BounceResponseSchema),
})

export const deleteSuppressionBouncesHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        delete_all: v.pipe(
          v.boolean(),
          v.description(
            'This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter.',
          ),
        ),
        emails: v.pipe(
          v.array(v.string()),
          v.description(
            'Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [{ delete_all: false, emails: ['example@example.com', 'example2@example.com'] }],
    }),
  ),
  response: v.nullable(v.any()),
})

export const getSuppressionBouncesEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(BounceResponseSchema),
})

export const deleteSuppressionBouncesEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  query: v.object({ email_address: v.pipe(v.string(), v.email()) }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.nullable(v.any()),
  response: v.object({}),
})

export const getSuppressionInvalidEmailsHandler = defineHandler({
  query: v.partial(
    v.object({
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.pipe(
    v.array(InvalidEmailSchema),
    v.description('The list of invalid email addresses.'),
  ),
})

export const deleteSuppressionInvalidEmailsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        delete_all: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if you want to remove all email address from the invalid emails list.',
          ),
        ),
        emails: v.pipe(
          v.array(v.pipe(v.string(), v.email())),
          v.description('The list of specific email addresses that you want to remove.'),
        ),
      }),
    ),
    v.metadata({
      examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
    }),
  ),
  response: v.partial(v.object({})),
})

export const getSuppressionInvalidEmailsEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.pipe(
    v.pipe(v.array(InvalidEmailSchema), v.minLength(0), v.maxLength(1)),
    v.description('A specific invalid email.'),
  ),
})

export const deleteSuppressionInvalidEmailsEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({})),
})

export const getSuppressionSpamReportsHandler = defineHandler({
  query: v.partial(
    v.object({
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: SpamReportsResponseSchema,
})

export const deleteSuppressionSpamReportsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        delete_all: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if you want to delete all email addresses on the spam report list.',
          ),
        ),
        emails: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of specific email addresses that you want to remove from the spam report list.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
    }),
  ),
  response: v.partial(v.object({})),
})

export const getSuppressionSpamReportsEmailHandler = defineHandler({
  param: v.object({ email: v.pipe(v.string(), v.email()) }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: SpamReportsResponseSchema,
})

export const deleteSuppressionSpamReportsEmailHandler = defineHandler({
  param: v.object({ email: v.pipe(v.string(), v.email()) }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(v.object({})),
})

export const getSuppressionUnsubscribesHandler = defineHandler({
  query: v.partial(
    v.object({
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(
    v.object({
      created: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A Unix timestamp indicating when the recipient was added to the global suppression list.',
        ),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address of the recipient who is globally suppressed.'),
      ),
    }),
  ),
})

export const getTeammatesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      result: v.array(
        v.partial(
          v.object({
            address: v.pipe(v.string(), v.description("(optional) Teammate's address")),
            address2: v.pipe(v.string(), v.description("(optional) Teammate's address")),
            city: v.pipe(v.string(), v.description("(optional) Teammate's city")),
            country: v.pipe(v.string(), v.description("(optional) Teammate's country")),
            email: v.pipe(v.string(), v.description("Teammate's email")),
            first_name: v.pipe(v.string(), v.description("Teammate's first name")),
            is_admin: v.pipe(
              v.boolean(),
              v.description('Set to true if teammate has admin privileges'),
            ),
            last_name: v.pipe(v.string(), v.description("Teammate's last name")),
            phone: v.pipe(v.string(), v.description("(optional) Teammate's phone number")),
            state: v.pipe(v.string(), v.description("(optional) Teammate's state")),
            user_type: v.pipe(
              v.picklist(['admin', 'owner', 'teammate']),
              v.description(
                'Indicate the type of user: owner user, teammate admin user, or normal teammate',
              ),
            ),
            username: v.pipe(v.string(), v.description("Teammate's username")),
            website: v.pipe(v.string(), v.description("(optional) Teammate's website")),
            zip: v.pipe(v.string(), v.description("(optional) Teammate's zip")),
          }),
        ),
      ),
    }),
  ),
})

export const postTeammatesHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.regex(/^.*@.*\..*/), v.minCodePoints(5), v.maxCodePoints(255)),
        v.description("New teammate's email"),
      ),
      is_admin: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Set to true if teammate should be an admin user'),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description(
          'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          email: 'teammate1@example.com',
          is_admin: false,
          scopes: ['user.profile.read', 'user.profile.update'],
        },
      ],
    }),
  ),
  response: v.partial(
    v.object({
      email: v.pipe(v.string(), v.description("Teammate's email address")),
      is_admin: v.pipe(
        v.boolean(),
        v.description('Set to true if teammate should have admin privileges'),
      ),
      scopes: v.pipe(
        v.array(v.any()),
        v.description('Initial set of permissions to give to teammate if they accept the invite'),
      ),
      token: v.pipe(v.string(), v.description('Token to identify invite')),
    }),
  ),
})

export const getTeammatesPendingHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      result: v.array(
        v.partial(
          v.object({
            email: v.pipe(
              v.string(),
              v.description('Email address teammate invite will be sent to'),
            ),
            expiration_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
              ),
            ),
            is_admin: v.pipe(
              v.boolean(),
              v.description(
                'Set to true to indicate teammate should have the same set of permissions as parent user',
              ),
            ),
            scopes: v.pipe(
              v.array(v.string()),
              v.description('List of permissions to give teammate if they accept'),
            ),
            token: v.pipe(v.string(), v.description('Invitation token used to identify user')),
          }),
        ),
      ),
    }),
  ),
})

export const deleteTeammatesPendingTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
})

export const postTeammatesPendingTokenResendHandler = defineHandler({
  param: v.object({ token: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      email: v.pipe(v.string(), v.description("Teammate's email address")),
      is_admin: v.pipe(
        v.boolean(),
        v.description('Set to true if teammate should have admin privileges'),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description('Initial set of permissions to give to teammate if they accept the invite'),
      ),
      token: v.pipe(v.string(), v.description('ID to identify invite')),
    }),
  ),
})

export const getTeammatesUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      address: v.pipe(v.string(), v.description("(optional) Teammate's address")),
      address2: v.pipe(v.string(), v.description("(optional) Teammate's address")),
      city: v.pipe(v.string(), v.description("(optional) Teammate's city")),
      country: v.pipe(v.string(), v.description("(optional) Teammate's country")),
      email: v.pipe(v.string(), v.description("Teammate's email")),
      first_name: v.pipe(v.string(), v.description("Teammate's first name")),
      is_admin: v.pipe(v.boolean(), v.description('Set to true if teammate has admin privileges')),
      last_name: v.pipe(v.string(), v.description("Teammate's last name")),
      phone: v.pipe(v.string(), v.description("(optional) Teammate's phone number")),
      scopes: v.pipe(v.array(v.any()), v.description('Scopes associated to teammate')),
      state: v.pipe(v.string(), v.description("(optional) Teammate's state")),
      user_type: v.pipe(
        v.picklist(['admin', 'owner', 'teammate']),
        v.description(
          'Indicate the type of user: account owner, teammate admin user, or normal teammate',
        ),
      ),
      username: v.pipe(v.string(), v.description("Teammate's username")),
      website: v.pipe(v.string(), v.description("(optional) Teammate's website")),
      zip: v.pipe(v.string(), v.description("(optional) Teammate's zip")),
    }),
  ),
})

export const deleteTeammatesUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({ errors: v.array(v.partial(v.object({ field: v.string(), message: v.string() }))) }),
  ),
})

export const patchTeammatesUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      is_admin: v.pipe(
        v.boolean(),
        v.description(
          'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
        ),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description(
          'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
        ),
      ),
    }),
    v.metadata({
      examples: [{ is_admin: false, scopes: ['user.profile.read', 'user.profile.edit'] }],
    }),
  ),
  response: v.partial(
    v.object({
      address: v.pipe(v.string(), v.description("(optional) Teammate's address")),
      address2: v.pipe(v.string(), v.description("(optional) Teammate's address")),
      city: v.pipe(v.string(), v.description("(optional) Teammate's city")),
      country: v.pipe(v.string(), v.description("(optional) Teammate's country")),
      email: v.pipe(v.string(), v.description("Teammate's email address")),
      first_name: v.pipe(v.string(), v.description("Teammate's first name")),
      is_admin: v.pipe(v.boolean(), v.description('Set to true if teammate has admin priveleges')),
      last_name: v.pipe(v.string(), v.description("Teammate's last name")),
      phone: v.pipe(v.string(), v.description("(optional) Teammate's phone number")),
      scopes: v.pipe(v.array(v.string()), v.description('Scopes given to teammate')),
      state: v.pipe(v.string(), v.description("(optional) Teammate's state")),
      user_type: v.pipe(
        v.picklist(['admin', 'owner', 'teammate']),
        v.description(
          'Indicate the type of user: owner user, teammate admin user, or normal teammate',
        ),
      ),
      username: v.pipe(v.string(), v.description("Teammate's username")),
      website: v.pipe(v.string(), v.description("(optional) Teammate's website")),
      zip: v.pipe(v.string(), v.description("(optional) Teammate's zip")),
    }),
  ),
})

export const getTemplatesHandler = defineHandler({
  query: v.object({
    generations: v.optional(v.picklist(['legacy', 'dynamic', 'legacy,dynamic']), 'legacy'),
    page_size: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(1),
      v.maxValue(200),
    ),
    page_token: v.optional(v.string()),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      _metadata: MetadataSchema,
      result: v.pipe(v.array(TransactionalTemplatesTemplateLeanSchema), v.description('')),
    }),
  ),
})

export const postTemplatesHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      generation: v.pipe(
        v.optional(v.picklist(['legacy', 'dynamic']), 'legacy'),
        v.description('Defines whether the template supports dynamic replacement.'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The name for the new transactional template.'),
      ),
    }),
    v.metadata({ examples: [{ generation: 'dynamic', name: 'example_name' }] }),
  ),
  response: TransactionalTemplateSchema,
})

export const getTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: TransactionalTemplateSchema,
})

export const postTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name for the new transactional template.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ name: 'example_name' }] }),
  ),
  response: TransactionalTemplateSchema,
})

export const deleteTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({}),
})

export const patchTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the transactional template.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ name: 'new_example_name' }] }),
  ),
  response: TransactionalTemplateSchema,
})

export const postTemplatesTemplateIdVersionsHandler = defineHandler({
  param: v.object({
    template_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: TransactionalTemplateVersionCreateSchema,
  response: TransactionalTemplateVersionOutputSchema,
})

export const getTemplatesTemplateIdVersionsVersionIdHandler = defineHandler({
  param: v.object({
    template_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: TransactionalTemplateVersionOutputSchema,
})

export const deleteTemplatesTemplateIdVersionsVersionIdHandler = defineHandler({
  param: v.object({
    template_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
})

export const patchTemplatesTemplateIdVersionsVersionIdHandler = defineHandler({
  param: v.object({
    template_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: TransactionalTemplateVersionCreateSchema,
  response: TransactionalTemplateVersionOutputSchema,
})

export const postTemplatesTemplateIdVersionsVersionIdActivateHandler = defineHandler({
  param: v.object({
    template_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: TransactionalTemplateVersionOutputSchema,
})

export const getTrackingSettingsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      result: v.pipe(
        v.array(
          v.partial(
            v.object({
              description: v.pipe(
                v.string(),
                v.description('A description about the event that is being tracked.'),
              ),
              enabled: v.pipe(
                v.boolean(),
                v.description('Indicates if this tracking setting is currently enabled.'),
              ),
              name: v.pipe(v.string(), v.description('The name of the event being tracked.')),
              title: v.pipe(v.string(), v.description('The title of the tracking setting.')),
            }),
          ),
        ),
        v.description('The list of all tracking settings.'),
      ),
    }),
  ),
})

export const getTrackingSettingsClickHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: ClickTrackingSchema,
})

export const patchTrackingSettingsClickHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description('The setting you want to use for click tracking.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ enabled: true }] }),
  ),
  response: ClickTrackingSchema,
})

export const getTrackingSettingsGoogleAnalyticsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: GoogleAnalyticsSettingsSchema,
})

export const patchTrackingSettingsGoogleAnalyticsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: GoogleAnalyticsSettingsSchema,
  response: GoogleAnalyticsSettingsSchema,
})

export const getTrackingSettingsOpenHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    enabled: v.pipe(v.boolean(), v.description('Indicates if open tracking is enabled.')),
  }),
})

export const patchTrackingSettingsOpenHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description('The new status that you want to set for open tracking.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ enabled: true }] }),
  ),
  response: v.object({
    enabled: v.pipe(v.boolean(), v.description('Indicates if open tracking is enabled.')),
  }),
})

export const getTrackingSettingsSubscriptionHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: SubscriptionTrackingSettingsSchema,
})

export const patchTrackingSettingsSubscriptionHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: SubscriptionTrackingSettingsSchema,
  response: SubscriptionTrackingSettingsSchema,
})

export const getUserAccountHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    reputation: v.pipe(v.number(), v.description('The sender reputation for this user.')),
    type: v.pipe(v.picklist(['free', 'paid']), v.description('The type of account for this user.')),
  }),
})

export const getUserCreditsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    last_reset: v.pipe(
      v.string(),
      v.description('The date that your credit balance was last reset.'),
    ),
    next_reset: v.pipe(
      v.string(),
      v.description('The next date that your credit balance will be reset.'),
    ),
    overage: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of overdrawn credits for your account.'),
    ),
    remain: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The remaining number of credits available on your account.'),
    ),
    reset_frequency: v.pipe(
      v.string(),
      v.description('The frequency at which your credit balance will be reset.'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of credits assigned to your account.'),
    ),
    used: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of credits that you have used.'),
    ),
  }),
})

export const getUserEmailHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email address currently on file for your account.'),
    ),
  }),
})

export const putUserEmailHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('The new email address that you would like to use for your account.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ email: 'example@example.com' }] }),
  ),
  response: v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The current email address on file for your account.'),
    ),
  }),
})

export const putUserPasswordHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      new_password: v.pipe(
        v.string(),
        v.description('The new password you would like to use for your account.'),
      ),
      old_password: v.pipe(v.string(), v.description('The old password for your account.')),
    }),
    v.metadata({ examples: [{ new_password: 'new_password', old_password: 'old_password' }] }),
  ),
  response: v.partial(v.object({})),
})

export const getUserProfileHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    address: v.pipe(v.string(), v.description("The user's address.")),
    address2: v.optional(
      v.pipe(v.string(), v.description("The second line of the user's address.")),
    ),
    city: v.pipe(v.string(), v.description("The user's city.")),
    company: v.pipe(v.string(), v.description("The name of the user's company.")),
    country: v.pipe(v.string(), v.description("The user's country.")),
    first_name: v.pipe(v.string(), v.description("The user's first name.")),
    last_name: v.pipe(v.string(), v.description("The user's last name.")),
    phone: v.pipe(v.string(), v.description("The user's phone number.")),
    state: v.pipe(v.string(), v.description("The user's state.")),
    website: v.pipe(v.string(), v.description("The user's website URL.")),
    zip: v.pipe(v.string(), v.description("The user's zip code.")),
  }),
})

export const patchUserProfileHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: UserProfileSchema,
  response: UserProfileSchema,
})

export const getUserScheduledSendsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(UserScheduledSendStatusSchema),
})

export const postUserScheduledSendsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      batch_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]/)),
        v.description('The batch ID is the identifier that your scheduled mail sends share.'),
      ),
      status: v.pipe(
        v.optional(v.picklist(['pause', 'cancel']), 'pause'),
        v.description(
          'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
        ),
      ),
    }),
    v.metadata({ examples: [{ batch_id: 'YOUR_BATCH_ID', status: 'pause' }] }),
  ),
  response: UserScheduledSendStatusSchema,
})

export const getUserScheduledSendsBatchIdHandler = defineHandler({
  param: v.object({ batch_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(UserScheduledSendStatusSchema),
})

export const deleteUserScheduledSendsBatchIdHandler = defineHandler({
  param: v.object({ batch_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
})

export const patchUserScheduledSendsBatchIdHandler = defineHandler({
  param: v.object({ batch_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      status: v.pipe(
        v.picklist(['cancel', 'pause']),
        v.description('The status you would like the scheduled send to have.'),
      ),
    }),
    v.metadata({ examples: [{ status: 'pause' }] }),
  ),
  response: v.nullable(v.any()),
})

export const getUserSettingsEnforcedTlsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: EnforcedTlsRequestResponseSchema,
})

export const patchUserSettingsEnforcedTlsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: EnforcedTlsRequestResponseSchema,
  response: EnforcedTlsRequestResponseSchema,
})

export const getUserUsernameHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The user ID for your account.'),
    ),
    username: v.pipe(v.string(), v.description('Your account username.')),
  }),
})

export const putUserUsernameHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        username: v.pipe(
          v.string(),
          v.description('The new username you would like to use for your account.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ username: 'test_username' }] }),
  ),
  response: v.object({
    username: v.pipe(v.string(), v.description('The current username on file for your account.')),
  }),
})

export const getUserWebhooksEventSettingsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: EventWebhookResponseSchema,
})

export const patchUserWebhooksEventSettingsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: EventWebhookUpdateOauthRequestSchema,
  response: EventWebhookResponseSchema,
})

export const getUserWebhooksEventSettingsSignedHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    public_key: v.pipe(
      v.string(),
      v.description('The public key you can use to verify the Twilio SendGrid signature.'),
    ),
  }),
})

export const patchUserWebhooksEventSettingsSignedHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(v.object({ enabled: v.boolean() }), v.metadata({ examples: [{ enabled: true }] })),
  response: v.object({
    public_key: v.pipe(
      v.string(),
      v.description('The public key you can use to verify the Twilio SendGrid signature.'),
    ),
  }),
})

export const postUserWebhooksEventTestHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        oauth_client_id: v.pipe(
          v.string(),
          v.description(
            'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
          ),
        ),
        oauth_client_secret: v.pipe(
          v.string(),
          v.description(
            'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
          ),
        ),
        oauth_token_url: v.pipe(
          v.string(),
          v.description(
            'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL where you would like the test notification to be sent.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          oauth_client_id: 'nisi',
          oauth_client_secret: 'veniam commodo ex sunt',
          oauth_token_url: 'dolor Duis',
          url: 'mollit non ipsum magna',
        },
      ],
    }),
  ),
})

export const getUserWebhooksParseSettingsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      result: v.pipe(
        v.array(ParseSettingSchema),
        v.description('The list of your current inbound parse settings.'),
      ),
    }),
  ),
})

export const postUserWebhooksParseSettingsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: ParseSettingSchema,
  response: ParseSettingSchema,
})

export const getUserWebhooksParseSettingsHostnameHandler = defineHandler({
  param: v.object({ hostname: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: ParseSettingSchema,
})

export const deleteUserWebhooksParseSettingsHostnameHandler = defineHandler({
  param: v.object({ hostname: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({}),
})

export const patchUserWebhooksParseSettingsHostnameHandler = defineHandler({
  param: v.object({ hostname: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: ParseSettingSchema,
  response: ParseSettingSchema,
})

export const getUserWebhooksParseStatsHandler = defineHandler({
  query: v.object({
    limit: v.optional(v.string()),
    offset: v.optional(v.string()),
    aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
    start_date: v.string(),
    end_date: v.optional(v.string(), 'The day the request is made.'),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(
    v.object({
      date: v.pipe(v.string(), v.description('The date that the stats were collected.')),
      stats: v.pipe(
        v.array(
          v.partial(
            v.object({
              metrics: v.object({
                received: v.pipe(
                  v.number(),
                  v.description('The number of emails received and parsed by the Parse Webhook.'),
                ),
              }),
            }),
          ),
        ),
        v.description('The Parse Webhook usage statistics.'),
      ),
    }),
  ),
})

export const postValidationsEmailHandler = defineHandler({
  json: v.pipe(
    v.object({
      email: v.pipe(v.string(), v.description('The email address that you want to validate.')),
      source: v.optional(
        v.pipe(
          v.string(),
          v.description('A one-word classifier for where this validation originated.'),
        ),
      ),
    }),
    v.metadata({ examples: [{ email: 'example@example.com', source: 'signup' }] }),
  ),
  response: v.object({
    result: v.object({
      checks: v.pipe(
        v.object({
          additional: v.pipe(
            v.object({
              has_known_bounces: v.pipe(
                v.boolean(),
                v.description('WHether email sent to this address from your account has bounced.'),
              ),
              has_suspected_bounces: v.pipe(
                v.boolean(),
                v.description('Whether our model predicts that the email address might bounce.'),
              ),
            }),
            v.description('Additional checks on the email address.'),
          ),
          domain: v.pipe(
            v.object({
              has_mx_or_a_record: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the email has appropriate DNS records to deliver a message. ',
                ),
              ),
              has_valid_address_syntax: v.pipe(
                v.boolean(),
                v.description('Whether the email address syntax is valid.'),
              ),
              is_suspected_disposable_address: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the domain appears to be from a disposable email address service.',
                ),
              ),
            }),
            v.description('Checks on the domain portion of the email address.'),
          ),
          local_part: v.pipe(
            v.object({
              is_suspected_role_address: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the local part of email appears to be a role or group (e.g., hr, admin)',
                ),
              ),
            }),
            v.description('Checks on the local part of the email address.'),
          ),
        }),
        v.description('Granular checks for email address validity.'),
      ),
      email: v.pipe(v.pipe(v.string(), v.email()), v.description('The email being validated')),
      host: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
        v.description('The domain of the email address.'),
      ),
      ip_address: v.pipe(v.string(), v.description('The IP address associated with this email.')),
      local: v.pipe(v.string(), v.description('The local part of the email address.')),
      score: v.pipe(v.number(), v.description('A numeric representation of the email validity.')),
      source: v.optional(
        v.pipe(v.string(), v.description('The source of the validation, as per the API request.')),
      ),
      suggestion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A suggested correction in the event of domain name typos (e.g., gmial.com)',
          ),
        ),
      ),
      verdict: v.pipe(
        v.picklist(['Valid', 'Risky', 'Invalid']),
        v.description('A generic classification of whether or not the email address is valid.'),
      ),
    }),
  }),
})

export const getVerifiedSendersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      lastSeenID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.partial(v.object({ results: v.array(VerifiedSenderResponseSchemaSchema) })),
})

export const postVerifiedSendersHandler = defineHandler({
  json: VerifiedSenderRequestSchemaSchema,
  response: VerifiedSenderResponseSchemaSchema,
})

export const getVerifiedSendersDomainsHandler = defineHandler({
  response: v.object({
    results: v.object({ hard_failures: v.array(v.string()), soft_failures: v.array(v.string()) }),
  }),
})

export const postVerifiedSendersResendIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({}),
})

export const getVerifiedSendersStepsCompletedHandler = defineHandler({
  response: v.partial(
    v.object({
      results: v.partial(v.object({ domain_verified: v.boolean(), sender_verified: v.boolean() })),
    }),
  ),
})

export const getVerifiedSendersVerifyTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
})

export const deleteVerifiedSendersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({}),
})

export const patchVerifiedSendersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: VerifiedSenderRequestSchemaSchema,
  response: VerifiedSenderResponseSchemaSchema,
})

export const postWhitelabelDnsEmailHandler = defineHandler({
  json: v.pipe(
    v.object({
      domain_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The ID of your SendGrid domain record.'),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address to send the DNS information to.'),
      ),
      link_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
      message: v.pipe(
        v.optional(v.string(), 'Please set these DNS records in our hosting solution.'),
        v.description('A custom text block to include in the email body sent with the records.'),
      ),
    }),
    v.metadata({
      examples: [
        {
          domain_id: 46873408,
          email: 'my_colleague@example.com',
          link_id: 29719392,
          message: 'DNS Record for verification',
        },
      ],
    }),
  ),
})

export const getWhitelabelDomainsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      exclude_subusers: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      username: v.string(),
      domain: v.string(),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: DomainAuthentication200ResponseSchema,
})

export const postWhitelabelDomainsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      automatic_security: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
          ),
        ),
      ),
      custom_dkim_selector: v.optional(
        v.pipe(
          v.string(),
          v.description('Add a custom DKIM selector. Accepts three letters or numbers.'),
        ),
      ),
      custom_spf: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
          ),
        ),
      ),
      default: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
          ),
        ),
      ),
      domain: v.pipe(v.string(), v.description('Domain being authenticated.')),
      ips: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
          ),
        ),
      ),
      subdomain: v.optional(
        v.pipe(v.string(), v.description('The subdomain to use for this authenticated domain.')),
      ),
      username: v.optional(
        v.pipe(v.string(), v.description('The username associated with this domain.')),
      ),
    }),
    v.metadata({
      examples: [
        {
          automatic_security: false,
          custom_spf: true,
          default: true,
          domain: 'example.com',
          ips: ['192.168.1.1', '192.168.1.2'],
          subdomain: 'news',
          username: 'john@example.com',
        },
      ],
    }),
  ),
  response: AuthenticationDomainSchema,
})

export const getWhitelabelDomainsDefaultHandler = defineHandler({
  query: v.partial(v.object({ domain: v.string() })),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: DomainAuthentication200ResponseSchema,
})

export const getWhitelabelDomainsSubuserHandler = defineHandler({
  query: v.object({ username: v.string() }),
  response: DomainAuthenticationDomainSpfSchema,
})

export const deleteWhitelabelDomainsSubuserHandler = defineHandler({
  query: v.partial(v.object({ username: v.string() })),
  response: v.object({}),
})

export const getWhitelabelDomainsDomainIdHandler = defineHandler({
  param: v.object({ domain_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: AuthenticationDomainSchema,
})

export const deleteWhitelabelDomainsDomainIdHandler = defineHandler({
  param: v.object({ domain_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({}),
})

export const patchWhitelabelDomainsDomainIdHandler = defineHandler({
  param: v.object({ domain_id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      custom_spf: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Indicates whether to generate a custom SPF record for manual security.'),
      ),
      default: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Indicates whether this is the default authenticated domain.'),
      ),
    }),
    v.metadata({ examples: [{ custom_spf: true, default: false }] }),
  ),
  response: DomainAuthentication200ResponseSchema,
})

export const postWhitelabelDomainsDomainIdSubuserHandler = defineHandler({
  param: v.object({
    domain_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.pipe(
    v.object({
      username: v.pipe(
        v.string(),
        v.description('Username to associate with the authenticated domain.'),
      ),
    }),
    v.metadata({ examples: [{ username: 'jdoe' }] }),
  ),
  response: DomainAuthenticationDomainSpfSchema,
})

export const postWhitelabelDomainsIdIpsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      ip: v.pipe(
        v.string(),
        v.description(
          'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
        ),
      ),
    }),
    v.metadata({ examples: [{ ip: '192.168.0.1' }] }),
  ),
  response: DomainAuthenticationDomainSpfSchema,
})

export const deleteWhitelabelDomainsIdIpsIpHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    ip: v.string(),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: DomainAuthenticationDomainSpfSchema,
})

export const postWhitelabelDomainsIdValidateHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the authenticated domain.'),
      ),
      valid: v.pipe(
        v.boolean(),
        v.description('Indicates if this is a valid authenticated domain.'),
      ),
      validation_results: v.pipe(
        v.partial(
          v.object({
            dkim1: v.pipe(
              v.partial(
                v.object({
                  reason: v.nullable(v.string()),
                  valid: v.pipe(
                    v.boolean(),
                    v.description('Indicates if the DNS record is valid.'),
                  ),
                }),
              ),
              v.description('A DNS record for this authenticated domain.'),
            ),
            dkim2: v.pipe(
              v.partial(
                v.object({
                  reason: v.nullable(v.string()),
                  valid: v.pipe(
                    v.boolean(),
                    v.description('Indicates if the DNS record is valid.'),
                  ),
                }),
              ),
              v.description('A DNS record for this authenticated domain.'),
            ),
            mail_cname: v.pipe(
              v.partial(
                v.object({
                  reason: v.pipe(
                    v.nullable(v.string()),
                    v.description('The reason this record is invalid.'),
                  ),
                  valid: v.pipe(
                    v.boolean(),
                    v.description('Indicates if this DNS record is valid.'),
                  ),
                }),
              ),
              v.description('The CNAME record for the authenticated domain.'),
            ),
            spf: v.pipe(
              v.partial(
                v.object({
                  reason: v.nullable(v.string()),
                  valid: v.pipe(
                    v.boolean(),
                    v.description('Indicates if the SPF record is valid.'),
                  ),
                }),
              ),
              v.description('The SPF record for the authenticated domain.'),
            ),
          }),
        ),
        v.description(
          'The individual DNS records that are checked when validating, including the reason for any invalid DNS records.',
        ),
      ),
    }),
  ),
})

export const getWhitelabelIpsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ip: v.string(),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(ReverseDnsSchema),
})

export const postWhitelabelIpsHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      domain: v.pipe(
        v.string(),
        v.description(
          'The root, or sending, domain that will be used to send message from the IP address.',
        ),
      ),
      ip: v.pipe(
        v.string(),
        v.description('The IP address for which you want to set up reverse DNS.'),
      ),
      subdomain: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
          ),
        ),
      ),
    }),
    v.metadata({ examples: [{ domain: 'example.com', ip: '192.168.1.1', subdomain: 'email' }] }),
  ),
  response: ReverseDnsSchema,
})

export const getWhitelabelIpsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: ReverseDnsSchema,
})

export const deleteWhitelabelIpsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({}),
})

export const postWhitelabelIpsIdValidateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the reverse DNS record.')),
    valid: v.pipe(
      v.union([v.literal(true), v.literal(false)]),
      v.description('Indicates if the reverse DNS record is valid.'),
    ),
    validation_results: v.pipe(
      v.partial(
        v.object({
          a_record: v.object({
            reason: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The reason the reverse DNS record could not be validated. Is `null` if the reverse DNS record was validated.',
              ),
            ),
            valid: v.pipe(
              v.union([v.literal(true), v.literal(false)]),
              v.description('Indicates if the reverse DNS record could be validated.'),
            ),
          }),
        }),
      ),
      v.description('The specific results of the validation.'),
    ),
  }),
})

export const getWhitelabelLinksHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.array(LinkBranding200ResponseSchema),
})

export const postWhitelabelLinksHandler = defineHandler({
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.object({
      default: v.optional(
        v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description(
            'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
          ),
        ),
      ),
      domain: v.pipe(
        v.string(),
        v.description(
          'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
        ),
      ),
      subdomain: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
          ),
        ),
      ),
    }),
    v.metadata({ examples: [{ default: true, domain: 'example.com', subdomain: 'mail' }] }),
  ),
  response: LinkBranding200ResponseSchema,
})

export const getWhitelabelLinksDefaultHandler = defineHandler({
  query: v.partial(v.object({ domain: v.string() })),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: LinkBranding200ResponseSchema,
})

export const getWhitelabelLinksSubuserHandler = defineHandler({
  query: v.object({ username: v.string() }),
  response: LinkBranding200ResponseSchema,
})

export const deleteWhitelabelLinksSubuserHandler = defineHandler({
  query: v.object({ username: v.string() }),
  response: v.object({}),
})

export const getWhitelabelLinksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: LinkBranding200ResponseSchema,
})

export const deleteWhitelabelLinksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({}),
})

export const patchWhitelabelLinksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        default: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description(
            'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ default: true }] }),
  ),
  response: LinkBranding200ResponseSchema,
})

export const postWhitelabelLinksIdValidateHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({
    'on-behalf-of': v.optional(
      v.string(),
      "The subuser's username. This header generates the API call as if the subuser account was making the call.",
    ),
  }),
  response: v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the branded link.')),
    valid: v.pipe(
      v.union([v.literal(true), v.literal(false)]),
      v.description('Indicates if the link branding is valid.'),
    ),
    validation_results: v.pipe(
      v.object({
        domain_cname: v.pipe(
          v.object({
            reason: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Null if the DNS record is valid. If the DNS record is invalid, this will explain why.',
              ),
            ),
            valid: v.pipe(
              v.union([v.literal(true), v.literal(false)]),
              v.description('Indicates if this DNS record is valid.'),
            ),
          }),
          v.description(
            'The DNS record generated for the sending domain used for this branded link.',
          ),
        ),
        owner_cname: v.optional(
          v.pipe(
            v.object({
              reason: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Null if valid. If the DNS record is invalid, this will explain why.',
                ),
              ),
              valid: v.pipe(
                v.union([v.literal(true), v.literal(false)]),
                v.description('Indicates if the DNS record is valid.'),
              ),
            }),
            v.description('The DNS record created to verify the branded link.'),
          ),
        ),
      }),
      v.description(
        'The individual validation results for each of the DNS records associated with this branded link.',
      ),
    ),
  }),
})

export const postWhitelabelLinksLinkIdSubuserHandler = defineHandler({
  param: v.object({
    link_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        username: v.pipe(
          v.string(),
          v.description(
            'The username of the subuser account that you want to associate the branded link with.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ username: 'jane@example.com' }] }),
  ),
  response: LinkBranding200ResponseSchema,
})
