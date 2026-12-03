import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LanguagePackSchema = z.object({
  data: z
    .looseObject({ '_.code': z.string().exactOptional(), '_.name': z.string().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) => ['_.code', '_.name'].includes(key) || z.string().safeParse(value).success,
      ),
    )
    .meta({
      description: 'Translation keys and localized strings. See i18n/en.json for the current keys.',
    })
    .exactOptional(),
})

export type LanguagePack = z.infer<typeof LanguagePackSchema>

export const ServerConfigSchema = z.object({
  data: z
    .object({
      messengers: z.array(z.string()).exactOptional(),
      langs: z
        .array(z.object({ code: z.string().exactOptional(), name: z.string().exactOptional() }))
        .exactOptional(),
      lang: z.string().exactOptional(),
      update: z.string().exactOptional(),
      needs_restart: z.boolean().exactOptional(),
      version: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type ServerConfig = z.infer<typeof ServerConfigSchema>

export const DashboardChartSchema = z.object({
  link_clicks: z
    .array(z.object({ count: z.int().exactOptional(), date: z.string().exactOptional() }))
    .exactOptional(),
  campaign_views: z
    .array(z.object({ count: z.int().exactOptional(), date: z.string().exactOptional() }))
    .exactOptional(),
})

export type DashboardChart = z.infer<typeof DashboardChartSchema>

export const DashboardCountSchema = z.object({
  data: z
    .object({
      subscribers: z
        .object({
          total: z.int().exactOptional(),
          blocklisted: z.object({}).exactOptional(),
          orphans: z.int().exactOptional(),
        })
        .exactOptional(),
      lists: z
        .object({
          total: z.int().exactOptional(),
          private: z.int().exactOptional(),
          public: z.int().exactOptional(),
          optin_single: z.int().exactOptional(),
          optin_double: z.int().exactOptional(),
        })
        .exactOptional(),
      campaigns: z
        .object({
          total: z.int().exactOptional(),
          by_status: z.object({ draft: z.int().exactOptional() }).exactOptional(),
        })
        .exactOptional(),
      messages: z.int().exactOptional(),
    })
    .exactOptional(),
})

export type DashboardCount = z.infer<typeof DashboardCountSchema>

export const SMTPSettingsSchema = z.object({
  uuid: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  host: z.string().exactOptional(),
  hello_hostname: z.string().exactOptional(),
  port: z.int().exactOptional(),
  auth_protocol: z.string().exactOptional(),
  username: z.string().exactOptional(),
  email_headers: z.array(z.object({})).exactOptional(),
  max_conns: z.int().exactOptional(),
  max_msg_retries: z.int().exactOptional(),
  idle_timeout: z.string().exactOptional(),
  wait_timeout: z.string().exactOptional(),
  tls_type: z.string().exactOptional(),
  tls_skip_verify: z.boolean().exactOptional(),
})

export type SMTPSettings = z.infer<typeof SMTPSettingsSchema>

export const SMTPTestSchema = z.object({
  uuid: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  host: z.string().exactOptional(),
  hello_hostname: z.string().exactOptional(),
  port: z.int().exactOptional(),
  auth_protocol: z.string().exactOptional(),
  username: z.string().exactOptional(),
  email_headers: z.array(z.object({})).exactOptional(),
  max_conns: z.int().exactOptional(),
  max_msg_retries: z.int().exactOptional(),
  idle_timeout: z.string().exactOptional(),
  wait_timeout: z.string().exactOptional(),
  tls_type: z.string().exactOptional(),
  tls_skip_verify: z.boolean().exactOptional(),
  strEmailHeaders: z.string().exactOptional(),
  password: z.string().exactOptional(),
  email: z.string().exactOptional(),
})

export type SMTPTest = z.infer<typeof SMTPTestSchema>

export const MailBoxBouncesSchema = z.object({
  uuid: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  type: z.string().exactOptional(),
  host: z.string().exactOptional(),
  port: z.int().exactOptional(),
  auth_protocol: z.string().exactOptional(),
  return_path: z.string().exactOptional(),
  username: z.string().exactOptional(),
  tls_enabled: z.boolean().exactOptional(),
  tls_skip_verify: z.boolean().exactOptional(),
  scan_interval: z.string().exactOptional(),
})

export type MailBoxBounces = z.infer<typeof MailBoxBouncesSchema>

export const SettingsSchema = z.object({
  'app.site_name': z.string().exactOptional(),
  'app.root_url': z.string().exactOptional(),
  'app.logo_url': z.string().exactOptional(),
  'app.favicon_url': z.string().exactOptional(),
  'app.from_email': z
    .array(z.string().max(2000))
    .min(1)
    .max(100)
    .meta({
      description:
        'Sender addresses. The first must be a literal email address and is the default for campaigns and system emails.',
    })
    .exactOptional(),
  'app.notify_emails': z.array(z.string()).exactOptional(),
  'app.enable_public_subscription_page': z.boolean().exactOptional(),
  'app.enable_public_subscription_api': z.boolean().default(false).exactOptional(),
  'app.enable_public_archive': z.boolean().exactOptional(),
  'app.send_optin_confirmation': z.boolean().exactOptional(),
  'app.check_updates': z.boolean().exactOptional(),
  'app.lang': z.string().exactOptional(),
  'app.batch_size': z.int().exactOptional(),
  'app.concurrency': z.int().exactOptional(),
  'app.max_send_errors': z.int().exactOptional(),
  'app.message_rate': z.int().exactOptional(),
  'app.message_sliding_window': z.boolean().exactOptional(),
  'app.message_sliding_window_duration': z.string().exactOptional(),
  'app.message_sliding_window_rate': z.int().exactOptional(),
  'privacy.individual_tracking': z.boolean().exactOptional(),
  'privacy.unsubscribe_header': z.boolean().exactOptional(),
  'privacy.allow_blocklist': z.boolean().exactOptional(),
  'privacy.allow_preferences': z.boolean().exactOptional(),
  'privacy.allow_export': z.boolean().exactOptional(),
  'privacy.allow_wipe': z.boolean().exactOptional(),
  'privacy.exportable': z.array(z.string()).exactOptional(),
  'privacy.domain_blocklist': z.array(z.object({})).exactOptional(),
  'upload.max_file_size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9007199254740991n))
    .default(25000n)
    .meta({ description: 'Maximum size of each uploaded file in KB (1024 bytes).' })
    .exactOptional(),
  'upload.provider': z.string().exactOptional(),
  'upload.filesystem': z
    .object({ upload_path: z.string().exactOptional(), upload_uri: z.string().exactOptional() })
    .exactOptional(),
  'upload.s3': z
    .object({
      url: z.string().exactOptional(),
      public_url: z.string().exactOptional(),
      aws_access_key_id: z.string().exactOptional(),
      aws_secret_access_key: z.string().exactOptional(),
      aws_default_region: z.string().exactOptional(),
      bucket: z.string().exactOptional(),
      bucket_domain: z.string().exactOptional(),
      bucket_path: z.string().exactOptional(),
      bucket_type: z.string().exactOptional(),
      expiry: z.string().exactOptional(),
    })
    .exactOptional(),
  smtp: z.array(SMTPSettingsSchema).exactOptional(),
  messengers: z.array(z.object({})).exactOptional(),
  'bounce.enabled': z.boolean().exactOptional(),
  'bounce.webhooks_enabled': z.boolean().exactOptional(),
  'bounce.count': z.int().exactOptional(),
  'bounce.action': z.string().exactOptional(),
  'bounce.ses': z
    .object({
      enabled: z.boolean().exactOptional(),
      topic_arns: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  'bounce.azure': z
    .object({
      enabled: z.boolean().exactOptional(),
      shared_secret: z.string().exactOptional(),
      shared_secret_header: z.string().exactOptional(),
    })
    .exactOptional(),
  'bounce.sendgrid': z
    .object({ enabled: z.boolean().exactOptional(), key: z.string().exactOptional() })
    .exactOptional(),
  'bounce.forwardemail': z
    .object({ enabled: z.boolean().exactOptional(), key: z.string().exactOptional() })
    .exactOptional(),
  'bounce.postmark': z
    .object({
      enabled: z.boolean().exactOptional(),
      username: z.string().exactOptional(),
      password: z.string().exactOptional(),
    })
    .exactOptional(),
  'bounce.lettermint': z
    .object({ enabled: z.boolean().exactOptional(), key: z.string().exactOptional() })
    .exactOptional(),
  'bounce.mailboxes': z.array(MailBoxBouncesSchema).exactOptional(),
  'appearance.admin.custom_css': z.string().exactOptional(),
  'appearance.admin.custom_js': z.string().exactOptional(),
  'appearance.public.custom_css': z.string().exactOptional(),
  'appearance.public.custom_js': z.string().exactOptional(),
})

export type Settings = z.infer<typeof SettingsSchema>

export const SubscriberProfileSchema = z.object({
  id: z.int().exactOptional(),
  uuid: z.string().exactOptional(),
  email: z.string().exactOptional(),
  name: z.string().exactOptional(),
  attribs: z.any().exactOptional(),
  status: z.string().exactOptional(),
  created_at: z.string().exactOptional(),
  updated_at: z.string().exactOptional(),
})

export type SubscriberProfile = z.infer<typeof SubscriberProfileSchema>

export const SubscriptionsSchema = z.object({
  subscription_status: z.string().exactOptional(),
  name: z.string().exactOptional(),
  type: z.string().exactOptional(),
  created_at: z.string().exactOptional(),
})

export type Subscriptions = z.infer<typeof SubscriptionsSchema>

export const SubscriberDataSchema = z.object({
  email: z.string().exactOptional(),
  profile: z.array(SubscriberProfileSchema).exactOptional(),
  subscriptions: z.array(SubscriptionsSchema).exactOptional(),
  campaign_views: z.array(z.object({})).exactOptional(),
  link_clicks: z.array(z.object({})).exactOptional(),
})

export type SubscriberData = z.infer<typeof SubscriberDataSchema>

export const SubscriberSchema = z.object({
  id: z.int().exactOptional(),
  created_at: z.string().exactOptional(),
  updated_at: z.string().exactOptional(),
  uuid: z.string().exactOptional(),
  email: z.string().exactOptional(),
  name: z.string().exactOptional(),
  attribs: z.any().exactOptional(),
  status: z.string().exactOptional(),
  lists: z
    .array(
      z.object({
        subscription_status: z.string().exactOptional(),
        id: z.int().exactOptional(),
        uuid: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        created_at: z.string().exactOptional(),
        updated_at: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type Subscriber = z.infer<typeof SubscriberSchema>

export const NewSubscriberSchema = z.object({
  email: z.string().exactOptional(),
  name: z.string().exactOptional(),
  status: z.string().exactOptional(),
  lists: z.array(z.int()).exactOptional(),
  list_uuids: z.array(z.string()).exactOptional(),
  preconfirm_subscriptions: z.boolean().exactOptional(),
  attribs: z.any().exactOptional(),
})

export type NewSubscriber = z.infer<typeof NewSubscriberSchema>

export const UpdateSubscriberSchema = z.object({
  email: z.string().exactOptional(),
  name: z.string().exactOptional(),
  status: z.string().exactOptional(),
  lists: z.array(z.int()).exactOptional(),
  list_uuids: z.array(z.string()).exactOptional(),
  preconfirm_subscriptions: z.boolean().exactOptional(),
  attribs: z.any().exactOptional(),
})

export type UpdateSubscriber = z.infer<typeof UpdateSubscriberSchema>

export const SubscriberQueryRequestSchema = z.object({
  query: z.string().exactOptional(),
  ids: z
    .array(z.int())
    .meta({ description: 'The ids of the subscribers to be modified.' })
    .exactOptional(),
  action: z
    .enum(['add', 'remove', 'unsubscribe'])
    .meta({ description: 'Whether to add, remove, or unsubscribe the users.' })
    .exactOptional(),
  target_list_ids: z
    .int()
    .meta({ description: 'The ids of the lists to be modified.' })
    .exactOptional(),
  status: z
    .enum(['confirmed', 'unconfirmed', 'unsubscribed'])
    .meta({ description: 'confirmed, unconfirmed, or unsubscribed status.' })
    .exactOptional(),
})

export type SubscriberQueryRequest = z.infer<typeof SubscriberQueryRequestSchema>

export const BounceSchema = z.object({
  results: z
    .array(
      z.object({
        id: z.int().exactOptional(),
        type: z.string().exactOptional(),
        source: z.string().exactOptional(),
        meta: z.object({}).exactOptional(),
        created_at: z.string().exactOptional(),
        email: z.string().exactOptional(),
        subscriber_uuid: z.string().exactOptional(),
        subscriber_id: z.int().exactOptional(),
        campaign: z
          .object({ id: z.int().exactOptional(), name: z.string().exactOptional() })
          .exactOptional(),
        campaign_uuid: z.string().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type Bounce = z.infer<typeof BounceSchema>

export const ListSchema = z.object({
  id: z.int().exactOptional(),
  created_at: z.string().exactOptional(),
  updated_at: z.string().exactOptional(),
  uuid: z.string().exactOptional(),
  name: z.string().exactOptional(),
  type: z.string().exactOptional(),
  optin: z.string().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  subscriber_count: z.int().exactOptional(),
  description: z.string().exactOptional(),
})

export type List = z.infer<typeof ListSchema>

export const NewListSchema = z.object({
  name: z.string().exactOptional(),
  type: z.enum(['public', 'private']).exactOptional(),
  optin: z.enum(['single', 'double']).exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  description: z.string().exactOptional(),
})

export type NewList = z.infer<typeof NewListSchema>

export const ImportStatusSchema = z.object({
  data: z
    .object({
      name: z.string().exactOptional(),
      total: z.int().exactOptional(),
      imported: z.int().exactOptional(),
      status: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type ImportStatus = z.infer<typeof ImportStatusSchema>

export const CampaignSchema = z.object({
  id: z.int().exactOptional(),
  created_at: z.string().exactOptional(),
  updated_at: z.string().exactOptional(),
  CampaignID: z.int().exactOptional(),
  views: z.int().exactOptional(),
  clicks: z.int().exactOptional(),
  lists: z
    .array(z.object({ id: z.int().exactOptional(), name: z.string().exactOptional() }))
    .exactOptional(),
  started_at: z.string().exactOptional(),
  to_send: z.int().exactOptional(),
  sent: z.int().exactOptional(),
  uuid: z.string().exactOptional(),
  type: z.enum(['regular', 'optin']).exactOptional(),
  name: z.string().exactOptional(),
  subject: z.string().exactOptional(),
  from_email: z.string().exactOptional(),
  body: z.string().exactOptional(),
  send_at: z.string().exactOptional(),
  status: z.string().exactOptional(),
  content_type: z.enum(['richtext', 'html', 'markdown', 'plain']).exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  template_id: z.int().exactOptional(),
  messenger: z.string().exactOptional(),
})

export type Campaign = z.infer<typeof CampaignSchema>

export const CampaignContentRequestSchema = z.object({
  id: z.int().exactOptional(),
  created_at: z.string().exactOptional(),
  updated_at: z.string().exactOptional(),
  CampaignID: z.int().exactOptional(),
  views: z.int().exactOptional(),
  clicks: z.int().exactOptional(),
  lists: z
    .array(z.object({ id: z.int().exactOptional(), name: z.string().exactOptional() }))
    .exactOptional(),
  started_at: z.string().exactOptional(),
  to_send: z.int().exactOptional(),
  sent: z.int().exactOptional(),
  uuid: z.string().exactOptional(),
  type: z.enum(['regular', 'optin']).exactOptional(),
  name: z.string().exactOptional(),
  subject: z.string().exactOptional(),
  from_email: z.string().exactOptional(),
  body: z.string().exactOptional(),
  send_at: z.string().exactOptional(),
  status: z.string().exactOptional(),
  content_type: z.enum(['richtext', 'html', 'markdown', 'plain']).exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  template_id: z.int().exactOptional(),
  messenger: z.string().exactOptional(),
  from: z.string().exactOptional(),
  to: z.string().exactOptional(),
})

export type CampaignContentRequest = z.infer<typeof CampaignContentRequestSchema>

export const CampaignRequestSchema = z.object({
  name: z.string().exactOptional(),
  subject: z.string().exactOptional(),
  lists: z.array(z.number()).exactOptional(),
  from_email: z.string().exactOptional(),
  content_type: z.string().exactOptional(),
  messenger: z.string().exactOptional(),
  type: z.string().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  send_later: z.boolean().exactOptional(),
  send_at: z
    .object({
      headers: z.array(z.object({})).exactOptional(),
      template_id: z.number().exactOptional(),
    })
    .exactOptional(),
})

export type CampaignRequest = z.infer<typeof CampaignRequestSchema>

export const CampaignUpdateSchema = z.object({
  name: z.string().exactOptional(),
  subject: z.string().exactOptional(),
  lists: z.array(z.int()).exactOptional(),
  from_email: z.string().exactOptional(),
  messenger: z.string().exactOptional(),
  type: z.string().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  send_later: z.boolean().exactOptional(),
  send_at: z.object({}).exactOptional(),
  headers: z.array(z.object({})).exactOptional(),
  template_id: z.int().exactOptional(),
  content_type: z.string().exactOptional(),
  body: z.string().exactOptional(),
  altbody: z.string().exactOptional(),
  archive: z.boolean().exactOptional(),
  archive_template_id: z.int().exactOptional(),
  archive_meta: z.object({}).exactOptional(),
})

export type CampaignUpdate = z.infer<typeof CampaignUpdateSchema>

export const CampaignStatsSchema = z.object({
  id: z.int().exactOptional(),
  status: z.string().exactOptional(),
  to_send: z.int().exactOptional(),
  sent: z.int().exactOptional(),
  started_at: z.iso.date().exactOptional(),
  updated_at: z.iso.date().exactOptional(),
  rate: z.int().exactOptional(),
  net_rate: z.int().exactOptional(),
})

export type CampaignStats = z.infer<typeof CampaignStatsSchema>

export const CampaignAnalyticsCountSchema = z.object({
  campaign_id: z.int().exactOptional(),
  count: z.int().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type CampaignAnalyticsCount = z.infer<typeof CampaignAnalyticsCountSchema>

export const MediaFileObjectSchema = z.object({
  id: z.int().exactOptional(),
  uuid: z.string().exactOptional(),
  filename: z.string().exactOptional(),
  content_type: z.string().exactOptional(),
  created_at: z.string().exactOptional(),
  thumb_url: z.string().exactOptional(),
  thumb_uri: z.string().exactOptional(),
  provider: z.string().exactOptional(),
  meta: z.object({}).exactOptional(),
  url: z.string().exactOptional(),
  uri: z.string().exactOptional(),
})

export type MediaFileObject = z.infer<typeof MediaFileObjectSchema>

export const TemplateSchema = z.object({
  id: z.int().exactOptional(),
  created_at: z.string().exactOptional(),
  updated_at: z.string().exactOptional(),
  name: z.string().exactOptional(),
  body: z.string().exactOptional(),
  body_source: z.string().exactOptional(),
  subject: z.string().exactOptional(),
  type: z.string().exactOptional(),
  is_default: z.boolean().exactOptional(),
})

export type Template = z.infer<typeof TemplateSchema>

export const NewTemplateSchema = z.object({
  name: z.string().meta({ description: 'Name of the template' }),
  type: z.enum(['campaign', 'campaign_visual', 'tx']).meta({ description: 'Type of the template' }),
  subject: z
    .string()
    .meta({ description: 'Subject line for the template (only for tx)' })
    .exactOptional(),
  body_source: z
    .string()
    .meta({ description: 'JSON source for the email-builder template (only for campaign_visual)' })
    .exactOptional(),
  body: z.string().meta({ description: 'HTML body of the template' }),
})

export type NewTemplate = z.infer<typeof NewTemplateSchema>

export const UpdateTemplateSchema = z.object({
  name: z.string().meta({ description: 'Name of the template' }).exactOptional(),
  type: z
    .enum(['campaign', 'campaign_visual', 'tx'])
    .meta({ description: 'Type of the template' })
    .exactOptional(),
  subject: z
    .string()
    .meta({ description: 'Subject line for the template (only for tx)' })
    .exactOptional(),
  body_source: z
    .string()
    .meta({ description: 'JSON source for the email-builder template (only for campaign_visual)' })
    .exactOptional(),
  body: z.string().meta({ description: 'HTML body of the template' }).exactOptional(),
})

export type UpdateTemplate = z.infer<typeof UpdateTemplateSchema>

export const TransactionalMessageSchema = z.object({
  subscriber_email: z.string().exactOptional(),
  subscriber_id: z.int().exactOptional(),
  template_id: z.int().exactOptional(),
  from_email: z.string().exactOptional(),
  data: z.object({}).exactOptional(),
  headers: z.array(z.object({})).exactOptional(),
  messenger: z.string().exactOptional(),
  content_type: z.string().exactOptional(),
})

export type TransactionalMessage = z.infer<typeof TransactionalMessageSchema>

export const getHealthHandler = defineHandler({
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const getConfigHandler = defineHandler({
  response: z.object({ data: ServerConfigSchema.exactOptional() }),
})

export const getLangLangHandler = defineHandler({
  param: z.object({ lang: z.string() }),
  response: z.object({ data: LanguagePackSchema.exactOptional() }),
})

export const getDashboardChartsHandler = defineHandler({
  response: z.object({ data: DashboardChartSchema.exactOptional() }),
})

export const getDashboardCountsHandler = defineHandler({
  response: z.object({ data: DashboardCountSchema.exactOptional() }),
})

export const getSettingsHandler = defineHandler({
  response: z.object({ data: SettingsSchema.exactOptional() }),
})

export const putSettingsHandler = defineHandler({
  json: SettingsSchema,
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const postSettingsSmtpTestHandler = defineHandler({
  json: SMTPTestSchema,
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const postAdminReloadHandler = defineHandler({
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const getLogsHandler = defineHandler({
  response: z.object({ data: z.array(z.string()).exactOptional() }),
})

export const getSubscribersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    per_page: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of items to return per page' }),
        z.literal('all').meta({ description: 'Return all results without pagination' }),
      ])
      .exactOptional(),
    query: z.string().exactOptional(),
    order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
    order: z.enum(['ASC', 'DESC']).exactOptional(),
    subscription_status: z.string().exactOptional(),
    list_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        results: z.array(SubscriberSchema).exactOptional(),
        query: z.string().exactOptional(),
        total: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        page: z.int().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postSubscribersHandler = defineHandler({
  json: NewSubscriberSchema,
  response: z.object({ data: SubscriberSchema.exactOptional() }),
})

export const deleteSubscribersHandler = defineHandler({
  query: z.object({ id: z.string() }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const getSubscribersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: SubscriberSchema.exactOptional() }),
})

export const putSubscribersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UpdateSubscriberSchema,
  response: z.object({ data: SubscriberSchema.exactOptional() }),
})

export const deleteSubscribersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const putSubscribersListsHandler = defineHandler({
  json: SubscriberQueryRequestSchema,
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const putSubscribersListsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: SubscriberQueryRequestSchema,
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const putSubscribersBlocklistHandler = defineHandler({
  json: SubscriberQueryRequestSchema,
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const putSubscribersIdBlocklistHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: SubscriberQueryRequestSchema,
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const getSubscribersIdExportHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SubscriberDataSchema,
})

export const getSubscribersIdBouncesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: z.array(BounceSchema).exactOptional() }),
})

export const deleteSubscribersIdBouncesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const postSubscribersIdOptinHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const postSubscribersQueryDeleteHandler = defineHandler({
  json: SubscriberQueryRequestSchema,
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const putSubscribersQueryBlocklistHandler = defineHandler({
  json: SubscriberQueryRequestSchema,
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const putSubscribersQueryListsHandler = defineHandler({
  json: SubscriberQueryRequestSchema,
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const getBouncesHandler = defineHandler({
  query: z.object({
    campaign_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of items to return per page' }),
        z.literal('all').meta({ description: 'Return all results without pagination' }),
      ])
      .exactOptional(),
    source: z.string().exactOptional(),
    order_by: z.enum(['email', 'campaign_name', 'source', 'created_at']).exactOptional(),
    order: z.enum(['asc', 'desc']).exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        results: z.array(BounceSchema).exactOptional(),
        query: z.string().exactOptional(),
        total: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        page: z.int().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteBouncesHandler = defineHandler({
  query: z.object({ all: z.stringbool().exactOptional(), id: z.string().exactOptional() }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const getBouncesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: BounceSchema.exactOptional() }),
})

export const deleteBouncesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const getListsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of items to return per page' }),
        z.literal('all').meta({ description: 'Return all results without pagination' }),
      ])
      .exactOptional(),
    query: z.string().exactOptional(),
    order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
    order: z.enum(['ASC', 'DESC']).exactOptional(),
    minimal: z.stringbool().exactOptional(),
    tag: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        results: z.array(ListSchema).exactOptional(),
        total: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        page: z.int().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postListsHandler = defineHandler({
  json: NewListSchema,
  response: z.object({ data: ListSchema.exactOptional() }),
})

export const getListsListIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: ListSchema.exactOptional() }),
})

export const putListsListIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ListSchema,
  response: z.object({ data: ListSchema.exactOptional() }),
})

export const deleteListsListIdHandler = defineHandler({
  param: z.object({
    list_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const getImportSubscribersHandler = defineHandler({
  response: z.object({ data: ImportStatusSchema.exactOptional() }),
})

export const postImportSubscribersHandler = defineHandler({
  form: z.object({
    params: z
      .string()
      .meta({
        description:
          'JSON string containing import parameters for more detail https://listmonk.app/docs/apis/import/#params-json-string',
        examples: [
          '{"mode":"subscribe", "subscription_status":"confirmed", "delim":",", "lists":[1, 2], "overwrite": true}',
        ],
      })
      .exactOptional(),
    file: z.file().meta({ description: 'File for upload.' }).exactOptional(),
  }),
  response: z.object({ data: ImportStatusSchema.exactOptional() }),
})

export const deleteImportSubscribersHandler = defineHandler({
  response: z.object({ data: ImportStatusSchema.exactOptional() }),
})

export const getImportSubscribersLogsHandler = defineHandler({
  response: z.object({ data: z.string().exactOptional() }),
})

export const getCampaignsHandler = defineHandler({
  query: z.object({
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['scheduled', 'running', 'paused', 'cancelled'])),
      )
      .exactOptional(),
    no_body: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of items to return per page' }),
        z.literal('all').meta({ description: 'Return all results without pagination' }),
      ])
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order: z.enum(['ASC', 'DESC']).exactOptional(),
    order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        results: z.array(CampaignSchema).exactOptional(),
        query: z.string().exactOptional(),
        total: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        page: z.int().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postCampaignsHandler = defineHandler({
  json: CampaignRequestSchema,
  response: z.object({ data: CampaignUpdateSchema.exactOptional() }),
})

export const getCampaignsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ no_body: z.stringbool().exactOptional() }),
  response: z.object({ data: CampaignSchema.exactOptional() }),
})

export const putCampaignsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CampaignRequestSchema,
  response: z.object({ data: CampaignUpdateSchema.exactOptional() }),
})

export const deleteCampaignsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const getCampaignsRunningStatsHandler = defineHandler({
  query: z.object({
    campaign_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.object({ data: z.array(CampaignStatsSchema).exactOptional() }),
})

export const getCampaignsAnalyticsTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['links', 'views', 'clicks', 'bounces']) }),
  query: z.object({ from: z.iso.date(), to: z.string(), id: z.string() }),
  response: z.object({ data: z.array(CampaignAnalyticsCountSchema).exactOptional() }),
})

export const getCampaignsIdPreviewHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postCampaignsIdPreviewHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    template_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'template id' })
      .exactOptional(),
    content_type: z.string().meta({ description: 'content type' }).exactOptional(),
    body: z.string().meta({ description: 'template body' }).exactOptional(),
  }),
})

export const postCampaignsIdTextHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    template_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'template id' })
      .exactOptional(),
    content_type: z.string().meta({ description: 'content type' }).exactOptional(),
    body: z.string().meta({ description: 'campaign body' }).exactOptional(),
  }),
})

export const putCampaignsIdStatusHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    status: z.enum(['scheduled', 'running', 'paused', 'cancelled']).exactOptional(),
  }),
  response: z.object({ data: CampaignSchema.exactOptional() }),
})

export const putCampaignsIdArchiveHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    archive: z.boolean().exactOptional(),
    archive_template_id: z.int().exactOptional(),
    archive_meta: z.object({}).exactOptional(),
  }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const postCampaignsIdContentHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CampaignContentRequestSchema,
  response: z.object({ data: z.string().exactOptional() }),
})

export const postCampaignsIdTestHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    template_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'template id' })
      .exactOptional(),
  }),
  json: CampaignRequestSchema,
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const getMediaHandler = defineHandler({
  response: z.object({ data: z.array(MediaFileObjectSchema).exactOptional() }),
})

export const postMediaHandler = defineHandler({
  form: z.file(),
  response: z.object({ data: MediaFileObjectSchema.exactOptional() }),
})

export const getMediaIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: MediaFileObjectSchema.exactOptional() }),
})

export const deleteMediaIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const getTemplatesHandler = defineHandler({
  query: z.object({ no_body: z.stringbool() }),
  response: z.object({ data: z.array(TemplateSchema).exactOptional() }),
})

export const postTemplatesHandler = defineHandler({
  json: NewTemplateSchema,
  response: z.object({ data: TemplateSchema.exactOptional() }),
})

export const getTemplatesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ no_body: z.stringbool().exactOptional() }),
  response: z.object({ data: TemplateSchema.exactOptional() }),
})

export const putTemplatesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UpdateTemplateSchema,
  response: z.object({ data: TemplateSchema.exactOptional() }),
})

export const deleteTemplatesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const postTemplatesPreviewHandler = defineHandler({
  form: z.object({
    template_type: z.string().meta({ description: 'type of template' }).exactOptional(),
    body: z.string().meta({ description: 'template body' }).exactOptional(),
  }),
})

export const getTemplatesIdPreviewHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    template_type: z.string().meta({ description: 'type of template' }).exactOptional(),
    body: z.string().meta({ description: 'template body' }).exactOptional(),
  }),
})

export const putTemplatesIdDefaultHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TemplateSchema,
})

export const postTxHandler = defineHandler({
  json: TransactionalMessageSchema,
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const deleteMaintenanceSubscribersTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  response: z.object({ data: z.object({ count: z.int().exactOptional() }).exactOptional() }),
})

export const deleteMaintenanceAnalyticsTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  form: z.object({ before_date: z.iso.date().exactOptional() }),
  response: z.object({ data: z.boolean().exactOptional() }),
})

export const deleteMaintenanceSubscriptionsUnconfirmedHandler = defineHandler({
  form: z.object({ before_date: z.iso.date().exactOptional() }),
  response: z.object({ data: z.object({ count: z.int().exactOptional() }).exactOptional() }),
})

export const getPublicListsHandler = defineHandler({
  response: z.array(
    z.object({ uuid: z.string().exactOptional(), name: z.string().exactOptional() }),
  ),
})

export const postPublicSubscriptionHandler = defineHandler({
  json: z.object({
    name: z.string().exactOptional(),
    email: z.string().exactOptional(),
    list_uuids: z.array(z.string()).exactOptional(),
  }),
  response: z.object({ has_optin: z.boolean().exactOptional() }),
})
