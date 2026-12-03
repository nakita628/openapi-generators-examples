import { t } from 'elysia'

export const APIErrorSchema = t.Union([
  t.Object(
    {
      StatusCode: t.Number({ title: 'Status code', description: 'Response HTTP status code' }),
      code: t.Number({ title: 'Code', description: 'API error code' }),
      details: t.Array(t.Number(), {
        title: 'Details',
        description: 'Additional error-specific information',
      }),
      duration: t.String({ title: 'Duration', description: 'Request duration' }),
      exception_fields: t.Optional(
        t.Record(t.String(), t.String(), {
          title: 'Exception fields',
          description: 'Additional error info',
        }),
      ),
      message: t.String({ title: 'Message', description: 'Message describing an error' }),
      more_info: t.String({ title: 'More info', description: 'URL with additional information' }),
    },
    { title: 'Error response' },
  ),
  t.Null(),
])

export const APNConfigFieldsSchema = t.Object({
  auth_key: t.Optional(t.String()),
  auth_type: t.Optional(t.String()),
  bundle_id: t.Optional(t.String()),
  development: t.Boolean(),
  enabled: t.Boolean(),
  host: t.Optional(t.String()),
  key_id: t.Optional(t.String()),
  notification_template: t.String(),
  p12_cert: t.Optional(t.String()),
  team_id: t.Optional(t.String()),
})

export const APNConfigRequestSchema = t.Object({
  Disabled: t.Optional(t.Boolean({ writeOnly: true })),
  auth_key: t.Optional(t.String()),
  auth_type: t.Optional(t.UnionEnum(['certificate', 'token'], { default: undefined })),
  bundle_id: t.Optional(t.String()),
  development: t.Optional(t.Boolean()),
  host: t.Optional(t.String()),
  key_id: t.Optional(t.String()),
  notification_template: t.Optional(t.String()),
  p12_cert: t.Optional(t.String()),
  team_id: t.Optional(t.String()),
})

export const ActionSchema = t.Union([
  t.Object({
    name: t.String(),
    style: t.Optional(t.String()),
    text: t.String(),
    type: t.String(),
    value: t.Optional(t.String()),
  }),
  t.Null(),
])

export const ActionRequestSchema = t.Union([
  t.Object({
    name: t.Optional(t.String()),
    style: t.Optional(t.String()),
    text: t.Optional(t.String()),
    type: t.Optional(t.String()),
    value: t.Optional(t.String()),
  }),
  t.Null(),
])

export const AgoraCallSchema = t.Object({ channel: t.String() })

export const AnyEventSchema = t.Union([
  t.Object({ created_at: t.Date(), type: t.String() }, { title: 'AnyEvent' }),
  t.Null(),
])

export const ConfigSchema = t.Object({
  app_certificate: t.String(),
  app_id: t.String(),
  default_role: t.Optional(
    t.UnionEnum(['attendee', 'publisher', 'subscriber', 'admin'], { default: undefined }),
  ),
  role_map: t.Optional(t.Record(t.String(), t.String())),
})

export const LabelThresholdsSchema = t.Object({
  block: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      title: 'Block',
      description: 'Threshold for automatic message block',
    }),
  ),
  flag: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      title: 'Flag',
      description: 'Threshold for automatic message flag',
    }),
  ),
})

export const ThresholdsSchema = t.Object(
  {
    explicit: t.Optional(LabelThresholdsSchema),
    spam: t.Optional(LabelThresholdsSchema),
    toxic: t.Optional(LabelThresholdsSchema),
  },
  { title: 'Auto moderation thresholds', description: 'Sets thresholds for AI moderation' },
)

export const ChannelConfigSchema = t.Object({
  automod: t.UnionEnum(['disabled', 'simple', 'AI'], { default: undefined }),
  automod_behavior: t.UnionEnum(['flag', 'block'], { default: undefined }),
  automod_thresholds: t.Optional(ThresholdsSchema),
  blocklist: t.Optional(t.String()),
  blocklist_behavior: t.Optional(t.UnionEnum(['flag', 'block'], { default: undefined })),
  commands: t.Array(t.String(), {
    title: 'Commands',
    description: 'List of commands that channel supports',
  }),
  connect_events: t.Boolean(),
  created_at: t.Date(),
  custom_events: t.Boolean(),
  max_message_length: t.Number({ maximum: 20000 }),
  message_retention: t.String(),
  mutes: t.Boolean(),
  name: t.String(),
  push_notifications: t.Boolean(),
  quotes: t.Boolean(),
  reactions: t.Boolean(),
  read_events: t.Boolean(),
  reminders: t.Boolean(),
  replies: t.Boolean(),
  search: t.Boolean(),
  typing_events: t.Boolean(),
  updated_at: t.Date(),
  uploads: t.Boolean(),
  url_enrichment: t.Boolean(),
})

export const FileUploadConfigSchema = t.Object({
  allowed_file_extensions: t.Array(t.String()),
  allowed_mime_types: t.Array(t.String()),
  blocked_file_extensions: t.Array(t.String()),
  blocked_mime_types: t.Array(t.String()),
})

export const PolicySchema = t.Object({
  action: t.Number(),
  created_at: t.Date(),
  name: t.String(),
  owner: t.Boolean(),
  priority: t.Number(),
  resources: t.Array(t.String()),
  roles: t.Array(t.String()),
  updated_at: t.Date(),
})

export const FirebaseConfigFieldsSchema = t.Object({
  apn_template: t.String(),
  credentials_json: t.Optional(t.String()),
  data_template: t.String(),
  enabled: t.Boolean(),
  notification_template: t.String(),
  server_key: t.Optional(t.String()),
})

export const HuaweiConfigFieldsSchema = t.Object({
  enabled: t.Boolean(),
  id: t.Optional(t.String()),
  secret: t.Optional(t.String()),
})

export const PushProviderSchema = t.Union([
  t.Object({
    apn_auth_key: t.Optional(t.String()),
    apn_auth_type: t.Optional(t.String()),
    apn_development: t.Optional(t.Boolean()),
    apn_host: t.Optional(t.String()),
    apn_key_id: t.Optional(t.String()),
    apn_notification_template: t.Optional(t.String()),
    apn_p12_cert: t.Optional(t.String()),
    apn_team_id: t.Optional(t.String()),
    apn_topic: t.Optional(t.String()),
    created_at: t.Date(),
    description: t.Optional(t.String({ maxLength: 128 })),
    disabled_at: t.Optional(t.Date()),
    disabled_reason: t.Optional(t.String({ maxLength: 255 })),
    firebase_apn_template: t.Optional(t.String()),
    firebase_credentials: t.Optional(t.String()),
    firebase_data_template: t.Optional(t.String()),
    firebase_notification_template: t.Optional(t.String()),
    firebase_server_key: t.Optional(t.String()),
    huawei_app_id: t.Optional(t.String()),
    huawei_app_secret: t.Optional(t.String()),
    name: t.String({ minLength: 1, maxLength: 36 }),
    type: t.Number(),
    updated_at: t.Date(),
    xiaomi_app_secret: t.Optional(t.String()),
    xiaomi_package_name: t.Optional(t.String()),
  }),
  t.Null(),
])

export const XiaomiConfigFieldsSchema = t.Object({
  enabled: t.Boolean(),
  package_name: t.Optional(t.String()),
  secret: t.Optional(t.String()),
})

export const PushNotificationFieldsSchema = t.Object({
  apn: APNConfigFieldsSchema,
  firebase: FirebaseConfigFieldsSchema,
  huawei: HuaweiConfigFieldsSchema,
  offline_only: t.Boolean(),
  providers: t.Optional(t.Array(PushProviderSchema)),
  version: t.String(),
  xiaomi: XiaomiConfigFieldsSchema,
})

export const AppSchema = t.Object({
  agora_options: t.Optional(ConfigSchema),
  async_url_enrich_enabled: t.Boolean(),
  auto_translation_enabled: t.Optional(t.Boolean()),
  before_message_send_hook_url: t.Optional(t.String()),
  campaign_enabled: t.Boolean(),
  cdn_expiration_seconds: t.Number(),
  channel_configs: t.Record(t.String(), ChannelConfigSchema, {
    title: 'Channel configs',
    description: 'Object with channel configs',
  }),
  custom_action_handler_url: t.String(),
  disable_auth_checks: t.Boolean(),
  disable_permissions_checks: t.Boolean(),
  enforce_unique_usernames: t.String(),
  file_upload_config: FileUploadConfigSchema,
  grants: t.Record(t.String(), t.Array(t.String())),
  hms_options: t.Optional(ConfigSchema),
  image_moderation_enabled: t.Boolean(),
  image_moderation_labels: t.Optional(t.Array(t.String())),
  image_upload_config: FileUploadConfigSchema,
  multi_tenant_enabled: t.Boolean(),
  name: t.String(),
  organization: t.String(),
  permission_version: t.String(),
  policies: t.Record(t.String(), t.Array(PolicySchema)),
  push_notifications: PushNotificationFieldsSchema,
  reminders_interval: t.Number(),
  revoke_tokens_issued_before: t.Optional(t.Date()),
  search_backend: t.UnionEnum(['elasticsearch', 'postgres', 'disabled'], {
    title: 'Search Backend',
    description: 'Backend implementation used for search',
    default: undefined,
  }),
  sqs_key: t.String(),
  sqs_secret: t.String(),
  sqs_url: t.String(),
  suspended: t.Boolean(),
  suspended_explanation: t.String(),
  user_search_disallowed_roles: t.Array(t.String()),
  video_provider: t.String(),
  webhook_events: t.Array(t.String()),
  webhook_url: t.String(),
})

export const AsyncModerationCallbackConfigRequestSchema = t.Object({
  mode: t.Optional(
    t.UnionEnum(['CALLBACK_MODE_NONE', 'CALLBACK_MODE_REST', 'CALLBACK_MODE_TWIRP'], {
      default: undefined,
    }),
  ),
  server_url: t.Optional(t.String()),
})

export const AsyncModerationConfigurationRequestSchema = t.Object({
  callback: t.Optional(AsyncModerationCallbackConfigRequestSchema),
  timeout_ms: t.Optional(t.Number()),
})

export const FieldSchema = t.Union([
  t.Object({ short: t.Boolean(), title: t.String(), value: t.String() }),
  t.Null(),
])

export const ImageDataSchema = t.Object({
  frames: t.String(),
  height: t.String(),
  size: t.String(),
  url: t.String(),
  width: t.String(),
})

export const ImagesSchema = t.Object({
  fixed_height: ImageDataSchema,
  fixed_height_downsampled: ImageDataSchema,
  fixed_height_still: ImageDataSchema,
  fixed_width: ImageDataSchema,
  fixed_width_downsampled: ImageDataSchema,
  fixed_width_still: ImageDataSchema,
  original: ImageDataSchema,
})

export const AttachmentSchema = t.Union([
  t.Object(
    {
      actions: t.Optional(t.Array(ActionSchema)),
      asset_url: t.Optional(t.String()),
      author_icon: t.Optional(t.String()),
      author_link: t.Optional(t.String()),
      author_name: t.Optional(t.String()),
      color: t.Optional(t.String()),
      fallback: t.Optional(t.String()),
      fields: t.Optional(t.Array(FieldSchema)),
      footer: t.Optional(t.String()),
      footer_icon: t.Optional(t.String()),
      giphy: t.Optional(ImagesSchema),
      image_url: t.Optional(t.String()),
      og_scrape_url: t.Optional(t.String()),
      original_height: t.Optional(t.Number()),
      original_width: t.Optional(t.Number()),
      pretext: t.Optional(t.String()),
      text: t.Optional(t.String()),
      thumb_url: t.Optional(t.String()),
      title: t.Optional(t.String()),
      title_link: t.Optional(t.String()),
      type: t.Optional(
        t.String({ title: 'Type', description: 'Attachment type (e.g. image, video, url)' }),
      ),
    },
    { title: 'Attachment' },
  ),
  t.Null(),
])

export const FieldRequestSchema = t.Union([
  t.Object({
    short: t.Optional(t.Boolean()),
    title: t.Optional(t.String()),
    value: t.Optional(t.String()),
  }),
  t.Null(),
])

export const ImageDataRequestSchema = t.Object({
  frames: t.Optional(t.String()),
  height: t.Optional(t.String()),
  size: t.Optional(t.String()),
  url: t.Optional(t.String()),
  width: t.Optional(t.String()),
})

export const ImagesRequestSchema = t.Object({
  fixed_height: t.Optional(ImageDataRequestSchema),
  fixed_height_downsampled: t.Optional(ImageDataRequestSchema),
  fixed_height_still: t.Optional(ImageDataRequestSchema),
  fixed_width: t.Optional(ImageDataRequestSchema),
  fixed_width_downsampled: t.Optional(ImageDataRequestSchema),
  fixed_width_still: t.Optional(ImageDataRequestSchema),
  original: t.Optional(ImageDataRequestSchema),
})

export const AttachmentRequestSchema = t.Union([
  t.Object(
    {
      actions: t.Optional(t.Array(ActionRequestSchema)),
      asset_url: t.Optional(t.String()),
      author_icon: t.Optional(t.String()),
      author_link: t.Optional(t.String()),
      author_name: t.Optional(t.String()),
      color: t.Optional(t.String()),
      fallback: t.Optional(t.String()),
      fields: t.Optional(t.Array(FieldRequestSchema)),
      footer: t.Optional(t.String()),
      footer_icon: t.Optional(t.String()),
      giphy: t.Optional(ImagesRequestSchema),
      image_url: t.Optional(t.String()),
      og_scrape_url: t.Optional(t.String()),
      original_height: t.Optional(t.Number()),
      original_width: t.Optional(t.Number()),
      pretext: t.Optional(t.String()),
      text: t.Optional(t.String()),
      thumb_url: t.Optional(t.String()),
      title: t.Optional(t.String()),
      title_link: t.Optional(t.String()),
      type: t.Optional(
        t.String({ title: 'Type', description: 'Attachment type (e.g. image, video, url)' }),
      ),
    },
    { title: 'Attachment' },
  ),
  t.Null(),
])

export const FlagMessageDetailsSchema = t.Object({
  pin_changed: t.Optional(t.Boolean()),
  should_enrich: t.Optional(t.Boolean()),
  skip_push: t.Optional(t.Boolean()),
  updated_by_id: t.Optional(t.String()),
})

export const ModerationResponseSchema = t.Object({
  action: t.String(),
  explicit: t.Number({ format: 'float' }),
  spam: t.Number({ format: 'float' }),
  toxic: t.Number({ format: 'float' }),
})

export const MessageModerationResultSchema = t.Object({
  action: t.String(),
  ai_moderation_response: t.Optional(ModerationResponseSchema),
  blocked_word: t.Optional(t.String()),
  blocklist_name: t.Optional(t.String()),
  created_at: t.Date(),
  message_id: t.String(),
  moderated_by: t.Optional(t.String()),
  moderation_thresholds: t.Optional(ThresholdsSchema),
  updated_at: t.Date(),
  user_bad_karma: t.Boolean(),
  user_karma: t.Number({ format: 'float' }),
})

export const AutomodDetailsSchema = t.Object({
  action: t.Optional(t.String()),
  image_labels: t.Optional(t.Array(t.String())),
  message_details: t.Optional(FlagMessageDetailsSchema),
  original_message_type: t.Optional(t.String()),
  result: t.Optional(MessageModerationResultSchema),
})

export const PushNotificationSettingsRequestSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  disabled_until: t.Optional(t.Date()),
})

export const UserObjectRequestSchema = t.Object(
  {
    ban_expires: t.Optional(
      t.Date({ title: 'Ban expires', description: 'Expiration date of the ban' }),
    ),
    banned: t.Optional(
      t.Boolean({ title: 'Banned', description: 'Whether a user is banned or not' }),
    ),
    id: t.String({ title: 'ID', description: 'Unique user identifier' }),
    invisible: t.Optional(t.Boolean()),
    language: t.Optional(
      t.String({ title: 'Language', description: 'Preferred language of a user' }),
    ),
    push_notifications: t.Optional(PushNotificationSettingsRequestSchema),
    revoke_tokens_issued_before: t.Optional(
      t.Date({ title: 'Revoke tokens issued before', description: 'Revocation date for tokens' }),
    ),
    role: t.Optional(
      t.String({ title: 'Role', description: 'Determines the set of user permissions' }),
    ),
    teams: t.Optional(
      t.Array(t.String(), { title: 'Teams', description: 'List of teams user is a part of' }),
    ),
  },
  { title: 'User object', description: 'Represents chat user' },
)

export const BanRequestSchema = t.Union([
  t.Object({
    banned_by: t.Optional(UserObjectRequestSchema),
    banned_by_id: t.Optional(
      t.String({ title: 'Banned by ID', description: 'User ID who issued a ban' }),
    ),
    id: t.Optional(t.String({ title: 'ID', description: 'Channel ID to ban user in' })),
    ip_ban: t.Optional(
      t.Boolean({ title: 'IP ban', description: 'Whether to perform IP ban or not' }),
    ),
    reason: t.Optional(t.String({ title: 'Reason', description: 'Ban reason' })),
    shadow: t.Optional(
      t.Boolean({ title: 'Shadow', description: 'Whether to perform shadow ban or not' }),
    ),
    target_user_id: t.String({ title: 'Target user ID', description: 'ID of user to ban' }),
    timeout: t.Optional(
      t.Number({
        title: 'Timeout',
        description: 'Timeout of ban in minutes. User will be unbanned after this period of time',
      }),
    ),
    type: t.Optional(t.String({ title: 'Type', description: 'Channel type to ban user in' })),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const PushNotificationSettingsSchema = t.Object({
  disabled: t.Optional(t.Boolean()),
  disabled_until: t.Optional(t.Date()),
})

export const UserObjectSchema = t.Object(
  {
    ban_expires: t.Optional(
      t.Date({ title: 'Ban expires', description: 'Expiration date of the ban' }),
    ),
    banned: t.Boolean({ title: 'Banned', description: 'Whether a user is banned or not' }),
    created_at: t.ReadonlyOptional(
      t.Date({ title: 'Created at', description: 'Date/time of creation', readOnly: true }),
    ),
    deactivated_at: t.ReadonlyOptional(
      t.Date({ title: 'Deactivated at', description: 'Date of deactivation', readOnly: true }),
    ),
    deleted_at: t.ReadonlyOptional(
      t.Date({ title: 'Deleted at', description: 'Date/time of deletion', readOnly: true }),
    ),
    id: t.String({ title: 'ID', description: 'Unique user identifier' }),
    invisible: t.Optional(t.Boolean()),
    language: t.Optional(
      t.String({ title: 'Language', description: 'Preferred language of a user' }),
    ),
    last_active: t.ReadonlyOptional(
      t.Date({ title: 'Last active', description: 'Date of last activity', readOnly: true }),
    ),
    online: t.Readonly(
      t.Boolean({ title: 'Online', description: 'Whether a user online or not', readOnly: true }),
    ),
    push_notifications: t.Optional(PushNotificationSettingsSchema),
    revoke_tokens_issued_before: t.Optional(
      t.Date({ title: 'Revoke tokens issued before', description: 'Revocation date for tokens' }),
    ),
    role: t.String({ title: 'Role', description: 'Determines the set of user permissions' }),
    teams: t.Optional(
      t.Array(t.String(), { title: 'Teams', description: 'List of teams user is a part of' }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({ title: 'Updated at', description: 'Date/time of the last update', readOnly: true }),
    ),
  },
  { title: 'User object', description: 'Represents chat user' },
)

export const CommandSchema = t.Union([
  t.Object(
    {
      args: t.String({
        title: 'Arguments',
        description: 'Arguments help text, shown in commands auto-completion',
      }),
      created_at: t.ReadonlyOptional(
        t.Date({ title: 'Created at', description: 'Date/time of creation', readOnly: true }),
      ),
      description: t.String({
        title: 'Description',
        description: 'Description, shown in commands auto-completion',
      }),
      name: t.String({ title: 'Name', description: 'Unique command name' }),
      set: t.String({ title: 'Set', description: 'Set name used for grouping commands' }),
      updated_at: t.ReadonlyOptional(
        t.Date({
          title: 'Updated at',
          description: 'Date/time of the last update',
          readOnly: true,
        }),
      ),
    },
    { title: 'Command', description: 'Represents custom chat command' },
  ),
  t.Null(),
])

export const ChannelConfigWithInfoSchema = t.Object({
  automod: t.UnionEnum(['disabled', 'simple', 'AI'], { default: undefined }),
  automod_behavior: t.UnionEnum(['flag', 'block'], { default: undefined }),
  automod_thresholds: t.Optional(ThresholdsSchema),
  blocklist: t.Optional(t.String()),
  blocklist_behavior: t.Optional(t.UnionEnum(['flag', 'block'], { default: undefined })),
  commands: t.Array(CommandSchema),
  connect_events: t.Boolean(),
  created_at: t.Date(),
  custom_events: t.Boolean(),
  grants: t.Optional(t.Record(t.String(), t.Array(t.String()), { title: 'Grants' })),
  max_message_length: t.Number({ maximum: 20000 }),
  message_retention: t.String(),
  mutes: t.Boolean(),
  name: t.String(),
  push_notifications: t.Boolean(),
  quotes: t.Boolean(),
  reactions: t.Boolean(),
  read_events: t.Boolean(),
  reminders: t.Boolean(),
  replies: t.Boolean(),
  search: t.Boolean(),
  typing_events: t.Boolean(),
  updated_at: t.Date(),
  uploads: t.Boolean(),
  url_enrichment: t.Boolean(),
})

export const ChannelMemberSchema = t.Union([
  t.Object(
    {
      ban_expires: t.Optional(
        t.Date({ title: 'Ban expires', description: 'Expiration date of the ban' }),
      ),
      banned: t.Boolean({
        title: 'Banned',
        description: 'Whether member is banned this channel or not',
      }),
      channel_role: t.String({
        title: 'Channel Role',
        description: 'Role of the member in the channel',
      }),
      created_at: t.Date({ title: 'Created at', description: 'Date/time of creation' }),
      deleted_at: t.Optional(t.Date()),
      invite_accepted_at: t.Optional(
        t.Date({ title: 'Invited accepted at', description: 'Date when invite was accepted' }),
      ),
      invite_rejected_at: t.Optional(
        t.Date({ title: 'Invited rejected at', description: 'Date when invite was rejected' }),
      ),
      invited: t.Optional(
        t.Boolean({ title: 'Invited', description: 'Whether member was invited or not' }),
      ),
      is_moderator: t.Optional(
        t.Boolean({
          title: 'Is moderator',
          description: 'Whether member is channel moderator or not',
        }),
      ),
      role: t.Optional(
        t.UnionEnum(['member', 'moderator', 'admin', 'owner'], {
          title: 'Role',
          description:
            'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
          default: undefined,
        }),
      ),
      shadow_banned: t.Boolean({
        title: 'Shadow banned',
        description: 'Whether member is shadow banned in this channel or not',
      }),
      updated_at: t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
      user: t.Optional(UserObjectSchema),
      user_id: t.Optional(t.String({ title: 'User ID' })),
    },
    { title: 'Channel member' },
  ),
  t.Null(),
])

export const ChannelResponseSchema = t.Object(
  {
    auto_translation_enabled: t.Optional(
      t.Boolean({
        title: 'Auto translation',
        description: 'Whether auto translation is enabled or not',
      }),
    ),
    auto_translation_language: t.Optional(
      t.String({
        title: 'Auto translation language',
        description: 'Language to translate to when auto translation is active',
      }),
    ),
    cid: t.String({ title: 'CID', description: 'Channel CID (<type>:<id>)' }),
    config: t.Optional(ChannelConfigWithInfoSchema),
    cooldown: t.Optional(
      t.Number({ title: 'Cooldown', description: 'Cooldown period after sending each message' }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created at', description: 'Date/time of creation' })),
    created_by: t.Optional(UserObjectSchema),
    deleted_at: t.Optional(t.Date({ title: 'Deleted at', description: 'Date/time of deletion' })),
    disabled: t.Boolean(),
    frozen: t.Boolean({ title: 'Frozen', description: 'Whether channel is frozen or not' }),
    hidden: t.Optional(
      t.Boolean({
        title: 'Hidden',
        description: 'Whether this channel is hidden by current user or not',
      }),
    ),
    hide_messages_before: t.Optional(
      t.Date({
        title: 'Hide messages before',
        description: 'Date since when the message history is accessible',
      }),
    ),
    id: t.String({ title: 'ID', description: 'Channel unique ID' }),
    last_message_at: t.Optional(
      t.Date({ title: 'Last message at', description: 'Date of the last message sent' }),
    ),
    member_count: t.Optional(
      t.Number({ title: 'Member count', description: 'Number of members in the channel' }),
    ),
    members: t.Optional(
      t.Array(ChannelMemberSchema, {
        title: 'Members',
        description: 'List of channel members (max 100)',
      }),
    ),
    mute_expires_at: t.Optional(
      t.Date({ title: 'Mute expires at', description: 'Date of mute expiration' }),
    ),
    muted: t.Optional(
      t.Boolean({ title: 'Muted', description: 'Whether this channel is muted or not' }),
    ),
    own_capabilities: t.Optional(
      t.Array(t.String(), {
        title: 'Own Capabilities',
        description: 'List of channel capabilities of authenticated user',
      }),
    ),
    team: t.Optional(
      t.String({ title: 'Team', description: 'Team the channel belongs to (multi-tenant only)' }),
    ),
    truncated_at: t.Optional(
      t.Date({
        title: 'Truncated At',
        description: 'Date of the latest truncation of the channel',
      }),
    ),
    truncated_by: t.Optional(UserObjectSchema),
    type: t.String({ title: 'Type', description: 'Type of the channel' }),
    updated_at: t.Optional(
      t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
    ),
  },
  { title: 'Channel', description: 'Represents channel in chat' },
)

export const BanResponseSchema = t.Union([
  t.Object({
    banned_by: t.Optional(UserObjectSchema),
    channel: t.Optional(ChannelResponseSchema),
    created_at: t.Date(),
    expires: t.Optional(t.Date()),
    reason: t.Optional(t.String()),
    shadow: t.Optional(t.Boolean()),
    user: t.Optional(UserObjectSchema),
  }),
  t.Null(),
])

export const BlockListSchema = t.Object(
  {
    created_at: t.Optional(t.Date({ title: 'Created at', description: 'Date/time of creation' })),
    name: t.String({ title: 'Name', description: 'Block list name' }),
    updated_at: t.Optional(
      t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
    ),
    words: t.Array(t.String(), { title: 'Words', description: 'List of words to block' }),
  },
  { title: 'Block list', description: 'Block list contains restricted words' },
)

export const HMSCallSchema = t.Object({ room_id: t.String(), room_name: t.String() })

export const CallSchema = t.Object({
  agora: t.Optional(AgoraCallSchema),
  hms: t.Optional(HMSCallSchema),
  id: t.String(),
  provider: t.String(),
  type: t.String(),
})

export const CampaignSchema = t.Object({
  attachments: t.Array(AttachmentSchema),
  channel_type: t.String({ maxLength: 64 }),
  completed_at: t.Optional(t.Date()),
  created_at: t.Date(),
  defaults: t.Record(t.String(), t.String()),
  description: t.String({ maxLength: 1024 }),
  details: t.Optional(t.String()),
  errored_messages: t.Optional(t.Number()),
  failed_at: t.Optional(t.Date()),
  id: t.String(),
  name: t.String({ maxLength: 256 }),
  resumed_at: t.Optional(t.Date()),
  scheduled_at: t.Optional(t.Date()),
  scheduled_for: t.Optional(t.Date()),
  segment_id: t.String(),
  sender_id: t.String(),
  sent_messages: t.Optional(t.Number()),
  status: t.Optional(t.String()),
  stopped_at: t.Optional(t.Date()),
  task_id: t.Optional(t.String()),
  text: t.String(),
  updated_at: t.Date(),
})

export const CampaignDataRequestSchema = t.Object({
  attachments: t.Optional(t.Array(AttachmentRequestSchema)),
  channel_type: t.Optional(t.String({ maxLength: 64 })),
  defaults: t.Optional(t.Record(t.String(), t.String())),
  description: t.Optional(t.String({ maxLength: 1024 })),
  name: t.String({ maxLength: 256 }),
  segment_id: t.String(),
  sender_id: t.String(),
  text: t.String(),
})

export const CampaignSortFieldSchema = t.Object({ field: t.String(), value: t.Unknown() })

export const CampaignSortSchema = t.Object({
  direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  fields: t.Array(CampaignSortFieldSchema),
})

export const CampaignUpdateableFieldsRequestSchema = t.Object({
  attachments: t.Optional(t.Array(AttachmentRequestSchema)),
  channel_type: t.Optional(t.String({ maxLength: 64 })),
  defaults: t.Optional(t.Record(t.String(), t.String())),
  description: t.Optional(t.String({ maxLength: 1024 })),
  name: t.Optional(t.String({ maxLength: 256 })),
  segment_id: t.Optional(t.String()),
  sender_id: t.Optional(t.String()),
  text: t.Optional(t.String()),
})

export const ChannelSchema = t.Object({
  auto_translation_enabled: t.Optional(t.Boolean()),
  auto_translation_language: t.String(),
  cid: t.String(),
  config: t.Optional(ChannelConfigSchema),
  config_overrides: t.Optional(ChannelConfigSchema),
  cooldown: t.Optional(t.Number()),
  created_at: t.Date(),
  created_by: t.Optional(UserObjectSchema),
  deleted_at: t.Optional(t.Date()),
  disabled: t.Boolean(),
  frozen: t.Boolean(),
  id: t.String(),
  invites: t.Optional(t.Array(ChannelMemberSchema)),
  last_message_at: t.Optional(t.Date()),
  member_count: t.Optional(t.Number()),
  members: t.Optional(t.Array(ChannelMemberSchema)),
  team: t.Optional(t.String()),
  truncated_by: t.Optional(UserObjectSchema),
  type: t.String(),
  updated_at: t.Date(),
})

export const ChannelConfigRequestSchema = t.Object(
  {
    blocklist: t.Optional(t.String()),
    blocklist_behavior: t.Optional(t.UnionEnum(['flag', 'block'], { default: undefined })),
    commands: t.Optional(t.Array(t.String())),
    grants: t.Optional(t.Record(t.String(), t.Array(t.String()), { title: 'Grants' })),
    max_message_length: t.Optional(
      t.Number({
        maximum: 20000,
        title: 'Max Message Length',
        description: 'Overrides max message length',
      }),
    ),
    quotes: t.Optional(t.Boolean({ title: 'Quotes', description: 'Enables message quotes' })),
    reactions: t.Optional(
      t.Boolean({ title: 'Reactions', description: 'Enables or disables reactions' }),
    ),
    replies: t.Optional(
      t.Boolean({ title: 'Replies', description: 'Enables message replies (threads)' }),
    ),
    typing_events: t.Optional(
      t.Boolean({ title: 'Typing events', description: 'Enables or disables typing events' }),
    ),
    uploads: t.Optional(
      t.Boolean({ title: 'Uploads', description: 'Enables or disables file uploads' }),
    ),
    url_enrichment: t.Optional(
      t.Boolean({ title: 'URL Enrichment', description: 'Enables or disables URL enrichment' }),
    ),
  },
  { description: 'Channel configuration overrides' },
)

export const LabelThresholdsRequestSchema = t.Object({
  block: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      title: 'Block',
      description: 'Threshold for automatic message block',
    }),
  ),
  flag: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      title: 'Flag',
      description: 'Threshold for automatic message flag',
    }),
  ),
})

export const ThresholdsRequestSchema = t.Object(
  {
    explicit: t.Optional(LabelThresholdsRequestSchema),
    spam: t.Optional(LabelThresholdsRequestSchema),
    toxic: t.Optional(LabelThresholdsRequestSchema),
  },
  { title: 'Auto moderation thresholds', description: 'Sets thresholds for AI moderation' },
)

export const CommandRequestSchema = t.Union([
  t.Object(
    {
      args: t.Optional(
        t.String({
          title: 'Arguments',
          description: 'Arguments help text, shown in commands auto-completion',
        }),
      ),
      description: t.Optional(
        t.String({
          title: 'Description',
          description: 'Description, shown in commands auto-completion',
        }),
      ),
      name: t.Optional(t.String({ title: 'Name', description: 'Unique command name' })),
      set: t.Optional(
        t.String({ title: 'Set', description: 'Set name used for grouping commands' }),
      ),
    },
    { title: 'Command', description: 'Represents custom chat command' },
  ),
  t.Null(),
])

export const ChannelConfigWithInfoRequestSchema = t.Object({
  automod: t.UnionEnum(['disabled', 'simple', 'AI'], { default: undefined }),
  automod_behavior: t.Optional(t.UnionEnum(['flag', 'block'], { default: undefined })),
  automod_thresholds: t.Optional(ThresholdsRequestSchema),
  blocklist: t.Optional(t.String()),
  blocklist_behavior: t.Optional(t.UnionEnum(['flag', 'block'], { default: undefined })),
  commands: t.Optional(t.Array(CommandRequestSchema)),
  connect_events: t.Optional(t.Boolean()),
  created_at: t.Optional(t.Date()),
  custom_events: t.Optional(t.Boolean()),
  grants: t.Optional(t.Record(t.String(), t.Array(t.String()), { title: 'Grants' })),
  max_message_length: t.Optional(t.Number({ maximum: 20000 })),
  message_retention: t.Optional(t.String()),
  mutes: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  push_notifications: t.Optional(t.Boolean()),
  quotes: t.Optional(t.Boolean()),
  reactions: t.Optional(t.Boolean()),
  read_events: t.Optional(t.Boolean()),
  reminders: t.Optional(t.Boolean()),
  replies: t.Optional(t.Boolean()),
  search: t.Optional(t.Boolean()),
  typing_events: t.Optional(t.Boolean()),
  updated_at: t.Optional(t.Date()),
  uploads: t.Optional(t.Boolean()),
  url_enrichment: t.Optional(t.Boolean()),
})

export const ChannelCreatedEventSchema = t.Union([
  t.Object({ created_at: t.Date(), type: t.String() }, { title: 'ChannelCreatedEvent' }),
  t.Null(),
])

export const ChannelDeletedEventSchema = t.Union([
  t.Object(
    {
      channel: t.Optional(ChannelResponseSchema),
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      team: t.Optional(t.String()),
      type: t.String(),
    },
    { title: 'ChannelDeletedEvent' },
  ),
  t.Null(),
])

export const ChannelExportRequestSchema = t.Object(
  {
    cid: t.Optional(t.String()),
    id: t.Optional(t.String({ title: 'ID', description: 'Channel ID' })),
    messages_since: t.Optional(
      t.Date({ title: 'Messages since', description: 'Date to export messages since' }),
    ),
    messages_until: t.Optional(
      t.Date({ title: 'Messages until', description: 'Date to export messages until' }),
    ),
    type: t.Optional(t.String({ title: 'Type', description: 'Channel type' })),
  },
  { title: 'Channel Export' },
)

export const ChannelFrozenEventSchema = t.Object(
  {
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    type: t.String(),
  },
  { title: 'ChannelFrozenEvent' },
)

export const ChannelMemberRequestSchema = t.Union([
  t.Object(
    {
      ban_expires: t.Optional(
        t.Date({ title: 'Ban expires', description: 'Expiration date of the ban' }),
      ),
      banned: t.Optional(
        t.Boolean({ title: 'Banned', description: 'Whether member is banned this channel or not' }),
      ),
      channel_role: t.Optional(
        t.String({ title: 'Channel Role', description: 'Role of the member in the channel' }),
      ),
      created_at: t.Optional(t.Date({ title: 'Created at', description: 'Date/time of creation' })),
      deleted_at: t.Optional(t.Date()),
      invite_accepted_at: t.Optional(
        t.Date({ title: 'Invited accepted at', description: 'Date when invite was accepted' }),
      ),
      invite_rejected_at: t.Optional(
        t.Date({ title: 'Invited rejected at', description: 'Date when invite was rejected' }),
      ),
      invited: t.Optional(
        t.Boolean({ title: 'Invited', description: 'Whether member was invited or not' }),
      ),
      is_moderator: t.Optional(
        t.Boolean({
          title: 'Is moderator',
          description: 'Whether member is channel moderator or not',
        }),
      ),
      role: t.Optional(
        t.UnionEnum(['member', 'moderator', 'admin', 'owner'], {
          title: 'Role',
          description:
            'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
          default: undefined,
        }),
      ),
      shadow_banned: t.Optional(
        t.Boolean({
          title: 'Shadow banned',
          description: 'Whether member is shadow banned in this channel or not',
        }),
      ),
      updated_at: t.Optional(
        t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
      ),
      user: t.Optional(UserObjectRequestSchema),
      user_id: t.Optional(t.String({ title: 'User ID' })),
    },
    { title: 'Channel member' },
  ),
  t.Null(),
])

export const ChannelRequestSchema = t.Object({
  auto_translation_enabled: t.Optional(
    t.Boolean({ title: 'Auto translation', description: 'Enable or disable auto translation' }),
  ),
  auto_translation_language: t.Optional(
    t.String({
      title: 'Auto translation language',
      description: 'Switch auto translation language',
    }),
  ),
  config_overrides: t.Optional(ChannelConfigRequestSchema),
  created_by: t.Optional(UserObjectRequestSchema),
  disabled: t.Optional(t.Boolean()),
  frozen: t.Optional(t.Boolean({ title: 'Frozen', description: 'Freeze or unfreeze the channel' })),
  members: t.Optional(t.Array(ChannelMemberRequestSchema)),
  own_capabilities: t.Optional(t.Array(t.Number())),
  team: t.Optional(
    t.String({
      title: 'Team',
      description: 'Team the channel belongs to (if multi-tenant mode is enabled)',
    }),
  ),
  truncated_at: t.Optional(t.Array(t.Number())),
  truncated_by: t.Optional(t.Array(t.Number())),
  truncated_by_id: t.Optional(t.String()),
})

export const PaginationParamsRequestSchema = t.Object({
  id_gt: t.Optional(t.Number()),
  id_gte: t.Optional(t.Number()),
  id_lt: t.Optional(t.Number()),
  id_lte: t.Optional(t.Number()),
  limit: t.Optional(t.Number({ minimum: 0 })),
  offset: t.Optional(t.Number()),
})

export const MessagePaginationParamsRequestSchema = t.Object({
  created_at_after: t.Optional(t.Date()),
  created_at_after_or_equal: t.Optional(t.Date()),
  created_at_around: t.Optional(t.Date()),
  created_at_before: t.Optional(t.Date()),
  created_at_before_or_equal: t.Optional(t.Date()),
  id_around: t.Optional(t.String()),
  id_gt: t.Optional(t.String()),
  id_gte: t.Optional(t.String()),
  id_lt: t.Optional(t.String()),
  id_lte: t.Optional(t.String()),
  limit: t.Optional(t.Number({ minimum: 0 })),
  offset: t.Optional(t.Number()),
})

export const ChannelGetOrCreateRequestSchema = t.Union([
  t.Object({
    client_id: t.Optional(t.String()),
    connection_id: t.Optional(t.String()),
    data: t.Optional(ChannelRequestSchema),
    members: t.Optional(PaginationParamsRequestSchema),
    messages: t.Optional(MessagePaginationParamsRequestSchema),
    presence: t.Optional(t.Boolean({ title: 'Presence', description: 'Fetch user presence info' })),
    state: t.Optional(t.Boolean({ title: 'State', description: 'Refresh channel state' })),
    watch: t.Optional(t.Boolean({ title: 'Watch', description: 'Start watching the channel' })),
    watchers: t.Optional(PaginationParamsRequestSchema),
  }),
  t.Null(),
])

export const ChannelHiddenEventSchema = t.Union([
  t.Object(
    {
      channel: t.Optional(ChannelResponseSchema),
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      clear_history: t.Boolean(),
      created_at: t.Date(),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'ChannelHiddenEvent' },
  ),
  t.Null(),
])

export const ChannelKickedEventSchema = t.Object(
  {
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    type: t.String(),
  },
  { title: 'ChannelKickedEvent' },
)

export const ReactionSchema = t.Union([
  t.Object(
    {
      created_at: t.Readonly(
        t.Date({ title: 'Created at', description: 'Date/time of creation', readOnly: true }),
      ),
      message_id: t.String({ title: 'Message ID', description: 'ID of a message user reacted to' }),
      score: t.Number({
        title: 'Score',
        description: 'Reaction score. If not specified reaction has score of 1',
      }),
      type: t.String({
        maxLength: 30,
        title: 'Type',
        description: "The type of reaction (e.g. 'like', 'laugh', 'wow')",
      }),
      updated_at: t.Readonly(
        t.Date({
          title: 'Updated at',
          description: 'Date/time of the last update',
          readOnly: true,
        }),
      ),
      user: t.Optional(UserObjectSchema),
      user_id: t.Optional(
        t.String({ title: 'User ID', description: 'ID of a user who reacted to a message' }),
      ),
    },
    { title: 'Reaction', description: 'Represents user reaction to a message' },
  ),
  t.Null(),
])

export const MessageSchema = t.Recursive((Self) =>
  t.Union([
    t.Object(
      {
        attachments: t.Array(AttachmentSchema, {
          title: 'Message attachments',
          description: 'Array of message attachments',
        }),
        before_message_send_failed: t.Optional(
          t.Boolean({
            title: 'Before Message Send Failed',
            description:
              'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
          }),
        ),
        cid: t.String({
          title: 'Channel CID',
          description: 'Channel unique identifier in <type>:<id> format',
        }),
        command: t.Optional(
          t.String({ title: 'Command', description: 'Contains provided slash command' }),
        ),
        created_at: t.Date({ title: 'Created at', description: 'Date/time of creation' }),
        deleted_at: t.Optional(
          t.Date({ title: 'Deleted at', description: 'Date/time of deletion' }),
        ),
        html: t.String({
          title: 'HTML content',
          description:
            'Contains HTML markup of the message. Can only be set when using server-side API',
        }),
        i18n: t.Optional(
          t.Record(t.String(), t.String(), {
            title: 'Internationalization info',
            description:
              'Object with translations. Key `language` contains the original language key. Other keys contain translations',
          }),
        ),
        id: t.String({
          title: 'ID',
          description: 'Message ID is unique string identifier of the message',
        }),
        image_labels: t.Optional(
          t.Record(t.String(), t.Array(t.String()), {
            title: 'Image moderation labels',
            description: 'Contains image moderation information',
          }),
        ),
        latest_reactions: t.Array(ReactionSchema, {
          title: 'Latest reactions',
          description: 'List of 10 latest reactions to this message',
        }),
        mentioned_users: t.Array(UserObjectSchema, {
          title: 'Mentioned Users',
          description: 'List of mentioned users',
        }),
        mml: t.Optional(
          t.String({
            title: 'Messaging Markup Language',
            description:
              'Should be empty if `text` is provided. Can only be set when using server-side API',
          }),
        ),
        own_reactions: t.Array(ReactionSchema, {
          title: 'Own reactions',
          description: 'List of 10 latest reactions of authenticated user to this message',
        }),
        parent_id: t.Optional(
          t.String({ title: 'Parent message ID', description: 'ID of parent message (thread)' }),
        ),
        pin_expires: t.Optional(
          t.Date({ title: 'Pin expiration date', description: 'Date when pinned message expires' }),
        ),
        pinned: t.Boolean({ title: 'Pinned', description: 'Whether message is pinned or not' }),
        pinned_at: t.Optional(
          t.Date({ title: 'Pinned at', description: 'Date when message got pinned' }),
        ),
        pinned_by: t.Optional(UserObjectSchema),
        quoted_message: t.Optional(Self),
        quoted_message_id: t.Optional(t.String({ title: 'ID of quoted message' })),
        reaction_counts: t.Record(t.String(), t.Number(), {
          title: 'Reaction counts',
          description:
            'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
        }),
        reaction_scores: t.Record(t.String(), t.Number(), {
          title: 'Reaction scores',
          description:
            'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
        }),
        reply_count: t.Number({
          title: 'Reply count',
          description: 'Number of replies to this message',
        }),
        shadowed: t.Boolean({
          title: 'Shadowed',
          description: 'Whether the message was shadowed or not',
        }),
        show_in_channel: t.Optional(
          t.Boolean({
            title: 'Show in channel',
            description: 'Whether thread reply should be shown in the channel as well',
          }),
        ),
        silent: t.Boolean({ title: 'Silent', description: 'Whether message is silent or not' }),
        text: t.String({
          title: 'Text',
          description: 'Text of the message. Should be empty if `mml` is provided',
        }),
        thread_participants: t.Optional(
          t.Array(UserObjectSchema, {
            title: 'Thread participants',
            description: 'List of users who participate in thread',
          }),
        ),
        type: t.UnionEnum(['regular', 'ephemeral', 'error', 'reply', 'system', 'deleted'], {
          title: 'Message Type',
          description: 'Contains type of the message',
          default: undefined,
        }),
        updated_at: t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
        user: t.Optional(UserObjectSchema),
      },
      { title: 'Message', description: 'Represents any chat message' },
    ),
    t.Null(),
  ]),
)

export const ChannelMessagesSchema = t.Union([
  t.Object({ channel: t.Optional(ChannelResponseSchema), messages: t.Array(MessageSchema) }),
  t.Null(),
])

export const ChannelMuteSchema = t.Union([
  t.Object({
    channel: t.Optional(ChannelResponseSchema),
    created_at: t.Date({ title: 'Created at', description: 'Date/time of creation' }),
    expires: t.Optional(t.Date({ title: 'Expires', description: 'Date/time of mute expiration' })),
    updated_at: t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
    user: t.Optional(UserObjectSchema),
  }),
  t.Null(),
])

export const ChannelResponseRequestSchema = t.Object(
  {
    auto_translation_enabled: t.Optional(
      t.Boolean({
        title: 'Auto translation',
        description: 'Whether auto translation is enabled or not',
      }),
    ),
    auto_translation_language: t.Optional(
      t.String({
        title: 'Auto translation language',
        description: 'Language to translate to when auto translation is active',
      }),
    ),
    cid: t.Optional(t.String({ title: 'CID', description: 'Channel CID (<type>:<id>)' })),
    config: t.Optional(ChannelConfigWithInfoRequestSchema),
    cooldown: t.Optional(
      t.Number({ title: 'Cooldown', description: 'Cooldown period after sending each message' }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created at', description: 'Date/time of creation' })),
    created_by: t.Optional(UserObjectRequestSchema),
    deleted_at: t.Optional(t.Date({ title: 'Deleted at', description: 'Date/time of deletion' })),
    disabled: t.Optional(t.Boolean()),
    frozen: t.Optional(
      t.Boolean({ title: 'Frozen', description: 'Whether channel is frozen or not' }),
    ),
    hidden: t.Optional(
      t.Boolean({
        title: 'Hidden',
        description: 'Whether this channel is hidden by current user or not',
      }),
    ),
    hide_messages_before: t.Optional(
      t.Date({
        title: 'Hide messages before',
        description: 'Date since when the message history is accessible',
      }),
    ),
    id: t.Optional(t.String({ title: 'ID', description: 'Channel unique ID' })),
    last_message_at: t.Optional(
      t.Date({ title: 'Last message at', description: 'Date of the last message sent' }),
    ),
    member_count: t.Optional(
      t.Number({ title: 'Member count', description: 'Number of members in the channel' }),
    ),
    members: t.Optional(
      t.Array(ChannelMemberRequestSchema, {
        title: 'Members',
        description: 'List of channel members (max 100)',
      }),
    ),
    mute_expires_at: t.Optional(
      t.Date({ title: 'Mute expires at', description: 'Date of mute expiration' }),
    ),
    muted: t.Optional(
      t.Boolean({ title: 'Muted', description: 'Whether this channel is muted or not' }),
    ),
    own_capabilities: t.Optional(
      t.Array(t.String(), {
        title: 'Own Capabilities',
        description: 'List of channel capabilities of authenticated user',
      }),
    ),
    team: t.Optional(
      t.String({ title: 'Team', description: 'Team the channel belongs to (multi-tenant only)' }),
    ),
    truncated_at: t.Optional(
      t.Date({
        title: 'Truncated At',
        description: 'Date of the latest truncation of the channel',
      }),
    ),
    truncated_by: t.Optional(UserObjectRequestSchema),
    type: t.Optional(t.String({ title: 'Type', description: 'Type of the channel' })),
    updated_at: t.Optional(
      t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
    ),
  },
  { title: 'Channel', description: 'Represents channel in chat' },
)

export const ChannelMuteRequestSchema = t.Union([
  t.Object({
    channel: t.Optional(ChannelResponseRequestSchema),
    created_at: t.Optional(t.Date({ title: 'Created at', description: 'Date/time of creation' })),
    expires: t.Optional(t.Date({ title: 'Expires', description: 'Date/time of mute expiration' })),
    updated_at: t.Optional(
      t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
    ),
    user: t.Optional(UserObjectRequestSchema),
  }),
  t.Null(),
])

export const ChannelMutedEventSchema = t.Union([
  t.Object({ created_at: t.Date(), type: t.String() }, { title: 'ChannelMutedEvent' }),
  t.Null(),
])

export const PendingMessageSchema = t.Union([
  t.Object({
    channel: t.Optional(ChannelSchema),
    message: t.Optional(MessageSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        title: 'Metadata',
        description:
          'Additional data attached to the pending message. This data is discarded once the pending message is committed.',
      }),
    ),
    user: t.Optional(UserObjectSchema),
  }),
  t.Null(),
])

export const ReadSchema = t.Union([
  t.Object({
    last_read: t.Date(),
    unread_messages: t.Number(),
    user: t.Optional(UserObjectSchema),
  }),
  t.Null(),
])

export const ChannelStateResponseSchema = t.Union([
  t.Object({
    channel: t.Optional(ChannelResponseSchema),
    duration: t.String(),
    hidden: t.Optional(t.Boolean()),
    hide_messages_before: t.Optional(t.Date()),
    members: t.Array(ChannelMemberSchema),
    membership: t.Optional(ChannelMemberSchema),
    messages: t.Array(MessageSchema),
    pending_messages: t.Optional(t.Array(PendingMessageSchema)),
    pinned_messages: t.Array(MessageSchema),
    read: t.Optional(t.Array(ReadSchema)),
    watcher_count: t.Optional(t.Number()),
    watchers: t.Optional(t.Array(UserObjectSchema)),
  }),
  t.Null(),
])

export const ChannelStateResponseFieldsSchema = t.Object({
  channel: t.Optional(ChannelResponseSchema),
  hidden: t.Optional(
    t.Boolean({ title: 'Hidden', description: 'Whether this channel is hidden or not' }),
  ),
  hide_messages_before: t.Optional(
    t.Date({
      title: 'Hide messages before',
      description: 'Messages before this date are hidden from the user',
    }),
  ),
  members: t.Array(ChannelMemberSchema, {
    title: 'Members',
    description: 'List of channel members',
  }),
  membership: t.Optional(ChannelMemberSchema),
  messages: t.Array(MessageSchema, { title: 'Message', description: 'List of channel messages' }),
  pending_messages: t.Optional(
    t.Array(PendingMessageSchema, {
      title: 'Pending messages',
      description: 'Pending messages that this user has sent',
    }),
  ),
  pinned_messages: t.Array(MessageSchema, {
    title: 'Pinned messages',
    description: 'List of pinned messages in the channel',
  }),
  read: t.Optional(t.Array(ReadSchema, { title: 'Read', description: 'List of read states' })),
  watcher_count: t.Optional(
    t.Number({ title: 'Watcher count', description: 'Number of channel watchers' }),
  ),
  watchers: t.Optional(
    t.Array(UserObjectSchema, {
      title: 'Watchers',
      description: 'List of user who is watching the channel',
    }),
  ),
})

export const ChannelStopWatchingRequestSchema = t.Union([
  t.Object({ client_id: t.Optional(t.String()), connection_id: t.Optional(t.String()) }),
  t.Null(),
])

export const ChannelTruncatedEventSchema = t.Union([
  t.Object(
    {
      channel: t.Optional(ChannelResponseSchema),
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      type: t.String(),
    },
    { title: 'ChannelTruncatedEvent' },
  ),
  t.Null(),
])

export const PolicyRequest1Schema = t.Object({
  action: t.UnionEnum(['Deny', 'Allow'], { title: 'Action', default: undefined }),
  name: t.String({ title: 'Name', description: 'User-friendly policy name' }),
  owner: t.Boolean({
    title: 'Owner',
    description: 'Whether policy applies to resource owner or not',
  }),
  priority: t.Number({
    minimum: 1,
    maximum: 999,
    title: 'Priority',
    description: 'Policy priority',
  }),
  resources: t.Array(t.String(), {
    title: 'Resources',
    description: 'List of resources to apply policy to',
  }),
  roles: t.Array(t.String(), { title: 'Roles', description: 'List of roles to apply policy to' }),
})

export const ChannelTypeConfigSchema = t.Union([
  t.Object({
    automod: t.UnionEnum(['disabled', 'simple', 'AI'], { default: undefined }),
    automod_behavior: t.UnionEnum(['flag', 'block'], { default: undefined }),
    automod_thresholds: t.Optional(ThresholdsSchema),
    blocklist: t.Optional(t.String()),
    blocklist_behavior: t.Optional(t.UnionEnum(['flag', 'block'], { default: undefined })),
    commands: t.Array(CommandSchema, {
      title: 'Commands',
      description: 'List of commands that channel supports',
    }),
    connect_events: t.Boolean(),
    created_at: t.Date(),
    custom_events: t.Boolean(),
    grants: t.Record(t.String(), t.Array(t.String())),
    max_message_length: t.Number({ maximum: 20000 }),
    message_retention: t.String(),
    mutes: t.Boolean(),
    name: t.String(),
    permissions: t.Array(PolicyRequest1Schema),
    push_notifications: t.Boolean(),
    quotes: t.Boolean(),
    reactions: t.Boolean(),
    read_events: t.Boolean(),
    reminders: t.Boolean(),
    replies: t.Boolean(),
    search: t.Boolean(),
    typing_events: t.Boolean(),
    updated_at: t.Date(),
    uploads: t.Boolean(),
    url_enrichment: t.Boolean(),
  }),
  t.Null(),
])

export const ChannelUnFrozenEventSchema = t.Object(
  {
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    type: t.String(),
  },
  { title: 'ChannelUnFrozenEvent' },
)

export const ChannelUnmutedEventSchema = t.Union([
  t.Object({ created_at: t.Date(), type: t.String() }, { title: 'ChannelUnmutedEvent' }),
  t.Null(),
])

export const ChannelUpdatedEventSchema = t.Union([
  t.Object(
    {
      channel: t.Optional(ChannelResponseSchema),
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      message: t.Optional(MessageSchema),
      team: t.Optional(t.String()),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'ChannelUpdatedEvent' },
  ),
  t.Null(),
])

export const ChannelVisibleEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'ChannelVisibleEvent' },
  ),
  t.Null(),
])

export const ChannelsResponseSchema = t.Union([
  t.Object(
    {
      channels: t.Array(ChannelStateResponseFieldsSchema, {
        title: 'Channels',
        description: 'List of channels',
      }),
      duration: t.String(),
    },
    { title: 'Channels list' },
  ),
  t.Null(),
])

export const CheckPushRequestSchema = t.Union([
  t.Object({
    apn_template: t.Optional(
      t.String({ title: 'APN template', description: 'Push message template for APN' }),
    ),
    firebase_data_template: t.Optional(
      t.String({
        title: 'Firebase data template',
        description: 'Push message data template for Firebase',
      }),
    ),
    firebase_template: t.Optional(
      t.String({ title: 'Firebase template', description: 'Push message template for Firebase' }),
    ),
    message_id: t.Optional(
      t.String({ title: 'Message ID', description: 'Message ID to send push notification for' }),
    ),
    push_provider_name: t.Optional(
      t.String({ title: 'Name of push provider', description: 'Name of push provider' }),
    ),
    push_provider_type: t.Optional(
      t.UnionEnum(['firebase', 'apn', 'huawei', 'xiaomi'], {
        title: 'Type of push provider',
        description: 'Push provider type',
        default: undefined,
      }),
    ),
    skip_devices: t.Optional(
      t.Boolean({
        title: 'Skip devices',
        description: "Don't require existing devices to render templates",
      }),
    ),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const DeviceErrorInfoSchema = t.Object({
  error_message: t.String(),
  provider: t.String(),
  provider_name: t.String(),
})

export const CheckPushResponseSchema = t.Union([
  t.Object({
    device_errors: t.Optional(
      t.Record(t.String(), DeviceErrorInfoSchema, {
        title: 'Device errors',
        description: 'Object with device errors',
      }),
    ),
    duration: t.String(),
    general_errors: t.Optional(
      t.Array(t.String(), { title: 'General errors', description: 'List of general errors' }),
    ),
    rendered_apn_template: t.Optional(t.String({ title: 'Rendered APN template' })),
    rendered_firebase_template: t.Optional(t.String({ title: 'Rendered Firebase template' })),
    rendered_message: t.Optional(t.Record(t.String(), t.String(), { title: 'Rendered message' })),
    skip_devices: t.Optional(
      t.Boolean({
        title: 'Skip devices',
        description: "Don't require existing devices to render templates",
      }),
    ),
  }),
  t.Null(),
])

export const CheckSQSRequestSchema = t.Union([
  t.Object({
    sqs_key: t.Optional(t.String({ title: 'SQS key', description: 'AWS SQS access key' })),
    sqs_secret: t.Optional(t.String({ title: 'SQS secret', description: 'AWS SQS key secret' })),
    sqs_url: t.Optional(t.String({ title: 'SQS URL', description: 'AWS SQS endpoint URL' })),
  }),
  t.Null(),
])

export const CheckSQSResponseSchema = t.Union([
  t.Object({
    data: t.Optional(
      t.Record(t.String(), t.Unknown(), { title: 'Data', description: 'Error data' }),
    ),
    duration: t.String(),
    error: t.Optional(t.String({ title: 'Error', description: 'Error text' })),
    status: t.UnionEnum(['ok', 'error'], {
      title: 'Status',
      description: 'Validation result',
      default: undefined,
    }),
  }),
  t.Null(),
])

export const CommitMessageRequestSchema = t.Union([t.Object({}), t.Null()])

export const ConfigRequestSchema = t.Object({
  app_certificate: t.String(),
  app_id: t.String(),
  default_role: t.Optional(
    t.UnionEnum(['attendee', 'publisher', 'subscriber', 'admin'], { default: undefined }),
  ),
  role_map: t.Optional(t.Record(t.String(), t.String())),
})

export const DeviceFieldsSchema = t.Object({
  id: t.Optional(t.String({ title: 'ID', description: 'Device ID' })),
  push_provider: t.Optional(
    t.UnionEnum(['firebase', 'apn', 'huawei', 'xiaomi'], {
      title: 'Push provider',
      default: undefined,
    }),
  ),
  push_provider_name: t.Optional(
    t.String({
      title: 'Push provider name',
      description: 'Name of the push provider configuration',
    }),
  ),
})

export const ConnectRequestSchema = t.Object({
  device: t.Optional(DeviceFieldsSchema),
  user_details: UserObjectSchema,
})

export const CreateBlockListRequestSchema = t.Union([
  t.Object(
    {
      name: t.String({ maxLength: 255, title: 'Name', description: 'Block list name' }),
      words: t.Array(t.String(), { title: 'Words', description: 'List of words to block' }),
    },
    { title: 'Block list', description: 'Block list contains restricted words' },
  ),
  t.Null(),
])

export const CreateCallRequestSchema = t.Union([
  t.Object({
    id: t.String(),
    options: t.Optional(t.Record(t.String(), t.Unknown())),
    type: t.UnionEnum(['audio', 'video'], { default: undefined }),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(
      t.String({
        title: 'User ID',
        description: '**Server-side only**. User ID which server acts upon',
      }),
    ),
  }),
  t.Null(),
])

export const CreateCallResponseSchema = t.Union([
  t.Object({
    agora_app_id: t.Optional(t.String()),
    agora_uid: t.Optional(t.Number()),
    call: t.Optional(CallSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    token: t.String(),
  }),
  t.Null(),
])

export const CreateCampaignRequestSchema = t.Union([
  t.Object({ campaign: CampaignDataRequestSchema }),
  t.Null(),
])

export const CreateCampaignResponseSchema = t.Union([
  t.Object({
    campaign: t.Optional(CampaignSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const PolicyRequestSchema = t.Object({
  action: t.Optional(t.UnionEnum(['Deny', 'Allow'], { title: 'Action', default: undefined })),
  name: t.String({ title: 'Name', description: 'User-friendly policy name' }),
  owner: t.Optional(
    t.Boolean({ title: 'Owner', description: 'Whether policy applies to resource owner or not' }),
  ),
  priority: t.Number({
    minimum: 1,
    maximum: 999,
    title: 'Priority',
    description: 'Policy priority',
  }),
  resources: t.Optional(
    t.Array(t.String(), {
      title: 'Resources',
      description: 'List of resources to apply policy to',
    }),
  ),
  roles: t.Optional(
    t.Array(t.String(), { title: 'Roles', description: 'List of roles to apply policy to' }),
  ),
})

export const CreateChannelTypeRequestSchema = t.Union([
  t.Object({
    automod: t.UnionEnum(['disabled', 'simple', 'AI'], {
      title: 'Auto moderation',
      description: 'Enables automatic message moderation',
      default: undefined,
    }),
    automod_behavior: t.Optional(
      t.UnionEnum(['flag', 'block'], {
        title: 'Auto moderation behavior',
        description: 'Sets behavior of automatic moderation',
        default: undefined,
      }),
    ),
    blocklist: t.Optional(
      t.String({ title: 'Blocklist', description: 'Name of the blocklist to use' }),
    ),
    blocklist_behavior: t.Optional(
      t.UnionEnum(['flag', 'block'], {
        title: 'Blocklist behavior',
        description: 'Sets behavior of blocklist',
        default: undefined,
      }),
    ),
    commands: t.Optional(
      t.Array(t.String(), {
        title: 'Commands',
        description: 'List of commands that channel supports',
      }),
    ),
    connect_events: t.Optional(
      t.Boolean({ title: 'Connect events', description: 'Connect events support' }),
    ),
    custom_events: t.Optional(
      t.Boolean({ title: 'Custom events', description: 'Enables custom events' }),
    ),
    grants: t.Optional(t.Record(t.String(), t.Array(t.String()))),
    max_message_length: t.Optional(
      t.Number({
        title: 'Maximum message length',
        description: 'Number of maximum message characters',
      }),
    ),
    message_retention: t.Optional(
      t.String({
        title: 'Message retention',
        description: "Number of days to keep messages. 'infinite' disables retention",
      }),
    ),
    mutes: t.Optional(t.Boolean({ title: 'Mutes', description: 'Enables mutes' })),
    name: t.String({ title: 'Name', description: 'Channel type name' }),
    permissions: t.Optional(
      t.Array(PolicyRequestSchema, {
        title: 'Permissions',
        description: 'List of permissions for the channel type',
      }),
    ),
    push_notifications: t.Optional(
      t.Boolean({ title: 'Push notifications', description: 'Enables push notifications' }),
    ),
    reactions: t.Optional(
      t.Boolean({ title: 'Reactions', description: 'Enables message reactions' }),
    ),
    read_events: t.Optional(
      t.Boolean({ title: 'Read events', description: 'Read events support' }),
    ),
    replies: t.Optional(
      t.Boolean({ title: 'Replies', description: 'Enables message replies (threads)' }),
    ),
    search: t.Optional(t.Boolean({ title: 'Search', description: 'Enables message search' })),
    typing_events: t.Optional(
      t.Boolean({ title: 'Typing events', description: 'Typing events support' }),
    ),
    uploads: t.Optional(t.Boolean({ title: 'Uploads', description: 'Enables file uploads' })),
    url_enrichment: t.Optional(
      t.Boolean({ title: 'URL enrichment', description: 'Enables URL enrichment' }),
    ),
  }),
  t.Null(),
])

export const CreateChannelTypeResponseSchema = t.Union([
  t.Object({
    automod: t.UnionEnum(['disabled', 'simple', 'AI'], { default: undefined }),
    automod_behavior: t.UnionEnum(['flag', 'block'], { default: undefined }),
    automod_thresholds: t.Optional(ThresholdsSchema),
    blocklist: t.Optional(t.String()),
    blocklist_behavior: t.Optional(t.UnionEnum(['flag', 'block'], { default: undefined })),
    commands: t.Array(t.String()),
    connect_events: t.Boolean(),
    created_at: t.Date(),
    custom_events: t.Boolean(),
    duration: t.String(),
    grants: t.Record(t.String(), t.Array(t.String())),
    max_message_length: t.Number({ maximum: 20000 }),
    message_retention: t.String(),
    mutes: t.Boolean(),
    name: t.String(),
    permissions: t.Array(PolicyRequest1Schema),
    push_notifications: t.Boolean(),
    quotes: t.Boolean(),
    reactions: t.Boolean(),
    read_events: t.Boolean(),
    reminders: t.Boolean(),
    replies: t.Boolean(),
    search: t.Boolean(),
    typing_events: t.Boolean(),
    updated_at: t.Date(),
    uploads: t.Boolean(),
    url_enrichment: t.Boolean(),
  }),
  t.Null(),
])

export const CreateCommandRequestSchema = t.Union([
  t.Object(
    {
      args: t.Optional(
        t.String({
          maxLength: 255,
          title: 'Arguments',
          description: 'Arguments help text, shown in commands auto-completion',
        }),
      ),
      description: t.String({
        maxLength: 255,
        title: 'Description',
        description: 'Description, shown in commands auto-completion',
      }),
      name: t.String({
        minLength: 1,
        maxLength: 255,
        title: 'Name',
        description: 'Unique command name',
      }),
      set: t.Optional(
        t.String({
          maxLength: 255,
          title: 'Set',
          description: 'Set name used for grouping commands',
        }),
      ),
    },
    { title: 'Command', description: 'Represents custom chat command' },
  ),
  t.Null(),
])

export const CreateCommandResponseSchema = t.Union([
  t.Object({
    command: t.Optional(CommandSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const CreateDeviceRequestSchema = t.Union([
  t.Object({
    id: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    push_provider: t.Optional(
      t.UnionEnum(['firebase', 'apn', 'huawei', 'xiaomi'], { default: undefined }),
    ),
    push_provider_name: t.Optional(t.String()),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(
      t.String({
        title: 'User ID',
        description: '**Server-side only**. User ID which server acts upon',
      }),
    ),
  }),
  t.Null(),
])

export const CreateImportRequestSchema = t.Union([
  t.Object({
    mode: t.Optional(t.UnionEnum(['insert', 'upsert'], { default: undefined })),
    path: t.String(),
  }),
  t.Null(),
])

export const ImportTaskHistorySchema = t.Union([
  t.Object({ created_at: t.Date(), next_state: t.String(), prev_state: t.String() }),
  t.Null(),
])

export const ImportTaskSchema = t.Object({
  created_at: t.Date(),
  history: t.Array(ImportTaskHistorySchema),
  id: t.String(),
  mode: t.String(),
  path: t.String(),
  result: t.Optional(t.Unknown()),
  size: t.Optional(t.Number()),
  state: t.String(),
  updated_at: t.Date(),
})

export const CreateImportResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    import_task: t.Optional(ImportTaskSchema),
  }),
  t.Null(),
])

export const CreateImportURLRequestSchema = t.Union([
  t.Object({ filename: t.Optional(t.String()) }),
  t.Null(),
])

export const CreateImportURLResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    path: t.String(),
    upload_url: t.String(),
  }),
  t.Null(),
])

export const CreateRoleRequestSchema = t.Union([
  t.Object({ name: t.String({ maxLength: 64, title: 'Name', description: 'Role name' }) }),
  t.Null(),
])

export const RoleSchema = t.Object({
  created_at: t.Date({ title: 'Created at', description: 'Date/time of creation' }),
  custom: t.Boolean({ title: 'Custom', description: 'Whether this is a custom role or built-in' }),
  name: t.String({ title: 'Name', description: 'Unique role name' }),
  scopes: t.Array(t.String(), {
    title: 'Scopes',
    description:
      'List of scopes where this role is currently present. `.app` means that role is present in app-level grants',
  }),
  updated_at: t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
})

export const CreateRoleResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    role: RoleSchema,
  }),
  t.Null(),
])

export const SegmentDataRequestSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 256 })),
  filter: t.Record(t.String(), t.Unknown()),
  name: t.String({ maxLength: 128 }),
  type: t.UnionEnum(['user', 'channel'], { default: undefined }),
})

export const CreateSegmentRequestSchema = t.Union([
  t.Object({ segment: SegmentDataRequestSchema }),
  t.Null(),
])

export const SegmentSchema = t.Object({
  created_at: t.Date(),
  description: t.String({ maxLength: 256 }),
  filter: t.Record(t.String(), t.Unknown()),
  id: t.String(),
  in_use: t.Boolean(),
  name: t.String({ maxLength: 128 }),
  size: t.Number(),
  status: t.String(),
  type: t.UnionEnum(['user', 'channel'], { default: undefined }),
  updated_at: t.Date(),
})

export const CreateSegmentResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    segment: t.Optional(SegmentSchema),
  }),
  t.Null(),
])

export const DeactivateUserRequestSchema = t.Union([
  t.Object({
    created_by_id: t.Optional(
      t.String({ title: 'Created by ID', description: 'ID of the user who deactivated the user' }),
    ),
    mark_messages_deleted: t.Optional(
      t.Boolean({
        title: 'Mark messages deleted',
        description: 'Makes messages appear to be deleted',
      }),
    ),
    user_id: t.String({ title: 'User ID' }),
  }),
  t.Null(),
])

export const DeactivateUserResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    user: t.Optional(UserObjectSchema),
  }),
  t.Null(),
])

export const DeactivateUsersRequestSchema = t.Union([
  t.Object({
    created_by_id: t.Optional(
      t.String({ title: 'Created by ID', description: 'ID of the user who deactivated the users' }),
    ),
    mark_messages_deleted: t.Optional(
      t.Boolean({
        title: 'Mark messages deleted',
        description: 'Makes messages appear to be deleted',
      }),
    ),
    user_ids: t.Array(t.String(), { title: 'User IDs', description: 'User IDs to deactivate' }),
  }),
  t.Null(),
])

export const DeactivateUsersResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    task_id: t.String(),
  }),
  t.Null(),
])

export const DeleteCampaignResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const DeleteChannelResponseSchema = t.Union([
  t.Object({
    channel: t.Optional(ChannelResponseSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const DeleteChannelsRequestSchema = t.Union([
  t.Object({
    cids: t.Optional(
      t.Array(t.String(), {
        title: 'Channels CID',
        description: 'All channels that should be deleted',
      }),
    ),
    hard_delete: t.Optional(
      t.Boolean({
        title: 'Hard delete',
        description: 'Specify if channels and all ressources should be hard deleted',
      }),
    ),
  }),
  t.Null(),
])

export const DeleteChannelsResultSchema = t.Union([
  t.Object({ error: t.Optional(t.String()), status: t.String() }),
  t.Null(),
])

export const DeleteChannelsResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    result: t.Optional(t.Record(t.String(), DeleteChannelsResultSchema)),
    task_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const DeleteCommandResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    name: t.String(),
  }),
  t.Null(),
])

export const DeleteSegmentResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const DeleteUserResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    task_id: t.String(),
    user: t.Optional(UserObjectSchema),
  }),
  t.Null(),
])

export const DeleteUsersRequestSchema = t.Union([
  t.Object({
    conversations: t.Optional(
      t.UnionEnum(['soft', 'hard'], {
        title: 'Delete Conversations',
        description:
          "Conversation channels delete mode.\nConversation channel is any channel which only has two members one of which is the user being deleted.\n\n* null or empty string - doesn't delete any conversation channels\n* soft - marks all conversation channels as deleted (same effect as Delete Channels with 'hard' option disabled)\n* hard - deletes channel and all its data completely including messages (same effect as Delete Channels with 'hard' option enabled)\n",
        default: undefined,
      }),
    ),
    messages: t.Optional(
      t.UnionEnum(['soft', 'pruning', 'hard'], {
        title: 'Delete Messages',
        description:
          "Message delete mode.\n\n* null or empty string - doesn't delete user messages\n* soft - marks all user messages as deleted without removing any related message data\n* pruning - marks all user messages as deleted, nullifies message information and removes some message data such as reactions and flags\n* hard - deletes messages completely with all related information\n",
        default: undefined,
      }),
    ),
    new_channel_owner_id: t.Optional(t.String()),
    user: t.Optional(
      t.UnionEnum(['soft', 'pruning', 'hard'], {
        title: 'Delete User',
        description:
          "User delete mode.\n\n* soft - marks user as deleted and retains all user data\n* pruning - marks user as deleted and nullifies user information\n* hard - deletes user completely. Requires 'hard' option for messages and conversations as well\n",
        default: undefined,
      }),
    ),
    user_ids: t.Array(t.String(), { title: 'User IDs', description: 'IDs of users to delete' }),
  }),
  t.Null(),
])

export const DeleteUsersResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    task_id: t.String(),
  }),
  t.Null(),
])

export const DeviceSchema = t.Union([
  t.Object(
    {
      created_at: t.Date({ title: 'Created at', description: 'Date/time of creation' }),
      disabled: t.Optional(
        t.Boolean({ title: 'Disabled', description: 'Whether device is disabled or not' }),
      ),
      disabled_reason: t.Optional(
        t.String({
          title: 'Reason',
          description: 'Reason explaining why device had been disabled',
        }),
      ),
      id: t.String(),
      push_provider: t.String(),
      push_provider_name: t.Optional(t.String()),
      user_id: t.String(),
    },
    { title: 'Device' },
  ),
  t.Null(),
])

export const DeviceRequestSchema = t.Union([
  t.Object(
    {
      created_at: t.Optional(t.Date({ title: 'Created at', description: 'Date/time of creation' })),
      disabled: t.Optional(
        t.Boolean({ title: 'Disabled', description: 'Whether device is disabled or not' }),
      ),
      disabled_reason: t.Optional(
        t.String({
          title: 'Reason',
          description: 'Reason explaining why device had been disabled',
        }),
      ),
      id: t.Optional(t.String()),
      push_provider: t.Optional(t.String()),
      push_provider_name: t.Optional(t.String()),
      user_id: t.Optional(t.String()),
    },
    { title: 'Device' },
  ),
  t.Null(),
])

export const ErrorResultSchema = t.Object({
  description: t.Unknown(),
  stacktrace: t.Optional(t.String()),
  type: t.String(),
  version: t.Optional(t.String()),
})

export const UserMuteSchema = t.Union([
  t.Object({
    created_at: t.Date({ title: 'Created at', description: 'Date/time of creation' }),
    expires: t.Optional(t.Date({ title: 'Expires', description: 'Date/time of mute expiration' })),
    target: t.Optional(UserObjectSchema),
    updated_at: t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
    user: t.Optional(UserObjectSchema),
  }),
  t.Null(),
])

export const OwnUserSchema = t.Object({
  banned: t.Boolean(),
  channel_mutes: t.Array(ChannelMuteSchema),
  created_at: t.Date(),
  deactivated_at: t.Optional(t.Date()),
  deleted_at: t.Optional(t.Date()),
  devices: t.Array(DeviceSchema),
  id: t.String(),
  invisible: t.Optional(t.Boolean()),
  language: t.String(),
  last_active: t.Optional(t.Date()),
  latest_hidden_channels: t.Optional(t.Array(t.String())),
  mutes: t.Array(UserMuteSchema),
  online: t.Boolean(),
  push_notifications: t.Optional(PushNotificationSettingsSchema),
  role: t.String(),
  teams: t.Optional(t.Array(t.String())),
  total_unread_count: t.Number(),
  unread_channels: t.Number(),
  unread_count: t.Number(),
  updated_at: t.Date(),
})

export const EventSchema = t.Object(
  {
    automoderation: t.Optional(
      t.Boolean({
        title: 'Auto moderation',
        description: 'Only applicable to `message.flagged` BaseEvent.',
      }),
    ),
    automoderation_scores: t.Optional(ModerationResponseSchema),
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.Optional(t.String({ title: 'Channel ID' })),
    channel_type: t.Optional(t.String({ title: 'Channel type' })),
    cid: t.Optional(t.String({ title: 'CID', description: 'Channel CID (<type>:<id>)' })),
    connection_id: t.Optional(
      t.String({
        title: 'Connection ID',
        description: 'Only applicable to `health.check` BaseEvent',
      }),
    ),
    created_at: t.Date({ title: 'Created at', description: 'Date/time of creation' }),
    created_by: t.Optional(UserObjectSchema),
    me: t.Optional(OwnUserSchema),
    member: t.Optional(ChannelMemberSchema),
    message: t.Optional(MessageSchema),
    parent_id: t.Optional(
      t.String({ title: 'Parent ID', description: 'ID of thread. Used in typing events' }),
    ),
    reaction: t.Optional(ReactionSchema),
    reason: t.Optional(
      t.String({
        title: 'Reason',
        description: 'Ban reason. Only applicable to `user.banned` BaseEvent',
      }),
    ),
    team: t.Optional(t.String()),
    type: t.String({
      title: 'Type',
      description: 'Event type. To use custom BaseEvent types see Custom Events documentation',
    }),
    user: t.Optional(UserObjectSchema),
    user_id: t.Optional(t.String({ title: 'User ID' })),
    watcher_count: t.Optional(
      t.Number({
        title: 'Watcher count',
        description: 'Number of watchers who received this BaseEvent',
      }),
    ),
  },
  { title: 'Event', description: 'Represents an BaseEvent that happened in Stream Chat' },
)

export const ModerationResponseRequestSchema = t.Object({
  action: t.Optional(t.String()),
  explicit: t.Optional(t.Number({ format: 'float' })),
  spam: t.Optional(t.Number({ format: 'float' })),
  toxic: t.Optional(t.Number({ format: 'float' })),
})

export const UserMuteRequestSchema = t.Union([
  t.Object({
    created_at: t.Optional(t.Date({ title: 'Created at', description: 'Date/time of creation' })),
    expires: t.Optional(t.Date({ title: 'Expires', description: 'Date/time of mute expiration' })),
    target: t.Optional(UserObjectRequestSchema),
    updated_at: t.Optional(
      t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
    ),
    user: t.Optional(UserObjectRequestSchema),
  }),
  t.Null(),
])

export const OwnUserRequestSchema = t.Object({
  banned: t.Optional(t.Boolean()),
  channel_mutes: t.Optional(t.Array(ChannelMuteRequestSchema)),
  created_at: t.Optional(t.Date()),
  deactivated_at: t.Optional(t.Date()),
  deleted_at: t.Optional(t.Date()),
  devices: t.Optional(t.Array(DeviceRequestSchema)),
  id: t.Optional(t.String()),
  invisible: t.Optional(t.Boolean()),
  language: t.Optional(t.String()),
  last_active: t.Optional(t.Date()),
  latest_hidden_channels: t.Optional(t.Array(t.String())),
  mutes: t.Optional(t.Array(UserMuteRequestSchema)),
  online: t.Optional(t.Boolean()),
  push_notifications: t.Optional(PushNotificationSettingsRequestSchema),
  role: t.Optional(t.String()),
  teams: t.Optional(t.Array(t.String())),
  total_unread_count: t.Optional(t.Number()),
  unread_channels: t.Optional(t.Number()),
  unread_count: t.Optional(t.Number()),
  updated_at: t.Optional(t.Date()),
})

export const ReactionRequestSchema = t.Union([
  t.Object(
    {
      message_id: t.Optional(
        t.String({ title: 'Message ID', description: 'ID of a message user reacted to' }),
      ),
      score: t.Optional(
        t.Number({
          title: 'Score',
          description: 'Reaction score. If not specified reaction has score of 1',
        }),
      ),
      type: t.String({
        maxLength: 30,
        title: 'Type',
        description: "The type of reaction (e.g. 'like', 'laugh', 'wow')",
      }),
      user: t.Optional(UserObjectRequestSchema),
      user_id: t.Optional(
        t.String({ title: 'User ID', description: 'ID of a user who reacted to a message' }),
      ),
    },
    { title: 'Reaction', description: 'Represents user reaction to a message' },
  ),
  t.Null(),
])

export const MessageRequest1Schema = t.Recursive((Self) =>
  t.Object(
    {
      attachments: t.Optional(
        t.Array(AttachmentRequestSchema, {
          title: 'Message attachments',
          description: 'Array of message attachments',
        }),
      ),
      before_message_send_failed: t.Optional(
        t.Boolean({
          title: 'Before Message Send Failed',
          description:
            'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
        }),
      ),
      cid: t.Optional(
        t.String({
          title: 'Channel CID',
          description: 'Channel unique identifier in <type>:<id> format',
        }),
      ),
      command: t.Optional(
        t.String({ title: 'Command', description: 'Contains provided slash command' }),
      ),
      created_at: t.Optional(t.Date({ title: 'Created at', description: 'Date/time of creation' })),
      deleted_at: t.Optional(t.Date({ title: 'Deleted at', description: 'Date/time of deletion' })),
      html: t.Optional(
        t.String({
          title: 'HTML content',
          description:
            'Contains HTML markup of the message. Can only be set when using server-side API',
        }),
      ),
      i18n: t.Optional(
        t.Record(t.String(), t.String(), {
          title: 'Internationalization info',
          description:
            'Object with translations. Key `language` contains the original language key. Other keys contain translations',
        }),
      ),
      id: t.Optional(
        t.String({
          title: 'ID',
          description: 'Message ID is unique string identifier of the message',
        }),
      ),
      image_labels: t.Optional(
        t.Record(t.String(), t.Array(t.String()), {
          title: 'Image moderation labels',
          description: 'Contains image moderation information',
        }),
      ),
      latest_reactions: t.Optional(
        t.Array(ReactionRequestSchema, {
          title: 'Latest reactions',
          description: 'List of 10 latest reactions to this message',
        }),
      ),
      mentioned_users: t.Optional(
        t.Array(UserObjectRequestSchema, {
          title: 'Mentioned Users',
          description: 'List of mentioned users',
        }),
      ),
      mml: t.String({
        title: 'Messaging Markup Language',
        description:
          'Should be empty if `text` is provided. Can only be set when using server-side API',
      }),
      own_reactions: t.Optional(
        t.Array(ReactionRequestSchema, {
          title: 'Own reactions',
          description: 'List of 10 latest reactions of authenticated user to this message',
        }),
      ),
      parent_id: t.Optional(
        t.String({ title: 'Parent message ID', description: 'ID of parent message (thread)' }),
      ),
      pin_expires: t.Optional(
        t.Date({ title: 'Pin expiration date', description: 'Date when pinned message expires' }),
      ),
      pinned: t.Optional(
        t.Boolean({ title: 'Pinned', description: 'Whether message is pinned or not' }),
      ),
      pinned_at: t.Optional(
        t.Date({ title: 'Pinned at', description: 'Date when message got pinned' }),
      ),
      pinned_by: t.Optional(UserObjectRequestSchema),
      quoted_message: t.Optional(Self),
      quoted_message_id: t.Optional(t.String({ title: 'ID of quoted message' })),
      reaction_counts: t.Optional(
        t.Record(t.String(), t.Number(), {
          title: 'Reaction counts',
          description:
            'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
        }),
      ),
      reaction_scores: t.Optional(
        t.Record(t.String(), t.Number(), {
          title: 'Reaction scores',
          description:
            'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
        }),
      ),
      reply_count: t.Optional(
        t.Number({ title: 'Reply count', description: 'Number of replies to this message' }),
      ),
      shadowed: t.Optional(
        t.Boolean({ title: 'Shadowed', description: 'Whether the message was shadowed or not' }),
      ),
      show_in_channel: t.Optional(
        t.Boolean({
          title: 'Show in channel',
          description: 'Whether thread reply should be shown in the channel as well',
        }),
      ),
      silent: t.Optional(
        t.Boolean({ title: 'Silent', description: 'Whether message is silent or not' }),
      ),
      text: t.String({
        title: 'Text',
        description: 'Text of the message. Should be empty if `mml` is provided',
      }),
      thread_participants: t.Optional(
        t.Array(UserObjectRequestSchema, {
          title: 'Thread participants',
          description: 'List of users who participate in thread',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(['regular', 'ephemeral', 'error', 'reply', 'system', 'deleted'], {
          title: 'Message Type',
          description: 'Contains type of the message',
          default: undefined,
        }),
      ),
      updated_at: t.Optional(
        t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
      ),
      user: t.Optional(UserObjectRequestSchema),
    },
    { title: 'Message', description: 'Represents any chat message' },
  ),
)

export const EventRequestSchema = t.Object(
  {
    automoderation: t.Optional(
      t.Boolean({
        title: 'Auto moderation',
        description: 'Only applicable to `message.flagged` BaseEvent.',
      }),
    ),
    automoderation_scores: t.Optional(ModerationResponseRequestSchema),
    channel: t.Optional(ChannelResponseRequestSchema),
    channel_id: t.Optional(t.String({ title: 'Channel ID' })),
    channel_type: t.Optional(t.String({ title: 'Channel type' })),
    cid: t.Optional(t.String({ title: 'CID', description: 'Channel CID (<type>:<id>)' })),
    connection_id: t.Optional(
      t.String({
        title: 'Connection ID',
        description: 'Only applicable to `health.check` BaseEvent',
      }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created at', description: 'Date/time of creation' })),
    created_by: t.Optional(UserObjectRequestSchema),
    me: t.Optional(OwnUserRequestSchema),
    member: t.Optional(ChannelMemberRequestSchema),
    message: t.Optional(MessageRequest1Schema),
    parent_id: t.Optional(
      t.String({ title: 'Parent ID', description: 'ID of thread. Used in typing events' }),
    ),
    reaction: t.Optional(ReactionRequestSchema),
    reason: t.Optional(
      t.String({
        title: 'Reason',
        description: 'Ban reason. Only applicable to `user.banned` BaseEvent',
      }),
    ),
    team: t.Optional(t.String()),
    type: t.String({
      title: 'Type',
      description: 'Event type. To use custom BaseEvent types see Custom Events documentation',
    }),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String({ title: 'User ID' })),
    watcher_count: t.Optional(
      t.Number({
        title: 'Watcher count',
        description: 'Number of watchers who received this BaseEvent',
      }),
    ),
  },
  { title: 'Event', description: 'Represents an BaseEvent that happened in Stream Chat' },
)

export const EventResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    event: t.Optional(EventSchema),
  }),
  t.Null(),
])

export const ExportChannelsRequestSchema = t.Union([
  t.Object({
    channels: t.Optional(
      t.Array(ChannelExportRequestSchema, {
        title: 'Channels',
        description: 'Export options for channels',
      }),
    ),
    clear_deleted_message_text: t.Optional(
      t.Boolean({
        title: 'Clear deleted message text',
        description: 'Set if deleted message text should be cleared',
      }),
    ),
    export_users: t.Optional(t.Boolean()),
    include_truncated_messages: t.Optional(
      t.Boolean({
        title: 'Include truncated messages',
        description: 'Set if you want to include truncated messages',
      }),
    ),
    version: t.Optional(t.String()),
  }),
  t.Null(),
])

export const ExportChannelsResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    task_id: t.String(),
  }),
  t.Null(),
])

export const ExportChannelsResultSchema = t.Object({
  path: t.Optional(t.String({ title: 'Path', description: 'S3 path of result' })),
  s3_bucket_name: t.Optional(
    t.String({ title: 'S3 bucket name', description: 'S3 bucket name result' }),
  ),
  url: t.String({ title: 'URL', description: 'URL of result' }),
})

export const ExportUserResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    messages: t.Optional(t.Array(MessageSchema)),
    reactions: t.Optional(t.Array(ReactionSchema)),
    user: t.Optional(UserObjectSchema),
  }),
  t.Null(),
])

export const ExportUsersRequestSchema = t.Union([
  t.Object({ user_ids: t.Array(t.String()) }),
  t.Null(),
])

export const ExportUsersResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    task_id: t.String(),
  }),
  t.Null(),
])

export const FileDeleteResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const FileUploadConfigRequestSchema = t.Object({
  allowed_file_extensions: t.Optional(t.Array(t.String())),
  allowed_mime_types: t.Optional(t.Array(t.String())),
  blocked_file_extensions: t.Optional(t.Array(t.String())),
  blocked_mime_types: t.Optional(t.Array(t.String())),
})

export const OnlyUserIDRequestSchema = t.Object({ id: t.String() })

export const FileUploadRequestSchema = t.Union([
  t.Object({
    file: t.Optional(t.String({ title: 'File', description: 'file field' })),
    user: t.Optional(OnlyUserIDRequestSchema),
  }),
  t.Null(),
])

export const FileUploadResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    file: t.Optional(
      t.String({
        title: 'File',
        description:
          'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
      }),
    ),
    thumb_url: t.Optional(
      t.String({
        title: 'Thumbnail URL',
        description:
          'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
      }),
    ),
  }),
  t.Null(),
])

export const FirebaseConfigRequestSchema = t.Object({
  Disabled: t.Optional(t.Boolean({ writeOnly: true })),
  apn_template: t.Optional(t.String()),
  credentials_json: t.Optional(t.String()),
  data_template: t.Optional(t.String()),
  notification_template: t.Optional(t.String()),
  server_key: t.Optional(t.String()),
})

export const FlagDetailsSchema = t.Object({ automod: t.Optional(AutomodDetailsSchema) })

export const FlagSchema = t.Object(
  {
    approved_at: t.Optional(t.Date({ title: 'Approved at', description: 'Date of the approval' })),
    created_at: t.Date({ title: 'Created at', description: 'Date/time of creation' }),
    created_by_automod: t.Boolean(),
    details: t.Optional(FlagDetailsSchema),
    rejected_at: t.Optional(t.Date({ title: 'Rejected at', description: 'Date of the rejection' })),
    reviewed_at: t.Optional(t.Date({ title: 'Reviewed at', description: 'Date of the review' })),
    target_message: t.Optional(MessageSchema),
    target_message_id: t.Optional(
      t.String({ title: 'Target Message ID', description: 'ID of flagged message' }),
    ),
    target_user: t.Optional(UserObjectSchema),
    updated_at: t.Date({ title: 'Updated at', description: 'Date/time of the last update' }),
    user: t.Optional(UserObjectSchema),
  },
  { title: 'Flag', description: 'Contains information about flagged user or message' },
)

export const FlagRequestSchema = t.Union([
  t.Object({
    target_message_id: t.Optional(
      t.String({
        title: 'Target Message ID',
        description: 'ID of the message when reporting a message',
      }),
    ),
    target_user_id: t.Optional(
      t.String({ title: 'Target User ID', description: 'ID of the user when reporting a user' }),
    ),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const FlagResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    flag: t.Optional(FlagSchema),
  }),
  t.Null(),
])

export const GetApplicationResponseSchema = t.Union([
  t.Object({
    app: AppSchema,
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const GetBlockListResponseSchema = t.Union([
  t.Object({
    blocklist: t.Optional(BlockListSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const GetCallTokenRequestSchema = t.Union([
  t.Object({
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(
      t.String({
        title: 'User ID',
        description: '**Server-side only**. User ID which server acts upon',
      }),
    ),
  }),
  t.Null(),
])

export const GetCallTokenResponseSchema = t.Union([
  t.Object({
    agora_app_id: t.Optional(t.String()),
    agora_uid: t.Optional(t.Number()),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    token: t.String(),
  }),
  t.Null(),
])

export const GetCommandResponseSchema = t.Union([
  t.Object({
    args: t.String(),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    description: t.String(),
    duration: t.String(),
    name: t.String(),
    set: t.String(),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  }),
  t.Null(),
])

export const PermissionSchema = t.Object({
  action: t.String({
    title: 'Action',
    description: 'Action name this permission is for (e.g. SendMessage)',
  }),
  condition: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      title: 'Condition',
      description: 'MongoDB style condition which decides whether or not the permission is granted',
    }),
  ),
  custom: t.Boolean({
    title: 'Custom',
    description: 'Whether this is a custom permission or built-in',
  }),
  description: t.String({ title: 'Description', description: 'Description of the permission' }),
  id: t.String({ title: 'ID', description: 'Unique permission ID' }),
  level: t.UnionEnum(['app', 'channel'], {
    title: 'Level',
    description: 'Level at which permission could be applied (app or channel)',
    default: undefined,
  }),
  name: t.String({ title: 'Name', description: 'Name of the permission' }),
  owner: t.Boolean({
    title: 'Owner',
    description: 'Whether this permission applies to resource owner or not',
  }),
  same_team: t.Boolean({
    title: 'Same team',
    description: 'Whether this permission applies to teammates (multi-tenancy mode only)',
  }),
  tags: t.Array(t.String(), { title: 'Tags', description: 'List of tags of the permission' }),
})

export const GetCustomPermissionResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    permission: PermissionSchema,
  }),
  t.Null(),
])

export const GetExportChannelsStatusResponseSchema = t.Union([
  t.Object({
    created_at: t.Date(),
    duration: t.String(),
    error: t.Optional(ErrorResultSchema),
    result: t.Optional(ExportChannelsResultSchema),
    status: t.String(),
    task_id: t.String(),
    updated_at: t.Date(),
  }),
  t.Null(),
])

export const GetImportResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    import_task: t.Optional(ImportTaskSchema),
  }),
  t.Null(),
])

export const GetManyMessagesResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    messages: t.Array(MessageSchema, { title: 'Messages', description: 'List of messages' }),
  }),
  t.Null(),
])

export const GetOGResponseSchema = t.Union([
  t.Object(
    {
      actions: t.Optional(t.Array(ActionSchema)),
      asset_url: t.Optional(
        t.String({ title: 'Image URL', description: 'URL of detected video or audio' }),
      ),
      author_icon: t.Optional(t.String()),
      author_link: t.Optional(t.String({ title: 'Author Link', description: 'og:site' })),
      author_name: t.Optional(t.String({ title: 'Author Name', description: 'og:site_name' })),
      color: t.Optional(t.String()),
      duration: t.String(),
      fallback: t.Optional(t.String()),
      fields: t.Optional(t.Array(FieldSchema)),
      footer: t.Optional(t.String()),
      footer_icon: t.Optional(t.String()),
      giphy: t.Optional(ImagesSchema),
      image_url: t.Optional(t.String({ title: 'Image URL', description: 'URL of detected image' })),
      og_scrape_url: t.Optional(
        t.String({ title: 'OG Scrape URL', description: 'extracted url from the text' }),
      ),
      original_height: t.Optional(t.Number()),
      original_width: t.Optional(t.Number()),
      pretext: t.Optional(t.String()),
      text: t.Optional(t.String({ title: 'Text', description: 'og:description' })),
      thumb_url: t.Optional(
        t.String({ title: 'Image URL', description: 'URL of detected thumb image' }),
      ),
      title: t.Optional(t.String({ title: 'Title', description: 'og:title' })),
      title_link: t.Optional(t.String({ title: 'Title Link', description: 'og:url' })),
      type: t.Optional(
        t.String({
          title: 'Type',
          description: 'Attachment type, could be empty, image, audio or video',
        }),
      ),
    },
    { title: 'Get OG Attachment' },
  ),
  t.Null(),
])

export const LimitInfoSchema = t.Object(
  {
    limit: t.Number({
      title: 'Limit',
      description: 'The maximum number of calls allowed for the time window',
    }),
    remaining: t.Number({
      title: 'Remaining',
      description: 'The number of remaining calls in the current window',
    }),
    reset: t.Number({ title: 'Reset', description: 'The Unix timestamp of the next window' }),
  },
  { title: 'Rate Limit info' },
)

export const GetRateLimitsResponseSchema = t.Union([
  t.Object(
    {
      android: t.Optional(
        t.Record(t.String(), LimitInfoSchema, {
          title: 'Android',
          description: 'Map of endpoint rate limits for the Android platform',
        }),
      ),
      duration: t.String(),
      ios: t.Optional(
        t.Record(t.String(), LimitInfoSchema, {
          title: 'iOS',
          description: 'Map of endpoint rate limits for the iOS platform',
        }),
      ),
      server_side: t.Optional(
        t.Record(t.String(), LimitInfoSchema, {
          title: 'Server-side',
          description: 'Map of endpoint rate limits for the server-side platform',
        }),
      ),
      web: t.Optional(
        t.Record(t.String(), LimitInfoSchema, {
          title: 'Web',
          description: 'Map of endpoint rate limits for the web platform',
        }),
      ),
    },
    { title: 'Get Rate Limits Response' },
  ),
  t.Null(),
])

export const GetReactionsResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    reactions: t.Array(ReactionSchema, { title: 'Reactions', description: 'List of reactions' }),
  }),
  t.Null(),
])

export const GetRepliesResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    messages: t.Array(MessageSchema, { title: 'Messages', description: 'List of messages' }),
  }),
  t.Null(),
])

export const GetTaskResponseSchema = t.Union([
  t.Object(
    {
      created_at: t.Date(),
      duration: t.String(),
      error: t.Optional(ErrorResultSchema),
      result: t.Optional(
        t.Record(t.String(), t.Unknown(), {
          title: 'Result',
          description: 'Result produced by task after completion',
        }),
      ),
      status: t.String({ title: 'Status', description: 'Current status of task' }),
      task_id: t.String({ title: 'Task ID', description: 'ID of task' }),
      updated_at: t.Date(),
    },
    { title: 'Get Task Response' },
  ),
  t.Null(),
])

export const GuestRequestSchema = t.Union([t.Object({ user: UserObjectRequestSchema }), t.Null()])

export const GuestResponseSchema = t.Union([
  t.Object({
    access_token: t.String({
      title: 'Access token',
      description: 'Authentication token to use for guest user',
    }),
    duration: t.String(),
    user: t.Optional(UserObjectSchema),
  }),
  t.Null(),
])

export const HealthCheckEventSchema = t.Object(
  { cid: t.String(), created_at: t.Date(), me: t.Optional(OwnUserSchema), type: t.String() },
  { title: 'HealthCheckEvent' },
)

export const HideChannelRequestSchema = t.Union([
  t.Object({
    clear_history: t.Optional(
      t.Boolean({
        title: 'Clear history',
        description: 'Whether to clear message history of the channel or not',
      }),
    ),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const HideChannelResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const HuaweiConfigRequestSchema = t.Object({
  Disabled: t.Optional(t.Boolean({ writeOnly: true })),
  id: t.Optional(t.String()),
  secret: t.Optional(t.String()),
})

export const ImageSizeSchema = t.Object(
  {
    crop: t.UnionEnum(['top', 'bottom', 'left', 'right', 'center'], {
      title: 'Crop',
      description: 'Crop mode',
      default: undefined,
    }),
    height: t.Number({ title: 'Height', description: 'Target image height' }),
    resize: t.UnionEnum(['clip', 'crop', 'scale', 'fill'], {
      title: 'Resize',
      description: 'Resize method',
      default: undefined,
    }),
    width: t.Number({ title: 'Width', description: 'Target image width' }),
  },
  { title: 'Image size configuration' },
)

export const ImageSizeRequestSchema = t.Object(
  {
    crop: t.Optional(
      t.UnionEnum(['top', 'bottom', 'left', 'right', 'center'], {
        title: 'Crop',
        description: 'Crop mode',
        default: undefined,
      }),
    ),
    height: t.Optional(t.Number({ title: 'Height', description: 'Target image height' })),
    resize: t.Optional(
      t.UnionEnum(['clip', 'crop', 'scale', 'fill'], {
        title: 'Resize',
        description: 'Resize method',
        default: undefined,
      }),
    ),
    width: t.Optional(t.Number({ title: 'Width', description: 'Target image width' })),
  },
  { title: 'Image size configuration' },
)

export const ImageUploadRequestSchema = t.Union([
  t.Object({
    file: t.Optional(t.String()),
    upload_sizes: t.Optional(
      t.Array(ImageSizeRequestSchema, {
        title: 'Upload sizes',
        description: 'field with JSON-encoded array of image size configurations',
      }),
    ),
    user: t.Optional(OnlyUserIDRequestSchema),
  }),
  t.Null(),
])

export const ImageUploadResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    file: t.Optional(
      t.String({
        title: 'File',
        description:
          'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
      }),
    ),
    thumb_url: t.Optional(
      t.String({
        title: 'Thumbnail URL',
        description:
          'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
      }),
    ),
    upload_sizes: t.Optional(t.Array(ImageSizeSchema)),
  }),
  t.Null(),
])

export const ListBlockListResponseSchema = t.Union([
  t.Object({
    blocklists: t.Array(BlockListSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const ListChannelTypesResponseSchema = t.Union([
  t.Object({
    channel_types: t.Record(t.String(), ChannelTypeConfigSchema, {
      title: 'Channel types',
      description: 'Object with all channel types',
    }),
    duration: t.String(),
  }),
  t.Null(),
])

export const ListCommandsResponseSchema = t.Union([
  t.Object({
    commands: t.Array(CommandSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const ListDevicesResponseSchema = t.Union([
  t.Object({
    devices: t.Array(DeviceSchema, { title: 'Devices', description: 'List of devices' }),
    duration: t.String(),
  }),
  t.Null(),
])

export const ListImportsResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    import_tasks: t.Array(ImportTaskSchema),
  }),
  t.Null(),
])

export const ListPermissionsResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    permissions: t.Array(PermissionSchema),
  }),
  t.Null(),
])

export const ListPushProvidersResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    push_providers: t.Array(PushProviderSchema),
  }),
  t.Null(),
])

export const ListRolesResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    roles: t.Array(RoleSchema),
  }),
  t.Null(),
])

export const MarkChannelsReadRequestSchema = t.Union([
  t.Object({ user: t.Optional(UserObjectRequestSchema), user_id: t.Optional(t.String()) }),
  t.Null(),
])

export const MarkReadRequestSchema = t.Union([
  t.Object({
    message_id: t.Optional(
      t.String({
        title: 'Message ID',
        description: 'ID of the message that is considered last read by client',
      }),
    ),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const MarkReadResponseSchema = t.Union([
  t.Object({ duration: t.String(), event: t.Optional(EventSchema) }),
  t.Null(),
])

export const MarkUnreadRequestSchema = t.Union([
  t.Object({
    message_id: t.String({
      title: 'Message ID',
      description: 'ID of the message from where the channel is marked unread',
    }),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const MemberAddedEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      member: t.Optional(ChannelMemberSchema),
      team: t.Optional(t.String()),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'MemberAddedEvent' },
  ),
  t.Null(),
])

export const MemberRemovedEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      member: t.Optional(ChannelMemberSchema),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'MemberRemovedEvent' },
  ),
  t.Null(),
])

export const MemberUpdatedEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      member: t.Optional(ChannelMemberSchema),
      team: t.Optional(t.String()),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'MemberUpdatedEvent' },
  ),
  t.Null(),
])

export const MembersResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    members: t.Array(ChannelMemberSchema, {
      title: 'Members',
      description: 'List of found members',
    }),
  }),
  t.Null(),
])

export const MessageActionRequestSchema = t.Union([
  t.Object({
    ID: t.Optional(t.String({ writeOnly: true })),
    form_data: t.Record(t.String(), t.String(), {
      title: 'Form data',
      description: 'Data to execute command with',
    }),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const MessageDeletedEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      hard_delete: t.Boolean(),
      message: t.Optional(MessageSchema),
      team: t.Optional(t.String()),
      thread_participants: t.Optional(t.Array(UserObjectSchema)),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'MessageDeletedEvent' },
  ),
  t.Null(),
])

export const MessageFlagSchema = t.Union([
  t.Object({
    approved_at: t.Optional(t.Date()),
    created_at: t.Date(),
    created_by_automod: t.Boolean(),
    message: t.Optional(MessageSchema),
    moderation_result: t.Optional(MessageModerationResultSchema),
    rejected_at: t.Optional(t.Date()),
    reviewed_at: t.Optional(t.Date()),
    reviewed_by: t.Optional(UserObjectSchema),
    updated_at: t.Date(),
    user: t.Optional(UserObjectSchema),
  }),
  t.Null(),
])

export const MessageFlaggedEventSchema = t.Union([
  t.Object(
    {
      cid: t.String(),
      created_at: t.Date(),
      flag: t.Optional(FlagSchema),
      message: t.Optional(MessageSchema),
      thread_participants: t.Optional(t.Array(UserObjectSchema)),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'MessageFlaggedEvent' },
  ),
  t.Null(),
])

export const MessageNewEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      message: t.Optional(MessageSchema),
      team: t.Optional(t.String()),
      thread_participants: t.Optional(t.Array(UserObjectSchema)),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
      watcher_count: t.Number(),
    },
    { title: 'MessageNewEvent' },
  ),
  t.Null(),
])

export const MessageReadEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      team: t.Optional(t.String()),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'MessageReadEvent' },
  ),
  t.Null(),
])

export const MessageRequestSchema = t.Object(
  {
    attachments: t.Array(AttachmentRequestSchema, {
      title: 'Message attachments',
      description: 'Array of message attachments',
    }),
    cid: t.Optional(
      t.Array(t.Number(), {
        title: 'Channel CID',
        description: 'Channel unique identifier in <type>:<id> format',
      }),
    ),
    html: t.Optional(
      t.String({
        title: 'HTML content',
        description:
          'Contains HTML markup of the message. Can only be set when using server-side API',
      }),
    ),
    id: t.Optional(
      t.String({
        maxLength: 255,
        title: 'ID',
        description: 'Message ID is unique string identifier of the message',
      }),
    ),
    mentioned_users: t.Optional(
      t.Array(t.String(), { title: 'Mentioned Users', description: 'List of mentioned users' }),
    ),
    mml: t.Optional(
      t.String({
        title: 'Messaging Markup Language',
        description:
          'Should be empty if `text` is provided. Can only be set when using server-side API',
      }),
    ),
    parent: t.Optional(t.Array(t.Number())),
    parent_id: t.Optional(
      t.String({ title: 'Parent message ID', description: 'ID of parent message (thread)' }),
    ),
    pin_expires: t.Optional(
      t.Date({ title: 'Pin expiration date', description: 'Date when pinned message expires' }),
    ),
    pinned: t.Optional(
      t.Boolean({ title: 'Pinned', description: 'Whether message is pinned or not' }),
    ),
    pinned_at: t.Optional(
      t.Union([
        t.Date({ title: 'Pinned at', description: 'Date when message got pinned' }),
        t.Null(),
      ]),
    ),
    pinned_by: t.Optional(
      t.Array(t.Number(), {
        title: 'Pinned by',
        description: 'Contains user who pinned the message',
      }),
    ),
    quoted_message_id: t.Optional(t.String({ title: 'ID of quoted message' })),
    reaction_scores: t.Optional(
      t.Array(t.Number(), {
        title: 'Reaction scores',
        description:
          'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
      }),
    ),
    show_in_channel: t.Optional(
      t.Boolean({
        title: 'Show in channel',
        description: 'Whether thread reply should be shown in the channel as well',
      }),
    ),
    silent: t.Optional(
      t.Boolean({ title: 'Silent', description: 'Whether message is silent or not' }),
    ),
    text: t.Optional(
      t.String({
        title: 'Text',
        description: 'Text of the message. Should be empty if `mml` is provided',
      }),
    ),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String({ title: 'User ID' })),
  },
  { title: 'Message', description: 'Represents any chat message' },
)

export const MessageResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    message: t.Optional(MessageSchema),
  }),
  t.Null(),
])

export const MessageUnblockedEventSchema = t.Object(
  {
    cid: t.String(),
    created_at: t.Date(),
    message: t.Optional(MessageSchema),
    thread_participants: t.Optional(t.Array(UserObjectSchema)),
    type: t.String(),
    user: t.Optional(UserObjectSchema),
  },
  { title: 'MessageUnblockedEvent' },
)

export const MessageUpdatedEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      message: t.Optional(MessageSchema),
      team: t.Optional(t.String()),
      thread_participants: t.Optional(t.Array(UserObjectSchema)),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'MessageUpdatedEvent' },
  ),
  t.Null(),
])

export const MessageWithPendingMetadataResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    message: t.Optional(MessageSchema),
    pending_message_metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        title: 'Pending message metadata',
        description: 'Metadata attached to a message while it is pending',
      }),
    ),
  }),
  t.Null(),
])

export const MuteChannelRequestSchema = t.Union([
  t.Object({
    channel_cids: t.Array(t.String(), {
      title: 'Channel CIDs',
      description: 'Channel CIDs to mute (if multiple channels)',
    }),
    expiration: t.Optional(
      t.Number({ title: 'Expiration', description: 'Duration of mute in milliseconds' }),
    ),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const MuteChannelResponseSchema = t.Union([
  t.Object({
    channel_mute: t.Optional(ChannelMuteSchema),
    channel_mutes: t.Optional(
      t.Array(ChannelMuteSchema, {
        title: 'Channel mutes',
        description: 'Object with mutes (if multiple channels were muted)',
      }),
    ),
    duration: t.String(),
    own_user: t.Optional(OwnUserSchema),
  }),
  t.Null(),
])

export const MuteUserRequestSchema = t.Union([
  t.Object({
    target_ids: t.Array(t.String(), {
      title: 'Target IDs',
      description: 'User IDs to mute (if multiple users)',
    }),
    timeout: t.Optional(
      t.Number({ minimum: 0, title: 'Timeout', description: 'Duration of mute in minutes' }),
    ),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const MuteUserResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    mute: t.Optional(UserMuteSchema),
    mutes: t.Optional(
      t.Array(UserMuteSchema, {
        title: 'Mutes',
        description: 'Object with mutes (if multiple users were muted)',
      }),
    ),
    own_user: t.Optional(OwnUserSchema),
  }),
  t.Null(),
])

export const NotificationAddedToChannelEventSchema = t.Object(
  {
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    member: t.Optional(ChannelMemberSchema),
    type: t.String(),
  },
  { title: 'NotificationAddedToChannelEvent' },
)

export const NotificationChannelDeletedEventSchema = t.Object(
  {
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    team: t.Optional(t.String()),
    type: t.String(),
  },
  { title: 'NotificationChannelDeletedEvent' },
)

export const NotificationChannelMutesUpdatedEventSchema = t.Object(
  { created_at: t.Date(), me: OwnUserSchema, type: t.String() },
  { title: 'NotificationChannelMutesUpdatedEvent' },
)

export const NotificationChannelTruncatedEventSchema = t.Object(
  {
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    type: t.String(),
  },
  { title: 'NotificationChannelTruncatedEvent' },
)

export const NotificationInviteAcceptedEventSchema = t.Object(
  {
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    member: t.Optional(ChannelMemberSchema),
    type: t.String(),
    user: t.Optional(UserObjectSchema),
  },
  { title: 'NotificationInviteAcceptedEvent' },
)

export const NotificationInviteRejectedEventSchema = t.Object(
  {
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    member: t.Optional(ChannelMemberSchema),
    type: t.String(),
    user: t.Optional(UserObjectSchema),
  },
  { title: 'NotificationInviteRejectedEvent' },
)

export const NotificationInvitedEventSchema = t.Object(
  {
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    member: t.Optional(ChannelMemberSchema),
    type: t.String(),
    user: t.Optional(UserObjectSchema),
  },
  { title: 'NotificationInvitedEvent' },
)

export const NotificationMarkReadEventSchema = t.Object(
  {
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    team: t.Optional(t.String()),
    total_unread_count: t.Number(),
    type: t.String(),
    unread_channels: t.Number(),
    unread_count: t.Number(),
    user: t.Optional(UserObjectSchema),
  },
  { title: 'NotificationMarkReadEvent' },
)

export const NotificationMarkUnreadEventSchema = t.Object(
  {
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    team: t.Optional(t.String()),
    total_unread_count: t.Number(),
    type: t.String(),
    unread_channels: t.Number(),
    unread_count: t.Number(),
    user: t.Optional(UserObjectSchema),
  },
  { title: 'NotificationMarkUnreadEvent' },
)

export const NotificationMutesUpdatedEventSchema = t.Object(
  { created_at: t.Date(), me: OwnUserSchema, type: t.String() },
  { title: 'NotificationMutesUpdatedEvent' },
)

export const NotificationNewMessageEventSchema = t.Object(
  {
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    message: MessageSchema,
    team: t.Optional(t.String()),
    type: t.String(),
  },
  { title: 'NotificationNewMessageEvent' },
)

export const NotificationRemovedFromChannelEventSchema = t.Object(
  {
    channel: t.Optional(ChannelResponseSchema),
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    member: t.Optional(ChannelMemberSchema),
    type: t.String(),
    user: t.Optional(UserObjectSchema),
  },
  { title: 'NotificationRemovedFromChannelEvent' },
)

export const PushConfigRequestSchema = t.Object({
  offline_only: t.Optional(t.Boolean()),
  version: t.Optional(t.UnionEnum(['v1', 'v2'], { default: undefined })),
})

export const PushProviderRequestSchema = t.Object({
  apn_auth_key: t.Optional(t.String()),
  apn_auth_type: t.Optional(t.String()),
  apn_development: t.Optional(t.Boolean()),
  apn_host: t.Optional(t.String()),
  apn_key_id: t.Optional(t.String()),
  apn_notification_template: t.Optional(t.String()),
  apn_p12_cert: t.Optional(t.String()),
  apn_team_id: t.Optional(t.String()),
  apn_topic: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
  description: t.Optional(t.String({ maxLength: 128 })),
  disabled_at: t.Optional(t.Date()),
  disabled_reason: t.Optional(t.String({ maxLength: 255 })),
  firebase_apn_template: t.Optional(t.String()),
  firebase_credentials: t.Optional(t.String()),
  firebase_data_template: t.Optional(t.String()),
  firebase_notification_template: t.Optional(t.String()),
  firebase_server_key: t.Optional(t.String()),
  huawei_app_id: t.Optional(t.String()),
  huawei_app_secret: t.Optional(t.String()),
  name: t.String({ minLength: 1, maxLength: 36 }),
  type: t.Optional(t.Number()),
  updated_at: t.Optional(t.Date()),
  xiaomi_app_secret: t.Optional(t.String()),
  xiaomi_package_name: t.Optional(t.String()),
})

export const SortParamSchema = t.Union([
  t.Object({ direction: t.Optional(t.Number()), field: t.Optional(t.String()) }),
  t.Null(),
])

export const QueryBannedUsersRequestSchema = t.Object({
  created_at_after: t.Optional(t.Date()),
  created_at_after_or_equal: t.Optional(t.Date()),
  created_at_before: t.Optional(t.Date()),
  created_at_before_or_equal: t.Optional(t.Date()),
  filter_conditions: t.Record(t.String(), t.Unknown()),
  limit: t.Optional(t.Number({ maximum: 300 })),
  offset: t.Optional(t.Number({ maximum: 10000 })),
  sort: t.Optional(t.Array(SortParamSchema)),
  user: t.Optional(UserObjectSchema),
  user_id: t.Optional(
    t.String({
      title: 'User ID',
      description: '**Server-side only**. User ID which server acts upon',
    }),
  ),
})

export const QueryBannedUsersResponseSchema = t.Union([
  t.Object({
    bans: t.Array(BanResponseSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const QueryCampaignsRequestSchema = t.Object({
  filter_conditions: t.Record(t.String(), t.Unknown()),
  limit: t.Optional(t.Number({ minimum: 1, maximum: 20 })),
  sort: t.Optional(CampaignSortSchema),
})

export const QueryCampaignsResponseSchema = t.Union([
  t.Object({
    campaigns: t.Array(CampaignSchema),
    channels: t.Record(t.String(), ChannelSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    segments: t.Record(t.String(), SegmentSchema),
    users: t.Record(t.String(), UserObjectSchema),
  }),
  t.Null(),
])

export const SortParamRequestSchema = t.Union([
  t.Object({ direction: t.Optional(t.Number()), field: t.Optional(t.String()) }),
  t.Null(),
])

export const QueryChannelsRequestSchema = t.Union([
  t.Object(
    {
      client_id: t.Optional(t.String()),
      connection_id: t.Optional(t.String()),
      filter_conditions: t.Optional(t.Record(t.String(), t.Unknown())),
      limit: t.Optional(t.Number({ title: 'Limit', description: 'Number of channels to limit' })),
      member_limit: t.Optional(
        t.Number({
          minimum: 0,
          maximum: 100,
          title: 'Member limit',
          description: 'Number of members to limit',
        }),
      ),
      message_limit: t.Optional(
        t.Number({
          minimum: 0,
          title: 'Message limit',
          description: 'Number of messages to limit',
        }),
      ),
      offset: t.Optional(t.Number({ title: 'Offset', description: 'Channel pagination offset' })),
      presence: t.Optional(t.Boolean({ title: 'Presence' })),
      sort: t.Array(SortParamRequestSchema, {
        title: 'Sort',
        description: 'List of sort parameters',
      }),
      state: t.Optional(
        t.Boolean({ title: 'State', description: 'Whether to update channel state or not' }),
      ),
      user: t.Optional(UserObjectRequestSchema),
      user_id: t.Optional(t.String()),
      watch: t.Optional(
        t.Boolean({
          title: 'Watch',
          description: 'Whether to start watching found channels or not',
        }),
      ),
    },
    { title: 'Query Channels Request' },
  ),
  t.Null(),
])

export const QueryMembersRequestSchema = t.Object({
  created_at_after: t.Optional(t.Date()),
  created_at_after_or_equal: t.Optional(t.Date()),
  created_at_before: t.Optional(t.Date()),
  created_at_before_or_equal: t.Optional(t.Date()),
  filter_conditions: t.Record(t.String(), t.Unknown(), {
    title: 'Filter conditions',
    description: 'Filter to apply to members',
  }),
  id: t.Optional(
    t.String({ maxLength: 64, title: 'Channel ID', description: 'Channel ID to interact with' }),
  ),
  limit: t.Optional(
    t.Number({
      minimum: 0,
      maximum: 300,
      title: 'Limit',
      description: 'Number of records to return',
    }),
  ),
  members: t.Optional(
    t.Array(ChannelMemberSchema, {
      title: 'Members',
      description: 'List of members to search in distinct channels',
    }),
  ),
  offset: t.Optional(
    t.Number({ maximum: 10000, title: 'Offset', description: 'Number of records to offset' }),
  ),
  sort: t.Optional(
    t.Array(SortParamSchema, { title: 'Sort', description: 'Array of sort parameters' }),
  ),
  type: t.String({
    maxLength: 64,
    title: 'Channel type',
    description: 'Channel type to interact with',
  }),
  user: t.Optional(UserObjectSchema),
  user_id: t.Optional(t.String()),
  user_id_gt: t.Optional(t.String()),
  user_id_gte: t.Optional(t.String()),
  user_id_lt: t.Optional(t.String()),
  user_id_lte: t.Optional(t.String()),
})

export const QueryMessageFlagsRequestSchema = t.Object({
  filter_conditions: t.Optional(t.Record(t.String(), t.Unknown())),
  limit: t.Optional(t.Number({ minimum: 0, maximum: 300 })),
  offset: t.Optional(t.Number({ maximum: 10000 })),
  user: t.Optional(UserObjectSchema),
  user_id: t.Optional(
    t.String({
      title: 'User ID',
      description: '**Server-side only**. User ID which server acts upon',
    }),
  ),
})

export const QueryMessageFlagsResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    flags: t.Array(MessageFlagSchema),
  }),
  t.Null(),
])

export const QueryRecipientsRequestSchema = t.Object({
  filter_conditions: t.Record(t.String(), t.Unknown()),
  limit: t.Optional(t.Number({ minimum: 1, maximum: 20 })),
  sort: t.Optional(CampaignSortSchema),
})

export const RecipientSchema = t.Union([
  t.Object({
    campaign_id: t.String(),
    channel_cid: t.String(),
    created_at: t.Date(),
    details: t.String(),
    message_id: t.String(),
    receiver_id: t.String(),
    status: t.String(),
    updated_at: t.Date(),
  }),
  t.Null(),
])

export const QueryRecipientsResponseSchema = t.Union([
  t.Object({
    campaigns: t.Record(t.String(), CampaignSchema),
    channels: t.Record(t.String(), ChannelSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    recipients: t.Array(RecipientSchema),
    segments: t.Record(t.String(), SegmentSchema),
    users: t.Record(t.String(), UserObjectSchema),
  }),
  t.Null(),
])

export const QuerySegmentsRequestSchema = t.Object({
  filter_conditions: t.Record(t.String(), t.Unknown()),
  limit: t.Optional(t.Number({ minimum: 1, maximum: 20 })),
  sort: t.Optional(CampaignSortSchema),
})

export const QuerySegmentsResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    segments: t.Array(SegmentSchema),
  }),
  t.Null(),
])

export const QueryUsersRequestSchema = t.Object({
  client_id: t.Optional(t.String()),
  connection_id: t.Optional(t.String()),
  filter_conditions: t.Record(t.String(), t.Unknown(), {
    title: 'Filter conditions',
    description: 'User filters',
  }),
  id_gt: t.Optional(t.String()),
  id_gte: t.Optional(t.String()),
  id_lt: t.Optional(t.String()),
  id_lte: t.Optional(t.String()),
  limit: t.Optional(t.Number({ minimum: 0, maximum: 100 })),
  offset: t.Optional(t.Number({ maximum: 1000 })),
  presence: t.Optional(
    t.Boolean({ title: 'Presence', description: 'Request user presence status' }),
  ),
  sort: t.Array(SortParamSchema, { title: 'Sort', description: 'Array of sort parameters' }),
  user: t.Optional(UserObjectSchema),
  user_id: t.Optional(t.String()),
})

export const ReactionDeletedEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      message: t.Optional(MessageSchema),
      reaction: t.Optional(ReactionSchema),
      team: t.Optional(t.String()),
      thread_participants: t.Optional(t.Array(UserObjectSchema)),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'ReactionDeletedEvent' },
  ),
  t.Null(),
])

export const ReactionNewEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      message: t.Optional(MessageSchema),
      reaction: t.Optional(ReactionSchema),
      team: t.Optional(t.String()),
      thread_participants: t.Optional(t.Array(UserObjectSchema)),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'ReactionNewEvent' },
  ),
  t.Null(),
])

export const ReactionRemovalResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    message: t.Optional(MessageSchema),
    reaction: t.Optional(ReactionSchema),
  }),
  t.Null(),
])

export const ReactionResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    message: t.Optional(MessageSchema),
    reaction: t.Optional(ReactionSchema),
  }),
  t.Null(),
])

export const ReactionUpdatedEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      message: MessageSchema,
      reaction: ReactionSchema,
      team: t.Optional(t.String()),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'ReactionUpdatedEvent' },
  ),
  t.Null(),
])

export const ReactivateUserRequestSchema = t.Union([
  t.Object({
    created_by_id: t.Optional(
      t.String({
        title: 'Created by ID',
        description: "ID of the user who's reactivating the user",
      }),
    ),
    name: t.Optional(
      t.String({ title: 'Name', description: 'Set this field to put new name for the user' }),
    ),
    restore_messages: t.Optional(
      t.Boolean({ title: 'Restore messages', description: 'Restore previously deleted messages' }),
    ),
    user_id: t.String({ title: 'User ID' }),
  }),
  t.Null(),
])

export const ReactivateUserResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    user: t.Optional(UserObjectSchema),
  }),
  t.Null(),
])

export const ReactivateUsersRequestSchema = t.Union([
  t.Object({
    created_by_id: t.Optional(
      t.String({
        title: 'Created by ID',
        description: "ID of the user who's reactivating the users",
      }),
    ),
    restore_messages: t.Optional(
      t.Boolean({ title: 'Restore messages', description: 'Restore previously deleted messages' }),
    ),
    user_ids: t.Array(t.String(), { title: 'User IDs', description: 'User IDs to reactivate' }),
  }),
  t.Null(),
])

export const ReactivateUsersResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    task_id: t.String(),
  }),
  t.Null(),
])

export const ResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const RestoreUsersRequestSchema = t.Union([
  t.Object({ user_ids: t.Array(t.String()) }),
  t.Null(),
])

export const ResumeCampaignRequestSchema = t.Object({})

export const ResumeCampaignResponseSchema = t.Union([
  t.Object({
    campaign: t.Optional(CampaignSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const ScheduleCampaignRequestSchema = t.Union([
  t.Object({ scheduled_for: t.Optional(t.Number({ minimum: 0 })) }),
  t.Null(),
])

export const ScheduleCampaignResponseSchema = t.Union([
  t.Object({
    campaign: t.Optional(CampaignSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const SearchRequestSchema = t.Object({
  filter_conditions: t.Record(t.String(), t.Unknown(), {
    title: 'Channel filter',
    description: 'Channel filter conditions',
  }),
  limit: t.Optional(t.Number({ title: 'Limit', description: 'Number of messages to return' })),
  message_filter_conditions: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      title: 'Message filter',
      description: 'Message filter conditions',
    }),
  ),
  next: t.Optional(
    t.String({
      title: 'Next',
      description: 'Pagination parameter. Cannot be used with non-zero offset.',
    }),
  ),
  offset: t.Optional(
    t.Number({
      title: 'Offset',
      description: 'Pagination offset. Cannot be used with sort or next.',
    }),
  ),
  query: t.Optional(t.String({ title: 'Query', description: 'Search phrase' })),
  sort: t.Optional(
    t.Array(SortParamSchema, {
      title: 'Sort',
      description: 'Sort parameters. Cannot be used with non-zero offset',
    }),
  ),
})

export const SearchResultMessageSchema = t.Object({
  attachments: t.Array(AttachmentSchema),
  before_message_send_failed: t.Optional(t.Boolean()),
  channel: t.Optional(ChannelResponseSchema),
  cid: t.String(),
  command: t.Optional(t.String()),
  created_at: t.Date(),
  deleted_at: t.Optional(t.Date()),
  html: t.String(),
  i18n: t.Optional(t.Record(t.String(), t.String())),
  id: t.String(),
  image_labels: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  latest_reactions: t.Array(ReactionSchema),
  mentioned_users: t.Array(UserObjectSchema),
  mml: t.Optional(t.String()),
  own_reactions: t.Array(ReactionSchema),
  parent_id: t.Optional(t.String()),
  pin_expires: t.Optional(t.Date()),
  pinned: t.Boolean(),
  pinned_at: t.Optional(t.Date()),
  pinned_by: t.Optional(UserObjectSchema),
  quoted_message: t.Optional(MessageSchema),
  quoted_message_id: t.Optional(t.String()),
  reaction_counts: t.Record(t.String(), t.Number()),
  reaction_scores: t.Record(t.String(), t.Number()),
  reply_count: t.Number(),
  shadowed: t.Boolean(),
  show_in_channel: t.Optional(t.Boolean()),
  silent: t.Boolean(),
  text: t.String(),
  thread_participants: t.Optional(t.Array(UserObjectSchema)),
  type: t.String(),
  updated_at: t.Date(),
  user: t.Optional(UserObjectSchema),
})

export const SearchResultSchema = t.Union([
  t.Object({ message: t.Optional(SearchResultMessageSchema) }),
  t.Null(),
])

export const SearchWarningSchema = t.Object({
  channel_search_cids: t.Optional(
    t.Array(t.String(), {
      title: 'Channel Search CIDs',
      description: 'Channel CIDs for the searched channels',
    }),
  ),
  channel_search_count: t.Optional(
    t.Number({ title: 'Channel Search Count', description: 'Number of channels searched' }),
  ),
  warning_code: t.Number({
    title: 'Warning Code',
    description: 'Code corresponding to the warning',
  }),
  warning_description: t.String({
    title: 'Warning Description',
    description: 'Description of the warning',
  }),
})

export const SearchResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    next: t.Optional(
      t.String({
        title: 'Next',
        description: 'Value to pass to the next search query in order to paginate',
      }),
    ),
    previous: t.Optional(
      t.String({
        title: 'Previous',
        description:
          'Value that points to the previous page. Pass as the next value in a search query to paginate backwards',
      }),
    ),
    results: t.Array(SearchResultSchema, { title: 'Results', description: 'Search results' }),
    results_warning: t.Optional(SearchWarningSchema),
  }),
  t.Null(),
])

export const SegmentUpdateableFieldsRequestSchema = t.Object({
  description: t.Optional(t.String({ maxLength: 256 })),
  filter: t.Optional(t.Record(t.String(), t.Unknown())),
  name: t.Optional(t.String({ maxLength: 128 })),
  type: t.Optional(t.UnionEnum(['user', 'channel'], { default: undefined })),
})

export const SendEventRequestSchema = t.Union([t.Object({ event: EventRequestSchema }), t.Null()])

export const SendMessageRequestSchema = t.Union([
  t.Object(
    {
      force_moderation: t.Optional(
        t.Boolean({
          title: 'Force moderation',
          description: 'Enable moderation on server-side requests',
        }),
      ),
      is_pending_message: t.Optional(
        t.Boolean({
          title: 'Is pending message',
          description:
            'Make the message a pending message. This message will not be viewable to others until it is committed.',
        }),
      ),
      message: MessageRequestSchema,
      pending_message_metadata: t.Optional(t.Record(t.String(), t.String())),
      skip_enrich_url: t.Optional(
        t.Boolean({
          title: 'Skip Enrich URL',
          description: 'Do not try to enrich the links within message',
        }),
      ),
      skip_push: t.Optional(
        t.Boolean({
          title: 'Skip push notifications',
          description: 'Disables all push notifications for this message',
        }),
      ),
    },
    {
      title: 'Send Message Request',
      description: 'Contains all information needed to send new message',
    },
  ),
  t.Null(),
])

export const SendReactionRequestSchema = t.Union([
  t.Object({
    ID: t.Optional(t.String({ writeOnly: true })),
    enforce_unique: t.Optional(
      t.Boolean({
        title: 'Enforce unique',
        description: 'Whether to replace all existing user reactions',
      }),
    ),
    reaction: ReactionRequestSchema,
    skip_push: t.Optional(
      t.Boolean({ title: 'Skip push', description: 'Skips any mobile push notifications' }),
    ),
  }),
  t.Null(),
])

export const UserCustomEventRequestSchema = t.Object({
  created_at: t.Optional(t.Date()),
  type: t.String(),
})

export const SendUserCustomEventRequestSchema = t.Union([
  t.Object({ event: UserCustomEventRequestSchema }),
  t.Null(),
])

export const ShowChannelRequestSchema = t.Union([
  t.Object({ user: t.Optional(UserObjectRequestSchema), user_id: t.Optional(t.String()) }),
  t.Null(),
])

export const ShowChannelResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const StopCampaignRequestSchema = t.Union([t.Object({}), t.Null()])

export const StopCampaignResponseSchema = t.Union([
  t.Object({
    campaign: t.Optional(CampaignSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const StopWatchingResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const SyncRequestSchema = t.Union([
  t.Object({
    channel_cids: t.Optional(
      t.Array(t.String(), { title: 'Channel CIDs', description: 'List of channel CIDs to sync' }),
    ),
    client_id: t.Optional(t.String()),
    connection_id: t.Optional(t.String()),
    last_sync_at: t.Date({
      title: 'Last sync at',
      description: 'Date from which synchronization should happen',
    }),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
    watch: t.Optional(
      t.Boolean({
        title: 'Watch synced channels',
        description:
          'If set to true this will start watching requested and newly added channels that user has access to. If error occurred with this option enabled and it is not an input error - channels will still be watched.',
      }),
    ),
    with_inaccessible_cids: t.Optional(
      t.Boolean({
        title: 'With inaccessible CIDs',
        description: "If set to true this will add 'inaccessible_cids' to response type",
      }),
    ),
  }),
  t.Null(),
])

export const SyncResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    events: t.Array(EventSchema, { title: 'Events', description: 'List of events' }),
    inaccessible_cids: t.Optional(
      t.Array(t.String(), {
        title: 'Inaccessible CIDs',
        description: "List of CIDs that user can't access",
      }),
    ),
  }),
  t.Null(),
])

export const TestCampaignRequestSchema = t.Union([
  t.Object({ users: t.Array(t.String()) }),
  t.Null(),
])

export const TestCampaignResponseSchema = t.Union([
  t.Object(
    {
      details: t.Optional(t.String()),
      duration: t.String(),
      results: t.Optional(
        t.Record(t.String(), t.String(), {
          title: 'Results',
          description: 'Result of the test per user',
        }),
      ),
      status: t.String(),
    },
    { title: 'Test campaign response' },
  ),
  t.Null(),
])

export const TranslateMessageRequestSchema = t.Union([
  t.Object({
    language: t.UnionEnum(
      [
        'af',
        'sq',
        'am',
        'ar',
        'az',
        'bn',
        'bs',
        'bg',
        'zh',
        'zh-TW',
        'hr',
        'cs',
        'da',
        'fa-AF',
        'nl',
        'en',
        'et',
        'fi',
        'fr',
        'fr-CA',
        'ka',
        'de',
        'el',
        'ha',
        'he',
        'hi',
        'hu',
        'id',
        'it',
        'ja',
        'ko',
        'lv',
        'ms',
        'no',
        'fa',
        'ps',
        'pl',
        'pt',
        'ro',
        'ru',
        'sr',
        'sk',
        'sl',
        'so',
        'es',
        'es-MX',
        'sw',
        'sv',
        'tl',
        'ta',
        'th',
        'tr',
        'uk',
        'ur',
        'vi',
      ],
      { title: 'Language', description: 'Language to translate message to', default: undefined },
    ),
  }),
  t.Null(),
])

export const TruncateChannelRequestSchema = t.Union([
  t.Object({
    hard_delete: t.Optional(
      t.Boolean({
        title: 'Hard delete',
        description: 'Permanently delete channel data (messages, reactions, etc.)',
      }),
    ),
    message: t.Optional(MessageRequestSchema),
    skip_push: t.Optional(
      t.Boolean({
        title: 'Skip push',
        description: 'When `message` is set disables all push notifications for it',
      }),
    ),
    truncated_at: t.Optional(
      t.Date({
        title: 'Truncated at',
        description:
          'Truncate channel data up to `truncated_at`. The system message (if provided) creation time is always greater than `truncated_at`',
      }),
    ),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const TruncateChannelResponseSchema = t.Union([
  t.Object({
    channel: t.Optional(ChannelResponseSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    message: t.Optional(MessageSchema),
  }),
  t.Null(),
])

export const TypingStartEventSchema = t.Object(
  {
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    parent_id: t.Optional(t.String()),
    type: t.String(),
    user: t.Optional(UserObjectSchema),
  },
  { title: 'TypingStartEvent' },
)

export const TypingStopEventSchema = t.Object(
  {
    channel_id: t.String(),
    channel_type: t.String(),
    cid: t.String(),
    created_at: t.Date(),
    parent_id: t.Optional(t.String()),
    type: t.String(),
    user: t.Optional(UserObjectSchema),
  },
  { title: 'TypingStopEvent' },
)

export const UnmuteChannelRequestSchema = t.Union([
  t.Object({
    channel_cid: t.String(),
    channel_cids: t.Array(t.String()),
    expiration: t.Optional(t.Number()),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const UnmuteResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const UnmuteUserRequestSchema = t.Union([
  t.Object({
    target_id: t.String(),
    target_ids: t.Array(t.String()),
    timeout: t.Optional(t.Number({ minimum: 0 })),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const XiaomiConfigRequestSchema = t.Object({
  Disabled: t.Optional(t.Boolean({ writeOnly: true })),
  package_name: t.Optional(t.String()),
  secret: t.Optional(t.String()),
})

export const UpdateAppRequestSchema = t.Union([
  t.Object({
    agora_options: t.Optional(ConfigRequestSchema),
    apn_config: t.Optional(APNConfigRequestSchema),
    async_moderation_config: t.Optional(AsyncModerationConfigurationRequestSchema),
    async_url_enrich_enabled: t.Optional(t.Boolean()),
    auto_translation_enabled: t.Optional(t.Boolean()),
    before_message_send_hook_url: t.Optional(t.String()),
    cdn_expiration_seconds: t.Optional(t.Number({ minimum: 14400, maximum: 1209600 })),
    channel_hide_members_only: t.Optional(t.Boolean()),
    custom_action_handler_url: t.Optional(t.String()),
    disable_auth_checks: t.Optional(t.Boolean()),
    disable_permissions_checks: t.Optional(t.Boolean()),
    enforce_unique_usernames: t.Optional(
      t.UnionEnum(['no', 'app', 'team'], { default: undefined }),
    ),
    file_upload_config: t.Optional(FileUploadConfigRequestSchema),
    firebase_config: t.Optional(FirebaseConfigRequestSchema),
    grants: t.Optional(t.Record(t.String(), t.Array(t.String()))),
    hms_options: t.Optional(ConfigRequestSchema),
    huawei_config: t.Optional(HuaweiConfigRequestSchema),
    image_moderation_block_labels: t.Optional(t.Array(t.String())),
    image_moderation_enabled: t.Optional(t.Boolean()),
    image_moderation_labels: t.Optional(t.Array(t.String())),
    image_upload_config: t.Optional(FileUploadConfigRequestSchema),
    migrate_permissions_to_v2: t.Optional(t.Boolean()),
    multi_tenant_enabled: t.Optional(t.Boolean()),
    permission_version: t.Optional(t.UnionEnum(['v1', 'v2'], { default: undefined })),
    push_config: t.Optional(PushConfigRequestSchema),
    reminders_interval: t.Optional(t.Number({ minimum: 60, maximum: 86400 })),
    revoke_tokens_issued_before: t.Optional(t.Date()),
    sqs_key: t.Optional(t.String()),
    sqs_secret: t.Optional(t.String()),
    sqs_url: t.Optional(t.String()),
    user_search_disallowed_roles: t.Optional(t.Array(t.String())),
    video_provider: t.Optional(t.UnionEnum(['agora', 'hms'], { default: undefined })),
    webhook_events: t.Optional(t.Array(t.String())),
    webhook_url: t.Optional(t.String()),
    xiaomi_config: t.Optional(XiaomiConfigRequestSchema),
  }),
  t.Null(),
])

export const UpdateBlockListRequestSchema = t.Union([
  t.Object({
    Name: t.Optional(t.String({ writeOnly: true })),
    words: t.Optional(t.Array(t.String())),
  }),
  t.Null(),
])

export const UpdateCampaignRequestSchema = t.Union([
  t.Object({ campaign: CampaignUpdateableFieldsRequestSchema }),
  t.Null(),
])

export const UpdateCampaignResponseSchema = t.Union([
  t.Object({
    campaign: t.Optional(CampaignSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
  }),
  t.Null(),
])

export const UpdateChannelPartialRequestSchema = t.Union([
  t.Object({
    set: t.Record(t.String(), t.Unknown()),
    unset: t.Array(t.String()),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const UpdateChannelPartialResponseSchema = t.Union([
  t.Object({
    channel: t.Optional(ChannelResponseSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    members: t.Array(ChannelMemberSchema),
  }),
  t.Null(),
])

export const UpdateChannelRequestSchema = t.Union([
  t.Object(
    {
      accept_invite: t.Optional(
        t.Boolean({ title: 'Accept invite', description: 'Set to `true` to accept the invite' }),
      ),
      add_members: t.Optional(
        t.Array(ChannelMemberRequestSchema, {
          title: 'Add members',
          description: 'List of user IDs to add to the channel',
        }),
      ),
      add_moderators: t.Array(t.String(), {
        title: 'Add moderators',
        description: 'List of user IDs to make channel moderators',
      }),
      assign_roles: t.Optional(
        t.Array(ChannelMemberRequestSchema, {
          title: 'Assign roles',
          description:
            'List of channel member role assignments. If any specified user is not part of the channel, the request will fail',
        }),
      ),
      cooldown: t.Optional(
        t.Number({
          minimum: 0,
          maximum: 120,
          title: 'Cool down',
          description: 'Sets cool down period for the channel in seconds',
        }),
      ),
      data: t.Optional(ChannelRequestSchema),
      demote_moderators: t.Array(t.String(), {
        title: 'Demote moderators',
        description: 'List of user IDs to take away moderators status from',
      }),
      hide_history: t.Optional(
        t.Boolean({
          title: 'Hide history',
          description: "Set to `true` to hide channel's history when adding new members",
        }),
      ),
      invites: t.Optional(
        t.Array(ChannelMemberRequestSchema, {
          title: 'Invites',
          description: 'List of user IDs to invite to the channel',
        }),
      ),
      message: t.Optional(MessageRequestSchema),
      reject_invite: t.Optional(
        t.Boolean({ title: 'Reject invite', description: 'Set to `true` to reject the invite' }),
      ),
      remove_members: t.Array(t.String(), {
        title: 'Remove members',
        description: 'List of user IDs to remove from the channel',
      }),
      skip_push: t.Optional(
        t.Boolean({
          title: 'Skip push',
          description: 'When `message` is set disables all push notifications for it',
        }),
      ),
      user: t.Optional(UserObjectRequestSchema),
      user_id: t.Optional(t.String()),
    },
    { title: 'Channel update request' },
  ),
  t.Null(),
])

export const UpdateChannelResponseSchema = t.Union([
  t.Object({
    channel: t.Optional(ChannelResponseSchema),
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    members: t.Array(ChannelMemberSchema),
    message: t.Optional(MessageSchema),
  }),
  t.Null(),
])

export const UpdateChannelTypeRequestSchema = t.Union([
  t.Object({
    NameFromPath: t.Optional(t.String({ writeOnly: true })),
    automod: t.UnionEnum(['disabled', 'simple', 'AI'], { default: undefined }),
    automod_behavior: t.Optional(t.UnionEnum(['flag', 'block'], { default: undefined })),
    automod_thresholds: t.Optional(ThresholdsRequestSchema),
    blocklist: t.Optional(t.String()),
    blocklist_behavior: t.Optional(t.UnionEnum(['flag', 'block'], { default: undefined })),
    commands: t.Optional(
      t.Array(t.String(), {
        title: 'Commands',
        description: 'List of commands that channel supports',
      }),
    ),
    connect_events: t.Optional(t.Boolean()),
    custom_events: t.Optional(t.Boolean()),
    grants: t.Optional(t.Record(t.String(), t.Array(t.String()))),
    max_message_length: t.Optional(t.Number({ maximum: 20000 })),
    message_retention: t.Optional(t.String()),
    mutes: t.Optional(t.Boolean()),
    permissions: t.Optional(t.Array(PolicyRequestSchema)),
    push_notifications: t.Optional(t.Boolean()),
    quotes: t.Optional(t.Boolean()),
    reactions: t.Optional(t.Boolean()),
    read_events: t.Optional(t.Boolean()),
    reminders: t.Optional(t.Boolean()),
    replies: t.Optional(t.Boolean()),
    search: t.Optional(t.Boolean()),
    typing_events: t.Optional(t.Boolean()),
    uploads: t.Optional(t.Boolean()),
    url_enrichment: t.Optional(t.Boolean()),
  }),
  t.Null(),
])

export const UpdateChannelTypeResponseSchema = t.Union([
  t.Object({
    automod: t.UnionEnum(['disabled', 'simple', 'AI'], { default: undefined }),
    automod_behavior: t.UnionEnum(['flag', 'block'], { default: undefined }),
    automod_thresholds: t.Optional(ThresholdsSchema),
    blocklist: t.Optional(t.String()),
    blocklist_behavior: t.Optional(t.UnionEnum(['flag', 'block'], { default: undefined })),
    commands: t.Array(t.String()),
    connect_events: t.Boolean(),
    created_at: t.Date(),
    custom_events: t.Boolean(),
    duration: t.String(),
    grants: t.Record(t.String(), t.Array(t.String())),
    max_message_length: t.Number({ maximum: 20000 }),
    message_retention: t.String(),
    mutes: t.Boolean(),
    name: t.String(),
    permissions: t.Array(PolicyRequest1Schema),
    push_notifications: t.Boolean(),
    quotes: t.Boolean(),
    reactions: t.Boolean(),
    read_events: t.Boolean(),
    reminders: t.Boolean(),
    replies: t.Boolean(),
    search: t.Boolean(),
    typing_events: t.Boolean(),
    updated_at: t.Date(),
    uploads: t.Boolean(),
    url_enrichment: t.Boolean(),
  }),
  t.Null(),
])

export const UpdateCommandRequestSchema = t.Union([
  t.Object(
    {
      Name: t.Optional(t.String({ writeOnly: true })),
      args: t.Optional(
        t.String({
          maxLength: 255,
          title: 'Arguments',
          description: 'Arguments help text, shown in commands auto-completion',
        }),
      ),
      description: t.String({
        maxLength: 255,
        title: 'Description',
        description: 'Description, shown in commands auto-completion',
      }),
      set: t.Optional(
        t.String({
          maxLength: 255,
          title: 'Set',
          description: 'Set name used for grouping commands',
        }),
      ),
    },
    { title: 'Command', description: 'Represents custom chat command' },
  ),
  t.Null(),
])

export const UpdateCommandResponseSchema = t.Union([
  t.Object({ command: t.Optional(CommandSchema), duration: t.String() }),
  t.Null(),
])

export const UpdateMessagePartialRequestSchema = t.Union([
  t.Object({
    set: t.Record(t.String(), t.Unknown(), { title: 'Set', description: 'Sets new field values' }),
    skip_enrich_url: t.Optional(
      t.Boolean({
        title: 'Skip Enrich URL',
        description: 'Do not try to enrich the links within message',
      }),
    ),
    unset: t.Array(t.String(), { title: 'Unset', description: 'Array of field names to unset' }),
    user: t.Optional(UserObjectRequestSchema),
    user_id: t.Optional(t.String()),
  }),
  t.Null(),
])

export const UpdateMessageRequestSchema = t.Union([
  t.Object(
    {
      message: MessageRequestSchema,
      pending_message_metadata: t.Optional(t.Record(t.String(), t.String())),
      skip_enrich_url: t.Optional(
        t.Boolean({
          title: 'Skip Enrich URL',
          description: 'Do not try to enrich the links within message',
        }),
      ),
    },
    {
      title: 'Update Message Request',
      description: 'Contains all information needed to update a message',
    },
  ),
  t.Null(),
])

export const UpdateSegmentRequestSchema = t.Union([
  t.Object({ segment: SegmentUpdateableFieldsRequestSchema }),
  t.Null(),
])

export const UpdateSegmentResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    segment: t.Optional(SegmentSchema),
  }),
  t.Null(),
])

export const UpdateUserPartialRequestSchema = t.Union([
  t.Object({
    id: t.String({ title: 'ID', description: 'User ID to update' }),
    set: t.Record(t.String(), t.Unknown()),
    unset: t.Array(t.String()),
  }),
  t.Null(),
])

export const UpdateUsersRequestSchema = t.Union([
  t.Object({
    users: t.Record(t.String(), UserObjectRequestSchema, {
      title: 'Users',
      description: 'Object containing users',
    }),
  }),
  t.Null(),
])

export const UpdateUsersResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    users: t.Record(t.String(), UserObjectSchema, {
      title: 'Users',
      description: 'Object containing users',
    }),
  }),
  t.Null(),
])

export const UpsertPushProviderRequestSchema = t.Union([
  t.Object({ push_provider: t.Optional(PushProviderRequestSchema) }),
  t.Null(),
])

export const UpsertPushProviderResponseSchema = t.Union([
  t.Object({
    duration: t.String({
      title: 'Duration',
      description: 'Duration of the request in human-readable format',
    }),
    push_provider: PushProviderSchema,
  }),
  t.Null(),
])

export const UserBannedEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      created_by: UserObjectSchema,
      expiration: t.Optional(t.Date()),
      reason: t.Optional(t.String()),
      shadow: t.Boolean(),
      team: t.Optional(t.String()),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'UserBannedEvent' },
  ),
  t.Null(),
])

export const UserDeactivatedEventSchema = t.Union([
  t.Object(
    {
      created_at: t.Date(),
      created_by: UserObjectSchema,
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'UserDeactivatedEvent' },
  ),
  t.Null(),
])

export const UserDeletedEventSchema = t.Union([
  t.Object(
    {
      created_at: t.Date(),
      delete_conversation_channels: t.Boolean(),
      hard_delete: t.Boolean(),
      mark_messages_deleted: t.Boolean(),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'UserDeletedEvent' },
  ),
  t.Null(),
])

export const UserFlaggedEventSchema = t.Union([
  t.Object(
    {
      created_at: t.Date(),
      target_user: t.Optional(t.String()),
      target_users: t.Optional(t.Array(t.String())),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'UserFlaggedEvent' },
  ),
  t.Null(),
])

export const UserMutedEventSchema = t.Union([
  t.Object(
    {
      created_at: t.Date(),
      target_user: t.Optional(t.String()),
      target_users: t.Optional(t.Array(t.String())),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'UserMutedEvent' },
  ),
  t.Null(),
])

export const UserPresenceChangedEventSchema = t.Union([
  t.Object(
    { created_at: t.Date(), type: t.String(), user: t.Optional(UserObjectSchema) },
    { title: 'UserPresenceChangedEvent' },
  ),
  t.Null(),
])

export const UserReactivatedEventSchema = t.Union([
  t.Object(
    { created_at: t.Date(), type: t.String(), user: t.Optional(UserObjectSchema) },
    { title: 'UserReactivatedEvent' },
  ),
  t.Null(),
])

export const UserResponseSchema = t.Union([
  t.Object({
    ban_expires: t.Optional(t.Date()),
    banned: t.Boolean(),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    deactivated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    deleted_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    id: t.String(),
    invisible: t.Optional(t.Boolean()),
    language: t.Optional(t.String()),
    last_active: t.ReadonlyOptional(t.Date({ readOnly: true })),
    online: t.Readonly(t.Boolean({ readOnly: true })),
    push_notifications: t.Optional(PushNotificationSettingsSchema),
    revoke_tokens_issued_before: t.Optional(t.Date()),
    role: t.String(),
    shadow_banned: t.Boolean({
      title: 'Shadow banned',
      description: 'Whether user is shadow banned or not',
    }),
    teams: t.Optional(t.Array(t.String())),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  }),
  t.Null(),
])

export const UserUnbannedEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      shadow: t.Boolean(),
      team: t.Optional(t.String()),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'UserUnbannedEvent' },
  ),
  t.Null(),
])

export const UserUnmutedEventSchema = t.Union([
  t.Object(
    {
      created_at: t.Date(),
      target_user: t.Optional(t.String()),
      target_users: t.Optional(t.Array(t.String())),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
    },
    { title: 'UserUnmutedEvent' },
  ),
  t.Null(),
])

export const UserUnreadReminderEventSchema = t.Object(
  {
    channels: t.Record(t.String(), ChannelMessagesSchema),
    created_at: t.Date(),
    type: t.String(),
    user: t.Optional(UserObjectSchema),
  },
  { title: 'UserUnreadReminderEvent' },
)

export const UserUpdatedEventSchema = t.Union([
  t.Object(
    { created_at: t.Date(), type: t.String(), user: t.Optional(UserObjectSchema) },
    { title: 'UserUpdatedEvent' },
  ),
  t.Null(),
])

export const UserWatchingStartEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      team: t.Optional(t.String()),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
      watcher_count: t.Number(),
    },
    { title: 'UserWatchingStartEvent' },
  ),
  t.Null(),
])

export const UserWatchingStopEventSchema = t.Union([
  t.Object(
    {
      channel_id: t.String(),
      channel_type: t.String(),
      cid: t.String(),
      created_at: t.Date(),
      type: t.String(),
      user: t.Optional(UserObjectSchema),
      watcher_count: t.Number(),
    },
    { title: 'UserWatchingStopEvent' },
  ),
  t.Null(),
])

export const UsersResponseSchema = t.Union([
  t.Object({
    duration: t.String(),
    users: t.Array(UserResponseSchema, { title: 'Users', description: 'List of found users' }),
  }),
  t.Null(),
])
