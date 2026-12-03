import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const SendersIdRequestBodySchema = v.pipe(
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
  v.metadata({ ref: 'senders-id-request-body' }),
)

export type SendersIdRequestBody = v.InferOutput<typeof SendersIdRequestBodySchema>

export const TNESenderIDSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'TNE-senderID' }),
)

export type TNESenderID = v.InferOutput<typeof TNESenderIDSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer(), v.minValue(0)),
      next: v.pipe(v.string(), v.url()),
      prev: v.pipe(v.string(), v.url()),
      self: v.pipe(v.string(), v.url()),
    }),
  ),
  v.metadata({ ref: '_metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const AbbvMessageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'abbv-message' }),
)

export type AbbvMessage = v.InferOutput<typeof AbbvMessageSchema>

export const AbtestSummarySchema = v.pipe(
  v.nullable(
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
  ),
  v.metadata({ ref: 'abtest_summary' }),
)

export type AbtestSummary = v.InferOutput<typeof AbtestSummarySchema>

export const AdvancedStatsClicksSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'advanced_stats_clicks' }),
)

export type AdvancedStatsClicks = v.InferOutput<typeof AdvancedStatsClicksSchema>

export const AdvancedStatsOpensSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'advanced_stats_opens' }),
)

export type AdvancedStatsOpens = v.InferOutput<typeof AdvancedStatsOpensSchema>

export const AdvancedStatsClicksOpensSchema = v.pipe(
  v.pipe(
    v.intersect([AdvancedStatsClicksSchema, AdvancedStatsOpensSchema]),
    v.description('The individual events and their stats.'),
  ),
  v.metadata({ ref: 'advanced_stats_clicks_opens' }),
)

export type AdvancedStatsClicksOpens = v.InferOutput<typeof AdvancedStatsClicksOpensSchema>

export const AdvancedStatsMailboxProviderSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'advanced_stats_mailbox_provider' }),
)

export type AdvancedStatsMailboxProvider = v.InferOutput<typeof AdvancedStatsMailboxProviderSchema>

export const SegmentStatusResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'segment_status_response' }),
)

export type SegmentStatusResponse = v.InferOutput<typeof SegmentStatusResponseSchema>

export const AllSegmentsResponseSchema = v.pipe(
  v.object({
    _metadata: v.optional(MetadataSchema),
    contacts_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of contacts present in the segment'),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('ISO8601 timestamp of when the object was created'),
    ),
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
  }),
  v.metadata({ ref: 'all_segments_response' }),
)

export type AllSegmentsResponse = v.InferOutput<typeof AllSegmentsResponseSchema>

export const ApiErrorSchema = v.pipe(
  v.object({ error_id: v.string(), field: v.string(), message: v.string() }),
  v.metadata({ ref: 'api-error' }),
)

export type ApiError = v.InferOutput<typeof ApiErrorSchema>

export const ApiErrorsSchema = v.pipe(
  v.partial(v.object({ errors: v.array(ApiErrorSchema) })),
  v.metadata({ ref: 'api-errors' }),
)

export type ApiErrors = v.InferOutput<typeof ApiErrorsSchema>

export const ApiKeyNameIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        api_key_id: v.pipe(v.string(), v.description('The ID of your API Key. ')),
        name: v.pipe(v.string(), v.description('The name of your API Key.')),
      }),
    ),
    v.metadata({ examples: [{ api_key_id: 'qfTQ6KG0QBiwWdJ0-pCLCA', name: 'Mail Send' }] }),
  ),
  v.metadata({ ref: 'api_key_name_id' }),
)

export type ApiKeyNameId = v.InferOutput<typeof ApiKeyNameIdSchema>

export const ApiKeyNameIdScopesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'api_key_name_id_scopes' }),
)

export type ApiKeyNameIdScopes = v.InferOutput<typeof ApiKeyNameIdScopesSchema>

export const AuthenticationDomainSchema = v.pipe(
  v.pipe(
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
      valid: v.pipe(
        v.boolean(),
        v.description('Indicates if this is a valid authenticated domain.'),
      ),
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
  ),
  v.metadata({ ref: 'authentication_domain' }),
)

export type AuthenticationDomain = v.InferOutput<typeof AuthenticationDomainSchema>

export const LinkTrackingMetadataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'link-tracking-metadata' }),
)

export type LinkTrackingMetadata = v.InferOutput<typeof LinkTrackingMetadataSchema>

export const AutomationsLinkStatsResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'automations-link-stats-response' }),
)

export type AutomationsLinkStatsResponse = v.InferOutput<typeof AutomationsLinkStatsResponseSchema>

export const Metadata2Schema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'metadata' }),
)

export type Metadata2 = v.InferOutput<typeof Metadata2Schema>

export const MetricsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'metrics' }),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const AutomationsResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'automations-response' }),
)

export type AutomationsResponse = v.InferOutput<typeof AutomationsResponseSchema>

export const BlocksResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'blocks-response' }),
)

export type BlocksResponse = v.InferOutput<typeof BlocksResponseSchema>

export const BounceResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'bounce_response' }),
)

export type BounceResponse = v.InferOutput<typeof BounceResponseSchema>

export const CampaignRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'campaign_request' }),
)

export type CampaignRequest = v.InferOutput<typeof CampaignRequestSchema>

export const CampaignResponseSchema = v.pipe(
  v.intersect([
    CampaignRequestSchema,
    v.object({
      id: v.optional(v.pipe(v.number(), v.integer())),
      status: v.pipe(v.string(), v.description('The status of your campaign.')),
    }),
  ]),
  v.metadata({ ref: 'campaign_response' }),
)

export type CampaignResponse = v.InferOutput<typeof CampaignResponseSchema>

export const CategoryStatsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'category_stats' }),
)

export type CategoryStats = v.InferOutput<typeof CategoryStatsSchema>

export const CcBccEmailObjectSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description("The intended recipient's email address."),
      ),
      name: v.optional(v.pipe(v.string(), v.description("The intended recipient's name."))),
    }),
    v.metadata({ examples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] }),
  ),
  v.metadata({ ref: 'cc_bcc_email_object' }),
)

export type CcBccEmailObject = v.InferOutput<typeof CcBccEmailObjectSchema>

export const ClickTrackingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'click-tracking' }),
)

export type ClickTracking = v.InferOutput<typeof ClickTrackingSchema>

export const SelfmetadataSchema = v.pipe(
  v.partial(v.object({ self: v.pipe(v.string(), v.description('A link to this object.')) })),
  v.metadata({ ref: 'selfmetadata' }),
)

export type Selfmetadata = v.InferOutput<typeof SelfmetadataSchema>

export const CustomFieldsByNameSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'custom-fields-by-name' }),
)

export type CustomFieldsByName = v.InferOutput<typeof CustomFieldsByNameSchema>

export const ContactDetailsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'contact-details' }),
)

export type ContactDetails = v.InferOutput<typeof ContactDetailsSchema>

export const ContactDetails2Schema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'contact-details2' }),
)

export type ContactDetails2 = v.InferOutput<typeof ContactDetails2Schema>

export const ContactDetails3Schema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'contact-details3' }),
)

export type ContactDetails3 = v.InferOutput<typeof ContactDetails3Schema>

export const ContactExportSchema = v.pipe(
  v.object({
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
    created_at: v.pipe(
      v.string(),
      v.description('The ISO8601 timestamp when the export was begun.'),
    ),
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
  }),
  v.metadata({ ref: 'contact-export' }),
)

export type ContactExport = v.InferOutput<typeof ContactExportSchema>

export const ContactImportSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'contact-import' }),
)

export type ContactImport = v.InferOutput<typeof ContactImportSchema>

export const CustomFieldsByIdSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'custom-fields-by-id' }),
)

export type CustomFieldsById = v.InferOutput<typeof CustomFieldsByIdSchema>

export const ContactRequestSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description("The contact's personal name."),
      ),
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
  }),
  v.metadata({ ref: 'contact-request' }),
)

export type ContactRequest = v.InferOutput<typeof ContactRequestSchema>

export const ContactSummarySchema = v.pipe(
  v.object({
    _metadata: v.optional(SelfmetadataSchema),
    created_at: v.pipe(v.number(), v.description('Unix Epoch Timestamp.')),
    email: v.optional(v.pipe(v.string(), v.description('Primary email address.'))),
    first_name: v.optional(v.string()),
    id: v.pipe(v.string(), v.description('Contact UUID.')),
    last_name: v.optional(v.string()),
    list_ids: v.pipe(v.array(v.string()), v.description('List UUID linked with this contact.')),
    updated_at: v.pipe(v.number(), v.description('Unix Epoch Timestamp.')),
  }),
  v.metadata({ ref: 'contact-summary' }),
)

export type ContactSummary = v.InferOutput<typeof ContactSummarySchema>

export const ContactResponseSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z\u0080-\u024F\s\/\-\)\(\`\.\"\']+$/),
          v.minCodePoints(0),
        ),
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
  ),
  v.metadata({ ref: 'contact_response' }),
)

export type ContactResponse = v.InferOutput<typeof ContactResponseSchema>

export const ContactdbCustomFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the field')),
        type: v.pipe(
          v.picklist(['date', 'text', 'number']),
          v.description('The type of the field.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ name: 'first_name', type: 'text' }] }),
  ),
  v.metadata({ ref: 'contactdb_custom_field' }),
)

export type ContactdbCustomField = v.InferOutput<typeof ContactdbCustomFieldSchema>

export const ContactdbCustomFieldWithIdSchema = v.pipe(
  v.intersect([
    ContactdbCustomFieldSchema,
    v.partial(v.object({ id: v.pipe(v.number(), v.description('The ID of the custom field.')) })),
  ]),
  v.metadata({ ref: 'contactdb_custom_field_with_id' }),
)

export type ContactdbCustomFieldWithId = v.InferOutput<typeof ContactdbCustomFieldWithIdSchema>

export const ContactdbCustomFieldWithIdValueSchema = v.pipe(
  v.intersect([
    ContactdbCustomFieldWithIdSchema,
    v.partial(
      v.object({
        value: v.pipe(
          v.nullable(v.string()),
          v.description("The value of this recipient's custom field"),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'contactdb_custom_field_with_id_value' }),
)

export type ContactdbCustomFieldWithIdValue = v.InferOutput<
  typeof ContactdbCustomFieldWithIdValueSchema
>

export const ContactdbListSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'contactdb_list' }),
)

export type ContactdbList = v.InferOutput<typeof ContactdbListSchema>

export const ContactdbRecipientSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'contactdb_recipient' }),
)

export type ContactdbRecipient = v.InferOutput<typeof ContactdbRecipientSchema>

export const ContactdbRecipientCountSchema = v.pipe(
  v.pipe(
    v.object({ recipient_count: v.pipe(v.number(), v.description('The count of recipients.')) }),
    v.metadata({ examples: [{ recipient_count: 1234 }] }),
  ),
  v.metadata({ ref: 'contactdb_recipient_count' }),
)

export type ContactdbRecipientCount = v.InferOutput<typeof ContactdbRecipientCountSchema>

export const ContactdbRecipientResponseSchema = v.pipe(
  v.pipe(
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
        v.description(
          'The recipient IDs of the recipients that already existed from this request.',
        ),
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
  ),
  v.metadata({ ref: 'contactdb_recipient_response' }),
)

export type ContactdbRecipientResponse = v.InferOutput<typeof ContactdbRecipientResponseSchema>

export const ContactdbSegmentsConditionsSchema = v.pipe(
  v.object({
    and_or: v.optional(v.picklist(['and', 'or', ''])),
    field: v.string(),
    operator: v.picklist(['eq', 'ne', 'lt', 'gt', 'contains']),
    value: v.string(),
  }),
  v.metadata({ ref: 'contactdb_segments_conditions' }),
)

export type ContactdbSegmentsConditions = v.InferOutput<typeof ContactdbSegmentsConditionsSchema>

export const ContactdbSegmentsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'contactdb_segments' }),
)

export type ContactdbSegments = v.InferOutput<typeof ContactdbSegmentsSchema>

export const ContactdbSegmentsWithIdSchema = v.pipe(
  v.intersect([
    v.object({ id: v.pipe(v.number(), v.description('The ID of the segment.')) }),
    ContactdbSegmentsSchema,
  ]),
  v.metadata({ ref: 'contactdb_segments_with_id' }),
)

export type ContactdbSegmentsWithId = v.InferOutput<typeof ContactdbSegmentsWithIdSchema>

export const ContactsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'contacts' }),
)

export type Contacts = v.InferOutput<typeof ContactsSchema>

export const CreateIntegrationRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'create-integration-request' }),
)

export type CreateIntegrationRequest = v.InferOutput<typeof CreateIntegrationRequestSchema>

export const CredentialsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'credentials' }),
)

export type Credentials = v.InferOutput<typeof CredentialsSchema>

export const CustomFieldDefinitionsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      field_type: v.picklist(['Text', 'Number', 'Date']),
      id: v.string(),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    }),
    v.metadata({ examples: [{ field_type: 'Date', id: 'a1_D', name: 'custom_field_name' }] }),
  ),
  v.metadata({ ref: 'custom_field_definitions_response' }),
)

export type CustomFieldDefinitionsResponse = v.InferOutput<
  typeof CustomFieldDefinitionsResponseSchema
>

export const DesignDuplicateInputSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'design-duplicate-input' }),
)

export type DesignDuplicateInput = v.InferOutput<typeof DesignDuplicateInputSchema>

export const DesignCommonFieldsSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'design-common-fields' }),
)

export type DesignCommonFields = v.InferOutput<typeof DesignCommonFieldsSchema>

export const DesignInputSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'design-input' }),
)

export type DesignInput = v.InferOutput<typeof DesignInputSchema>

export const DesignOutputSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'design-output-summary' }),
)

export type DesignOutputSummary = v.InferOutput<typeof DesignOutputSummarySchema>

export const DesignOutputSchema = v.pipe(
  v.intersect([DesignOutputSummarySchema, DesignInputSchema]),
  v.metadata({ ref: 'design-output' }),
)

export type DesignOutput = v.InferOutput<typeof DesignOutputSchema>

export const DomainAuthentication200ResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'domain-authentication-200-response' }),
)

export type DomainAuthentication200Response = v.InferOutput<
  typeof DomainAuthentication200ResponseSchema
>

export const DomainAuthenticationDomainSpfSchema = v.pipe(
  v.object({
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
          v.description(
            'The SPF record for the subdomain used to create this authenticated domain.',
          ),
        ),
      }),
      v.description('The DNS records for this authenticated domain.'),
    ),
    domain: v.pipe(v.string(), v.description('The domain authenticated.')),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the authenticated domain.'),
    ),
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
      v.description(
        'The user_id of the account that this authenticated domain is associated with.',
      ),
    ),
    username: v.pipe(
      v.string(),
      v.description(
        'The username of the account that this authenticated domain is associated with.',
      ),
    ),
    valid: v.pipe(
      v.boolean(),
      v.description('Indicates if this is a valid authenticated domain .'),
    ),
  }),
  v.metadata({ ref: 'domain_authentication_domain_spf' }),
)

export type DomainAuthenticationDomainSpf = v.InferOutput<
  typeof DomainAuthenticationDomainSpfSchema
>

export const EmailActivityResponseCommonFieldsSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description("The intended recipient's email address."),
      ),
    ),
  }),
  v.metadata({ ref: 'email-activity-response-common-fields' }),
)

export type EmailActivityResponseCommonFields = v.InferOutput<
  typeof EmailActivityResponseCommonFieldsSchema
>

export const EnforcedTlsRequestResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'enforced-tls-request-response' }),
)

export type EnforcedTlsRequestResponse = v.InferOutput<typeof EnforcedTlsRequestResponseSchema>

export const ErrorSchema = v.pipe(
  v.object({
    error_id: v.optional(v.string()),
    field: v.optional(v.string()),
    message: v.string(),
    parameter: v.optional(v.string()),
  }),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'errors' }),
)

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const ErrorsSegV2Schema = v.pipe(
  v.pipe(
    v.object({
      errors: v.array(
        v.object({
          field: v.pipe(
            v.string(),
            v.description('the field in the request body that is incorrect'),
          ),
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
  ),
  v.metadata({ ref: 'errors-seg-v2' }),
)

export type ErrorsSegV2 = v.InferOutput<typeof ErrorsSegV2Schema>

export const EventWebhookResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'event-webhook-response' }),
)

export type EventWebhookResponse = v.InferOutput<typeof EventWebhookResponseSchema>

export const EventWebhookUpdateOauthRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'event-webhook-update-oauth-request' }),
)

export type EventWebhookUpdateOauthRequest = v.InferOutput<
  typeof EventWebhookUpdateOauthRequestSchema
>

export const FromEmailObjectSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'from_email_object' }),
)

export type FromEmailObject = v.InferOutput<typeof FromEmailObjectSchema>

export const SegmentSummarySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'segment_summary' }),
)

export type SegmentSummary = v.InferOutput<typeof SegmentSummarySchema>

export const SegmentWriteV2Schema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'segment_write_v2' }),
)

export type SegmentWriteV2 = v.InferOutput<typeof SegmentWriteV2Schema>

export const FullSegmentSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'full-segment' }),
)

export type FullSegment = v.InferOutput<typeof FullSegmentSchema>

export const GlobalEmptyRequestSchema = v.pipe(
  v.nullable(v.any()),
  v.metadata({ ref: 'global_empty_request' }),
)

export type GlobalEmptyRequest = v.InferOutput<typeof GlobalEmptyRequestSchema>

export const GlobalErrorResponseSchemaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'global_error_response_schema' }),
)

export type GlobalErrorResponseSchema = v.InferOutput<typeof GlobalErrorResponseSchemaSchema>

export const GlobalIdSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'global_id' }),
)

export type GlobalId = v.InferOutput<typeof GlobalIdSchema>

export const GoogleAnalyticsSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(v.boolean(), v.description('Indicates if Google Analytics is enabled.')),
        utm_campaign: v.pipe(v.string(), v.description('The name of the campaign.')),
        utm_content: v.pipe(v.string(), v.description('Used to differentiate ads')),
        utm_medium: v.pipe(
          v.string(),
          v.description('Name of the marketing medium (e.g. "Email").'),
        ),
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
  ),
  v.metadata({ ref: 'google_analytics_settings' }),
)

export type GoogleAnalyticsSettings = v.InferOutput<typeof GoogleAnalyticsSettingsSchema>

export const InvalidEmailSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'invalid-email' }),
)

export type InvalidEmail = v.InferOutput<typeof InvalidEmailSchema>

export const IpAccessResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ip-access-response' }),
)

export type IpAccessResponse = v.InferOutput<typeof IpAccessResponseSchema>

export const IpPoolSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description('The name of the IP pool.'),
    ),
  }),
  v.metadata({ ref: 'ip_pool' }),
)

export type IpPool = v.InferOutput<typeof IpPoolSchema>

export const IpPoolResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ name: v.pipe(v.string(), v.description('The name of the IP pool.')) })),
    v.metadata({ examples: [{ name: 'sunt sint enim' }] }),
  ),
  v.metadata({ ref: 'ip_pool_response' }),
)

export type IpPoolResponse = v.InferOutput<typeof IpPoolResponseSchema>

export const IpWarmupResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ip_warmup_response' }),
)

export type IpWarmupResponse = v.InferOutput<typeof IpWarmupResponseSchema>

export const LinkSchema = v.pipe(
  v.partial(v.object({ href: v.string(), rel: v.string() })),
  v.metadata({ ref: 'link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const LinkBranding200ResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'link_branding_200_response' }),
)

export type LinkBranding200Response = v.InferOutput<typeof LinkBranding200ResponseSchema>

export const ListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'list' }),
)

export type List = v.InferOutput<typeof ListSchema>

export const MailBatchIdSchema = v.pipe(
  v.pipe(
    v.object({ batch_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_]/)) }),
    v.metadata({ examples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' }] }),
  ),
  v.metadata({ ref: 'mail_batch_id' }),
)

export type MailBatchId = v.InferOutput<typeof MailBatchIdSchema>

export const MailSettingsAddressWhitelabelSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'mail_settings_address_whitelabel' }),
)

export type MailSettingsAddressWhitelabel = v.InferOutput<
  typeof MailSettingsAddressWhitelabelSchema
>

export const MailSettingsBouncePurgeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'mail_settings_bounce_purge' }),
)

export type MailSettingsBouncePurge = v.InferOutput<typeof MailSettingsBouncePurgeSchema>

export const MailSettingsFooterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'mail_settings_footer' }),
)

export type MailSettingsFooter = v.InferOutput<typeof MailSettingsFooterSchema>

export const MailSettingsForwardBounceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'mail_settings_forward_bounce' }),
)

export type MailSettingsForwardBounce = v.InferOutput<typeof MailSettingsForwardBounceSchema>

export const MailSettingsForwardSpamSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'mail_settings_forward_spam' }),
)

export type MailSettingsForwardSpam = v.InferOutput<typeof MailSettingsForwardSpamSchema>

export const MailSettingsPatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description('The email address of the recipient.')),
        enabled: v.pipe(v.boolean(), v.description('Indicates if the mail setting is enabled.')),
      }),
    ),
    v.metadata({ examples: [{ email: 'email@example.com', enabled: true }] }),
  ),
  v.metadata({ ref: 'mail_settings_patch' }),
)

export type MailSettingsPatch = v.InferOutput<typeof MailSettingsPatchSchema>

export const MailSettingsTemplateSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'mail_settings_template' }),
)

export type MailSettingsTemplate = v.InferOutput<typeof MailSettingsTemplateSchema>

export const MakoEventSchema = v.pipe(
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
  v.metadata({ ref: 'mako_event' }),
)

export type MakoEvent = v.InferOutput<typeof MakoEventSchema>

export const MessageSchema = v.pipe(
  v.pipe(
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
        v.description(
          'IP used to send to the remote MTA. Used by UI to display IP in detailed view',
        ),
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
  ),
  v.metadata({ ref: 'message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MonitorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'monitor' }),
)

export type Monitor = v.InferOutput<typeof MonitorSchema>

export const ParseSettingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'parse-setting' }),
)

export type ParseSetting = v.InferOutput<typeof ParseSettingSchema>

export const PartnerSettingsNewRelicSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'partner_settings_new_relic' }),
)

export type PartnerSettingsNewRelic = v.InferOutput<typeof PartnerSettingsNewRelicSchema>

export const ReplyToEmailObjectSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'reply_to_email_object' }),
)

export type ReplyToEmailObject = v.InferOutput<typeof ReplyToEmailObjectSchema>

export const ReservedFieldDefinitionsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'reserved_field_definitions_response' }),
)

export type ReservedFieldDefinitionsResponse = v.InferOutput<
  typeof ReservedFieldDefinitionsResponseSchema
>

export const ReverseDnsSchema = v.pipe(
  v.pipe(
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
      ip: v.pipe(
        v.string(),
        v.description('The IP address that this Reverse DNS was created for.'),
      ),
      last_validation_attempt_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'A Unix epoch timestamp representing the last time of a validation attempt.',
          ),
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
  ),
  v.metadata({ ref: 'reverse_dns' }),
)

export type ReverseDns = v.InferOutput<typeof ReverseDnsSchema>

export const SegmentQueryJsonSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'segment_query_json' }),
)

export type SegmentQueryJson = v.InferOutput<typeof SegmentQueryJsonSchema>

export const SegmentResponseSchema = v.pipe(
  v.object({
    contacts_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of contacts present in the segment'),
    ),
    contacts_sample: v.pipe(
      v.array(ContactResponseSchema),
      v.description('A subset of all contacts that are in this segment'),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('ISO8601 timestamp of when the object was created'),
    ),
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
  }),
  v.metadata({ ref: 'segment_response' }),
)

export type SegmentResponse = v.InferOutput<typeof SegmentResponseSchema>

export const SegmentSummaryV2Schema = v.pipe(
  v.pipe(v.partial(v.object({ results: v.array(SegmentSummarySchema) })), v.description('')),
  v.metadata({ ref: 'segment_summary_v2' }),
)

export type SegmentSummaryV2 = v.InferOutput<typeof SegmentSummaryV2Schema>

export const SegmentUpdateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'segment_update' }),
)

export type SegmentUpdate = v.InferOutput<typeof SegmentUpdateSchema>

export const SegmentWriteSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    query_dsl: v.pipe(v.string(), v.description('Use this field for adding your query string.')),
  }),
  v.metadata({ ref: 'segment_write' }),
)

export type SegmentWrite = v.InferOutput<typeof SegmentWriteSchema>

export const SenderIdRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sender-id-request' }),
)

export type SenderIdRequest = v.InferOutput<typeof SenderIdRequestSchema>

export const SenderIDSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'senderID' }),
)

export type SenderID = v.InferOutput<typeof SenderIDSchema>

export const SingleContactRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'single-contact-request' }),
)

export type SingleContactRequest = v.InferOutput<typeof SingleContactRequestSchema>

export const SinglesendRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'singlesend_request' }),
)

export type SinglesendRequest = v.InferOutput<typeof SinglesendRequestSchema>

export const SinglesendResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'singlesend_response' }),
)

export type SinglesendResponse = v.InferOutput<typeof SinglesendResponseSchema>

export const SinglesendResponseShortSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'singlesend_response_short' }),
)

export type SinglesendResponseShort = v.InferOutput<typeof SinglesendResponseShortSchema>

export const SinglesendScheduleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'singlesend_schedule' }),
)

export type SinglesendSchedule = v.InferOutput<typeof SinglesendScheduleSchema>

export const SinglesendSearchSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'singlesend_search' }),
)

export type SinglesendSearch = v.InferOutput<typeof SinglesendSearchSchema>

export const SinglesendWarningSchema = v.pipe(
  v.partial(
    v.object({
      warnings: v.array(
        v.partial(v.object({ field: v.string(), message: v.string(), warning_id: v.string() })),
      ),
    }),
  ),
  v.metadata({ ref: 'singlesend_warning' }),
)

export type SinglesendWarning = v.InferOutput<typeof SinglesendWarningSchema>

export const SinglesendsLinkStatsResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'singlesends-link-stats-response' }),
)

export type SinglesendsLinkStatsResponse = v.InferOutput<typeof SinglesendsLinkStatsResponseSchema>

export const SinglesendsResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'singlesends-response' }),
)

export type SinglesendsResponse = v.InferOutput<typeof SinglesendsResponseSchema>

export const SpamReportsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'spam-reports-response' }),
)

export type SpamReportsResponse = v.InferOutput<typeof SpamReportsResponseSchema>

export const SsoCertificateBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.number(),
          v.description('A unique ID assigned to the certificate by SendGrid.'),
        ),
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
  ),
  v.metadata({ ref: 'sso-certificate-body' }),
)

export type SsoCertificateBody = v.InferOutput<typeof SsoCertificateBodySchema>

export const SsoErrorResponseSchema = v.pipe(
  v.array(
    v.partial(
      v.object({ error_id: v.string(), field: v.nullable(v.string()), message: v.string() }),
    ),
  ),
  v.metadata({ ref: 'sso-error-response' }),
)

export type SsoErrorResponse = v.InferOutput<typeof SsoErrorResponseSchema>

export const SsoIntegrationSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'sso-integration' }),
)

export type SsoIntegration = v.InferOutput<typeof SsoIntegrationSchema>

export const SsoTeammateCommonFieldsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'sso-teammate-common-fields' }),
)

export type SsoTeammateCommonFields = v.InferOutput<typeof SsoTeammateCommonFieldsSchema>

export const SsoTeammateRequestSchema = v.pipe(
  v.intersect([
    SsoTeammateCommonFieldsSchema,
    v.object({
      scopes: v.pipe(
        v.array(v.string()),
        v.description('The permission scopes assigned to the Teammate.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'sso-teammate-request' }),
)

export type SsoTeammateRequest = v.InferOutput<typeof SsoTeammateRequestSchema>

export const SsoTeammateResponseSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'sso-teammate-response' }),
)

export type SsoTeammateResponse = v.InferOutput<typeof SsoTeammateResponseSchema>

export const SsoTeammatesPatchResponseSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'sso-teammates-patch-response' }),
)

export type SsoTeammatesPatchResponse = v.InferOutput<typeof SsoTeammatesPatchResponseSchema>

export const StatsAdvancedGlobalStatsSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'stats-advanced-global-stats' }),
)

export type StatsAdvancedGlobalStats = v.InferOutput<typeof StatsAdvancedGlobalStatsSchema>

export const StatsAdvancedStatsBaseSchemaSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        date: v.pipe(v.string(), v.description('The date the stats were gathered.')),
        stats: v.pipe(
          v.array(v.partial(v.object({ metrics: v.object({}) }))),
          v.description('The individual email activity stats.'),
        ),
      }),
    ),
  ),
  v.metadata({ ref: 'stats-advanced-stats-base-schema' }),
)

export type StatsAdvancedStatsBaseSchema = v.InferOutput<typeof StatsAdvancedStatsBaseSchemaSchema>

export const SubscriptionTrackingSettingsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'subscription_tracking_settings' }),
)

export type SubscriptionTrackingSettings = v.InferOutput<typeof SubscriptionTrackingSettingsSchema>

export const SubuserSchema = v.pipe(
  v.pipe(
    v.object({
      disabled: v.pipe(
        v.boolean(),
        v.description('Whether or not the user is enabled or disabled.'),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address to contact this subuser.'),
      ),
      id: v.pipe(v.number(), v.description('The ID of this subuser.')),
      username: v.pipe(
        v.string(),
        v.description('The name by which this subuser will be referred.'),
      ),
    }),
    v.metadata({
      examples: [
        { disabled: false, email: 'example@example.com', id: 1234, username: 'example_subuser' },
      ],
    }),
  ),
  v.metadata({ ref: 'subuser' }),
)

export type Subuser = v.InferOutput<typeof SubuserSchema>

export const SubuserPostSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'subuser_post' }),
)

export type SubuserPost = v.InferOutput<typeof SubuserPostSchema>

export const SubuserStatsSchema = v.pipe(
  v.pipe(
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
                      v.description(
                        'The number of emails that bounced instead of being delivered.',
                      ),
                    ),
                    clicks: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of links that were clicked in your emails.'),
                    ),
                    deferred: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The number of emails that temporarily could not be delivered.',
                      ),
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
  ),
  v.metadata({ ref: 'subuser_stats' }),
)

export type SubuserStats = v.InferOutput<typeof SubuserStatsSchema>

export const SuppressionGroupRequestBaseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'suppression-group-request-base' }),
)

export type SuppressionGroupRequestBase = v.InferOutput<typeof SuppressionGroupRequestBaseSchema>

export const SuppressionGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'suppression_group' }),
)

export type SuppressionGroup = v.InferOutput<typeof SuppressionGroupSchema>

export const SuppressionsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      recipient_emails: v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.description('The array of email addresses to add or find.'),
      ),
    }),
    v.metadata({ examples: [{ recipient_emails: ['test1@example.com', 'test2@example.com'] }] }),
  ),
  v.metadata({ ref: 'suppressions-request' }),
)

export type SuppressionsRequest = v.InferOutput<typeof SuppressionsRequestSchema>

export const ToEmailArraySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'to_email_array' }),
)

export type ToEmailArray = v.InferOutput<typeof ToEmailArraySchema>

export const TransactionalTemplateWarningSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ message: v.pipe(v.string(), v.description('Warning message for the user')) }),
    ),
    v.metadata({ examples: [{ message: 'A sample warning message.' }] }),
  ),
  v.metadata({ ref: 'transactional-template-warning' }),
)

export type TransactionalTemplateWarning = v.InferOutput<typeof TransactionalTemplateWarningSchema>

export const TransactionalTemplatesVersionOutputLeanSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'transactional-templates-version-output-lean' }),
)

export type TransactionalTemplatesVersionOutputLean = v.InferOutput<
  typeof TransactionalTemplatesVersionOutputLeanSchema
>

export const TransactionalTemplatesTemplateLeanSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'transactional-templates-template-lean' }),
)

export type TransactionalTemplatesTemplateLean = v.InferOutput<
  typeof TransactionalTemplatesTemplateLeanSchema
>

export const TransactionalTemplateSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'transactional_template' }),
)

export type TransactionalTemplate = v.InferOutput<typeof TransactionalTemplateSchema>

export const TransactionalTemplateVersionCreateSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'transactional_template_version_create' }),
)

export type TransactionalTemplateVersionCreate = v.InferOutput<
  typeof TransactionalTemplateVersionCreateSchema
>

export const TransactionalTemplateVersionOutputSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ warnings: v.array(TransactionalTemplateWarningSchema) })),
    TransactionalTemplateVersionCreateSchema,
    TransactionalTemplatesVersionOutputLeanSchema,
  ]),
  v.metadata({ ref: 'transactional_template_version_output' }),
)

export type TransactionalTemplateVersionOutput = v.InferOutput<
  typeof TransactionalTemplateVersionOutputSchema
>

export const UserProfileSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'user_profile' }),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const UserScheduledSendStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'user_scheduled_send_status' }),
)

export type UserScheduledSendStatus = v.InferOutput<typeof UserScheduledSendStatusSchema>

export const VerifiedSenderRequestSchemaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'verified-sender-request-schema' }),
)

export type VerifiedSenderRequestSchema = v.InferOutput<typeof VerifiedSenderRequestSchemaSchema>

export const VerifiedSenderResponseSchemaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'verified-sender-response-schema' }),
)

export type VerifiedSenderResponseSchema = v.InferOutput<typeof VerifiedSenderResponseSchemaSchema>

export const WebhookSchema = v.pipe(
  v.object({
    nonce: v.pipe(
      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(32)),
      v.description('The one time nonce to use when "signature" is "hmac-sha1"'),
    ),
    url: v.pipe(v.string(), v.description('The URL to invoke in the webhook')),
  }),
  v.metadata({ ref: 'webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhooksEventWebhookRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'webhooks-event-webhook-request' }),
)

export type WebhooksEventWebhookRequest = v.InferOutput<typeof WebhooksEventWebhookRequestSchema>

export const TraitAuthorizationHeaderAuthorizationParamsSchema = resolver(
  v.optional(v.string(), 'Bearer <<YOUR_API_KEY_HERE>>'),
)
export const TraitAutomationQueryParamsGroupByParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('step_id')),
  ),
)
export const TraitAutomationQueryParamsStepIdsParamsSchema = resolver(
  v.pipe(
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
  ),
)
export const TraitBaseParamsAggregatedByParamsSchema = resolver(
  v.optional(v.picklist(['day', 'total']), 'total'),
)
export const TraitBaseParamsEndDateParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    '',
  ),
)
export const TraitBaseParamsStartDateParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    '',
  ),
)
export const TraitBaseParamsTimezoneParamsSchema = resolver(v.optional(v.string(), 'UTC'))
export const TraitDesignsQueryStringsPageSizeParamsSchema = resolver(
  v.pipe(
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
)
export const TraitDesignsQueryStringsPageTokenParamsSchema = resolver(v.string())
export const TraitDesignsQueryStringsSummaryParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
)
export const TraitOnBehalfOfSubuserOnBehalfOfParamsSchema = resolver(
  v.optional(
    v.string(),
    "The subuser's username. This header generates the API call as if the subuser account was making the call.",
  ),
)
export const TraitPaginationPageSizeParamsSchema = resolver(
  v.pipe(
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
)
export const TraitPaginationPageTokenParamsSchema = resolver(v.string())
export const TraitSinglesendQueryParams2AbPhaseIdParamsSchema = resolver(
  v.picklist(['test', 'send']),
)
export const TraitSinglesendQueryParams2AbVariationIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const TraitSinglesendQueryParams2GroupByParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['ab_variation', 'ab_phase'])),
  ),
)
export const TraitSinglesendQueryParamsGroupByParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['ab_variation', 'ab_phase'])),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetAggregatedByParamsSchema = resolver(
  v.picklist(['day', 'week', 'month']),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetEndDateParamsSchema = resolver(v.string())
export const TraitStatsAdvancedQueryStringsLimitOffsetLimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetOffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetStartDateParamsSchema = resolver(v.string())
export const TraitStatsAdvancedStatsBaseQueryStringsAggregatedByParamsSchema = resolver(
  v.picklist(['day', 'week', 'month']),
)
export const TraitStatsAdvancedStatsBaseQueryStringsEndDateParamsSchema = resolver(v.string())
export const TraitStatsAdvancedStatsBaseQueryStringsStartDateParamsSchema = resolver(v.string())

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
        v.partial(
          v.object({
            errors: v.array(
              v.partial(v.object({ field: v.string(), help: v.object({}), message: v.string() })),
            ),
            id: v.string(),
          }),
        ),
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
      schema: resolver(
        v.partial(v.object({ errors: v.array(v.partial(v.object({ message: v.string() }))) })),
      ),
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
        v.partial(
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
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse401Response = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse403Response = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse404Response = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse500Response = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: '',
}
export const TraitPagination200Response = {
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ _metadata: MetadataSchema }))) },
  },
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
