import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const SendersIdRequestBodySchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'The physical address of the sender identity.' }),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional sender identity address information.' }),
  ),
  city: Schema.String.annotate({ description: 'The city of the sender identity.' }),
  country: Schema.String.annotate({ description: 'The country of the sender identity.' }),
  from: Schema.Struct({
    email: Schema.String.annotate({
      description: 'This is where the email will appear to originate from for your recipient',
    }),
    name: Schema.String.annotate({
      description:
        'This is the name appended to the from email field. IE - Your name or company name.',
    }),
  }),
  nickname: Schema.String.annotate({
    description: 'A nickname for the sender identity. Not used for sending.',
  }),
  reply_to: Schema.optionalKey(
    Schema.Struct({
      email: Schema.String.annotate({
        description: 'This is the email that your recipient will reply to.',
      }),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This is the name appended to the reply to email field. IE - Your name or company name.',
        }),
      ),
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state of the sender identity.' }),
  ),
  zip: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zipcode of the sender identity.' }),
  ),
}).annotate({ identifier: 'senders-id-request-body' })

export type SendersIdRequestBody = Schema.Schema.Type<typeof SendersIdRequestBodySchema>

export const TNESenderIDSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The unique identifier of the sender.',
      }),
    ),
  })
  const M1 = SendersIdRequestBodySchema
  const M2 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the sender identity was created.',
      }),
    ),
    locked: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A sender identity is locked when it is associated with a campaign in the Draft, Scheduled, or In Progress state. You can't update or delete a locked sender identity.",
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the sender identity was last updated.',
      }),
    ),
    verified: Schema.optionalKey(
      Schema.Struct({
        reason: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The reason for a verification failure, or null if verification succeeeded or has yet to take place.',
          }),
        ),
        status: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the sender identity has been verified. Only verified sender identities can be used to send email.',
          }),
        ),
      }).annotate({ description: 'Only verified sender identities can be used to send email.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TNE-senderID' })

export type TNESenderID = Schema.Schema.Type<typeof TNESenderIDSchema>

export const MetadataSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  next: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  prev: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  self: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: '_metadata' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const AbbvMessageSchema = Schema.Struct({
  clicks_count: Schema.Number.check(Schema.isInt()),
  from_email: Schema.String,
  last_event_time: Schema.String.annotate({ description: 'iso 8601 format' }),
  msg_id: Schema.String,
  opens_count: Schema.Number.check(Schema.isInt()),
  status: Schema.Literals(['processed', 'delivered', 'not_delivered']),
  subject: Schema.String,
  to_email: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'abbv-message' })

export type AbbvMessage = Schema.Schema.Type<typeof AbbvMessageSchema>

export const AbtestSummarySchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({ description: 'How long the A/B Testing will last' }),
    expiration_date: Schema.NullOr(Schema.String).annotate({
      description: 'Last day to select an A/B Test Winner',
    }),
    test_percentage: Schema.Number.check(Schema.isInt()).annotate({
      description: 'What percentage of your recipient will be included in your A/B testing',
    }),
    type: Schema.Literals(['subject', 'content']).annotate({
      description: 'What differs between the A/B tests',
    }),
    winner_criteria: Schema.Literals(['open', 'click', 'manual']).annotate({
      description: 'How the winner will be decided',
    }),
    winner_selected_at: Schema.NullOr(Schema.String).annotate({
      description: 'When the winner was selected',
    }),
    winning_template_id: Schema.String.annotate({ description: 'Winner of the A/B Test' }),
  }),
).annotate({ identifier: 'abtest_summary' })

export type AbtestSummary = Schema.Schema.Type<typeof AbtestSummarySchema>

export const AdvancedStatsClicksSchema = Schema.Struct({
  clicks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of links that were clicked in your emails.',
    }),
  ),
  unique_clicks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of unique recipients who clicked links in your emails.',
    }),
  ),
})
  .annotate({ description: 'The individual events and their stats.' })
  .annotate({ identifier: 'advanced_stats_clicks' })

export type AdvancedStatsClicks = Schema.Schema.Type<typeof AdvancedStatsClicksSchema>

export const AdvancedStatsOpensSchema = Schema.Struct({
  opens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of times your emails were opened by recipients.',
    }),
  ),
  unique_opens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of unique recipients who opened your emails.',
    }),
  ),
})
  .annotate({ description: 'The individual events and their stats.' })
  .annotate({ identifier: 'advanced_stats_opens' })

export type AdvancedStatsOpens = Schema.Schema.Type<typeof AdvancedStatsOpensSchema>

export const AdvancedStatsClicksOpensSchema = (() => {
  const M0 = AdvancedStatsClicksSchema
  const M1 = AdvancedStatsOpensSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'The individual events and their stats.' })
  .annotate({ identifier: 'advanced_stats_clicks_opens' })

export type AdvancedStatsClicksOpens = Schema.Schema.Type<typeof AdvancedStatsClicksOpensSchema>

export const AdvancedStatsMailboxProviderSchema = (() => {
  const M0 = AdvancedStatsClicksOpensSchema
  const M1 = Schema.Struct({
    blocks: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of emails that were not allowed to be delivered by ISPs.',
      }),
    ),
    bounces: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of emails that bounced instead of being delivered.',
      }),
    ),
    deferred: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of emails that temporarily could not be delivered.',
      }),
    ),
    delivered: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
      }),
    ),
    drops: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of emails that were not delivered due to the recipient email address being on a suppression list.',
      }),
    ),
    processed: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Requests from your website, application, or mail client via SMTP Relay or the Web API that SendGrid processed.',
      }),
    ),
    requests: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of emails that were requested to be delivered.',
      }),
    ),
    spam_reports: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of recipients who marked your email as spam.',
      }),
    ),
  }).annotate({ description: 'The individual events and their stats.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'The individual events and their stats.' })
  .annotate({ identifier: 'advanced_stats_mailbox_provider' })

export type AdvancedStatsMailboxProvider = Schema.Schema.Type<
  typeof AdvancedStatsMailboxProviderSchema
>

export const SegmentStatusResponseSchema = Schema.Struct({
  error_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Describes any errors that were encountered during query validation',
    }),
  ),
  query_validation: Schema.String.annotate({
    description: 'Status of query validation. PENDING, VALID, or INVALID',
  }),
})
  .annotate({
    description:
      "Segment status indicates whether the segment's contacts will be updated periodically",
  })
  .annotate({ identifier: 'segment_status_response' })

export type SegmentStatusResponse = Schema.Schema.Type<typeof SegmentStatusResponseSchema>

export const AllSegmentsResponseSchema = Schema.Struct({
  _metadata: Schema.optionalKey(MetadataSchema),
  contacts_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of contacts present in the segment',
  }),
  created_at: Schema.String.annotate({
    description: 'ISO8601 timestamp of when the object was created',
  }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length === 36, {
      expected: 'a string of 36 characters',
    }),
  ).annotate({ description: 'ID assigned to the segment when created.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Name of the segment.' }),
  next_sample_update: Schema.String.annotate({
    description: 'ISO8601 timestamp of when the samples will be next updated',
  }),
  parent_list_ids: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .annotate({
      description:
        'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
    }),
  query_version: Schema.String.annotate({
    description:
      "If not set, segment contains a query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
  }),
  sample_updated_at: Schema.String.annotate({
    description: 'ISO8601 timestamp of when the samples were last updated',
  }),
  status: SegmentStatusResponseSchema,
  updated_at: Schema.String.annotate({
    description: 'ISO8601 timestamp of when the object was last updated',
  }),
}).annotate({ identifier: 'all_segments_response' })

export type AllSegmentsResponse = Schema.Schema.Type<typeof AllSegmentsResponseSchema>

export const ApiErrorSchema = Schema.Struct({
  error_id: Schema.String,
  field: Schema.String,
  message: Schema.String,
}).annotate({ identifier: 'api-error' })

export type ApiError = Schema.Schema.Type<typeof ApiErrorSchema>

export const ApiErrorsSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(ApiErrorSchema)),
}).annotate({ identifier: 'api-errors' })

export type ApiErrors = Schema.Schema.Type<typeof ApiErrorsSchema>

export const ApiKeyNameIdSchema = Schema.Struct({
  api_key_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of your API Key. ' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of your API Key.' })),
})
  .annotate({ jsonSchemaExamples: [{ api_key_id: 'qfTQ6KG0QBiwWdJ0-pCLCA', name: 'Mail Send' }] })
  .annotate({ identifier: 'api_key_name_id' })

export type ApiKeyNameId = Schema.Schema.Type<typeof ApiKeyNameIdSchema>

export const ApiKeyNameIdScopesSchema = (() => {
  const M0 = Schema.Struct({
    scopes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The permissions this API Key has access to.',
      }),
    ),
  })
  const M1 = ApiKeyNameIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'api_key_name_id_scopes' })

export type ApiKeyNameIdScopes = Schema.Schema.Type<typeof ApiKeyNameIdScopesSchema>

export const AuthenticationDomainSchema = Schema.Struct({
  automatic_security: Schema.Boolean.annotate({
    description: 'Indicates if this authenticated domain uses automated security.',
  }),
  custom_spf: Schema.Boolean.annotate({
    description: 'Indicates whether this authenticated domain uses custom SPF.',
  }),
  default: Schema.Boolean.annotate({
    description: 'Indicates if this is the default authenticated domain.',
  }),
  dns: Schema.Struct({
    dkim1: Schema.Struct({
      data: Schema.String.annotate({ description: 'The DNS record.' }),
      host: Schema.String.annotate({
        description: 'The domain that this DNS record was created for.',
      }),
      type: Schema.String.annotate({ description: 'The type of DNS record.' }),
      valid: Schema.Boolean.annotate({ description: 'Indicates if this is a valid DNS record.' }),
    }).annotate({ description: 'A DNS record.' }),
    dkim2: Schema.Struct({
      data: Schema.String.annotate({ description: 'The DNS record.' }),
      host: Schema.String.annotate({
        description: 'The domain that this DNS record was created for.',
      }),
      type: Schema.String.annotate({ description: 'The type of DNS record.' }),
      valid: Schema.Boolean.annotate({ description: 'Indicates if this is a valid DNS record.' }),
    }).annotate({ description: 'A DNS record.' }),
    mail_cname: Schema.Struct({
      data: Schema.String.annotate({ description: 'The CNAME record.' }),
      host: Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).annotate({ description: 'The domain that this CNAME is created for.' }),
      type: Schema.String.annotate({ description: 'The type of DNS record.' }),
      valid: Schema.Boolean.annotate({ description: 'Indicates if this is a valid CNAME.' }),
    }).annotate({ description: 'The CNAME for your sending domain that points to sendgrid.net.' }),
  }).annotate({ description: 'The DNS records used to authenticate the sending domain.' }),
  domain: Schema.String.annotate({ description: 'The domain to be authenticated.' }),
  id: Schema.Number.annotate({ description: 'The ID of the authenticated domain.' }),
  ips: Schema.Array(Schema.String).annotate({
    description: 'The IPs to be included in the custom SPF record for this authenticated domain.',
  }),
  legacy: Schema.Boolean.annotate({
    description:
      "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
  }),
  subdomain: Schema.String.annotate({
    description: 'The subdomain to use for this authenticated domain.',
  }),
  user_id: Schema.Number.annotate({
    description: 'The ID of the user that this domain is associated with.',
  }),
  username: Schema.String.annotate({
    description: 'The username that this domain will be associated with.',
  }),
  valid: Schema.Boolean.annotate({
    description: 'Indicates if this is a valid authenticated domain.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'authentication_domain' })

export type AuthenticationDomain = Schema.Schema.Type<typeof AuthenticationDomainSchema>

export const LinkTrackingMetadataSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of items in the entire list, i.e., across all pages.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the current page of results.',
    }),
  ),
}).annotate({ identifier: 'link-tracking-metadata' })

export type LinkTrackingMetadata = Schema.Schema.Type<typeof LinkTrackingMetadataSchema>

export const AutomationsLinkStatsResponseSchema = Schema.Struct({
  _metadata: LinkTrackingMetadataSchema,
  results: Schema.Array(
    Schema.Struct({
      clicks: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'The number of clicks on this particular link.',
      }),
      step_id: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
      }),
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
      }),
      url_location: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'This is the location of the link clicked in each Automation step. Links are located according to their position within the message; the topmost link has index `0`.',
        }),
      ),
    }),
  ).annotate({ description: '' }),
  total_clicks: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'automations-link-stats-response' })

export type AutomationsLinkStatsResponse = Schema.Schema.Type<
  typeof AutomationsLinkStatsResponseSchema
>

export const Metadata2Schema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of items in the entire list, i.e., across all pages.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        "The URL of the next page of results. If this field isn't present, you're at the end of the list.",
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        "The URL of the previous page of results. If this field isn't present, you're at the start of the list.",
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the current page of results.',
    }),
  ),
}).annotate({ identifier: 'metadata' })

export type Metadata2 = Schema.Schema.Type<typeof Metadata2Schema>

export const MetricsSchema = Schema.Struct({
  bounce_drops: Schema.Number.check(Schema.isInt()),
  bounces: Schema.Number.check(Schema.isInt()),
  clicks: Schema.Number.check(Schema.isInt()),
  delivered: Schema.Number.check(Schema.isInt()),
  invalid_emails: Schema.Number.check(Schema.isInt()),
  opens: Schema.Number.check(Schema.isInt()),
  requests: Schema.Number.check(Schema.isInt()),
  spam_report_drops: Schema.Number.check(Schema.isInt()),
  spam_reports: Schema.Number.check(Schema.isInt()),
  unique_clicks: Schema.Number.check(Schema.isInt()),
  unique_opens: Schema.Number.check(Schema.isInt()),
  unsubscribes: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'metrics' })

export type Metrics = Schema.Schema.Type<typeof MetricsSchema>

export const AutomationsResponseSchema = Schema.Struct({
  _metadata: Schema.optionalKey(Metadata2Schema),
  results: Schema.Array(
    Schema.Struct({
      aggregation: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('total'))).annotate(
        {
          description:
            'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
        },
      ),
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'This is the ID of the Automation you are requesting stats for.',
      }),
      stats: Schema.optionalKey(MetricsSchema),
      step_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))).annotate({
        description:
          'This is the ID of the step if the stats were requested to be grouped by `step_id`.',
      }),
    }),
  ),
}).annotate({ identifier: 'automations-response' })

export type AutomationsResponse = Schema.Schema.Type<typeof AutomationsResponseSchema>

export const BlocksResponseSchema = Schema.Array(
  Schema.Struct({
    created: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A Unix timestamp indicating when the email address was added to the blocks list.',
    }),
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The email address that was added to the block list.' }),
    reason: Schema.String.annotate({ description: 'An explanation for the reason of the block.' }),
    status: Schema.String.annotate({ description: 'The status of the block.' }),
  }),
)
  .annotate({
    jsonSchemaExamples: [
      [
        {
          created: 1443651154,
          email: 'example@example.com',
          reason: 'error dialing remote address: dial tcp 10.57.152.165:25: no route to host',
          status: '4.0.0',
        },
      ],
    ],
  })
  .annotate({ identifier: 'blocks-response' })

export type BlocksResponse = Schema.Schema.Type<typeof BlocksResponseSchema>

export const BounceResponseSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The unix timestamp for when the bounce record was created at SendGrid.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The email address that was added to the bounce list.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the bounce. This typically will be a bounce code, an enhanced code, and a description.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Enhanced SMTP bounce response' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        created: 1250337600,
        email: 'example@example.com',
        reason:
          "550 5.1.1 The email account that you tried to reach does not exist. Please try double-checking the recipient's email address for typos or unnecessary spaces. Learn more at  https://support.google.com/mail/answer/6596 o186si2389584ioe.63 - gsmtp ",
        status: '5.1.1',
      },
    ],
  })
  .annotate({ identifier: 'bounce_response' })

export type BounceResponse = Schema.Schema.Type<typeof BounceResponseSchema>

export const CampaignRequestSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'The categories you would like associated to this campaign.',
    }),
  ),
  custom_unsubscribe_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This is the url of the custom unsubscribe page that you provide for customers to unsubscribe from your suppression groups.',
    }),
  ),
  editor: Schema.optionalKey(
    Schema.Literals(['code', 'design']).annotate({ description: 'The editor used in the UI.' }),
  ),
  html_content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The HTML of your marketing email.' }),
  ),
  ip_pool: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The pool of IPs that you would like to send this email from.',
    }),
  ),
  list_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'The IDs of the lists you are sending this campaign to. You can have both segment IDs and list IDs',
    }),
  ),
  plain_content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The plain text content of your emails.',
    }),
  ),
  segment_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'The segment IDs that you are sending this list to. You can have both segment IDs and list IDs. Segments are limited to 10 segment IDs.',
    }),
  ),
  sender_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The ID of the "sender" identity that you have created. Your recipients will see this as the "from" on your marketing emails.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The subject of your campaign that your recipients will see.',
    }),
  ),
  suppression_group_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The suppression group that this marketing email belongs to, allowing recipients to opt-out of emails of this type.',
    }),
  ),
  title: Schema.String.annotate({
    description:
      'The display title of your campaign. This will be viewable by you in the Marketing Campaigns UI.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'campaign_request' })

export type CampaignRequest = Schema.Schema.Type<typeof CampaignRequestSchema>

export const CampaignResponseSchema = (() => {
  const M0 = CampaignRequestSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    status: Schema.String.annotate({ description: 'The status of your campaign.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'campaign_response' })

export type CampaignResponse = Schema.Schema.Type<typeof CampaignResponseSchema>

export const CategoryStatsSchema = Schema.Struct({
  date: Schema.String.annotate({ description: 'The date the statistics were gathered.' }),
  stats: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        metrics: Schema.optionalKey(
          Schema.Struct({
            blocks: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of emails that were not allowed to be delivered by ISPs.',
            }),
            bounce_drops: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of emails that were dropped because of a bounce.',
            }),
            bounces: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of emails that bounced instead of being delivered.',
            }),
            clicks: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of links that were clicked.',
            }),
            deferred: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of emails that temporarily could not be delivered.',
            }),
            delivered: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
            }),
            invalid_emails: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
            }),
            opens: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of times your emails were opened by recipients.',
            }),
            processed: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
            }),
            requests: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of emails that were requested to be delivered.',
            }),
            spam_report_drops: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
            }),
            spam_reports: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of recipients who marked your email as spam.',
            }),
            unique_clicks: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of unique recipients who clicked links in your emails.',
            }),
            unique_opens: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of unique recipients who opened your emails.',
            }),
            unsubscribe_drops: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of emails dropped due to a recipient unsubscribing from your emails.',
            }),
            unsubscribes: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of recipients who unsubscribed from your emails.',
            }),
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the category.' }),
        ),
        type: Schema.String.annotate({ description: 'How you are segmenting your statistics.' }),
      }),
    ),
  ),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'category_stats' })

export type CategoryStats = Schema.Schema.Type<typeof CategoryStatsSchema>

export const CcBccEmailObjectSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: "The intended recipient's email address." }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "The intended recipient's name." }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] })
  .annotate({ identifier: 'cc_bcc_email_object' })

export type CcBccEmailObject = Schema.Schema.Type<typeof CcBccEmailObjectSchema>

export const ClickTrackingSchema = Schema.Struct({
  enable_text: Schema.Boolean.annotate({
    description: 'Indicates if click tracking is enabled for plain text emails.',
  }),
  enabled: Schema.Boolean.annotate({
    description: 'Indicates if click tracking is enabled or disabled.',
  }),
})
  .annotate({ jsonSchemaExamples: [{ enable_text: false, enabled: false }] })
  .annotate({ identifier: 'click-tracking' })

export type ClickTracking = Schema.Schema.Type<typeof ClickTrackingSchema>

export const SelfmetadataSchema = Schema.Struct({
  self: Schema.optionalKey(Schema.String.annotate({ description: 'A link to this object.' })),
}).annotate({ identifier: 'selfmetadata' })

export type Selfmetadata = Schema.Schema.Type<typeof SelfmetadataSchema>

export const CustomFieldsByNameSchema = Schema.Struct({})
  .annotate({
    jsonSchemaExamples: [
      {
        birthday: '2002-10-02T15:00:00Z',
        favoriteQuote: 'Coffee is a beverage that puts one to sleep when not drank.',
        shoe_size: 9.5,
      },
    ],
  })
  .annotate({ identifier: 'custom-fields-by-name' })

export type CustomFieldsByName = Schema.Schema.Type<typeof CustomFieldsByNameSchema>

export const ContactDetailsSchema = Schema.Struct({
  _metadata: Schema.optionalKey(SelfmetadataSchema),
  address_line_1: Schema.optionalKey(Schema.String),
  address_line_2: Schema.optionalKey(Schema.String),
  alternate_emails: Schema.optionalKey(Schema.Array(Schema.String)),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  created_at: Schema.String.annotate({
    description: 'The ISO8601 timestamp when the contact was created.',
  }),
  custom_fields: Schema.optionalKey(CustomFieldsByNameSchema),
  email: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.String,
  last_name: Schema.optionalKey(Schema.String),
  list_ids: Schema.Array(Schema.String),
  postal_code: Schema.optionalKey(Schema.String),
  state_province_region: Schema.optionalKey(Schema.String),
  updated_at: Schema.String.annotate({
    description: 'The ISO8601 timestamp when the contact was updated.',
  }),
}).annotate({ identifier: 'contact-details' })

export type ContactDetails = Schema.Schema.Type<typeof ContactDetailsSchema>

export const ContactDetails2Schema = Schema.Struct({
  _metadata: Schema.optionalKey(SelfmetadataSchema),
  address_line_1: Schema.optionalKey(Schema.String),
  address_line_2: Schema.optionalKey(Schema.String),
  alternate_emails: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
    ),
  ),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  facebook: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length === 36, {
      expected: 'a string of 36 characters',
    }),
  ),
  last_name: Schema.optionalKey(Schema.String),
  line: Schema.optionalKey(Schema.String),
  list_ids: Schema.Array(Schema.String.check(Schema.isUUID())),
  phone_number: Schema.optionalKey(Schema.String),
  postal_code: Schema.optionalKey(Schema.String),
  segment_ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  state_province_region: Schema.optionalKey(Schema.String),
  unique_name: Schema.optionalKey(Schema.String),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  whatsapp: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'contact-details2' })

export type ContactDetails2 = Schema.Schema.Type<typeof ContactDetails2Schema>

export const ContactDetails3Schema = Schema.Struct({
  _metadata: Schema.optionalKey(SelfmetadataSchema),
  address_line_1: Schema.optionalKey(Schema.String),
  address_line_2: Schema.optionalKey(Schema.String),
  alternate_emails: Schema.optionalKey(Schema.Array(Schema.String)),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  created_at: Schema.String,
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  email: Schema.optionalKey(Schema.String),
  facebook: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.String,
  last_name: Schema.optionalKey(Schema.String),
  line: Schema.optionalKey(Schema.String),
  list_ids: Schema.Array(Schema.String),
  phone_number: Schema.optionalKey(Schema.String),
  postal_code: Schema.optionalKey(Schema.String),
  segment_ids: Schema.Array(Schema.String),
  state_province_region: Schema.optionalKey(Schema.String),
  unique_name: Schema.optionalKey(Schema.String),
  updated_at: Schema.String,
  whatsapp: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'contact-details3' })

export type ContactDetails3 = Schema.Schema.Type<typeof ContactDetails3Schema>

export const ContactExportSchema = Schema.Struct({
  _metadata: Schema.optionalKey(Metadata2Schema),
  completed_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ISO8601 timestamp when the export was completed.' }),
  ),
  contact_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of exported contacts.',
    }),
  ),
  created_at: Schema.String.annotate({
    description: 'The ISO8601 timestamp when the export was begun.',
  }),
  expires_at: Schema.String.annotate({
    description: 'The ISO8601 timestamp when the exported file on S3 will expire.',
  }),
  id: Schema.String,
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human readable message if the status is `failure`.' }),
  ),
  status: Schema.Literals(['pending', 'ready', 'failure']).annotate({
    description: "The export job's status. Allowed values: `pending`, `ready`, or `failure`.",
  }),
  updated_at: Schema.String.annotate({
    description: 'The ISO8601 timestamp when the export was updated.',
  }),
  urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'One or more download URLs for the contact file if the status is `ready`.',
    }),
  ),
}).annotate({ identifier: 'contact-export' })

export type ContactExport = Schema.Schema.Type<typeof ContactExportSchema>

export const ContactImportSchema = Schema.Struct({
  finished_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ISO8601 timestamp when the job was finished.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The job ID.' })),
  job_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The job type. Allowed values: `upsert`, or `delete`.' }),
  ),
  results: Schema.optionalKey(
    Schema.Struct({
      created_count: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Created contact count from the import.' }),
      ),
      deleted_count: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Count of deleted contacts that resulted in error.',
        }),
      ),
      errored_count: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Count of imported contacts that resulted in error.',
        }),
      ),
      errors_url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The download URL of the file which provides information about any errors.',
        }),
      ),
      requested_count: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Requested contact count from the import.' }),
      ),
      updated_count: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Updated contact count from the import.' }),
      ),
    }).annotate({ description: 'Result map of the import job.' }),
  ),
  started_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ISO8601 timestamp when the job was created.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The job state. Allowed values: `pending`, `completed`, `errored`, or `failed`.',
    }),
  ),
}).annotate({ identifier: 'contact-import' })

export type ContactImport = Schema.Schema.Type<typeof ContactImportSchema>

export const CustomFieldsByIdSchema = Schema.Struct({})
  .annotate({
    jsonSchemaExamples: [
      {
        e2: 'Coffee is a beverage that puts one to sleep when not drank.',
        w1: '2002-10-02T15:00:00Z',
        w33: 9.5,
      },
    ],
  })
  .annotate({ identifier: 'custom-fields-by-id' })

export type CustomFieldsById = Schema.Schema.Type<typeof CustomFieldsByIdSchema>

export const ContactRequestSchema = Schema.Struct({
  address_line_1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'The first line of the address.' }),
  ),
  address_line_2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'An optional second line for the address.' }),
  ),
  alternate_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(5))
      .annotate({ description: 'Additional emails associated with the contact.' }),
  ),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({ description: "The contact's city." }),
  ),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: "The contact's country. Can be a full name or an abbreviation." }),
  ),
  custom_fields: Schema.optionalKey(CustomFieldsByIdSchema),
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 254, {
      expected: 'a string of at most 254 characters',
    }),
  ).annotate({ description: "The contact's primary email. This is required to be a valid email." }),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: "The contact's personal name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: "The contact's family name." }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The contact's ZIP code or other postal code." }),
  ),
  state_province_region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: "The contact's state, province, or region." }),
  ),
}).annotate({ identifier: 'contact-request' })

export type ContactRequest = Schema.Schema.Type<typeof ContactRequestSchema>

export const ContactSummarySchema = Schema.Struct({
  _metadata: Schema.optionalKey(SelfmetadataSchema),
  created_at: Schema.Number.annotate({ description: 'Unix Epoch Timestamp.' }),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Primary email address.' })),
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.String.annotate({ description: 'Contact UUID.' }),
  last_name: Schema.optionalKey(Schema.String),
  list_ids: Schema.Array(Schema.String).annotate({
    description: 'List UUID linked with this contact.',
  }),
  updated_at: Schema.Number.annotate({ description: 'Unix Epoch Timestamp.' }),
}).annotate({ identifier: 'contact-summary' })

export type ContactSummary = Schema.Schema.Type<typeof ContactSummarySchema>

export const ContactResponseSchema = Schema.Struct({
  address_line_1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
  ).annotate({ description: 'First line of address of the contact. This is a reserved field.' }),
  address_line_2: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
  ).annotate({ description: 'Second line of address of the contact. This is a reserved field.' }),
  alternate_emails: Schema.Array(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  )
    .check(Schema.isMinLength(0), Schema.isUnique())
    .annotate({ description: 'Alternate emails of the contact. This is a reserved field.' }),
  city: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z\u0080-\u024F\s\/\-\)\(\`\.\"\']+$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
  ).annotate({ description: 'City associated with the contact. This is a reserved field.' }),
  country: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
  ).annotate({
    description: 'Country associated with the address of the contact. This is a reserved field.',
  }),
  custom_fields: Schema.StructWithRest(
    Schema.Struct({
      '': Schema.optionalKey(Schema.String),
      custom_field_name1: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
        ),
      ),
      custom_field_name2: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(Schema.makeFilter((input) => Object.keys(input).length >= 0))
    .annotate({
      description:
        'The user may choose to create up to 120 custom fields or none at all. This is not a reserved field.',
    }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 254, {
      expected: 'a string of at most 254 characters',
    }),
  ).annotate({ description: 'Email of the contact. This is a reserved field.' }),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'First name of the contact. This is a reserved field.' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
    Schema.makeFilter((input) => [...input].length <= 36, {
      expected: 'a string of at most 36 characters',
    }),
  ).annotate({ description: 'ID assigned to a contact when added to the system.' }),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Last name of the contact. This is a reserved field.' }),
  list_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID()))
      .check(Schema.isUnique())
      .annotate({ description: 'IDs of all lists the contact is part of' }),
  ),
  postal_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Zipcode associated with the address of the contact. This is a reserved field.',
  }),
  segment_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID()))
      .check(Schema.isUnique())
      .annotate({ description: 'IDs of all segments the contact is part of' }),
  ),
  state_province_region: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
  ).annotate({ description: 'State associated with the contact. This is a reserved field.' }),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'contact_response' })

export type ContactResponse = Schema.Schema.Type<typeof ContactResponseSchema>

export const ContactdbCustomFieldSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the field' })),
  type: Schema.optionalKey(
    Schema.Literals(['date', 'text', 'number']).annotate({ description: 'The type of the field.' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ name: 'first_name', type: 'text' }] })
  .annotate({ identifier: 'contactdb_custom_field' })

export type ContactdbCustomField = Schema.Schema.Type<typeof ContactdbCustomFieldSchema>

export const ContactdbCustomFieldWithIdSchema = (() => {
  const M0 = ContactdbCustomFieldSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the custom field.' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'contactdb_custom_field_with_id' })

export type ContactdbCustomFieldWithId = Schema.Schema.Type<typeof ContactdbCustomFieldWithIdSchema>

export const ContactdbCustomFieldWithIdValueSchema = (() => {
  const M0 = ContactdbCustomFieldWithIdSchema
  const M1 = Schema.Struct({
    value: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The value of this recipient's custom field",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'contactdb_custom_field_with_id_value' })

export type ContactdbCustomFieldWithIdValue = Schema.Schema.Type<
  typeof ContactdbCustomFieldWithIdValueSchema
>

export const ContactdbListSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference ID of your list.',
  }),
  name: Schema.String.annotate({
    description: 'The name of your list. Must be unique against all other list and segment names.',
  }),
  recipient_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The count of recipients currently in the list.',
  }),
})
  .annotate({ jsonSchemaExamples: [{ id: 1, name: 'listname', recipient_count: 0 }] })
  .annotate({ identifier: 'contactdb_list' })

export type ContactdbList = Schema.Schema.Type<typeof ContactdbListSchema>

export const ContactdbRecipientSchema = Schema.Struct({
  recipients: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        created_at: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The time this record was created in your contactdb, in unixtime.',
          }),
        ),
        custom_fields: Schema.optionalKey(
          Schema.Array(ContactdbCustomFieldWithIdValueSchema).annotate({
            description: 'The custom fields assigned to this recipient and their values.',
          }),
        ),
        email: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({
          description:
            'The email address of this recipient. This is a default custom field that SendGrid provides.',
        }),
        first_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The first name of this recipient. This is a default custom field that SendGrid provides.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of this recipient.' }),
        ),
        last_clicked: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description:
              'The last time this recipient clicked a link from one of your campaigns, in unixtime.',
          }),
        ),
        last_emailed: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description:
              'The last time this user was emailed by one of your campaigns, in unixtime.',
          }),
        ),
        last_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The last name of the recipient.' }),
        ),
        last_opened: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description: 'The last time this recipient opened an email from you, in unixtime.',
          }),
        ),
        updated_at: Schema.optionalKey(
          Schema.Number.annotate({
            description: "The last update date for this recipient's record.",
          }),
        ),
      }),
    ),
  ),
}).annotate({ identifier: 'contactdb_recipient' })

export type ContactdbRecipient = Schema.Schema.Type<typeof ContactdbRecipientSchema>

export const ContactdbRecipientCountSchema = Schema.Struct({
  recipient_count: Schema.Number.annotate({ description: 'The count of recipients.' }),
})
  .annotate({ jsonSchemaExamples: [{ recipient_count: 1234 }] })
  .annotate({ identifier: 'contactdb_recipient_count' })

export type ContactdbRecipientCount = Schema.Schema.Type<typeof ContactdbRecipientCountSchema>

export const ContactdbRecipientResponseSchema = Schema.Struct({
  error_count: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'The number of errors found while adding recipients.',
  }),
  error_indices: Schema.Array(Schema.Number)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'The indices of the recipient(s) sent that caused the error. ' }),
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        error_indices: Schema.optionalKey(Schema.Array(Schema.Number)),
        message: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  new_count: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'The count of new recipients added to the contactdb.',
  }),
  persisted_recipients: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'The recipient IDs of the recipients that already existed from this request.',
    }),
  updated_count: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'The recipients who were updated from this request.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        error_count: 1,
        error_indices: [2],
        errors: [{ error_indices: [2], message: 'Invalid email.' }],
        new_count: 2,
        persisted_recipients: ['YUBh', 'bWlsbGVyQG1pbGxlci50ZXN0'],
        updated_count: 0,
      },
    ],
  })
  .annotate({ identifier: 'contactdb_recipient_response' })

export type ContactdbRecipientResponse = Schema.Schema.Type<typeof ContactdbRecipientResponseSchema>

export const ContactdbSegmentsConditionsSchema = Schema.Struct({
  and_or: Schema.optionalKey(Schema.Literals(['and', 'or', ''])),
  field: Schema.String,
  operator: Schema.Literals(['eq', 'ne', 'lt', 'gt', 'contains']),
  value: Schema.String,
}).annotate({ identifier: 'contactdb_segments_conditions' })

export type ContactdbSegmentsConditions = Schema.Schema.Type<
  typeof ContactdbSegmentsConditionsSchema
>

export const ContactdbSegmentsSchema = Schema.Struct({
  conditions: Schema.Array(ContactdbSegmentsConditionsSchema).annotate({
    description: 'The conditions for a recipient to be included in this segment.',
  }),
  list_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The list id from which to make this segment. Not including this ID will mean your segment is created from the main contactdb rather than a list.',
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of this segment.' }),
  recipient_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The count of recipients in this list. This is not included on creation of segments.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'contactdb_segments' })

export type ContactdbSegments = Schema.Schema.Type<typeof ContactdbSegmentsSchema>

export const ContactdbSegmentsWithIdSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.Number.annotate({ description: 'The ID of the segment.' }),
  })
  const M1 = ContactdbSegmentsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'contactdb_segments_with_id' })

export type ContactdbSegmentsWithId = Schema.Schema.Type<typeof ContactdbSegmentsWithIdSchema>

export const ContactsSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  address2: Schema.optionalKey(Schema.Struct({})),
  city: Schema.optionalKey(Schema.String),
  company: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  zip: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'contacts' })

export type Contacts = Schema.Schema.Type<typeof ContactsSchema>

export const CreateIntegrationRequestSchema = Schema.Struct({
  completed_integration: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the integration is complete.' }),
  ),
  enabled: Schema.Boolean.annotate({ description: 'Indicates if the integration is enabled.' }),
  entity_id: Schema.String.annotate({
    description:
      'An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI.',
  }),
  name: Schema.String.annotate({
    description:
      'The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid)',
  }),
  signin_url: Schema.String.annotate({
    description:
      'The IdP\'s SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI.',
  }),
  signout_url: Schema.String.annotate({
    description:
      'This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out.',
  }),
}).annotate({ identifier: 'create-integration-request' })

export type CreateIntegrationRequest = Schema.Schema.Type<typeof CreateIntegrationRequestSchema>

export const CredentialsSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Struct({
      api: Schema.optionalKey(Schema.String),
      mail: Schema.optionalKey(Schema.String),
      web: Schema.optionalKey(Schema.String),
    }),
  ),
  username: Schema.optionalKey(Schema.String),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'credentials' })

export type Credentials = Schema.Schema.Type<typeof CredentialsSchema>

export const CustomFieldDefinitionsResponseSchema = Schema.Struct({
  field_type: Schema.Literals(['Text', 'Number', 'Date']),
  id: Schema.String,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ field_type: 'Date', id: 'a1_D', name: 'custom_field_name' }] })
  .annotate({ identifier: 'custom_field_definitions_response' })

export type CustomFieldDefinitionsResponse = Schema.Schema.Type<
  typeof CustomFieldDefinitionsResponseSchema
>

export const DesignDuplicateInputSchema = Schema.Struct({
  editor: Schema.optionalKey(
    Schema.Literals(['code', 'design']).annotate({ description: 'The editor used in the UI.' }),
  ),
  name: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Duplicate: <original design name>')),
  ).annotate({ description: 'The name of the new design.' }),
})
  .annotate({ jsonSchemaExamples: [{ editor: 'design', name: 'Ahoy, Cake or Pie Cafe!' }] })
  .annotate({ identifier: 'design-duplicate-input' })

export type DesignDuplicateInput = Schema.Schema.Type<typeof DesignDuplicateInputSchema>

export const DesignCommonFieldsSchema = (() => {
  const M0 = DesignDuplicateInputSchema
  const M1 = Schema.Struct({
    categories: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      )
        .check(Schema.isMaxLength(10), Schema.isUnique())
        .annotate({ description: 'The list of categories applied to the design' }),
    ),
    generate_plain_content: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
    }),
    subject: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 5000, {
          expected: 'a string of at most 5000 characters',
        }),
      ).annotate({ description: 'Subject of the Design.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'design-common-fields' })

export type DesignCommonFields = Schema.Schema.Type<typeof DesignCommonFieldsSchema>

export const DesignInputSchema = (() => {
  const M0 = DesignDuplicateInputSchema
  const M1 = DesignCommonFieldsSchema
  const M2 = Schema.Struct({
    html_content: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1048576, {
        expected: 'a string of at most 1048576 characters',
      }),
    ).annotate({ description: 'The HTML content of the Design.' }),
    plain_content: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1048576, {
        expected: 'a string of at most 1048576 characters',
      }),
    )
      .pipe(
        Schema.withDecodingDefault(Effect.succeed('<generated from html_content if left empty>')),
      )
      .annotate({ description: 'Plain text content of the Design.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'design-input' })

export type DesignInput = Schema.Schema.Type<typeof DesignInputSchema>

export const DesignOutputSummarySchema = (() => {
  const M0 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.annotate({ description: 'Datetime that Design was created.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'ID of the Design.' }),
    ),
    thumbnail_url: Schema.optionalKey(
      Schema.String.annotate({
        description: "A Thumbnail preview of the template's html content.",
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.annotate({ description: 'Datetime that Design was last updated.' }),
    ),
  })
  const M1 = DesignDuplicateInputSchema
  const M2 = DesignCommonFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'design-output-summary' })

export type DesignOutputSummary = Schema.Schema.Type<typeof DesignOutputSummarySchema>

export const DesignOutputSchema = (() => {
  const M0 = DesignOutputSummarySchema
  const M1 = DesignInputSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'design-output' })

export type DesignOutput = Schema.Schema.Type<typeof DesignOutputSchema>

export const DomainAuthentication200ResponseSchema = Schema.Array(
  (() => {
    const M0 = AuthenticationDomainSchema
    const M1 = Schema.Struct({
      last_validation_attempt_at: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'A Unix epoch timestamp representing the last time of a validation attempt.',
        }),
      ),
      subusers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            user_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The ID of the subuser that this authenticated domain will be associated with.',
              }),
            ),
            username: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The username of the subuser that this authenticated domain is associated with.',
              }),
            ),
          }),
        ),
      ),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
)
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'domain-authentication-200-response' })

export type DomainAuthentication200Response = Schema.Schema.Type<
  typeof DomainAuthentication200ResponseSchema
>

export const DomainAuthenticationDomainSpfSchema = Schema.Struct({
  automatic_security: Schema.Boolean.annotate({
    description: 'Indicates if this authenticated domain uses automated security.',
  }),
  custom_spf: Schema.Boolean.annotate({
    description: 'Indicates if this authenticated domain uses custom SPF.',
  }),
  default: Schema.Boolean.annotate({ description: 'Indicates if this is the default domain.' }),
  dns: Schema.Struct({
    dkim: Schema.Struct({
      data: Schema.String.annotate({ description: 'The DKIM record.' }),
      host: Schema.String.annotate({ description: 'The DNS labels for the DKIM signature.' }),
      type: Schema.String.annotate({ description: 'The type of data in the DKIM record.' }),
      valid: Schema.Boolean.annotate({ description: 'Indicates if the DKIM record is valid.' }),
    }).annotate({
      description: 'The DKIM record for messages sent using this authenticated domain.',
    }),
    domain_spf: Schema.Struct({
      data: Schema.String.annotate({ description: 'The SPF record.' }),
      host: Schema.String.annotate({
        description: 'The root domain that this SPF record will be used to authenticate.',
      }),
      type: Schema.String.annotate({ description: 'The type of data in the SPF record.' }),
      valid: Schema.Boolean.annotate({ description: 'Indicates if the SPF record is valid.' }),
    }).annotate({ description: 'The SPF record for the root domain.' }),
    mail_server: Schema.Struct({
      data: Schema.String.annotate({
        description: 'The mail server responsible for accepting messages from the sending domain.',
      }),
      host: Schema.String.annotate({ description: 'The domain sending the messages.' }),
      type: Schema.String.annotate({ description: 'They type of DNS record.' }),
      valid: Schema.Boolean.annotate({ description: 'Indicates if this is a valid DNS record.' }),
    }).annotate({
      description:
        'Designates which mail server is responsible for accepting messages from a domain.',
    }),
    subdomain_spf: Schema.Struct({
      data: Schema.String.annotate({ description: 'The SPF record.' }),
      host: Schema.String.annotate({
        description: 'The domain that this SPF record will be used to authenticate.',
      }),
      type: Schema.String.annotate({ description: 'The type of data in the SPF record.' }),
      valid: Schema.Boolean.annotate({ description: 'Indicates if this is a valid SPF record.' }),
    }).annotate({
      description: 'The SPF record for the subdomain used to create this authenticated domain.',
    }),
  }).annotate({ description: 'The DNS records for this authenticated domain.' }),
  domain: Schema.String.annotate({ description: 'The domain authenticated.' }),
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ID of the authenticated domain.',
  }),
  ips: Schema.Array(Schema.Unknown).annotate({
    description:
      'The IP addresses that are included in the SPF record for this authenticated domain.',
  }),
  legacy: Schema.Boolean.annotate({
    description:
      "Indicates if this authenticated domain was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new authenticated domain if you need to update it.",
  }),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subdomain that was used to create this authenticated domain.',
    }),
  ),
  user_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The user_id of the account that this authenticated domain is associated with.',
  }),
  username: Schema.String.annotate({
    description: 'The username of the account that this authenticated domain is associated with.',
  }),
  valid: Schema.Boolean.annotate({
    description: 'Indicates if this is a valid authenticated domain .',
  }),
}).annotate({ identifier: 'domain_authentication_domain_spf' })

export type DomainAuthenticationDomainSpf = Schema.Schema.Type<
  typeof DomainAuthenticationDomainSpfSchema
>

export const EmailActivityResponseCommonFieldsSchema = Schema.Struct({
  from_email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description:
        "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
    }),
  msg_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID assigned to the message. This ID can be used to retrieve activity data for the specific message.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['processed', 'delivered', 'not delivered']).annotate({
      description: "The message's status.",
    }),
  ),
  subject: Schema.optionalKey(Schema.String.annotate({ description: "The email's subject line." })),
  to_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "The intended recipient's email address." }),
  ),
}).annotate({ identifier: 'email-activity-response-common-fields' })

export type EmailActivityResponseCommonFields = Schema.Schema.Type<
  typeof EmailActivityResponseCommonFieldsSchema
>

export const EnforcedTlsRequestResponseSchema = Schema.Struct({
  require_tls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if you want to require your recipients to support TLS. ',
    }),
  ),
  require_valid_cert: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if you want to require your recipients to have a valid certificate.',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ require_tls: true, require_valid_cert: true }] })
  .annotate({ identifier: 'enforced-tls-request-response' })

export type EnforcedTlsRequestResponse = Schema.Schema.Type<typeof EnforcedTlsRequestResponseSchema>

export const ErrorSchema = Schema.Struct({
  error_id: Schema.optionalKey(Schema.String),
  field: Schema.optionalKey(Schema.String),
  message: Schema.String,
  parameter: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorsSchema = Schema.Struct({
  errors: Schema.Array(
    Schema.Struct({
      field: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.NullOr(Schema.String).annotate({
        description: 'A description of what is wrong with the field passed in the request.',
      }),
      parameter: Schema.String.annotate({
        description: 'The parameter in the request body that is incorrect.',
      }),
    }),
  ),
})
  .annotate({ description: 'If the request is incorrect, an array of errors will be returned.' })
  .annotate({ identifier: 'errors' })

export type Errors = Schema.Schema.Type<typeof ErrorsSchema>

export const ErrorsSegV2Schema = Schema.Struct({
  errors: Schema.Array(
    Schema.Struct({
      field: Schema.String.annotate({
        description: 'the field in the request body that is incorrect',
      }),
      message: Schema.String.annotate({
        description:
          'a description of what is specifically wrong with the field passed in the request',
      }),
    }),
  ),
})
  .annotate({ description: 'If the request is incorrect, an array of errors will be returned.' })
  .annotate({ identifier: 'errors-seg-v2' })

export type ErrorsSegV2 = Schema.Schema.Type<typeof ErrorsSegV2Schema>

export const EventWebhookResponseSchema = Schema.Struct({
  bounce: Schema.Boolean.annotate({
    description: 'Receiving server could not or would not accept message.',
  }),
  click: Schema.Boolean.annotate({
    description:
      'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
  }),
  deferred: Schema.Boolean.annotate({
    description: "Recipient's email server temporarily rejected message.",
  }),
  delivered: Schema.Boolean.annotate({
    description: 'Message has been successfully delivered to the receiving server.',
  }),
  dropped: Schema.Boolean.annotate({
    description:
      'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
  }),
  enabled: Schema.Boolean.annotate({ description: 'Indicates if the event webhook is enabled.' }),
  group_resubscribe: Schema.Boolean.annotate({
    description:
      'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  }),
  group_unsubscribe: Schema.Boolean.annotate({
    description:
      'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  }),
  oauth_client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token.',
    }),
  ),
  oauth_token_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.',
    }),
  ),
  open: Schema.Boolean.annotate({
    description:
      'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
  }),
  processed: Schema.Boolean.annotate({
    description: 'Message has been received and is ready to be delivered.',
  }),
  spam_report: Schema.Boolean.annotate({ description: 'Recipient marked a message as spam.' }),
  unsubscribe: Schema.Boolean.annotate({
    description:
      "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
  }),
  url: Schema.String.annotate({
    description: 'The URL that you want the event webhook to POST to.',
  }),
}).annotate({ identifier: 'event-webhook-response' })

export type EventWebhookResponse = Schema.Schema.Type<typeof EventWebhookResponseSchema>

export const EventWebhookUpdateOauthRequestSchema = Schema.Struct({
  bounce: Schema.Boolean.annotate({
    description: 'Receiving server could not or would not accept message.',
  }),
  click: Schema.Boolean.annotate({
    description:
      'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
  }),
  deferred: Schema.Boolean.annotate({
    description: "Recipient's email server temporarily rejected message.",
  }),
  delivered: Schema.Boolean.annotate({
    description: 'Message has been successfully delivered to the receiving server.',
  }),
  dropped: Schema.Boolean.annotate({
    description:
      'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
  }),
  enabled: Schema.Boolean.annotate({ description: 'Indicates if the event webhook is enabled.' }),
  group_resubscribe: Schema.Boolean.annotate({
    description:
      'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  }),
  group_unsubscribe: Schema.Boolean.annotate({
    description:
      'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  }),
  oauth_client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
    }),
  ),
  oauth_client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
    }),
  ),
  oauth_token_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
    }),
  ),
  open: Schema.Boolean.annotate({
    description:
      'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
  }),
  processed: Schema.Boolean.annotate({
    description: 'Message has been received and is ready to be delivered.',
  }),
  spam_report: Schema.Boolean.annotate({ description: 'Recipient marked a message as spam.' }),
  unsubscribe: Schema.Boolean.annotate({
    description:
      "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
  }),
  url: Schema.String.annotate({
    description: 'The URL that you want the event webhook to POST to.',
  }),
}).annotate({ identifier: 'event-webhook-update-oauth-request' })

export type EventWebhookUpdateOauthRequest = Schema.Schema.Type<
  typeof EventWebhookUpdateOauthRequestSchema
>

export const FromEmailObjectSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description:
      "The 'From' email address used to deliver the message. This address should be a verified sender in your Twilio SendGrid account.",
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A name or title associated with the sending email address.',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] })
  .annotate({ identifier: 'from_email_object' })

export type FromEmailObject = Schema.Schema.Type<typeof FromEmailObjectSchema>

export const SegmentSummarySchema = Schema.Struct({
  contacts_count: Schema.Number.check(Schema.isInt()),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'ISO8601 of created timestamp\n' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length === 36, {
      expected: 'a string of 36 characters',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  next_sample_update: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO8601 string that is equal to `sample_updated_at` plus an internally calculated offset that depends on how often contacts enter or exit segments as the scheduled pipeline updates the samples.',
    }),
  ),
  parent_list_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.makeFilter((input) => [...input].length === 36, {
        expected: 'a string of 36 characters',
      }),
    ).annotate({
      description:
        'The id of the list if this segment is a child of a list.  This implies the query `AND CONTAINS(list_ids, ${parent_list_id})`',
    }),
  ),
  sample_updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'ISO8601 timestamp the sample was last updated' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'ISO8601 timestamp the object was last updated' }),
}).annotate({ identifier: 'segment_summary' })

export type SegmentSummary = Schema.Schema.Type<typeof SegmentSummarySchema>

export const SegmentWriteV2Schema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Name of the segment.' }),
  parent_list_ids: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
      }),
  ),
  query_dsl: Schema.String.annotate({
    description: 'SQL query which will filter contacts based on the conditions provided',
  }),
}).annotate({ identifier: 'segment_write_v2' })

export type SegmentWriteV2 = Schema.Schema.Type<typeof SegmentWriteV2Schema>

export const FullSegmentSchema = (() => {
  const M0 = SegmentSummarySchema
  const M1 = Schema.Struct({
    contacts_sample: Schema.Array(ContactResponseSchema),
    query_json: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'AST representation of the query DSL' }),
    ),
  })
  const M2 = SegmentWriteV2Schema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'full-segment' })

export type FullSegment = Schema.Schema.Type<typeof FullSegmentSchema>

export const GlobalEmptyRequestSchema = Schema.NullOr(Schema.Unknown).annotate({
  identifier: 'global_empty_request',
})

export type GlobalEmptyRequest = Schema.Schema.Type<typeof GlobalEmptyRequestSchema>

export const GlobalErrorResponseSchemaSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'the field that generated the error',
          }),
        ),
        help: Schema.optionalKey(
          Schema.Struct({}).annotate({ description: 'helper text or docs for troubleshooting' }),
        ),
        message: Schema.String.annotate({ description: 'the error message' }),
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
})
  .annotate({
    jsonSchemaExamples: [{ errors: [{ field: 'field_name', message: 'error message' }] }],
  })
  .annotate({ identifier: 'global_error_response_schema' })

export type GlobalErrorResponseSchema = Schema.Schema.Type<typeof GlobalErrorResponseSchemaSchema>

export const GlobalIdSchema = Schema.Number.check(Schema.isInt()).annotate({
  identifier: 'global_id',
})

export type GlobalId = Schema.Schema.Type<typeof GlobalIdSchema>

export const GoogleAnalyticsSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if Google Analytics is enabled.' }),
  ),
  utm_campaign: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the campaign.' }),
  ),
  utm_content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to differentiate ads' }),
  ),
  utm_medium: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the marketing medium (e.g. "Email").' }),
  ),
  utm_source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the referrer source. ' }),
  ),
  utm_term: Schema.optionalKey(Schema.String.annotate({ description: 'Any paid keywords.' })),
})
  .annotate({
    jsonSchemaExamples: [
      {
        enabled: true,
        utm_campaign: 'website',
        utm_content: '',
        utm_medium: 'email',
        utm_source: 'sendgrid.com',
        utm_term: '',
      },
    ],
  })
  .annotate({ identifier: 'google_analytics_settings' })

export type GoogleAnalyticsSettings = Schema.Schema.Type<typeof GoogleAnalyticsSettingsSchema>

export const InvalidEmailSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A Unix timestamp indicating when the email address was added to the invalid emails list.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The email address that was marked as invalid.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason that the email address was marked as invalid.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        created: 1620141015,
        email: 'invalid@example.com',
        reason: 'Mail domain mentioned in email address is unknown',
      },
    ],
  })
  .annotate({ identifier: 'invalid-email' })

export type InvalidEmail = Schema.Schema.Type<typeof InvalidEmailSchema>

export const IpAccessResponseSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        created_at: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'A Unix timestamp indicating when the IP was added to the allow list.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the allowed IP.',
          }),
        ),
        ip: Schema.optionalKey(Schema.String.annotate({ description: 'The allowed IP.' })),
        updated_at: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'A Unix timestamp indicating when the IPs allow status was most recently updated.',
          }),
        ),
      }),
    ).annotate({ description: 'An array listing all of your allowed IPs.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        result: [
          { created_at: 1441824715, id: 1, ip: '192.168.1.1/32', updated_at: 1441824715 },
          { created_at: 1441824715, id: 2, ip: '192.0.0.0/8', updated_at: 1441824715 },
          { created_at: 1441824715, id: 3, ip: '192.168.1.3/32', updated_at: 1441824715 },
        ],
      },
    ],
  })
  .annotate({ identifier: 'ip-access-response' })

export type IpAccessResponse = Schema.Schema.Type<typeof IpAccessResponseSchema>

export const IpPoolSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'The name of the IP pool.' }),
}).annotate({ identifier: 'ip_pool' })

export type IpPool = Schema.Schema.Type<typeof IpPoolSchema>

export const IpPoolResponseSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the IP pool.' })),
})
  .annotate({ jsonSchemaExamples: [{ name: 'sunt sint enim' }] })
  .annotate({ identifier: 'ip_pool_response' })

export type IpPoolResponse = Schema.Schema.Type<typeof IpPoolResponseSchema>

export const IpWarmupResponseSchema = Schema.Array(
  Schema.Struct({
    ip: Schema.String.annotate({ description: 'The IP address.' }),
    start_date: Schema.Number.check(Schema.isInt()).annotate({
      description: 'A Unix timestamp indicating when the IP address entered warmup mode.',
    }),
  }),
)
  .annotate({ jsonSchemaExamples: [[{ ip: '0.0.0.0', start_date: 1409616000 }]] })
  .annotate({ identifier: 'ip_warmup_response' })

export type IpWarmupResponse = Schema.Schema.Type<typeof IpWarmupResponseSchema>

export const LinkSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String),
  rel: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'link' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const LinkBranding200ResponseSchema = Schema.Struct({
  default: Schema.Literals([true, false]).annotate({
    description: 'Indicates if this is the default link branding.',
  }),
  dns: Schema.Struct({
    domain_cname: Schema.Struct({
      data: Schema.String.annotate({ description: 'The domain that the DNS record points to.' }),
      host: Schema.String.annotate({
        description: 'The domain that this link branding will use for the links in your email.',
      }),
      type: Schema.Literals(['cname', 'txt', 'mx']).annotate({
        description: 'The type of DNS record that was generated.',
      }),
      valid: Schema.Literals([true, false]).annotate({
        description: 'Indicates if the DNS record is valid.',
      }),
    }).annotate({
      description: 'The DNS record generated to point to your link branding subdomain.',
    }),
    owner_cname: Schema.optionalKey(
      Schema.Struct({
        data: Schema.String.annotate({ description: 'The domain that the DNS record points to.' }),
        host: Schema.String.annotate({
          description:
            'Used to verify the link branding. The subdomain of this domain is the ID of the user who created the link branding.',
        }),
        type: Schema.optionalKey(
          Schema.Literals(['cname', 'txt', 'mx']).annotate({
            description: 'The type of DNS record generated.',
          }),
        ),
        valid: Schema.Literals([true, false]).annotate({
          description: 'Indicates if the DNS record is valid.',
        }),
      }).annotate({
        description: 'The DNS record generated to verify who created the link branding.',
      }),
    ),
  }).annotate({ description: 'The DNS records generated for this link branding.' }),
  domain: Schema.String.annotate({ description: 'The root domain of the branded link.' }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the branded link.' }),
  legacy: Schema.Literals([true, false]).annotate({
    description:
      "Indicates if this link branding was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create new link branding if you need to update it.",
  }),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subdomain used to generate the DNS records for this link branding. This subdomain must be different from the subdomain used for your authenticated domain.',
    }),
  ),
  user_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ID of the user that this link branding is associated with.',
  }),
  username: Schema.String.annotate({
    description: 'The username of the account that this link branding is associated with.',
  }),
  valid: Schema.Literals([true, false]).annotate({
    description: 'Indicates if this link branding is valid.',
  }),
}).annotate({ identifier: 'link_branding_200_response' })

export type LinkBranding200Response = Schema.Schema.Type<typeof LinkBranding200ResponseSchema>

export const ListSchema = Schema.Struct({
  _metadata: Schema.optionalKey(SelfmetadataSchema),
  contact_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of contacts currently stored on the list.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 36, {
        expected: 'a string of 36 characters',
      }),
    ).annotate({ description: 'The generated ID for your list.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name you gave your list.' })),
}).annotate({ identifier: 'list' })

export type List = Schema.Schema.Type<typeof ListSchema>

export const MailBatchIdSchema = Schema.Struct({
  batch_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\_]/)),
})
  .annotate({ jsonSchemaExamples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' }] })
  .annotate({ identifier: 'mail_batch_id' })

export type MailBatchId = Schema.Schema.Type<typeof MailBatchIdSchema>

export const MailSettingsAddressWhitelabelSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if you have an email address whitelist enabled. ',
    }),
  ),
  list: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'All email addresses that are currently on the whitelist.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }],
  })
  .annotate({ identifier: 'mail_settings_address_whitelabel' })

export type MailSettingsAddressWhitelabel = Schema.Schema.Type<
  typeof MailSettingsAddressWhitelabelSchema
>

export const MailSettingsBouncePurgeSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the bounce purge mail setting is enabled.',
    }),
  ),
  hard_bounces: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The number of days after which SendGrid will purge all contacts from your hard bounces suppression lists.',
    }),
  ),
  soft_bounces: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The number of days after which SendGrid will purge all contacts from your soft bounces suppression lists.',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ enabled: false, hard_bounces: null, soft_bounces: 1234 }] })
  .annotate({ identifier: 'mail_settings_bounce_purge' })

export type MailSettingsBouncePurge = Schema.Schema.Type<typeof MailSettingsBouncePurgeSchema>

export const MailSettingsFooterSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the Footer mail setting is currently enabled.',
    }),
  ),
  html_content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The custom HTML content of your email footer.' }),
  ),
  plain_content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plain text content of your email footer.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        enabled: true,
        html_content: 'Example HTML content',
        plain_content: 'Example plain content',
      },
    ],
  })
  .annotate({ identifier: 'mail_settings_footer' })

export type MailSettingsFooter = Schema.Schema.Type<typeof MailSettingsFooterSchema>

export const MailSettingsForwardBounceSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The email address that you would like your bounce reports forwarded to.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the bounce forwarding mail setting is enabled.',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ email: null, enabled: false }] })
  .annotate({ identifier: 'mail_settings_forward_bounce' })

export type MailSettingsForwardBounce = Schema.Schema.Type<typeof MailSettingsForwardBounceSchema>

export const MailSettingsForwardSpamSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address where you would like the spam reports to be forwarded.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the Forward Spam setting is enabled.' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ email: '', enabled: true }] })
  .annotate({ identifier: 'mail_settings_forward_spam' })

export type MailSettingsForwardSpam = Schema.Schema.Type<typeof MailSettingsForwardSpamSchema>

export const MailSettingsPatchSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the recipient.' }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the mail setting is enabled.' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ email: 'email@example.com', enabled: true }] })
  .annotate({ identifier: 'mail_settings_patch' })

export type MailSettingsPatch = Schema.Schema.Type<typeof MailSettingsPatchSchema>

export const MailSettingsTemplateSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the legacy email template setting is enabled.',
    }),
  ),
  html_content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTML content that you want to use for your legacy email template.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [{ enabled: false, html_content: '<p><% body %>Example</p>\n' }],
  })
  .annotate({ identifier: 'mail_settings_template' })

export type MailSettingsTemplate = Schema.Schema.Type<typeof MailSettingsTemplateSchema>

export const MakoEventSchema = Schema.Struct({
  attempt_num: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({
      description:
        'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
    }),
  ),
  bounce_type: Schema.Literals(['bounced', 'blocked', 'expired']).annotate({
    description: 'Use to distinguish between types of bounces',
  }),
  event_name: Schema.Literals([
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
  ]).annotate({ description: 'Name of event' }),
  http_user_agent: Schema.String.annotate({
    description: 'Client recipient used to click or open message',
  }),
  mx_server: Schema.String.annotate({ description: 'For example mx.gmail.com' }),
  processed: Schema.String.annotate({ description: 'Date of when event occurred' }),
  reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
    }),
  ),
  url: Schema.String.check(
    Schema.isPattern(
      /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
    ),
  ).annotate({ description: 'Used with "clicked" event to indicate which url the user clicked.' }),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'mako_event' })

export type MakoEvent = Schema.Schema.Type<typeof MakoEventSchema>

export const MessageSchema = Schema.Struct({
  api_key_id: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9]+/),
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  asm_group_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  categories: Schema.Array(Schema.String).annotate({
    description: 'Categories users associated to the message',
  }),
  events: Schema.Array(
    Schema.Struct({
      attempt_num: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(10),
        ).annotate({
          description:
            'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
        }),
      ),
      bounce_type: Schema.Literals(['bounced', 'blocked', 'expired']).annotate({
        description: 'Use to distinguish between types of bounces',
      }),
      event_name: Schema.Literals([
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
      ]).annotate({ description: 'Name of event' }),
      http_user_agent: Schema.String.annotate({
        description: 'Client recipient used to click or open message',
      }),
      mx_server: Schema.String.annotate({ description: 'For example mx.gmail.com' }),
      processed: Schema.String.annotate({ description: 'Date of when event occurred' }),
      reason: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({
          description:
            'Explanation of what caused "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred',
        }),
      ),
      url: Schema.String.check(
        Schema.isPattern(
          /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
        ),
      ).annotate({
        description: 'Used with "clicked" event to indicate which url the user clicked.',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  ).annotate({ description: 'List of events related to email message' }),
  from_email: Schema.String.check(
    Schema.isPattern(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/),
  ),
  msg_id: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9]+/),
    Schema.makeFilter((input) => [...input].length >= 5, {
      expected: 'a string of at least 5 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  originating_ip: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    ),
  ).annotate({ description: 'This is the IP of the user who sent the message.' }),
  outbound_ip: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    ),
  ).annotate({
    description: 'IP used to send to the remote MTA. Used by UI to display IP in detailed view',
  }),
  outbound_ip_type: Schema.Literals(['dedicated', 'shared']).annotate({
    description: 'Whether or not the outbound IP is dedicated vs shared',
  }),
  status: Schema.Literals(['processed', 'not delivered', 'delivered']).annotate({
    description: 'Quick summary of the status of a message',
  }),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  teammate: Schema.String.check(
    Schema.isPattern(/^$|^[A-Za-z0-9]+/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: "Teammate's username" }),
  template_id: Schema.String.check(Schema.isUUID()),
  to_email: Schema.String.check(
    Schema.isPattern(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/),
  ),
  unique_args: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Null'))).annotate({
    description: 'JSON hash of arbitrary key-value pairs',
  }),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const MonitorSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description: 'The email address to which Sendgrid should send emails for monitoring.',
  }),
  frequency: Schema.Number.annotate({
    description:
      'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
  }),
})
  .annotate({ jsonSchemaExamples: [{ email: 'example@example.com', frequency: 50000 }] })
  .annotate({ identifier: 'monitor' })

export type Monitor = Schema.Schema.Type<typeof MonitorSchema>

export const ParseSettingSchema = Schema.Struct({
  hostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A specific and unique domain or subdomain that you have created to use exclusively to parse your incoming email. For example, `parse.yourdomain.com`.',
    }),
  ),
  send_raw: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email.',
    }),
  ),
  spam_check: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        hostname: 'myhostname.com',
        send_raw: true,
        spam_check: false,
        url: 'http://email.myhostname.com',
      },
    ],
  })
  .annotate({ identifier: 'parse-setting' })

export type ParseSetting = Schema.Schema.Type<typeof ParseSettingSchema>

export const PartnerSettingsNewRelicSchema = Schema.Struct({
  enable_subuser_statistics: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
    }),
  ),
  enabled: Schema.Boolean.annotate({ description: 'Indicates if this setting is enabled. ' }),
  license_key: Schema.String.annotate({
    description: 'The license key provided with your New Relic account.',
  }),
}).annotate({ identifier: 'partner_settings_new_relic' })

export type PartnerSettingsNewRelic = Schema.Schema.Type<typeof PartnerSettingsNewRelicSchema>

export const ReplyToEmailObjectSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email address where any replies or bounces will be returned.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A name or title associated with the `reply_to` email address.',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }] })
  .annotate({ identifier: 'reply_to_email_object' })

export type ReplyToEmailObject = Schema.Schema.Type<typeof ReplyToEmailObjectSchema>

export const ReservedFieldDefinitionsResponseSchema = Schema.Array(
  Schema.Struct({
    field_type: Schema.optionalKey(Schema.Literals(['Text', 'Number', 'Date'])),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
    read_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'When `true` this means API consumers are unable to set the value of this field on contacts.',
    }),
  }),
)
  .annotate({
    jsonSchemaExamples: [
      [{ field_type: 'Text', id: '_rf20_T', name: 'automation_id', read_only: true }],
    ],
  })
  .annotate({ identifier: 'reserved_field_definitions_response' })

export type ReservedFieldDefinitionsResponse = Schema.Schema.Type<
  typeof ReservedFieldDefinitionsResponseSchema
>

export const ReverseDnsSchema = Schema.Struct({
  a_record: Schema.Struct({
    data: Schema.String.annotate({ description: 'The IP address being set up with Reverse DNS.' }),
    host: Schema.String.annotate({
      description: 'This is the web address that will be mapped to the IP address.',
    }),
    type: Schema.String.annotate({ description: 'The type of DNS record.' }),
    valid: Schema.Boolean.annotate({ description: 'Indicates if the a_record is valid.' }),
  }),
  domain: Schema.String.annotate({ description: 'The root, or sending, domain.' }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the Reverse DNS.' }),
  ip: Schema.String.annotate({
    description: 'The IP address that this Reverse DNS was created for.',
  }),
  last_validation_attempt_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A Unix epoch timestamp representing the last time of a validation attempt.',
    }),
  ),
  legacy: Schema.Boolean.annotate({
    description:
      "Indicates if this Reverse DNS was created using the legacy whitelabel tool. If it is a legacy whitelabel, it will still function, but you'll need to create a new Reverse DNS if you need to update it.",
  }),
  rdns: Schema.String.annotate({
    description:
      'The reverse DNS record for the IP address. This points to the Reverse DNS subdomain.',
  }),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subdomain created for this reverse DNS. This is where the rDNS record points.',
    }),
  ),
  users: Schema.Array(
    Schema.Struct({
      user_id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The ID of a user who can send mail from the IP address.',
      }),
      username: Schema.String.annotate({
        description: 'The username of a user who can send mail from the IP address.',
      }),
    }),
  ).annotate({ description: 'The users who are able to send mail from the IP address.' }),
  valid: Schema.Boolean.annotate({ description: 'Indicates if this is a valid Reverse DNS.' }),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'reverse_dns' })

export type ReverseDns = Schema.Schema.Type<typeof ReverseDnsSchema>

export const SegmentQueryJsonSchema = Schema.Struct({
  contacts: Schema.optionalKey(
    Schema.Struct({
      l: Schema.optionalKey(
        Schema.Struct({
          l: Schema.optionalKey(
            Schema.Struct({
              l: Schema.optionalKey(
                Schema.Struct({
                  t: Schema.optionalKey(Schema.String),
                  v: Schema.optionalKey(Schema.String),
                }),
              ),
              op: Schema.optionalKey(Schema.String),
              r: Schema.optionalKey(
                Schema.Struct({
                  t: Schema.optionalKey(Schema.String),
                  v: Schema.optionalKey(Schema.String),
                }),
              ),
            }),
          ),
          op: Schema.optionalKey(Schema.String),
          r: Schema.optionalKey(
            Schema.Struct({
              l: Schema.optionalKey(
                Schema.Struct({
                  args: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        t: Schema.optionalKey(Schema.String),
                        v: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  t: Schema.optionalKey(Schema.String),
                  v: Schema.optionalKey(Schema.String),
                }),
              ),
              op: Schema.optionalKey(Schema.String),
              r: Schema.optionalKey(
                Schema.Struct({
                  t: Schema.optionalKey(Schema.String),
                  v: Schema.optionalKey(Schema.String),
                }),
              ),
            }),
          ),
        }),
      ),
      op: Schema.optionalKey(Schema.String),
      r: Schema.optionalKey(
        Schema.Struct({
          l: Schema.optionalKey(
            Schema.Struct({
              t: Schema.optionalKey(Schema.String),
              v: Schema.optionalKey(Schema.String),
            }),
          ),
          op: Schema.optionalKey(Schema.String),
          r: Schema.optionalKey(
            Schema.Struct({
              t: Schema.optionalKey(Schema.String),
              v: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'segment_query_json' })

export type SegmentQueryJson = Schema.Schema.Type<typeof SegmentQueryJsonSchema>

export const SegmentResponseSchema = Schema.Struct({
  contacts_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of contacts present in the segment',
  }),
  contacts_sample: Schema.Array(ContactResponseSchema).annotate({
    description: 'A subset of all contacts that are in this segment',
  }),
  created_at: Schema.String.annotate({
    description: 'ISO8601 timestamp of when the object was created',
  }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length === 36, {
      expected: 'a string of 36 characters',
    }),
  ).annotate({ description: 'ID assigned to the segment when created.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Name of the segment.' }),
  next_sample_update: Schema.String.annotate({
    description: 'ISO8601 timestamp of when the samples will be next updated',
  }),
  parent_list_ids: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .annotate({
      description:
        'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
    }),
  query_dsl: Schema.String.annotate({
    description: 'SQL query which will filter contacts based on the conditions provided',
  }),
  query_version: Schema.String.annotate({
    description:
      "If not set, segment contains a Query for use with Segment v1 APIs. If set to '2', segment contains a SQL query for use in v2.",
  }),
  sample_updated_at: Schema.String.annotate({
    description: 'ISO8601 timestamp of when the samples were last updated',
  }),
  status: SegmentStatusResponseSchema,
  updated_at: Schema.String.annotate({
    description: 'ISO8601 timestamp of when the object was last updated',
  }),
}).annotate({ identifier: 'segment_response' })

export type SegmentResponse = Schema.Schema.Type<typeof SegmentResponseSchema>

export const SegmentSummaryV2Schema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(SegmentSummarySchema)),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'segment_summary_v2' })

export type SegmentSummaryV2 = Schema.Schema.Type<typeof SegmentSummaryV2Schema>

export const SegmentUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Name of the segment.' }),
  ),
  query_dsl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SQL query which will filter contacts based on the conditions provided',
    }),
  ),
}).annotate({ identifier: 'segment_update' })

export type SegmentUpdate = Schema.Schema.Type<typeof SegmentUpdateSchema>

export const SegmentWriteSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  query_dsl: Schema.String.annotate({
    description: 'Use this field for adding your query string.',
  }),
}).annotate({ identifier: 'segment_write' })

export type SegmentWrite = Schema.Schema.Type<typeof SegmentWriteSchema>

export const SenderIdRequestSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'The physical address of the sender identity.' }),
  ),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional sender identity address information.' }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city of the sender identity.' }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the sender identity.' }),
  ),
  from: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The email address from which your recipient will receive emails.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The name appended to the from email field. Typically your name or company name.',
        }),
      ),
    }),
  ),
  nickname: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A nickname for the sender identity. Not used for sending.',
    }),
  ),
  reply_to: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The email address to which your recipient will reply.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The name appended to the reply to email field. Typically your name or company name.',
        }),
      ),
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state of the sender identity.' }),
  ),
  zip: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zipcode of the sender identity.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'sender-id-request' })

export type SenderIdRequest = Schema.Schema.Type<typeof SenderIdRequestSchema>

export const SenderIDSchema = (() => {
  const M0 = SenderIdRequestSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the sender identity was created.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The unique identifier of the sender identity.',
      }),
    ),
    locked: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True when the sender id is associated to a campaign in the Draft, Scheduled, or In Progress status. You cannot update or delete a locked sender identity.',
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time the sender identity was last updated.',
      }),
    ),
    verified: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If the sender identity is verified or not. Only verified sender identities can be used to send email.',
      }),
    ),
  })
  const M2 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['nickname', 'address', 'city', 'country'].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'senderID' })

export type SenderID = Schema.Schema.Type<typeof SenderIDSchema>

export const SingleContactRequestSchema = Schema.Struct({
  contact: Schema.optionalKey(
    Schema.Struct({
      address_line_1: Schema.optionalKey(Schema.String),
      address_line_2: Schema.optionalKey(Schema.String),
      alternate_emails: Schema.optionalKey(Schema.String),
      city: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      custom_fields: Schema.optionalKey(
        Schema.Struct({
          custom_field_name1: Schema.optionalKey(Schema.String),
          custom_field_name2: Schema.optionalKey(Schema.String),
        }),
      ),
      first_name: Schema.optionalKey(Schema.String),
      last_name: Schema.optionalKey(Schema.String),
      postal_code: Schema.optionalKey(Schema.String),
      primary_email: Schema.optionalKey(Schema.String),
      state_province_region: Schema.optionalKey(Schema.String),
    }),
  ),
  list_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID()))
      .check(Schema.isMinLength(0), Schema.isMaxLength(100))
      .annotate({ description: "The contact's list IDs." }),
  ),
}).annotate({ identifier: 'single-contact-request' })

export type SingleContactRequest = Schema.Schema.Type<typeof SingleContactRequestSchema>

export const SinglesendRequestSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(10), Schema.isUnique())
      .annotate({ description: 'The categories to associate with this Single Send.' }),
  ),
  email_config: Schema.Struct({
    custom_unsubscribe_url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description:
          'The URL allowing recipients to unsubscribe — you must provide this or the `suppression_group_id`.',
      }),
    ),
    design_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A `design_id` can be used in place of `html_content`, `plain_content`, and/or `subject`. You can retrieve a design\'s ID from the ["List Designs" endpoint](https://sendgrid.api-docs.io/v3.0/designs-api/list-designs) or by pulling it from the design\'s detail page URL in the Marketing Campaigns App.',
      }),
    ),
    editor: Schema.Literals(['code', 'design'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('code')))
      .annotate({
        description:
          'The editor — `"design"` or `"code"` — used to modify the Single Send\'s design in the Marketing Campaigns App.',
      }),
    generate_plain_content: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'If set to `true`, `plain_content` is always generated from `html_content`. If set to false, `plain_content` is not altered.',
    }),
    html_content: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The HTML content of the Single Send. Do not include this field when using a `design_id`.',
      }),
    ),
    ip_pool: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the IP Pool from which the Single Send emails are sent.',
      }),
    ),
    plain_content: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The plain text content of the Single Send. Do not include this field when using a `design_id`.',
      }),
    ),
    sender_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ID of the verified Sender. You can retrieve a verified Sender\'s ID from the ["Get Verified Senders" endpoint](https://sendgrid.api-docs.io/v3.0/sender-verification/get-verified-senders) or by pulling it from the Sender\'s detail page URL in the SendGrid App.',
      }),
    ),
    subject: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The subject line of the Single Send. Do not include this field when using a `design_id`.',
      }),
    ),
    suppression_group_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ID of the Suppression Group to allow recipients to unsubscribe — you must provide this or the `custom_unsubscribe_url`.',
      }),
    ),
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The name of the Single Send.' }),
  send_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The ISO 8601 time at which to send the Single Send — this must be set for a future time.',
    }),
  ),
  send_to: Schema.Struct({
    all: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Set to `true` to send to All Contacts. If set to `false`, at least one `list_ids` or `segment_ids` value must be provided before the Single Send is scheduled to be sent to recipients.',
    }),
    list_ids: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isUUID()))
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'The recipient List IDs that will receive the Single Send.' }),
    ),
    segment_ids: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isUUID()))
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'The recipient Segment IDs that will receive the Single Send.' }),
    ),
  }),
}).annotate({ identifier: 'singlesend_request' })

export type SinglesendRequest = Schema.Schema.Type<typeof SinglesendRequestSchema>

export const SinglesendResponseSchema = (() => {
  const M0 = SinglesendRequestSchema
  const M1 = Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'the ISO 8601 time at which the Single Send was created' }),
    id: Schema.String.check(Schema.isUUID()),
    status: Schema.Literals(['draft', 'scheduled', 'triggered']).annotate({
      description: 'current status of the Single Send',
    }),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'the ISO 8601 time at which the Single Send was last updated' }),
    ),
    warnings: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          field: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
          warning_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'singlesend_response' })

export type SinglesendResponse = Schema.Schema.Type<typeof SinglesendResponseSchema>

export const SinglesendResponseShortSchema = Schema.Struct({
  abtest: AbtestSummarySchema,
  categories: Schema.Array(Schema.String)
    .check(Schema.isMaxLength(10), Schema.isUnique())
    .annotate({ description: 'categories to associate with this Single Send' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'the ISO 8601 time at which the Single Send was created' }),
  id: Schema.String.check(Schema.isUUID()),
  is_abtest: Schema.Boolean.annotate({
    description: "true if the Single Send's AB Test functionality has been toggled on",
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'name of the Single Send' }),
  send_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'the ISO 8601 time at which to send the Single Send; must be in future',
    }),
  ),
  status: Schema.Literals(['draft', 'scheduled', 'triggered']).annotate({
    description: 'current status of the Single Send',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'the ISO 8601 time at which the Single Send was last updated' }),
}).annotate({ identifier: 'singlesend_response_short' })

export type SinglesendResponseShort = Schema.Schema.Type<typeof SinglesendResponseShortSchema>

export const SinglesendScheduleSchema = Schema.Struct({
  send_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
  }),
  status: Schema.optionalKey(Schema.Literals(['draft', 'scheduled', 'triggered'])),
}).annotate({ identifier: 'singlesend_schedule' })

export type SinglesendSchedule = Schema.Schema.Type<typeof SinglesendScheduleSchema>

export const SinglesendSearchSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'categories to associate with this Single Send, match any single send that has at least one of the categories',
      }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'leading and trailing wildcard search on name of the Single Send' }),
  ),
  status: Schema.optionalKey(
    Schema.Array(Schema.Literals(['draft', 'scheduled', 'triggered']))
      .check(Schema.isUnique())
      .annotate({ description: 'current status of the Single Send' }),
  ),
}).annotate({ identifier: 'singlesend_search' })

export type SinglesendSearch = Schema.Schema.Type<typeof SinglesendSearchSchema>

export const SinglesendWarningSchema = Schema.Struct({
  warnings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String),
        message: Schema.optionalKey(Schema.String),
        warning_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'singlesend_warning' })

export type SinglesendWarning = Schema.Schema.Type<typeof SinglesendWarningSchema>

export const SinglesendsLinkStatsResponseSchema = Schema.Struct({
  _metadata: LinkTrackingMetadataSchema,
  results: Schema.Array(
    Schema.Struct({
      ab_phase: Schema.Literals(['send', 'test', 'all']).annotate({
        description:
          'This is the A/B phase of the Single Send stat returned. If the `ab_phase` query parameter was not provided, it will return `"all"`.',
      }),
      ab_variation: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'This is the A/B variation of the Single Send stat returned. It is set to `"all"` if the `ab_variation` query parameter was not set in the request and `group_by` doesn\'t contain `ab_variation`.',
      }),
      clicks: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'the number of clicks on this particular link',
      }),
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'This is the URL of the link clicked. If `{{custom_fields}}` are part of the URL, they will be included.',
      }),
      url_location: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'This is the location of the link clicked in each Single Send A/B variation, or in the Single Send itself if there are no variations. Links are numbered from the top down; the topmost link is index `0`.',
        }),
      ),
    }),
  ).annotate({ description: "This is the index of the link's location in the email contents." }),
  total_clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'singlesends-link-stats-response' })

export type SinglesendsLinkStatsResponse = Schema.Schema.Type<
  typeof SinglesendsLinkStatsResponseSchema
>

export const SinglesendsResponseSchema = Schema.Struct({
  _metadata: Metadata2Schema,
  results: Schema.Array(
    Schema.Struct({
      ab_phase: Schema.Literals(['send', 'test', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
        .annotate({
          description:
            'This is the A/B phase of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_phase` in the request, then the value is "all".',
        }),
      ab_variation: Schema.String.check(Schema.isUUID())
        .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
        .annotate({
          description:
            'This is the A/B variation of the Single Send stat returned. If the `group_by` parameter doesn\'t include `ab_variation` in the request, then the value is "all".',
        }),
      aggregation: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('total'))).annotate(
        {
          description:
            'This describes the time unit to which the stat is rolled up. It is based on the `aggregated_by` parameter included in the request. It can be "total" or the date (in YYYY-MM-DD format) the stats are for.',
        },
      ),
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'This is the ID of the Single Dend you require stats for.',
      }),
      stats: Schema.optionalKey(MetricsSchema),
    }),
  ),
}).annotate({ identifier: 'singlesends-response' })

export type SinglesendsResponse = Schema.Schema.Type<typeof SinglesendsResponseSchema>

export const SpamReportsResponseSchema = Schema.Array(
  Schema.Struct({
    created: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A Unix timestamp that indicates when the recipient marked your message as spam.',
    }),
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'The email address of the recipient that marked your message as spam.',
    }),
    ip: Schema.String.annotate({ description: 'The IP address that the message was sent from.' }),
  }),
)
  .annotate({
    jsonSchemaExamples: [
      [
        { created: 1443651141, email: 'user1@example.com', ip: '10.63.202.100' },
        { created: 1443651154, email: 'user2@example.com', ip: '10.63.202.100' },
      ],
    ],
  })
  .annotate({ identifier: 'spam-reports-response' })

export type SpamReportsResponse = Schema.Schema.Type<typeof SpamReportsResponseSchema>

export const SsoCertificateBodySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.annotate({ description: 'A unique ID assigned to the certificate by SendGrid.' }),
  ),
  intergration_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An ID that matches a certificate to a specific IdP integration.',
    }),
  ),
  not_after: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A unix timestamp (e.g., 1603915954) that indicates the time after which the certificate is no longer valid.',
    }),
  ),
  not_before: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A unix timestamp (e.g., 1603915954) that indicates the time before which the certificate is not valid.',
    }),
  ),
  public_certificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This certificate is used by Twilio SendGrid to verify that SAML requests are coming from Okta. This is called the X509 certificate in the Twilio SendGrid UI.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        id: 66138975,
        intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
        not_after: 1621289880,
        not_before: 1621289880,
        public_certificate: '<your x509 certificate>',
      },
    ],
  })
  .annotate({ identifier: 'sso-certificate-body' })

export type SsoCertificateBody = Schema.Schema.Type<typeof SsoCertificateBodySchema>

export const SsoErrorResponseSchema = Schema.Array(
  Schema.Struct({
    error_id: Schema.optionalKey(Schema.String),
    field: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.String),
  }),
).annotate({ identifier: 'sso-error-response' })

export type SsoErrorResponse = Schema.Schema.Type<typeof SsoErrorResponseSchema>

export const SsoIntegrationSchema = (() => {
  const M0 = CreateIntegrationRequestSchema
  const M1 = Schema.Struct({
    audience_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Single Sign-On URL when using SendGrid.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique ID assigned to the configuration by SendGrid.',
      }),
    ),
    last_updated: Schema.Number.annotate({
      description: 'A timestamp representing the last time the configuration was modified.',
    }),
    single_signon_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL where your IdP should POST its SAML response. This is the Twilio SendGrid URL that is responsible for receiving and parsing a SAML assertion. This is the same URL as the Audience URL when using SendGrid.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'sso-integration' })

export type SsoIntegration = Schema.Schema.Type<typeof SsoIntegrationSchema>

export const SsoTeammateCommonFieldsSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description:
      'The Teammate’s email address. This email address will also function as the Teammate’s username and must match the address assigned to the user in your IdP. This address cannot be changed after the Teammate is created.',
  }),
  first_name: Schema.String.annotate({ description: 'The Teammate’s first name.' }),
  is_admin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the Teammate has admin permissions.' }),
  ),
  is_read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the Teammate has read_only permissions.',
    }),
  ),
  last_name: Schema.String.annotate({ description: 'The Teammate’s last name.' }),
}).annotate({ identifier: 'sso-teammate-common-fields' })

export type SsoTeammateCommonFields = Schema.Schema.Type<typeof SsoTeammateCommonFieldsSchema>

export const SsoTeammateRequestSchema = (() => {
  const M0 = SsoTeammateCommonFieldsSchema
  const M1 = Schema.Struct({
    scopes: Schema.Array(Schema.String).annotate({
      description: 'The permission scopes assigned to the Teammate.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'sso-teammate-request' })

export type SsoTeammateRequest = Schema.Schema.Type<typeof SsoTeammateRequestSchema>

export const SsoTeammateResponseSchema = (() => {
  const M0 = SsoTeammateCommonFieldsSchema
  const M1 = Schema.Struct({
    is_sso: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the Teammate authenticates with SendGrid using SSO or with a username and password.',
      }),
    ),
    username: Schema.optionalKey(
      Schema.String.annotate({
        description: "This should be set to the Teammate's email address.",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'sso-teammate-response' })

export type SsoTeammateResponse = Schema.Schema.Type<typeof SsoTeammateResponseSchema>

export const SsoTeammatesPatchResponseSchema = (() => {
  const M0 = SsoTeammateResponseSchema
  const M1 = Schema.Struct({
    address: Schema.optionalKey(
      Schema.String.annotate({ description: 'The Teammate’s street address.' }),
    ),
    address2: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Teammate’s apartment number, suite number, or other secondary address information that is not part of the physical street address.',
      }),
    ),
    city: Schema.optionalKey(Schema.String.annotate({ description: "The Teammate's city." })),
    company: Schema.optionalKey(
      Schema.String.annotate({ description: 'The Teammate’s company name.' }),
    ),
    country: Schema.optionalKey(
      Schema.String.annotate({ description: 'The Teammate’s country of residence.' }),
    ),
    email: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ),
    phone: Schema.optionalKey(
      Schema.String.annotate({ description: 'The Teammate’s stored phone number.' }),
    ),
    scopes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The permission scopes assigned to the Teammate.',
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({ description: 'The Teammate’s state or province.' }),
    ),
    user_type: Schema.optionalKey(
      Schema.Literals(['admin', 'owner', 'teammate']).annotate({
        description:
          'A Teammate can be an “admin,” “owner,” or “teammate.” Each role is associated with the scope of the Teammate’s permissions.',
      }),
    ),
    website: Schema.optionalKey(
      Schema.String.annotate({ description: 'A website associated with the Teammate' }),
    ),
    zip: Schema.optionalKey(Schema.String.annotate({ description: 'The Teammate’s zip code.' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'sso-teammates-patch-response' })

export type SsoTeammatesPatchResponse = Schema.Schema.Type<typeof SsoTeammatesPatchResponseSchema>

export const StatsAdvancedGlobalStatsSchema = (() => {
  const M0 = AdvancedStatsClicksOpensSchema
  const M1 = Schema.Struct({
    blocks: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of emails that were not allowed to be delivered by ISPs.',
      }),
    ),
    bounce_drops: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of emails that were dropped because of a bounce.',
      }),
    ),
    bounces: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of emails that bounced instead of being delivered.',
      }),
    ),
    deferred: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of emails that temporarily could not be delivered. ',
      }),
    ),
    delivered: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
      }),
    ),
    invalid_emails: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
      }),
    ),
    processed: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
      }),
    ),
    requests: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of emails that were requested to be delivered.',
      }),
    ),
    spam_report_drops: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
      }),
    ),
    spam_reports: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of recipients who marked your email as spam.',
      }),
    ),
    unsubscribe_drops: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of emails dropped due to a recipient unsubscribing from your emails.',
      }),
    ),
    unsubscribes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of recipients who unsubscribed from your emails.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'stats-advanced-global-stats' })

export type StatsAdvancedGlobalStats = Schema.Schema.Type<typeof StatsAdvancedGlobalStatsSchema>

export const StatsAdvancedStatsBaseSchemaSchema = Schema.Array(
  Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.annotate({ description: 'The date the stats were gathered.' }),
    ),
    stats: Schema.optionalKey(
      Schema.Array(Schema.Struct({ metrics: Schema.optionalKey(Schema.Struct({})) })).annotate({
        description: 'The individual email activity stats.',
      }),
    ),
  }),
).annotate({ identifier: 'stats-advanced-stats-base-schema' })

export type StatsAdvancedStatsBaseSchema = Schema.Schema.Type<
  typeof StatsAdvancedStatsBaseSchemaSchema
>

export const SubscriptionTrackingSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if subscription tracking is enabled.' }),
  ),
  html_content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The information and HTML for your unsubscribe link. ' }),
  ),
  landing: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HTML that will be displayed on the page that your customers will see after clicking unsubscribe, hosted on SendGrid’s server.',
    }),
  ),
  plain_content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The information in plain text for your unsubscribe link. You should have the “<% %>” tag in your content, otherwise the user will have no URL for unsubscribing.',
    }),
  ),
  replace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Your custom defined replacement tag for your templates. Use this tag to place your unsubscribe content anywhere in your emailtemplate.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL where you would like your users sent to unsubscribe.',
    }),
  ),
}).annotate({ identifier: 'subscription_tracking_settings' })

export type SubscriptionTrackingSettings = Schema.Schema.Type<
  typeof SubscriptionTrackingSettingsSchema
>

export const SubuserSchema = Schema.Struct({
  disabled: Schema.Boolean.annotate({
    description: 'Whether or not the user is enabled or disabled.',
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email address to contact this subuser.' }),
  id: Schema.Number.annotate({ description: 'The ID of this subuser.' }),
  username: Schema.String.annotate({
    description: 'The name by which this subuser will be referred.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
      { disabled: false, email: 'example@example.com', id: 1234, username: 'example_subuser' },
    ],
  })
  .annotate({ identifier: 'subuser' })

export type Subuser = Schema.Schema.Type<typeof SubuserSchema>

export const SubuserPostSchema = Schema.Struct({
  authorization_token: Schema.optionalKey(Schema.String),
  credit_allocation: Schema.optionalKey(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email address for this subuser.' }),
  signup_session_token: Schema.optionalKey(Schema.String),
  user_id: Schema.Number.annotate({ description: 'The user ID for this subuser.' }),
  username: Schema.String.annotate({ description: 'The username of the subuser.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        authorization_token: '',
        credit_allocation: { type: 'unlimited' },
        email: 'example@example.com',
        signup_session_token: '',
        user_id: 1234,
        username: 'example_subuser',
      },
    ],
  })
  .annotate({ identifier: 'subuser_post' })

export type SubuserPost = Schema.Schema.Type<typeof SubuserPostSchema>

export const SubuserStatsSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date the statistics were gathered.' }),
  ),
  stats: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        first_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The first name of the subuser.' }),
        ),
        last_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The last name of the subuser.' }),
        ),
        metrics: Schema.optionalKey(
          Schema.Struct({
            blocks: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of emails that were not allowed to be delivered by ISPs.',
              }),
            ),
            bounce_drops: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of emails that were dropped because of a bounce.',
              }),
            ),
            bounces: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of emails that bounced instead of being delivered.',
              }),
            ),
            clicks: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of links that were clicked in your emails.',
              }),
            ),
            deferred: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of emails that temporarily could not be delivered.',
              }),
            ),
            delivered: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The number of emails SendGrid was able to confirm were actually delivered to a recipient.',
              }),
            ),
            invalid_emails: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The number of recipients who had malformed email addresses or whose mail provider reported the address as invalid.',
              }),
            ),
            opens: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of times your emails were opened by recipients.',
              }),
            ),
            processed: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Requests from your website, application, or mail client via SMTP Relay or the API that SendGrid processed.',
              }),
            ),
            requests: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of emails that were requested to be delivered.',
              }),
            ),
            spam_report_drops: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The number of emails that were dropped due to a recipient previously marking your emails as spam.',
              }),
            ),
            spam_reports: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of recipients who marked your email as spam.',
              }),
            ),
            unique_clicks: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of unique recipients who clicked links in your emails.',
              }),
            ),
            unique_opens: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of unique recipients who opened your emails.',
              }),
            ),
            unsubscribe_drops: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The number of emails dropped due to a recipient unsubscribing from your emails.',
              }),
            ),
            unsubscribes: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of recipients who unsubscribed from your emails.',
              }),
            ),
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The username of the subuser.' }),
        ),
        type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of account.' })),
      }),
    ).annotate({ description: 'The list of statistics.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'subuser_stats' })

export type SubuserStats = Schema.Schema.Type<typeof SubuserStatsSchema>

export const SuppressionGroupRequestBaseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'A brief description of your suppression group. Required when creating a group.',
    }),
  ),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if you would like this to be your default suppression group.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({
      description: 'The name of your suppression group. Required when creating a group.',
    }),
  ),
}).annotate({ identifier: 'suppression-group-request-base' })

export type SuppressionGroupRequestBase = Schema.Schema.Type<
  typeof SuppressionGroupRequestBaseSchema
>

export const SuppressionGroupSchema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'A description of the suppression group.' }),
  id: Schema.Number.annotate({ description: 'The id of the suppression group.' }),
  is_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicates if this is the default suppression group.',
  }),
  last_email_sent_at: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({
    description:
      'The name of the suppression group. Each group created by a user must have a unique name.',
  }),
  unsubscribes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unsubscribes associated with this group.',
    }),
  ),
}).annotate({ identifier: 'suppression_group' })

export type SuppressionGroup = Schema.Schema.Type<typeof SuppressionGroupSchema>

export const SuppressionsRequestSchema = Schema.Struct({
  recipient_emails: Schema.Array(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ).annotate({ description: 'The array of email addresses to add or find.' }),
})
  .annotate({
    jsonSchemaExamples: [{ recipient_emails: ['test1@example.com', 'test2@example.com'] }],
  })
  .annotate({ identifier: 'suppressions-request' })

export type SuppressionsRequest = Schema.Schema.Type<typeof SuppressionsRequestSchema>

export const ToEmailArraySchema = Schema.Array(
  Schema.Struct({
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "The intended recipient's email address." }),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: "The intended recipient's name." }),
    ),
  }),
)
  .annotate({ jsonSchemaExamples: [[{ email: 'john_doe@example.com', name: 'John Doe' }]] })
  .annotate({ identifier: 'to_email_array' })

export type ToEmailArray = Schema.Schema.Type<typeof ToEmailArraySchema>

export const TransactionalTemplateWarningSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Warning message for the user' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ message: 'A sample warning message.' }] })
  .annotate({ identifier: 'transactional-template-warning' })

export type TransactionalTemplateWarning = Schema.Schema.Type<
  typeof TransactionalTemplateWarningSchema
>

export const TransactionalTemplatesVersionOutputLeanSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Set the version as the active version associated with the template. Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
    }),
  ),
  editor: Schema.optionalKey(
    Schema.Literals(['code', 'design']).annotate({ description: 'The editor used in the UI.' }),
  ),
  generate_plain_content: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
  }),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'ID of the transactional template version.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Name of the transactional template version.' }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Subject of the new transactional template version.' }),
  ),
  template_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the transactional template.' }),
  ),
  thumbnail_url: Schema.optionalKey(
    Schema.String.annotate({ description: "A Thumbnail preview of the template's html content." }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time that this transactional template version was updated.',
    }),
  ),
}).annotate({ identifier: 'transactional-templates-version-output-lean' })

export type TransactionalTemplatesVersionOutputLean = Schema.Schema.Type<
  typeof TransactionalTemplatesVersionOutputLeanSchema
>

export const TransactionalTemplatesTemplateLeanSchema = Schema.Struct({
  generation: Schema.Literals(['legacy', 'dynamic']).annotate({
    description: 'Defines the generation of the template.',
  }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length === 36, {
      expected: 'a string of 36 characters',
    }),
  ).annotate({ description: 'The ID of the transactional template.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The name for the transactional template.' }),
  'updated_at ': Schema.String.check(
    Schema.isPattern(/^(\d{4}-\d{2}-\d{2}) ((\d{2}):(\d{2}):(\d{2}))$/),
  ).annotate({
    description: 'The date and time that this transactional template version was updated.',
  }),
  versions: Schema.optionalKey(
    Schema.Array(TransactionalTemplatesVersionOutputLeanSchema).annotate({
      description: 'The different versions of this transactional template.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        generation: 'legacy',
        id: '0c314114-a2b7-4523-8cbc-a293d7d19007',
        name: 'example_name',
        'updated_at ': '2021-04-28 13:12:46',
        versions: [],
      },
    ],
  })
  .annotate({ identifier: 'transactional-templates-template-lean' })

export type TransactionalTemplatesTemplateLean = Schema.Schema.Type<
  typeof TransactionalTemplatesTemplateLeanSchema
>

export const TransactionalTemplateSchema = (() => {
  const M0 = TransactionalTemplatesTemplateLeanSchema
  const M1 = Schema.Struct({ warning: Schema.optionalKey(TransactionalTemplateWarningSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExamples: [
      {
        generation: 'legacy',
        id: '33feeff2-5069-43fe-8853-428651e5be79',
        name: 'example_name',
        'updated_at ': '2021-04-28 13:12:46',
        warning: { message: 'Sample warning message' },
      },
    ],
  })
  .annotate({ identifier: 'transactional_template' })

export type TransactionalTemplate = Schema.Schema.Type<typeof TransactionalTemplateSchema>

export const TransactionalTemplateVersionCreateSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
    }),
  ),
  editor: Schema.optionalKey(
    Schema.Literals(['code', 'design']).annotate({ description: 'The editor used in the UI.' }),
  ),
  generate_plain_content: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
  }),
  html_content: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1048576, {
        expected: 'a string of at most 1048576 characters',
      }),
    ).annotate({
      description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Name of the transactional template version.' }),
  plain_content: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1048576, {
      expected: 'a string of at most 1048576 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('<generated from html_content if left empty>')))
    .annotate({
      description:
        'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
    }),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Subject of the new transactional template version.' }),
  test_data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'transactional_template_version_create' })

export type TransactionalTemplateVersionCreate = Schema.Schema.Type<
  typeof TransactionalTemplateVersionCreateSchema
>

export const TransactionalTemplateVersionOutputSchema = (() => {
  const M0 = Schema.Struct({
    warnings: Schema.optionalKey(Schema.Array(TransactionalTemplateWarningSchema)),
  })
  const M1 = TransactionalTemplateVersionCreateSchema
  const M2 = TransactionalTemplatesVersionOutputLeanSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'transactional_template_version_output' })

export type TransactionalTemplateVersionOutput = Schema.Schema.Type<
  typeof TransactionalTemplateVersionOutputSchema
>

export const UserProfileSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'The street address for this user profile.' }),
  ),
  address2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional second line for the street address of this user profile.',
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city for the user profile.' }),
  ),
  company: Schema.optionalKey(
    Schema.String.annotate({
      description: 'That company that this user profile is associated with.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Th country of this user profile.' }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name of the user.' }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last name of the user.' }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The phone number for the user.' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'The state for this user.' })),
  website: Schema.optionalKey(
    Schema.String.annotate({ description: 'The website associated with this user.' }),
  ),
  zip: Schema.optionalKey(Schema.String.annotate({ description: 'The zip code for this user.' })),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'user_profile' })

export type UserProfile = Schema.Schema.Type<typeof UserProfileSchema>

export const UserScheduledSendStatusSchema = (() => {
  const M0 = MailBatchIdSchema
  const M1 = Schema.Struct({
    status: Schema.Literals(['cancel', 'pause']).annotate({
      description: 'The status of the scheduled send.',
    }),
  }).annotate({ description: 'The status of the scheduled send.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExamples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi', status: 'pause' }],
  })
  .annotate({ identifier: 'user_scheduled_send_status' })

export type UserScheduledSendStatus = Schema.Schema.Type<typeof UserScheduledSendStatusSchema>

export const VerifiedSenderRequestSchemaSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  address2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  from_email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  from_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  nickname: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  reply_to: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  reply_to_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  state: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ),
  ),
  zip: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'verified-sender-request-schema' })

export type VerifiedSenderRequestSchema = Schema.Schema.Type<
  typeof VerifiedSenderRequestSchemaSchema
>

export const VerifiedSenderResponseSchemaSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  address2: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  from_email: Schema.optionalKey(Schema.String),
  from_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  locked: Schema.optionalKey(Schema.Boolean),
  nickname: Schema.optionalKey(Schema.String),
  reply_to: Schema.optionalKey(Schema.String),
  reply_to_name: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  verified: Schema.optionalKey(Schema.Boolean),
  zip: Schema.optionalKey(Schema.String),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'verified-sender-response-schema' })

export type VerifiedSenderResponseSchema = Schema.Schema.Type<
  typeof VerifiedSenderResponseSchemaSchema
>

export const WebhookSchema = Schema.Struct({
  nonce: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'The one time nonce to use when "signature" is "hmac-sha1"' }),
  url: Schema.String.annotate({ description: 'The URL to invoke in the webhook' }),
}).annotate({ identifier: 'webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhooksEventWebhookRequestSchema = Schema.Struct({
  bounce: Schema.Boolean.annotate({
    description: 'Receiving server could not or would not accept message.',
  }),
  click: Schema.Boolean.annotate({
    description:
      'Recipient clicked on a link within the message. You need to enable Click Tracking for getting this type of event.',
  }),
  deferred: Schema.Boolean.annotate({
    description: "Recipient's email server temporarily rejected message.",
  }),
  delivered: Schema.Boolean.annotate({
    description: 'Message has been successfully delivered to the receiving server.',
  }),
  dropped: Schema.Boolean.annotate({
    description:
      'You may see the following drop reasons: Invalid SMTPAPI header, Spam Content (if spam checker app enabled), Unsubscribed Address, Bounced Address, Spam Reporting Address, Invalid, Recipient List over Package Quota',
  }),
  enabled: Schema.Boolean.annotate({ description: 'Indicates if the event webhook is enabled.' }),
  group_resubscribe: Schema.Boolean.annotate({
    description:
      'Recipient resubscribes to specific group by updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  }),
  group_unsubscribe: Schema.Boolean.annotate({
    description:
      'Recipient unsubscribe from specific group, by either direct link or updating preferences. You need to enable Subscription Tracking for getting this type of event.',
  }),
  oauth_client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_token_url field.',
    }),
  ),
  oauth_token_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider. When passing data in this field, you must also include the oauth_client_id field.',
    }),
  ),
  open: Schema.Boolean.annotate({
    description:
      'Recipient has opened the HTML message. You need to enable Open Tracking for getting this type of event.',
  }),
  processed: Schema.Boolean.annotate({
    description: 'Message has been received and is ready to be delivered.',
  }),
  spam_report: Schema.Boolean.annotate({ description: 'Recipient marked a message as spam.' }),
  unsubscribe: Schema.Boolean.annotate({
    description:
      "Recipient clicked on message's subscription management link. You need to enable Subscription Tracking for getting this type of event.",
  }),
  url: Schema.String.annotate({
    description: 'The URL that you want the event webhook to POST to.',
  }),
}).annotate({ identifier: 'webhooks-event-webhook-request' })

export type WebhooksEventWebhookRequest = Schema.Schema.Type<
  typeof WebhooksEventWebhookRequestSchema
>

export const TraitAuthorizationHeaderAuthorizationParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(
      Schema.withDecodingDefaultType(Effect.succeed('Bearer <<YOUR_API_KEY_HERE>>')),
    ),
  ),
)
export const TraitAutomationQueryParamsGroupByParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('step_id'))),
        ),
      ),
    ),
  ),
)
export const TraitAutomationQueryParamsStepIdsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
        ),
      ),
    ),
  ),
)
export const TraitBaseParamsAggregatedByParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['day', 'total']).pipe(Schema.withDecodingDefaultType(Effect.succeed('total'))),
  ),
)
export const TraitBaseParamsEndDateParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
  ),
)
export const TraitBaseParamsStartDateParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
  ),
)
export const TraitBaseParamsTimezoneParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
  ),
)
export const TraitDesignsQueryStringsPageSizeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
  ),
)
export const TraitDesignsQueryStringsPageTokenParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const TraitDesignsQueryStringsSummaryParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    )
      .pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)
export const TraitOnBehalfOfSubuserOnBehalfOfParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(
      Schema.withDecodingDefaultType(
        Effect.succeed(
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      ),
    ),
  ),
)
export const TraitPaginationPageSizeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
  ),
)
export const TraitPaginationPageTokenParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const TraitSinglesendQueryParams2AbPhaseIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['test', 'send'])),
)
export const TraitSinglesendQueryParams2AbVariationIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const TraitSinglesendQueryParams2GroupByParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['ab_variation', 'ab_phase']))),
        ),
      ),
    ),
  ),
)
export const TraitSinglesendQueryParamsGroupByParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['ab_variation', 'ab_phase']))),
        ),
      ),
    ),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetAggregatedByParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['day', 'week', 'month'])),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetEndDateParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetOffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const TraitStatsAdvancedQueryStringsLimitOffsetStartDateParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const TraitStatsAdvancedStatsBaseQueryStringsAggregatedByParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['day', 'week', 'month'])),
)
export const TraitStatsAdvancedStatsBaseQueryStringsEndDateParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const TraitStatsAdvancedStatsBaseQueryStringsStartDateParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const DELETEContactdbListsListIdBodyRequestBody = {
  content: { 'application/json': { schema: { nullable: true } } },
}
export const CreateIntegrationRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(CreateIntegrationRequestSchema)),
    },
  },
}
export const DesignDuplicateInputRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(DesignDuplicateInputSchema)) },
  },
}
export const MonitorRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(MonitorSchema)) } },
}
export const ParseSettingRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ParseSettingSchema)) },
  },
}
export const SegmentWriteV2RequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SegmentWriteV2Schema)) },
  },
}
export const SinglesendRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SinglesendRequestSchema)) },
  },
}
export const SuppressionsRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SuppressionsRequestSchema)) },
  },
}
export const TransactionalTemplateVersionCreateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(TransactionalTemplateVersionCreateSchema)),
    },
  },
}
export const VerifiedSenderRequestSchemaRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(VerifiedSenderRequestSchemaSchema)),
    },
  },
}

export const TraitApiKeysErrors400Response = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
    },
  },
  description: '',
}
export const TraitApiKeysErrors403Response = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
    },
  },
  description: '',
}
export const TraitApiKeysErrors404Response = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
    },
  },
  description: '',
}
export const TraitCancelScheduledSendsErrors400Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            errors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  field: Schema.optionalKey(Schema.String),
                  help: Schema.optionalKey(Schema.Struct({})),
                  message: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            id: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    },
  },
  description: '',
}
export const TraitErrorResponse400Response = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
    },
  },
  description: '',
}
export const TraitErrors400Response = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSegV2Schema)) },
  },
  description: '',
}
export const TraitErrors404Response = { description: '' }
export const TraitErrors500Response = { description: '' }
export const TraitGlobalErrors401Response = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
    },
  },
  description: '',
}
export const TraitGlobalErrors403Response = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
    },
  },
  description: '',
}
export const TraitGlobalErrors404Response = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
    },
  },
  description: '',
}
export const TraitGlobalErrors500Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            errors: Schema.optionalKey(
              Schema.Array(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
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
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
    },
  },
  description: '',
}
export const TraitMailSendErrors413Response = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
    },
  },
  description: '',
}
export const TraitMakoErrorResponse400Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            errors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  error_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The ID associated with the error.' }),
                  ),
                  field: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The field that generated the error.',
                    }),
                  ),
                  message: Schema.String.annotate({ description: 'The error message.' }),
                  parameter: Schema.optionalKey(Schema.String),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            errors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  error_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The ID associated with the error.' }),
                  ),
                  field: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The field that generated the error.',
                    }),
                  ),
                  message: Schema.String.annotate({ description: 'The error message.' }),
                  parameter: Schema.optionalKey(Schema.String),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            errors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  error_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The ID associated with the error.' }),
                  ),
                  field: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The field that generated the error.',
                    }),
                  ),
                  message: Schema.String.annotate({ description: 'The error message.' }),
                  parameter: Schema.optionalKey(Schema.String),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            errors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  error_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The ID associated with the error.' }),
                  ),
                  field: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The field that generated the error.',
                    }),
                  ),
                  message: Schema.String.annotate({ description: 'The error message.' }),
                  parameter: Schema.optionalKey(Schema.String),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            errors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  error_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The ID associated with the error.' }),
                  ),
                  field: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The field that generated the error.',
                    }),
                  ),
                  message: Schema.String.annotate({ description: 'The error message.' }),
                  parameter: Schema.optionalKey(Schema.String),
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
        Schema.toStandardSchemaV1(Schema.Struct({ _metadata: Schema.optionalKey(MetadataSchema) })),
      ),
    },
  },
  description: '',
}
export const TraitSingleSignOnErrorsTrait400Response = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SsoErrorResponseSchema)) },
  },
  description: '',
}
export const TraitSingleSignOnErrorsTrait401Response = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SsoErrorResponseSchema)) },
  },
  description: '',
}
export const TraitSingleSignOnErrorsTrait403Response = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SsoErrorResponseSchema)) },
  },
  description: '',
}
export const TraitSingleSignOnErrorsTrait429Response = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SsoErrorResponseSchema)) },
  },
  description: '',
}
export const TraitSingleSignOnErrorsTrait500Response = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SsoErrorResponseSchema)) },
  },
  description: '',
}
