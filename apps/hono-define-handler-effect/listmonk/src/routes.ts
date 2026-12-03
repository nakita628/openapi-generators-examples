import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const LanguagePackSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        '_.code': Schema.optionalKey(Schema.String),
        '_.name': Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['_.code', '_.name'].includes(key) ||
              Schema.is(Schema.toEncoded(Schema.String))(value),
          ),
        ),
      )
      .annotate({
        description:
          'Translation keys and localized strings. See i18n/en.json for the current keys.',
      }),
  ),
})

export type LanguagePack = Schema.Schema.Type<typeof LanguagePackSchema>

export const ServerConfigSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      messengers: Schema.optionalKey(Schema.Array(Schema.String)),
      langs: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            code: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
      update: Schema.optionalKey(Schema.String),
      needs_restart: Schema.optionalKey(Schema.Boolean),
      version: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type ServerConfig = Schema.Schema.Type<typeof ServerConfigSchema>

export const DashboardChartSchema = Schema.Struct({
  link_clicks: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        date: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  campaign_views: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        date: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type DashboardChart = Schema.Schema.Type<typeof DashboardChartSchema>

export const DashboardCountSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      subscribers: Schema.optionalKey(
        Schema.Struct({
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          blocklisted: Schema.optionalKey(Schema.Struct({})),
          orphans: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      lists: Schema.optionalKey(
        Schema.Struct({
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          private: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          public: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          optin_single: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          optin_double: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      campaigns: Schema.optionalKey(
        Schema.Struct({
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          by_status: Schema.optionalKey(
            Schema.Struct({ draft: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
      messages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export type DashboardCount = Schema.Schema.Type<typeof DashboardCountSchema>

export const SMTPSettingsSchema = Schema.Struct({
  uuid: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  host: Schema.optionalKey(Schema.String),
  hello_hostname: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  auth_protocol: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  email_headers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  max_conns: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  max_msg_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  idle_timeout: Schema.optionalKey(Schema.String),
  wait_timeout: Schema.optionalKey(Schema.String),
  tls_type: Schema.optionalKey(Schema.String),
  tls_skip_verify: Schema.optionalKey(Schema.Boolean),
})

export type SMTPSettings = Schema.Schema.Type<typeof SMTPSettingsSchema>

export const SMTPTestSchema = Schema.Struct({
  uuid: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  host: Schema.optionalKey(Schema.String),
  hello_hostname: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  auth_protocol: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  email_headers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  max_conns: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  max_msg_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  idle_timeout: Schema.optionalKey(Schema.String),
  wait_timeout: Schema.optionalKey(Schema.String),
  tls_type: Schema.optionalKey(Schema.String),
  tls_skip_verify: Schema.optionalKey(Schema.Boolean),
  strEmailHeaders: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
})

export type SMTPTest = Schema.Schema.Type<typeof SMTPTestSchema>

export const MailBoxBouncesSchema = Schema.Struct({
  uuid: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  auth_protocol: Schema.optionalKey(Schema.String),
  return_path: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  tls_enabled: Schema.optionalKey(Schema.Boolean),
  tls_skip_verify: Schema.optionalKey(Schema.Boolean),
  scan_interval: Schema.optionalKey(Schema.String),
})

export type MailBoxBounces = Schema.Schema.Type<typeof MailBoxBouncesSchema>

export const SettingsSchema = Schema.Struct({
  'app.site_name': Schema.optionalKey(Schema.String),
  'app.root_url': Schema.optionalKey(Schema.String),
  'app.logo_url': Schema.optionalKey(Schema.String),
  'app.favicon_url': Schema.optionalKey(Schema.String),
  'app.from_email': Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(100))
      .annotate({
        description:
          'Sender addresses. The first must be a literal email address and is the default for campaigns and system emails.',
      }),
  ),
  'app.notify_emails': Schema.optionalKey(Schema.Array(Schema.String)),
  'app.enable_public_subscription_page': Schema.optionalKey(Schema.Boolean),
  'app.enable_public_subscription_api': Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  'app.enable_public_archive': Schema.optionalKey(Schema.Boolean),
  'app.send_optin_confirmation': Schema.optionalKey(Schema.Boolean),
  'app.check_updates': Schema.optionalKey(Schema.Boolean),
  'app.lang': Schema.optionalKey(Schema.String),
  'app.batch_size': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  'app.concurrency': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  'app.max_send_errors': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  'app.message_rate': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  'app.message_sliding_window': Schema.optionalKey(Schema.Boolean),
  'app.message_sliding_window_duration': Schema.optionalKey(Schema.String),
  'app.message_sliding_window_rate': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  'privacy.individual_tracking': Schema.optionalKey(Schema.Boolean),
  'privacy.unsubscribe_header': Schema.optionalKey(Schema.Boolean),
  'privacy.allow_blocklist': Schema.optionalKey(Schema.Boolean),
  'privacy.allow_preferences': Schema.optionalKey(Schema.Boolean),
  'privacy.allow_export': Schema.optionalKey(Schema.Boolean),
  'privacy.allow_wipe': Schema.optionalKey(Schema.Boolean),
  'privacy.exportable': Schema.optionalKey(Schema.Array(Schema.String)),
  'privacy.domain_blocklist': Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  'upload.max_file_size': Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9007199254740991n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(25000n)))
    .annotate({ description: 'Maximum size of each uploaded file in KB (1024 bytes).' }),
  'upload.provider': Schema.optionalKey(Schema.String),
  'upload.filesystem': Schema.optionalKey(
    Schema.Struct({
      upload_path: Schema.optionalKey(Schema.String),
      upload_uri: Schema.optionalKey(Schema.String),
    }),
  ),
  'upload.s3': Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(Schema.String),
      public_url: Schema.optionalKey(Schema.String),
      aws_access_key_id: Schema.optionalKey(Schema.String),
      aws_secret_access_key: Schema.optionalKey(Schema.String),
      aws_default_region: Schema.optionalKey(Schema.String),
      bucket: Schema.optionalKey(Schema.String),
      bucket_domain: Schema.optionalKey(Schema.String),
      bucket_path: Schema.optionalKey(Schema.String),
      bucket_type: Schema.optionalKey(Schema.String),
      expiry: Schema.optionalKey(Schema.String),
    }),
  ),
  smtp: Schema.optionalKey(Schema.Array(SMTPSettingsSchema)),
  messengers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  'bounce.enabled': Schema.optionalKey(Schema.Boolean),
  'bounce.webhooks_enabled': Schema.optionalKey(Schema.Boolean),
  'bounce.count': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  'bounce.action': Schema.optionalKey(Schema.String),
  'bounce.ses': Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      topic_arns: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  'bounce.azure': Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      shared_secret: Schema.optionalKey(Schema.String),
      shared_secret_header: Schema.optionalKey(Schema.String),
    }),
  ),
  'bounce.sendgrid': Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      key: Schema.optionalKey(Schema.String),
    }),
  ),
  'bounce.forwardemail': Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      key: Schema.optionalKey(Schema.String),
    }),
  ),
  'bounce.postmark': Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      username: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
    }),
  ),
  'bounce.lettermint': Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean),
      key: Schema.optionalKey(Schema.String),
    }),
  ),
  'bounce.mailboxes': Schema.optionalKey(Schema.Array(MailBoxBouncesSchema)),
  'appearance.admin.custom_css': Schema.optionalKey(Schema.String),
  'appearance.admin.custom_js': Schema.optionalKey(Schema.String),
  'appearance.public.custom_css': Schema.optionalKey(Schema.String),
  'appearance.public.custom_js': Schema.optionalKey(Schema.String),
})

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const SubscriberProfileSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uuid: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  attribs: Schema.optionalKey(Schema.Unknown),
  status: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
})

export type SubscriberProfile = Schema.Schema.Type<typeof SubscriberProfileSchema>

export const SubscriptionsSchema = Schema.Struct({
  subscription_status: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
})

export type Subscriptions = Schema.Schema.Type<typeof SubscriptionsSchema>

export const SubscriberDataSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(Schema.Array(SubscriberProfileSchema)),
  subscriptions: Schema.optionalKey(Schema.Array(SubscriptionsSchema)),
  campaign_views: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  link_clicks: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
})

export type SubscriberData = Schema.Schema.Type<typeof SubscriberDataSchema>

export const SubscriberSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  attribs: Schema.optionalKey(Schema.Unknown),
  status: Schema.optionalKey(Schema.String),
  lists: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        subscription_status: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        uuid: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        tags: Schema.optionalKey(Schema.Array(Schema.String)),
        created_at: Schema.optionalKey(Schema.String),
        updated_at: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type Subscriber = Schema.Schema.Type<typeof SubscriberSchema>

export const NewSubscriberSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  lists: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  list_uuids: Schema.optionalKey(Schema.Array(Schema.String)),
  preconfirm_subscriptions: Schema.optionalKey(Schema.Boolean),
  attribs: Schema.optionalKey(Schema.Unknown),
})

export type NewSubscriber = Schema.Schema.Type<typeof NewSubscriberSchema>

export const UpdateSubscriberSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  lists: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  list_uuids: Schema.optionalKey(Schema.Array(Schema.String)),
  preconfirm_subscriptions: Schema.optionalKey(Schema.Boolean),
  attribs: Schema.optionalKey(Schema.Unknown),
})

export type UpdateSubscriber = Schema.Schema.Type<typeof UpdateSubscriberSchema>

export const SubscriberQueryRequestSchema = Schema.Struct({
  query: Schema.optionalKey(Schema.String),
  ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The ids of the subscribers to be modified.',
    }),
  ),
  action: Schema.optionalKey(
    Schema.Literals(['add', 'remove', 'unsubscribe']).annotate({
      description: 'Whether to add, remove, or unsubscribe the users.',
    }),
  ),
  target_list_ids: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ids of the lists to be modified.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['confirmed', 'unconfirmed', 'unsubscribed']).annotate({
      description: 'confirmed, unconfirmed, or unsubscribed status.',
    }),
  ),
})

export type SubscriberQueryRequest = Schema.Schema.Type<typeof SubscriberQueryRequestSchema>

export const BounceSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        type: Schema.optionalKey(Schema.String),
        source: Schema.optionalKey(Schema.String),
        meta: Schema.optionalKey(Schema.Struct({})),
        created_at: Schema.optionalKey(Schema.String),
        email: Schema.optionalKey(Schema.String),
        subscriber_uuid: Schema.optionalKey(Schema.String),
        subscriber_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        campaign: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
        campaign_uuid: Schema.optionalKey(Schema.String),
        total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
})

export type Bounce = Schema.Schema.Type<typeof BounceSchema>

export const ListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  optin: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  subscriber_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(Schema.String),
})

export type List = Schema.Schema.Type<typeof ListSchema>

export const NewListSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['public', 'private'])),
  optin: Schema.optionalKey(Schema.Literals(['single', 'double'])),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  description: Schema.optionalKey(Schema.String),
})

export type NewList = Schema.Schema.Type<typeof NewListSchema>

export const ImportStatusSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      imported: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type ImportStatus = Schema.Schema.Type<typeof ImportStatusSchema>

export const CampaignSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  CampaignID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lists: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        name: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  started_at: Schema.optionalKey(Schema.String),
  to_send: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uuid: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['regular', 'optin'])),
  name: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(Schema.String),
  from_email: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
  send_at: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  content_type: Schema.optionalKey(Schema.Literals(['richtext', 'html', 'markdown', 'plain'])),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  template_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  messenger: Schema.optionalKey(Schema.String),
})

export type Campaign = Schema.Schema.Type<typeof CampaignSchema>

export const CampaignContentRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  CampaignID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lists: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        name: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  started_at: Schema.optionalKey(Schema.String),
  to_send: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uuid: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['regular', 'optin'])),
  name: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(Schema.String),
  from_email: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
  send_at: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  content_type: Schema.optionalKey(Schema.Literals(['richtext', 'html', 'markdown', 'plain'])),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  template_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  messenger: Schema.optionalKey(Schema.String),
  from: Schema.optionalKey(Schema.String),
  to: Schema.optionalKey(Schema.String),
})

export type CampaignContentRequest = Schema.Schema.Type<typeof CampaignContentRequestSchema>

export const CampaignRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(Schema.String),
  lists: Schema.optionalKey(Schema.Array(Schema.Number)),
  from_email: Schema.optionalKey(Schema.String),
  content_type: Schema.optionalKey(Schema.String),
  messenger: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  send_later: Schema.optionalKey(Schema.Boolean),
  send_at: Schema.optionalKey(
    Schema.Struct({
      headers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      template_id: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export type CampaignRequest = Schema.Schema.Type<typeof CampaignRequestSchema>

export const CampaignUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(Schema.String),
  lists: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  from_email: Schema.optionalKey(Schema.String),
  messenger: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  send_later: Schema.optionalKey(Schema.Boolean),
  send_at: Schema.optionalKey(Schema.Struct({})),
  headers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  template_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  content_type: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
  altbody: Schema.optionalKey(Schema.String),
  archive: Schema.optionalKey(Schema.Boolean),
  archive_template_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  archive_meta: Schema.optionalKey(Schema.Struct({})),
})

export type CampaignUpdate = Schema.Schema.Type<typeof CampaignUpdateSchema>

export const CampaignStatsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(Schema.String),
  to_send: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  net_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type CampaignStats = Schema.Schema.Type<typeof CampaignStatsSchema>

export const CampaignAnalyticsCountSchema = Schema.Struct({
  campaign_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type CampaignAnalyticsCount = Schema.Schema.Type<typeof CampaignAnalyticsCountSchema>

export const MediaFileObjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uuid: Schema.optionalKey(Schema.String),
  filename: Schema.optionalKey(Schema.String),
  content_type: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  thumb_url: Schema.optionalKey(Schema.String),
  thumb_uri: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(Schema.Struct({})),
  url: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
})

export type MediaFileObject = Schema.Schema.Type<typeof MediaFileObjectSchema>

export const TemplateSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
  body_source: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  is_default: Schema.optionalKey(Schema.Boolean),
})

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const NewTemplateSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the template' }),
  type: Schema.Literals(['campaign', 'campaign_visual', 'tx']).annotate({
    description: 'Type of the template',
  }),
  subject: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subject line for the template (only for tx)' }),
  ),
  body_source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON source for the email-builder template (only for campaign_visual)',
    }),
  ),
  body: Schema.String.annotate({ description: 'HTML body of the template' }),
})

export type NewTemplate = Schema.Schema.Type<typeof NewTemplateSchema>

export const UpdateTemplateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the template' })),
  type: Schema.optionalKey(
    Schema.Literals(['campaign', 'campaign_visual', 'tx']).annotate({
      description: 'Type of the template',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subject line for the template (only for tx)' }),
  ),
  body_source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON source for the email-builder template (only for campaign_visual)',
    }),
  ),
  body: Schema.optionalKey(Schema.String.annotate({ description: 'HTML body of the template' })),
})

export type UpdateTemplate = Schema.Schema.Type<typeof UpdateTemplateSchema>

export const TransactionalMessageSchema = Schema.Struct({
  subscriber_email: Schema.optionalKey(Schema.String),
  subscriber_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  template_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  from_email: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Struct({})),
  headers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  messenger: Schema.optionalKey(Schema.String),
  content_type: Schema.optionalKey(Schema.String),
})

export type TransactionalMessage = Schema.Schema.Type<typeof TransactionalMessageSchema>

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const getConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ServerConfigSchema) }),
  ),
})

export const getLangLangHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(LanguagePackSchema) }),
  ),
})

export const getDashboardChartsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(DashboardChartSchema) }),
  ),
})

export const getDashboardCountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(DashboardCountSchema) }),
  ),
})

export const getSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SettingsSchema) })),
})

export const putSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SettingsSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const postSettingsSmtpTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SMTPTestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const postAdminReloadHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const getLogsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export const getSubscribersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.Union([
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
            .check(Schema.isInt())
            .annotate({ description: 'Number of items to return per page' }),
          Schema.Literal('all').annotate({ description: 'Return all results without pagination' }),
        ]),
      ),
      query: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(Schema.Literals(['name', 'status', 'created_at', 'updated_at'])),
      order: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
      subscription_status: Schema.optionalKey(Schema.String),
      list_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          results: Schema.optionalKey(Schema.Array(SubscriberSchema)),
          query: Schema.optionalKey(Schema.String),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
})

export const postSubscribersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewSubscriberSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SubscriberSchema) }),
  ),
})

export const deleteSubscribersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const getSubscribersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SubscriberSchema) }),
  ),
})

export const putSubscribersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSubscriberSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SubscriberSchema) }),
  ),
})

export const deleteSubscribersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const putSubscribersListsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriberQueryRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const putSubscribersListsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriberQueryRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const putSubscribersBlocklistHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriberQueryRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const putSubscribersIdBlocklistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriberQueryRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const getSubscribersIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriberDataSchema),
})

export const getSubscribersIdBouncesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(BounceSchema)) }),
  ),
})

export const deleteSubscribersIdBouncesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const postSubscribersIdOptinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const postSubscribersQueryDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriberQueryRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const putSubscribersQueryBlocklistHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriberQueryRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const putSubscribersQueryListsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriberQueryRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const getBouncesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaign_id: Schema.optionalKey(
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
      page: Schema.optionalKey(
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
      per_page: Schema.optionalKey(
        Schema.Union([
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
            .check(Schema.isInt())
            .annotate({ description: 'Number of items to return per page' }),
          Schema.Literal('all').annotate({ description: 'Return all results without pagination' }),
        ]),
      ),
      source: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(
        Schema.Literals(['email', 'campaign_name', 'source', 'created_at']),
      ),
      order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          results: Schema.optionalKey(Schema.Array(BounceSchema)),
          query: Schema.optionalKey(Schema.String),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
})

export const deleteBouncesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      all: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const getBouncesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BounceSchema) })),
})

export const deleteBouncesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const getListsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
      per_page: Schema.optionalKey(
        Schema.Union([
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
            .check(Schema.isInt())
            .annotate({ description: 'Number of items to return per page' }),
          Schema.Literal('all').annotate({ description: 'Return all results without pagination' }),
        ]),
      ),
      query: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(Schema.Literals(['name', 'status', 'created_at', 'updated_at'])),
      order: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
      minimal: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      tag: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          results: Schema.optionalKey(Schema.Array(ListSchema)),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
})

export const postListsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewListSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ListSchema) })),
})

export const getListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ListSchema) })),
})

export const putListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ListSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ListSchema) })),
})

export const deleteListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const getImportSubscribersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ImportStatusSchema) }),
  ),
})

export const postImportSubscribersHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      params: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'JSON string containing import parameters for more detail https://listmonk.app/docs/apis/import/#params-json-string',
          jsonSchemaExamples: [
            '{"mode":"subscribe", "subscription_status":"confirmed", "delim":",", "lists":[1, 2], "overwrite": true}',
          ],
        }),
      ),
      file: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'File for upload.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ImportStatusSchema) }),
  ),
})

export const deleteImportSubscribersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ImportStatusSchema) }),
  ),
})

export const getImportSubscribersLogsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.String) })),
})

export const getCampaignsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['scheduled', 'running', 'paused', 'cancelled'])),
          ),
        ),
      ),
      no_body: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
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
      per_page: Schema.optionalKey(
        Schema.Union([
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
            .check(Schema.isInt())
            .annotate({ description: 'Number of items to return per page' }),
          Schema.Literal('all').annotate({ description: 'Return all results without pagination' }),
        ]),
      ),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
      order_by: Schema.optionalKey(Schema.Literals(['name', 'status', 'created_at', 'updated_at'])),
      query: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          results: Schema.optionalKey(Schema.Array(CampaignSchema)),
          query: Schema.optionalKey(Schema.String),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
})

export const postCampaignsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CampaignRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CampaignUpdateSchema) }),
  ),
})

export const getCampaignsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      no_body: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CampaignSchema) })),
})

export const putCampaignsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(CampaignRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CampaignUpdateSchema) }),
  ),
})

export const deleteCampaignsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const getCampaignsRunningStatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaign_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(CampaignStatsSchema)) }),
  ),
})

export const getCampaignsAnalyticsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.Literals(['links', 'views', 'clicks', 'bounces']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      to: Schema.String,
      id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(CampaignAnalyticsCountSchema)) }),
  ),
})

export const getCampaignsIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const postCampaignsIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_id: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'template id' }),
      ),
      content_type: Schema.optionalKey(Schema.String.annotate({ description: 'content type' })),
      body: Schema.optionalKey(Schema.String.annotate({ description: 'template body' })),
    }),
  ),
})

export const postCampaignsIdTextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_id: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'template id' }),
      ),
      content_type: Schema.optionalKey(Schema.String.annotate({ description: 'content type' })),
      body: Schema.optionalKey(Schema.String.annotate({ description: 'campaign body' })),
    }),
  ),
})

export const putCampaignsIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['scheduled', 'running', 'paused', 'cancelled'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CampaignSchema) })),
})

export const putCampaignsIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      archive: Schema.optionalKey(Schema.Boolean),
      archive_template_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      archive_meta: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const postCampaignsIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(CampaignContentRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.String) })),
})

export const postCampaignsIdTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_id: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'template id' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CampaignRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const getMediaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(MediaFileObjectSchema)) }),
  ),
})

export const postMediaHandler = defineHandler({
  form: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(MediaFileObjectSchema) }),
  ),
})

export const getMediaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(MediaFileObjectSchema) }),
  ),
})

export const deleteMediaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const getTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      no_body: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TemplateSchema)) }),
  ),
})

export const postTemplatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewTemplateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TemplateSchema) })),
})

export const getTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      no_body: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TemplateSchema) })),
})

export const putTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTemplateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TemplateSchema) })),
})

export const deleteTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const postTemplatesPreviewHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_type: Schema.optionalKey(
        Schema.String.annotate({ description: 'type of template' }),
      ),
      body: Schema.optionalKey(Schema.String.annotate({ description: 'template body' })),
    }),
  ),
})

export const getTemplatesIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_type: Schema.optionalKey(
        Schema.String.annotate({ description: 'type of template' }),
      ),
      body: Schema.optionalKey(Schema.String.annotate({ description: 'template body' })),
    }),
  ),
})

export const putTemplatesIdDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateSchema),
})

export const postTxHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TransactionalMessageSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const deleteMaintenanceSubscribersTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({ count: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
})

export const deleteMaintenanceAnalyticsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      before_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })),
})

export const deleteMaintenanceSubscriptionsUnconfirmedHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      before_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({ count: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    }),
  ),
})

export const getPublicListsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        uuid: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const postPublicSubscriptionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      list_uuids: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ has_optin: Schema.optionalKey(Schema.Boolean) }),
  ),
})
