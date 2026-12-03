import { t } from 'elysia'

export const SendersIdRequestBodySchema = t.Object(
  {
    address: t.String({ description: 'The physical address of the sender identity.' }),
    address_2: t.Optional(
      t.String({ description: 'Additional sender identity address information.' }),
    ),
    city: t.String({ description: 'The city of the sender identity.' }),
    country: t.String({ description: 'The country of the sender identity.' }),
    from: t.Object({
      email: t.String({
        description: 'This is where the email will appear to originate from for your recipient',
      }),
      name: t.String({
        description:
          'This is the name appended to the from email field. IE - Your name or company name.',
      }),
    }),
    nickname: t.String({
      description: 'A nickname for the sender identity. Not used for sending.',
    }),
    reply_to: t.Optional(
      t.Object({
        email: t.String({ description: 'This is the email that your recipient will reply to.' }),
        name: t.Optional(
          t.String({
            description:
              'This is the name appended to the reply to email field. IE - Your name or company name.',
          }),
        ),
      }),
    ),
    state: t.Optional(t.String({ description: 'The state of the sender identity.' })),
    zip: t.Optional(t.String({ description: 'The zipcode of the sender identity.' })),
  },
  { title: 'Senders ID Request Body' },
)

export const TNESenderIDSchema = t.Intersect(
  [
    t.Object({
      id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The unique identifier of the sender.',
        }),
      ),
    }),
    SendersIdRequestBodySchema,
    t.Object({
      created_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The time the sender identity was created.',
        }),
      ),
      locked: t.Optional(
        t.Boolean({
          description:
            "A sender identity is locked when it is associated with a campaign in the Draft, Scheduled, or In Progress state. You can't update or delete a locked sender identity.",
        }),
      ),
      updated_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The time the sender identity was last updated.',
        }),
      ),
      verified: t.Optional(
        t.Object(
          {
            reason: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The reason for a verification failure, or null if verification succeeeded or has yet to take place.',
                }),
                t.Null(),
              ]),
            ),
            status: t.Optional(
              t.Boolean({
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
  { title: 'Sender ID Response Body' },
)

export const MetadataSchema = t.Object(
  {
    count: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    next: t.Optional(t.String({ format: 'uri' })),
    prev: t.Optional(t.String({ format: 'uri' })),
    self: t.Optional(t.String({ format: 'uri' })),
  },
  { title: '_metadata' },
)

export const AbbvMessageSchema = t.Object(
  {
    clicks_count: t.Integer({ maximum: 9007199254740991 }),
    from_email: t.String(),
    last_event_time: t.String({ description: 'iso 8601 format' }),
    msg_id: t.String(),
    opens_count: t.Integer({ maximum: 9007199254740991 }),
    status: t.UnionEnum(['processed', 'delivered', 'not_delivered'], { default: undefined }),
    subject: t.String(),
    to_email: t.String(),
  },
  {
    example: {
      clicks_count: 2,
      from_email: 'from@test.com',
      last_event_time: '2017-10-13T18:56:21Z',
      msg_id: 'abc123',
      opens_count: 1,
      status: 'processed',
      subject: 'anim Duis sint veniam',
      to_email: 'test@test.com',
    },
    title: 'Abbv. Message',
  },
)

export const AbtestSummarySchema = t.Union([
  t.Object(
    {
      duration: t.String({ description: 'How long the A/B Testing will last' }),
      expiration_date: t.Union([
        t.String({ description: 'Last day to select an A/B Test Winner' }),
        t.Null(),
      ]),
      test_percentage: t.Integer({
        maximum: 9007199254740991,
        description: 'What percentage of your recipient will be included in your A/B testing',
      }),
      type: t.UnionEnum(['subject', 'content'], {
        description: 'What differs between the A/B tests',
        default: undefined,
      }),
      winner_criteria: t.UnionEnum(['open', 'click', 'manual'], {
        description: 'How the winner will be decided',
        default: undefined,
      }),
      winner_selected_at: t.Union([
        t.String({ description: 'When the winner was selected' }),
        t.Null(),
      ]),
      winning_template_id: t.String({ description: 'Winner of the A/B Test' }),
    },
    { title: 'abTest_summary' },
  ),
  t.Null(),
])

export const AdvancedStatsClicksSchema = t.Object(
  {
    clicks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of links that were clicked in your emails.',
      }),
    ),
    unique_clicks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of unique recipients who clicked links in your emails.',
      }),
    ),
  },
  {
    title: 'Stats: Advanced Stats with Clicks',
    description: 'The individual events and their stats.',
  },
)

export const AdvancedStatsOpensSchema = t.Object(
  {
    opens: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of times your emails were opened by recipients.',
      }),
    ),
    unique_opens: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of unique recipients who opened your emails.',
      }),
    ),
  },
  {
    title: 'Stats: Advanced Stats with Opens',
    description: 'The individual events and their stats.',
  },
)

export const AdvancedStatsClicksOpensSchema = t.Intersect(
  [AdvancedStatsClicksSchema, AdvancedStatsOpensSchema],
  {
    title: 'Stats: Advanced Stats with Clicks and Opens',
    description: 'The individual events and their stats.',
  },
)

export const AdvancedStatsMailboxProviderSchema = t.Intersect(
  [
    AdvancedStatsClicksOpensSchema,
    t.Object(
      {
        blocks: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of emails that were not allowed to be delivered by ISPs.',
          }),
        ),
        bounces: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of emails that bounced instead of being delivered.',
          }),
        ),
        deferred: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of emails that temporarily could not be delivered.',
          }),
        ),
        delivered: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
          }),
        ),
        drops: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The number of emails that were not delivered due to the recipient email address being on a suppression list.',
          }),
        ),
        processed: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Requests from your website, application, or mail client via SMTP Relay or the Web API that SendGrid processed.',
          }),
        ),
        requests: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of emails that were requested to be delivered.',
          }),
        ),
        spam_reports: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of recipients who marked your email as spam.',
          }),
        ),
      },
      { description: 'The individual events and their stats.' },
    ),
  ],
  {
    title: 'Stats: Advanced Stats for Mailbox Provider',
    description: 'The individual events and their stats.',
  },
)

export const SegmentStatusResponseSchema = t.Object(
  {
    error_message: t.Optional(
      t.String({
        description: 'Describes any errors that were encountered during query validation',
      }),
    ),
    query_validation: t.String({
      description: 'Status of query validation. PENDING, VALID, or INVALID',
    }),
  },
  {
    title: 'segment_status_response',
    description:
      "Segment status indicates whether the segment's contacts will be updated periodically",
  },
)

export const AllSegmentsResponseSchema = t.Object(
  {
    _metadata: t.Optional(MetadataSchema),
    contacts_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of contacts present in the segment',
    }),
    created_at: t.String({ description: 'ISO8601 timestamp of when the object was created' }),
    id: t.String({
      format: 'uuid',
      minLength: 36,
      maxLength: 36,
      description: 'ID assigned to the segment when created.',
    }),
    name: t.String({ minLength: 1, maxLength: 100, description: 'Name of the segment.' }),
    next_sample_update: t.String({
      description: 'ISO8601 timestamp of when the samples will be next updated',
    }),
    parent_list_ids: t.Array(t.String(), {
      uniqueItems: true,
      description:
        'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
    }),
    query_version: t.String({
      description:
        "If not set, segment contains a query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
    }),
    sample_updated_at: t.String({
      description: 'ISO8601 timestamp of when the samples were last updated',
    }),
    status: SegmentStatusResponseSchema,
    updated_at: t.String({ description: 'ISO8601 timestamp of when the object was last updated' }),
  },
  { title: 'all_segments_response' },
)

export const ApiErrorSchema = t.Object(
  { error_id: t.String(), field: t.String(), message: t.String() },
  { title: 'error' },
)

export const ApiErrorsSchema = t.Object(
  { errors: t.Optional(t.Array(ApiErrorSchema)) },
  { title: 'errors' },
)

export const ApiKeyNameIdSchema = t.Object(
  {
    api_key_id: t.Optional(t.String({ description: 'The ID of your API Key. ' })),
    name: t.Optional(t.String({ description: 'The name of your API Key.' })),
  },
  {
    example: { api_key_id: 'qfTQ6KG0QBiwWdJ0-pCLCA', name: 'Mail Send' },
    title: 'API Key Name and ID',
  },
)

export const ApiKeyNameIdScopesSchema = t.Intersect(
  [
    t.Object({
      scopes: t.Optional(
        t.Array(t.String(), { description: 'The permissions this API Key has access to.' }),
      ),
    }),
    ApiKeyNameIdSchema,
  ],
  {
    example: {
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
    title: 'API Key Name, ID, and Scopes',
  },
)

export const AuthenticationDomainSchema = t.Object(
  {
    automatic_security: t.Boolean({
      description: 'Indicates if this authenticated domain uses automated security.',
    }),
    custom_spf: t.Boolean({
      description: 'Indicates whether this authenticated domain uses custom SPF.',
    }),
    default: t.Boolean({ description: 'Indicates if this is the default authenticated domain.' }),
    dns: t.Object(
      {
        dkim1: t.Object(
          {
            data: t.String({ description: 'The DNS record.' }),
            host: t.String({ description: 'The domain that this DNS record was created for.' }),
            type: t.String({ description: 'The type of DNS record.' }),
            valid: t.Boolean({ description: 'Indicates if this is a valid DNS record.' }),
          },
          { description: 'A DNS record.' },
        ),
        dkim2: t.Object(
          {
            data: t.String({ description: 'The DNS record.' }),
            host: t.String({ description: 'The domain that this DNS record was created for.' }),
            type: t.String({ description: 'The type of DNS record.' }),
            valid: t.Boolean({ description: 'Indicates if this is a valid DNS record.' }),
          },
          { description: 'A DNS record.' },
        ),
        mail_cname: t.Object(
          {
            data: t.String({ description: 'The CNAME record.' }),
            host: t.String({
              format: 'hostname',
              description: 'The domain that this CNAME is created for.',
            }),
            type: t.String({ description: 'The type of DNS record.' }),
            valid: t.Boolean({ description: 'Indicates if this is a valid CNAME.' }),
          },
          { description: 'The CNAME for your sending domain that points to sendgrid.net.' },
        ),
      },
      { description: 'The DNS records used to authenticate the sending domain.' },
    ),
    domain: t.String({ description: 'The domain to be authenticated.' }),
    id: t.Number({ description: 'The ID of the authenticated domain.' }),
    ips: t.Array(t.String(), {
      description: 'The IPs to be included in the custom SPF record for this authenticated domain.',
    }),
    legacy: t.Boolean({
      description:
        "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
    }),
    subdomain: t.String({ description: 'The subdomain to use for this authenticated domain.' }),
    user_id: t.Number({ description: 'The ID of the user that this domain is associated with.' }),
    username: t.String({ description: 'The username that this domain will be associated with.' }),
    valid: t.Boolean({ description: 'Indicates if this is a valid authenticated domain.' }),
  },
  {
    example: {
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
    title: 'Domain Authentication - Mandatory Subdomain',
  },
)

export const LinkTrackingMetadataSchema = t.Object(
  {
    count: t.Optional(
      t.Number({ description: 'The number of items in the entire list, i.e., across all pages.' }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
      }),
    ),
    prev: t.Optional(
      t.String({
        format: 'uri',
        description:
          "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
      }),
    ),
    self: t.Optional(
      t.String({ format: 'uri', description: 'The URL of the current page of results.' }),
    ),
  },
  { title: 'link tracking metadata' },
)

export const AutomationsLinkStatsResponseSchema = t.Object(
  {
    _metadata: LinkTrackingMetadataSchema,
    results: t.Array(
      t.Object({
        clicks: t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'The number of clicks on this particular link.',
        }),
        step_id: t.String({
          format: 'uuid',
          description:
            'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
        }),
        url: t.String({
          format: 'uri',
          description:
            'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
        }),
        url_location: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description:
              'This is the location of the link clicked in each Automation step. Links are located according to their position within the message; the topmost link has index `0`.',
          }),
        ),
      }),
      { description: '' },
    ),
    total_clicks: t.Integer({ maximum: 9007199254740991 }),
  },
  { title: 'automations-link-stats-response' },
)

export const Metadata2Schema = t.Object(
  {
    count: t.Optional(
      t.Number({ description: 'The number of items in the entire list, i.e., across all pages.' }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
      }),
    ),
    prev: t.Optional(
      t.String({
        format: 'uri',
        description:
          "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
      }),
    ),
    self: t.Optional(
      t.String({ format: 'uri', description: 'The URL of the current page of results.' }),
    ),
  },
  { title: 'metadata' },
)

export const MetricsSchema = t.Object(
  {
    bounce_drops: t.Integer({ maximum: 9007199254740991 }),
    bounces: t.Integer({ maximum: 9007199254740991 }),
    clicks: t.Integer({ maximum: 9007199254740991 }),
    delivered: t.Integer({ maximum: 9007199254740991 }),
    invalid_emails: t.Integer({ maximum: 9007199254740991 }),
    opens: t.Integer({ maximum: 9007199254740991 }),
    requests: t.Integer({ maximum: 9007199254740991 }),
    spam_report_drops: t.Integer({ maximum: 9007199254740991 }),
    spam_reports: t.Integer({ maximum: 9007199254740991 }),
    unique_clicks: t.Integer({ maximum: 9007199254740991 }),
    unique_opens: t.Integer({ maximum: 9007199254740991 }),
    unsubscribes: t.Integer({ maximum: 9007199254740991 }),
  },
  { title: 'metrics' },
)

export const AutomationsResponseSchema = t.Object(
  {
    _metadata: t.Optional(Metadata2Schema),
    results: t.Array(
      t.Object({
        aggregation: t.String({
          description:
            'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
          default: 'total',
        }),
        id: t.String({
          format: 'uuid',
          description: 'This is the ID of the Automation you are requesting stats for.',
        }),
        stats: t.Optional(MetricsSchema),
        step_id: t.String({
          description:
            'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
          default: 'all',
        }),
      }),
    ),
  },
  { title: 'automations-response' },
)

export const BlocksResponseSchema = t.Array(
  t.Object({
    created: t.Integer({
      maximum: 9007199254740991,
      description:
        'A Unix timestamp indicating when the email address was added to the blocks list.',
    }),
    email: t.String({
      format: 'email',
      description: 'The email address that was added to the block list.',
    }),
    reason: t.String({ description: 'An explanation for the reason of the block.' }),
    status: t.String({ description: 'The status of the block.' }),
  }),
  {
    example: [
      {
        created: 1443651154,
        email: 'example@example.com',
        reason: 'error dialing remote address: dial tcp 10.57.152.165:25: no route to host',
        status: '4.0.0',
      },
    ],
    title: 'Blocks Response',
  },
)

export const BounceResponseSchema = t.Object(
  {
    created: t.Optional(
      t.Number({
        description: 'The unix timestamp for when the bounce record was created at SendGrid.',
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        description: 'The email address that was added to the bounce list.',
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          'The reason for the bounce. This typically will be a bounce code, an enhanced code, and a description.',
      }),
    ),
    status: t.Optional(t.String({ description: 'Enhanced SMTP bounce response' })),
  },
  {
    example: {
      created: 1250337600,
      email: 'example@example.com',
      reason:
        "550 5.1.1 The email account that you tried to reach does not exist. Please try double-checking the recipient's email address for typos or unnecessary spaces. Learn more at  https://support.google.com/mail/answer/6596 o186si2389584ioe.63 - gsmtp ",
      status: '5.1.1',
    },
    title: 'Bounce Response',
  },
)

export const CampaignRequestSchema = t.Object(
  {
    categories: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'The categories you would like associated to this campaign.',
        }),
        t.Null(),
      ]),
    ),
    custom_unsubscribe_url: t.Optional(
      t.Union([
        t.String({
          description:
            'This is the url of the custom unsubscribe page that you provide for customers to unsubscribe from your suppression groups.',
        }),
        t.Null(),
      ]),
    ),
    editor: t.Optional(
      t.UnionEnum(['code', 'design'], {
        description: 'The editor used in the UI.',
        default: undefined,
      }),
    ),
    html_content: t.Optional(
      t.Union([t.String({ description: 'The HTML of your marketing email.' }), t.Null()]),
    ),
    ip_pool: t.Optional(
      t.Union([
        t.String({ description: 'The pool of IPs that you would like to send this email from.' }),
        t.Null(),
      ]),
    ),
    list_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          description:
            'The IDs of the lists you are sending this campaign to. You can have both segment IDs and list IDs',
        }),
        t.Null(),
      ]),
    ),
    plain_content: t.Optional(
      t.Union([t.String({ description: 'The plain text content of your emails.' }), t.Null()]),
    ),
    segment_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          description:
            'The segment IDs that you are sending this list to. You can have both segment IDs and list IDs. Segments are limited to 10 segment IDs.',
        }),
        t.Null(),
      ]),
    ),
    sender_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The ID of the "sender" identity that you have created. Your recipients will see this as the "from" on your marketing emails.',
        }),
        t.Null(),
      ]),
    ),
    subject: t.Optional(
      t.Union([
        t.String({ description: 'The subject of your campaign that your recipients will see.' }),
        t.Null(),
      ]),
    ),
    suppression_group_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The suppression group that this marketing email belongs to, allowing recipients to opt-out of emails of this type.',
        }),
        t.Null(),
      ]),
    ),
    title: t.String({
      description:
        'The display title of your campaign. This will be viewable by you in the Marketing Campaigns UI.',
    }),
  },
  {
    example: {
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
    title: 'Campaigns Request',
  },
)

export const CampaignResponseSchema = t.Intersect(
  [
    CampaignRequestSchema,
    t.Object({
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      status: t.String({ description: 'The status of your campaign.' }),
    }),
  ],
  { title: 'Campaigns Response' },
)

export const CategoryStatsSchema = t.Object(
  {
    date: t.String({ description: 'The date the statistics were gathered.' }),
    stats: t.Optional(
      t.Array(
        t.Object({
          metrics: t.Optional(
            t.Object({
              blocks: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of emails that were not allowed to be delivered by ISPs.',
              }),
              bounce_drops: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of emails that were dropped because of a bounce.',
              }),
              bounces: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of emails that bounced instead of being delivered.',
              }),
              clicks: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of links that were clicked.',
              }),
              deferred: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of emails that temporarily could not be delivered.',
              }),
              delivered: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
              }),
              invalid_emails: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
              }),
              opens: t.Integer({
                maximum: 9007199254740991,
                description: 'The total number of times your emails were opened by recipients.',
              }),
              processed: t.Integer({
                maximum: 9007199254740991,
                description:
                  'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
              }),
              requests: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of emails that were requested to be delivered.',
              }),
              spam_report_drops: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
              }),
              spam_reports: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of recipients who marked your email as spam.',
              }),
              unique_clicks: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of unique recipients who clicked links in your emails.',
              }),
              unique_opens: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of unique recipients who opened your emails.',
              }),
              unsubscribe_drops: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The number of emails dropped due to a recipient unsubscribing from your emails.',
              }),
              unsubscribes: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of recipients who unsubscribed from your emails.',
              }),
            }),
          ),
          name: t.Optional(t.String({ description: 'The name of the category.' })),
          type: t.String({ description: 'How you are segmenting your statistics.' }),
        }),
      ),
    ),
  },
  {
    example: {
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
    title: 'Stats: Category Stats',
  },
)

export const CcBccEmailObjectSchema = t.Object(
  {
    email: t.String({ format: 'email', description: "The intended recipient's email address." }),
    name: t.Optional(t.String({ description: "The intended recipient's name." })),
  },
  { example: { email: 'jane_doe@example.com', name: 'Jane Doe' }, title: 'CC BCC Email Object' },
)

export const ClickTrackingSchema = t.Object(
  {
    enable_text: t.Boolean({
      description: 'Indicates if click tracking is enabled for plain text emails.',
    }),
    enabled: t.Boolean({ description: 'Indicates if click tracking is enabled or disabled.' }),
  },
  { example: { enable_text: false, enabled: false }, title: 'Settings: Click Tracking' },
)

export const SelfmetadataSchema = t.Object(
  { self: t.Optional(t.String({ description: 'A link to this object.' })) },
  { title: 'selfMetadata' },
)

export const CustomFieldsByNameSchema = t.Object(
  {},
  {
    example: {
      birthday: '2002-10-02T15:00:00Z',
      favoriteQuote: 'Coffee is a beverage that puts one to sleep when not drank.',
      shoe_size: 9.5,
    },
    title: 'custom-fields-by-name',
  },
)

export const ContactDetailsSchema = t.Object(
  {
    _metadata: t.Optional(SelfmetadataSchema),
    address_line_1: t.Optional(t.String()),
    address_line_2: t.Optional(t.String()),
    alternate_emails: t.Optional(t.Array(t.String())),
    city: t.Optional(t.String()),
    country: t.Optional(t.String()),
    created_at: t.String({ description: 'The ISO8601 timestamp when the contact was created.' }),
    custom_fields: t.Optional(CustomFieldsByNameSchema),
    email: t.Optional(t.String()),
    first_name: t.Optional(t.String()),
    id: t.String(),
    last_name: t.Optional(t.String()),
    list_ids: t.Array(t.String()),
    postal_code: t.Optional(t.String()),
    state_province_region: t.Optional(t.String()),
    updated_at: t.String({ description: 'The ISO8601 timestamp when the contact was updated.' }),
  },
  { title: 'contact-details' },
)

export const ContactDetails2Schema = t.Object(
  {
    _metadata: t.Optional(SelfmetadataSchema),
    address_line_1: t.Optional(t.String()),
    address_line_2: t.Optional(t.String()),
    alternate_emails: t.Optional(t.Union([t.Array(t.String({ format: 'email' })), t.Null()])),
    city: t.Optional(t.String()),
    country: t.Optional(t.String()),
    created_at: t.Date(),
    custom_fields: t.Optional(t.Object({})),
    email: t.Optional(t.String({ format: 'email' })),
    facebook: t.Optional(t.String()),
    first_name: t.Optional(t.String()),
    id: t.String({ format: 'uuid', minLength: 36, maxLength: 36 }),
    last_name: t.Optional(t.String()),
    line: t.Optional(t.String()),
    list_ids: t.Array(t.String({ format: 'uuid' })),
    phone_number: t.Optional(t.String()),
    postal_code: t.Optional(t.String()),
    segment_ids: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    state_province_region: t.Optional(t.String()),
    unique_name: t.Optional(t.String()),
    updated_at: t.Date(),
    whatsapp: t.Optional(t.String()),
  },
  { title: 'contact-details2' },
)

export const ContactDetails3Schema = t.Object(
  {
    _metadata: t.Optional(SelfmetadataSchema),
    address_line_1: t.Optional(t.String()),
    address_line_2: t.Optional(t.String()),
    alternate_emails: t.Optional(t.Array(t.String())),
    city: t.Optional(t.String()),
    country: t.Optional(t.String()),
    created_at: t.String(),
    custom_fields: t.Optional(t.Object({})),
    email: t.Optional(t.String()),
    facebook: t.Optional(t.String()),
    first_name: t.Optional(t.String()),
    id: t.String(),
    last_name: t.Optional(t.String()),
    line: t.Optional(t.String()),
    list_ids: t.Array(t.String()),
    phone_number: t.Optional(t.String()),
    postal_code: t.Optional(t.String()),
    segment_ids: t.Array(t.String()),
    state_province_region: t.Optional(t.String()),
    unique_name: t.Optional(t.String()),
    updated_at: t.String(),
    whatsapp: t.Optional(t.String()),
  },
  { title: 'contact-details3' },
)

export const ContactExportSchema = t.Object(
  {
    _metadata: t.Optional(Metadata2Schema),
    completed_at: t.Optional(
      t.String({ description: 'The ISO8601 timestamp when the export was completed.' }),
    ),
    contact_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of exported contacts.',
      }),
    ),
    created_at: t.String({ description: 'The ISO8601 timestamp when the export was begun.' }),
    expires_at: t.String({
      description: 'The ISO8601 timestamp when the exported file on S3 will expire.',
    }),
    id: t.String(),
    message: t.Optional(
      t.String({ description: 'A human readable message if the status is `failure`.' }),
    ),
    status: t.UnionEnum(['pending', 'ready', 'failure'], {
      description: "The export job's status. Allowed values: `pending`, `ready`, or `failure`.",
      default: undefined,
    }),
    updated_at: t.String({ description: 'The ISO8601 timestamp when the export was updated.' }),
    urls: t.Optional(
      t.Array(t.String(), {
        description: 'One or more download URLs for the contact file if the status is `ready`.',
      }),
    ),
  },
  { title: 'contact-export' },
)

export const ContactImportSchema = t.Object(
  {
    finished_at: t.Optional(
      t.String({ description: 'The ISO8601 timestamp when the job was finished.' }),
    ),
    id: t.Optional(t.String({ description: 'The job ID.' })),
    job_type: t.Optional(
      t.String({ description: 'The job type. Allowed values: `upsert`, or `delete`.' }),
    ),
    results: t.Optional(
      t.Object(
        {
          created_count: t.Optional(
            t.Number({ description: 'Created contact count from the import.' }),
          ),
          deleted_count: t.Optional(
            t.Number({ description: 'Count of deleted contacts that resulted in error.' }),
          ),
          errored_count: t.Optional(
            t.Number({ description: 'Count of imported contacts that resulted in error.' }),
          ),
          errors_url: t.Optional(
            t.String({
              description:
                'The download URL of the file which provides information about any errors.',
            }),
          ),
          requested_count: t.Optional(
            t.Number({ description: 'Requested contact count from the import.' }),
          ),
          updated_count: t.Optional(
            t.Number({ description: 'Updated contact count from the import.' }),
          ),
        },
        { description: 'Result map of the import job.' },
      ),
    ),
    started_at: t.Optional(
      t.String({ description: 'The ISO8601 timestamp when the job was created.' }),
    ),
    status: t.Optional(
      t.String({
        description:
          'The job state. Allowed values: `pending`, `completed`, `errored`, or `failed`.',
      }),
    ),
  },
  { title: 'contact-import' },
)

export const CustomFieldsByIdSchema = t.Object(
  {},
  {
    example: {
      e2: 'Coffee is a beverage that puts one to sleep when not drank.',
      w1: '2002-10-02T15:00:00Z',
      w33: 9.5,
    },
    title: 'custom-fields-by-id',
  },
)

export const ContactRequestSchema = t.Object(
  {
    address_line_1: t.Optional(
      t.String({ maxLength: 100, description: 'The first line of the address.' }),
    ),
    address_line_2: t.Optional(
      t.String({ maxLength: 100, description: 'An optional second line for the address.' }),
    ),
    alternate_emails: t.Optional(
      t.Array(t.String({ maxLength: 254 }), {
        minItems: 0,
        maxItems: 5,
        description: 'Additional emails associated with the contact.',
      }),
    ),
    city: t.Optional(t.String({ maxLength: 60, description: "The contact's city." })),
    country: t.Optional(
      t.String({
        maxLength: 50,
        description: "The contact's country. Can be a full name or an abbreviation.",
      }),
    ),
    custom_fields: t.Optional(CustomFieldsByIdSchema),
    email: t.String({
      maxLength: 254,
      description: "The contact's primary email. This is required to be a valid email.",
    }),
    first_name: t.Optional(
      t.String({ maxLength: 50, description: "The contact's personal name." }),
    ),
    last_name: t.Optional(t.String({ maxLength: 50, description: "The contact's family name." })),
    postal_code: t.Optional(
      t.String({ description: "The contact's ZIP code or other postal code." }),
    ),
    state_province_region: t.Optional(
      t.String({ maxLength: 50, description: "The contact's state, province, or region." }),
    ),
  },
  { title: 'contact-request' },
)

export const ContactSummarySchema = t.Object(
  {
    _metadata: t.Optional(SelfmetadataSchema),
    created_at: t.Number({ description: 'Unix Epoch Timestamp.' }),
    email: t.Optional(t.String({ description: 'Primary email address.' })),
    first_name: t.Optional(t.String()),
    id: t.String({ description: 'Contact UUID.' }),
    last_name: t.Optional(t.String()),
    list_ids: t.Array(t.String(), { description: 'List UUID linked with this contact.' }),
    updated_at: t.Number({ description: 'Unix Epoch Timestamp.' }),
  },
  { title: 'contact-summary' },
)

export const ContactResponseSchema = t.Object(
  {
    address_line_1: t.String({
      minLength: 0,
      description: 'First line of address of the contact. This is a reserved field.',
    }),
    address_line_2: t.String({
      minLength: 0,
      description: 'Second line of address of the contact. This is a reserved field.',
    }),
    alternate_emails: t.Array(t.String({ format: 'email', minLength: 3, maxLength: 254 }), {
      minItems: 0,
      uniqueItems: true,
      description: 'Alternate emails of the contact. This is a reserved field.',
    }),
    city: t.String({
      pattern: '^[a-zA-Z\\u0080-\\u024F\\s\\/\\-\\)\\(\\`\\.\\"\\\']+$',
      minLength: 0,
      description: 'City associated with the contact. This is a reserved field.',
    }),
    country: t.String({
      minLength: 0,
      description: 'Country associated with the address of the contact. This is a reserved field.',
    }),
    custom_fields: t.Object(
      {
        '': t.Optional(t.String()),
        custom_field_name1: t.Optional(t.String({ minLength: 0 })),
        custom_field_name2: t.Optional(t.String({ minLength: 0 })),
      },
      {
        minProperties: 0,
        description:
          'The user may choose to create up to 120 custom fields or none at all. This is not a reserved field.',
      },
    ),
    email: t.String({
      format: 'email',
      minLength: 3,
      maxLength: 254,
      description: 'Email of the contact. This is a reserved field.',
    }),
    first_name: t.String({
      minLength: 1,
      description: 'First name of the contact. This is a reserved field.',
    }),
    id: t.String({
      format: 'uuid',
      pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
      maxLength: 36,
      description: 'ID assigned to a contact when added to the system.',
    }),
    last_name: t.String({
      minLength: 1,
      description: 'Last name of the contact. This is a reserved field.',
    }),
    list_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        uniqueItems: true,
        description: 'IDs of all lists the contact is part of',
      }),
    ),
    postal_code: t.Integer({
      maximum: 9007199254740991,
      description: 'Zipcode associated with the address of the contact. This is a reserved field.',
    }),
    segment_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        uniqueItems: true,
        description: 'IDs of all segments the contact is part of',
      }),
    ),
    state_province_region: t.String({
      minLength: 0,
      description: 'State associated with the contact. This is a reserved field.',
    }),
  },
  {
    example: {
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
    title: 'contact_response',
  },
)

export const ContactdbCustomFieldSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the field' })),
    type: t.Optional(
      t.UnionEnum(['date', 'text', 'number'], {
        description: 'The type of the field.',
        default: undefined,
      }),
    ),
  },
  { example: { name: 'first_name', type: 'text' }, title: 'ContactDB Custom field schema.' },
)

export const ContactdbCustomFieldWithIdSchema = t.Intersect(
  [
    ContactdbCustomFieldSchema,
    t.Object({ id: t.Optional(t.Number({ description: 'The ID of the custom field.' })) }),
  ],
  { title: 'ContactDB Custom field schema with ID.' },
)

export const ContactdbCustomFieldWithIdValueSchema = t.Intersect(
  [
    ContactdbCustomFieldWithIdSchema,
    t.Object({
      value: t.Optional(
        t.Union([
          t.String({ description: "The value of this recipient's custom field" }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { title: 'ContactDB Custom field schema.' },
)

export const ContactdbListSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, description: 'The reference ID of your list.' }),
    name: t.String({
      description:
        'The name of your list. Must be unique against all other list and segment names.',
    }),
    recipient_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The count of recipients currently in the list.',
    }),
  },
  { example: { id: 1, name: 'listname', recipient_count: 0 }, title: 'ContactDB lists' },
)

export const ContactdbRecipientSchema = t.Object(
  {
    recipients: t.Optional(
      t.Array(
        t.Object({
          created_at: t.Optional(
            t.Number({
              description: 'The time this record was created in your contactdb, in unixtime.',
            }),
          ),
          custom_fields: t.Optional(
            t.Array(ContactdbCustomFieldWithIdValueSchema, {
              description: 'The custom fields assigned to this recipient and their values.',
            }),
          ),
          email: t.String({
            format: 'email',
            description:
              'The email address of this recipient. This is a default custom field that SendGrid provides.',
          }),
          first_name: t.Optional(
            t.Union([
              t.String({
                description:
                  'The first name of this recipient. This is a default custom field that SendGrid provides.',
              }),
              t.Null(),
            ]),
          ),
          id: t.Optional(t.String({ description: 'The ID of this recipient.' })),
          last_clicked: t.Optional(
            t.Union([
              t.Number({
                description:
                  'The last time this recipient clicked a link from one of your campaigns, in unixtime.',
              }),
              t.Null(),
            ]),
          ),
          last_emailed: t.Optional(
            t.Union([
              t.Number({
                description:
                  'The last time this user was emailed by one of your campaigns, in unixtime.',
              }),
              t.Null(),
            ]),
          ),
          last_name: t.Optional(
            t.Union([t.String({ description: 'The last name of the recipient.' }), t.Null()]),
          ),
          last_opened: t.Optional(
            t.Union([
              t.Number({
                description: 'The last time this recipient opened an email from you, in unixtime.',
              }),
              t.Null(),
            ]),
          ),
          updated_at: t.Optional(
            t.Number({ description: "The last update date for this recipient's record." }),
          ),
        }),
      ),
    ),
  },
  { title: 'ContactDB: Recipient' },
)

export const ContactdbRecipientCountSchema = t.Object(
  { recipient_count: t.Number({ description: 'The count of recipients.' }) },
  { example: { recipient_count: 1234 }, title: 'ContactDB: Recipient Count' },
)

export const ContactdbRecipientResponseSchema = t.Object(
  {
    error_count: t.Number({
      description: 'The number of errors found while adding recipients.',
      default: 0,
    }),
    error_indices: t.Optional(
      t.Array(t.Number(), {
        description: 'The indices of the recipient(s) sent that caused the error. ',
        default: [],
      }),
    ),
    errors: t.Optional(
      t.Array(
        t.Object({
          error_indices: t.Optional(t.Array(t.Number())),
          message: t.Optional(t.String()),
        }),
      ),
    ),
    new_count: t.Number({
      description: 'The count of new recipients added to the contactdb.',
      default: 0,
    }),
    persisted_recipients: t.Array(t.String(), {
      description: 'The recipient IDs of the recipients that already existed from this request.',
      default: [],
    }),
    updated_count: t.Number({
      description: 'The recipients who were updated from this request.',
      default: 0,
    }),
  },
  {
    example: {
      error_count: 1,
      error_indices: [2],
      errors: [{ error_indices: [2], message: 'Invalid email.' }],
      new_count: 2,
      persisted_recipients: ['YUBh', 'bWlsbGVyQG1pbGxlci50ZXN0'],
      updated_count: 0,
    },
    title: 'ContactDB: Recipient response',
  },
)

export const ContactdbSegmentsConditionsSchema = t.Object(
  {
    and_or: t.Optional(t.UnionEnum(['and', 'or', ''], { default: undefined })),
    field: t.String(),
    operator: t.UnionEnum(['eq', 'ne', 'lt', 'gt', 'contains'], { default: undefined }),
    value: t.String(),
  },
  { title: 'ContactDB: Segments: Conditions' },
)

export const ContactdbSegmentsSchema = t.Object(
  {
    conditions: t.Array(ContactdbSegmentsConditionsSchema, {
      description: 'The conditions for a recipient to be included in this segment.',
    }),
    list_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The list id from which to make this segment. Not including this ID will mean your segment is created from the main contactdb rather than a list.',
      }),
    ),
    name: t.String({ description: 'The name of this segment.' }),
    recipient_count: t.Optional(
      t.Number({
        description:
          'The count of recipients in this list. This is not included on creation of segments.',
      }),
    ),
  },
  {
    example: {
      conditions: [
        { and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' },
        { and_or: 'and', field: 'last_clicked', operator: 'gt', value: '01/02/2015' },
        { and_or: 'or', field: 'clicks.campaign_identifier', operator: 'eq', value: '513' },
      ],
      list_id: 4,
      name: 'Last Name Miller',
      recipient_count: 1234,
    },
    title: 'Create a Segment request',
  },
)

export const ContactdbSegmentsWithIdSchema = t.Intersect(
  [t.Object({ id: t.Number({ description: 'The ID of the segment.' }) }), ContactdbSegmentsSchema],
  { title: 'ContactDB:: Segments with ID' },
)

export const ContactsSchema = t.Object(
  {
    address: t.Optional(t.String()),
    address2: t.Optional(t.Object({})),
    city: t.Optional(t.String()),
    company: t.Optional(t.String()),
    country: t.Optional(t.String()),
    email: t.Optional(t.String()),
    first_name: t.Optional(t.String()),
    last_name: t.Optional(t.String()),
    phone: t.Optional(t.String()),
    state: t.Optional(t.String()),
    zip: t.Optional(t.String()),
  },
  { title: 'Contacts' },
)

export const CreateIntegrationRequestSchema = t.Object(
  {
    completed_integration: t.Optional(
      t.Boolean({ description: 'Indicates if the integration is complete.' }),
    ),
    enabled: t.Boolean({ description: 'Indicates if the integration is enabled.' }),
    entity_id: t.String({
      description:
        'An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI.',
    }),
    name: t.String({
      description:
        'The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid)',
    }),
    signin_url: t.String({
      description:
        'The IdP\'s SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI.',
    }),
    signout_url: t.String({
      description:
        'This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out.',
    }),
  },
  { title: 'Create Integration Request' },
)

export const CredentialsSchema = t.Object(
  {
    permissions: t.Optional(
      t.Object({
        api: t.Optional(t.String()),
        mail: t.Optional(t.String()),
        web: t.Optional(t.String()),
      }),
    ),
    username: t.Optional(t.String()),
  },
  {
    example: {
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
    title: 'Credentials',
  },
)

export const CustomFieldDefinitionsResponseSchema = t.Object(
  {
    field_type: t.UnionEnum(['Text', 'Number', 'Date'], { default: undefined }),
    id: t.String(),
    name: t.String({ minLength: 1, maxLength: 100 }),
  },
  {
    example: { field_type: 'Date', id: 'a1_D', name: 'custom_field_name' },
    title: 'custom_field_definitions_response',
  },
)

export const DesignDuplicateInputSchema = t.Object(
  {
    editor: t.Optional(
      t.UnionEnum(['code', 'design'], {
        description: 'The editor used in the UI.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name of the new design.',
        default: 'Duplicate: <original design name>',
      }),
    ),
  },
  {
    example: { editor: 'design', name: 'Ahoy, Cake or Pie Cafe!' },
    title: 'Design Duplicate Design Input',
  },
)

export const DesignCommonFieldsSchema = t.Intersect(
  [
    DesignDuplicateInputSchema,
    t.Object({
      categories: t.Optional(
        t.Array(t.String({ maxLength: 255 }), {
          maxItems: 10,
          uniqueItems: true,
          description: 'The list of categories applied to the design',
        }),
      ),
      generate_plain_content: t.Optional(
        t.Boolean({
          description:
            'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          default: true,
        }),
      ),
      subject: t.Optional(t.String({ maxLength: 5000, description: 'Subject of the Design.' })),
    }),
  ],
  { title: 'Design Common Fields' },
)

export const DesignInputSchema = t.Intersect(
  [
    DesignDuplicateInputSchema,
    DesignCommonFieldsSchema,
    t.Object({
      html_content: t.String({
        maxLength: 1048576,
        description: 'The HTML content of the Design.',
      }),
      plain_content: t.Optional(
        t.String({
          maxLength: 1048576,
          description: 'Plain text content of the Design.',
          default: '<generated from html_content if left empty>',
        }),
      ),
    }),
  ],
  {
    example: {
      editor: 'design',
      html_content:
        '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">\n<html data-editor-version="2" class="sg-campaigns" xmlns="http://www.w3.org/1999/xhtml">\n    <head>\n      <meta http-equiv="Content-Type" content="text/html; charset=utf-8">\n      <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1">\n      <!--[if !mso]><!-->\n      <meta http-equiv="X-UA-Compatible" content="IE=Edge">\n      <!--<![endif]-->\n      <!--[if (gte mso 9)|(IE)]>\n      <xml>\n        <o:OfficeDocumentSettings>\n          <o:AllowPNG/>\n          <o:PixelsPerInch>96</o:PixelsPerInch>\n        </o:OfficeDocumentSettings>\n      </xml>\n      <![endif]-->\n      <!--[if (gte mso 9)|(IE)]>\n  <style type="text/css">\n    body {width: 600px;margin: 0 auto;}\n    table {border-collapse: collapse;}\n    table, td {mso-table-lspace: 0pt;mso-table-rspace: 0pt;}\n    img {-ms-interpolation-mode: bicubic;}\n  </style>\n<![endif]-->\n      <style type="text/css">\n    body, p, div {\n      font-family: arial,helvetica,sans-serif;\n      font-size: 14px;\n    }\n    body {\n      color: #000000;\n    }\n    body a {\n      color: #1188E6;\n      text-decoration: none;\n    }\n    p { margin: 0; padding: 0; }\n    table.wrapper {\n      width:100% !important;\n      table-layout: fixed;\n      -webkit-font-smoothing: antialiased;\n      -webkit-text-size-adjust: 100%;\n      -moz-text-size-adjust: 100%;\n      -ms-text-size-adjust: 100%;\n    }\n    img.max-width {\n      max-width: 100% !important;\n    }\n    .column.of-2 {\n      width: 50%;\n    }\n    .column.of-3 {\n      width: 33.333%;\n    }\n    .column.of-4 {\n      width: 25%;\n    }\n    ul ul ul ul  {\n      list-style-type: disc !important;\n    }\n    ol ol {\n      list-style-type: lower-roman !important;\n    }\n    ol ol ol {\n      list-style-type: lower-latin !important;\n    }\n    ol ol ol ol {\n      list-style-type: decimal !important;\n    }\n    @media screen and (max-width:480px) {\n      .preheader .rightColumnContent,\n      .footer .rightColumnContent {\n        text-align: left !important;\n      }\n      .preheader .rightColumnContent div,\n      .preheader .rightColumnContent span,\n      .footer .rightColumnContent div,\n      .footer .rightColumnContent span {\n        text-align: left !important;\n      }\n      .preheader .rightColumnContent,\n      .preheader .leftColumnContent {\n        font-size: 80% !important;\n        padding: 5px 0;\n      }\n      table.wrapper-mobile {\n        width: 100% !important;\n        table-layout: fixed;\n      }\n      img.max-width {\n        height: auto !important;\n        max-width: 100% !important;\n      }\n      a.bulletproof-button {\n        display: block !important;\n        width: auto !important;\n        font-size: 80%;\n        padding-left: 0 !important;\n        padding-right: 0 !important;\n      }\n      .columns {\n        width: 100% !important;\n      }\n      .column {\n        display: block !important;\n        width: 100% !important;\n        padding-left: 0 !important;\n        padding-right: 0 !important;\n        margin-left: 0 !important;\n        margin-right: 0 !important;\n      }\n      .social-icon-column {\n        display: inline-block !important;\n      }\n    }\n  </style>\n      <!--user entered Head Start--><!--End Head user entered-->\n    </head>\n    <body>\n      <center class="wrapper" data-link-color="#1188E6" data-body-style="font-size:14px; font-family:arial,helvetica,sans-serif; color:#000000; background-color:#FFFFFF;">\n        <div class="webkit">\n          <table cellpadding="0" cellspacing="0" border="0" width="100%" class="wrapper" bgcolor="#FFFFFF">\n            <tr>\n              <td valign="top" bgcolor="#FFFFFF" width="100%">\n                <table width="100%" role="content-container" class="outer" align="center" cellpadding="0" cellspacing="0" border="0">\n                  <tr>\n                    <td width="100%">\n                      <table width="100%" cellpadding="0" cellspacing="0" border="0">\n                        <tr>\n                          <td>\n                            <!--[if mso]>\n    <center>\n    <table><tr><td width="600">\n  <![endif]-->\n                                    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px;" align="center">\n                                      <tr>\n                                        <td role="modules-container" style="padding:0px 0px 0px 0px; color:#000000; text-align:left;" bgcolor="#FFFFFF" width="100%" align="left"><table class="module preheader preheader-hide" role="module" data-type="preheader" border="0" cellpadding="0" cellspacing="0" width="100%" style="display: none !important; mso-hide: all; visibility: hidden; opacity: 0; color: transparent; height: 0; width: 0;">\n    <tr>\n      <td role="module-content">\n        <p></p>\n      </td>\n    </tr>\n  </table><table class="module" role="module" data-type="text" border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout: fixed;" data-muid="41f90842-501c-4f08-96c9-17c0f74cb841" data-mc-module-version="2019-10-22">\n    <tbody>\n      <tr>\n        <td style="padding:18px 0px 18px 0px; line-height:22px; text-align:inherit;" height="100%" valign="top" bgcolor="" role="module-content"><div><div style="font-family: inherit; text-align: inherit">Ahoy, World!</div><div></div></div></td>\n      </tr>\n    </tbody>\n  </table><div data-role="module-unsubscribe" class="module" role="module" data-type="unsubscribe" style="color:#444444; font-size:12px; line-height:20px; padding:16px 16px 16px 16px; text-align:Center;" data-muid="4e838cf3-9892-4a6d-94d6-170e474d21e5"><div class="Unsubscribe--addressLine"><p class="Unsubscribe--senderName" style="font-size:12px; line-height:20px;">{{Sender_Name}}</p><p style="font-size:12px; line-height:20px;"><span class="Unsubscribe--senderAddress">{{Sender_Address}}</span>, <span class="Unsubscribe--senderCity">{{Sender_City}}</span>, <span class="Unsubscribe--senderState">{{Sender_State}}</span> <span class="Unsubscribe--senderZip">{{Sender_Zip}}</span></p></div><p style="font-size:12px; line-height:20px;"><a class="Unsubscribe--unsubscribeLink" href="{{{unsubscribe}}}" target="_blank" style="">Unsubscribe</a> - <a href="{{{unsubscribe_preferences}}}" target="_blank" class="Unsubscribe--unsubscribePreferences" style="">Unsubscribe Preferences</a></p></div></td>\n                                      </tr>\n                                    </table>\n                                    <!--[if mso]>\n                                  </td>\n                                </tr>\n                              </table>\n                            </center>\n                            <![endif]-->\n                          </td>\n                        </tr>\n                      </table>\n                    </td>\n                  </tr>\n                </table>\n              </td>\n            </tr>\n          </table>\n        </div>\n      </center>\n    </body>\n  </html>',
      name: 'Ahoy, World!',
      plain_content:
        'Ahoy, World!\n\n{{Sender_Name}}\n\n{{Sender_Address}} , {{Sender_City}} , {{Sender_State}} {{Sender_Zip}}\n\nUnsubscribe ( {{{unsubscribe}}} ) - Unsubscribe Preferences ( {{{unsubscribe_preferences}}} )',
      subject: 'Getting Started',
    },
    title: 'Design Input',
  },
)

export const DesignOutputSummarySchema = t.Intersect(
  [
    t.Object({
      created_at: t.Optional(t.String({ description: 'Datetime that Design was created.' })),
      id: t.Optional(t.String({ format: 'uuid', description: 'ID of the Design.' })),
      thumbnail_url: t.Optional(
        t.String({ description: "A Thumbnail preview of the template's html content." }),
      ),
      updated_at: t.Optional(t.String({ description: 'Datetime that Design was last updated.' })),
    }),
    DesignDuplicateInputSchema,
    DesignCommonFieldsSchema,
  ],
  {
    example: {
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
    title: 'Design Output - Summary',
  },
)

export const DesignOutputSchema = t.Intersect([DesignOutputSummarySchema, DesignInputSchema], {
  title: 'Design Output',
})

export const DomainAuthentication200ResponseSchema = t.Array(
  t.Intersect([
    AuthenticationDomainSchema,
    t.Object({
      last_validation_attempt_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'A Unix epoch timestamp representing the last time of a validation attempt.',
        }),
      ),
      subusers: t.Optional(
        t.Array(
          t.Object({
            user_id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The ID of the subuser that this authenticated domain will be associated with.',
              }),
            ),
            username: t.Optional(
              t.String({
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
    example: [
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
          mail_cname: { data: 'sendgrid.net', host: 'news.example2.com', type: 'mx', valid: false },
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
    title: 'Domain Authentication 200 Response',
  },
)

export const DomainAuthenticationDomainSpfSchema = t.Object(
  {
    automatic_security: t.Boolean({
      description: 'Indicates if this authenticated domain uses automated security.',
    }),
    custom_spf: t.Boolean({
      description: 'Indicates if this authenticated domain uses custom SPF.',
    }),
    default: t.Boolean({ description: 'Indicates if this is the default domain.' }),
    dns: t.Object(
      {
        dkim: t.Object(
          {
            data: t.String({ description: 'The DKIM record.' }),
            host: t.String({ description: 'The DNS labels for the DKIM signature.' }),
            type: t.String({ description: 'The type of data in the DKIM record.' }),
            valid: t.Boolean({ description: 'Indicates if the DKIM record is valid.' }),
          },
          { description: 'The DKIM record for messages sent using this authenticated domain.' },
        ),
        domain_spf: t.Object(
          {
            data: t.String({ description: 'The SPF record.' }),
            host: t.String({
              description: 'The root domain that this SPF record will be used to authenticate.',
            }),
            type: t.String({ description: 'The type of data in the SPF record.' }),
            valid: t.Boolean({ description: 'Indicates if the SPF record is valid.' }),
          },
          { description: 'The SPF record for the root domain.' },
        ),
        mail_server: t.Object(
          {
            data: t.String({
              description:
                'The mail server responsible for accepting messages from the sending domain.',
            }),
            host: t.String({ description: 'The domain sending the messages.' }),
            type: t.String({ description: 'They type of DNS record.' }),
            valid: t.Boolean({ description: 'Indicates if this is a valid DNS record.' }),
          },
          {
            description:
              'Designates which mail server is responsible for accepting messages from a domain.',
          },
        ),
        subdomain_spf: t.Object(
          {
            data: t.String({ description: 'The SPF record.' }),
            host: t.String({
              description: 'The domain that this SPF record will be used to authenticate.',
            }),
            type: t.String({ description: 'The type of data in the SPF record.' }),
            valid: t.Boolean({ description: 'Indicates if this is a valid SPF record.' }),
          },
          {
            description:
              'The SPF record for the subdomain used to create this authenticated domain.',
          },
        ),
      },
      { description: 'The DNS records for this authenticated domain.' },
    ),
    domain: t.String({ description: 'The domain authenticated.' }),
    id: t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the authenticated domain.',
    }),
    ips: t.Array(t.Unknown(), {
      description:
        'The IP addresses that are included in the SPF record for this authenticated domain.',
    }),
    legacy: t.Boolean({
      description:
        "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
    }),
    subdomain: t.Optional(
      t.String({ description: 'The subdomain that was used to create this authenticated domain.' }),
    ),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'The user_id of the account that this authenticated domain is associated with.',
    }),
    username: t.String({
      description: 'The username of the account that this authenticated domain is associated with.',
    }),
    valid: t.Boolean({ description: 'Indicates if this is a valid authenticated domain .' }),
  },
  { title: 'Domain Authentication' },
)

export const EmailActivityResponseCommonFieldsSchema = t.Object(
  {
    from_email: t.Optional(
      t.String({
        format: 'email',
        description:
          "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
        default: '',
      }),
    ),
    msg_id: t.Optional(
      t.String({
        description:
          'A unique ID assigned to the message. This ID can be used to retrieve activity data for the specific message.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['processed', 'delivered', 'not delivered'], {
        description: "The message's status.",
        default: undefined,
      }),
    ),
    subject: t.Optional(t.String({ description: "The email's subject line." })),
    to_email: t.Optional(
      t.String({ format: 'email', description: "The intended recipient's email address." }),
    ),
  },
  { title: 'Email Activity Response Common Fields' },
)

export const EnforcedTlsRequestResponseSchema = t.Object(
  {
    require_tls: t.Optional(
      t.Boolean({
        description: 'Indicates if you want to require your recipients to support TLS. ',
      }),
    ),
    require_valid_cert: t.Optional(
      t.Boolean({
        description:
          'Indicates if you want to require your recipients to have a valid certificate.',
      }),
    ),
  },
  {
    example: { require_tls: true, require_valid_cert: true },
    title: 'Enforced TLS Request Response',
  },
)

export const ErrorSchema = t.Object(
  {
    error_id: t.Optional(t.String()),
    field: t.Optional(t.String()),
    message: t.String(),
    parameter: t.Optional(t.String()),
  },
  { title: 'error' },
)

export const ErrorsSchema = t.Object(
  {
    errors: t.Array(
      t.Object({
        field: t.Optional(t.Union([t.String(), t.Null()])),
        message: t.Union([
          t.String({
            description: 'A description of what is wrong with the field passed in the request.',
          }),
          t.Null(),
        ]),
        parameter: t.String({
          description: 'The parameter in the request body that is incorrect.',
        }),
      }),
    ),
  },
  {
    title: 'Errors',
    description: 'If the request is incorrect, an array of errors will be returned.',
  },
)

export const ErrorsSegV2Schema = t.Object(
  {
    errors: t.Array(
      t.Object({
        field: t.String({ description: 'the field in the request body that is incorrect' }),
        message: t.String({
          description:
            'a description of what is specifically wrong with the field passed in the request',
        }),
      }),
    ),
  },
  {
    title: 'errors-seg',
    description: 'If the request is incorrect, an array of errors will be returned.',
  },
)

export const EventWebhookResponseSchema = t.Object(
  {
    bounce: t.Boolean({ description: 'Receiving server could not or would not accept message.' }),
    click: t.Boolean({
      description:
        'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
    }),
    deferred: t.Boolean({ description: "Recipient's email server temporarily rejected message." }),
    delivered: t.Boolean({
      description: 'Message has been successfully delivered to the receiving server.',
    }),
    dropped: t.Boolean({
      description:
        'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
    }),
    enabled: t.Boolean({ description: 'Indicates if the event webhook is enabled.' }),
    group_resubscribe: t.Boolean({
      description:
        'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    group_unsubscribe: t.Boolean({
      description:
        'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    oauth_client_id: t.Optional(
      t.String({
        description:
          'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token.',
      }),
    ),
    oauth_token_url: t.Optional(
      t.String({
        description:
          'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.',
      }),
    ),
    open: t.Boolean({
      description:
        'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
    }),
    processed: t.Boolean({
      description: 'Message has been received and is ready to be delivered.',
    }),
    spam_report: t.Boolean({ description: 'Recipient marked a message as spam.' }),
    unsubscribe: t.Boolean({
      description:
        "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
    }),
    url: t.String({ description: 'The URL that you want the event webhook to POST to.' }),
  },
  { title: 'Webhooks: Event Webhook Response' },
)

export const EventWebhookUpdateOauthRequestSchema = t.Object(
  {
    bounce: t.Boolean({ description: 'Receiving server could not or would not accept message.' }),
    click: t.Boolean({
      description:
        'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
    }),
    deferred: t.Boolean({ description: "Recipient's email server temporarily rejected message." }),
    delivered: t.Boolean({
      description: 'Message has been successfully delivered to the receiving server.',
    }),
    dropped: t.Boolean({
      description:
        'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
    }),
    enabled: t.Boolean({ description: 'Indicates if the event webhook is enabled.' }),
    group_resubscribe: t.Boolean({
      description:
        'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    group_unsubscribe: t.Boolean({
      description:
        'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    oauth_client_id: t.Optional(
      t.String({
        description:
          'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
      }),
    ),
    oauth_client_secret: t.Optional(
      t.String({
        description:
          'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
      }),
    ),
    oauth_token_url: t.Optional(
      t.String({
        description:
          'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
      }),
    ),
    open: t.Boolean({
      description:
        'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
    }),
    processed: t.Boolean({
      description: 'Message has been received and is ready to be delivered.',
    }),
    spam_report: t.Boolean({ description: 'Recipient marked a message as spam.' }),
    unsubscribe: t.Boolean({
      description:
        "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
    }),
    url: t.String({ description: 'The URL that you want the event webhook to POST to.' }),
  },
  { title: 'Webhooks: Event Webhook Update with OAuth Request' },
)

export const FromEmailObjectSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      description:
        "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
    }),
    name: t.Optional(
      t.String({ description: 'A name or title associated with the sending email address.' }),
    ),
  },
  { example: { email: 'jane_doe@example.com', name: 'Jane Doe' }, title: 'From Email Object' },
)

export const SegmentSummarySchema = t.Object(
  {
    contacts_count: t.Integer({ maximum: 9007199254740991 }),
    created_at: t.Date({ description: 'ISO8601 of created timestamp\n' }),
    id: t.String({ format: 'uuid', minLength: 36, maxLength: 36 }),
    name: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    next_sample_update: t.Optional(
      t.String({
        description:
          'ISO8601 string that is equal to `sample_updated_at` plus an internally calculated offset that depends on how often contacts enter or exit segments as the scheduled pipeline updates the samples.',
      }),
    ),
    parent_list_id: t.Optional(
      t.String({
        format: 'uuid',
        minLength: 36,
        maxLength: 36,
        description:
          'The id of the list if this segment is a child of a list.  This implies the query `AND CONTAINS(list_ids, ${parent_list_id})`',
      }),
    ),
    sample_updated_at: t.Date({ description: 'ISO8601 timestamp the sample was last updated' }),
    updated_at: t.Date({ description: 'ISO8601 timestamp the object was last updated' }),
  },
  { title: 'segment_summary' },
)

export const SegmentWriteV2Schema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 100, description: 'Name of the segment.' }),
    parent_list_ids: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
      }),
    ),
    query_dsl: t.String({
      description: 'SQL query which will filter contacts based on the conditions provided',
    }),
  },
  { title: 'segment_write' },
)

export const FullSegmentSchema = t.Intersect(
  [
    SegmentSummarySchema,
    t.Object({
      contacts_sample: t.Array(ContactResponseSchema),
      query_json: t.Optional(t.Object({}, { description: 'AST representation of the query DSL' })),
    }),
    SegmentWriteV2Schema,
  ],
  {
    example: {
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
    title: 'full_segment',
  },
)

export const GlobalEmptyRequestSchema = t.Unknown()

export const GlobalErrorResponseSchemaSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(
            t.Union([t.String({ description: 'the field that generated the error' }), t.Null()]),
          ),
          help: t.Optional(
            t.Object({}, { description: 'helper text or docs for troubleshooting' }),
          ),
          message: t.String({ description: 'the error message' }),
        }),
      ),
    ),
    id: t.Optional(t.String()),
  },
  {
    example: { errors: [{ field: 'field_name', message: 'error message' }] },
    title: 'Global Error Response Schema',
  },
)

export const GlobalIdSchema = t.Integer({ maximum: 9007199254740991, title: 'Global: ID' })

export const GoogleAnalyticsSettingsSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Indicates if Google Analytics is enabled.' })),
    utm_campaign: t.Optional(t.String({ description: 'The name of the campaign.' })),
    utm_content: t.Optional(t.String({ description: 'Used to differentiate ads' })),
    utm_medium: t.Optional(
      t.String({ description: 'Name of the marketing medium (e.g. "Email").' }),
    ),
    utm_source: t.Optional(t.String({ description: 'Name of the referrer source. ' })),
    utm_term: t.Optional(t.String({ description: 'Any paid keywords.' })),
  },
  {
    example: {
      enabled: true,
      utm_campaign: 'website',
      utm_content: '',
      utm_medium: 'email',
      utm_source: 'sendgrid.com',
      utm_term: '',
    },
    title: 'Settings: Google Analytics',
  },
)

export const InvalidEmailSchema = t.Object(
  {
    created: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'A Unix timestamp indicating when the email address was added to the invalid emails list.',
      }),
    ),
    email: t.Optional(
      t.String({ format: 'email', description: 'The email address that was marked as invalid.' }),
    ),
    reason: t.Optional(
      t.String({ description: 'The reason that the email address was marked as invalid.' }),
    ),
  },
  {
    example: {
      created: 1620141015,
      email: 'invalid@example.com',
      reason: 'Mail domain mentioned in email address is unknown',
    },
    title: 'Invalid Email',
  },
)

export const IpAccessResponseSchema = t.Object(
  {
    result: t.Optional(
      t.Array(
        t.Object({
          created_at: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'A Unix timestamp indicating when the IP was added to the allow list.',
            }),
          ),
          id: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The ID of the allowed IP.' }),
          ),
          ip: t.Optional(t.String({ description: 'The allowed IP.' })),
          updated_at: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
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
    example: {
      result: [
        { created_at: 1441824715, id: 1, ip: '192.168.1.1/32', updated_at: 1441824715 },
        { created_at: 1441824715, id: 2, ip: '192.0.0.0/8', updated_at: 1441824715 },
        { created_at: 1441824715, id: 3, ip: '192.168.1.3/32', updated_at: 1441824715 },
      ],
    },
    title: 'IP Access Response',
  },
)

export const IpPoolSchema = t.Object(
  { name: t.String({ maxLength: 64, description: 'The name of the IP pool.' }) },
  { title: 'IP Pools: Pool' },
)

export const IpPoolResponseSchema = t.Object(
  { name: t.Optional(t.String({ description: 'The name of the IP pool.' })) },
  { example: { name: 'sunt sint enim' }, title: 'IP Pools: Pool Resp' },
)

export const IpWarmupResponseSchema = t.Array(
  t.Object({
    ip: t.String({ description: 'The IP address.' }),
    start_date: t.Integer({
      maximum: 9007199254740991,
      description: 'A Unix timestamp indicating when the IP address entered warmup mode.',
    }),
  }),
  { example: [{ ip: '0.0.0.0', start_date: 1409616000 }], title: 'IP Warmup: IP' },
)

export const LinkSchema = t.Object(
  { href: t.Optional(t.String()), rel: t.Optional(t.String()) },
  { title: 'Link' },
)

export const LinkBranding200ResponseSchema = t.Object(
  {
    default: t.Union([t.Literal(true), t.Literal(false)], {
      description: 'Indicates if this is the default link branding.',
    }),
    dns: t.Object(
      {
        domain_cname: t.Object(
          {
            data: t.String({ description: 'The domain that the DNS record points to.' }),
            host: t.String({
              description:
                'The domain that this link branding will use for the links in your email.',
            }),
            type: t.UnionEnum(['cname', 'txt', 'mx'], {
              description: 'The type of DNS record that was generated.',
              default: undefined,
            }),
            valid: t.Union([t.Literal(true), t.Literal(false)], {
              description: 'Indicates if the DNS record is valid.',
            }),
          },
          { description: 'The DNS record generated to point to your link branding subdomain.' },
        ),
        owner_cname: t.Optional(
          t.Object(
            {
              data: t.String({ description: 'The domain that the DNS record points to.' }),
              host: t.String({
                description:
                  'Used to verify the link branding. The subdomain of this domain is the ID of the user who created the link branding.',
              }),
              type: t.Optional(
                t.UnionEnum(['cname', 'txt', 'mx'], {
                  description: 'The type of DNS record generated.',
                  default: undefined,
                }),
              ),
              valid: t.Union([t.Literal(true), t.Literal(false)], {
                description: 'Indicates if the DNS record is valid.',
              }),
            },
            { description: 'The DNS record generated to verify who created the link branding.' },
          ),
        ),
      },
      { description: 'The DNS records generated for this link branding.' },
    ),
    domain: t.String({ description: 'The root domain of the branded link.' }),
    id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the branded link.' }),
    legacy: t.Union([t.Literal(true), t.Literal(false)], {
      description:
        "Indicates if this link branding was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create new link branding if you need to update it.",
    }),
    subdomain: t.Optional(
      t.String({
        description:
          'The subdomain used to generate the DNS records for this link branding. This subdomain must be different from the subdomain used for your authenticated domain.',
      }),
    ),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the user that this link branding is associated with.',
    }),
    username: t.String({
      description: 'The username of the account that this link branding is associated with.',
    }),
    valid: t.Union([t.Literal(true), t.Literal(false)], {
      description: 'Indicates if this link branding is valid.',
    }),
  },
  { title: 'Link Branding 200 Response' },
)

export const ListSchema = t.Object(
  {
    _metadata: t.Optional(SelfmetadataSchema),
    contact_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of contacts currently stored on the list.',
      }),
    ),
    id: t.Optional(
      t.String({ minLength: 36, maxLength: 36, description: 'The generated ID for your list.' }),
    ),
    name: t.Optional(t.String({ description: 'The name you gave your list.' })),
  },
  { title: 'list' },
)

export const MailBatchIdSchema = t.Object(
  { batch_id: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]' }) },
  { example: { batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' }, title: 'Mail Batch ID' },
)

export const MailSettingsAddressWhitelabelSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Indicates if you have an email address whitelist enabled. ' }),
    ),
    list: t.Optional(
      t.Array(t.String(), {
        description: 'All email addresses that are currently on the whitelist.',
      }),
    ),
  },
  {
    example: { enabled: true, list: ['email1@example.com', 'example.com'] },
    title: 'Mail Settings: Address Whitelabel',
  },
)

export const MailSettingsBouncePurgeSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Indicates if the bounce purge mail setting is enabled.' }),
    ),
    hard_bounces: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of days after which SendGrid will purge all contacts from your hard bounces suppression lists.',
        }),
        t.Null(),
      ]),
    ),
    soft_bounces: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of days after which SendGrid will purge all contacts from your soft bounces suppression lists.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { enabled: false, hard_bounces: null, soft_bounces: 1234 },
    title: 'Mail Settings: Bounce Purge',
  },
)

export const MailSettingsFooterSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Indicates if the Footer mail setting is currently enabled.' }),
    ),
    html_content: t.Optional(
      t.String({ description: 'The custom HTML content of your email footer.' }),
    ),
    plain_content: t.Optional(
      t.String({ description: 'The plain text content of your email footer.' }),
    ),
  },
  {
    example: {
      enabled: true,
      html_content: 'Example HTML content',
      plain_content: 'Example plain content',
    },
    title: 'Mail Settings: Footer',
  },
)

export const MailSettingsForwardBounceSchema = t.Object(
  {
    email: t.Optional(
      t.Union([
        t.String({
          description: 'The email address that you would like your bounce reports forwarded to.',
        }),
        t.Null(),
      ]),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Indicates if the bounce forwarding mail setting is enabled.' }),
    ),
  },
  { example: { email: null, enabled: false }, title: 'Mail Settings: Forward Bounce' },
)

export const MailSettingsForwardSpamSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description: 'The email address where you would like the spam reports to be forwarded.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Indicates if the Forward Spam setting is enabled.' }),
    ),
  },
  { example: { email: '', enabled: true }, title: 'Mail Settings: Forward Spam' },
)

export const MailSettingsPatchSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'The email address of the recipient.' })),
    enabled: t.Optional(t.Boolean({ description: 'Indicates if the mail setting is enabled.' })),
  },
  { example: { email: 'email@example.com', enabled: true }, title: 'Mail Settings: Patch' },
)

export const MailSettingsTemplateSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Indicates if the legacy email template setting is enabled.' }),
    ),
    html_content: t.Optional(
      t.String({
        description: 'The HTML content that you want to use for your legacy email template.',
      }),
    ),
  },
  {
    example: { enabled: false, html_content: '<p><% body %>Example</p>\n' },
    title: 'Mail Settings: Template',
  },
)

export const MakoEventSchema = t.Object(
  {
    attempt_num: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        description:
          'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
      }),
    ),
    bounce_type: t.UnionEnum(['bounced', 'blocked', 'expired'], {
      description: 'Use to distinguish between types of bounces',
      default: undefined,
    }),
    event_name: t.UnionEnum(
      [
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
      ],
      { description: 'Name of event', default: undefined },
    ),
    http_user_agent: t.String({ description: 'Client recipient used to click or open message' }),
    mx_server: t.String({ description: 'For example mx.gmail.com' }),
    processed: t.String({ description: 'Date of when event occurred' }),
    reason: t.Optional(
      t.String({
        maxLength: 1024,
        description:
          'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
      }),
    ),
    url: t.String({
      pattern:
        '^((http[s]?|ftp):\\/)?\\/?([^:\\/\\s]+)((\\/\\w+)*\\/)([\\w\\-\\.]+[^#?\\s]+)(.*)?(#[\\w\\-]+)?$',
      description: 'Used with "clicked" event to indicate which url the user clicked.',
    }),
  },
  {
    example: {
      bounce_type: 'blocked',
      event_name: 'bounced',
      http_user_agent: 'in tempor ex dolore est',
      mx_server: 'quis proident',
      processed: '2017-10-13T18:56:21Z',
      reason: 'some reason',
      url: 'http://3LX,MU}N=B8\'d,K}>bEma{l~!ad%peIF}y>qHfLPWQ$l9b\\!6.1H?$Z9H"il-_gZD>/JPYsGqH4x4_3v090TCtnFalXGFiAdooDxgrDAYNXShUywSxwYr8gKeyc/4sal4VJ3IxEWsG74V5MYQ0mz27jhy7n5DHsUtApQ6zXHS13uO5vYBlJHpJRfuT6/F5nIpkHre2w3eTtN7M6pg9V5stjnnsavKkzQxyTv15CMSDLFwR_BTZwofhWpyBU7B9ypYL79vT97N3LDZyoaM/fNsOLPIqfGBer_Mx9_StergbQYANyOmOSjR6pZof01ky/ZcNDhpu3CkSl4MTtQ3NMCX780pOKQ5SYIPigyvz9IC9WtrCNcOkTxdOPdY0_4MJU4EuTTPmGvO/14KaJCDjIjgrbIqpzuUEL5mET0t2VeVlwvtnOnlHaBE8sic20ze2E0Xt3ETqXyzVJRjLDKh/LWkW8OVp_xkLBCCW7LQngRukKcOiWjMXeCEhYI9HoZ0RsMEWZC8KzRaHc4OI0uXPD4M9pav1LGrI/_0t_RnBnfnqGKsBJr0kdQi/Y6QN_aeawIqX5hDNIU3MF/wWKVWLS0ZFbDfK6KVv5oAid83EpwKoazAMA8MTfEXvHQLO7k7XYWX1Il3eGXL6/wCA96I1SOabzJkZHo2HsFpIC/VBk52Lnpp0xtDH/OCdlQ5e4PpxXQeklp70LPOndr7QKSYEQNUc48n36ixvTjhgpgO8wHsFFYqGcuBMHg9oaCARppQomiQDWYuVPVDynJHdsM1_gWl4/NSs8Y9PL7DrQXOu0UiFRRE0TUsvgqyUgJzlGjUnRziyYeROO75D0K_3aTtbGbCmhaxecos40a1w0PDCNkFp1W/iHwY7922drhsoM6ShwqqwGpAh5HLuU6Q5gqyckeai6YN7HCh9DdHPhhJcatgtMHZDKfQUBVt9ecUlDgiCFF_OnRX/GpzttcsL8E2FoXL9_eAWvSqjodROqx7MZCA/ORdnR/IssPCYP1kTHTIL5mZxv4UGEpyNjUzt4GdSJJTm0nztltWDYX8_Ezl2JvpLVnGVTJxobb4yQIJhe3n64khbOFyFLKHWEniIolm/AxpZQYmseWlVqrIz3YXU59XaSbTTrdCHNhvwF1ogXiiggN6TZ2B3QY_mBEtAp/SD0ONPVqEUkTNAFWTgnnlv6ZIMdMbTw5uZwtFRlB7qDvQouml9kujGmRu6k7zZMTOwWowRNtpboLUcL2NzkVgK6N1Zi2vq/Nt4NJvM5_l1dpIIbwJv_CIcZQZOqPtRWULa2iVxfmJJQaqgLQPwSHQH1zuRJMhraEsPjqVQRC0pZpSt/24VBDN8y31Ye/y_ekWxMdZCvr978C/WrdcTi29kxjJLyT9BII7BsgT5vLuI2l7ntqRAhAUWMs/h9JR0i8RbX5OfB46q41/TfmSdgi97bCR2HfgflyypXwKhRfKYU2MVpu2Dd90WQUlm7hZV8dSfGusuMj/nPMpRVWcbnvlAdsehJCPbLv6n4qdLSPeoMBo32acAGgu1BwBG8JsBgbH43yYi5X7UdGRWKqm_ZbqaDEKH3ncU/uA8EOJb41VfGho4LUeOi1IeYwVAhFEyO6YbteYZecEubrNFZrWWjZUqhzouzY95TeWU8E4StCXVPKlYPiFiwUSX20kG0lVtDbAy/7u4f4x0cYlFOvI1UN1qoOExmNxnxzQQFeM5exWfW2JrRXq5e0UdAJr4q2o9Y_0WaGfhL/nP6Ei06YajDKr11dK5H0LX/9CGTC37HFZeopyopzP_7fvGFkqIRoGTS48pLaIFz3gwpQNlWXUFCsd/PnRlsqJ3SBQSgp_AQe2cP6iBNy2bJI8lkxwY5YVDDdjxusuCcafdjfs2aUa/4tr_iMnNBnd27GxjQI28_JGJlfbOaajVJOxuPMT4ELpYCfPiFjdSbJyE0/gCwtj0rgDKSLWJnOPJ5TAJ935gCqeIsBhOhfcZX413GdilBZRRYEjCVKfOuWzHZ3GW/8yjyk5e_WMNv5F6xggl07w90DBwpx/Q/iWfncqMuSfoeFeqHQkDL9F5W19j1cGuAcyfIYMAXztHXpgTKh9vZcsLYC7LcgKr4FQj3JjEvtnDG2PjcMjGF/MnbCRCz22Ho410_vE9M1Hpq0wdk_i5DbZKNoSwlPgey9URkpuX146TcDdsx_VWDenCepY5HwMr9CPOY9hzUs/c5AWeUMXk/gvsI81Jkv5rHpEnNBUZXYzfqkwQfffhmrc/StLCtzRRlja8dpsEWdkzoKR9Kdxq1qAs5f0sdrGjVRLTT_s1Q2P59zhA/QmS4bubi64cYot3gSIgdNnkjA2GjCp1ETVa548_U9B6boTKDVmaKJlVIDvqL84RC3WI7Er/8opi2lZ48W83Ur47BRh38oOnI0agrCyZz8bp1w_gfVRlSO8PS0i/l_/qxq5xpLbhPkdxVoyZVsNAZchfnmkIHyIk5IK6EUDXdMR21y6OvKW50ZbooAtk9ymynBj4dAYMsd25RV7FE1I1vRTsiDw52/.E5WC0Ymo2zn.qelSbhzr-4laArYiWP.dwJB6qm_6rs0Rm5UXYaYtUNbh76_jJp_X1xQUCDSgbr2KOkDU0"Q/-4dV"Yk3QGg[(O86=Pf"e17K4\'r{)kicofHSXcMmP@>VF^`~4j4F*L/1]tD+Lw!WI!@]*OZm6C`M$u96}*O<U;_cZ84k.|nIqpAaeiroItOenDBL',
    },
    title: 'Event',
  },
)

export const MessageSchema = t.Object(
  {
    api_key_id: t.String({ pattern: '^[A-Za-z0-9]+', minLength: 3, maxLength: 50 }),
    asm_group_id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    categories: t.Array(t.String(), { description: 'Categories users associated to the message' }),
    events: t.Array(
      t.Object(
        {
          attempt_num: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 10,
              description:
                'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
            }),
          ),
          bounce_type: t.UnionEnum(['bounced', 'blocked', 'expired'], {
            description: 'Use to distinguish between types of bounces',
            default: undefined,
          }),
          event_name: t.UnionEnum(
            [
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
            ],
            { description: 'Name of event', default: undefined },
          ),
          http_user_agent: t.String({
            description: 'Client recipient used to click or open message',
          }),
          mx_server: t.String({ description: 'For example mx.gmail.com' }),
          processed: t.String({ description: 'Date of when event occurred' }),
          reason: t.Optional(
            t.String({
              maxLength: 1024,
              description:
                'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
            }),
          ),
          url: t.String({
            pattern:
              '^((http[s]?|ftp):\\/)?\\/?([^:\\/\\s]+)((\\/\\w+)*\\/)([\\w\\-\\.]+[^#?\\s]+)(.*)?(#[\\w\\-]+)?$',
            description: 'Used with "clicked" event to indicate which url the user clicked.',
          }),
        },
        {
          example: {
            bounce_type: 'blocked',
            event_name: 'bounced',
            http_user_agent: 'in tempor ex dolore est',
            mx_server: 'quis proident',
            processed: '2017-10-13T18:56:21Z',
            reason: 'some reason',
            url: 'http://3LX,MU}N=B8\'d,K}>bEma{l~!ad%peIF}y>qHfLPWQ$l9b\\!6.1H?$Z9H"il-_gZD>/JPYsGqH4x4_3v090TCtnFalXGFiAdooDxgrDAYNXShUywSxwYr8gKeyc/4sal4VJ3IxEWsG74V5MYQ0mz27jhy7n5DHsUtApQ6zXHS13uO5vYBlJHpJRfuT6/F5nIpkHre2w3eTtN7M6pg9V5stjnnsavKkzQxyTv15CMSDLFwR_BTZwofhWpyBU7B9ypYL79vT97N3LDZyoaM/fNsOLPIqfGBer_Mx9_StergbQYANyOmOSjR6pZof01ky/ZcNDhpu3CkSl4MTtQ3NMCX780pOKQ5SYIPigyvz9IC9WtrCNcOkTxdOPdY0_4MJU4EuTTPmGvO/14KaJCDjIjgrbIqpzuUEL5mET0t2VeVlwvtnOnlHaBE8sic20ze2E0Xt3ETqXyzVJRjLDKh/LWkW8OVp_xkLBCCW7LQngRukKcOiWjMXeCEhYI9HoZ0RsMEWZC8KzRaHc4OI0uXPD4M9pav1LGrI/_0t_RnBnfnqGKsBJr0kdQi/Y6QN_aeawIqX5hDNIU3MF/wWKVWLS0ZFbDfK6KVv5oAid83EpwKoazAMA8MTfEXvHQLO7k7XYWX1Il3eGXL6/wCA96I1SOabzJkZHo2HsFpIC/VBk52Lnpp0xtDH/OCdlQ5e4PpxXQeklp70LPOndr7QKSYEQNUc48n36ixvTjhgpgO8wHsFFYqGcuBMHg9oaCARppQomiQDWYuVPVDynJHdsM1_gWl4/NSs8Y9PL7DrQXOu0UiFRRE0TUsvgqyUgJzlGjUnRziyYeROO75D0K_3aTtbGbCmhaxecos40a1w0PDCNkFp1W/iHwY7922drhsoM6ShwqqwGpAh5HLuU6Q5gqyckeai6YN7HCh9DdHPhhJcatgtMHZDKfQUBVt9ecUlDgiCFF_OnRX/GpzttcsL8E2FoXL9_eAWvSqjodROqx7MZCA/ORdnR/IssPCYP1kTHTIL5mZxv4UGEpyNjUzt4GdSJJTm0nztltWDYX8_Ezl2JvpLVnGVTJxobb4yQIJhe3n64khbOFyFLKHWEniIolm/AxpZQYmseWlVqrIz3YXU59XaSbTTrdCHNhvwF1ogXiiggN6TZ2B3QY_mBEtAp/SD0ONPVqEUkTNAFWTgnnlv6ZIMdMbTw5uZwtFRlB7qDvQouml9kujGmRu6k7zZMTOwWowRNtpboLUcL2NzkVgK6N1Zi2vq/Nt4NJvM5_l1dpIIbwJv_CIcZQZOqPtRWULa2iVxfmJJQaqgLQPwSHQH1zuRJMhraEsPjqVQRC0pZpSt/24VBDN8y31Ye/y_ekWxMdZCvr978C/WrdcTi29kxjJLyT9BII7BsgT5vLuI2l7ntqRAhAUWMs/h9JR0i8RbX5OfB46q41/TfmSdgi97bCR2HfgflyypXwKhRfKYU2MVpu2Dd90WQUlm7hZV8dSfGusuMj/nPMpRVWcbnvlAdsehJCPbLv6n4qdLSPeoMBo32acAGgu1BwBG8JsBgbH43yYi5X7UdGRWKqm_ZbqaDEKH3ncU/uA8EOJb41VfGho4LUeOi1IeYwVAhFEyO6YbteYZecEubrNFZrWWjZUqhzouzY95TeWU8E4StCXVPKlYPiFiwUSX20kG0lVtDbAy/7u4f4x0cYlFOvI1UN1qoOExmNxnxzQQFeM5exWfW2JrRXq5e0UdAJr4q2o9Y_0WaGfhL/nP6Ei06YajDKr11dK5H0LX/9CGTC37HFZeopyopzP_7fvGFkqIRoGTS48pLaIFz3gwpQNlWXUFCsd/PnRlsqJ3SBQSgp_AQe2cP6iBNy2bJI8lkxwY5YVDDdjxusuCcafdjfs2aUa/4tr_iMnNBnd27GxjQI28_JGJlfbOaajVJOxuPMT4ELpYCfPiFjdSbJyE0/gCwtj0rgDKSLWJnOPJ5TAJ935gCqeIsBhOhfcZX413GdilBZRRYEjCVKfOuWzHZ3GW/8yjyk5e_WMNv5F6xggl07w90DBwpx/Q/iWfncqMuSfoeFeqHQkDL9F5W19j1cGuAcyfIYMAXztHXpgTKh9vZcsLYC7LcgKr4FQj3JjEvtnDG2PjcMjGF/MnbCRCz22Ho410_vE9M1Hpq0wdk_i5DbZKNoSwlPgey9URkpuX146TcDdsx_VWDenCepY5HwMr9CPOY9hzUs/c5AWeUMXk/gvsI81Jkv5rHpEnNBUZXYzfqkwQfffhmrc/StLCtzRRlja8dpsEWdkzoKR9Kdxq1qAs5f0sdrGjVRLTT_s1Q2P59zhA/QmS4bubi64cYot3gSIgdNnkjA2GjCp1ETVa548_U9B6boTKDVmaKJlVIDvqL84RC3WI7Er/8opi2lZ48W83Ur47BRh38oOnI0agrCyZz8bp1w_gfVRlSO8PS0i/l_/qxq5xpLbhPkdxVoyZVsNAZchfnmkIHyIk5IK6EUDXdMR21y6OvKW50ZbooAtk9ymynBj4dAYMsd25RV7FE1I1vRTsiDw52/.E5WC0Ymo2zn.qelSbhzr-4laArYiWP.dwJB6qm_6rs0Rm5UXYaYtUNbh76_jJp_X1xQUCDSgbr2KOkDU0"Q/-4dV"Yk3QGg[(O86=Pf"e17K4\'r{)kicofHSXcMmP@>VF^`~4j4F*L/1]tD+Lw!WI!@]*OZm6C`M$u96}*O<U;_cZ84k.|nIqpAaeiroItOenDBL',
          },
          title: 'Event',
        },
      ),
      { description: 'List of events related to email message' },
    ),
    from_email: t.String({ pattern: '\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b' }),
    msg_id: t.String({ pattern: '^[A-Za-z0-9]+', minLength: 5, maxLength: 50 }),
    originating_ip: t.String({
      format: 'ipv4',
      description: 'This is the IP of the user who sent the message.',
    }),
    outbound_ip: t.String({
      format: 'ipv4',
      description: 'IP used to send to the remote MTA. Used by UI to display IP in detailed view',
    }),
    outbound_ip_type: t.UnionEnum(['dedicated', 'shared'], {
      description: 'Whether or not the outbound IP is dedicated vs shared',
      default: undefined,
    }),
    status: t.UnionEnum(['processed', 'not delivered', 'delivered'], {
      description: 'Quick summary of the status of a message',
      default: undefined,
    }),
    subject: t.String({ minLength: 3, maxLength: 255 }),
    teammate: t.String({
      pattern: '^$|^[A-Za-z0-9]+',
      minLength: 0,
      maxLength: 64,
      description: "Teammate's username",
    }),
    template_id: t.String({ format: 'uuid' }),
    to_email: t.String({ pattern: '\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b' }),
    unique_args: t.String({
      description: 'JSON hash of arbitrary key-value pairs',
      default: 'Null',
    }),
  },
  {
    example: {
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
    title: 'Message',
  },
)

export const MonitorSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      description: 'The email address to which Sendgrid should send emails for monitoring.',
    }),
    frequency: t.Number({
      description:
        'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
    }),
  },
  {
    example: { email: 'example@example.com', frequency: 50000 },
    title: 'Create monitor settings request',
  },
)

export const ParseSettingSchema = t.Object(
  {
    hostname: t.Optional(
      t.String({
        description:
          'A specific and unique domain or subdomain that you have created to use exclusively to parse your incoming email. For example, `parse.yourdomain.com`.',
      }),
    ),
    send_raw: t.Optional(
      t.Boolean({
        description:
          'Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email.',
      }),
    ),
    spam_check: t.Optional(
      t.Boolean({
        description:
          'Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain.',
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL.',
      }),
    ),
  },
  {
    example: {
      hostname: 'myhostname.com',
      send_raw: true,
      spam_check: false,
      url: 'http://email.myhostname.com',
    },
    title: 'Parse Setting',
  },
)

export const PartnerSettingsNewRelicSchema = t.Object(
  {
    enable_subuser_statistics: t.Optional(
      t.Boolean({
        description:
          'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
      }),
    ),
    enabled: t.Boolean({ description: 'Indicates if this setting is enabled. ' }),
    license_key: t.String({ description: 'The license key provided with your New Relic account.' }),
  },
  { title: 'Partner Settings: New Relic' },
)

export const ReplyToEmailObjectSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      description: 'The email address where any replies or bounces will be returned.',
    }),
    name: t.Optional(
      t.String({ description: 'A name or title associated with the `reply_to` email address.' }),
    ),
  },
  { example: { email: 'jane_doe@example.com', name: 'Jane Doe' }, title: 'Reply_to Email Object' },
)

export const ReservedFieldDefinitionsResponseSchema = t.Array(
  t.Object({
    field_type: t.Optional(t.UnionEnum(['Text', 'Number', 'Date'], { default: undefined })),
    name: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    read_only: t.Optional(
      t.Boolean({
        description:
          'When `true` this means API consumers are unable to set the value of this field on contacts.',
        default: false,
      }),
    ),
  }),
  {
    example: [{ field_type: 'Text', id: '_rf20_T', name: 'automation_id', read_only: true }],
    title: 'reserved_field_definitions_response',
  },
)

export const ReverseDnsSchema = t.Object(
  {
    a_record: t.Object({
      data: t.String({ description: 'The IP address being set up with Reverse DNS.' }),
      host: t.String({
        description: 'This is the web address that will be mapped to the IP address.',
      }),
      type: t.String({ description: 'The type of DNS record.' }),
      valid: t.Boolean({ description: 'Indicates if the a_record is valid.' }),
    }),
    domain: t.String({ description: 'The root, or sending, domain.' }),
    id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the Reverse DNS.' }),
    ip: t.String({ description: 'The IP address that this Reverse DNS was created for.' }),
    last_validation_attempt_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'A Unix epoch timestamp representing the last time of a validation attempt.',
      }),
    ),
    legacy: t.Boolean({
      description:
        "Indicates if this Reverse DNS was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new Reverse DNS if you need to update it.",
    }),
    rdns: t.String({
      description:
        'The reverse DNS record for the IP address. This points to the Reverse DNS subdomain.',
    }),
    subdomain: t.Optional(
      t.String({
        description:
          'The subdomain created for this reverse DNS. This is where the rDNS record points.',
      }),
    ),
    users: t.Array(
      t.Object({
        user_id: t.Integer({
          maximum: 9007199254740991,
          description: 'The ID of a user who can send mail from the IP address.',
        }),
        username: t.String({
          description: 'The username of a user who can send mail from the IP address.',
        }),
      }),
      { description: 'The users who are able to send mail from the IP address.' },
    ),
    valid: t.Boolean({ description: 'Indicates if this is a valid Reverse DNS.' }),
  },
  {
    example: {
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
    title: 'Reverse DNS',
  },
)

export const SegmentQueryJsonSchema = t.Object(
  {
    contacts: t.Optional(
      t.Object({
        l: t.Optional(
          t.Object({
            l: t.Optional(
              t.Object({
                l: t.Optional(t.Object({ t: t.Optional(t.String()), v: t.Optional(t.String()) })),
                op: t.Optional(t.String()),
                r: t.Optional(t.Object({ t: t.Optional(t.String()), v: t.Optional(t.String()) })),
              }),
            ),
            op: t.Optional(t.String()),
            r: t.Optional(
              t.Object({
                l: t.Optional(
                  t.Object({
                    args: t.Optional(
                      t.Array(t.Object({ t: t.Optional(t.String()), v: t.Optional(t.String()) })),
                    ),
                    t: t.Optional(t.String()),
                    v: t.Optional(t.String()),
                  }),
                ),
                op: t.Optional(t.String()),
                r: t.Optional(t.Object({ t: t.Optional(t.String()), v: t.Optional(t.String()) })),
              }),
            ),
          }),
        ),
        op: t.Optional(t.String()),
        r: t.Optional(
          t.Object({
            l: t.Optional(t.Object({ t: t.Optional(t.String()), v: t.Optional(t.String()) })),
            op: t.Optional(t.String()),
            r: t.Optional(
              t.Object({ t: t.Optional(t.String()), v: t.Optional(t.Array(t.String())) }),
            ),
          }),
        ),
      }),
    ),
  },
  { title: 'segment_query_json' },
)

export const SegmentResponseSchema = t.Object(
  {
    contacts_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of contacts present in the segment',
    }),
    contacts_sample: t.Array(ContactResponseSchema, {
      description: 'A subset of all contacts that are in this segment',
    }),
    created_at: t.String({ description: 'ISO8601 timestamp of when the object was created' }),
    id: t.String({
      format: 'uuid',
      minLength: 36,
      maxLength: 36,
      description: 'ID assigned to the segment when created.',
    }),
    name: t.String({ minLength: 1, maxLength: 100, description: 'Name of the segment.' }),
    next_sample_update: t.String({
      description: 'ISO8601 timestamp of when the samples will be next updated',
    }),
    parent_list_ids: t.Array(t.String(), {
      uniqueItems: true,
      description:
        'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
    }),
    query_dsl: t.String({
      description: 'SQL query which will filter contacts based on the conditions provided',
    }),
    query_version: t.String({
      description:
        "If not set, segment contains a Query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
    }),
    sample_updated_at: t.String({
      description: 'ISO8601 timestamp of when the samples were last updated',
    }),
    status: SegmentStatusResponseSchema,
    updated_at: t.String({ description: 'ISO8601 timestamp of when the object was last updated' }),
  },
  { title: 'segment_response' },
)

export const SegmentSummaryV2Schema = t.Object(
  { results: t.Optional(t.Array(SegmentSummarySchema)) },
  { title: 'segment_summary', description: '' },
)

export const SegmentUpdateSchema = t.Object(
  {
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 100, description: 'Name of the segment.' }),
    ),
    query_dsl: t.Optional(
      t.String({
        description: 'SQL query which will filter contacts based on the conditions provided',
      }),
    ),
  },
  { title: 'segment_update' },
)

export const SegmentWriteSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 100 }),
    query_dsl: t.String({ description: 'Use this field for adding your query string.' }),
  },
  { title: 'segment_write' },
)

export const SenderIdRequestSchema = t.Object(
  {
    address: t.Optional(t.String({ description: 'The physical address of the sender identity.' })),
    address_2: t.Optional(
      t.String({ description: 'Additional sender identity address information.' }),
    ),
    city: t.Optional(t.String({ description: 'The city of the sender identity.' })),
    country: t.Optional(t.String({ description: 'The country of the sender identity.' })),
    from: t.Optional(
      t.Object({
        email: t.Optional(
          t.String({
            description: 'The email address from which your recipient will receive emails.',
          }),
        ),
        name: t.Optional(
          t.String({
            description:
              'The name appended to the from email field. Typically your name or company name.',
          }),
        ),
      }),
    ),
    nickname: t.Optional(
      t.String({ description: 'A nickname for the sender identity. Not used for sending.' }),
    ),
    reply_to: t.Optional(
      t.Object({
        email: t.Optional(
          t.String({ description: 'The email address to which your recipient will reply.' }),
        ),
        name: t.Optional(
          t.String({
            description:
              'The name appended to the reply to email field. Typically your name or company name.',
          }),
        ),
      }),
    ),
    state: t.Optional(t.String({ description: 'The state of the sender identity.' })),
    zip: t.Optional(t.String({ description: 'The zipcode of the sender identity.' })),
  },
  {
    example: {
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
    title: 'Sender ID Request',
  },
)

export const SenderIDSchema = t.Intersect(
  [
    SenderIdRequestSchema,
    t.Object({
      created_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The time the sender identity was created.',
        }),
      ),
      id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The unique identifier of the sender identity.',
        }),
      ),
      locked: t.Optional(
        t.Boolean({
          description:
            'True when the sender id is associated to a campaign in the Draft, Scheduled, or In Progress status. You cannot update or delete a locked sender identity.',
        }),
      ),
      updated_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The time the sender identity was last updated.',
        }),
      ),
      verified: t.Optional(
        t.Boolean({
          description:
            'If the sender identity is verified or not. Only verified sender identities can be used to send email.',
        }),
      ),
    }),
    t.Object({}),
  ],
  {
    example: {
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
    title: 'Sender ID',
  },
)

export const SingleContactRequestSchema = t.Object(
  {
    contact: t.Optional(
      t.Object({
        address_line_1: t.Optional(t.String()),
        address_line_2: t.Optional(t.String()),
        alternate_emails: t.Optional(t.String()),
        city: t.Optional(t.String()),
        country: t.Optional(t.String()),
        custom_fields: t.Optional(
          t.Object({
            custom_field_name1: t.Optional(t.String()),
            custom_field_name2: t.Optional(t.String()),
          }),
        ),
        first_name: t.Optional(t.String()),
        last_name: t.Optional(t.String()),
        postal_code: t.Optional(t.String()),
        primary_email: t.Optional(t.String()),
        state_province_region: t.Optional(t.String()),
      }),
    ),
    list_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        minItems: 0,
        maxItems: 100,
        description: "The contact's list IDs.",
      }),
    ),
  },
  { title: 'single contact request' },
)

export const SinglesendRequestSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(t.String(), {
        maxItems: 10,
        uniqueItems: true,
        description: 'The categories to associate with this Single Send.',
      }),
    ),
    email_config: t.Optional(
      t.Object({
        custom_unsubscribe_url: t.Optional(
          t.Union([
            t.String({
              format: 'uri',
              description:
                'The URL allowing recipients to unsubscribe — you must provide this or the `suppression_group_id`.',
            }),
            t.Null(),
          ]),
        ),
        design_id: t.Optional(
          t.String({
            description:
              'A `design_id` can be used in place of `html_content`, `plain_content`, and/or `subject`. You can retrieve a design\'s ID from the ["List Designs" endpoint](https://sendgrid.api-docs.io/v3.0/designs-api/list-designs) or by pulling it from the design\'s detail page URL in the Marketing Campaigns App.',
          }),
        ),
        editor: t.Optional(
          t.UnionEnum(['code', 'design'], {
            description:
              'The editor — `"design"` or `"code"` — used to modify the Single Send\'s design in the Marketing Campaigns App.',
            default: 'code',
          }),
        ),
        generate_plain_content: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, `plain_content` is always generated from `html_content`. If set to false, `plain_content` is not altered.',
            default: true,
          }),
        ),
        html_content: t.Optional(
          t.String({
            description:
              'The HTML content of the Single Send. Do not include this field when using a `design_id`.',
          }),
        ),
        ip_pool: t.Optional(
          t.Union([
            t.String({
              description: 'The name of the IP Pool from which the Single Send emails are sent.',
            }),
            t.Null(),
          ]),
        ),
        plain_content: t.Optional(
          t.String({
            description:
              'The plain text content of the Single Send. Do not include this field when using a `design_id`.',
          }),
        ),
        sender_id: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The ID of the verified Sender. You can retrieve a verified Sender\'s ID from the ["Get Verified Senders" endpoint](https://sendgrid.api-docs.io/v3.0/sender-verification/get-verified-senders) or by pulling it from the Sender\'s detail page URL in the SendGrid App.',
            }),
            t.Null(),
          ]),
        ),
        subject: t.Optional(
          t.String({
            description:
              'The subject line of the Single Send. Do not include this field when using a `design_id`.',
          }),
        ),
        suppression_group_id: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The ID of the Suppression Group to allow recipients to unsubscribe — you must provide this or the `custom_unsubscribe_url`.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
    name: t.String({ minLength: 1, maxLength: 100, description: 'The name of the Single Send.' }),
    send_at: t.Optional(
      t.Date({
        description:
          'The ISO 8601 time at which to send the Single Send — this must be set for a future time.',
      }),
    ),
    send_to: t.Optional(
      t.Object({
        all: t.Optional(
          t.Boolean({
            description:
              'Set to `true` to send to All Contacts. If set to `false`, at least one `list_ids` or `segment_ids` value must be provided before the Single Send is scheduled to be sent to recipients.',
            default: false,
          }),
        ),
        list_ids: t.Optional(
          t.Array(t.String({ format: 'uuid' }), {
            maxItems: 10,
            description: 'The recipient List IDs that will receive the Single Send.',
          }),
        ),
        segment_ids: t.Optional(
          t.Array(t.String({ format: 'uuid' }), {
            maxItems: 10,
            description: 'The recipient Segment IDs that will receive the Single Send.',
          }),
        ),
      }),
    ),
  },
  { title: 'singlesend_request' },
)

export const SinglesendResponseSchema = t.Intersect(
  [
    SinglesendRequestSchema,
    t.Object({
      created_at: t.Date({ description: 'the ISO 8601 time at which the Single Send was created' }),
      id: t.String({ format: 'uuid' }),
      status: t.UnionEnum(['draft', 'scheduled', 'triggered'], {
        description: 'current status of the Single Send',
        default: undefined,
      }),
      updated_at: t.Optional(
        t.Date({ description: 'the ISO 8601 time at which the Single Send was last updated' }),
      ),
      warnings: t.Optional(
        t.Array(
          t.Object({
            field: t.Optional(t.String()),
            message: t.Optional(t.String()),
            warning_id: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ],
  {
    example: {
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
    title: 'singlesend_response',
  },
)

export const SinglesendResponseShortSchema = t.Object(
  {
    abtest: AbtestSummarySchema,
    categories: t.Array(t.String(), {
      maxItems: 10,
      uniqueItems: true,
      description: 'categories to associate with this Single Send',
    }),
    created_at: t.Date({ description: 'the ISO 8601 time at which the Single Send was created' }),
    id: t.String({ format: 'uuid' }),
    is_abtest: t.Boolean({
      description: "true if the Single Send's AB Test functionality has been toggled on",
    }),
    name: t.String({ minLength: 1, maxLength: 100, description: 'name of the Single Send' }),
    send_at: t.Optional(
      t.Date({
        description: 'the ISO 8601 time at which to send the Single Send; must be in future',
      }),
    ),
    status: t.UnionEnum(['draft', 'scheduled', 'triggered'], {
      description: 'current status of the Single Send',
      default: undefined,
    }),
    updated_at: t.Date({
      description: 'the ISO 8601 time at which the Single Send was last updated',
    }),
  },
  { title: 'singlesend_response_short' },
)

export const SinglesendScheduleSchema = t.Object(
  {
    send_at: t.Date({
      description:
        'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
    }),
    status: t.Optional(t.UnionEnum(['draft', 'scheduled', 'triggered'], { default: undefined })),
  },
  { title: 'singlesend-schedule' },
)

export const SinglesendSearchSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          'categories to associate with this Single Send, match any single send that has at least one of the categories',
      }),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        description: 'leading and trailing wildcard search on name of the Single Send',
      }),
    ),
    status: t.Optional(
      t.Array(t.UnionEnum(['draft', 'scheduled', 'triggered'], { default: undefined }), {
        uniqueItems: true,
        description: 'current status of the Single Send',
      }),
    ),
  },
  { title: 'singlesend_search' },
)

export const SinglesendWarningSchema = t.Object(
  {
    warnings: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
          warning_id: t.Optional(t.String()),
        }),
      ),
    ),
  },
  { title: 'singlesend_warning' },
)

export const SinglesendsLinkStatsResponseSchema = t.Object(
  {
    _metadata: LinkTrackingMetadataSchema,
    results: t.Array(
      t.Object({
        ab_phase: t.UnionEnum(['send', 'test', 'all'], {
          description:
            'This is the A/B phase of the Single Send stat returned. If the `ab_phase` query parameter was not provided, it will return `"all"`.',
          default: undefined,
        }),
        ab_variation: t.String({
          format: 'uuid',
          description:
            'This is the A/B variation of the Single Send stat returned. It is set to `"all"` if the `ab_variation` query parameter was not set in the request and `group_by` doesn\'t contain `ab_variation`.',
        }),
        clicks: t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'the number of clicks on this particular link',
        }),
        url: t.String({
          format: 'uri',
          description:
            'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
        }),
        url_location: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description:
              'This is the location of the link clicked in each Single Send A/B variation, or in the Single Send itself if there are no variations. Links are numbered from the top down; the topmost link is index `0`.',
          }),
        ),
      }),
      { description: "This is the index of the link's location in the email contents." },
    ),
    total_clicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'singlesends-link-stats-response' },
)

export const SinglesendsResponseSchema = t.Object(
  {
    _metadata: Metadata2Schema,
    results: t.Array(
      t.Object({
        ab_phase: t.UnionEnum(['send', 'test', 'all'], {
          description:
            'This is the A/B phase of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_phase` in the request, then the value is "all".',
          default: 'all',
        }),
        ab_variation: t.String({
          format: 'uuid',
          description:
            'This is the A/B variation of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_variation` in the request, then the value is "all".',
          default: 'all',
        }),
        aggregation: t.Optional(
          t.String({
            description:
              'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
            default: 'total',
          }),
        ),
        id: t.String({
          format: 'uuid',
          description: 'This is the ID of the Single Dend you require stats for.',
        }),
        stats: t.Optional(MetricsSchema),
      }),
    ),
  },
  { title: 'singlesends-response' },
)

export const SpamReportsResponseSchema = t.Array(
  t.Object({
    created: t.Integer({
      maximum: 9007199254740991,
      description:
        'A Unix timestamp that indicates when the recipient marked your message as spam.',
    }),
    email: t.String({
      format: 'email',
      description: 'The email address of the recipient that marked your message as spam.',
    }),
    ip: t.String({ description: 'The IP address that the message was sent from.' }),
  }),
  {
    example: [
      { created: 1443651141, email: 'user1@example.com', ip: '10.63.202.100' },
      { created: 1443651154, email: 'user2@example.com', ip: '10.63.202.100' },
    ],
    title: 'Spam Reports Response',
  },
)

export const SsoCertificateBodySchema = t.Object(
  {
    id: t.Optional(
      t.Number({ description: 'A unique ID assigned to the certificate by SendGrid.' }),
    ),
    intergration_id: t.Optional(
      t.String({ description: 'An ID that matches a certificate to a specific IdP integration.' }),
    ),
    not_after: t.Optional(
      t.Number({
        description:
          'A unix timestamp (e.g., 1603915954) that indicates the time after which the certificate is no longer valid.',
      }),
    ),
    not_before: t.Optional(
      t.Number({
        description:
          'A unix timestamp (e.g., 1603915954) that indicates the time before which the certificate is not valid.',
      }),
    ),
    public_certificate: t.Optional(
      t.String({
        description:
          'This certificate is used by Twilio SendGrid to verify that SAML requests are coming from Okta. This is called the X509 certificate in the Twilio SendGrid UI.',
      }),
    ),
  },
  {
    example: {
      id: 66138975,
      intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
      not_after: 1621289880,
      not_before: 1621289880,
      public_certificate: '<your x509 certificate>',
    },
    title: 'Single Sign-On Certificate Body',
  },
)

export const SsoErrorResponseSchema = t.Array(
  t.Object({
    error_id: t.Optional(t.String()),
    field: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.String()),
  }),
  { title: 'SSO Error Response' },
)

export const SsoIntegrationSchema = t.Intersect(
  [
    CreateIntegrationRequestSchema,
    t.Object({
      audience_url: t.Optional(
        t.String({
          description:
            'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Single Sign-On URL when using SendGrid.',
        }),
      ),
      id: t.Optional(
        t.String({ description: 'A unique ID assigned to the configuration by SendGrid.' }),
      ),
      last_updated: t.Number({
        description: 'A timestamp representing the last time the configuration was modified.',
      }),
      single_signon_url: t.Optional(
        t.String({
          description:
            'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Audience URL when using SendGrid.',
        }),
      ),
    }),
  ],
  { title: 'Single Sign-On Integration' },
)

export const SsoTeammateCommonFieldsSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      description:
        'The Teammate’s email address. This email address will also function as the Teammate’s username and must match the address assigned to the user in your IdP. This address cannot be changed after the Teammate is created.',
    }),
    first_name: t.String({ description: 'The Teammate’s first name.' }),
    is_admin: t.Optional(
      t.Boolean({ description: 'Indicates if the Teammate has admin permissions.' }),
    ),
    is_read_only: t.Optional(
      t.Boolean({ description: 'Indicates if the Teammate has read_only permissions.' }),
    ),
    last_name: t.String({ description: 'The Teammate’s last name.' }),
  },
  { title: 'Single Sing-On Teammate Common Fields' },
)

export const SsoTeammateRequestSchema = t.Intersect(
  [
    SsoTeammateCommonFieldsSchema,
    t.Object({
      scopes: t.Array(t.String(), {
        description: 'The permission scopes assigned to the Teammate.',
      }),
    }),
  ],
  { title: 'Single Sign-On Teammate Request' },
)

export const SsoTeammateResponseSchema = t.Intersect(
  [
    SsoTeammateCommonFieldsSchema,
    t.Object({
      is_sso: t.Optional(
        t.Boolean({
          description:
            'Indicates if the Teammate authenticates with SendGrid using SSO or with a username and password.',
        }),
      ),
      username: t.Optional(
        t.String({ description: "This should be set to the Teammate's email address." }),
      ),
    }),
  ],
  { title: 'Single Sign-On Teammate Response' },
)

export const SsoTeammatesPatchResponseSchema = t.Intersect(
  [
    SsoTeammateResponseSchema,
    t.Object({
      address: t.Optional(t.String({ description: 'The Teammate’s street address.' })),
      address2: t.Optional(
        t.String({
          description:
            'The Teammate’s apartment number, suite number, or other secondary address information that is not part of the physical street address.',
        }),
      ),
      city: t.Optional(t.String({ description: "The Teammate's city." })),
      company: t.Optional(t.String({ description: 'The Teammate’s company name.' })),
      country: t.Optional(t.String({ description: 'The Teammate’s country of residence.' })),
      email: t.Optional(t.String({ format: 'email' })),
      phone: t.Optional(t.String({ description: 'The Teammate’s stored phone number.' })),
      scopes: t.Optional(
        t.Array(t.String(), { description: 'The permission scopes assigned to the Teammate.' }),
      ),
      state: t.Optional(t.String({ description: 'The Teammate’s state or province.' })),
      user_type: t.Optional(
        t.UnionEnum(['admin', 'owner', 'teammate'], {
          description:
            'A Teammate can be an “admin,” “owner,” or “teammate.” Each role is associated with the scope of the Teammate’s permissions.',
          default: undefined,
        }),
      ),
      website: t.Optional(t.String({ description: 'A website associated with the Teammate' })),
      zip: t.Optional(t.String({ description: 'The Teammate’s zip code.' })),
    }),
  ],
  { title: 'Single Sign-On Teammates PATCH Response' },
)

export const StatsAdvancedGlobalStatsSchema = t.Intersect(
  [
    AdvancedStatsClicksOpensSchema,
    t.Object({
      blocks: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of emails that were not allowed to be delivered by ISPs.',
        }),
      ),
      bounce_drops: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of emails that were dropped because of a bounce.',
        }),
      ),
      bounces: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of emails that bounced instead of being delivered.',
        }),
      ),
      deferred: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of emails that temporarily could not be delivered. ',
        }),
      ),
      delivered: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
        }),
      ),
      invalid_emails: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
        }),
      ),
      processed: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
        }),
      ),
      requests: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of emails that were requested to be delivered.',
        }),
      ),
      spam_report_drops: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
        }),
      ),
      spam_reports: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of recipients who marked your email as spam.',
        }),
      ),
      unsubscribe_drops: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of emails dropped due to a recipient unsubscribing from your emails.',
        }),
      ),
      unsubscribes: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of recipients who unsubscribed from your emails.',
        }),
      ),
    }),
  ],
  { title: 'Stats: Advanced Global Stats' },
)

export const StatsAdvancedStatsBaseSchemaSchema = t.Array(
  t.Object({
    date: t.Optional(t.String({ description: 'The date the stats were gathered.' })),
    stats: t.Optional(
      t.Array(t.Object({ metrics: t.Optional(t.Object({})) }), {
        description: 'The individual email activity stats.',
      }),
    ),
  }),
  { title: 'Stats: Advanced Stats Base Schema' },
)

export const SubscriptionTrackingSettingsSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Indicates if subscription tracking is enabled.' }),
    ),
    html_content: t.Optional(
      t.String({ description: 'The information and HTML for your unsubscribe link. ' }),
    ),
    landing: t.Optional(
      t.String({
        description:
          'The HTML that will be displayed on the page that your customers will see after clicking unsubscribe, hosted on SendGrid’s server.',
      }),
    ),
    plain_content: t.Optional(
      t.String({
        description:
          'The information in plain text for your unsubscribe link. You should have the “<% %>” tag in your content, otherwise the user will have no URL for unsubscribing.',
      }),
    ),
    replace: t.Optional(
      t.String({
        description:
          'Your custom defined replacement tag for your templates. Use this tag to place your unsubscribe content anywhere in your emailtemplate.',
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        description: 'The URL where you would like your users sent to unsubscribe.',
      }),
    ),
  },
  { title: 'Settings: Subscription Tracking' },
)

export const SubuserSchema = t.Object(
  {
    disabled: t.Boolean({ description: 'Whether or not the user is enabled or disabled.' }),
    email: t.String({ format: 'email', description: 'The email address to contact this subuser.' }),
    id: t.Number({ description: 'The ID of this subuser.' }),
    username: t.String({ description: 'The name by which this subuser will be referred.' }),
  },
  {
    example: {
      disabled: false,
      email: 'example@example.com',
      id: 1234,
      username: 'example_subuser',
    },
    title: 'List all Subusers for a parent response',
  },
)

export const SubuserPostSchema = t.Object(
  {
    authorization_token: t.Optional(t.String()),
    credit_allocation: t.Optional(t.Object({ type: t.Optional(t.String()) })),
    email: t.String({ format: 'email', description: 'The email address for this subuser.' }),
    signup_session_token: t.Optional(t.String()),
    user_id: t.Number({ description: 'The user ID for this subuser.' }),
    username: t.String({ description: 'The username of the subuser.' }),
  },
  {
    example: {
      authorization_token: '',
      credit_allocation: { type: 'unlimited' },
      email: 'example@example.com',
      signup_session_token: '',
      user_id: 1234,
      username: 'example_subuser',
    },
    title: 'Subuser::POST',
  },
)

export const SubuserStatsSchema = t.Object(
  {
    date: t.Optional(t.String({ description: 'The date the statistics were gathered.' })),
    stats: t.Optional(
      t.Array(
        t.Object({
          first_name: t.Optional(t.String({ description: 'The first name of the subuser.' })),
          last_name: t.Optional(t.String({ description: 'The last name of the subuser.' })),
          metrics: t.Optional(
            t.Object({
              blocks: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The number of emails that were not allowed to be delivered by ISPs.',
                }),
              ),
              bounce_drops: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of emails that were dropped because of a bounce.',
                }),
              ),
              bounces: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of emails that bounced instead of being delivered.',
                }),
              ),
              clicks: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of links that were clicked in your emails.',
                }),
              ),
              deferred: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of emails that temporarily could not be delivered.',
                }),
              ),
              delivered: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
                }),
              ),
              invalid_emails: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
                }),
              ),
              opens: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The total number of times your emails were opened by recipients.',
                }),
              ),
              processed: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
                }),
              ),
              requests: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of emails that were requested to be delivered.',
                }),
              ),
              spam_report_drops: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
                }),
              ),
              spam_reports: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of recipients who marked your email as spam.',
                }),
              ),
              unique_clicks: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of unique recipients who clicked links in your emails.',
                }),
              ),
              unique_opens: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of unique recipients who opened your emails.',
                }),
              ),
              unsubscribe_drops: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The number of emails dropped due to a recipient unsubscribing from your emails.',
                }),
              ),
              unsubscribes: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of recipients who unsubscribed from your emails.',
                }),
              ),
            }),
          ),
          name: t.Optional(t.String({ description: 'The username of the subuser.' })),
          type: t.Optional(t.String({ description: 'The type of account.' })),
        }),
        { description: 'The list of statistics.' },
      ),
    ),
  },
  {
    example: {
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
    title: 'subuser_stats',
  },
)

export const SuppressionGroupRequestBaseSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'A brief description of your suppression group. Required when creating a group.',
      }),
    ),
    is_default: t.Optional(
      t.Boolean({
        description: 'Indicates if you would like this to be your default suppression group.',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 30,
        description: 'The name of your suppression group. Required when creating a group.',
      }),
    ),
  },
  { title: 'Suppression Group Request Base' },
)

export const SuppressionGroupSchema = t.Object(
  {
    description: t.String({
      maxLength: 100,
      description: 'A description of the suppression group.',
    }),
    id: t.Number({ description: 'The id of the suppression group.' }),
    is_default: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the default suppression group.',
        default: false,
      }),
    ),
    last_email_sent_at: t.Optional(t.Unknown()),
    name: t.String({
      maxLength: 30,
      description:
        'The name of the suppression group. Each group created by a user must have a unique name.',
    }),
    unsubscribes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The unsubscribes associated with this group.',
      }),
    ),
  },
  { title: 'Suppressions: Suppression Group' },
)

export const SuppressionsRequestSchema = t.Object(
  {
    recipient_emails: t.Array(t.String({ format: 'email' }), {
      description: 'The array of email addresses to add or find.',
    }),
  },
  {
    example: { recipient_emails: ['test1@example.com', 'test2@example.com'] },
    title: 'Suppressions Request Body',
  },
)

export const ToEmailArraySchema = t.Array(
  t.Object({
    email: t.String({ format: 'email', description: "The intended recipient's email address." }),
    name: t.Optional(t.String({ description: "The intended recipient's name." })),
  }),
  { example: [{ email: 'john_doe@example.com', name: 'John Doe' }], title: 'To Email Array' },
)

export const TransactionalTemplateWarningSchema = t.Object(
  { message: t.Optional(t.String({ description: 'Warning message for the user' })) },
  { example: { message: 'A sample warning message.' }, title: 'Warning' },
)

export const TransactionalTemplatesVersionOutputLeanSchema = t.Object(
  {
    active: t.Optional(
      t.UnionEnum([0, 1], {
        description:
          'Set the version as the active version associated with the template. Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
        default: undefined,
      }),
    ),
    editor: t.Optional(
      t.UnionEnum(['code', 'design'], {
        description: 'The editor used in the UI.',
        default: undefined,
      }),
    ),
    generate_plain_content: t.Optional(
      t.Boolean({
        description:
          'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        default: true,
      }),
    ),
    id: t.Optional(
      t.String({ format: 'uuid', description: 'ID of the transactional template version.' }),
    ),
    name: t.Optional(
      t.String({ maxLength: 100, description: 'Name of the transactional template version.' }),
    ),
    subject: t.Optional(
      t.String({
        maxLength: 255,
        description: 'Subject of the new transactional template version.',
      }),
    ),
    template_id: t.Optional(t.String({ description: 'ID of the transactional template.' })),
    thumbnail_url: t.Optional(
      t.String({ description: "A Thumbnail preview of the template's html content." }),
    ),
    updated_at: t.Optional(
      t.String({
        description: 'The date and time that this transactional template version was updated.',
      }),
    ),
  },
  { title: 'Transactional Templates: Version Output Lean' },
)

export const TransactionalTemplatesTemplateLeanSchema = t.Object(
  {
    generation: t.UnionEnum(['legacy', 'dynamic'], {
      description: 'Defines the generation of the template.',
      default: undefined,
    }),
    id: t.String({
      format: 'uuid',
      minLength: 36,
      maxLength: 36,
      description: 'The ID of the transactional template.',
    }),
    name: t.String({ maxLength: 100, description: 'The name for the transactional template.' }),
    'updated_at ': t.String({
      pattern: '^(\\d{4}-\\d{2}-\\d{2}) ((\\d{2}):(\\d{2}):(\\d{2}))$',
      description: 'The date and time that this transactional template version was updated.',
    }),
    versions: t.Optional(
      t.Array(TransactionalTemplatesVersionOutputLeanSchema, {
        description: 'The different versions of this transactional template.',
      }),
    ),
  },
  {
    example: {
      generation: 'legacy',
      id: '0c314114-a2b7-4523-8cbc-a293d7d19007',
      name: 'example_name',
      'updated_at ': '2021-04-28 13:12:46',
      versions: [],
    },
    title: 'Transactional Templates: Template Lean',
  },
)

export const TransactionalTemplateSchema = t.Intersect(
  [
    TransactionalTemplatesTemplateLeanSchema,
    t.Object({ warning: t.Optional(TransactionalTemplateWarningSchema) }),
  ],
  {
    example: {
      generation: 'legacy',
      id: '33feeff2-5069-43fe-8853-428651e5be79',
      name: 'example_name',
      'updated_at ': '2021-04-28 13:12:46',
      warning: { message: 'Sample warning message' },
    },
    title: 'Transactional Templates: Template',
  },
)

export const TransactionalTemplateVersionCreateSchema = t.Object(
  {
    active: t.Optional(
      t.UnionEnum([0, 1], {
        description:
          'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
        default: undefined,
      }),
    ),
    editor: t.Optional(
      t.UnionEnum(['code', 'design'], {
        description: 'The editor used in the UI.',
        default: undefined,
      }),
    ),
    generate_plain_content: t.Optional(
      t.Boolean({
        description:
          'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        default: true,
      }),
    ),
    html_content: t.Optional(
      t.String({
        maxLength: 1048576,
        description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.',
      }),
    ),
    name: t.String({ maxLength: 100, description: 'Name of the transactional template version.' }),
    plain_content: t.Optional(
      t.String({
        maxLength: 1048576,
        description:
          'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
        default: '<generated from html_content if left empty>',
      }),
    ),
    subject: t.String({
      maxLength: 255,
      description: 'Subject of the new transactional template version.',
    }),
    test_data: t.Optional(
      t.String({
        description:
          'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
      }),
    ),
  },
  {
    example: {
      active: 1,
      editor: 'design',
      generate_plain_content: false,
      html_content: 'dolor',
      name: 'pariatur non incididunt commodo',
      plain_content: 'labore dolore',
      subject: 'aliquip nulla Ut',
      template_id: 'Excepteur Ut qui',
    },
    title: 'Transactional Templates: Version Create',
  },
)

export const TransactionalTemplateVersionOutputSchema = t.Intersect(
  [
    t.Object({ warnings: t.Optional(t.Array(TransactionalTemplateWarningSchema)) }),
    TransactionalTemplateVersionCreateSchema,
    TransactionalTemplatesVersionOutputLeanSchema,
  ],
  { title: 'Transactional Templates: Version Output' },
)

export const UserProfileSchema = t.Object(
  {
    address: t.Optional(t.String({ description: 'The street address for this user profile.' })),
    address2: t.Optional(
      t.String({
        description: 'An optional second line for the street address of this user profile.',
      }),
    ),
    city: t.Optional(t.String({ description: 'The city for the user profile.' })),
    company: t.Optional(
      t.String({ description: 'That company that this user profile is associated with.' }),
    ),
    country: t.Optional(t.String({ description: 'Th country of this user profile.' })),
    first_name: t.Optional(t.String({ description: 'The first name of the user.' })),
    last_name: t.Optional(t.String({ description: 'The last name of the user.' })),
    phone: t.Optional(t.String({ description: 'The phone number for the user.' })),
    state: t.Optional(t.String({ description: 'The state for this user.' })),
    website: t.Optional(t.String({ description: 'The website associated with this user.' })),
    zip: t.Optional(t.String({ description: 'The zip code for this user.' })),
  },
  {
    example: {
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
    title: 'User: Profile',
  },
)

export const UserScheduledSendStatusSchema = t.Intersect(
  [
    MailBatchIdSchema,
    t.Object(
      {
        status: t.UnionEnum(['cancel', 'pause'], {
          description: 'The status of the scheduled send.',
          default: undefined,
        }),
      },
      { description: 'The status of the scheduled send.' },
    ),
  ],
  {
    example: { batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi', status: 'pause' },
    title: 'User Scheduled Send status',
  },
)

export const VerifiedSenderRequestSchemaSchema = t.Object(
  {
    address: t.Optional(t.String({ maxLength: 100 })),
    address2: t.Optional(t.String({ maxLength: 100 })),
    city: t.Optional(t.String({ maxLength: 150 })),
    country: t.Optional(t.String({ maxLength: 100 })),
    from_email: t.String({ format: 'email', maxLength: 256 }),
    from_name: t.Optional(t.String({ maxLength: 256 })),
    nickname: t.String({ maxLength: 100 }),
    reply_to: t.String({ format: 'email', maxLength: 256 }),
    reply_to_name: t.Optional(t.String({ maxLength: 256 })),
    state: t.Optional(t.String({ maxLength: 2 })),
    zip: t.Optional(t.String({ maxLength: 10 })),
  },
  {
    example: {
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
    title: 'Verified Sender Request Schema',
  },
)

export const VerifiedSenderResponseSchemaSchema = t.Object(
  {
    address: t.Optional(t.String()),
    address2: t.Optional(t.String()),
    city: t.Optional(t.String()),
    country: t.Optional(t.String()),
    from_email: t.Optional(t.String()),
    from_name: t.Optional(t.String()),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    locked: t.Optional(t.Boolean()),
    nickname: t.Optional(t.String()),
    reply_to: t.Optional(t.String()),
    reply_to_name: t.Optional(t.String()),
    state: t.Optional(t.String()),
    verified: t.Optional(t.Boolean()),
    zip: t.Optional(t.String()),
  },
  {
    example: {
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
    title: 'Verified Sender Response Schema',
  },
)

export const WebhookSchema = t.Object(
  {
    nonce: t.String({
      minLength: 8,
      maxLength: 32,
      description: 'The one time nonce to use when "signature" is "hmac-sha1"',
    }),
    url: t.String({ description: 'The URL to invoke in the webhook' }),
  },
  { title: 'webhook' },
)

export const WebhooksEventWebhookRequestSchema = t.Object(
  {
    bounce: t.Boolean({ description: 'Receiving server could not or would not accept message.' }),
    click: t.Boolean({
      description:
        'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
    }),
    deferred: t.Boolean({ description: "Recipient's email server temporarily rejected message." }),
    delivered: t.Boolean({
      description: 'Message has been successfully delivered to the receiving server.',
    }),
    dropped: t.Boolean({
      description:
        'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
    }),
    enabled: t.Boolean({ description: 'Indicates if the event webhook is enabled.' }),
    group_resubscribe: t.Boolean({
      description:
        'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    group_unsubscribe: t.Boolean({
      description:
        'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
    }),
    oauth_client_id: t.Optional(
      t.String({
        description:
          'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
      }),
    ),
    oauth_token_url: t.Optional(
      t.String({
        description:
          'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
      }),
    ),
    open: t.Boolean({
      description:
        'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
    }),
    processed: t.Boolean({
      description: 'Message has been received and is ready to be delivered.',
    }),
    spam_report: t.Boolean({ description: 'Recipient marked a message as spam.' }),
    unsubscribe: t.Boolean({
      description:
        "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
    }),
    url: t.String({ description: 'The URL that you want the event webhook to POST to.' }),
  },
  { title: 'Webhooks: Event Webhook Request' },
)
