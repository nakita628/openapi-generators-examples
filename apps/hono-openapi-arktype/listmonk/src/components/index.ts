import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const LanguagePackSchema = type({
  'data?': type({ '_.code?': 'string', '_.name?': 'string' })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['_.code', '_.name'].includes(key) || type('string').allows(value),
      ),
    )
    .describe('Translation keys and localized strings. See i18n/en.json for the current keys.'),
}).configure({ ref: 'LanguagePack' })

export type LanguagePack = typeof LanguagePackSchema.infer

export const ServerConfigSchema = type({
  'data?': type({
    'messengers?': 'string[]',
    'langs?': type(type({ 'code?': 'string', 'name?': 'string' })).array(),
    'lang?': 'string',
    'update?': 'string',
    'needs_restart?': 'boolean',
    'version?': 'string',
  }),
}).configure({ ref: 'ServerConfig' })

export type ServerConfig = typeof ServerConfigSchema.infer

export const DashboardChartSchema = type({
  'link_clicks?': type(type({ 'count?': 'number.integer', 'date?': 'string' })).array(),
  'campaign_views?': type(type({ 'count?': 'number.integer', 'date?': 'string' })).array(),
}).configure({ ref: 'DashboardChart' })

export type DashboardChart = typeof DashboardChartSchema.infer

export const DashboardCountSchema = type({
  'data?': type({
    'subscribers?': type({
      'total?': 'number.integer',
      'blocklisted?': type({}),
      'orphans?': 'number.integer',
    }),
    'lists?': type({
      'total?': 'number.integer',
      'private?': 'number.integer',
      'public?': 'number.integer',
      'optin_single?': 'number.integer',
      'optin_double?': 'number.integer',
    }),
    'campaigns?': type({
      'total?': 'number.integer',
      'by_status?': type({ 'draft?': 'number.integer' }),
    }),
    'messages?': 'number.integer',
  }),
}).configure({ ref: 'DashboardCount' })

export type DashboardCount = typeof DashboardCountSchema.infer

export const SMTPSettingsSchema = type({
  'uuid?': 'string',
  'enabled?': 'boolean',
  'host?': 'string',
  'hello_hostname?': 'string',
  'port?': 'number.integer',
  'auth_protocol?': 'string',
  'username?': 'string',
  'email_headers?': type(type({})).array(),
  'max_conns?': 'number.integer',
  'max_msg_retries?': 'number.integer',
  'idle_timeout?': 'string',
  'wait_timeout?': 'string',
  'tls_type?': 'string',
  'tls_skip_verify?': 'boolean',
}).configure({ ref: 'SMTPSettings' })

export type SMTPSettings = typeof SMTPSettingsSchema.infer

export const SMTPTestSchema = type({
  'uuid?': 'string',
  'enabled?': 'boolean',
  'host?': 'string',
  'hello_hostname?': 'string',
  'port?': 'number.integer',
  'auth_protocol?': 'string',
  'username?': 'string',
  'email_headers?': type(type({})).array(),
  'max_conns?': 'number.integer',
  'max_msg_retries?': 'number.integer',
  'idle_timeout?': 'string',
  'wait_timeout?': 'string',
  'tls_type?': 'string',
  'tls_skip_verify?': 'boolean',
  'strEmailHeaders?': 'string',
  'password?': 'string',
  'email?': 'string',
}).configure({ ref: 'SMTPTest' })

export type SMTPTest = typeof SMTPTestSchema.infer

export const MailBoxBouncesSchema = type({
  'uuid?': 'string',
  'enabled?': 'boolean',
  'type?': 'string',
  'host?': 'string',
  'port?': 'number.integer',
  'auth_protocol?': 'string',
  'return_path?': 'string',
  'username?': 'string',
  'tls_enabled?': 'boolean',
  'tls_skip_verify?': 'boolean',
  'scan_interval?': 'string',
}).configure({ ref: 'MailBoxBounces' })

export type MailBoxBounces = typeof MailBoxBouncesSchema.infer

export const SettingsSchema = type({
  'app.site_name?': 'string',
  'app.root_url?': 'string',
  'app.logo_url?': 'string',
  'app.favicon_url?': 'string',
  'app.from_email?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'Sender addresses. The first must be a literal email address and is the default for campaigns and system emails.',
    ),
  'app.notify_emails?': 'string[]',
  'app.enable_public_subscription_page?': 'boolean',
  'app.enable_public_subscription_api?': 'boolean',
  'app.enable_public_archive?': 'boolean',
  'app.send_optin_confirmation?': 'boolean',
  'app.check_updates?': 'boolean',
  'app.lang?': 'string',
  'app.batch_size?': 'number.integer',
  'app.concurrency?': 'number.integer',
  'app.max_send_errors?': 'number.integer',
  'app.message_rate?': 'number.integer',
  'app.message_sliding_window?': 'boolean',
  'app.message_sliding_window_duration?': 'string',
  'app.message_sliding_window_rate?': 'number.integer',
  'privacy.individual_tracking?': 'boolean',
  'privacy.unsubscribe_header?': 'boolean',
  'privacy.allow_blocklist?': 'boolean',
  'privacy.allow_preferences?': 'boolean',
  'privacy.allow_export?': 'boolean',
  'privacy.allow_wipe?': 'boolean',
  'privacy.exportable?': 'string[]',
  'privacy.domain_blocklist?': type(type({})).array(),
  'upload.max_file_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991'))
    .describe('Maximum size of each uploaded file in KB (1024 bytes).'),
  'upload.provider?': 'string',
  'upload.filesystem?': type({ 'upload_path?': 'string', 'upload_uri?': 'string' }),
  'upload.s3?': type({
    'url?': 'string',
    'public_url?': 'string',
    'aws_access_key_id?': 'string',
    'aws_secret_access_key?': 'string',
    'aws_default_region?': 'string',
    'bucket?': 'string',
    'bucket_domain?': 'string',
    'bucket_path?': 'string',
    'bucket_type?': 'string',
    'expiry?': 'string',
  }),
  'smtp?': type(SMTPSettingsSchema).array(),
  'messengers?': type(type({})).array(),
  'bounce.enabled?': 'boolean',
  'bounce.webhooks_enabled?': 'boolean',
  'bounce.count?': 'number.integer',
  'bounce.action?': 'string',
  'bounce.ses?': type({ 'enabled?': 'boolean', 'topic_arns?': 'string[]' }),
  'bounce.azure?': type({
    'enabled?': 'boolean',
    'shared_secret?': 'string',
    'shared_secret_header?': 'string',
  }),
  'bounce.sendgrid?': type({ 'enabled?': 'boolean', 'key?': 'string' }),
  'bounce.forwardemail?': type({ 'enabled?': 'boolean', 'key?': 'string' }),
  'bounce.postmark?': type({ 'enabled?': 'boolean', 'username?': 'string', 'password?': 'string' }),
  'bounce.lettermint?': type({ 'enabled?': 'boolean', 'key?': 'string' }),
  'bounce.mailboxes?': type(MailBoxBouncesSchema).array(),
  'appearance.admin.custom_css?': 'string',
  'appearance.admin.custom_js?': 'string',
  'appearance.public.custom_css?': 'string',
  'appearance.public.custom_js?': 'string',
}).configure({ ref: 'Settings' })

export type Settings = typeof SettingsSchema.infer

export const SubscriberProfileSchema = type({
  'id?': 'number.integer',
  'uuid?': 'string',
  'email?': 'string',
  'name?': 'string',
  'attribs?': 'unknown',
  'status?': 'string',
  'created_at?': 'string',
  'updated_at?': 'string',
}).configure({ ref: 'SubscriberProfile' })

export type SubscriberProfile = typeof SubscriberProfileSchema.infer

export const SubscriptionsSchema = type({
  'subscription_status?': 'string',
  'name?': 'string',
  'type?': 'string',
  'created_at?': 'string',
}).configure({ ref: 'Subscriptions' })

export type Subscriptions = typeof SubscriptionsSchema.infer

export const SubscriberDataSchema = type({
  'email?': 'string',
  'profile?': type(SubscriberProfileSchema).array(),
  'subscriptions?': type(SubscriptionsSchema).array(),
  'campaign_views?': type(type({})).array(),
  'link_clicks?': type(type({})).array(),
}).configure({ ref: 'SubscriberData' })

export type SubscriberData = typeof SubscriberDataSchema.infer

export const SubscriberSchema = type({
  'id?': 'number.integer',
  'created_at?': 'string',
  'updated_at?': 'string',
  'uuid?': 'string',
  'email?': 'string',
  'name?': 'string',
  'attribs?': 'unknown',
  'status?': 'string',
  'lists?': type(
    type({
      'subscription_status?': 'string',
      'id?': 'number.integer',
      'uuid?': 'string',
      'name?': 'string',
      'type?': 'string',
      'tags?': 'string[]',
      'created_at?': 'string',
      'updated_at?': 'string',
    }),
  ).array(),
}).configure({ ref: 'Subscriber' })

export type Subscriber = typeof SubscriberSchema.infer

export const NewSubscriberSchema = type({
  'email?': 'string',
  'name?': 'string',
  'status?': 'string',
  'lists?': 'number.integer[]',
  'list_uuids?': 'string[]',
  'preconfirm_subscriptions?': 'boolean',
  'attribs?': 'unknown',
}).configure({ ref: 'NewSubscriber' })

export type NewSubscriber = typeof NewSubscriberSchema.infer

export const UpdateSubscriberSchema = type({
  'email?': 'string',
  'name?': 'string',
  'status?': 'string',
  'lists?': 'number.integer[]',
  'list_uuids?': 'string[]',
  'preconfirm_subscriptions?': 'boolean',
  'attribs?': 'unknown',
}).configure({ ref: 'UpdateSubscriber' })

export type UpdateSubscriber = typeof UpdateSubscriberSchema.infer

export const SubscriberQueryRequestSchema = type({
  'query?': 'string',
  'ids?': type('number.integer[]').describe('The ids of the subscribers to be modified.'),
  'action?': type("'add' | 'remove' | 'unsubscribe'").describe(
    'Whether to add, remove, or unsubscribe the users.',
  ),
  'target_list_ids?': type('number.integer').describe('The ids of the lists to be modified.'),
  'status?': type("'confirmed' | 'unconfirmed' | 'unsubscribed'").describe(
    'confirmed, unconfirmed, or unsubscribed status.',
  ),
}).configure({ ref: 'SubscriberQueryRequest' })

export type SubscriberQueryRequest = typeof SubscriberQueryRequestSchema.infer

export const BounceSchema = type({
  'results?': type(
    type({
      'id?': 'number.integer',
      'type?': 'string',
      'source?': 'string',
      'meta?': type({}),
      'created_at?': 'string',
      'email?': 'string',
      'subscriber_uuid?': 'string',
      'subscriber_id?': 'number.integer',
      'campaign?': type({ 'id?': 'number.integer', 'name?': 'string' }),
      'campaign_uuid?': 'string',
      'total?': 'number.integer',
    }),
  ).array(),
}).configure({ ref: 'Bounce' })

export type Bounce = typeof BounceSchema.infer

export const ListSchema = type({
  'id?': 'number.integer',
  'created_at?': 'string',
  'updated_at?': 'string',
  'uuid?': 'string',
  'name?': 'string',
  'type?': 'string',
  'optin?': 'string',
  'tags?': 'string[]',
  'subscriber_count?': 'number.integer',
  'description?': 'string',
}).configure({ ref: 'List' })

export type List = typeof ListSchema.infer

export const NewListSchema = type({
  'name?': 'string',
  'type?': "'public' | 'private'",
  'optin?': "'single' | 'double'",
  'tags?': 'string[]',
  'description?': 'string',
}).configure({ ref: 'NewList' })

export type NewList = typeof NewListSchema.infer

export const ImportStatusSchema = type({
  'data?': type({
    'name?': 'string',
    'total?': 'number.integer',
    'imported?': 'number.integer',
    'status?': 'string',
  }),
}).configure({ ref: 'ImportStatus' })

export type ImportStatus = typeof ImportStatusSchema.infer

export const CampaignSchema = type({
  'id?': 'number.integer',
  'created_at?': 'string',
  'updated_at?': 'string',
  'CampaignID?': 'number.integer',
  'views?': 'number.integer',
  'clicks?': 'number.integer',
  'lists?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
  'started_at?': 'string',
  'to_send?': 'number.integer',
  'sent?': 'number.integer',
  'uuid?': 'string',
  'type?': "'regular' | 'optin'",
  'name?': 'string',
  'subject?': 'string',
  'from_email?': 'string',
  'body?': 'string',
  'send_at?': 'string',
  'status?': 'string',
  'content_type?': "'richtext' | 'html' | 'markdown' | 'plain'",
  'tags?': 'string[]',
  'template_id?': 'number.integer',
  'messenger?': 'string',
}).configure({ ref: 'Campaign' })

export type Campaign = typeof CampaignSchema.infer

export const CampaignContentRequestSchema = type({
  'id?': 'number.integer',
  'created_at?': 'string',
  'updated_at?': 'string',
  'CampaignID?': 'number.integer',
  'views?': 'number.integer',
  'clicks?': 'number.integer',
  'lists?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
  'started_at?': 'string',
  'to_send?': 'number.integer',
  'sent?': 'number.integer',
  'uuid?': 'string',
  'type?': "'regular' | 'optin'",
  'name?': 'string',
  'subject?': 'string',
  'from_email?': 'string',
  'body?': 'string',
  'send_at?': 'string',
  'status?': 'string',
  'content_type?': "'richtext' | 'html' | 'markdown' | 'plain'",
  'tags?': 'string[]',
  'template_id?': 'number.integer',
  'messenger?': 'string',
  'from?': 'string',
  'to?': 'string',
}).configure({ ref: 'CampaignContentRequest' })

export type CampaignContentRequest = typeof CampaignContentRequestSchema.infer

export const CampaignRequestSchema = type({
  'name?': 'string',
  'subject?': 'string',
  'lists?': 'number[]',
  'from_email?': 'string',
  'content_type?': 'string',
  'messenger?': 'string',
  'type?': 'string',
  'tags?': 'string[]',
  'send_later?': 'boolean',
  'send_at?': type({ 'headers?': type(type({})).array(), 'template_id?': 'number' }),
}).configure({ ref: 'CampaignRequest' })

export type CampaignRequest = typeof CampaignRequestSchema.infer

export const CampaignUpdateSchema = type({
  'name?': 'string',
  'subject?': 'string',
  'lists?': 'number.integer[]',
  'from_email?': 'string',
  'messenger?': 'string',
  'type?': 'string',
  'tags?': 'string[]',
  'send_later?': 'boolean',
  'send_at?': type({}),
  'headers?': type(type({})).array(),
  'template_id?': 'number.integer',
  'content_type?': 'string',
  'body?': 'string',
  'altbody?': 'string',
  'archive?': 'boolean',
  'archive_template_id?': 'number.integer',
  'archive_meta?': type({}),
}).configure({ ref: 'CampaignUpdate' })

export type CampaignUpdate = typeof CampaignUpdateSchema.infer

export const CampaignStatsSchema = type({
  'id?': 'number.integer',
  'status?': 'string',
  'to_send?': 'number.integer',
  'sent?': 'number.integer',
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'rate?': 'number.integer',
  'net_rate?': 'number.integer',
}).configure({ ref: 'CampaignStats' })

export type CampaignStats = typeof CampaignStatsSchema.infer

export const CampaignAnalyticsCountSchema = type({
  'campaign_id?': 'number.integer',
  'count?': 'number.integer',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'CampaignAnalyticsCount' })

export type CampaignAnalyticsCount = typeof CampaignAnalyticsCountSchema.infer

export const MediaFileObjectSchema = type({
  'id?': 'number.integer',
  'uuid?': 'string',
  'filename?': 'string',
  'content_type?': 'string',
  'created_at?': 'string',
  'thumb_url?': 'string',
  'thumb_uri?': 'string',
  'provider?': 'string',
  'meta?': type({}),
  'url?': 'string',
  'uri?': 'string',
}).configure({ ref: 'MediaFileObject' })

export type MediaFileObject = typeof MediaFileObjectSchema.infer

export const TemplateSchema = type({
  'id?': 'number.integer',
  'created_at?': 'string',
  'updated_at?': 'string',
  'name?': 'string',
  'body?': 'string',
  'body_source?': 'string',
  'subject?': 'string',
  'type?': 'string',
  'is_default?': 'boolean',
}).configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const NewTemplateSchema = type({
  name: type('string').describe('Name of the template'),
  type: type("'campaign' | 'campaign_visual' | 'tx'").describe('Type of the template'),
  'subject?': type('string').describe('Subject line for the template (only for tx)'),
  'body_source?': type('string').describe(
    'JSON source for the email-builder template (only for campaign_visual)',
  ),
  body: type('string').describe('HTML body of the template'),
}).configure({ ref: 'NewTemplate' })

export type NewTemplate = typeof NewTemplateSchema.infer

export const UpdateTemplateSchema = type({
  'name?': type('string').describe('Name of the template'),
  'type?': type("'campaign' | 'campaign_visual' | 'tx'").describe('Type of the template'),
  'subject?': type('string').describe('Subject line for the template (only for tx)'),
  'body_source?': type('string').describe(
    'JSON source for the email-builder template (only for campaign_visual)',
  ),
  'body?': type('string').describe('HTML body of the template'),
}).configure({ ref: 'UpdateTemplate' })

export type UpdateTemplate = typeof UpdateTemplateSchema.infer

export const TransactionalMessageSchema = type({
  'subscriber_email?': 'string',
  'subscriber_id?': 'number.integer',
  'template_id?': 'number.integer',
  'from_email?': 'string',
  'data?': type({}),
  'headers?': type(type({})).array(),
  'messenger?': 'string',
  'content_type?': 'string',
}).configure({ ref: 'TransactionalMessage' })

export type TransactionalMessage = typeof TransactionalMessageSchema.infer
