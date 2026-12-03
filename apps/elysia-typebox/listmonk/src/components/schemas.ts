import { t } from 'elysia'

export const LanguagePackSchema = t.Object({
  data: t.Optional(
    t.Object(
      { '_.code': t.Optional(t.String()), '_.name': t.Optional(t.String()) },
      {
        additionalProperties: t.String(),
        description:
          'Translation keys and localized strings. See i18n/en.json for the current keys.',
      },
    ),
  ),
})

export const ServerConfigSchema = t.Object({
  data: t.Optional(
    t.Object({
      messengers: t.Optional(t.Array(t.String())),
      langs: t.Optional(
        t.Array(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
      ),
      lang: t.Optional(t.String()),
      update: t.Optional(t.String()),
      needs_restart: t.Optional(t.Boolean()),
      version: t.Optional(t.String()),
    }),
  ),
})

export const DashboardChartSchema = t.Object({
  link_clicks: t.Optional(
    t.Array(
      t.Object({
        count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        date: t.Optional(t.String()),
      }),
    ),
  ),
  campaign_views: t.Optional(
    t.Array(
      t.Object({
        count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        date: t.Optional(t.String()),
      }),
    ),
  ),
})

export const DashboardCountSchema = t.Object({
  data: t.Optional(
    t.Object({
      subscribers: t.Optional(
        t.Object({
          total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          blocklisted: t.Optional(t.Object({})),
          orphans: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
      lists: t.Optional(
        t.Object({
          total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          private: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          public: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          optin_single: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          optin_double: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
      campaigns: t.Optional(
        t.Object({
          total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          by_status: t.Optional(
            t.Object({ draft: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
          ),
        }),
      ),
      messages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
})

export const SMTPSettingsSchema = t.Object({
  uuid: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  host: t.Optional(t.String()),
  hello_hostname: t.Optional(t.String()),
  port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  auth_protocol: t.Optional(t.String()),
  username: t.Optional(t.String()),
  email_headers: t.Optional(t.Array(t.Object({}))),
  max_conns: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  max_msg_retries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  idle_timeout: t.Optional(t.String()),
  wait_timeout: t.Optional(t.String()),
  tls_type: t.Optional(t.String()),
  tls_skip_verify: t.Optional(t.Boolean()),
})

export const SMTPTestSchema = t.Object({
  uuid: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  host: t.Optional(t.String()),
  hello_hostname: t.Optional(t.String()),
  port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  auth_protocol: t.Optional(t.String()),
  username: t.Optional(t.String()),
  email_headers: t.Optional(t.Array(t.Object({}))),
  max_conns: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  max_msg_retries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  idle_timeout: t.Optional(t.String()),
  wait_timeout: t.Optional(t.String()),
  tls_type: t.Optional(t.String()),
  tls_skip_verify: t.Optional(t.Boolean()),
  strEmailHeaders: t.Optional(t.String()),
  password: t.Optional(t.String()),
  email: t.Optional(t.String()),
})

export const MailBoxBouncesSchema = t.Object({
  uuid: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  type: t.Optional(t.String()),
  host: t.Optional(t.String()),
  port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  auth_protocol: t.Optional(t.String()),
  return_path: t.Optional(t.String()),
  username: t.Optional(t.String()),
  tls_enabled: t.Optional(t.Boolean()),
  tls_skip_verify: t.Optional(t.Boolean()),
  scan_interval: t.Optional(t.String()),
})

export const SettingsSchema = t.Object({
  'app.site_name': t.Optional(t.String()),
  'app.root_url': t.Optional(t.String()),
  'app.logo_url': t.Optional(t.String()),
  'app.favicon_url': t.Optional(t.String()),
  'app.from_email': t.Optional(
    t.Array(t.String({ maxLength: 2000 }), {
      minItems: 1,
      maxItems: 100,
      description:
        'Sender addresses. The first must be a literal email address and is the default for campaigns and system emails.',
    }),
  ),
  'app.notify_emails': t.Optional(t.Array(t.String())),
  'app.enable_public_subscription_page': t.Optional(t.Boolean()),
  'app.enable_public_subscription_api': t.Optional(t.Boolean({ default: false })),
  'app.enable_public_archive': t.Optional(t.Boolean()),
  'app.send_optin_confirmation': t.Optional(t.Boolean()),
  'app.check_updates': t.Optional(t.Boolean()),
  'app.lang': t.Optional(t.String()),
  'app.batch_size': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  'app.concurrency': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  'app.max_send_errors': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  'app.message_rate': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  'app.message_sliding_window': t.Optional(t.Boolean()),
  'app.message_sliding_window_duration': t.Optional(t.String()),
  'app.message_sliding_window_rate': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  'privacy.individual_tracking': t.Optional(t.Boolean()),
  'privacy.unsubscribe_header': t.Optional(t.Boolean()),
  'privacy.allow_blocklist': t.Optional(t.Boolean()),
  'privacy.allow_preferences': t.Optional(t.Boolean()),
  'privacy.allow_export': t.Optional(t.Boolean()),
  'privacy.allow_wipe': t.Optional(t.Boolean()),
  'privacy.exportable': t.Optional(t.Array(t.String())),
  'privacy.domain_blocklist': t.Optional(t.Array(t.Object({}))),
  'upload.max_file_size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Maximum size of each uploaded file in KB (1024 bytes).',
      default: 25000,
    }),
  ),
  'upload.provider': t.Optional(t.String()),
  'upload.filesystem': t.Optional(
    t.Object({ upload_path: t.Optional(t.String()), upload_uri: t.Optional(t.String()) }),
  ),
  'upload.s3': t.Optional(
    t.Object({
      url: t.Optional(t.String()),
      public_url: t.Optional(t.String()),
      aws_access_key_id: t.Optional(t.String()),
      aws_secret_access_key: t.Optional(t.String()),
      aws_default_region: t.Optional(t.String()),
      bucket: t.Optional(t.String()),
      bucket_domain: t.Optional(t.String()),
      bucket_path: t.Optional(t.String()),
      bucket_type: t.Optional(t.String()),
      expiry: t.Optional(t.String()),
    }),
  ),
  smtp: t.Optional(t.Array(SMTPSettingsSchema)),
  messengers: t.Optional(t.Array(t.Object({}))),
  'bounce.enabled': t.Optional(t.Boolean()),
  'bounce.webhooks_enabled': t.Optional(t.Boolean()),
  'bounce.count': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  'bounce.action': t.Optional(t.String()),
  'bounce.ses': t.Optional(
    t.Object({ enabled: t.Optional(t.Boolean()), topic_arns: t.Optional(t.Array(t.String())) }),
  ),
  'bounce.azure': t.Optional(
    t.Object({
      enabled: t.Optional(t.Boolean()),
      shared_secret: t.Optional(t.String()),
      shared_secret_header: t.Optional(t.String()),
    }),
  ),
  'bounce.sendgrid': t.Optional(
    t.Object({ enabled: t.Optional(t.Boolean()), key: t.Optional(t.String()) }),
  ),
  'bounce.forwardemail': t.Optional(
    t.Object({ enabled: t.Optional(t.Boolean()), key: t.Optional(t.String()) }),
  ),
  'bounce.postmark': t.Optional(
    t.Object({
      enabled: t.Optional(t.Boolean()),
      username: t.Optional(t.String()),
      password: t.Optional(t.String()),
    }),
  ),
  'bounce.lettermint': t.Optional(
    t.Object({ enabled: t.Optional(t.Boolean()), key: t.Optional(t.String()) }),
  ),
  'bounce.mailboxes': t.Optional(t.Array(MailBoxBouncesSchema)),
  'appearance.admin.custom_css': t.Optional(t.String()),
  'appearance.admin.custom_js': t.Optional(t.String()),
  'appearance.public.custom_css': t.Optional(t.String()),
  'appearance.public.custom_js': t.Optional(t.String()),
})

export const SubscriberProfileSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uuid: t.Optional(t.String()),
  email: t.Optional(t.String()),
  name: t.Optional(t.String()),
  attribs: t.Optional(t.Object({})),
  status: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
})

export const SubscriptionsSchema = t.Object({
  subscription_status: t.Optional(t.String()),
  name: t.Optional(t.String()),
  type: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
})

export const SubscriberDataSchema = t.Object({
  email: t.Optional(t.String()),
  profile: t.Optional(t.Array(SubscriberProfileSchema)),
  subscriptions: t.Optional(t.Array(SubscriptionsSchema)),
  campaign_views: t.Optional(t.Array(t.Object({}))),
  link_clicks: t.Optional(t.Array(t.Object({}))),
})

export const SubscriberSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  uuid: t.Optional(t.String()),
  email: t.Optional(t.String()),
  name: t.Optional(t.String()),
  attribs: t.Optional(t.Object({})),
  status: t.Optional(t.String()),
  lists: t.Optional(
    t.Array(
      t.Object({
        subscription_status: t.Optional(t.String()),
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        uuid: t.Optional(t.String()),
        name: t.Optional(t.String()),
        type: t.Optional(t.String()),
        tags: t.Optional(t.Array(t.String())),
        created_at: t.Optional(t.String()),
        updated_at: t.Optional(t.String()),
      }),
    ),
  ),
})

export const NewSubscriberSchema = t.Object({
  email: t.Optional(t.String()),
  name: t.Optional(t.String()),
  status: t.Optional(t.String()),
  lists: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  list_uuids: t.Optional(t.Array(t.String())),
  preconfirm_subscriptions: t.Optional(t.Boolean()),
  attribs: t.Optional(t.Object({})),
})

export const UpdateSubscriberSchema = t.Object({
  email: t.Optional(t.String()),
  name: t.Optional(t.String()),
  status: t.Optional(t.String()),
  lists: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  list_uuids: t.Optional(t.Array(t.String())),
  preconfirm_subscriptions: t.Optional(t.Boolean()),
  attribs: t.Optional(t.Object({})),
})

export const SubscriberQueryRequestSchema = t.Object({
  query: t.Optional(t.String()),
  ids: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'The ids of the subscribers to be modified.',
    }),
  ),
  action: t.Optional(
    t.UnionEnum(['add', 'remove', 'unsubscribe'], {
      description: 'Whether to add, remove, or unsubscribe the users.',
      default: undefined,
    }),
  ),
  target_list_ids: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The ids of the lists to be modified.' }),
  ),
  status: t.Optional(
    t.UnionEnum(['confirmed', 'unconfirmed', 'unsubscribed'], {
      description: 'confirmed, unconfirmed, or unsubscribed status.',
      default: undefined,
    }),
  ),
})

export const BounceSchema = t.Object({
  results: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        type: t.Optional(t.String()),
        source: t.Optional(t.String()),
        meta: t.Optional(t.Object({})),
        created_at: t.Optional(t.String()),
        email: t.Optional(t.String()),
        subscriber_uuid: t.Optional(t.String()),
        subscriber_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        campaign: t.Optional(
          t.Object({
            id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            name: t.Optional(t.String()),
          }),
        ),
        campaign_uuid: t.Optional(t.String()),
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
})

export const ListSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  uuid: t.Optional(t.String()),
  name: t.Optional(t.String()),
  type: t.Optional(t.String()),
  optin: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  subscriber_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
})

export const NewListSchema = t.Object({
  name: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['public', 'private'], { default: undefined })),
  optin: t.Optional(t.UnionEnum(['single', 'double'], { default: undefined })),
  tags: t.Optional(t.Array(t.String())),
  description: t.Optional(t.String()),
})

export const ImportStatusSchema = t.Object({
  data: t.Optional(
    t.Object({
      name: t.Optional(t.String()),
      total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      imported: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      status: t.Optional(t.String()),
    }),
  ),
})

export const CampaignSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  CampaignID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  views: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  clicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lists: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String()),
      }),
    ),
  ),
  started_at: t.Optional(t.String()),
  to_send: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uuid: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['regular', 'optin'], { default: undefined })),
  name: t.Optional(t.String()),
  subject: t.Optional(t.String()),
  from_email: t.Optional(t.String()),
  body: t.Optional(t.String()),
  send_at: t.Optional(t.String()),
  status: t.Optional(t.String()),
  content_type: t.Optional(
    t.UnionEnum(['richtext', 'html', 'markdown', 'plain'], { default: undefined }),
  ),
  tags: t.Optional(t.Array(t.String())),
  template_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  messenger: t.Optional(t.String()),
})

export const CampaignContentRequestSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  CampaignID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  views: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  clicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lists: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String()),
      }),
    ),
  ),
  started_at: t.Optional(t.String()),
  to_send: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uuid: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['regular', 'optin'], { default: undefined })),
  name: t.Optional(t.String()),
  subject: t.Optional(t.String()),
  from_email: t.Optional(t.String()),
  body: t.Optional(t.String()),
  send_at: t.Optional(t.String()),
  status: t.Optional(t.String()),
  content_type: t.Optional(
    t.UnionEnum(['richtext', 'html', 'markdown', 'plain'], { default: undefined }),
  ),
  tags: t.Optional(t.Array(t.String())),
  template_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  messenger: t.Optional(t.String()),
  from: t.Optional(t.String()),
  to: t.Optional(t.String()),
})

export const CampaignRequestSchema = t.Object({
  name: t.Optional(t.String()),
  subject: t.Optional(t.String()),
  lists: t.Optional(t.Array(t.Number())),
  from_email: t.Optional(t.String()),
  content_type: t.Optional(t.String()),
  messenger: t.Optional(t.String()),
  type: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  send_later: t.Optional(t.Boolean()),
  send_at: t.Optional(
    t.Object({ headers: t.Optional(t.Array(t.Object({}))), template_id: t.Optional(t.Number()) }),
  ),
})

export const CampaignUpdateSchema = t.Object({
  name: t.Optional(t.String()),
  subject: t.Optional(t.String()),
  lists: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  from_email: t.Optional(t.String()),
  messenger: t.Optional(t.String()),
  type: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  send_later: t.Optional(t.Boolean()),
  send_at: t.Optional(t.Object({})),
  headers: t.Optional(t.Array(t.Object({}))),
  template_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  content_type: t.Optional(t.String()),
  body: t.Optional(t.String()),
  altbody: t.Optional(t.String()),
  archive: t.Optional(t.Boolean()),
  archive_template_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  archive_meta: t.Optional(t.Object({})),
})

export const CampaignStatsSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: t.Optional(t.String()),
  to_send: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  started_at: t.Optional(t.Date()),
  updated_at: t.Optional(t.Date()),
  rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  net_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CampaignAnalyticsCountSchema = t.Object({
  campaign_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  timestamp: t.Optional(t.Date()),
})

export const MediaFileObjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uuid: t.Optional(t.String()),
  filename: t.Optional(t.String()),
  content_type: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
  thumb_url: t.Optional(t.String()),
  thumb_uri: t.Optional(t.String()),
  provider: t.Optional(t.String()),
  meta: t.Optional(t.Object({})),
  url: t.Optional(t.String()),
  uri: t.Optional(t.String()),
})

export const TemplateSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  name: t.Optional(t.String()),
  body: t.Optional(t.String()),
  body_source: t.Optional(t.String()),
  subject: t.Optional(t.String()),
  type: t.Optional(t.String()),
  is_default: t.Optional(t.Boolean()),
})

export const NewTemplateSchema = t.Object({
  name: t.String({ description: 'Name of the template' }),
  type: t.UnionEnum(['campaign', 'campaign_visual', 'tx'], {
    description: 'Type of the template',
    default: undefined,
  }),
  subject: t.Optional(t.String({ description: 'Subject line for the template (only for tx)' })),
  body_source: t.Optional(
    t.String({
      description: 'JSON source for the email-builder template (only for campaign_visual)',
    }),
  ),
  body: t.String({ description: 'HTML body of the template' }),
})

export const UpdateTemplateSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the template' })),
  type: t.Optional(
    t.UnionEnum(['campaign', 'campaign_visual', 'tx'], {
      description: 'Type of the template',
      default: undefined,
    }),
  ),
  subject: t.Optional(t.String({ description: 'Subject line for the template (only for tx)' })),
  body_source: t.Optional(
    t.String({
      description: 'JSON source for the email-builder template (only for campaign_visual)',
    }),
  ),
  body: t.Optional(t.String({ description: 'HTML body of the template' })),
})

export const TransactionalMessageSchema = t.Object({
  subscriber_email: t.Optional(t.String()),
  subscriber_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  template_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  from_email: t.Optional(t.String()),
  data: t.Optional(t.Object({})),
  headers: t.Optional(t.Array(t.Object({}))),
  messenger: t.Optional(t.String()),
  content_type: t.Optional(t.String()),
})
