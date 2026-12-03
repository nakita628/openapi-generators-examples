import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LanguagePackSchema = type({
  'data?': type({ '_.code?': 'string', '_.name?': 'string' })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['_.code', '_.name'].includes(key) || type('string').allows(value),
      ),
    )
    .describe('Translation keys and localized strings. See i18n/en.json for the current keys.'),
})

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
})

export type ServerConfig = typeof ServerConfigSchema.infer

export const DashboardChartSchema = type({
  'link_clicks?': type(type({ 'count?': 'number.integer', 'date?': 'string' })).array(),
  'campaign_views?': type(type({ 'count?': 'number.integer', 'date?': 'string' })).array(),
})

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
})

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
})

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
})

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
})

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
})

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
})

export type SubscriberProfile = typeof SubscriberProfileSchema.infer

export const SubscriptionsSchema = type({
  'subscription_status?': 'string',
  'name?': 'string',
  'type?': 'string',
  'created_at?': 'string',
})

export type Subscriptions = typeof SubscriptionsSchema.infer

export const SubscriberDataSchema = type({
  'email?': 'string',
  'profile?': type(SubscriberProfileSchema).array(),
  'subscriptions?': type(SubscriptionsSchema).array(),
  'campaign_views?': type(type({})).array(),
  'link_clicks?': type(type({})).array(),
})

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
})

export type Subscriber = typeof SubscriberSchema.infer

export const NewSubscriberSchema = type({
  'email?': 'string',
  'name?': 'string',
  'status?': 'string',
  'lists?': 'number.integer[]',
  'list_uuids?': 'string[]',
  'preconfirm_subscriptions?': 'boolean',
  'attribs?': 'unknown',
})

export type NewSubscriber = typeof NewSubscriberSchema.infer

export const UpdateSubscriberSchema = type({
  'email?': 'string',
  'name?': 'string',
  'status?': 'string',
  'lists?': 'number.integer[]',
  'list_uuids?': 'string[]',
  'preconfirm_subscriptions?': 'boolean',
  'attribs?': 'unknown',
})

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
})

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
})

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
})

export type List = typeof ListSchema.infer

export const NewListSchema = type({
  'name?': 'string',
  'type?': "'public' | 'private'",
  'optin?': "'single' | 'double'",
  'tags?': 'string[]',
  'description?': 'string',
})

export type NewList = typeof NewListSchema.infer

export const ImportStatusSchema = type({
  'data?': type({
    'name?': 'string',
    'total?': 'number.integer',
    'imported?': 'number.integer',
    'status?': 'string',
  }),
})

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
})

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
})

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
})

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
})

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
})

export type CampaignStats = typeof CampaignStatsSchema.infer

export const CampaignAnalyticsCountSchema = type({
  'campaign_id?': 'number.integer',
  'count?': 'number.integer',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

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
})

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
})

export type Template = typeof TemplateSchema.infer

export const NewTemplateSchema = type({
  name: type('string').describe('Name of the template'),
  type: type("'campaign' | 'campaign_visual' | 'tx'").describe('Type of the template'),
  'subject?': type('string').describe('Subject line for the template (only for tx)'),
  'body_source?': type('string').describe(
    'JSON source for the email-builder template (only for campaign_visual)',
  ),
  body: type('string').describe('HTML body of the template'),
})

export type NewTemplate = typeof NewTemplateSchema.infer

export const UpdateTemplateSchema = type({
  'name?': type('string').describe('Name of the template'),
  'type?': type("'campaign' | 'campaign_visual' | 'tx'").describe('Type of the template'),
  'subject?': type('string').describe('Subject line for the template (only for tx)'),
  'body_source?': type('string').describe(
    'JSON source for the email-builder template (only for campaign_visual)',
  ),
  'body?': type('string').describe('HTML body of the template'),
})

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
})

export type TransactionalMessage = typeof TransactionalMessageSchema.infer

export const getHealthHandler = defineHandler({
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const getConfigHandler = defineHandler({
  response: { '~standard': type({ 'data?': ServerConfigSchema })['~standard'] },
})

export const getLangLangHandler = defineHandler({
  param: { '~standard': type({ lang: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': LanguagePackSchema })['~standard'] },
})

export const getDashboardChartsHandler = defineHandler({
  response: { '~standard': type({ 'data?': DashboardChartSchema })['~standard'] },
})

export const getDashboardCountsHandler = defineHandler({
  response: { '~standard': type({ 'data?': DashboardCountSchema })['~standard'] },
})

export const getSettingsHandler = defineHandler({
  response: { '~standard': type({ 'data?': SettingsSchema })['~standard'] },
})

export const putSettingsHandler = defineHandler({
  json: { '~standard': SettingsSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const postSettingsSmtpTestHandler = defineHandler({
  json: { '~standard': SMTPTestSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const postAdminReloadHandler = defineHandler({
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const getLogsHandler = defineHandler({
  response: { '~standard': type({ 'data?': 'string[]' })['~standard'] },
})

export const getSubscribersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of items to return per page'),
          type("'all'").describe('Return all results without pagination'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'query?': 'string',
      'order_by?': "'name' | 'status' | 'created_at' | 'updated_at'",
      'order?': "'ASC' | 'DESC'",
      'subscription_status?': 'string',
      'list_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'results?': type(SubscriberSchema).array(),
        'query?': 'string',
        'total?': 'number.integer',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
      }),
    })['~standard'],
  },
})

export const postSubscribersHandler = defineHandler({
  json: { '~standard': NewSubscriberSchema['~standard'] },
  response: { '~standard': type({ 'data?': SubscriberSchema })['~standard'] },
})

export const deleteSubscribersHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const getSubscribersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': SubscriberSchema })['~standard'] },
})

export const putSubscribersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': UpdateSubscriberSchema['~standard'] },
  response: { '~standard': type({ 'data?': SubscriberSchema })['~standard'] },
})

export const deleteSubscribersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const putSubscribersListsHandler = defineHandler({
  json: { '~standard': SubscriberQueryRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const putSubscribersListsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': SubscriberQueryRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const putSubscribersBlocklistHandler = defineHandler({
  json: { '~standard': SubscriberQueryRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const putSubscribersIdBlocklistHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': SubscriberQueryRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const getSubscribersIdExportHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SubscriberDataSchema['~standard'] },
})

export const getSubscribersIdBouncesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(BounceSchema).array() })['~standard'] },
})

export const deleteSubscribersIdBouncesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const postSubscribersIdOptinHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const postSubscribersQueryDeleteHandler = defineHandler({
  json: { '~standard': SubscriberQueryRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const putSubscribersQueryBlocklistHandler = defineHandler({
  json: { '~standard': SubscriberQueryRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const putSubscribersQueryListsHandler = defineHandler({
  json: { '~standard': SubscriberQueryRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const getBouncesHandler = defineHandler({
  query: {
    '~standard': type({
      'campaign_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of items to return per page'),
          type("'all'").describe('Return all results without pagination'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'source?': 'string',
      'order_by?': "'email' | 'campaign_name' | 'source' | 'created_at'",
      'order?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'results?': type(BounceSchema).array(),
        'query?': 'string',
        'total?': 'number.integer',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
      }),
    })['~standard'],
  },
})

export const deleteBouncesHandler = defineHandler({
  query: {
    '~standard': type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const getBouncesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': BounceSchema })['~standard'] },
})

export const deleteBouncesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const getListsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of items to return per page'),
          type("'all'").describe('Return all results without pagination'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'query?': 'string',
      'order_by?': "'name' | 'status' | 'created_at' | 'updated_at'",
      'order?': "'ASC' | 'DESC'",
      'minimal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'results?': type(ListSchema).array(),
        'total?': 'number.integer',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
      }),
    })['~standard'],
  },
})

export const postListsHandler = defineHandler({
  json: { '~standard': NewListSchema['~standard'] },
  response: { '~standard': type({ 'data?': ListSchema })['~standard'] },
})

export const getListsListIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ListSchema })['~standard'] },
})

export const putListsListIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ListSchema['~standard'] },
  response: { '~standard': type({ 'data?': ListSchema })['~standard'] },
})

export const deleteListsListIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const getImportSubscribersHandler = defineHandler({
  response: { '~standard': type({ 'data?': ImportStatusSchema })['~standard'] },
})

export const postImportSubscribersHandler = defineHandler({
  form: {
    '~standard': type({
      'params?': type('string').describe(
        'JSON string containing import parameters for more detail https://listmonk.app/docs/apis/import/#params-json-string',
      ),
      'file?': type('File').describe('File for upload.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ImportStatusSchema })['~standard'] },
})

export const deleteImportSubscribersHandler = defineHandler({
  response: { '~standard': type({ 'data?': ImportStatusSchema })['~standard'] },
})

export const getImportSubscribersLogsHandler = defineHandler({
  response: { '~standard': type({ 'data?': 'string' })['~standard'] },
})

export const getCampaignsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'scheduled' | 'running' | 'paused' | 'cancelled'").array(),
      ),
      'no_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of items to return per page'),
          type("'all'").describe('Return all results without pagination'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order?': "'ASC' | 'DESC'",
      'order_by?': "'name' | 'status' | 'created_at' | 'updated_at'",
      'query?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'results?': type(CampaignSchema).array(),
        'query?': 'string',
        'total?': 'number.integer',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
      }),
    })['~standard'],
  },
})

export const postCampaignsHandler = defineHandler({
  json: { '~standard': CampaignRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': CampaignUpdateSchema })['~standard'] },
})

export const getCampaignsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'no_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CampaignSchema })['~standard'] },
})

export const putCampaignsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CampaignRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': CampaignUpdateSchema })['~standard'] },
})

export const deleteCampaignsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const getCampaignsRunningStatsHandler = defineHandler({
  query: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(CampaignStatsSchema).array() })['~standard'] },
})

export const getCampaignsAnalyticsTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'links' | 'views' | 'clicks' | 'bounces'" })['~standard'] },
  query: {
    '~standard': type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: 'string',
      id: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CampaignAnalyticsCountSchema).array() })['~standard'],
  },
})

export const getCampaignsIdPreviewHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postCampaignsIdPreviewHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'template_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('template id'),
      'content_type?': type('string').describe('content type'),
      'body?': type('string').describe('template body'),
    })['~standard'],
  },
})

export const postCampaignsIdTextHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'template_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('template id'),
      'content_type?': type('string').describe('content type'),
      'body?': type('string').describe('campaign body'),
    })['~standard'],
  },
})

export const putCampaignsIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'status?': "'scheduled' | 'running' | 'paused' | 'cancelled'" })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'data?': CampaignSchema })['~standard'] },
})

export const putCampaignsIdArchiveHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'archive?': 'boolean',
      'archive_template_id?': 'number.integer',
      'archive_meta?': type({}),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const postCampaignsIdContentHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CampaignContentRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'string' })['~standard'] },
})

export const postCampaignsIdTestHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'template_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('template id'),
    })['~standard'],
  },
  json: { '~standard': CampaignRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const getMediaHandler = defineHandler({
  response: { '~standard': type({ 'data?': type(MediaFileObjectSchema).array() })['~standard'] },
})

export const postMediaHandler = defineHandler({
  form: { '~standard': type('File')['~standard'] },
  response: { '~standard': type({ 'data?': MediaFileObjectSchema })['~standard'] },
})

export const getMediaIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': MediaFileObjectSchema })['~standard'] },
})

export const deleteMediaIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const getTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      no_body: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TemplateSchema).array() })['~standard'] },
})

export const postTemplatesHandler = defineHandler({
  json: { '~standard': NewTemplateSchema['~standard'] },
  response: { '~standard': type({ 'data?': TemplateSchema })['~standard'] },
})

export const getTemplatesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'no_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TemplateSchema })['~standard'] },
})

export const putTemplatesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': UpdateTemplateSchema['~standard'] },
  response: { '~standard': type({ 'data?': TemplateSchema })['~standard'] },
})

export const deleteTemplatesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const postTemplatesPreviewHandler = defineHandler({
  form: {
    '~standard': type({
      'template_type?': type('string').describe('type of template'),
      'body?': type('string').describe('template body'),
    })['~standard'],
  },
})

export const getTemplatesIdPreviewHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'template_type?': type('string').describe('type of template'),
      'body?': type('string').describe('template body'),
    })['~standard'],
  },
})

export const putTemplatesIdDefaultHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TemplateSchema['~standard'] },
})

export const postTxHandler = defineHandler({
  json: { '~standard': TransactionalMessageSchema['~standard'] },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const deleteMaintenanceSubscribersTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': type({ 'count?': 'number.integer' }) })['~standard'] },
})

export const deleteMaintenanceAnalyticsTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'before_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'boolean' })['~standard'] },
})

export const deleteMaintenanceSubscriptionsUnconfirmedHandler = defineHandler({
  form: {
    '~standard': type({
      'before_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type({ 'count?': 'number.integer' }) })['~standard'] },
})

export const getPublicListsHandler = defineHandler({
  response: {
    '~standard': type(type({ 'uuid?': 'string', 'name?': 'string' })).array()['~standard'],
  },
})

export const postPublicSubscriptionHandler = defineHandler({
  json: {
    '~standard': type({ 'name?': 'string', 'email?': 'string', 'list_uuids?': 'string[]' })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'has_optin?': 'boolean' })['~standard'] },
})
