import { Type, type Static } from 'typebox'

export const LanguagePackSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object(
        { '_.code': Type.Optional(Type.String()), '_.name': Type.Optional(Type.String()) },
        {
          additionalProperties: Type.String(),
          description:
            'Translation keys and localized strings. See i18n/en.json for the current keys.',
        },
      ),
    ),
  },
  { ref: 'LanguagePack' },
)

export type LanguagePack = Static<typeof LanguagePackSchema>

export const ServerConfigSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        messengers: Type.Optional(Type.Array(Type.String())),
        langs: Type.Optional(
          Type.Array(
            Type.Object({ code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
          ),
        ),
        lang: Type.Optional(Type.String()),
        update: Type.Optional(Type.String()),
        needs_restart: Type.Optional(Type.Boolean()),
        version: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'ServerConfig' },
)

export type ServerConfig = Static<typeof ServerConfigSchema>

export const DashboardChartSchema = Type.Object(
  {
    link_clicks: Type.Optional(
      Type.Array(
        Type.Object({ count: Type.Optional(Type.Integer()), date: Type.Optional(Type.String()) }),
      ),
    ),
    campaign_views: Type.Optional(
      Type.Array(
        Type.Object({ count: Type.Optional(Type.Integer()), date: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'DashboardChart' },
)

export type DashboardChart = Static<typeof DashboardChartSchema>

export const DashboardCountSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        subscribers: Type.Optional(
          Type.Object({
            total: Type.Optional(Type.Integer()),
            blocklisted: Type.Optional(Type.Object({})),
            orphans: Type.Optional(Type.Integer()),
          }),
        ),
        lists: Type.Optional(
          Type.Object({
            total: Type.Optional(Type.Integer()),
            private: Type.Optional(Type.Integer()),
            public: Type.Optional(Type.Integer()),
            optin_single: Type.Optional(Type.Integer()),
            optin_double: Type.Optional(Type.Integer()),
          }),
        ),
        campaigns: Type.Optional(
          Type.Object({
            total: Type.Optional(Type.Integer()),
            by_status: Type.Optional(Type.Object({ draft: Type.Optional(Type.Integer()) })),
          }),
        ),
        messages: Type.Optional(Type.Integer()),
      }),
    ),
  },
  { ref: 'DashboardCount' },
)

export type DashboardCount = Static<typeof DashboardCountSchema>

export const SMTPSettingsSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    host: Type.Optional(Type.String()),
    hello_hostname: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    auth_protocol: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    email_headers: Type.Optional(Type.Array(Type.Object({}))),
    max_conns: Type.Optional(Type.Integer()),
    max_msg_retries: Type.Optional(Type.Integer()),
    idle_timeout: Type.Optional(Type.String()),
    wait_timeout: Type.Optional(Type.String()),
    tls_type: Type.Optional(Type.String()),
    tls_skip_verify: Type.Optional(Type.Boolean()),
  },
  { ref: 'SMTPSettings' },
)

export type SMTPSettings = Static<typeof SMTPSettingsSchema>

export const SMTPTestSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    host: Type.Optional(Type.String()),
    hello_hostname: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    auth_protocol: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    email_headers: Type.Optional(Type.Array(Type.Object({}))),
    max_conns: Type.Optional(Type.Integer()),
    max_msg_retries: Type.Optional(Type.Integer()),
    idle_timeout: Type.Optional(Type.String()),
    wait_timeout: Type.Optional(Type.String()),
    tls_type: Type.Optional(Type.String()),
    tls_skip_verify: Type.Optional(Type.Boolean()),
    strEmailHeaders: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
  },
  { ref: 'SMTPTest' },
)

export type SMTPTest = Static<typeof SMTPTestSchema>

export const MailBoxBouncesSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    type: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    auth_protocol: Type.Optional(Type.String()),
    return_path: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    tls_enabled: Type.Optional(Type.Boolean()),
    tls_skip_verify: Type.Optional(Type.Boolean()),
    scan_interval: Type.Optional(Type.String()),
  },
  { ref: 'MailBoxBounces' },
)

export type MailBoxBounces = Static<typeof MailBoxBouncesSchema>

export const SettingsSchema = Type.Object(
  {
    'app.site_name': Type.Optional(Type.String()),
    'app.root_url': Type.Optional(Type.String()),
    'app.logo_url': Type.Optional(Type.String()),
    'app.favicon_url': Type.Optional(Type.String()),
    'app.from_email': Type.Optional(
      Type.Array(Type.String({ maxLength: 2000 }), {
        minItems: 1,
        maxItems: 100,
        description:
          'Sender addresses. The first must be a literal email address and is the default for campaigns and system emails.',
      }),
    ),
    'app.notify_emails': Type.Optional(Type.Array(Type.String())),
    'app.enable_public_subscription_page': Type.Optional(Type.Boolean()),
    'app.enable_public_subscription_api': Type.Optional(Type.Boolean({ default: false })),
    'app.enable_public_archive': Type.Optional(Type.Boolean()),
    'app.send_optin_confirmation': Type.Optional(Type.Boolean()),
    'app.check_updates': Type.Optional(Type.Boolean()),
    'app.lang': Type.Optional(Type.String()),
    'app.batch_size': Type.Optional(Type.Integer()),
    'app.concurrency': Type.Optional(Type.Integer()),
    'app.max_send_errors': Type.Optional(Type.Integer()),
    'app.message_rate': Type.Optional(Type.Integer()),
    'app.message_sliding_window': Type.Optional(Type.Boolean()),
    'app.message_sliding_window_duration': Type.Optional(Type.String()),
    'app.message_sliding_window_rate': Type.Optional(Type.Integer()),
    'privacy.individual_tracking': Type.Optional(Type.Boolean()),
    'privacy.unsubscribe_header': Type.Optional(Type.Boolean()),
    'privacy.allow_blocklist': Type.Optional(Type.Boolean()),
    'privacy.allow_preferences': Type.Optional(Type.Boolean()),
    'privacy.allow_export': Type.Optional(Type.Boolean()),
    'privacy.allow_wipe': Type.Optional(Type.Boolean()),
    'privacy.exportable': Type.Optional(Type.Array(Type.String())),
    'privacy.domain_blocklist': Type.Optional(Type.Array(Type.Object({}))),
    'upload.max_file_size': Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Maximum size of each uploaded file in KB (1024 bytes).',
        default: 25000,
      }),
    ),
    'upload.provider': Type.Optional(Type.String()),
    'upload.filesystem': Type.Optional(
      Type.Object({
        upload_path: Type.Optional(Type.String()),
        upload_uri: Type.Optional(Type.String()),
      }),
    ),
    'upload.s3': Type.Optional(
      Type.Object({
        url: Type.Optional(Type.String()),
        public_url: Type.Optional(Type.String()),
        aws_access_key_id: Type.Optional(Type.String()),
        aws_secret_access_key: Type.Optional(Type.String()),
        aws_default_region: Type.Optional(Type.String()),
        bucket: Type.Optional(Type.String()),
        bucket_domain: Type.Optional(Type.String()),
        bucket_path: Type.Optional(Type.String()),
        bucket_type: Type.Optional(Type.String()),
        expiry: Type.Optional(Type.String()),
      }),
    ),
    smtp: Type.Optional(Type.Array(SMTPSettingsSchema)),
    messengers: Type.Optional(Type.Array(Type.Object({}))),
    'bounce.enabled': Type.Optional(Type.Boolean()),
    'bounce.webhooks_enabled': Type.Optional(Type.Boolean()),
    'bounce.count': Type.Optional(Type.Integer()),
    'bounce.action': Type.Optional(Type.String()),
    'bounce.ses': Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean()),
        topic_arns: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    'bounce.azure': Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean()),
        shared_secret: Type.Optional(Type.String()),
        shared_secret_header: Type.Optional(Type.String()),
      }),
    ),
    'bounce.sendgrid': Type.Optional(
      Type.Object({ enabled: Type.Optional(Type.Boolean()), key: Type.Optional(Type.String()) }),
    ),
    'bounce.forwardemail': Type.Optional(
      Type.Object({ enabled: Type.Optional(Type.Boolean()), key: Type.Optional(Type.String()) }),
    ),
    'bounce.postmark': Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean()),
        username: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
      }),
    ),
    'bounce.lettermint': Type.Optional(
      Type.Object({ enabled: Type.Optional(Type.Boolean()), key: Type.Optional(Type.String()) }),
    ),
    'bounce.mailboxes': Type.Optional(Type.Array(MailBoxBouncesSchema)),
    'appearance.admin.custom_css': Type.Optional(Type.String()),
    'appearance.admin.custom_js': Type.Optional(Type.String()),
    'appearance.public.custom_css': Type.Optional(Type.String()),
    'appearance.public.custom_js': Type.Optional(Type.String()),
  },
  { ref: 'Settings' },
)

export type Settings = Static<typeof SettingsSchema>

export const SubscriberProfileSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    uuid: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    attribs: Type.Optional(Type.Any()),
    status: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
  },
  { ref: 'SubscriberProfile' },
)

export type SubscriberProfile = Static<typeof SubscriberProfileSchema>

export const SubscriptionsSchema = Type.Object(
  {
    subscription_status: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
  },
  { ref: 'Subscriptions' },
)

export type Subscriptions = Static<typeof SubscriptionsSchema>

export const SubscriberDataSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    profile: Type.Optional(Type.Array(SubscriberProfileSchema)),
    subscriptions: Type.Optional(Type.Array(SubscriptionsSchema)),
    campaign_views: Type.Optional(Type.Array(Type.Object({}))),
    link_clicks: Type.Optional(Type.Array(Type.Object({}))),
  },
  { ref: 'SubscriberData' },
)

export type SubscriberData = Static<typeof SubscriberDataSchema>

export const SubscriberSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    uuid: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    attribs: Type.Optional(Type.Any()),
    status: Type.Optional(Type.String()),
    lists: Type.Optional(
      Type.Array(
        Type.Object({
          subscription_status: Type.Optional(Type.String()),
          id: Type.Optional(Type.Integer()),
          uuid: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          tags: Type.Optional(Type.Array(Type.String())),
          created_at: Type.Optional(Type.String()),
          updated_at: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'Subscriber' },
)

export type Subscriber = Static<typeof SubscriberSchema>

export const NewSubscriberSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    lists: Type.Optional(Type.Array(Type.Integer())),
    list_uuids: Type.Optional(Type.Array(Type.String())),
    preconfirm_subscriptions: Type.Optional(Type.Boolean()),
    attribs: Type.Optional(Type.Any()),
  },
  { ref: 'NewSubscriber' },
)

export type NewSubscriber = Static<typeof NewSubscriberSchema>

export const UpdateSubscriberSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    lists: Type.Optional(Type.Array(Type.Integer())),
    list_uuids: Type.Optional(Type.Array(Type.String())),
    preconfirm_subscriptions: Type.Optional(Type.Boolean()),
    attribs: Type.Optional(Type.Any()),
  },
  { ref: 'UpdateSubscriber' },
)

export type UpdateSubscriber = Static<typeof UpdateSubscriberSchema>

export const SubscriberQueryRequestSchema = Type.Object(
  {
    query: Type.Optional(Type.String()),
    ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'The ids of the subscribers to be modified.' }),
    ),
    action: Type.Optional(
      Type.Union([Type.Literal('add'), Type.Literal('remove'), Type.Literal('unsubscribe')], {
        description: 'Whether to add, remove, or unsubscribe the users.',
      }),
    ),
    target_list_ids: Type.Optional(
      Type.Integer({ description: 'The ids of the lists to be modified.' }),
    ),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('confirmed'), Type.Literal('unconfirmed'), Type.Literal('unsubscribed')],
        { description: 'confirmed, unconfirmed, or unsubscribed status.' },
      ),
    ),
  },
  { ref: 'SubscriberQueryRequest' },
)

export type SubscriberQueryRequest = Static<typeof SubscriberQueryRequestSchema>

export const BounceSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Integer()),
          type: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          meta: Type.Optional(Type.Object({})),
          created_at: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          subscriber_uuid: Type.Optional(Type.String()),
          subscriber_id: Type.Optional(Type.Integer()),
          campaign: Type.Optional(
            Type.Object({ id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) }),
          ),
          campaign_uuid: Type.Optional(Type.String()),
          total: Type.Optional(Type.Integer()),
        }),
      ),
    ),
  },
  { ref: 'Bounce' },
)

export type Bounce = Static<typeof BounceSchema>

export const ListSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    uuid: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    optin: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    subscriber_count: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
  },
  { ref: 'List' },
)

export type List = Static<typeof ListSchema>

export const NewListSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.Union([Type.Literal('public'), Type.Literal('private')])),
    optin: Type.Optional(Type.Union([Type.Literal('single'), Type.Literal('double')])),
    tags: Type.Optional(Type.Array(Type.String())),
    description: Type.Optional(Type.String()),
  },
  { ref: 'NewList' },
)

export type NewList = Static<typeof NewListSchema>

export const ImportStatusSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String()),
        total: Type.Optional(Type.Integer()),
        imported: Type.Optional(Type.Integer()),
        status: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'ImportStatus' },
)

export type ImportStatus = Static<typeof ImportStatusSchema>

export const CampaignSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    CampaignID: Type.Optional(Type.Integer()),
    views: Type.Optional(Type.Integer()),
    clicks: Type.Optional(Type.Integer()),
    lists: Type.Optional(
      Type.Array(
        Type.Object({ id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) }),
      ),
    ),
    started_at: Type.Optional(Type.String()),
    to_send: Type.Optional(Type.Integer()),
    sent: Type.Optional(Type.Integer()),
    uuid: Type.Optional(Type.String()),
    type: Type.Optional(Type.Union([Type.Literal('regular'), Type.Literal('optin')])),
    name: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
    from_email: Type.Optional(Type.String()),
    body: Type.Optional(Type.String()),
    send_at: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    content_type: Type.Optional(
      Type.Union([
        Type.Literal('richtext'),
        Type.Literal('html'),
        Type.Literal('markdown'),
        Type.Literal('plain'),
      ]),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    template_id: Type.Optional(Type.Integer()),
    messenger: Type.Optional(Type.String()),
  },
  { ref: 'Campaign' },
)

export type Campaign = Static<typeof CampaignSchema>

export const CampaignContentRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    CampaignID: Type.Optional(Type.Integer()),
    views: Type.Optional(Type.Integer()),
    clicks: Type.Optional(Type.Integer()),
    lists: Type.Optional(
      Type.Array(
        Type.Object({ id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) }),
      ),
    ),
    started_at: Type.Optional(Type.String()),
    to_send: Type.Optional(Type.Integer()),
    sent: Type.Optional(Type.Integer()),
    uuid: Type.Optional(Type.String()),
    type: Type.Optional(Type.Union([Type.Literal('regular'), Type.Literal('optin')])),
    name: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
    from_email: Type.Optional(Type.String()),
    body: Type.Optional(Type.String()),
    send_at: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    content_type: Type.Optional(
      Type.Union([
        Type.Literal('richtext'),
        Type.Literal('html'),
        Type.Literal('markdown'),
        Type.Literal('plain'),
      ]),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    template_id: Type.Optional(Type.Integer()),
    messenger: Type.Optional(Type.String()),
    from: Type.Optional(Type.String()),
    to: Type.Optional(Type.String()),
  },
  { ref: 'CampaignContentRequest' },
)

export type CampaignContentRequest = Static<typeof CampaignContentRequestSchema>

export const CampaignRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
    lists: Type.Optional(Type.Array(Type.Number())),
    from_email: Type.Optional(Type.String()),
    content_type: Type.Optional(Type.String()),
    messenger: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    send_later: Type.Optional(Type.Boolean()),
    send_at: Type.Optional(
      Type.Object({
        headers: Type.Optional(Type.Array(Type.Object({}))),
        template_id: Type.Optional(Type.Number()),
      }),
    ),
  },
  { ref: 'CampaignRequest' },
)

export type CampaignRequest = Static<typeof CampaignRequestSchema>

export const CampaignUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
    lists: Type.Optional(Type.Array(Type.Integer())),
    from_email: Type.Optional(Type.String()),
    messenger: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    send_later: Type.Optional(Type.Boolean()),
    send_at: Type.Optional(Type.Object({})),
    headers: Type.Optional(Type.Array(Type.Object({}))),
    template_id: Type.Optional(Type.Integer()),
    content_type: Type.Optional(Type.String()),
    body: Type.Optional(Type.String()),
    altbody: Type.Optional(Type.String()),
    archive: Type.Optional(Type.Boolean()),
    archive_template_id: Type.Optional(Type.Integer()),
    archive_meta: Type.Optional(Type.Object({})),
  },
  { ref: 'CampaignUpdate' },
)

export type CampaignUpdate = Static<typeof CampaignUpdateSchema>

export const CampaignStatsSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    to_send: Type.Optional(Type.Integer()),
    sent: Type.Optional(Type.Integer()),
    started_at: Type.Optional(Type.String({ format: 'date' })),
    updated_at: Type.Optional(Type.String({ format: 'date' })),
    rate: Type.Optional(Type.Integer()),
    net_rate: Type.Optional(Type.Integer()),
  },
  { ref: 'CampaignStats' },
)

export type CampaignStats = Static<typeof CampaignStatsSchema>

export const CampaignAnalyticsCountSchema = Type.Object(
  {
    campaign_id: Type.Optional(Type.Integer()),
    count: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'CampaignAnalyticsCount' },
)

export type CampaignAnalyticsCount = Static<typeof CampaignAnalyticsCountSchema>

export const MediaFileObjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    uuid: Type.Optional(Type.String()),
    filename: Type.Optional(Type.String()),
    content_type: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    thumb_url: Type.Optional(Type.String()),
    thumb_uri: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
    meta: Type.Optional(Type.Object({})),
    url: Type.Optional(Type.String()),
    uri: Type.Optional(Type.String()),
  },
  { ref: 'MediaFileObject' },
)

export type MediaFileObject = Static<typeof MediaFileObjectSchema>

export const TemplateSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    body: Type.Optional(Type.String()),
    body_source: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    is_default: Type.Optional(Type.Boolean()),
  },
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const NewTemplateSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the template' }),
    type: Type.Union(
      [Type.Literal('campaign'), Type.Literal('campaign_visual'), Type.Literal('tx')],
      { description: 'Type of the template' },
    ),
    subject: Type.Optional(
      Type.String({ description: 'Subject line for the template (only for tx)' }),
    ),
    body_source: Type.Optional(
      Type.String({
        description: 'JSON source for the email-builder template (only for campaign_visual)',
      }),
    ),
    body: Type.String({ description: 'HTML body of the template' }),
  },
  { ref: 'NewTemplate' },
)

export type NewTemplate = Static<typeof NewTemplateSchema>

export const UpdateTemplateSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the template' })),
    type: Type.Optional(
      Type.Union([Type.Literal('campaign'), Type.Literal('campaign_visual'), Type.Literal('tx')], {
        description: 'Type of the template',
      }),
    ),
    subject: Type.Optional(
      Type.String({ description: 'Subject line for the template (only for tx)' }),
    ),
    body_source: Type.Optional(
      Type.String({
        description: 'JSON source for the email-builder template (only for campaign_visual)',
      }),
    ),
    body: Type.Optional(Type.String({ description: 'HTML body of the template' })),
  },
  { ref: 'UpdateTemplate' },
)

export type UpdateTemplate = Static<typeof UpdateTemplateSchema>

export const TransactionalMessageSchema = Type.Object(
  {
    subscriber_email: Type.Optional(Type.String()),
    subscriber_id: Type.Optional(Type.Integer()),
    template_id: Type.Optional(Type.Integer()),
    from_email: Type.Optional(Type.String()),
    data: Type.Optional(Type.Object({})),
    headers: Type.Optional(Type.Array(Type.Object({}))),
    messenger: Type.Optional(Type.String()),
    content_type: Type.Optional(Type.String()),
  },
  { ref: 'TransactionalMessage' },
)

export type TransactionalMessage = Static<typeof TransactionalMessageSchema>
