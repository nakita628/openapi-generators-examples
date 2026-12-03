import * as z from 'zod'

export const LanguagePackSchema = z
  .object({
    data: z
      .looseObject({ '_.code': z.string().exactOptional(), '_.name': z.string().exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['_.code', '_.name'].includes(key) || z.string().safeParse(value).success,
        ),
      )
      .meta({
        description:
          'Translation keys and localized strings. See i18n/en.json for the current keys.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'LanguagePack' })

export type LanguagePack = z.infer<typeof LanguagePackSchema>

export const ServerConfigSchema = z
  .object({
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
  .meta({ ref: 'ServerConfig' })

export type ServerConfig = z.infer<typeof ServerConfigSchema>

export const DashboardChartSchema = z
  .object({
    link_clicks: z
      .array(z.object({ count: z.int().exactOptional(), date: z.string().exactOptional() }))
      .exactOptional(),
    campaign_views: z
      .array(z.object({ count: z.int().exactOptional(), date: z.string().exactOptional() }))
      .exactOptional(),
  })
  .meta({ ref: 'DashboardChart' })

export type DashboardChart = z.infer<typeof DashboardChartSchema>

export const DashboardCountSchema = z
  .object({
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
  .meta({ ref: 'DashboardCount' })

export type DashboardCount = z.infer<typeof DashboardCountSchema>

export const SMTPSettingsSchema = z
  .object({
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
  .meta({ ref: 'SMTPSettings' })

export type SMTPSettings = z.infer<typeof SMTPSettingsSchema>

export const SMTPTestSchema = z
  .object({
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
  .meta({ ref: 'SMTPTest' })

export type SMTPTest = z.infer<typeof SMTPTestSchema>

export const MailBoxBouncesSchema = z
  .object({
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
  .meta({ ref: 'MailBoxBounces' })

export type MailBoxBounces = z.infer<typeof MailBoxBouncesSchema>

export const SettingsSchema = z
  .object({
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
  .meta({ ref: 'Settings' })

export type Settings = z.infer<typeof SettingsSchema>

export const SubscriberProfileSchema = z
  .object({
    id: z.int().exactOptional(),
    uuid: z.string().exactOptional(),
    email: z.string().exactOptional(),
    name: z.string().exactOptional(),
    attribs: z.any().exactOptional(),
    status: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
  })
  .meta({ ref: 'SubscriberProfile' })

export type SubscriberProfile = z.infer<typeof SubscriberProfileSchema>

export const SubscriptionsSchema = z
  .object({
    subscription_status: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
  })
  .meta({ ref: 'Subscriptions' })

export type Subscriptions = z.infer<typeof SubscriptionsSchema>

export const SubscriberDataSchema = z
  .object({
    email: z.string().exactOptional(),
    profile: z.array(SubscriberProfileSchema).exactOptional(),
    subscriptions: z.array(SubscriptionsSchema).exactOptional(),
    campaign_views: z.array(z.object({})).exactOptional(),
    link_clicks: z.array(z.object({})).exactOptional(),
  })
  .meta({ ref: 'SubscriberData' })

export type SubscriberData = z.infer<typeof SubscriberDataSchema>

export const SubscriberSchema = z
  .object({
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
  .meta({ ref: 'Subscriber' })

export type Subscriber = z.infer<typeof SubscriberSchema>

export const NewSubscriberSchema = z
  .object({
    email: z.string().exactOptional(),
    name: z.string().exactOptional(),
    status: z.string().exactOptional(),
    lists: z.array(z.int()).exactOptional(),
    list_uuids: z.array(z.string()).exactOptional(),
    preconfirm_subscriptions: z.boolean().exactOptional(),
    attribs: z.any().exactOptional(),
  })
  .meta({ ref: 'NewSubscriber' })

export type NewSubscriber = z.infer<typeof NewSubscriberSchema>

export const UpdateSubscriberSchema = z
  .object({
    email: z.string().exactOptional(),
    name: z.string().exactOptional(),
    status: z.string().exactOptional(),
    lists: z.array(z.int()).exactOptional(),
    list_uuids: z.array(z.string()).exactOptional(),
    preconfirm_subscriptions: z.boolean().exactOptional(),
    attribs: z.any().exactOptional(),
  })
  .meta({ ref: 'UpdateSubscriber' })

export type UpdateSubscriber = z.infer<typeof UpdateSubscriberSchema>

export const SubscriberQueryRequestSchema = z
  .object({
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
  .meta({ ref: 'SubscriberQueryRequest' })

export type SubscriberQueryRequest = z.infer<typeof SubscriberQueryRequestSchema>

export const BounceSchema = z
  .object({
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
  .meta({ ref: 'Bounce' })

export type Bounce = z.infer<typeof BounceSchema>

export const ListSchema = z
  .object({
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
  .meta({ ref: 'List' })

export type List = z.infer<typeof ListSchema>

export const NewListSchema = z
  .object({
    name: z.string().exactOptional(),
    type: z.enum(['public', 'private']).exactOptional(),
    optin: z.enum(['single', 'double']).exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    description: z.string().exactOptional(),
  })
  .meta({ ref: 'NewList' })

export type NewList = z.infer<typeof NewListSchema>

export const ImportStatusSchema = z
  .object({
    data: z
      .object({
        name: z.string().exactOptional(),
        total: z.int().exactOptional(),
        imported: z.int().exactOptional(),
        status: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ImportStatus' })

export type ImportStatus = z.infer<typeof ImportStatusSchema>

export const CampaignSchema = z
  .object({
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
  .meta({ ref: 'Campaign' })

export type Campaign = z.infer<typeof CampaignSchema>

export const CampaignContentRequestSchema = z
  .object({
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
  .meta({ ref: 'CampaignContentRequest' })

export type CampaignContentRequest = z.infer<typeof CampaignContentRequestSchema>

export const CampaignRequestSchema = z
  .object({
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
  .meta({ ref: 'CampaignRequest' })

export type CampaignRequest = z.infer<typeof CampaignRequestSchema>

export const CampaignUpdateSchema = z
  .object({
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
  .meta({ ref: 'CampaignUpdate' })

export type CampaignUpdate = z.infer<typeof CampaignUpdateSchema>

export const CampaignStatsSchema = z
  .object({
    id: z.int().exactOptional(),
    status: z.string().exactOptional(),
    to_send: z.int().exactOptional(),
    sent: z.int().exactOptional(),
    started_at: z.iso.date().exactOptional(),
    updated_at: z.iso.date().exactOptional(),
    rate: z.int().exactOptional(),
    net_rate: z.int().exactOptional(),
  })
  .meta({ ref: 'CampaignStats' })

export type CampaignStats = z.infer<typeof CampaignStatsSchema>

export const CampaignAnalyticsCountSchema = z
  .object({
    campaign_id: z.int().exactOptional(),
    count: z.int().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'CampaignAnalyticsCount' })

export type CampaignAnalyticsCount = z.infer<typeof CampaignAnalyticsCountSchema>

export const MediaFileObjectSchema = z
  .object({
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
  .meta({ ref: 'MediaFileObject' })

export type MediaFileObject = z.infer<typeof MediaFileObjectSchema>

export const TemplateSchema = z
  .object({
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
  .meta({ ref: 'Template' })

export type Template = z.infer<typeof TemplateSchema>

export const NewTemplateSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the template' }),
    type: z
      .enum(['campaign', 'campaign_visual', 'tx'])
      .meta({ description: 'Type of the template' }),
    subject: z
      .string()
      .meta({ description: 'Subject line for the template (only for tx)' })
      .exactOptional(),
    body_source: z
      .string()
      .meta({
        description: 'JSON source for the email-builder template (only for campaign_visual)',
      })
      .exactOptional(),
    body: z.string().meta({ description: 'HTML body of the template' }),
  })
  .meta({ ref: 'NewTemplate' })

export type NewTemplate = z.infer<typeof NewTemplateSchema>

export const UpdateTemplateSchema = z
  .object({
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
      .meta({
        description: 'JSON source for the email-builder template (only for campaign_visual)',
      })
      .exactOptional(),
    body: z.string().meta({ description: 'HTML body of the template' }).exactOptional(),
  })
  .meta({ ref: 'UpdateTemplate' })

export type UpdateTemplate = z.infer<typeof UpdateTemplateSchema>

export const TransactionalMessageSchema = z
  .object({
    subscriber_email: z.string().exactOptional(),
    subscriber_id: z.int().exactOptional(),
    template_id: z.int().exactOptional(),
    from_email: z.string().exactOptional(),
    data: z.object({}).exactOptional(),
    headers: z.array(z.object({})).exactOptional(),
    messenger: z.string().exactOptional(),
    content_type: z.string().exactOptional(),
  })
  .meta({ ref: 'TransactionalMessage' })

export type TransactionalMessage = z.infer<typeof TransactionalMessageSchema>
