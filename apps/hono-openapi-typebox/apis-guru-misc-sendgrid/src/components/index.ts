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

export const SendersIdRequestBodySchema = Type.Object(
  {
    address: Type.String({ description: 'The physical address of the sender identity.' }),
    address_2: Type.Optional(
      Type.String({ description: 'Additional sender identity address information.' }),
    ),
    city: Type.String({ description: 'The city of the sender identity.' }),
    country: Type.String({ description: 'The country of the sender identity.' }),
    from: Type.Object({
      email: Type.String({
        description: 'This is where the email will appear to originate from for your recipient',
      }),
      name: Type.String({
        description:
          'This is the name appended to the from email field. IE - Your name or company name.',
      }),
    }),
    nickname: Type.String({
      description: 'A nickname for the sender identity. Not used for sending.',
    }),
    reply_to: Type.Optional(
      Type.Object({
        email: Type.String({ description: 'This is the email that your recipient will reply to.' }),
        name: Type.Optional(
          Type.String({
            description:
              'This is the name appended to the reply to email field. IE - Your name or company name.',
          }),
        ),
      }),
    ),
    state: Type.Optional(Type.String({ description: 'The state of the sender identity.' })),
    zip: Type.Optional(Type.String({ description: 'The zipcode of the sender identity.' })),
  },
  { ref: 'senders-id-request-body' },
)

export type SendersIdRequestBody = Static<typeof SendersIdRequestBodySchema>

export const TNESenderIDSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.Optional(Type.Integer({ description: 'The unique identifier of the sender.' })),
    }),
    SendersIdRequestBodySchema,
    Type.Object({
      created_at: Type.Optional(
        Type.Integer({ description: 'The time the sender identity was created.' }),
      ),
      locked: Type.Optional(
        Type.Boolean({
          description:
            "A sender identity is locked when it is associated with a campaign in the Draft, Scheduled, or In Progress state. You can't update or delete a locked sender identity.",
        }),
      ),
      updated_at: Type.Optional(
        Type.Integer({ description: 'The time the sender identity was last updated.' }),
      ),
      verified: Type.Optional(
        Type.Object(
          {
            reason: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The reason for a verification failure, or null if verification succeeeded or has yet to take place.',
                }),
                Type.Null(),
              ]),
            ),
            status: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the sender identity has been verified. Only verified sender identities can be used to send email.',
              }),
            ),
          },
          { description: 'Only verified sender identities can be used to send email.' },
        ),
      ),
    }),
  ],
  { ref: 'TNE-senderID' },
)

export type TNESenderID = Static<typeof TNESenderIDSchema>

export const MetadataSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ minimum: 0 })),
    next: Type.Optional(Type.String({ format: 'uri' })),
    prev: Type.Optional(Type.String({ format: 'uri' })),
    self: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: '_metadata' },
)

export type Metadata = Static<typeof MetadataSchema>

export const AbbvMessageSchema = Type.Object(
  {
    clicks_count: Type.Integer(),
    from_email: Type.String(),
    last_event_time: Type.String({ description: 'iso 8601 format' }),
    msg_id: Type.String(),
    opens_count: Type.Integer(),
    status: Type.Union([
      Type.Literal('processed'),
      Type.Literal('delivered'),
      Type.Literal('not_delivered'),
    ]),
    subject: Type.String(),
    to_email: Type.String(),
  },
  {
    ref: 'abbv-message',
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
  },
)

export type AbbvMessage = Static<typeof AbbvMessageSchema>

export const AbtestSummarySchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'How long the A/B Testing will last' }),
      expiration_date: Type.Union([
        Type.String({ description: 'Last day to select an A/B Test Winner' }),
        Type.Null(),
      ]),
      test_percentage: Type.Integer({
        description: 'What percentage of your recipient will be included in your A/B testing',
      }),
      type: Type.Union([Type.Literal('subject'), Type.Literal('content')], {
        description: 'What differs between the A/B tests',
      }),
      winner_criteria: Type.Union(
        [Type.Literal('open'), Type.Literal('click'), Type.Literal('manual')],
        { description: 'How the winner will be decided' },
      ),
      winner_selected_at: Type.Union([
        Type.String({ description: 'When the winner was selected' }),
        Type.Null(),
      ]),
      winning_template_id: Type.String({ description: 'Winner of the A/B Test' }),
    },
    { ref: 'abtest_summary' },
  ),
  Type.Null(),
])

export type AbtestSummary = Static<typeof AbtestSummarySchema>

export const AdvancedStatsClicksSchema = Type.Object(
  {
    clicks: Type.Optional(
      Type.Integer({ description: 'The number of links that were clicked in your emails.' }),
    ),
    unique_clicks: Type.Optional(
      Type.Integer({
        description: 'The number of unique recipients who clicked links in your emails.',
      }),
    ),
  },
  { ref: 'advanced_stats_clicks', description: 'The individual events and their stats.' },
)

export type AdvancedStatsClicks = Static<typeof AdvancedStatsClicksSchema>

export const AdvancedStatsOpensSchema = Type.Object(
  {
    opens: Type.Optional(
      Type.Integer({
        description: 'The total number of times your emails were opened by recipients.',
      }),
    ),
    unique_opens: Type.Optional(
      Type.Integer({ description: 'The number of unique recipients who opened your emails.' }),
    ),
  },
  { ref: 'advanced_stats_opens', description: 'The individual events and their stats.' },
)

export type AdvancedStatsOpens = Static<typeof AdvancedStatsOpensSchema>

export const AdvancedStatsClicksOpensSchema = Type.Intersect(
  [AdvancedStatsClicksSchema, AdvancedStatsOpensSchema],
  { ref: 'advanced_stats_clicks_opens', description: 'The individual events and their stats.' },
)

export type AdvancedStatsClicksOpens = Static<typeof AdvancedStatsClicksOpensSchema>

export const AdvancedStatsMailboxProviderSchema = Type.Intersect(
  [
    AdvancedStatsClicksOpensSchema,
    Type.Object(
      {
        blocks: Type.Optional(
          Type.Integer({
            description: 'The number of emails that were not allowed to be delivered by ISPs.',
          }),
        ),
        bounces: Type.Optional(
          Type.Integer({
            description: 'The number of emails that bounced instead of being delivered.',
          }),
        ),
        deferred: Type.Optional(
          Type.Integer({
            description: 'The number of emails that temporarily could not be delivered.',
          }),
        ),
        delivered: Type.Optional(
          Type.Integer({
            description:
              'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
          }),
        ),
        drops: Type.Optional(
          Type.Integer({
            description:
              'The number of emails that were not delivered due to the recipient email address being on a suppression list.',
          }),
        ),
        processed: Type.Optional(
          Type.Integer({
            description:
              'Requests from your website, application, or mail client via SMTP Relay or the Web API that SendGrid processed.',
          }),
        ),
        requests: Type.Optional(
          Type.Integer({
            description: 'The number of emails that were requested to be delivered.',
          }),
        ),
        spam_reports: Type.Optional(
          Type.Integer({ description: 'The number of recipients who marked your email as spam.' }),
        ),
      },
      { description: 'The individual events and their stats.' },
    ),
  ],
  { ref: 'advanced_stats_mailbox_provider', description: 'The individual events and their stats.' },
)

export type AdvancedStatsMailboxProvider = Static<typeof AdvancedStatsMailboxProviderSchema>

export const SegmentStatusResponseSchema = Type.Object(
  {
    error_message: Type.Optional(
      Type.String({
        description: 'Describes any errors that were encountered during query validation',
      }),
    ),
    query_validation: Type.String({
      description: 'Status of query validation. PENDING, VALID, or INVALID',
    }),
  },
  {
    ref: 'segment_status_response',
    description:
      "Segment status indicates whether the segment's contacts will be updated periodically",
  },
)

export type SegmentStatusResponse = Static<typeof SegmentStatusResponseSchema>

export const AllSegmentsResponseSchema = Type.Object(
  {
    _metadata: Type.Optional(MetadataSchema),
    contacts_count: Type.Integer({
      description: 'Total number of contacts present in the segment',
    }),
    created_at: Type.String({ description: 'ISO8601 timestamp of when the object was created' }),
    id: Type.String({
      format: 'uuid',
      minLength: 36,
      maxLength: 36,
      description: 'ID assigned to the segment when created.',
    }),
    name: Type.String({ minLength: 1, maxLength: 100, description: 'Name of the segment.' }),
    next_sample_update: Type.String({
      description: 'ISO8601 timestamp of when the samples will be next updated',
    }),
    parent_list_ids: Type.Array(Type.String(), {
      uniqueItems: true,
      description:
        'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
    }),
    query_version: Type.String({
      description:
        "If not set, segment contains a query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
    }),
    sample_updated_at: Type.String({
      description: 'ISO8601 timestamp of when the samples were last updated',
    }),
    status: SegmentStatusResponseSchema,
    updated_at: Type.String({
      description: 'ISO8601 timestamp of when the object was last updated',
    }),
  },
  { ref: 'all_segments_response' },
)

export type AllSegmentsResponse = Static<typeof AllSegmentsResponseSchema>

export const ApiErrorSchema = Type.Object(
  { error_id: Type.String(), field: Type.String(), message: Type.String() },
  { ref: 'api-error' },
)

export type ApiError = Static<typeof ApiErrorSchema>

export const ApiErrorsSchema = Type.Object(
  { errors: Type.Optional(Type.Array(ApiErrorSchema)) },
  { ref: 'api-errors' },
)

export type ApiErrors = Static<typeof ApiErrorsSchema>

export const ApiKeyNameIdSchema = Type.Object(
  {
    api_key_id: Type.Optional(Type.String({ description: 'The ID of your API Key. ' })),
    name: Type.Optional(Type.String({ description: 'The name of your API Key.' })),
  },
  {
    ref: 'api_key_name_id',
    examples: [{ api_key_id: 'qfTQ6KG0QBiwWdJ0-pCLCA', name: 'Mail Send' }],
  },
)

export type ApiKeyNameId = Static<typeof ApiKeyNameIdSchema>

export const ApiKeyNameIdScopesSchema = Type.Intersect(
  [
    Type.Object({
      scopes: Type.Optional(
        Type.Array(Type.String(), { description: 'The permissions this API Key has access to.' }),
      ),
    }),
    ApiKeyNameIdSchema,
  ],
  {
    ref: 'api_key_name_id_scopes',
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
  },
)

export type ApiKeyNameIdScopes = Static<typeof ApiKeyNameIdScopesSchema>

export const AuthenticationDomainSchema = Type.Object(
  {
    automatic_security: Type.Boolean({
      description: 'Indicates if this authenticated domain uses automated security.',
    }),
    custom_spf: Type.Boolean({
      description: 'Indicates whether this authenticated domain uses custom SPF.',
    }),
    default: Type.Boolean({
      description: 'Indicates if this is the default authenticated domain.',
    }),
    dns: Type.Object(
      {
        dkim1: Type.Object(
          {
            data: Type.String({ description: 'The DNS record.' }),
            host: Type.String({ description: 'The domain that this DNS record was created for.' }),
            type: Type.String({ description: 'The type of DNS record.' }),
            valid: Type.Boolean({ description: 'Indicates if this is a valid DNS record.' }),
          },
          { description: 'A DNS record.' },
        ),
        dkim2: Type.Object(
          {
            data: Type.String({ description: 'The DNS record.' }),
            host: Type.String({ description: 'The domain that this DNS record was created for.' }),
            type: Type.String({ description: 'The type of DNS record.' }),
            valid: Type.Boolean({ description: 'Indicates if this is a valid DNS record.' }),
          },
          { description: 'A DNS record.' },
        ),
        mail_cname: Type.Object(
          {
            data: Type.String({ description: 'The CNAME record.' }),
            host: Type.String({ description: 'The domain that this CNAME is created for.' }),
            type: Type.String({ description: 'The type of DNS record.' }),
            valid: Type.Boolean({ description: 'Indicates if this is a valid CNAME.' }),
          },
          { description: 'The CNAME for your sending domain that points to sendgrid.net.' },
        ),
      },
      { description: 'The DNS records used to authenticate the sending domain.' },
    ),
    domain: Type.String({ description: 'The domain to be authenticated.' }),
    id: Type.Number({ description: 'The ID of the authenticated domain.' }),
    ips: Type.Array(Type.String(), {
      description: 'The IPs to be included in the custom SPF record for this authenticated domain.',
    }),
    legacy: Type.Boolean({
      description:
        "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
    }),
    subdomain: Type.String({ description: 'The subdomain to use for this authenticated domain.' }),
    user_id: Type.Number({
      description: 'The ID of the user that this domain is associated with.',
    }),
    username: Type.String({
      description: 'The username that this domain will be associated with.',
    }),
    valid: Type.Boolean({ description: 'Indicates if this is a valid authenticated domain.' }),
  },
  {
    ref: 'authentication_domain',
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
  },
)

export type AuthenticationDomain = Static<typeof AuthenticationDomainSchema>

export const LinkTrackingMetadataSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Number({
        description: 'The number of items in the entire list, i.e., across all pages.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
      }),
    ),
    prev: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the current page of results.' }),
    ),
  },
  { ref: 'link-tracking-metadata' },
)

export type LinkTrackingMetadata = Static<typeof LinkTrackingMetadataSchema>

export const AutomationsLinkStatsResponseSchema = Type.Object(
  {
    _metadata: LinkTrackingMetadataSchema,
    results: Type.Array(
      Type.Object({
        clicks: Type.Integer({
          minimum: 1,
          description: 'The number of clicks on this particular link.',
        }),
        step_id: Type.String({
          format: 'uuid',
          description:
            'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
        }),
        url: Type.String({
          format: 'uri',
          description:
            'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
        }),
        url_location: Type.Optional(
          Type.Integer({
            minimum: 0,
            description:
              'This is the location of the link clicked in each Automation step. Links are located according to their position within the message; the topmost link has index `0`.',
          }),
        ),
      }),
      { description: '' },
    ),
    total_clicks: Type.Integer(),
  },
  { ref: 'automations-link-stats-response' },
)

export type AutomationsLinkStatsResponse = Static<typeof AutomationsLinkStatsResponseSchema>

export const Metadata2Schema = Type.Object(
  {
    count: Type.Optional(
      Type.Number({
        description: 'The number of items in the entire list, i.e., across all pages.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
      }),
    ),
    prev: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the current page of results.' }),
    ),
  },
  { ref: 'metadata' },
)

export type Metadata2 = Static<typeof Metadata2Schema>

export const MetricsSchema = Type.Object(
  {
    bounce_drops: Type.Integer(),
    bounces: Type.Integer(),
    clicks: Type.Integer(),
    delivered: Type.Integer(),
    invalid_emails: Type.Integer(),
    opens: Type.Integer(),
    requests: Type.Integer(),
    spam_report_drops: Type.Integer(),
    spam_reports: Type.Integer(),
    unique_clicks: Type.Integer(),
    unique_opens: Type.Integer(),
    unsubscribes: Type.Integer(),
  },
  { ref: 'metrics' },
)

export type Metrics = Static<typeof MetricsSchema>

export const AutomationsResponseSchema = Type.Object(
  {
    _metadata: Type.Optional(Metadata2Schema),
    results: Type.Array(
      Type.Object({
        aggregation: Type.Optional(
          Type.String({
            description:
              'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
            default: 'total',
          }),
        ),
        id: Type.String({
          format: 'uuid',
          description: 'This is the ID of the Automation you are requesting stats for.',
        }),
        stats: Type.Optional(MetricsSchema),
        step_id: Type.Optional(
          Type.String({
            description:
              'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
            default: 'all',
          }),
        ),
      }),
    ),
  },
  { ref: 'automations-response' },
)

export type AutomationsResponse = Static<typeof AutomationsResponseSchema>

export const BlocksResponseSchema = Type.Array(
  Type.Object({
    created: Type.Integer({
      description:
        'A Unix timestamp indicating when the email address was added to the blocks list.',
    }),
    email: Type.String({
      format: 'email',
      description: 'The email address that was added to the block list.',
    }),
    reason: Type.String({ description: 'An explanation for the reason of the block.' }),
    status: Type.String({ description: 'The status of the block.' }),
  }),
  {
    ref: 'blocks-response',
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
  },
)

export type BlocksResponse = Static<typeof BlocksResponseSchema>

export const BounceResponseSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Number({
        description: 'The unix timestamp for when the bounce record was created at SendGrid.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'The email address that was added to the bounce list.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the bounce. This typically will be a bounce code, an enhanced code, and a description.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'Enhanced SMTP bounce response' })),
  },
  {
    ref: 'bounce_response',
    examples: [
      {
        created: 1250337600,
        email: 'example@example.com',
        reason:
          "550 5.1.1 The email account that you tried to reach does not exist. Please try double-checking the recipient's email address for typos or unnecessary spaces. Learn more at  https://support.google.com/mail/answer/6596 o186si2389584ioe.63 - gsmtp ",
        status: '5.1.1',
      },
    ],
  },
)

export type BounceResponse = Static<typeof BounceResponseSchema>

export const CampaignRequestSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'The categories you would like associated to this campaign.',
        }),
        Type.Null(),
      ]),
    ),
    custom_unsubscribe_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This is the url of the custom unsubscribe page that you provide for customers to unsubscribe from your suppression groups.',
        }),
        Type.Null(),
      ]),
    ),
    editor: Type.Optional(
      Type.Union([Type.Literal('code'), Type.Literal('design')], {
        description: 'The editor used in the UI.',
      }),
    ),
    html_content: Type.Optional(
      Type.Union([Type.String({ description: 'The HTML of your marketing email.' }), Type.Null()]),
    ),
    ip_pool: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The pool of IPs that you would like to send this email from.',
        }),
        Type.Null(),
      ]),
    ),
    list_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'The IDs of the lists you are sending this campaign to. You can have both segment IDs and list IDs',
        }),
        Type.Null(),
      ]),
    ),
    plain_content: Type.Optional(
      Type.Union([
        Type.String({ description: 'The plain text content of your emails.' }),
        Type.Null(),
      ]),
    ),
    segment_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'The segment IDs that you are sending this list to. You can have both segment IDs and list IDs. Segments are limited to 10 segment IDs.',
        }),
        Type.Null(),
      ]),
    ),
    sender_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The ID of the "sender" identity that you have created. Your recipients will see this as the "from" on your marketing emails.',
        }),
        Type.Null(),
      ]),
    ),
    subject: Type.Optional(
      Type.Union([
        Type.String({ description: 'The subject of your campaign that your recipients will see.' }),
        Type.Null(),
      ]),
    ),
    suppression_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The suppression group that this marketing email belongs to, allowing recipients to opt-out of emails of this type.',
        }),
        Type.Null(),
      ]),
    ),
    title: Type.String({
      description:
        'The display title of your campaign. This will be viewable by you in the Marketing Campaigns UI.',
    }),
  },
  {
    ref: 'campaign_request',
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
  },
)

export type CampaignRequest = Static<typeof CampaignRequestSchema>

export const CampaignResponseSchema = Type.Intersect(
  [
    CampaignRequestSchema,
    Type.Object({
      id: Type.Optional(Type.Integer()),
      status: Type.String({ description: 'The status of your campaign.' }),
    }),
  ],
  { ref: 'campaign_response' },
)

export type CampaignResponse = Static<typeof CampaignResponseSchema>

export const CategoryStatsSchema = Type.Object(
  {
    date: Type.String({ description: 'The date the statistics were gathered.' }),
    stats: Type.Optional(
      Type.Array(
        Type.Object({
          metrics: Type.Optional(
            Type.Object({
              blocks: Type.Integer({
                description: 'The number of emails that were not allowed to be delivered by ISPs.',
              }),
              bounce_drops: Type.Integer({
                description: 'The number of emails that were dropped because of a bounce.',
              }),
              bounces: Type.Integer({
                description: 'The number of emails that bounced instead of being delivered.',
              }),
              clicks: Type.Integer({ description: 'The number of links that were clicked.' }),
              deferred: Type.Integer({
                description: 'The number of emails that temporarily could not be delivered.',
              }),
              delivered: Type.Integer({
                description:
                  'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
              }),
              invalid_emails: Type.Integer({
                description:
                  'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
              }),
              opens: Type.Integer({
                description: 'The total number of times your emails were opened by recipients.',
              }),
              processed: Type.Integer({
                description:
                  'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
              }),
              requests: Type.Integer({
                description: 'The number of emails that were requested to be delivered.',
              }),
              spam_report_drops: Type.Integer({
                description:
                  'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
              }),
              spam_reports: Type.Integer({
                description: 'The number of recipients who marked your email as spam.',
              }),
              unique_clicks: Type.Integer({
                description: 'The number of unique recipients who clicked links in your emails.',
              }),
              unique_opens: Type.Integer({
                description: 'The number of unique recipients who opened your emails.',
              }),
              unsubscribe_drops: Type.Integer({
                description:
                  'The number of emails dropped due to a recipient unsubscribing from your emails.',
              }),
              unsubscribes: Type.Integer({
                description: 'The number of recipients who unsubscribed from your emails.',
              }),
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the category.' })),
          type: Type.String({ description: 'How you are segmenting your statistics.' }),
        }),
      ),
    ),
  },
  {
    ref: 'category_stats',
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
  },
)

export type CategoryStats = Static<typeof CategoryStatsSchema>

export const CcBccEmailObjectSchema = Type.Object(
  {
    email: Type.String({ format: 'email', description: "The intended recipient's email address." }),
    name: Type.Optional(Type.String({ description: "The intended recipient's name." })),
  },
  { ref: 'cc_bcc_email_object', examples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] },
)

export type CcBccEmailObject = Static<typeof CcBccEmailObjectSchema>

export const ClickTrackingSchema = Type.Object(
  {
    enable_text: Type.Boolean({
      description: 'Indicates if click tracking is enabled for plain text emails.',
    }),
    enabled: Type.Boolean({ description: 'Indicates if click tracking is enabled or disabled.' }),
  },
  { ref: 'click-tracking', examples: [{ enable_text: false, enabled: false }] },
)

export type ClickTracking = Static<typeof ClickTrackingSchema>

export const SelfmetadataSchema = Type.Object(
  { self: Type.Optional(Type.String({ description: 'A link to this object.' })) },
  { ref: 'selfmetadata' },
)

export type Selfmetadata = Static<typeof SelfmetadataSchema>

export const CustomFieldsByNameSchema = Type.Object(
  {},
  {
    ref: 'custom-fields-by-name',
    examples: [
      {
        birthday: '2002-10-02T15:00:00Z',
        favoriteQuote: 'Coffee is a beverage that puts one to sleep when not drank.',
        shoe_size: 9.5,
      },
    ],
  },
)

export type CustomFieldsByName = Static<typeof CustomFieldsByNameSchema>

export const ContactDetailsSchema = Type.Object(
  {
    _metadata: Type.Optional(SelfmetadataSchema),
    address_line_1: Type.Optional(Type.String()),
    address_line_2: Type.Optional(Type.String()),
    alternate_emails: Type.Optional(Type.Array(Type.String())),
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    created_at: Type.String({ description: 'The ISO8601 timestamp when the contact was created.' }),
    custom_fields: Type.Optional(CustomFieldsByNameSchema),
    email: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    id: Type.String(),
    last_name: Type.Optional(Type.String()),
    list_ids: Type.Array(Type.String()),
    postal_code: Type.Optional(Type.String()),
    state_province_region: Type.Optional(Type.String()),
    updated_at: Type.String({ description: 'The ISO8601 timestamp when the contact was updated.' }),
  },
  { ref: 'contact-details' },
)

export type ContactDetails = Static<typeof ContactDetailsSchema>

export const ContactDetails2Schema = Type.Object(
  {
    _metadata: Type.Optional(SelfmetadataSchema),
    address_line_1: Type.Optional(Type.String()),
    address_line_2: Type.Optional(Type.String()),
    alternate_emails: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'email' })), Type.Null()]),
    ),
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    created_at: Type.String({ format: 'date-time' }),
    custom_fields: Type.Optional(Type.Object({})),
    email: Type.Optional(Type.String({ format: 'email' })),
    facebook: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    id: Type.String({ format: 'uuid', minLength: 36, maxLength: 36 }),
    last_name: Type.Optional(Type.String()),
    line: Type.Optional(Type.String()),
    list_ids: Type.Array(Type.String({ format: 'uuid' })),
    phone_number: Type.Optional(Type.String()),
    postal_code: Type.Optional(Type.String()),
    segment_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    state_province_region: Type.Optional(Type.String()),
    unique_name: Type.Optional(Type.String()),
    updated_at: Type.String({ format: 'date-time' }),
    whatsapp: Type.Optional(Type.String()),
  },
  { ref: 'contact-details2' },
)

export type ContactDetails2 = Static<typeof ContactDetails2Schema>

export const ContactDetails3Schema = Type.Object(
  {
    _metadata: Type.Optional(SelfmetadataSchema),
    address_line_1: Type.Optional(Type.String()),
    address_line_2: Type.Optional(Type.String()),
    alternate_emails: Type.Optional(Type.Array(Type.String())),
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    created_at: Type.String(),
    custom_fields: Type.Optional(Type.Object({})),
    email: Type.Optional(Type.String()),
    facebook: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    id: Type.String(),
    last_name: Type.Optional(Type.String()),
    line: Type.Optional(Type.String()),
    list_ids: Type.Array(Type.String()),
    phone_number: Type.Optional(Type.String()),
    postal_code: Type.Optional(Type.String()),
    segment_ids: Type.Array(Type.String()),
    state_province_region: Type.Optional(Type.String()),
    unique_name: Type.Optional(Type.String()),
    updated_at: Type.String(),
    whatsapp: Type.Optional(Type.String()),
  },
  { ref: 'contact-details3' },
)

export type ContactDetails3 = Static<typeof ContactDetails3Schema>

export const ContactExportSchema = Type.Object(
  {
    _metadata: Type.Optional(Metadata2Schema),
    completed_at: Type.Optional(
      Type.String({ description: 'The ISO8601 timestamp when the export was completed.' }),
    ),
    contact_count: Type.Optional(
      Type.Integer({ description: 'The total number of exported contacts.' }),
    ),
    created_at: Type.String({ description: 'The ISO8601 timestamp when the export was begun.' }),
    expires_at: Type.String({
      description: 'The ISO8601 timestamp when the exported file on S3 will expire.',
    }),
    id: Type.String(),
    message: Type.Optional(
      Type.String({ description: 'A human readable message if the status is `failure`.' }),
    ),
    status: Type.Union([Type.Literal('pending'), Type.Literal('ready'), Type.Literal('failure')], {
      description: "The export job's status. Allowed values: `pending`, `ready`, or `failure`.",
    }),
    updated_at: Type.String({ description: 'The ISO8601 timestamp when the export was updated.' }),
    urls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'One or more download URLs for the contact file if the status is `ready`.',
      }),
    ),
  },
  { ref: 'contact-export' },
)

export type ContactExport = Static<typeof ContactExportSchema>

export const ContactImportSchema = Type.Object(
  {
    finished_at: Type.Optional(
      Type.String({ description: 'The ISO8601 timestamp when the job was finished.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The job ID.' })),
    job_type: Type.Optional(
      Type.String({ description: 'The job type. Allowed values: `upsert`, or `delete`.' }),
    ),
    results: Type.Optional(
      Type.Object(
        {
          created_count: Type.Optional(
            Type.Number({ description: 'Created contact count from the import.' }),
          ),
          deleted_count: Type.Optional(
            Type.Number({ description: 'Count of deleted contacts that resulted in error.' }),
          ),
          errored_count: Type.Optional(
            Type.Number({ description: 'Count of imported contacts that resulted in error.' }),
          ),
          errors_url: Type.Optional(
            Type.String({
              description:
                'The download URL of the file which provides information about any errors.',
            }),
          ),
          requested_count: Type.Optional(
            Type.Number({ description: 'Requested contact count from the import.' }),
          ),
          updated_count: Type.Optional(
            Type.Number({ description: 'Updated contact count from the import.' }),
          ),
        },
        { description: 'Result map of the import job.' },
      ),
    ),
    started_at: Type.Optional(
      Type.String({ description: 'The ISO8601 timestamp when the job was created.' }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The job state. Allowed values: `pending`, `completed`, `errored`, or `failed`.',
      }),
    ),
  },
  { ref: 'contact-import' },
)

export type ContactImport = Static<typeof ContactImportSchema>

export const CustomFieldsByIdSchema = Type.Object(
  {},
  {
    ref: 'custom-fields-by-id',
    examples: [
      {
        e2: 'Coffee is a beverage that puts one to sleep when not drank.',
        w1: '2002-10-02T15:00:00Z',
        w33: 9.5,
      },
    ],
  },
)

export type CustomFieldsById = Static<typeof CustomFieldsByIdSchema>

export const ContactRequestSchema = Type.Object(
  {
    address_line_1: Type.Optional(
      Type.String({ maxLength: 100, description: 'The first line of the address.' }),
    ),
    address_line_2: Type.Optional(
      Type.String({ maxLength: 100, description: 'An optional second line for the address.' }),
    ),
    alternate_emails: Type.Optional(
      Type.Array(Type.String({ maxLength: 254 }), {
        minItems: 0,
        maxItems: 5,
        description: 'Additional emails associated with the contact.',
      }),
    ),
    city: Type.Optional(Type.String({ maxLength: 60, description: "The contact's city." })),
    country: Type.Optional(
      Type.String({
        maxLength: 50,
        description: "The contact's country. Can be a full name or an abbreviation.",
      }),
    ),
    custom_fields: Type.Optional(CustomFieldsByIdSchema),
    email: Type.String({
      maxLength: 254,
      description: "The contact's primary email. This is required to be a valid email.",
    }),
    first_name: Type.Optional(
      Type.String({ maxLength: 50, description: "The contact's personal name." }),
    ),
    last_name: Type.Optional(
      Type.String({ maxLength: 50, description: "The contact's family name." }),
    ),
    postal_code: Type.Optional(
      Type.String({ description: "The contact's ZIP code or other postal code." }),
    ),
    state_province_region: Type.Optional(
      Type.String({ maxLength: 50, description: "The contact's state, province, or region." }),
    ),
  },
  { ref: 'contact-request' },
)

export type ContactRequest = Static<typeof ContactRequestSchema>

export const ContactSummarySchema = Type.Object(
  {
    _metadata: Type.Optional(SelfmetadataSchema),
    created_at: Type.Number({ description: 'Unix Epoch Timestamp.' }),
    email: Type.Optional(Type.String({ description: 'Primary email address.' })),
    first_name: Type.Optional(Type.String()),
    id: Type.String({ description: 'Contact UUID.' }),
    last_name: Type.Optional(Type.String()),
    list_ids: Type.Array(Type.String(), { description: 'List UUID linked with this contact.' }),
    updated_at: Type.Number({ description: 'Unix Epoch Timestamp.' }),
  },
  { ref: 'contact-summary' },
)

export type ContactSummary = Static<typeof ContactSummarySchema>

export const ContactResponseSchema = Type.Object(
  {
    address_line_1: Type.String({
      minLength: 0,
      description: 'First line of address of the contact. This is a reserved field.',
    }),
    address_line_2: Type.String({
      minLength: 0,
      description: 'Second line of address of the contact. This is a reserved field.',
    }),
    alternate_emails: Type.Array(Type.String({ format: 'email', minLength: 3, maxLength: 254 }), {
      minItems: 0,
      uniqueItems: true,
      description: 'Alternate emails of the contact. This is a reserved field.',
    }),
    city: Type.String({
      pattern: '^[a-zA-Z\\u0080-\\u024F\\s\\/\\-\\)\\(\\`\\.\\"\\\']+$',
      minLength: 0,
      description: 'City associated with the contact. This is a reserved field.',
    }),
    country: Type.String({
      minLength: 0,
      description: 'Country associated with the address of the contact. This is a reserved field.',
    }),
    custom_fields: Type.Object(
      {
        '': Type.Optional(Type.String()),
        custom_field_name1: Type.Optional(Type.String({ minLength: 0 })),
        custom_field_name2: Type.Optional(Type.String({ minLength: 0 })),
      },
      {
        minProperties: 0,
        description:
          'The user may choose to create up to 120 custom fields or none at all. This is not a reserved field.',
      },
    ),
    email: Type.String({
      format: 'email',
      minLength: 3,
      maxLength: 254,
      description: 'Email of the contact. This is a reserved field.',
    }),
    first_name: Type.String({
      minLength: 1,
      description: 'First name of the contact. This is a reserved field.',
    }),
    id: Type.String({
      format: 'uuid',
      pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
      maxLength: 36,
      description: 'ID assigned to a contact when added to the system.',
    }),
    last_name: Type.String({
      minLength: 1,
      description: 'Last name of the contact. This is a reserved field.',
    }),
    list_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        uniqueItems: true,
        description: 'IDs of all lists the contact is part of',
      }),
    ),
    postal_code: Type.Integer({
      description: 'Zipcode associated with the address of the contact. This is a reserved field.',
    }),
    segment_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        uniqueItems: true,
        description: 'IDs of all segments the contact is part of',
      }),
    ),
    state_province_region: Type.String({
      minLength: 0,
      description: 'State associated with the contact. This is a reserved field.',
    }),
  },
  {
    ref: 'contact_response',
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
  },
)

export type ContactResponse = Static<typeof ContactResponseSchema>

export const ContactdbCustomFieldSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the field' })),
    type: Type.Optional(
      Type.Union([Type.Literal('date'), Type.Literal('text'), Type.Literal('number')], {
        description: 'The type of the field.',
      }),
    ),
  },
  { ref: 'contactdb_custom_field', examples: [{ name: 'first_name', type: 'text' }] },
)

export type ContactdbCustomField = Static<typeof ContactdbCustomFieldSchema>

export const ContactdbCustomFieldWithIdSchema = Type.Intersect(
  [
    ContactdbCustomFieldSchema,
    Type.Object({ id: Type.Optional(Type.Number({ description: 'The ID of the custom field.' })) }),
  ],
  { ref: 'contactdb_custom_field_with_id' },
)

export type ContactdbCustomFieldWithId = Static<typeof ContactdbCustomFieldWithIdSchema>

export const ContactdbCustomFieldWithIdValueSchema = Type.Intersect(
  [
    ContactdbCustomFieldWithIdSchema,
    Type.Object({
      value: Type.Optional(
        Type.Union([
          Type.String({ description: "The value of this recipient's custom field" }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'contactdb_custom_field_with_id_value' },
)

export type ContactdbCustomFieldWithIdValue = Static<typeof ContactdbCustomFieldWithIdValueSchema>

export const ContactdbListSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The reference ID of your list.' }),
    name: Type.String({
      description:
        'The name of your list. Must be unique against all other list and segment names.',
    }),
    recipient_count: Type.Integer({
      description: 'The count of recipients currently in the list.',
    }),
  },
  { ref: 'contactdb_list', examples: [{ id: 1, name: 'listname', recipient_count: 0 }] },
)

export type ContactdbList = Static<typeof ContactdbListSchema>

export const ContactdbRecipientSchema = Type.Object(
  {
    recipients: Type.Optional(
      Type.Array(
        Type.Object({
          created_at: Type.Optional(
            Type.Number({
              description: 'The time this record was created in your contactdb, in unixtime.',
            }),
          ),
          custom_fields: Type.Optional(
            Type.Array(ContactdbCustomFieldWithIdValueSchema, {
              description: 'The custom fields assigned to this recipient and their values.',
            }),
          ),
          email: Type.String({
            format: 'email',
            description:
              'The email address of this recipient. This is a default custom field that SendGrid provides.',
          }),
          first_name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The first name of this recipient. This is a default custom field that SendGrid provides.',
              }),
              Type.Null(),
            ]),
          ),
          id: Type.Optional(Type.String({ description: 'The ID of this recipient.' })),
          last_clicked: Type.Optional(
            Type.Union([
              Type.Number({
                description:
                  'The last time this recipient clicked a link from one of your campaigns, in unixtime.',
              }),
              Type.Null(),
            ]),
          ),
          last_emailed: Type.Optional(
            Type.Union([
              Type.Number({
                description:
                  'The last time this user was emailed by one of your campaigns, in unixtime.',
              }),
              Type.Null(),
            ]),
          ),
          last_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The last name of the recipient.' }),
              Type.Null(),
            ]),
          ),
          last_opened: Type.Optional(
            Type.Union([
              Type.Number({
                description: 'The last time this recipient opened an email from you, in unixtime.',
              }),
              Type.Null(),
            ]),
          ),
          updated_at: Type.Optional(
            Type.Number({ description: "The last update date for this recipient's record." }),
          ),
        }),
      ),
    ),
  },
  { ref: 'contactdb_recipient' },
)

export type ContactdbRecipient = Static<typeof ContactdbRecipientSchema>

export const ContactdbRecipientCountSchema = Type.Object(
  { recipient_count: Type.Number({ description: 'The count of recipients.' }) },
  { ref: 'contactdb_recipient_count', examples: [{ recipient_count: 1234 }] },
)

export type ContactdbRecipientCount = Static<typeof ContactdbRecipientCountSchema>

export const ContactdbRecipientResponseSchema = Type.Object(
  {
    error_count: Type.Optional(
      Type.Number({
        description: 'The number of errors found while adding recipients.',
        default: 0,
      }),
    ),
    error_indices: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'The indices of the recipient(s) sent that caused the error. ',
        default: [],
      }),
    ),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          error_indices: Type.Optional(Type.Array(Type.Number())),
          message: Type.Optional(Type.String()),
        }),
      ),
    ),
    new_count: Type.Optional(
      Type.Number({
        description: 'The count of new recipients added to the contactdb.',
        default: 0,
      }),
    ),
    persisted_recipients: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The recipient IDs of the recipients that already existed from this request.',
        default: [],
      }),
    ),
    updated_count: Type.Optional(
      Type.Number({
        description: 'The recipients who were updated from this request.',
        default: 0,
      }),
    ),
  },
  {
    ref: 'contactdb_recipient_response',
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
  },
)

export type ContactdbRecipientResponse = Static<typeof ContactdbRecipientResponseSchema>

export const ContactdbSegmentsConditionsSchema = Type.Object(
  {
    and_or: Type.Optional(Type.Union([Type.Literal('and'), Type.Literal('or'), Type.Literal('')])),
    field: Type.String(),
    operator: Type.Union([
      Type.Literal('eq'),
      Type.Literal('ne'),
      Type.Literal('lt'),
      Type.Literal('gt'),
      Type.Literal('contains'),
    ]),
    value: Type.String(),
  },
  { ref: 'contactdb_segments_conditions' },
)

export type ContactdbSegmentsConditions = Static<typeof ContactdbSegmentsConditionsSchema>

export const ContactdbSegmentsSchema = Type.Object(
  {
    conditions: Type.Array(ContactdbSegmentsConditionsSchema, {
      description: 'The conditions for a recipient to be included in this segment.',
    }),
    list_id: Type.Optional(
      Type.Integer({
        description:
          'The list id from which to make this segment. Not including this ID will mean your segment is created from the main contactdb rather than a list.',
      }),
    ),
    name: Type.String({ description: 'The name of this segment.' }),
    recipient_count: Type.Optional(
      Type.Number({
        description:
          'The count of recipients in this list. This is not included on creation of segments.',
      }),
    ),
  },
  {
    ref: 'contactdb_segments',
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
  },
)

export type ContactdbSegments = Static<typeof ContactdbSegmentsSchema>

export const ContactdbSegmentsWithIdSchema = Type.Intersect(
  [
    Type.Object({ id: Type.Number({ description: 'The ID of the segment.' }) }),
    ContactdbSegmentsSchema,
  ],
  { ref: 'contactdb_segments_with_id' },
)

export type ContactdbSegmentsWithId = Static<typeof ContactdbSegmentsWithIdSchema>

export const ContactsSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    address2: Type.Optional(Type.Object({})),
    city: Type.Optional(Type.String()),
    company: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
    phone: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    zip: Type.Optional(Type.String()),
  },
  { ref: 'contacts' },
)

export type Contacts = Static<typeof ContactsSchema>

export const CreateIntegrationRequestSchema = Type.Object(
  {
    completed_integration: Type.Optional(
      Type.Boolean({ description: 'Indicates if the integration is complete.' }),
    ),
    enabled: Type.Boolean({ description: 'Indicates if the integration is enabled.' }),
    entity_id: Type.String({
      description:
        'An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI.',
    }),
    name: Type.String({
      description:
        'The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid)',
    }),
    signin_url: Type.String({
      description:
        'The IdP\'s SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI.',
    }),
    signout_url: Type.String({
      description:
        'This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out.',
    }),
  },
  { ref: 'create-integration-request' },
)

export type CreateIntegrationRequest = Static<typeof CreateIntegrationRequestSchema>

export const CredentialsSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Object({
        api: Type.Optional(Type.String()),
        mail: Type.Optional(Type.String()),
        web: Type.Optional(Type.String()),
      }),
    ),
    username: Type.Optional(Type.String()),
  },
  {
    ref: 'credentials',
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
  },
)

export type Credentials = Static<typeof CredentialsSchema>

export const CustomFieldDefinitionsResponseSchema = Type.Object(
  {
    field_type: Type.Union([Type.Literal('Text'), Type.Literal('Number'), Type.Literal('Date')]),
    id: Type.String(),
    name: Type.String({ minLength: 1, maxLength: 100 }),
  },
  {
    ref: 'custom_field_definitions_response',
    examples: [{ field_type: 'Date', id: 'a1_D', name: 'custom_field_name' }],
  },
)

export type CustomFieldDefinitionsResponse = Static<typeof CustomFieldDefinitionsResponseSchema>

export const DesignDuplicateInputSchema = Type.Object(
  {
    editor: Type.Optional(
      Type.Union([Type.Literal('code'), Type.Literal('design')], {
        description: 'The editor used in the UI.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the new design.',
        default: 'Duplicate: <original design name>',
      }),
    ),
  },
  {
    ref: 'design-duplicate-input',
    examples: [{ editor: 'design', name: 'Ahoy, Cake or Pie Cafe!' }],
  },
)

export type DesignDuplicateInput = Static<typeof DesignDuplicateInputSchema>

export const DesignCommonFieldsSchema = Type.Intersect(
  [
    DesignDuplicateInputSchema,
    Type.Object({
      categories: Type.Optional(
        Type.Array(Type.String({ maxLength: 255 }), {
          maxItems: 10,
          uniqueItems: true,
          description: 'The list of categories applied to the design',
        }),
      ),
      generate_plain_content: Type.Optional(
        Type.Boolean({
          description:
            'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          default: true,
        }),
      ),
      subject: Type.Optional(
        Type.String({ maxLength: 5000, description: 'Subject of the Design.' }),
      ),
    }),
  ],
  { ref: 'design-common-fields' },
)

export type DesignCommonFields = Static<typeof DesignCommonFieldsSchema>

export const DesignInputSchema = Type.Intersect(
  [
    DesignDuplicateInputSchema,
    DesignCommonFieldsSchema,
    Type.Object({
      html_content: Type.String({
        maxLength: 1048576,
        description: 'The HTML content of the Design.',
      }),
      plain_content: Type.Optional(
        Type.String({
          maxLength: 1048576,
          description: 'Plain text content of the Design.',
          default: '<generated from html_content if left empty>',
        }),
      ),
    }),
  ],
  {
    ref: 'design-input',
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
  },
)

export type DesignInput = Static<typeof DesignInputSchema>

export const DesignOutputSummarySchema = Type.Intersect(
  [
    Type.Object({
      created_at: Type.Optional(Type.String({ description: 'Datetime that Design was created.' })),
      id: Type.Optional(Type.String({ format: 'uuid', description: 'ID of the Design.' })),
      thumbnail_url: Type.Optional(
        Type.String({ description: "A Thumbnail preview of the template's html content." }),
      ),
      updated_at: Type.Optional(
        Type.String({ description: 'Datetime that Design was last updated.' }),
      ),
    }),
    DesignDuplicateInputSchema,
    DesignCommonFieldsSchema,
  ],
  {
    ref: 'design-output-summary',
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
  },
)

export type DesignOutputSummary = Static<typeof DesignOutputSummarySchema>

export const DesignOutputSchema = Type.Intersect([DesignOutputSummarySchema, DesignInputSchema], {
  ref: 'design-output',
})

export type DesignOutput = Static<typeof DesignOutputSchema>

export const DomainAuthentication200ResponseSchema = Type.Array(
  Type.Intersect([
    AuthenticationDomainSchema,
    Type.Object({
      last_validation_attempt_at: Type.Optional(
        Type.Integer({
          description: 'A Unix epoch timestamp representing the last time of a validation attempt.',
        }),
      ),
      subusers: Type.Optional(
        Type.Array(
          Type.Object({
            user_id: Type.Optional(
              Type.Integer({
                description:
                  'The ID of the subuser that this authenticated domain will be associated with.',
              }),
            ),
            username: Type.Optional(
              Type.String({
                description:
                  'The username of the subuser that this authenticated domain is associated with.',
              }),
            ),
          }),
        ),
      ),
    }),
  ]),
  {
    ref: 'domain-authentication-200-response',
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
  },
)

export type DomainAuthentication200Response = Static<typeof DomainAuthentication200ResponseSchema>

export const DomainAuthenticationDomainSpfSchema = Type.Object(
  {
    automatic_security: Type.Boolean({
      description: 'Indicates if this authenticated domain uses automated security.',
    }),
    custom_spf: Type.Boolean({
      description: 'Indicates if this authenticated domain uses custom SPF.',
    }),
    default: Type.Boolean({ description: 'Indicates if this is the default domain.' }),
    dns: Type.Object(
      {
        dkim: Type.Object(
          {
            data: Type.String({ description: 'The DKIM record.' }),
            host: Type.String({ description: 'The DNS labels for the DKIM signature.' }),
            type: Type.String({ description: 'The type of data in the DKIM record.' }),
            valid: Type.Boolean({ description: 'Indicates if the DKIM record is valid.' }),
          },
          { description: 'The DKIM record for messages sent using this authenticated domain.' },
        ),
        domain_spf: Type.Object(
          {
            data: Type.String({ description: 'The SPF record.' }),
            host: Type.String({
              description: 'The root domain that this SPF record will be used to authenticate.',
            }),
            type: Type.String({ description: 'The type of data in the SPF record.' }),
            valid: Type.Boolean({ description: 'Indicates if the SPF record is valid.' }),
          },
          { description: 'The SPF record for the root domain.' },
        ),
        mail_server: Type.Object(
          {
            data: Type.String({
              description:
                'The mail server responsible for accepting messages from the sending domain.',
            }),
            host: Type.String({ description: 'The domain sending the messages.' }),
            type: Type.String({ description: 'They type of DNS record.' }),
            valid: Type.Boolean({ description: 'Indicates if this is a valid DNS record.' }),
          },
          {
            description:
              'Designates which mail server is responsible for accepting messages from a domain.',
          },
        ),
        subdomain_spf: Type.Object(
          {
            data: Type.String({ description: 'The SPF record.' }),
            host: Type.String({
              description: 'The domain that this SPF record will be used to authenticate.',
            }),
            type: Type.String({ description: 'The type of data in the SPF record.' }),
            valid: Type.Boolean({ description: 'Indicates if this is a valid SPF record.' }),
          },
          {
            description:
              'The SPF record for the subdomain used to create this authenticated domain.',
          },
        ),
      },
      { description: 'The DNS records for this authenticated domain.' },
    ),
    domain: Type.String({ description: 'The domain authenticated.' }),
    id: Type.Integer({ description: 'The ID of the authenticated domain.' }),
    ips: Type.Array(Type.Any(), {
      description:
        'The IP addresses that are included in the SPF record for this authenticated domain.',
    }),
    legacy: Type.Boolean({
      description:
        "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
    }),
    subdomain: Type.Optional(
      Type.String({
        description: 'The subdomain that was used to create this authenticated domain.',
      }),
    ),
    user_id: Type.Integer({
      description: 'The user_id of the account that this authenticated domain is associated with.',
    }),
    username: Type.String({
      description: 'The username of the account that this authenticated domain is associated with.',
    }),
    valid: Type.Boolean({ description: 'Indicates if this is a valid authenticated domain .' }),
  },
  { ref: 'domain_authentication_domain_spf' },
)

export type DomainAuthenticationDomainSpf = Static<typeof DomainAuthenticationDomainSpfSchema>

export const EmailActivityResponseCommonFieldsSchema = Type.Object(
  {
    from_email: Type.Optional(
      Type.String({
        format: 'email',
        description:
          "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
        default: '',
      }),
    ),
    msg_id: Type.Optional(
      Type.String({
        description:
          'A unique ID assigned to the message. This ID can be used to retrieve activity data for the specific message.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('processed'), Type.Literal('delivered'), Type.Literal('not delivered')],
        { description: "The message's status." },
      ),
    ),
    subject: Type.Optional(Type.String({ description: "The email's subject line." })),
    to_email: Type.Optional(
      Type.String({ format: 'email', description: "The intended recipient's email address." }),
    ),
  },
  { ref: 'email-activity-response-common-fields' },
)

export type EmailActivityResponseCommonFields = Static<
  typeof EmailActivityResponseCommonFieldsSchema
>

export const EnforcedTlsRequestResponseSchema = Type.Object(
  {
    require_tls: Type.Optional(
      Type.Boolean({
        description: 'Indicates if you want to require your recipients to support TLS. ',
      }),
    ),
    require_valid_cert: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if you want to require your recipients to have a valid certificate.',
      }),
    ),
  },
  {
    ref: 'enforced-tls-request-response',
    examples: [{ require_tls: true, require_valid_cert: true }],
  },
)

export type EnforcedTlsRequestResponse = Static<typeof EnforcedTlsRequestResponseSchema>

export const ErrorSchema = Type.Object(
  {
    error_id: Type.Optional(Type.String()),
    field: Type.Optional(Type.String()),
    message: Type.String(),
    parameter: Type.Optional(Type.String()),
  },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorsSchema = Type.Object(
  {
    errors: Type.Array(
      Type.Object({
        field: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Union([
          Type.String({
            description: 'A description of what is wrong with the field passed in the request.',
          }),
          Type.Null(),
        ]),
        parameter: Type.String({
          description: 'The parameter in the request body that is incorrect.',
        }),
      }),
    ),
  },
  {
    ref: 'errors',
    description: 'If the request is incorrect, an array of errors will be returned.',
  },
)

export type Errors = Static<typeof ErrorsSchema>

export const ErrorsSegV2Schema = Type.Object(
  {
    errors: Type.Array(
      Type.Object({
        field: Type.String({ description: 'the field in the request body that is incorrect' }),
        message: Type.String({
          description:
            'a description of what is specifically wrong with the field passed in the request',
        }),
      }),
    ),
  },
  {
    ref: 'errors-seg-v2',
    description: 'If the request is incorrect, an array of errors will be returned.',
  },
)

export type ErrorsSegV2 = Static<typeof ErrorsSegV2Schema>

export const EventWebhookResponseSchema = Type.Object(
  {
    bounce: Type.Boolean({
      description: 'Receiving server could not or would not accept message.',
    }),
    click: Type.Boolean({
      description:
        'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
    }),
    deferred: Type.Boolean({
      description: "Recipient's email server temporarily rejected message.",
    }),
    delivered: Type.Boolean({
      description: 'Message has been successfully delivered to the receiving server.',
    }),
    dropped: Type.Boolean({
      description:
        'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
    }),
    enabled: Type.Boolean({ description: 'Indicates if the event webhook is enabled.' }),
    group_resubscribe: Type.Boolean({
      description:
        'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    group_unsubscribe: Type.Boolean({
      description:
        'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    oauth_client_id: Type.Optional(
      Type.String({
        description:
          'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token.',
      }),
    ),
    oauth_token_url: Type.Optional(
      Type.String({
        description:
          'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.',
      }),
    ),
    open: Type.Boolean({
      description:
        'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
    }),
    processed: Type.Boolean({
      description: 'Message has been received and is ready to be delivered.',
    }),
    spam_report: Type.Boolean({ description: 'Recipient marked a message as spam.' }),
    unsubscribe: Type.Boolean({
      description:
        "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
    }),
    url: Type.String({ description: 'The URL that you want the event webhook to POST to.' }),
  },
  { ref: 'event-webhook-response' },
)

export type EventWebhookResponse = Static<typeof EventWebhookResponseSchema>

export const EventWebhookUpdateOauthRequestSchema = Type.Object(
  {
    bounce: Type.Boolean({
      description: 'Receiving server could not or would not accept message.',
    }),
    click: Type.Boolean({
      description:
        'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
    }),
    deferred: Type.Boolean({
      description: "Recipient's email server temporarily rejected message.",
    }),
    delivered: Type.Boolean({
      description: 'Message has been successfully delivered to the receiving server.',
    }),
    dropped: Type.Boolean({
      description:
        'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
    }),
    enabled: Type.Boolean({ description: 'Indicates if the event webhook is enabled.' }),
    group_resubscribe: Type.Boolean({
      description:
        'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    group_unsubscribe: Type.Boolean({
      description:
        'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    oauth_client_id: Type.Optional(
      Type.String({
        description:
          'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
      }),
    ),
    oauth_client_secret: Type.Optional(
      Type.String({
        description:
          'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
      }),
    ),
    oauth_token_url: Type.Optional(
      Type.String({
        description:
          'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
      }),
    ),
    open: Type.Boolean({
      description:
        'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
    }),
    processed: Type.Boolean({
      description: 'Message has been received and is ready to be delivered.',
    }),
    spam_report: Type.Boolean({ description: 'Recipient marked a message as spam.' }),
    unsubscribe: Type.Boolean({
      description:
        "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
    }),
    url: Type.String({ description: 'The URL that you want the event webhook to POST to.' }),
  },
  { ref: 'event-webhook-update-oauth-request' },
)

export type EventWebhookUpdateOauthRequest = Static<typeof EventWebhookUpdateOauthRequestSchema>

export const FromEmailObjectSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description:
        "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
    }),
    name: Type.Optional(
      Type.String({ description: 'A name or title associated with the sending email address.' }),
    ),
  },
  { ref: 'from_email_object', examples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] },
)

export type FromEmailObject = Static<typeof FromEmailObjectSchema>

export const SegmentSummarySchema = Type.Object(
  {
    contacts_count: Type.Integer(),
    created_at: Type.String({ format: 'date-time', description: 'ISO8601 of created timestamp\n' }),
    id: Type.String({ format: 'uuid', minLength: 36, maxLength: 36 }),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
    next_sample_update: Type.Optional(
      Type.String({
        description:
          'ISO8601 string that is equal to `sample_updated_at` plus an internally calculated offset that depends on how often contacts enter or exit segments as the scheduled pipeline updates the samples.',
      }),
    ),
    parent_list_id: Type.Optional(
      Type.String({
        format: 'uuid',
        minLength: 36,
        maxLength: 36,
        description:
          'The id of the list if this segment is a child of a list.  This implies the query `AND CONTAINS(list_ids, ${parent_list_id})`',
      }),
    ),
    sample_updated_at: Type.String({
      format: 'date-time',
      description: 'ISO8601 timestamp the sample was last updated',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'ISO8601 timestamp the object was last updated',
    }),
  },
  { ref: 'segment_summary' },
)

export type SegmentSummary = Static<typeof SegmentSummarySchema>

export const SegmentWriteV2Schema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 100, description: 'Name of the segment.' }),
    parent_list_ids: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
      }),
    ),
    query_dsl: Type.String({
      description: 'SQL query which will filter contacts based on the conditions provided',
    }),
  },
  { ref: 'segment_write_v2' },
)

export type SegmentWriteV2 = Static<typeof SegmentWriteV2Schema>

export const FullSegmentSchema = Type.Intersect(
  [
    SegmentSummarySchema,
    Type.Object({
      contacts_sample: Type.Array(ContactResponseSchema),
      query_json: Type.Optional(
        Type.Object({}, { description: 'AST representation of the query DSL' }),
      ),
    }),
    SegmentWriteV2Schema,
  ],
  {
    ref: 'full-segment',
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
  },
)

export type FullSegment = Static<typeof FullSegmentSchema>

export const GlobalEmptyRequestSchema = Type.Union([
  Type.Any({ ref: 'global_empty_request' }),
  Type.Null(),
])

export type GlobalEmptyRequest = Static<typeof GlobalEmptyRequestSchema>

export const GlobalErrorResponseSchemaSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(
            Type.Union([
              Type.String({ description: 'the field that generated the error' }),
              Type.Null(),
            ]),
          ),
          help: Type.Optional(
            Type.Object({}, { description: 'helper text or docs for troubleshooting' }),
          ),
          message: Type.String({ description: 'the error message' }),
        }),
      ),
    ),
    id: Type.Optional(Type.String()),
  },
  {
    ref: 'global_error_response_schema',
    examples: [{ errors: [{ field: 'field_name', message: 'error message' }] }],
  },
)

export type GlobalErrorResponseSchema = Static<typeof GlobalErrorResponseSchemaSchema>

export const GlobalIdSchema = Type.Integer({ ref: 'global_id' })

export type GlobalId = Static<typeof GlobalIdSchema>

export const GoogleAnalyticsSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates if Google Analytics is enabled.' }),
    ),
    utm_campaign: Type.Optional(Type.String({ description: 'The name of the campaign.' })),
    utm_content: Type.Optional(Type.String({ description: 'Used to differentiate ads' })),
    utm_medium: Type.Optional(
      Type.String({ description: 'Name of the marketing medium (e.g. "Email").' }),
    ),
    utm_source: Type.Optional(Type.String({ description: 'Name of the referrer source. ' })),
    utm_term: Type.Optional(Type.String({ description: 'Any paid keywords.' })),
  },
  {
    ref: 'google_analytics_settings',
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
  },
)

export type GoogleAnalyticsSettings = Static<typeof GoogleAnalyticsSettingsSchema>

export const InvalidEmailSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Integer({
        description:
          'A Unix timestamp indicating when the email address was added to the invalid emails list.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'The email address that was marked as invalid.',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'The reason that the email address was marked as invalid.' }),
    ),
  },
  {
    ref: 'invalid-email',
    examples: [
      {
        created: 1620141015,
        email: 'invalid@example.com',
        reason: 'Mail domain mentioned in email address is unknown',
      },
    ],
  },
)

export type InvalidEmail = Static<typeof InvalidEmailSchema>

export const IpAccessResponseSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Array(
        Type.Object({
          created_at: Type.Optional(
            Type.Integer({
              description: 'A Unix timestamp indicating when the IP was added to the allow list.',
            }),
          ),
          id: Type.Optional(Type.Integer({ description: 'The ID of the allowed IP.' })),
          ip: Type.Optional(Type.String({ description: 'The allowed IP.' })),
          updated_at: Type.Optional(
            Type.Integer({
              description:
                'A Unix timestamp indicating when the IPs allow status was most recently updated.',
            }),
          ),
        }),
        { description: 'An array listing all of your allowed IPs.' },
      ),
    ),
  },
  {
    ref: 'ip-access-response',
    examples: [
      {
        result: [
          { created_at: 1441824715, id: 1, ip: '192.168.1.1/32', updated_at: 1441824715 },
          { created_at: 1441824715, id: 2, ip: '192.0.0.0/8', updated_at: 1441824715 },
          { created_at: 1441824715, id: 3, ip: '192.168.1.3/32', updated_at: 1441824715 },
        ],
      },
    ],
  },
)

export type IpAccessResponse = Static<typeof IpAccessResponseSchema>

export const IpPoolSchema = Type.Object(
  { name: Type.String({ maxLength: 64, description: 'The name of the IP pool.' }) },
  { ref: 'ip_pool' },
)

export type IpPool = Static<typeof IpPoolSchema>

export const IpPoolResponseSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of the IP pool.' })) },
  { ref: 'ip_pool_response', examples: [{ name: 'sunt sint enim' }] },
)

export type IpPoolResponse = Static<typeof IpPoolResponseSchema>

export const IpWarmupResponseSchema = Type.Array(
  Type.Object({
    ip: Type.String({ description: 'The IP address.' }),
    start_date: Type.Integer({
      description: 'A Unix timestamp indicating when the IP address entered warmup mode.',
    }),
  }),
  { ref: 'ip_warmup_response', examples: [[{ ip: '0.0.0.0', start_date: 1409616000 }]] },
)

export type IpWarmupResponse = Static<typeof IpWarmupResponseSchema>

export const LinkSchema = Type.Object(
  { href: Type.Optional(Type.String()), rel: Type.Optional(Type.String()) },
  { ref: 'link' },
)

export type Link = Static<typeof LinkSchema>

export const LinkBranding200ResponseSchema = Type.Object(
  {
    default: Type.Union([Type.Literal(true), Type.Literal(false)], {
      description: 'Indicates if this is the default link branding.',
    }),
    dns: Type.Object(
      {
        domain_cname: Type.Object(
          {
            data: Type.String({ description: 'The domain that the DNS record points to.' }),
            host: Type.String({
              description:
                'The domain that this link branding will use for the links in your email.',
            }),
            type: Type.Union([Type.Literal('cname'), Type.Literal('txt'), Type.Literal('mx')], {
              description: 'The type of DNS record that was generated.',
            }),
            valid: Type.Union([Type.Literal(true), Type.Literal(false)], {
              description: 'Indicates if the DNS record is valid.',
            }),
          },
          { description: 'The DNS record generated to point to your link branding subdomain.' },
        ),
        owner_cname: Type.Optional(
          Type.Object(
            {
              data: Type.String({ description: 'The domain that the DNS record points to.' }),
              host: Type.String({
                description:
                  'Used to verify the link branding. The subdomain of this domain is the ID of the user who created the link branding.',
              }),
              type: Type.Optional(
                Type.Union([Type.Literal('cname'), Type.Literal('txt'), Type.Literal('mx')], {
                  description: 'The type of DNS record generated.',
                }),
              ),
              valid: Type.Union([Type.Literal(true), Type.Literal(false)], {
                description: 'Indicates if the DNS record is valid.',
              }),
            },
            { description: 'The DNS record generated to verify who created the link branding.' },
          ),
        ),
      },
      { description: 'The DNS records generated for this link branding.' },
    ),
    domain: Type.String({ description: 'The root domain of the branded link.' }),
    id: Type.Integer({ description: 'The ID of the branded link.' }),
    legacy: Type.Union([Type.Literal(true), Type.Literal(false)], {
      description:
        "Indicates if this link branding was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create new link branding if you need to update it.",
    }),
    subdomain: Type.Optional(
      Type.String({
        description:
          'The subdomain used to generate the DNS records for this link branding. This subdomain must be different from the subdomain used for your authenticated domain.',
      }),
    ),
    user_id: Type.Integer({
      description: 'The ID of the user that this link branding is associated with.',
    }),
    username: Type.String({
      description: 'The username of the account that this link branding is associated with.',
    }),
    valid: Type.Union([Type.Literal(true), Type.Literal(false)], {
      description: 'Indicates if this link branding is valid.',
    }),
  },
  { ref: 'link_branding_200_response' },
)

export type LinkBranding200Response = Static<typeof LinkBranding200ResponseSchema>

export const ListSchema = Type.Object(
  {
    _metadata: Type.Optional(SelfmetadataSchema),
    contact_count: Type.Optional(
      Type.Integer({ description: 'The number of contacts currently stored on the list.' }),
    ),
    id: Type.Optional(
      Type.String({ minLength: 36, maxLength: 36, description: 'The generated ID for your list.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name you gave your list.' })),
  },
  { ref: 'list' },
)

export type List = Static<typeof ListSchema>

export const MailBatchIdSchema = Type.Object(
  { batch_id: Type.String({ pattern: '^[a-zA-Z0-9\\-\\_]' }) },
  { ref: 'mail_batch_id', examples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' }] },
)

export type MailBatchId = Static<typeof MailBatchIdSchema>

export const MailSettingsAddressWhitelabelSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates if you have an email address whitelist enabled. ' }),
    ),
    list: Type.Optional(
      Type.Array(Type.String(), {
        description: 'All email addresses that are currently on the whitelist.',
      }),
    ),
  },
  {
    ref: 'mail_settings_address_whitelabel',
    examples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }],
  },
)

export type MailSettingsAddressWhitelabel = Static<typeof MailSettingsAddressWhitelabelSchema>

export const MailSettingsBouncePurgeSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates if the bounce purge mail setting is enabled.' }),
    ),
    hard_bounces: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of days after which SendGrid will purge all contacts from your hard bounces suppression lists.',
        }),
        Type.Null(),
      ]),
    ),
    soft_bounces: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of days after which SendGrid will purge all contacts from your soft bounces suppression lists.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'mail_settings_bounce_purge',
    examples: [{ enabled: false, hard_bounces: null, soft_bounces: 1234 }],
  },
)

export type MailSettingsBouncePurge = Static<typeof MailSettingsBouncePurgeSchema>

export const MailSettingsFooterSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates if the Footer mail setting is currently enabled.' }),
    ),
    html_content: Type.Optional(
      Type.String({ description: 'The custom HTML content of your email footer.' }),
    ),
    plain_content: Type.Optional(
      Type.String({ description: 'The plain text content of your email footer.' }),
    ),
  },
  {
    ref: 'mail_settings_footer',
    examples: [
      {
        enabled: true,
        html_content: 'Example HTML content',
        plain_content: 'Example plain content',
      },
    ],
  },
)

export type MailSettingsFooter = Static<typeof MailSettingsFooterSchema>

export const MailSettingsForwardBounceSchema = Type.Object(
  {
    email: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The email address that you would like your bounce reports forwarded to.',
        }),
        Type.Null(),
      ]),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates if the bounce forwarding mail setting is enabled.' }),
    ),
  },
  { ref: 'mail_settings_forward_bounce', examples: [{ email: null, enabled: false }] },
)

export type MailSettingsForwardBounce = Static<typeof MailSettingsForwardBounceSchema>

export const MailSettingsForwardSpamSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'The email address where you would like the spam reports to be forwarded.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates if the Forward Spam setting is enabled.' }),
    ),
  },
  { ref: 'mail_settings_forward_spam', examples: [{ email: '', enabled: true }] },
)

export type MailSettingsForwardSpam = Static<typeof MailSettingsForwardSpamSchema>

export const MailSettingsPatchSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'The email address of the recipient.' })),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates if the mail setting is enabled.' }),
    ),
  },
  { ref: 'mail_settings_patch', examples: [{ email: 'email@example.com', enabled: true }] },
)

export type MailSettingsPatch = Static<typeof MailSettingsPatchSchema>

export const MailSettingsTemplateSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates if the legacy email template setting is enabled.' }),
    ),
    html_content: Type.Optional(
      Type.String({
        description: 'The HTML content that you want to use for your legacy email template.',
      }),
    ),
  },
  {
    ref: 'mail_settings_template',
    examples: [{ enabled: false, html_content: '<p><% body %>Example</p>\n' }],
  },
)

export type MailSettingsTemplate = Static<typeof MailSettingsTemplateSchema>

export const MakoEventSchema = Type.Object(
  {
    attempt_num: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description:
          'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
      }),
    ),
    bounce_type: Type.Union(
      [Type.Literal('bounced'), Type.Literal('blocked'), Type.Literal('expired')],
      { description: 'Use to distinguish between types of bounces' },
    ),
    event_name: Type.Union(
      [
        Type.Literal('bounced'),
        Type.Literal('opened'),
        Type.Literal('clicked'),
        Type.Literal('processed'),
        Type.Literal('dropped'),
        Type.Literal('delivered'),
        Type.Literal('deferred'),
        Type.Literal('spam_report'),
        Type.Literal('unsubscribe'),
        Type.Literal('group_unsubscribe'),
        Type.Literal('group_resubscribe'),
      ],
      { description: 'Name of event' },
    ),
    http_user_agent: Type.String({ description: 'Client recipient used to click or open message' }),
    mx_server: Type.String({ description: 'For example mx.gmail.com' }),
    processed: Type.String({ description: 'Date of when event occurred' }),
    reason: Type.Optional(
      Type.String({
        maxLength: 1024,
        description:
          'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
      }),
    ),
    url: Type.String({
      pattern:
        '^((http[s]?|ftp):\\/)?\\/?([^:\\/\\s]+)((\\/\\w+)*\\/)([\\w\\-\\.]+[^#?\\s]+)(.*)?(#[\\w\\-]+)?$',
      description: 'Used with "clicked" event to indicate which url the user clicked.',
    }),
  },
  {
    ref: 'mako_event',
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
  },
)

export type MakoEvent = Static<typeof MakoEventSchema>

export const MessageSchema = Type.Object(
  {
    api_key_id: Type.String({ pattern: '^[A-Za-z0-9]+', minLength: 3, maxLength: 50 }),
    asm_group_id: Type.Integer({ minimum: 1 }),
    categories: Type.Array(Type.String(), {
      description: 'Categories users associated to the message',
    }),
    events: Type.Array(
      Type.Object(
        {
          attempt_num: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 10,
              description:
                'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
            }),
          ),
          bounce_type: Type.Union(
            [Type.Literal('bounced'), Type.Literal('blocked'), Type.Literal('expired')],
            { description: 'Use to distinguish between types of bounces' },
          ),
          event_name: Type.Union(
            [
              Type.Literal('bounced'),
              Type.Literal('opened'),
              Type.Literal('clicked'),
              Type.Literal('processed'),
              Type.Literal('dropped'),
              Type.Literal('delivered'),
              Type.Literal('deferred'),
              Type.Literal('spam_report'),
              Type.Literal('unsubscribe'),
              Type.Literal('group_unsubscribe'),
              Type.Literal('group_resubscribe'),
            ],
            { description: 'Name of event' },
          ),
          http_user_agent: Type.String({
            description: 'Client recipient used to click or open message',
          }),
          mx_server: Type.String({ description: 'For example mx.gmail.com' }),
          processed: Type.String({ description: 'Date of when event occurred' }),
          reason: Type.Optional(
            Type.String({
              maxLength: 1024,
              description:
                'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
            }),
          ),
          url: Type.String({
            pattern:
              '^((http[s]?|ftp):\\/)?\\/?([^:\\/\\s]+)((\\/\\w+)*\\/)([\\w\\-\\.]+[^#?\\s]+)(.*)?(#[\\w\\-]+)?$',
            description: 'Used with "clicked" event to indicate which url the user clicked.',
          }),
        },
        {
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
        },
      ),
      { description: 'List of events related to email message' },
    ),
    from_email: Type.String({ pattern: '\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b' }),
    msg_id: Type.String({ pattern: '^[A-Za-z0-9]+', minLength: 5, maxLength: 50 }),
    originating_ip: Type.String({
      format: 'ipv4',
      description: 'This is the IP of the user who sent the message.',
    }),
    outbound_ip: Type.String({
      format: 'ipv4',
      description: 'IP used to send to the remote MTA. Used by UI to display IP in detailed view',
    }),
    outbound_ip_type: Type.Union([Type.Literal('dedicated'), Type.Literal('shared')], {
      description: 'Whether or not the outbound IP is dedicated vs shared',
    }),
    status: Type.Union(
      [Type.Literal('processed'), Type.Literal('not delivered'), Type.Literal('delivered')],
      { description: 'Quick summary of the status of a message' },
    ),
    subject: Type.String({ minLength: 3, maxLength: 255 }),
    teammate: Type.String({
      pattern: '^$|^[A-Za-z0-9]+',
      minLength: 0,
      maxLength: 64,
      description: "Teammate's username",
    }),
    template_id: Type.String({ format: 'uuid' }),
    to_email: Type.String({ pattern: '\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b' }),
    unique_args: Type.Optional(
      Type.String({ description: 'JSON hash of arbitrary key-value pairs', default: 'Null' }),
    ),
  },
  {
    ref: 'message',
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
  },
)

export type Message = Static<typeof MessageSchema>

export const MonitorSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description: 'The email address to which Sendgrid should send emails for monitoring.',
    }),
    frequency: Type.Number({
      description:
        'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
    }),
  },
  { ref: 'monitor', examples: [{ email: 'example@example.com', frequency: 50000 }] },
)

export type Monitor = Static<typeof MonitorSchema>

export const ParseSettingSchema = Type.Object(
  {
    hostname: Type.Optional(
      Type.String({
        description:
          'A specific and unique domain or subdomain that you have created to use exclusively to parse your incoming email. For example, `parse.yourdomain.com`.',
      }),
    ),
    send_raw: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email.',
      }),
    ),
    spam_check: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL.',
      }),
    ),
  },
  {
    ref: 'parse-setting',
    examples: [
      {
        hostname: 'myhostname.com',
        send_raw: true,
        spam_check: false,
        url: 'http://email.myhostname.com',
      },
    ],
  },
)

export type ParseSetting = Static<typeof ParseSettingSchema>

export const PartnerSettingsNewRelicSchema = Type.Object(
  {
    enable_subuser_statistics: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
      }),
    ),
    enabled: Type.Boolean({ description: 'Indicates if this setting is enabled. ' }),
    license_key: Type.String({
      description: 'The license key provided with your New Relic account.',
    }),
  },
  { ref: 'partner_settings_new_relic' },
)

export type PartnerSettingsNewRelic = Static<typeof PartnerSettingsNewRelicSchema>

export const ReplyToEmailObjectSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description: 'The email address where any replies or bounces will be returned.',
    }),
    name: Type.Optional(
      Type.String({ description: 'A name or title associated with the `reply_to` email address.' }),
    ),
  },
  { ref: 'reply_to_email_object', examples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] },
)

export type ReplyToEmailObject = Static<typeof ReplyToEmailObjectSchema>

export const ReservedFieldDefinitionsResponseSchema = Type.Array(
  Type.Object({
    field_type: Type.Optional(
      Type.Union([Type.Literal('Text'), Type.Literal('Number'), Type.Literal('Date')]),
    ),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
    read_only: Type.Optional(
      Type.Boolean({
        description:
          'When `true` this means API consumers are unable to set the value of this field on contacts.',
        default: false,
      }),
    ),
  }),
  {
    ref: 'reserved_field_definitions_response',
    examples: [[{ field_type: 'Text', id: '_rf20_T', name: 'automation_id', read_only: true }]],
  },
)

export type ReservedFieldDefinitionsResponse = Static<typeof ReservedFieldDefinitionsResponseSchema>

export const ReverseDnsSchema = Type.Object(
  {
    a_record: Type.Object({
      data: Type.String({ description: 'The IP address being set up with Reverse DNS.' }),
      host: Type.String({
        description: 'This is the web address that will be mapped to the IP address.',
      }),
      type: Type.String({ description: 'The type of DNS record.' }),
      valid: Type.Boolean({ description: 'Indicates if the a_record is valid.' }),
    }),
    domain: Type.String({ description: 'The root, or sending, domain.' }),
    id: Type.Integer({ description: 'The ID of the Reverse DNS.' }),
    ip: Type.String({ description: 'The IP address that this Reverse DNS was created for.' }),
    last_validation_attempt_at: Type.Optional(
      Type.Integer({
        description: 'A Unix epoch timestamp representing the last time of a validation attempt.',
      }),
    ),
    legacy: Type.Boolean({
      description:
        "Indicates if this Reverse DNS was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new Reverse DNS if you need to update it.",
    }),
    rdns: Type.String({
      description:
        'The reverse DNS record for the IP address. This points to the Reverse DNS subdomain.',
    }),
    subdomain: Type.Optional(
      Type.String({
        description:
          'The subdomain created for this reverse DNS. This is where the rDNS record points.',
      }),
    ),
    users: Type.Array(
      Type.Object({
        user_id: Type.Integer({
          description: 'The ID of a user who can send mail from the IP address.',
        }),
        username: Type.String({
          description: 'The username of a user who can send mail from the IP address.',
        }),
      }),
      { description: 'The users who are able to send mail from the IP address.' },
    ),
    valid: Type.Boolean({ description: 'Indicates if this is a valid Reverse DNS.' }),
  },
  {
    ref: 'reverse_dns',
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
  },
)

export type ReverseDns = Static<typeof ReverseDnsSchema>

export const SegmentQueryJsonSchema = Type.Object(
  {
    contacts: Type.Optional(
      Type.Object({
        l: Type.Optional(
          Type.Object({
            l: Type.Optional(
              Type.Object({
                l: Type.Optional(
                  Type.Object({ t: Type.Optional(Type.String()), v: Type.Optional(Type.String()) }),
                ),
                op: Type.Optional(Type.String()),
                r: Type.Optional(
                  Type.Object({ t: Type.Optional(Type.String()), v: Type.Optional(Type.String()) }),
                ),
              }),
            ),
            op: Type.Optional(Type.String()),
            r: Type.Optional(
              Type.Object({
                l: Type.Optional(
                  Type.Object({
                    args: Type.Optional(
                      Type.Array(
                        Type.Object({
                          t: Type.Optional(Type.String()),
                          v: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    t: Type.Optional(Type.String()),
                    v: Type.Optional(Type.String()),
                  }),
                ),
                op: Type.Optional(Type.String()),
                r: Type.Optional(
                  Type.Object({ t: Type.Optional(Type.String()), v: Type.Optional(Type.String()) }),
                ),
              }),
            ),
          }),
        ),
        op: Type.Optional(Type.String()),
        r: Type.Optional(
          Type.Object({
            l: Type.Optional(
              Type.Object({ t: Type.Optional(Type.String()), v: Type.Optional(Type.String()) }),
            ),
            op: Type.Optional(Type.String()),
            r: Type.Optional(
              Type.Object({
                t: Type.Optional(Type.String()),
                v: Type.Optional(Type.Array(Type.String())),
              }),
            ),
          }),
        ),
      }),
    ),
  },
  { ref: 'segment_query_json' },
)

export type SegmentQueryJson = Static<typeof SegmentQueryJsonSchema>

export const SegmentResponseSchema = Type.Object(
  {
    contacts_count: Type.Integer({
      description: 'Total number of contacts present in the segment',
    }),
    contacts_sample: Type.Array(ContactResponseSchema, {
      description: 'A subset of all contacts that are in this segment',
    }),
    created_at: Type.String({ description: 'ISO8601 timestamp of when the object was created' }),
    id: Type.String({
      format: 'uuid',
      minLength: 36,
      maxLength: 36,
      description: 'ID assigned to the segment when created.',
    }),
    name: Type.String({ minLength: 1, maxLength: 100, description: 'Name of the segment.' }),
    next_sample_update: Type.String({
      description: 'ISO8601 timestamp of when the samples will be next updated',
    }),
    parent_list_ids: Type.Array(Type.String(), {
      uniqueItems: true,
      description:
        'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
    }),
    query_dsl: Type.String({
      description: 'SQL query which will filter contacts based on the conditions provided',
    }),
    query_version: Type.String({
      description:
        "If not set, segment contains a Query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
    }),
    sample_updated_at: Type.String({
      description: 'ISO8601 timestamp of when the samples were last updated',
    }),
    status: SegmentStatusResponseSchema,
    updated_at: Type.String({
      description: 'ISO8601 timestamp of when the object was last updated',
    }),
  },
  { ref: 'segment_response' },
)

export type SegmentResponse = Static<typeof SegmentResponseSchema>

export const SegmentSummaryV2Schema = Type.Object(
  { results: Type.Optional(Type.Array(SegmentSummarySchema)) },
  { ref: 'segment_summary_v2', description: '' },
)

export type SegmentSummaryV2 = Static<typeof SegmentSummaryV2Schema>

export const SegmentUpdateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 100, description: 'Name of the segment.' }),
    ),
    query_dsl: Type.Optional(
      Type.String({
        description: 'SQL query which will filter contacts based on the conditions provided',
      }),
    ),
  },
  { ref: 'segment_update' },
)

export type SegmentUpdate = Static<typeof SegmentUpdateSchema>

export const SegmentWriteSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 100 }),
    query_dsl: Type.String({ description: 'Use this field for adding your query string.' }),
  },
  { ref: 'segment_write' },
)

export type SegmentWrite = Static<typeof SegmentWriteSchema>

export const SenderIdRequestSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({ description: 'The physical address of the sender identity.' }),
    ),
    address_2: Type.Optional(
      Type.String({ description: 'Additional sender identity address information.' }),
    ),
    city: Type.Optional(Type.String({ description: 'The city of the sender identity.' })),
    country: Type.Optional(Type.String({ description: 'The country of the sender identity.' })),
    from: Type.Optional(
      Type.Object({
        email: Type.Optional(
          Type.String({
            description: 'The email address from which your recipient will receive emails.',
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'The name appended to the from email field. Typically your name or company name.',
          }),
        ),
      }),
    ),
    nickname: Type.Optional(
      Type.String({ description: 'A nickname for the sender identity. Not used for sending.' }),
    ),
    reply_to: Type.Optional(
      Type.Object({
        email: Type.Optional(
          Type.String({ description: 'The email address to which your recipient will reply.' }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'The name appended to the reply to email field. Typically your name or company name.',
          }),
        ),
      }),
    ),
    state: Type.Optional(Type.String({ description: 'The state of the sender identity.' })),
    zip: Type.Optional(Type.String({ description: 'The zipcode of the sender identity.' })),
  },
  {
    ref: 'sender-id-request',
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
  },
)

export type SenderIdRequest = Static<typeof SenderIdRequestSchema>

export const SenderIDSchema = Type.Intersect(
  [
    SenderIdRequestSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.Integer({ description: 'The time the sender identity was created.' }),
      ),
      id: Type.Optional(
        Type.Integer({ description: 'The unique identifier of the sender identity.' }),
      ),
      locked: Type.Optional(
        Type.Boolean({
          description:
            'True when the sender id is associated to a campaign in the Draft, Scheduled, or In Progress status. You cannot update or delete a locked sender identity.',
        }),
      ),
      updated_at: Type.Optional(
        Type.Integer({ description: 'The time the sender identity was last updated.' }),
      ),
      verified: Type.Optional(
        Type.Boolean({
          description:
            'If the sender identity is verified or not. Only verified sender identities can be used to send email.',
        }),
      ),
    }),
    Type.Object({}, { required: ['nickname', 'address', 'city', 'country'] }),
  ],
  {
    ref: 'senderID',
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
  },
)

export type SenderID = Static<typeof SenderIDSchema>

export const SingleContactRequestSchema = Type.Object(
  {
    contact: Type.Optional(
      Type.Object({
        address_line_1: Type.Optional(Type.String()),
        address_line_2: Type.Optional(Type.String()),
        alternate_emails: Type.Optional(Type.String()),
        city: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
        custom_fields: Type.Optional(
          Type.Object({
            custom_field_name1: Type.Optional(Type.String()),
            custom_field_name2: Type.Optional(Type.String()),
          }),
        ),
        first_name: Type.Optional(Type.String()),
        last_name: Type.Optional(Type.String()),
        postal_code: Type.Optional(Type.String()),
        primary_email: Type.Optional(Type.String()),
        state_province_region: Type.Optional(Type.String()),
      }),
    ),
    list_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        minItems: 0,
        maxItems: 100,
        description: "The contact's list IDs.",
      }),
    ),
  },
  { ref: 'single-contact-request' },
)

export type SingleContactRequest = Static<typeof SingleContactRequestSchema>

export const SinglesendRequestSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 10,
        uniqueItems: true,
        description: 'The categories to associate with this Single Send.',
      }),
    ),
    email_config: Type.Optional(
      Type.Object({
        custom_unsubscribe_url: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uri',
              description:
                'The URL allowing recipients to unsubscribe — you must provide this or the `suppression_group_id`.',
            }),
            Type.Null(),
          ]),
        ),
        design_id: Type.Optional(
          Type.String({
            description:
              'A `design_id` can be used in place of `html_content`, `plain_content`, and/or `subject`. You can retrieve a design\'s ID from the ["List Designs" endpoint](https://sendgrid.api-docs.io/v3.0/designs-api/list-designs) or by pulling it from the design\'s detail page URL in the Marketing Campaigns App.',
          }),
        ),
        editor: Type.Optional(
          Type.Union([Type.Literal('code'), Type.Literal('design')], {
            description:
              'The editor — `"design"` or `"code"` — used to modify the Single Send\'s design in the Marketing Campaigns App.',
            default: 'code',
          }),
        ),
        generate_plain_content: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, `plain_content` is always generated from `html_content`. If set to false, `plain_content` is not altered.',
            default: true,
          }),
        ),
        html_content: Type.Optional(
          Type.String({
            description:
              'The HTML content of the Single Send. Do not include this field when using a `design_id`.',
          }),
        ),
        ip_pool: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The name of the IP Pool from which the Single Send emails are sent.',
            }),
            Type.Null(),
          ]),
        ),
        plain_content: Type.Optional(
          Type.String({
            description:
              'The plain text content of the Single Send. Do not include this field when using a `design_id`.',
          }),
        ),
        sender_id: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'The ID of the verified Sender. You can retrieve a verified Sender\'s ID from the ["Get Verified Senders" endpoint](https://sendgrid.api-docs.io/v3.0/sender-verification/get-verified-senders) or by pulling it from the Sender\'s detail page URL in the SendGrid App.',
            }),
            Type.Null(),
          ]),
        ),
        subject: Type.Optional(
          Type.String({
            description:
              'The subject line of the Single Send. Do not include this field when using a `design_id`.',
          }),
        ),
        suppression_group_id: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'The ID of the Suppression Group to allow recipients to unsubscribe — you must provide this or the `custom_unsubscribe_url`.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'The name of the Single Send.',
    }),
    send_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The ISO 8601 time at which to send the Single Send — this must be set for a future time.',
      }),
    ),
    send_to: Type.Optional(
      Type.Object({
        all: Type.Optional(
          Type.Boolean({
            description:
              'Set to `true` to send to All Contacts. If set to `false`, at least one `list_ids` or `segment_ids` value must be provided before the Single Send is scheduled to be sent to recipients.',
            default: false,
          }),
        ),
        list_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            maxItems: 10,
            description: 'The recipient List IDs that will receive the Single Send.',
          }),
        ),
        segment_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            maxItems: 10,
            description: 'The recipient Segment IDs that will receive the Single Send.',
          }),
        ),
      }),
    ),
  },
  { ref: 'singlesend_request' },
)

export type SinglesendRequest = Static<typeof SinglesendRequestSchema>

export const SinglesendResponseSchema = Type.Intersect(
  [
    SinglesendRequestSchema,
    Type.Object({
      created_at: Type.String({
        format: 'date-time',
        description: 'the ISO 8601 time at which the Single Send was created',
      }),
      id: Type.String({ format: 'uuid' }),
      status: Type.Union(
        [Type.Literal('draft'), Type.Literal('scheduled'), Type.Literal('triggered')],
        { description: 'current status of the Single Send' },
      ),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'the ISO 8601 time at which the Single Send was last updated',
        }),
      ),
      warnings: Type.Optional(
        Type.Array(
          Type.Object({
            field: Type.Optional(Type.String()),
            message: Type.Optional(Type.String()),
            warning_id: Type.Optional(Type.String()),
          }),
        ),
      ),
    }),
  ],
  {
    ref: 'singlesend_response',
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
  },
)

export type SinglesendResponse = Static<typeof SinglesendResponseSchema>

export const SinglesendResponseShortSchema = Type.Object(
  {
    abtest: AbtestSummarySchema,
    categories: Type.Array(Type.String(), {
      maxItems: 10,
      uniqueItems: true,
      description: 'categories to associate with this Single Send',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'the ISO 8601 time at which the Single Send was created',
    }),
    id: Type.String({ format: 'uuid' }),
    is_abtest: Type.Boolean({
      description: "true if the Single Send's AB Test functionality has been toggled on",
    }),
    name: Type.String({ minLength: 1, maxLength: 100, description: 'name of the Single Send' }),
    send_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'the ISO 8601 time at which to send the Single Send; must be in future',
      }),
    ),
    status: Type.Union(
      [Type.Literal('draft'), Type.Literal('scheduled'), Type.Literal('triggered')],
      { description: 'current status of the Single Send' },
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'the ISO 8601 time at which the Single Send was last updated',
    }),
  },
  { ref: 'singlesend_response_short' },
)

export type SinglesendResponseShort = Static<typeof SinglesendResponseShortSchema>

export const SinglesendScheduleSchema = Type.Object(
  {
    send_at: Type.String({
      format: 'date-time',
      description:
        'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
    }),
    status: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('scheduled'), Type.Literal('triggered')]),
    ),
  },
  { ref: 'singlesend_schedule' },
)

export type SinglesendSchedule = Static<typeof SinglesendScheduleSchema>

export const SinglesendSearchSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'categories to associate with this Single Send, match any single send that has at least one of the categories',
      }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 100,
        description: 'leading and trailing wildcard search on name of the Single Send',
      }),
    ),
    status: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('draft'), Type.Literal('scheduled'), Type.Literal('triggered')]),
        { uniqueItems: true, description: 'current status of the Single Send' },
      ),
    ),
  },
  { ref: 'singlesend_search' },
)

export type SinglesendSearch = Static<typeof SinglesendSearchSchema>

export const SinglesendWarningSchema = Type.Object(
  {
    warnings: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String()),
          message: Type.Optional(Type.String()),
          warning_id: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'singlesend_warning' },
)

export type SinglesendWarning = Static<typeof SinglesendWarningSchema>

export const SinglesendsLinkStatsResponseSchema = Type.Object(
  {
    _metadata: LinkTrackingMetadataSchema,
    results: Type.Array(
      Type.Object({
        ab_phase: Type.Union([Type.Literal('send'), Type.Literal('test'), Type.Literal('all')], {
          description:
            'This is the A/B phase of the Single Send stat returned. If the `ab_phase` query parameter was not provided, it will return `"all"`.',
        }),
        ab_variation: Type.String({
          format: 'uuid',
          description:
            'This is the A/B variation of the Single Send stat returned. It is set to `"all"` if the `ab_variation` query parameter was not set in the request and `group_by` doesn\'t contain `ab_variation`.',
        }),
        clicks: Type.Integer({
          minimum: 1,
          description: 'the number of clicks on this particular link',
        }),
        url: Type.String({
          format: 'uri',
          description:
            'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
        }),
        url_location: Type.Optional(
          Type.Integer({
            minimum: 0,
            description:
              'This is the location of the link clicked in each Single Send A/B variation, or in the Single Send itself if there are no variations. Links are numbered from the top down; the topmost link is index `0`.',
          }),
        ),
      }),
      { description: "This is the index of the link's location in the email contents." },
    ),
    total_clicks: Type.Optional(Type.Integer()),
  },
  { ref: 'singlesends-link-stats-response' },
)

export type SinglesendsLinkStatsResponse = Static<typeof SinglesendsLinkStatsResponseSchema>

export const SinglesendsResponseSchema = Type.Object(
  {
    _metadata: Metadata2Schema,
    results: Type.Array(
      Type.Object({
        ab_phase: Type.Optional(
          Type.Union([Type.Literal('send'), Type.Literal('test'), Type.Literal('all')], {
            description:
              'This is the A/B phase of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_phase` in the request, then the value is "all".',
            default: 'all',
          }),
        ),
        ab_variation: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'This is the A/B variation of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_variation` in the request, then the value is "all".',
            default: 'all',
          }),
        ),
        aggregation: Type.Optional(
          Type.String({
            description:
              'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
            default: 'total',
          }),
        ),
        id: Type.String({
          format: 'uuid',
          description: 'This is the ID of the Single Dend you require stats for.',
        }),
        stats: Type.Optional(MetricsSchema),
      }),
    ),
  },
  { ref: 'singlesends-response' },
)

export type SinglesendsResponse = Static<typeof SinglesendsResponseSchema>

export const SpamReportsResponseSchema = Type.Array(
  Type.Object({
    created: Type.Integer({
      description:
        'A Unix timestamp that indicates when the recipient marked your message as spam.',
    }),
    email: Type.String({
      format: 'email',
      description: 'The email address of the recipient that marked your message as spam.',
    }),
    ip: Type.String({ description: 'The IP address that the message was sent from.' }),
  }),
  {
    ref: 'spam-reports-response',
    examples: [
      [
        { created: 1443651141, email: 'user1@example.com', ip: '10.63.202.100' },
        { created: 1443651154, email: 'user2@example.com', ip: '10.63.202.100' },
      ],
    ],
  },
)

export type SpamReportsResponse = Static<typeof SpamReportsResponseSchema>

export const SsoCertificateBodySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Number({ description: 'A unique ID assigned to the certificate by SendGrid.' }),
    ),
    intergration_id: Type.Optional(
      Type.String({
        description: 'An ID that matches a certificate to a specific IdP integration.',
      }),
    ),
    not_after: Type.Optional(
      Type.Number({
        description:
          'A unix timestamp (e.g., 1603915954) that indicates the time after which the certificate is no longer valid.',
      }),
    ),
    not_before: Type.Optional(
      Type.Number({
        description:
          'A unix timestamp (e.g., 1603915954) that indicates the time before which the certificate is not valid.',
      }),
    ),
    public_certificate: Type.Optional(
      Type.String({
        description:
          'This certificate is used by Twilio SendGrid to verify that SAML requests are coming from Okta. This is called the X509 certificate in the Twilio SendGrid UI.',
      }),
    ),
  },
  {
    ref: 'sso-certificate-body',
    examples: [
      {
        id: 66138975,
        intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
        not_after: 1621289880,
        not_before: 1621289880,
        public_certificate: '<your x509 certificate>',
      },
    ],
  },
)

export type SsoCertificateBody = Static<typeof SsoCertificateBodySchema>

export const SsoErrorResponseSchema = Type.Array(
  Type.Object({
    error_id: Type.Optional(Type.String()),
    field: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.String()),
  }),
  { ref: 'sso-error-response' },
)

export type SsoErrorResponse = Static<typeof SsoErrorResponseSchema>

export const SsoIntegrationSchema = Type.Intersect(
  [
    CreateIntegrationRequestSchema,
    Type.Object({
      audience_url: Type.Optional(
        Type.String({
          description:
            'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Single Sign-On URL when using SendGrid.',
        }),
      ),
      id: Type.Optional(
        Type.String({ description: 'A unique ID assigned to the configuration by SendGrid.' }),
      ),
      last_updated: Type.Number({
        description: 'A timestamp representing the last time the configuration was modified.',
      }),
      single_signon_url: Type.Optional(
        Type.String({
          description:
            'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Audience URL when using SendGrid.',
        }),
      ),
    }),
  ],
  { ref: 'sso-integration' },
)

export type SsoIntegration = Static<typeof SsoIntegrationSchema>

export const SsoTeammateCommonFieldsSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description:
        'The Teammate’s email address. This email address will also function as the Teammate’s username and must match the address assigned to the user in your IdP. This address cannot be changed after the Teammate is created.',
    }),
    first_name: Type.String({ description: 'The Teammate’s first name.' }),
    is_admin: Type.Optional(
      Type.Boolean({ description: 'Indicates if the Teammate has admin permissions.' }),
    ),
    is_read_only: Type.Optional(
      Type.Boolean({ description: 'Indicates if the Teammate has read_only permissions.' }),
    ),
    last_name: Type.String({ description: 'The Teammate’s last name.' }),
  },
  { ref: 'sso-teammate-common-fields' },
)

export type SsoTeammateCommonFields = Static<typeof SsoTeammateCommonFieldsSchema>

export const SsoTeammateRequestSchema = Type.Intersect(
  [
    SsoTeammateCommonFieldsSchema,
    Type.Object({
      scopes: Type.Array(Type.String(), {
        description: 'The permission scopes assigned to the Teammate.',
      }),
    }),
  ],
  { ref: 'sso-teammate-request' },
)

export type SsoTeammateRequest = Static<typeof SsoTeammateRequestSchema>

export const SsoTeammateResponseSchema = Type.Intersect(
  [
    SsoTeammateCommonFieldsSchema,
    Type.Object({
      is_sso: Type.Optional(
        Type.Boolean({
          description:
            'Indicates if the Teammate authenticates with SendGrid using SSO or with a username and password.',
        }),
      ),
      username: Type.Optional(
        Type.String({ description: "This should be set to the Teammate's email address." }),
      ),
    }),
  ],
  { ref: 'sso-teammate-response' },
)

export type SsoTeammateResponse = Static<typeof SsoTeammateResponseSchema>

export const SsoTeammatesPatchResponseSchema = Type.Intersect(
  [
    SsoTeammateResponseSchema,
    Type.Object({
      address: Type.Optional(Type.String({ description: 'The Teammate’s street address.' })),
      address2: Type.Optional(
        Type.String({
          description:
            'The Teammate’s apartment number, suite number, or other secondary address information that is not part of the physical street address.',
        }),
      ),
      city: Type.Optional(Type.String({ description: "The Teammate's city." })),
      company: Type.Optional(Type.String({ description: 'The Teammate’s company name.' })),
      country: Type.Optional(Type.String({ description: 'The Teammate’s country of residence.' })),
      email: Type.Optional(Type.String({ format: 'email' })),
      phone: Type.Optional(Type.String({ description: 'The Teammate’s stored phone number.' })),
      scopes: Type.Optional(
        Type.Array(Type.String(), {
          description: 'The permission scopes assigned to the Teammate.',
        }),
      ),
      state: Type.Optional(Type.String({ description: 'The Teammate’s state or province.' })),
      user_type: Type.Optional(
        Type.Union([Type.Literal('admin'), Type.Literal('owner'), Type.Literal('teammate')], {
          description:
            'A Teammate can be an “admin,” “owner,” or “teammate.” Each role is associated with the scope of the Teammate’s permissions.',
        }),
      ),
      website: Type.Optional(
        Type.String({ description: 'A website associated with the Teammate' }),
      ),
      zip: Type.Optional(Type.String({ description: 'The Teammate’s zip code.' })),
    }),
  ],
  { ref: 'sso-teammates-patch-response' },
)

export type SsoTeammatesPatchResponse = Static<typeof SsoTeammatesPatchResponseSchema>

export const StatsAdvancedGlobalStatsSchema = Type.Intersect(
  [
    AdvancedStatsClicksOpensSchema,
    Type.Object({
      blocks: Type.Optional(
        Type.Integer({
          description: 'The number of emails that were not allowed to be delivered by ISPs.',
        }),
      ),
      bounce_drops: Type.Optional(
        Type.Integer({
          description: 'The number of emails that were dropped because of a bounce.',
        }),
      ),
      bounces: Type.Optional(
        Type.Integer({
          description: 'The number of emails that bounced instead of being delivered.',
        }),
      ),
      deferred: Type.Optional(
        Type.Integer({
          description: 'The number of emails that temporarily could not be delivered. ',
        }),
      ),
      delivered: Type.Optional(
        Type.Integer({
          description:
            'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
        }),
      ),
      invalid_emails: Type.Optional(
        Type.Integer({
          description:
            'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
        }),
      ),
      processed: Type.Optional(
        Type.Integer({
          description:
            'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
        }),
      ),
      requests: Type.Optional(
        Type.Integer({ description: 'The number of emails that were requested to be delivered.' }),
      ),
      spam_report_drops: Type.Optional(
        Type.Integer({
          description:
            'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
        }),
      ),
      spam_reports: Type.Optional(
        Type.Integer({ description: 'The number of recipients who marked your email as spam.' }),
      ),
      unsubscribe_drops: Type.Optional(
        Type.Integer({
          description:
            'The number of emails dropped due to a recipient unsubscribing from your emails.',
        }),
      ),
      unsubscribes: Type.Optional(
        Type.Integer({
          description: 'The number of recipients who unsubscribed from your emails.',
        }),
      ),
    }),
  ],
  { ref: 'stats-advanced-global-stats' },
)

export type StatsAdvancedGlobalStats = Static<typeof StatsAdvancedGlobalStatsSchema>

export const StatsAdvancedStatsBaseSchemaSchema = Type.Array(
  Type.Object({
    date: Type.Optional(Type.String({ description: 'The date the stats were gathered.' })),
    stats: Type.Optional(
      Type.Array(Type.Object({ metrics: Type.Optional(Type.Object({})) }), {
        description: 'The individual email activity stats.',
      }),
    ),
  }),
  { ref: 'stats-advanced-stats-base-schema' },
)

export type StatsAdvancedStatsBaseSchema = Static<typeof StatsAdvancedStatsBaseSchemaSchema>

export const SubscriptionTrackingSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates if subscription tracking is enabled.' }),
    ),
    html_content: Type.Optional(
      Type.String({ description: 'The information and HTML for your unsubscribe link. ' }),
    ),
    landing: Type.Optional(
      Type.String({
        description:
          'The HTML that will be displayed on the page that your customers will see after clicking unsubscribe, hosted on SendGrid’s server.',
      }),
    ),
    plain_content: Type.Optional(
      Type.String({
        description:
          'The information in plain text for your unsubscribe link. You should have the “<% %>” tag in your content, otherwise the user will have no URL for unsubscribing.',
      }),
    ),
    replace: Type.Optional(
      Type.String({
        description:
          'Your custom defined replacement tag for your templates. Use this tag to place your unsubscribe content anywhere in your emailtemplate.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL where you would like your users sent to unsubscribe.',
      }),
    ),
  },
  { ref: 'subscription_tracking_settings' },
)

export type SubscriptionTrackingSettings = Static<typeof SubscriptionTrackingSettingsSchema>

export const SubuserSchema = Type.Object(
  {
    disabled: Type.Boolean({ description: 'Whether or not the user is enabled or disabled.' }),
    email: Type.String({
      format: 'email',
      description: 'The email address to contact this subuser.',
    }),
    id: Type.Number({ description: 'The ID of this subuser.' }),
    username: Type.String({ description: 'The name by which this subuser will be referred.' }),
  },
  {
    ref: 'subuser',
    examples: [
      { disabled: false, email: 'example@example.com', id: 1234, username: 'example_subuser' },
    ],
  },
)

export type Subuser = Static<typeof SubuserSchema>

export const SubuserPostSchema = Type.Object(
  {
    authorization_token: Type.Optional(Type.String()),
    credit_allocation: Type.Optional(Type.Object({ type: Type.Optional(Type.String()) })),
    email: Type.String({ format: 'email', description: 'The email address for this subuser.' }),
    signup_session_token: Type.Optional(Type.String()),
    user_id: Type.Number({ description: 'The user ID for this subuser.' }),
    username: Type.String({ description: 'The username of the subuser.' }),
  },
  {
    ref: 'subuser_post',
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
  },
)

export type SubuserPost = Static<typeof SubuserPostSchema>

export const SubuserStatsSchema = Type.Object(
  {
    date: Type.Optional(Type.String({ description: 'The date the statistics were gathered.' })),
    stats: Type.Optional(
      Type.Array(
        Type.Object({
          first_name: Type.Optional(Type.String({ description: 'The first name of the subuser.' })),
          last_name: Type.Optional(Type.String({ description: 'The last name of the subuser.' })),
          metrics: Type.Optional(
            Type.Object({
              blocks: Type.Optional(
                Type.Integer({
                  description:
                    'The number of emails that were not allowed to be delivered by ISPs.',
                }),
              ),
              bounce_drops: Type.Optional(
                Type.Integer({
                  description: 'The number of emails that were dropped because of a bounce.',
                }),
              ),
              bounces: Type.Optional(
                Type.Integer({
                  description: 'The number of emails that bounced instead of being delivered.',
                }),
              ),
              clicks: Type.Optional(
                Type.Integer({
                  description: 'The number of links that were clicked in your emails.',
                }),
              ),
              deferred: Type.Optional(
                Type.Integer({
                  description: 'The number of emails that temporarily could not be delivered.',
                }),
              ),
              delivered: Type.Optional(
                Type.Integer({
                  description:
                    'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
                }),
              ),
              invalid_emails: Type.Optional(
                Type.Integer({
                  description:
                    'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
                }),
              ),
              opens: Type.Optional(
                Type.Integer({
                  description: 'The total number of times your emails were opened by recipients.',
                }),
              ),
              processed: Type.Optional(
                Type.Integer({
                  description:
                    'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
                }),
              ),
              requests: Type.Optional(
                Type.Integer({
                  description: 'The number of emails that were requested to be delivered.',
                }),
              ),
              spam_report_drops: Type.Optional(
                Type.Integer({
                  description:
                    'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
                }),
              ),
              spam_reports: Type.Optional(
                Type.Integer({
                  description: 'The number of recipients who marked your email as spam.',
                }),
              ),
              unique_clicks: Type.Optional(
                Type.Integer({
                  description: 'The number of unique recipients who clicked links in your emails.',
                }),
              ),
              unique_opens: Type.Optional(
                Type.Integer({
                  description: 'The number of unique recipients who opened your emails.',
                }),
              ),
              unsubscribe_drops: Type.Optional(
                Type.Integer({
                  description:
                    'The number of emails dropped due to a recipient unsubscribing from your emails.',
                }),
              ),
              unsubscribes: Type.Optional(
                Type.Integer({
                  description: 'The number of recipients who unsubscribed from your emails.',
                }),
              ),
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The username of the subuser.' })),
          type: Type.Optional(Type.String({ description: 'The type of account.' })),
        }),
        { description: 'The list of statistics.' },
      ),
    ),
  },
  {
    ref: 'subuser_stats',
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
  },
)

export type SubuserStats = Static<typeof SubuserStatsSchema>

export const SuppressionGroupRequestBaseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'A brief description of your suppression group. Required when creating a group.',
      }),
    ),
    is_default: Type.Optional(
      Type.Boolean({
        description: 'Indicates if you would like this to be your default suppression group.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 30,
        description: 'The name of your suppression group. Required when creating a group.',
      }),
    ),
  },
  { ref: 'suppression-group-request-base' },
)

export type SuppressionGroupRequestBase = Static<typeof SuppressionGroupRequestBaseSchema>

export const SuppressionGroupSchema = Type.Object(
  {
    description: Type.String({
      maxLength: 100,
      description: 'A description of the suppression group.',
    }),
    id: Type.Number({ description: 'The id of the suppression group.' }),
    is_default: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the default suppression group.',
        default: false,
      }),
    ),
    last_email_sent_at: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    name: Type.String({
      maxLength: 30,
      description:
        'The name of the suppression group. Each group created by a user must have a unique name.',
    }),
    unsubscribes: Type.Optional(
      Type.Integer({ description: 'The unsubscribes associated with this group.' }),
    ),
  },
  { ref: 'suppression_group' },
)

export type SuppressionGroup = Static<typeof SuppressionGroupSchema>

export const SuppressionsRequestSchema = Type.Object(
  {
    recipient_emails: Type.Array(Type.String({ format: 'email' }), {
      description: 'The array of email addresses to add or find.',
    }),
  },
  {
    ref: 'suppressions-request',
    examples: [{ recipient_emails: ['test1@example.com', 'test2@example.com'] }],
  },
)

export type SuppressionsRequest = Static<typeof SuppressionsRequestSchema>

export const ToEmailArraySchema = Type.Array(
  Type.Object({
    email: Type.String({ format: 'email', description: "The intended recipient's email address." }),
    name: Type.Optional(Type.String({ description: "The intended recipient's name." })),
  }),
  { ref: 'to_email_array', examples: [[{ email: 'john_doe@example.com', name: 'John Doe' }]] },
)

export type ToEmailArray = Static<typeof ToEmailArraySchema>

export const TransactionalTemplateWarningSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'Warning message for the user' })) },
  { ref: 'transactional-template-warning', examples: [{ message: 'A sample warning message.' }] },
)

export type TransactionalTemplateWarning = Static<typeof TransactionalTemplateWarningSchema>

export const TransactionalTemplatesVersionOutputLeanSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Set the version as the active version associated with the template. Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
      }),
    ),
    editor: Type.Optional(
      Type.Union([Type.Literal('code'), Type.Literal('design')], {
        description: 'The editor used in the UI.',
      }),
    ),
    generate_plain_content: Type.Optional(
      Type.Boolean({
        description:
          'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        default: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'ID of the transactional template version.' }),
    ),
    name: Type.Optional(
      Type.String({ maxLength: 100, description: 'Name of the transactional template version.' }),
    ),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Subject of the new transactional template version.',
      }),
    ),
    template_id: Type.Optional(Type.String({ description: 'ID of the transactional template.' })),
    thumbnail_url: Type.Optional(
      Type.String({ description: "A Thumbnail preview of the template's html content." }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'The date and time that this transactional template version was updated.',
      }),
    ),
  },
  { ref: 'transactional-templates-version-output-lean' },
)

export type TransactionalTemplatesVersionOutputLean = Static<
  typeof TransactionalTemplatesVersionOutputLeanSchema
>

export const TransactionalTemplatesTemplateLeanSchema = Type.Object(
  {
    generation: Type.Union([Type.Literal('legacy'), Type.Literal('dynamic')], {
      description: 'Defines the generation of the template.',
    }),
    id: Type.String({
      format: 'uuid',
      minLength: 36,
      maxLength: 36,
      description: 'The ID of the transactional template.',
    }),
    name: Type.String({ maxLength: 100, description: 'The name for the transactional template.' }),
    'updated_at ': Type.String({
      pattern: '^(\\d{4}-\\d{2}-\\d{2}) ((\\d{2}):(\\d{2}):(\\d{2}))$',
      description: 'The date and time that this transactional template version was updated.',
    }),
    versions: Type.Optional(
      Type.Array(TransactionalTemplatesVersionOutputLeanSchema, {
        description: 'The different versions of this transactional template.',
      }),
    ),
  },
  {
    ref: 'transactional-templates-template-lean',
    examples: [
      {
        generation: 'legacy',
        id: '0c314114-a2b7-4523-8cbc-a293d7d19007',
        name: 'example_name',
        'updated_at ': '2021-04-28 13:12:46',
        versions: [],
      },
    ],
  },
)

export type TransactionalTemplatesTemplateLean = Static<
  typeof TransactionalTemplatesTemplateLeanSchema
>

export const TransactionalTemplateSchema = Type.Intersect(
  [
    TransactionalTemplatesTemplateLeanSchema,
    Type.Object({ warning: Type.Optional(TransactionalTemplateWarningSchema) }),
  ],
  {
    ref: 'transactional_template',
    examples: [
      {
        generation: 'legacy',
        id: '33feeff2-5069-43fe-8853-428651e5be79',
        name: 'example_name',
        'updated_at ': '2021-04-28 13:12:46',
        warning: { message: 'Sample warning message' },
      },
    ],
  },
)

export type TransactionalTemplate = Static<typeof TransactionalTemplateSchema>

export const TransactionalTemplateVersionCreateSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
      }),
    ),
    editor: Type.Optional(
      Type.Union([Type.Literal('code'), Type.Literal('design')], {
        description: 'The editor used in the UI.',
      }),
    ),
    generate_plain_content: Type.Optional(
      Type.Boolean({
        description:
          'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        default: true,
      }),
    ),
    html_content: Type.Optional(
      Type.String({
        maxLength: 1048576,
        description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.',
      }),
    ),
    name: Type.String({
      maxLength: 100,
      description: 'Name of the transactional template version.',
    }),
    plain_content: Type.Optional(
      Type.String({
        maxLength: 1048576,
        description:
          'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
        default: '<generated from html_content if left empty>',
      }),
    ),
    subject: Type.String({
      maxLength: 255,
      description: 'Subject of the new transactional template version.',
    }),
    test_data: Type.Optional(
      Type.String({
        description:
          'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
      }),
    ),
  },
  {
    ref: 'transactional_template_version_create',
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
  },
)

export type TransactionalTemplateVersionCreate = Static<
  typeof TransactionalTemplateVersionCreateSchema
>

export const TransactionalTemplateVersionOutputSchema = Type.Intersect(
  [
    Type.Object({ warnings: Type.Optional(Type.Array(TransactionalTemplateWarningSchema)) }),
    TransactionalTemplateVersionCreateSchema,
    TransactionalTemplatesVersionOutputLeanSchema,
  ],
  { ref: 'transactional_template_version_output' },
)

export type TransactionalTemplateVersionOutput = Static<
  typeof TransactionalTemplateVersionOutputSchema
>

export const UserProfileSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({ description: 'The street address for this user profile.' }),
    ),
    address2: Type.Optional(
      Type.String({
        description: 'An optional second line for the street address of this user profile.',
      }),
    ),
    city: Type.Optional(Type.String({ description: 'The city for the user profile.' })),
    company: Type.Optional(
      Type.String({ description: 'That company that this user profile is associated with.' }),
    ),
    country: Type.Optional(Type.String({ description: 'Th country of this user profile.' })),
    first_name: Type.Optional(Type.String({ description: 'The first name of the user.' })),
    last_name: Type.Optional(Type.String({ description: 'The last name of the user.' })),
    phone: Type.Optional(Type.String({ description: 'The phone number for the user.' })),
    state: Type.Optional(Type.String({ description: 'The state for this user.' })),
    website: Type.Optional(Type.String({ description: 'The website associated with this user.' })),
    zip: Type.Optional(Type.String({ description: 'The zip code for this user.' })),
  },
  {
    ref: 'user_profile',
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
  },
)

export type UserProfile = Static<typeof UserProfileSchema>

export const UserScheduledSendStatusSchema = Type.Intersect(
  [
    MailBatchIdSchema,
    Type.Object(
      {
        status: Type.Union([Type.Literal('cancel'), Type.Literal('pause')], {
          description: 'The status of the scheduled send.',
        }),
      },
      { description: 'The status of the scheduled send.' },
    ),
  ],
  {
    ref: 'user_scheduled_send_status',
    examples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi', status: 'pause' }],
  },
)

export type UserScheduledSendStatus = Static<typeof UserScheduledSendStatusSchema>

export const VerifiedSenderRequestSchemaSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ maxLength: 100 })),
    address2: Type.Optional(Type.String({ maxLength: 100 })),
    city: Type.Optional(Type.String({ maxLength: 150 })),
    country: Type.Optional(Type.String({ maxLength: 100 })),
    from_email: Type.String({ format: 'email', maxLength: 256 }),
    from_name: Type.Optional(Type.String({ maxLength: 256 })),
    nickname: Type.String({ maxLength: 100 }),
    reply_to: Type.String({ format: 'email', maxLength: 256 }),
    reply_to_name: Type.Optional(Type.String({ maxLength: 256 })),
    state: Type.Optional(Type.String({ maxLength: 2 })),
    zip: Type.Optional(Type.String({ maxLength: 10 })),
  },
  {
    ref: 'verified-sender-request-schema',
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
  },
)

export type VerifiedSenderRequestSchema = Static<typeof VerifiedSenderRequestSchemaSchema>

export const VerifiedSenderResponseSchemaSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    address2: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    from_email: Type.Optional(Type.String()),
    from_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    locked: Type.Optional(Type.Boolean()),
    nickname: Type.Optional(Type.String()),
    reply_to: Type.Optional(Type.String()),
    reply_to_name: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    verified: Type.Optional(Type.Boolean()),
    zip: Type.Optional(Type.String()),
  },
  {
    ref: 'verified-sender-response-schema',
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
  },
)

export type VerifiedSenderResponseSchema = Static<typeof VerifiedSenderResponseSchemaSchema>

export const WebhookSchema = Type.Object(
  {
    nonce: Type.String({
      minLength: 8,
      maxLength: 32,
      description: 'The one time nonce to use when "signature" is "hmac-sha1"',
    }),
    url: Type.String({ description: 'The URL to invoke in the webhook' }),
  },
  { ref: 'webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhooksEventWebhookRequestSchema = Type.Object(
  {
    bounce: Type.Boolean({
      description: 'Receiving server could not or would not accept message.',
    }),
    click: Type.Boolean({
      description:
        'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
    }),
    deferred: Type.Boolean({
      description: "Recipient's email server temporarily rejected message.",
    }),
    delivered: Type.Boolean({
      description: 'Message has been successfully delivered to the receiving server.',
    }),
    dropped: Type.Boolean({
      description:
        'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
    }),
    enabled: Type.Boolean({ description: 'Indicates if the event webhook is enabled.' }),
    group_resubscribe: Type.Boolean({
      description:
        'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    group_unsubscribe: Type.Boolean({
      description:
        'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    oauth_client_id: Type.Optional(
      Type.String({
        description:
          'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
      }),
    ),
    oauth_token_url: Type.Optional(
      Type.String({
        description:
          'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
      }),
    ),
    open: Type.Boolean({
      description:
        'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
    }),
    processed: Type.Boolean({
      description: 'Message has been received and is ready to be delivered.',
    }),
    spam_report: Type.Boolean({ description: 'Recipient marked a message as spam.' }),
    unsubscribe: Type.Boolean({
      description:
        "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
    }),
    url: Type.String({ description: 'The URL that you want the event webhook to POST to.' }),
  },
  { ref: 'webhooks-event-webhook-request' },
)

export type WebhooksEventWebhookRequest = Static<typeof WebhooksEventWebhookRequestSchema>

export const TraitAuthorizationHeaderAuthorizationParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'Bearer <<YOUR_API_KEY_HERE>>' }))),
)
export const TraitAutomationQueryParamsGroupByParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.Literal('step_id'))),
)
export const TraitAutomationQueryParamsStepIdsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
)
export const TraitBaseParamsAggregatedByParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('day'), Type.Literal('total')], { default: 'total' })),
  ),
)
export const TraitBaseParamsEndDateParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ format: 'date', default: '' }))),
)
export const TraitBaseParamsStartDateParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ format: 'date', default: '' }))),
)
export const TraitBaseParamsTimezoneParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'UTC' }))),
)
export const TraitDesignsQueryStringsPageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TraitDesignsQueryStringsPageTokenParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const TraitDesignsQueryStringsSummaryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const TraitOnBehalfOfSubuserOnBehalfOfParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  ),
)
export const TraitPaginationPageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
  ),
)
export const TraitPaginationPageTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TraitSinglesendQueryParams2AbPhaseIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('test'), Type.Literal('send')])),
)
export const TraitSinglesendQueryParams2AbVariationIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const TraitSinglesendQueryParams2GroupByParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Union([Type.Literal('ab_variation'), Type.Literal('ab_phase')])),
  ),
)
export const TraitSinglesendQueryParamsGroupByParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Union([Type.Literal('ab_variation'), Type.Literal('ab_phase')])),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetAggregatedByParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetEndDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetOffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetStartDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const TraitStatsAdvancedStatsBaseQueryStringsAggregatedByParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
  ),
)
export const TraitStatsAdvancedStatsBaseQueryStringsEndDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const TraitStatsAdvancedStatsBaseQueryStringsStartDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const DELETEContactdbListsListIdBodyRequestBody = {
  content: { 'application/json': { schema: { nullable: true } } },
}
export const CreateIntegrationRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateIntegrationRequestSchema)) },
  },
}
export const DesignDuplicateInputRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DesignDuplicateInputSchema)) },
  },
}
export const MonitorRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(MonitorSchema)) } },
}
export const ParseSettingRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ParseSettingSchema)) } },
}
export const SegmentWriteV2RequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SegmentWriteV2Schema)) } },
}
export const SinglesendRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SinglesendRequestSchema)) },
  },
}
export const SuppressionsRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SuppressionsRequestSchema)) },
  },
}
export const TransactionalTemplateVersionCreateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(TransactionalTemplateVersionCreateSchema)),
    },
  },
}
export const VerifiedSenderRequestSchemaRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(VerifiedSenderRequestSchemaSchema)) },
  },
}

export const TraitApiKeysErrors400Response = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)) },
  },
  description: '',
}
export const TraitApiKeysErrors403Response = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)) },
  },
  description: '',
}
export const TraitApiKeysErrors404Response = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)) },
  },
  description: '',
}
export const TraitCancelScheduledSendsErrors400Response = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            errors: Type.Optional(
              Type.Array(
                Type.Object({
                  field: Type.Optional(Type.String()),
                  help: Type.Optional(Type.Object({})),
                  message: Type.Optional(Type.String()),
                }),
              ),
            ),
            id: Type.Optional(Type.String()),
          }),
        ),
      ),
    },
  },
  description: '',
}
export const TraitErrorResponse400Response = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)) },
  },
  description: '',
}
export const TraitErrors400Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSegV2Schema)) } },
  description: '',
}
export const TraitErrors404Response = { description: '' }
export const TraitErrors500Response = { description: '' }
export const TraitGlobalErrors401Response = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)) },
  },
  description: '',
}
export const TraitGlobalErrors403Response = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)) },
  },
  description: '',
}
export const TraitGlobalErrors404Response = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)) },
  },
  description: '',
}
export const TraitGlobalErrors500Response = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            errors: Type.Optional(
              Type.Array(Type.Object({ message: Type.Optional(Type.String()) })),
            ),
          }),
        ),
      ),
    },
  },
  description: '',
}
export const TraitMailSendErrors400Response = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)) },
  },
  description: '',
}
export const TraitMailSendErrors413Response = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)) },
  },
  description: '',
}
export const TraitMakoErrorResponse400Response = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            errors: Type.Optional(
              Type.Array(
                Type.Object({
                  error_id: Type.Optional(
                    Type.String({ description: 'The ID associated with the error.' }),
                  ),
                  field: Type.Optional(
                    Type.Union([
                      Type.String({ description: 'The field that generated the error.' }),
                      Type.Null(),
                    ]),
                  ),
                  message: Type.String({ description: 'The error message.' }),
                  parameter: Type.Optional(Type.String()),
                }),
              ),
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
        toStandardSchemaV1(
          Type.Object({
            errors: Type.Optional(
              Type.Array(
                Type.Object({
                  error_id: Type.Optional(
                    Type.String({ description: 'The ID associated with the error.' }),
                  ),
                  field: Type.Optional(
                    Type.Union([
                      Type.String({ description: 'The field that generated the error.' }),
                      Type.Null(),
                    ]),
                  ),
                  message: Type.String({ description: 'The error message.' }),
                  parameter: Type.Optional(Type.String()),
                }),
              ),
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
        toStandardSchemaV1(
          Type.Object({
            errors: Type.Optional(
              Type.Array(
                Type.Object({
                  error_id: Type.Optional(
                    Type.String({ description: 'The ID associated with the error.' }),
                  ),
                  field: Type.Optional(
                    Type.Union([
                      Type.String({ description: 'The field that generated the error.' }),
                      Type.Null(),
                    ]),
                  ),
                  message: Type.String({ description: 'The error message.' }),
                  parameter: Type.Optional(Type.String()),
                }),
              ),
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
        toStandardSchemaV1(
          Type.Object({
            errors: Type.Optional(
              Type.Array(
                Type.Object({
                  error_id: Type.Optional(
                    Type.String({ description: 'The ID associated with the error.' }),
                  ),
                  field: Type.Optional(
                    Type.Union([
                      Type.String({ description: 'The field that generated the error.' }),
                      Type.Null(),
                    ]),
                  ),
                  message: Type.String({ description: 'The error message.' }),
                  parameter: Type.Optional(Type.String()),
                }),
              ),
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
        toStandardSchemaV1(
          Type.Object({
            errors: Type.Optional(
              Type.Array(
                Type.Object({
                  error_id: Type.Optional(
                    Type.String({ description: 'The ID associated with the error.' }),
                  ),
                  field: Type.Optional(
                    Type.Union([
                      Type.String({ description: 'The field that generated the error.' }),
                      Type.Null(),
                    ]),
                  ),
                  message: Type.String({ description: 'The error message.' }),
                  parameter: Type.Optional(Type.String()),
                }),
              ),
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
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ _metadata: Type.Optional(MetadataSchema) })),
      ),
    },
  },
  description: '',
}
export const TraitSingleSignOnErrorsTrait400Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SsoErrorResponseSchema)) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait401Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SsoErrorResponseSchema)) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait403Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SsoErrorResponseSchema)) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait429Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SsoErrorResponseSchema)) } },
  description: '',
}
export const TraitSingleSignOnErrorsTrait500Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SsoErrorResponseSchema)) } },
  description: '',
}
