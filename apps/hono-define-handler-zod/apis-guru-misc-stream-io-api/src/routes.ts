import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APIErrorSchema = z
  .object({
    StatusCode: z.number().meta({ description: 'Response HTTP status code' }),
    code: z.number().meta({ description: 'API error code' }),
    details: z.array(z.number()).meta({ description: 'Additional error-specific information' }),
    duration: z.string().meta({ description: 'Request duration' }),
    exception_fields: z
      .record(z.string(), z.string())
      .meta({ description: 'Additional error info' })
      .exactOptional(),
    message: z.string().meta({ description: 'Message describing an error' }),
    more_info: z.string().meta({ description: 'URL with additional information' }),
  })
  .nullable()

export type APIError = z.infer<typeof APIErrorSchema>

export const APNConfigFieldsSchema = z.object({
  auth_key: z.string().exactOptional(),
  auth_type: z.string().exactOptional(),
  bundle_id: z.string().exactOptional(),
  development: z.boolean(),
  enabled: z.boolean(),
  host: z.string().exactOptional(),
  key_id: z.string().exactOptional(),
  notification_template: z.string(),
  p12_cert: z.string().exactOptional(),
  team_id: z.string().exactOptional(),
})

export type APNConfigFields = z.infer<typeof APNConfigFieldsSchema>

export const APNConfigRequestSchema = z.object({
  Disabled: z.boolean().meta({ writeOnly: true }).exactOptional(),
  auth_key: z.string().exactOptional(),
  auth_type: z.enum(['certificate', 'token']).exactOptional(),
  bundle_id: z.string().exactOptional(),
  development: z.boolean().exactOptional(),
  host: z.string().exactOptional(),
  key_id: z.string().exactOptional(),
  notification_template: z.string().exactOptional(),
  p12_cert: z.string().exactOptional(),
  team_id: z.string().exactOptional(),
})

export type APNConfigRequest = z.infer<typeof APNConfigRequestSchema>

export const ActionSchema = z
  .object({
    name: z.string(),
    style: z.string().exactOptional(),
    text: z.string(),
    type: z.string(),
    value: z.string().exactOptional(),
  })
  .nullable()

export type Action = z.infer<typeof ActionSchema>

export const ActionRequestSchema = z
  .object({
    name: z.string().exactOptional(),
    style: z.string().exactOptional(),
    text: z.string().exactOptional(),
    type: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .nullable()

export type ActionRequest = z.infer<typeof ActionRequestSchema>

export const AgoraCallSchema = z.object({ channel: z.string() })

export type AgoraCall = z.infer<typeof AgoraCallSchema>

export const AnyEventSchema = z
  .object({ created_at: z.iso.datetime({ offset: true }), type: z.string() })
  .nullable()

export type AnyEvent = z.infer<typeof AnyEventSchema>

export const ConfigSchema = z.object({
  app_certificate: z.string(),
  app_id: z.string(),
  default_role: z.enum(['attendee', 'publisher', 'subscriber', 'admin']).exactOptional(),
  role_map: z.record(z.string(), z.string()).exactOptional(),
})

export type Config = z.infer<typeof ConfigSchema>

export const LabelThresholdsSchema = z.object({
  block: z
    .float32()
    .min(0)
    .max(1)
    .meta({ description: 'Threshold for automatic message block' })
    .exactOptional(),
  flag: z
    .float32()
    .min(0)
    .max(1)
    .meta({ description: 'Threshold for automatic message flag' })
    .exactOptional(),
})

export type LabelThresholds = z.infer<typeof LabelThresholdsSchema>

export const ThresholdsSchema = z
  .object({
    explicit: LabelThresholdsSchema.meta({
      description: 'Thresholds for explicit messages',
    }).exactOptional(),
    spam: LabelThresholdsSchema.meta({ description: 'Thresholds for spam' }).exactOptional(),
    toxic: LabelThresholdsSchema.meta({
      description: 'Thresholds for toxic messages',
    }).exactOptional(),
  })
  .meta({ description: 'Sets thresholds for AI moderation' })

export type Thresholds = z.infer<typeof ThresholdsSchema>

export const ChannelConfigSchema = z.object({
  automod: z.enum(['disabled', 'simple', 'AI']),
  automod_behavior: z.enum(['flag', 'block']),
  automod_thresholds: ThresholdsSchema.exactOptional(),
  blocklist: z.string().exactOptional(),
  blocklist_behavior: z.enum(['flag', 'block']).exactOptional(),
  commands: z.array(z.string()).meta({ description: 'List of commands that channel supports' }),
  connect_events: z.boolean(),
  created_at: z.iso.datetime({ offset: true }),
  custom_events: z.boolean(),
  max_message_length: z.number().max(20000),
  message_retention: z.string(),
  mutes: z.boolean(),
  name: z.string(),
  push_notifications: z.boolean(),
  quotes: z.boolean(),
  reactions: z.boolean(),
  read_events: z.boolean(),
  reminders: z.boolean(),
  replies: z.boolean(),
  search: z.boolean(),
  typing_events: z.boolean(),
  updated_at: z.iso.datetime({ offset: true }),
  uploads: z.boolean(),
  url_enrichment: z.boolean(),
})

export type ChannelConfig = z.infer<typeof ChannelConfigSchema>

export const FileUploadConfigSchema = z.object({
  allowed_file_extensions: z.array(z.string()),
  allowed_mime_types: z.array(z.string()),
  blocked_file_extensions: z.array(z.string()),
  blocked_mime_types: z.array(z.string()),
})

export type FileUploadConfig = z.infer<typeof FileUploadConfigSchema>

export const PolicySchema = z.object({
  action: z.number(),
  created_at: z.iso.datetime({ offset: true }),
  name: z.string(),
  owner: z.boolean(),
  priority: z.number(),
  resources: z.array(z.string()),
  roles: z.array(z.string()),
  updated_at: z.iso.datetime({ offset: true }),
})

export type Policy = z.infer<typeof PolicySchema>

export const FirebaseConfigFieldsSchema = z.object({
  apn_template: z.string(),
  credentials_json: z.string().exactOptional(),
  data_template: z.string(),
  enabled: z.boolean(),
  notification_template: z.string(),
  server_key: z.string().exactOptional(),
})

export type FirebaseConfigFields = z.infer<typeof FirebaseConfigFieldsSchema>

export const HuaweiConfigFieldsSchema = z.object({
  enabled: z.boolean(),
  id: z.string().exactOptional(),
  secret: z.string().exactOptional(),
})

export type HuaweiConfigFields = z.infer<typeof HuaweiConfigFieldsSchema>

export const PushProviderSchema = z
  .object({
    apn_auth_key: z.string().exactOptional(),
    apn_auth_type: z.string().exactOptional(),
    apn_development: z.boolean().exactOptional(),
    apn_host: z.string().exactOptional(),
    apn_key_id: z.string().exactOptional(),
    apn_notification_template: z.string().exactOptional(),
    apn_p12_cert: z.string().exactOptional(),
    apn_team_id: z.string().exactOptional(),
    apn_topic: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    description: z.string().max(128).exactOptional(),
    disabled_at: z.iso.datetime({ offset: true }).exactOptional(),
    disabled_reason: z.string().max(255).exactOptional(),
    firebase_apn_template: z.string().exactOptional(),
    firebase_credentials: z.string().exactOptional(),
    firebase_data_template: z.string().exactOptional(),
    firebase_notification_template: z.string().exactOptional(),
    firebase_server_key: z.string().exactOptional(),
    huawei_app_id: z.string().exactOptional(),
    huawei_app_secret: z.string().exactOptional(),
    name: z.string().min(1).max(36),
    type: z.number(),
    updated_at: z.iso.datetime({ offset: true }),
    xiaomi_app_secret: z.string().exactOptional(),
    xiaomi_package_name: z.string().exactOptional(),
  })
  .nullable()

export type PushProvider = z.infer<typeof PushProviderSchema>

export const XiaomiConfigFieldsSchema = z.object({
  enabled: z.boolean(),
  package_name: z.string().exactOptional(),
  secret: z.string().exactOptional(),
})

export type XiaomiConfigFields = z.infer<typeof XiaomiConfigFieldsSchema>

export const PushNotificationFieldsSchema = z.object({
  apn: APNConfigFieldsSchema,
  firebase: FirebaseConfigFieldsSchema,
  huawei: HuaweiConfigFieldsSchema,
  offline_only: z.boolean(),
  providers: z.array(PushProviderSchema).exactOptional(),
  version: z.string(),
  xiaomi: XiaomiConfigFieldsSchema,
})

export type PushNotificationFields = z.infer<typeof PushNotificationFieldsSchema>

export const AppSchema = z.object({
  agora_options: ConfigSchema.exactOptional(),
  async_url_enrich_enabled: z.boolean(),
  auto_translation_enabled: z.boolean().exactOptional(),
  before_message_send_hook_url: z.string().exactOptional(),
  campaign_enabled: z.boolean(),
  cdn_expiration_seconds: z.number(),
  channel_configs: z
    .record(z.string(), ChannelConfigSchema)
    .meta({ description: 'Object with channel configs' }),
  custom_action_handler_url: z.string(),
  disable_auth_checks: z.boolean(),
  disable_permissions_checks: z.boolean(),
  enforce_unique_usernames: z.string(),
  file_upload_config: FileUploadConfigSchema,
  grants: z.record(z.string(), z.array(z.string())),
  hms_options: ConfigSchema.exactOptional(),
  image_moderation_enabled: z.boolean(),
  image_moderation_labels: z.array(z.string()).exactOptional(),
  image_upload_config: FileUploadConfigSchema,
  multi_tenant_enabled: z.boolean(),
  name: z.string(),
  organization: z.string(),
  permission_version: z.string(),
  policies: z.record(z.string(), z.array(PolicySchema)),
  push_notifications: PushNotificationFieldsSchema,
  reminders_interval: z.number(),
  revoke_tokens_issued_before: z.iso.datetime({ offset: true }).exactOptional(),
  search_backend: z
    .enum(['elasticsearch', 'postgres', 'disabled'])
    .meta({ description: 'Backend implementation used for search' }),
  sqs_key: z.string(),
  sqs_secret: z.string(),
  sqs_url: z.string(),
  suspended: z.boolean(),
  suspended_explanation: z.string(),
  user_search_disallowed_roles: z.array(z.string()),
  video_provider: z.string(),
  webhook_events: z.array(z.string()),
  webhook_url: z.string(),
})

export type App = z.infer<typeof AppSchema>

export const AsyncModerationCallbackConfigRequestSchema = z.object({
  mode: z.enum(['CALLBACK_MODE_NONE', 'CALLBACK_MODE_REST', 'CALLBACK_MODE_TWIRP']).exactOptional(),
  server_url: z.string().exactOptional(),
})

export type AsyncModerationCallbackConfigRequest = z.infer<
  typeof AsyncModerationCallbackConfigRequestSchema
>

export const AsyncModerationConfigurationRequestSchema = z.object({
  callback: AsyncModerationCallbackConfigRequestSchema.exactOptional(),
  timeout_ms: z.number().exactOptional(),
})

export type AsyncModerationConfigurationRequest = z.infer<
  typeof AsyncModerationConfigurationRequestSchema
>

export const FieldSchema = z
  .object({ short: z.boolean(), title: z.string(), value: z.string() })
  .nullable()

export type Field = z.infer<typeof FieldSchema>

export const ImageDataSchema = z.object({
  frames: z.string(),
  height: z.string(),
  size: z.string(),
  url: z.string(),
  width: z.string(),
})

export type ImageData = z.infer<typeof ImageDataSchema>

export const ImagesSchema = z.object({
  fixed_height: ImageDataSchema,
  fixed_height_downsampled: ImageDataSchema,
  fixed_height_still: ImageDataSchema,
  fixed_width: ImageDataSchema,
  fixed_width_downsampled: ImageDataSchema,
  fixed_width_still: ImageDataSchema,
  original: ImageDataSchema,
})

export type Images = z.infer<typeof ImagesSchema>

export const AttachmentSchema = z
  .looseObject({
    actions: z.array(ActionSchema).exactOptional(),
    asset_url: z.string().exactOptional(),
    author_icon: z.string().exactOptional(),
    author_link: z.string().exactOptional(),
    author_name: z.string().exactOptional(),
    color: z.string().exactOptional(),
    fallback: z.string().exactOptional(),
    fields: z.array(FieldSchema).exactOptional(),
    footer: z.string().exactOptional(),
    footer_icon: z.string().exactOptional(),
    giphy: ImagesSchema.exactOptional(),
    image_url: z.string().exactOptional(),
    og_scrape_url: z.string().exactOptional(),
    original_height: z.number().exactOptional(),
    original_width: z.number().exactOptional(),
    pretext: z.string().exactOptional(),
    text: z.string().exactOptional(),
    thumb_url: z.string().exactOptional(),
    title: z.string().exactOptional(),
    title_link: z.string().exactOptional(),
    type: z
      .string()
      .meta({ description: 'Attachment type (e.g. image, video, url)' })
      .exactOptional(),
  })
  .nullable()

export type Attachment = z.infer<typeof AttachmentSchema>

export const FieldRequestSchema = z
  .object({
    short: z.boolean().exactOptional(),
    title: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .nullable()

export type FieldRequest = z.infer<typeof FieldRequestSchema>

export const ImageDataRequestSchema = z.object({
  frames: z.string().exactOptional(),
  height: z.string().exactOptional(),
  size: z.string().exactOptional(),
  url: z.string().exactOptional(),
  width: z.string().exactOptional(),
})

export type ImageDataRequest = z.infer<typeof ImageDataRequestSchema>

export const ImagesRequestSchema = z.object({
  fixed_height: ImageDataRequestSchema.exactOptional(),
  fixed_height_downsampled: ImageDataRequestSchema.exactOptional(),
  fixed_height_still: ImageDataRequestSchema.exactOptional(),
  fixed_width: ImageDataRequestSchema.exactOptional(),
  fixed_width_downsampled: ImageDataRequestSchema.exactOptional(),
  fixed_width_still: ImageDataRequestSchema.exactOptional(),
  original: ImageDataRequestSchema.exactOptional(),
})

export type ImagesRequest = z.infer<typeof ImagesRequestSchema>

export const AttachmentRequestSchema = z
  .looseObject({
    actions: z.array(ActionRequestSchema).exactOptional(),
    asset_url: z.string().exactOptional(),
    author_icon: z.string().exactOptional(),
    author_link: z.string().exactOptional(),
    author_name: z.string().exactOptional(),
    color: z.string().exactOptional(),
    fallback: z.string().exactOptional(),
    fields: z.array(FieldRequestSchema).exactOptional(),
    footer: z.string().exactOptional(),
    footer_icon: z.string().exactOptional(),
    giphy: ImagesRequestSchema.exactOptional(),
    image_url: z.string().exactOptional(),
    og_scrape_url: z.string().exactOptional(),
    original_height: z.number().exactOptional(),
    original_width: z.number().exactOptional(),
    pretext: z.string().exactOptional(),
    text: z.string().exactOptional(),
    thumb_url: z.string().exactOptional(),
    title: z.string().exactOptional(),
    title_link: z.string().exactOptional(),
    type: z
      .string()
      .meta({ description: 'Attachment type (e.g. image, video, url)' })
      .exactOptional(),
  })
  .nullable()

export type AttachmentRequest = z.infer<typeof AttachmentRequestSchema>

export const FlagMessageDetailsSchema = z.object({
  pin_changed: z.boolean().exactOptional(),
  should_enrich: z.boolean().exactOptional(),
  skip_push: z.boolean().exactOptional(),
  updated_by_id: z.string().exactOptional(),
})

export type FlagMessageDetails = z.infer<typeof FlagMessageDetailsSchema>

export const ModerationResponseSchema = z.object({
  action: z.string(),
  explicit: z.float32(),
  spam: z.float32(),
  toxic: z.float32(),
})

export type ModerationResponse = z.infer<typeof ModerationResponseSchema>

export const MessageModerationResultSchema = z.object({
  action: z.string(),
  ai_moderation_response: ModerationResponseSchema.exactOptional(),
  blocked_word: z.string().exactOptional(),
  blocklist_name: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  message_id: z.string(),
  moderated_by: z.string().exactOptional(),
  moderation_thresholds: ThresholdsSchema.exactOptional(),
  updated_at: z.iso.datetime({ offset: true }),
  user_bad_karma: z.boolean(),
  user_karma: z.float32(),
})

export type MessageModerationResult = z.infer<typeof MessageModerationResultSchema>

export const AutomodDetailsSchema = z.object({
  action: z.string().exactOptional(),
  image_labels: z.array(z.string()).exactOptional(),
  message_details: FlagMessageDetailsSchema.exactOptional(),
  original_message_type: z.string().exactOptional(),
  result: MessageModerationResultSchema.exactOptional(),
})

export type AutomodDetails = z.infer<typeof AutomodDetailsSchema>

export const PushNotificationSettingsRequestSchema = z.object({
  disabled: z.boolean().exactOptional(),
  disabled_until: z.iso.datetime({ offset: true }).exactOptional(),
})

export type PushNotificationSettingsRequest = z.infer<typeof PushNotificationSettingsRequestSchema>

export const UserObjectRequestSchema = z
  .looseObject({
    ban_expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date of the ban' })
      .exactOptional(),
    banned: z.boolean().meta({ description: 'Whether a user is banned or not' }).exactOptional(),
    id: z.string().meta({ description: 'Unique user identifier' }),
    invisible: z.boolean().exactOptional(),
    language: z.string().meta({ description: 'Preferred language of a user' }).exactOptional(),
    push_notifications: PushNotificationSettingsRequestSchema.exactOptional(),
    revoke_tokens_issued_before: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Revocation date for tokens' })
      .exactOptional(),
    role: z
      .string()
      .meta({ description: 'Determines the set of user permissions' })
      .exactOptional(),
    teams: z
      .array(z.string())
      .meta({ description: 'List of teams user is a part of' })
      .exactOptional(),
  })
  .meta({ description: 'Represents chat user' })

export type UserObjectRequest = z.infer<typeof UserObjectRequestSchema>

export const BanRequestSchema = z
  .object({
    banned_by: UserObjectRequestSchema.meta({
      description: 'User who issued a ban',
    }).exactOptional(),
    banned_by_id: z.string().meta({ description: 'User ID who issued a ban' }).exactOptional(),
    id: z.string().meta({ description: 'Channel ID to ban user in' }).exactOptional(),
    ip_ban: z.boolean().meta({ description: 'Whether to perform IP ban or not' }).exactOptional(),
    reason: z.string().meta({ description: 'Ban reason' }).exactOptional(),
    shadow: z
      .boolean()
      .meta({ description: 'Whether to perform shadow ban or not' })
      .exactOptional(),
    target_user_id: z.string().meta({ description: 'ID of user to ban' }),
    timeout: z
      .number()
      .meta({
        description: 'Timeout of ban in minutes. User will be unbanned after this period of time',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'Channel type to ban user in' }).exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type BanRequest = z.infer<typeof BanRequestSchema>

export const PushNotificationSettingsSchema = z.object({
  disabled: z.boolean().exactOptional(),
  disabled_until: z.iso.datetime({ offset: true }).exactOptional(),
})

export type PushNotificationSettings = z.infer<typeof PushNotificationSettingsSchema>

export const UserObjectSchema = z
  .looseObject({
    ban_expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date of the ban' })
      .exactOptional(),
    banned: z.boolean().meta({ description: 'Whether a user is banned or not' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation', readOnly: true })
      .exactOptional(),
    deactivated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of deactivation', readOnly: true })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of deletion', readOnly: true })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique user identifier' }),
    invisible: z.boolean().exactOptional(),
    language: z.string().meta({ description: 'Preferred language of a user' }).exactOptional(),
    last_active: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of last activity', readOnly: true })
      .exactOptional(),
    online: z.boolean().meta({ description: 'Whether a user online or not', readOnly: true }),
    push_notifications: PushNotificationSettingsSchema.exactOptional(),
    revoke_tokens_issued_before: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Revocation date for tokens' })
      .exactOptional(),
    role: z.string().meta({ description: 'Determines the set of user permissions' }),
    teams: z
      .array(z.string())
      .meta({ description: 'List of teams user is a part of' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents chat user' })

export type UserObject = z.infer<typeof UserObjectSchema>

export const CommandSchema = z
  .object({
    args: z
      .string()
      .meta({ description: 'Arguments help text, shown in commands auto-completion' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation', readOnly: true })
      .exactOptional(),
    description: z.string().meta({ description: 'Description, shown in commands auto-completion' }),
    name: z.string().meta({ description: 'Unique command name' }),
    set: z.string().meta({ description: 'Set name used for grouping commands' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update', readOnly: true })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Represents custom chat command' })

export type Command = z.infer<typeof CommandSchema>

export const ChannelConfigWithInfoSchema = z.object({
  automod: z.enum(['disabled', 'simple', 'AI']),
  automod_behavior: z.enum(['flag', 'block']),
  automod_thresholds: ThresholdsSchema.exactOptional(),
  blocklist: z.string().exactOptional(),
  blocklist_behavior: z.enum(['flag', 'block']).exactOptional(),
  commands: z.array(CommandSchema),
  connect_events: z.boolean(),
  created_at: z.iso.datetime({ offset: true }),
  custom_events: z.boolean(),
  grants: z.record(z.string(), z.array(z.string())).exactOptional(),
  max_message_length: z.number().max(20000),
  message_retention: z.string(),
  mutes: z.boolean(),
  name: z.string(),
  push_notifications: z.boolean(),
  quotes: z.boolean(),
  reactions: z.boolean(),
  read_events: z.boolean(),
  reminders: z.boolean(),
  replies: z.boolean(),
  search: z.boolean(),
  typing_events: z.boolean(),
  updated_at: z.iso.datetime({ offset: true }),
  uploads: z.boolean(),
  url_enrichment: z.boolean(),
})

export type ChannelConfigWithInfo = z.infer<typeof ChannelConfigWithInfoSchema>

export const ChannelMemberSchema = z
  .object({
    ban_expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date of the ban' })
      .exactOptional(),
    banned: z.boolean().meta({ description: 'Whether member is banned this channel or not' }),
    channel_role: z.string().meta({ description: 'Role of the member in the channel' }),
    created_at: z.iso.datetime({ offset: true }).meta({ description: 'Date/time of creation' }),
    deleted_at: z.iso.datetime({ offset: true }).exactOptional(),
    invite_accepted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when invite was accepted' })
      .exactOptional(),
    invite_rejected_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when invite was rejected' })
      .exactOptional(),
    invited: z.boolean().meta({ description: 'Whether member was invited or not' }).exactOptional(),
    is_moderator: z
      .boolean()
      .meta({ description: 'Whether member is channel moderator or not' })
      .exactOptional(),
    role: z
      .enum(['member', 'moderator', 'admin', 'owner'])
      .meta({
        description:
          'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
      })
      .exactOptional(),
    shadow_banned: z
      .boolean()
      .meta({ description: 'Whether member is shadow banned in this channel or not' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' }),
    user: UserObjectSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type ChannelMember = z.infer<typeof ChannelMemberSchema>

export const ChannelResponseSchema = z
  .looseObject({
    auto_translation_enabled: z
      .boolean()
      .meta({ description: 'Whether auto translation is enabled or not' })
      .exactOptional(),
    auto_translation_language: z
      .string()
      .meta({ description: 'Language to translate to when auto translation is active' })
      .exactOptional(),
    cid: z.string().meta({ description: 'Channel CID (<type>:<id>)' }),
    config: ChannelConfigWithInfoSchema.meta({
      description: 'Channel configuration',
    }).exactOptional(),
    cooldown: z
      .number()
      .meta({ description: 'Cooldown period after sending each message' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation' })
      .exactOptional(),
    created_by: UserObjectSchema.meta({ description: 'Creator of the channel' }).exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of deletion' })
      .exactOptional(),
    disabled: z.boolean(),
    frozen: z.boolean().meta({ description: 'Whether channel is frozen or not' }),
    hidden: z
      .boolean()
      .meta({ description: 'Whether this channel is hidden by current user or not' })
      .exactOptional(),
    hide_messages_before: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date since when the message history is accessible' })
      .exactOptional(),
    id: z.string().meta({ description: 'Channel unique ID' }),
    last_message_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of the last message sent' })
      .exactOptional(),
    member_count: z
      .number()
      .meta({ description: 'Number of members in the channel' })
      .exactOptional(),
    members: z
      .array(ChannelMemberSchema)
      .meta({ description: 'List of channel members (max 100)' })
      .exactOptional(),
    mute_expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of mute expiration' })
      .exactOptional(),
    muted: z
      .boolean()
      .meta({ description: 'Whether this channel is muted or not' })
      .exactOptional(),
    own_capabilities: z
      .array(z.string())
      .meta({ description: 'List of channel capabilities of authenticated user' })
      .exactOptional(),
    team: z
      .string()
      .meta({ description: 'Team the channel belongs to (multi-tenant only)' })
      .exactOptional(),
    truncated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of the latest truncation of the channel' })
      .exactOptional(),
    truncated_by: UserObjectSchema.exactOptional(),
    type: z.string().meta({ description: 'Type of the channel' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' })
      .exactOptional(),
  })
  .meta({ description: 'Represents channel in chat' })

export type ChannelResponse = z.infer<typeof ChannelResponseSchema>

export const BanResponseSchema = z
  .object({
    banned_by: UserObjectSchema.exactOptional(),
    channel: ChannelResponseSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    expires: z.iso.datetime({ offset: true }).exactOptional(),
    reason: z.string().exactOptional(),
    shadow: z.boolean().exactOptional(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type BanResponse = z.infer<typeof BanResponseSchema>

export const BlockListSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation' })
      .exactOptional(),
    name: z.string().meta({ description: 'Block list name' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' })
      .exactOptional(),
    words: z.array(z.string()).meta({ description: 'List of words to block' }),
  })
  .meta({ description: 'Block list contains restricted words' })

export type BlockList = z.infer<typeof BlockListSchema>

export const HMSCallSchema = z.object({ room_id: z.string(), room_name: z.string() })

export type HMSCall = z.infer<typeof HMSCallSchema>

export const CallSchema = z.object({
  agora: AgoraCallSchema.exactOptional(),
  hms: HMSCallSchema.exactOptional(),
  id: z.string(),
  provider: z.string(),
  type: z.string(),
})

export type Call = z.infer<typeof CallSchema>

export const CampaignSchema = z.object({
  attachments: z.array(AttachmentSchema),
  channel_type: z.string().max(64),
  completed_at: z.iso.datetime({ offset: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  defaults: z.record(z.string(), z.string()),
  description: z.string().max(1024),
  details: z.string().exactOptional(),
  errored_messages: z.number().exactOptional(),
  failed_at: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.string(),
  name: z.string().max(256),
  resumed_at: z.iso.datetime({ offset: true }).exactOptional(),
  scheduled_at: z.iso.datetime({ offset: true }).exactOptional(),
  scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
  segment_id: z.string(),
  sender_id: z.string(),
  sent_messages: z.number().exactOptional(),
  status: z.string().exactOptional(),
  stopped_at: z.iso.datetime({ offset: true }).exactOptional(),
  task_id: z.string().exactOptional(),
  text: z.string(),
  updated_at: z.iso.datetime({ offset: true }),
})

export type Campaign = z.infer<typeof CampaignSchema>

export const CampaignDataRequestSchema = z.object({
  attachments: z.array(AttachmentRequestSchema).exactOptional(),
  channel_type: z.string().max(64).exactOptional(),
  defaults: z.record(z.string(), z.string()).exactOptional(),
  description: z.string().max(1024).exactOptional(),
  name: z.string().max(256),
  segment_id: z.string(),
  sender_id: z.string(),
  text: z.string(),
})

export type CampaignDataRequest = z.infer<typeof CampaignDataRequestSchema>

export const CampaignSortFieldSchema = z.object({ field: z.string(), value: z.any() })

export type CampaignSortField = z.infer<typeof CampaignSortFieldSchema>

export const CampaignSortSchema = z.object({
  direction: z.enum(['asc', 'desc']).exactOptional(),
  fields: z.array(CampaignSortFieldSchema),
})

export type CampaignSort = z.infer<typeof CampaignSortSchema>

export const CampaignUpdateableFieldsRequestSchema = z.object({
  attachments: z.array(AttachmentRequestSchema).exactOptional(),
  channel_type: z.string().max(64).exactOptional(),
  defaults: z.record(z.string(), z.string()).exactOptional(),
  description: z.string().max(1024).exactOptional(),
  name: z.string().max(256).exactOptional(),
  segment_id: z.string().exactOptional(),
  sender_id: z.string().exactOptional(),
  text: z.string().exactOptional(),
})

export type CampaignUpdateableFieldsRequest = z.infer<typeof CampaignUpdateableFieldsRequestSchema>

export const ChannelSchema = z.looseObject({
  auto_translation_enabled: z.boolean().exactOptional(),
  auto_translation_language: z.string(),
  cid: z.string(),
  config: ChannelConfigSchema.exactOptional(),
  config_overrides: ChannelConfigSchema.exactOptional(),
  cooldown: z.number().exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  created_by: UserObjectSchema.exactOptional(),
  deleted_at: z.iso.datetime({ offset: true }).exactOptional(),
  disabled: z.boolean(),
  frozen: z.boolean(),
  id: z.string(),
  invites: z.array(ChannelMemberSchema).exactOptional(),
  last_message_at: z.iso.datetime({ offset: true }).exactOptional(),
  member_count: z.number().exactOptional(),
  members: z.array(ChannelMemberSchema).exactOptional(),
  team: z.string().exactOptional(),
  truncated_by: UserObjectSchema.exactOptional(),
  type: z.string(),
  updated_at: z.iso.datetime({ offset: true }),
})

export type Channel = z.infer<typeof ChannelSchema>

export const ChannelConfigRequestSchema = z
  .object({
    blocklist: z.string().exactOptional(),
    blocklist_behavior: z.enum(['flag', 'block']).exactOptional(),
    commands: z.array(z.string()).exactOptional(),
    grants: z.record(z.string(), z.array(z.string())).exactOptional(),
    max_message_length: z
      .number()
      .max(20000)
      .meta({ description: 'Overrides max message length' })
      .exactOptional(),
    quotes: z.boolean().meta({ description: 'Enables message quotes' }).exactOptional(),
    reactions: z.boolean().meta({ description: 'Enables or disables reactions' }).exactOptional(),
    replies: z.boolean().meta({ description: 'Enables message replies (threads)' }).exactOptional(),
    typing_events: z
      .boolean()
      .meta({ description: 'Enables or disables typing events' })
      .exactOptional(),
    uploads: z.boolean().meta({ description: 'Enables or disables file uploads' }).exactOptional(),
    url_enrichment: z
      .boolean()
      .meta({ description: 'Enables or disables URL enrichment' })
      .exactOptional(),
  })
  .meta({ description: 'Channel configuration overrides' })

export type ChannelConfigRequest = z.infer<typeof ChannelConfigRequestSchema>

export const LabelThresholdsRequestSchema = z.object({
  block: z
    .float32()
    .min(0)
    .max(1)
    .meta({ description: 'Threshold for automatic message block' })
    .exactOptional(),
  flag: z
    .float32()
    .min(0)
    .max(1)
    .meta({ description: 'Threshold for automatic message flag' })
    .exactOptional(),
})

export type LabelThresholdsRequest = z.infer<typeof LabelThresholdsRequestSchema>

export const ThresholdsRequestSchema = z
  .object({
    explicit: LabelThresholdsRequestSchema.meta({
      description: 'Thresholds for explicit messages',
    }).exactOptional(),
    spam: LabelThresholdsRequestSchema.meta({ description: 'Thresholds for spam' }).exactOptional(),
    toxic: LabelThresholdsRequestSchema.meta({
      description: 'Thresholds for toxic messages',
    }).exactOptional(),
  })
  .meta({ description: 'Sets thresholds for AI moderation' })

export type ThresholdsRequest = z.infer<typeof ThresholdsRequestSchema>

export const CommandRequestSchema = z
  .object({
    args: z
      .string()
      .meta({ description: 'Arguments help text, shown in commands auto-completion' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description, shown in commands auto-completion' })
      .exactOptional(),
    name: z.string().meta({ description: 'Unique command name' }).exactOptional(),
    set: z.string().meta({ description: 'Set name used for grouping commands' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'Represents custom chat command' })

export type CommandRequest = z.infer<typeof CommandRequestSchema>

export const ChannelConfigWithInfoRequestSchema = z.object({
  automod: z.enum(['disabled', 'simple', 'AI']),
  automod_behavior: z.enum(['flag', 'block']).exactOptional(),
  automod_thresholds: ThresholdsRequestSchema.exactOptional(),
  blocklist: z.string().exactOptional(),
  blocklist_behavior: z.enum(['flag', 'block']).exactOptional(),
  commands: z.array(CommandRequestSchema).exactOptional(),
  connect_events: z.boolean().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  custom_events: z.boolean().exactOptional(),
  grants: z.record(z.string(), z.array(z.string())).exactOptional(),
  max_message_length: z.number().max(20000).exactOptional(),
  message_retention: z.string().exactOptional(),
  mutes: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  push_notifications: z.boolean().exactOptional(),
  quotes: z.boolean().exactOptional(),
  reactions: z.boolean().exactOptional(),
  read_events: z.boolean().exactOptional(),
  reminders: z.boolean().exactOptional(),
  replies: z.boolean().exactOptional(),
  search: z.boolean().exactOptional(),
  typing_events: z.boolean().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  uploads: z.boolean().exactOptional(),
  url_enrichment: z.boolean().exactOptional(),
})

export type ChannelConfigWithInfoRequest = z.infer<typeof ChannelConfigWithInfoRequestSchema>

export const ChannelCreatedEventSchema = z
  .object({ created_at: z.iso.datetime({ offset: true }), type: z.string() })
  .nullable()

export type ChannelCreatedEvent = z.infer<typeof ChannelCreatedEventSchema>

export const ChannelDeletedEventSchema = z
  .object({
    channel: ChannelResponseSchema.exactOptional(),
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    team: z.string().exactOptional(),
    type: z.string(),
  })
  .nullable()

export type ChannelDeletedEvent = z.infer<typeof ChannelDeletedEventSchema>

export const ChannelExportRequestSchema = z.object({
  cid: z.string().exactOptional(),
  id: z.string().meta({ description: 'Channel ID' }).exactOptional(),
  messages_since: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date to export messages since' })
    .exactOptional(),
  messages_until: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date to export messages until' })
    .exactOptional(),
  type: z.string().meta({ description: 'Channel type' }).exactOptional(),
})

export type ChannelExportRequest = z.infer<typeof ChannelExportRequestSchema>

export const ChannelFrozenEventSchema = z.object({
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  type: z.string(),
})

export type ChannelFrozenEvent = z.infer<typeof ChannelFrozenEventSchema>

export const ChannelMemberRequestSchema = z
  .object({
    ban_expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date of the ban' })
      .exactOptional(),
    banned: z
      .boolean()
      .meta({ description: 'Whether member is banned this channel or not' })
      .exactOptional(),
    channel_role: z
      .string()
      .meta({ description: 'Role of the member in the channel' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation' })
      .exactOptional(),
    deleted_at: z.iso.datetime({ offset: true }).exactOptional(),
    invite_accepted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when invite was accepted' })
      .exactOptional(),
    invite_rejected_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when invite was rejected' })
      .exactOptional(),
    invited: z.boolean().meta({ description: 'Whether member was invited or not' }).exactOptional(),
    is_moderator: z
      .boolean()
      .meta({ description: 'Whether member is channel moderator or not' })
      .exactOptional(),
    role: z
      .enum(['member', 'moderator', 'admin', 'owner'])
      .meta({
        description:
          'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
      })
      .exactOptional(),
    shadow_banned: z
      .boolean()
      .meta({ description: 'Whether member is shadow banned in this channel or not' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' })
      .exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type ChannelMemberRequest = z.infer<typeof ChannelMemberRequestSchema>

export const ChannelRequestSchema = z.looseObject({
  auto_translation_enabled: z
    .boolean()
    .meta({ description: 'Enable or disable auto translation' })
    .exactOptional(),
  auto_translation_language: z
    .string()
    .meta({ description: 'Switch auto translation language' })
    .exactOptional(),
  config_overrides: ChannelConfigRequestSchema.exactOptional(),
  created_by: UserObjectRequestSchema.exactOptional(),
  disabled: z.boolean().exactOptional(),
  frozen: z.boolean().meta({ description: 'Freeze or unfreeze the channel' }).exactOptional(),
  members: z.array(ChannelMemberRequestSchema).exactOptional(),
  own_capabilities: z.array(z.number()).exactOptional(),
  team: z
    .string()
    .meta({ description: 'Team the channel belongs to (if multi-tenant mode is enabled)' })
    .exactOptional(),
  truncated_at: z.array(z.number()).exactOptional(),
  truncated_by: z.array(z.number()).exactOptional(),
  truncated_by_id: z.string().exactOptional(),
})

export type ChannelRequest = z.infer<typeof ChannelRequestSchema>

export const PaginationParamsRequestSchema = z.object({
  id_gt: z.number().exactOptional(),
  id_gte: z.number().exactOptional(),
  id_lt: z.number().exactOptional(),
  id_lte: z.number().exactOptional(),
  limit: z.number().min(0).exactOptional(),
  offset: z.number().exactOptional(),
})

export type PaginationParamsRequest = z.infer<typeof PaginationParamsRequestSchema>

export const MessagePaginationParamsRequestSchema = z.object({
  created_at_after: z.iso.datetime({ offset: true }).exactOptional(),
  created_at_after_or_equal: z.iso.datetime({ offset: true }).exactOptional(),
  created_at_around: z.iso.datetime({ offset: true }).exactOptional(),
  created_at_before: z.iso.datetime({ offset: true }).exactOptional(),
  created_at_before_or_equal: z.iso.datetime({ offset: true }).exactOptional(),
  id_around: z.string().exactOptional(),
  id_gt: z.string().exactOptional(),
  id_gte: z.string().exactOptional(),
  id_lt: z.string().exactOptional(),
  id_lte: z.string().exactOptional(),
  limit: z.number().min(0).exactOptional(),
  offset: z.number().exactOptional(),
})

export type MessagePaginationParamsRequest = z.infer<typeof MessagePaginationParamsRequestSchema>

export const ChannelGetOrCreateRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    connection_id: z.string().exactOptional(),
    data: ChannelRequestSchema.exactOptional(),
    members: PaginationParamsRequestSchema.exactOptional(),
    messages: MessagePaginationParamsRequestSchema.exactOptional(),
    presence: z.boolean().meta({ description: 'Fetch user presence info' }).exactOptional(),
    state: z.boolean().meta({ description: 'Refresh channel state' }).exactOptional(),
    watch: z.boolean().meta({ description: 'Start watching the channel' }).exactOptional(),
    watchers: PaginationParamsRequestSchema.exactOptional(),
  })
  .nullable()

export type ChannelGetOrCreateRequest = z.infer<typeof ChannelGetOrCreateRequestSchema>

export const ChannelHiddenEventSchema = z
  .object({
    channel: ChannelResponseSchema.exactOptional(),
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    clear_history: z.boolean(),
    created_at: z.iso.datetime({ offset: true }),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type ChannelHiddenEvent = z.infer<typeof ChannelHiddenEventSchema>

export const ChannelKickedEventSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  type: z.string(),
})

export type ChannelKickedEvent = z.infer<typeof ChannelKickedEventSchema>

export const ReactionSchema = z
  .looseObject({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation', readOnly: true }),
    message_id: z.string().meta({ description: 'ID of a message user reacted to' }),
    score: z
      .number()
      .meta({ description: 'Reaction score. If not specified reaction has score of 1' }),
    type: z
      .string()
      .max(30)
      .meta({ description: "The type of reaction (e.g. 'like', 'laugh', 'wow')" }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update', readOnly: true }),
    user: UserObjectSchema.exactOptional(),
    user_id: z
      .string()
      .meta({ description: 'ID of a user who reacted to a message' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Represents user reaction to a message' })

export type Reaction = z.infer<typeof ReactionSchema>

type MessageType = {
  attachments: z.infer<typeof AttachmentSchema>[]
  before_message_send_failed?: boolean
  cid: string
  command?: string
  created_at: string
  deleted_at?: string
  html: string
  i18n?: { [key: string]: string }
  id: string
  image_labels?: { [key: string]: string[] }
  latest_reactions: z.infer<typeof ReactionSchema>[]
  mentioned_users: z.infer<typeof UserObjectSchema>[]
  mml?: string
  own_reactions: z.infer<typeof ReactionSchema>[]
  parent_id?: string
  pin_expires?: string
  pinned: boolean
  pinned_at?: string
  pinned_by?: z.infer<typeof UserObjectSchema>
  quoted_message?: MessageType
  quoted_message_id?: string
  reaction_counts: { [key: string]: number }
  reaction_scores: { [key: string]: number }
  reply_count: number
  shadowed: boolean
  show_in_channel?: boolean
  silent: boolean
  text: string
  thread_participants?: z.infer<typeof UserObjectSchema>[]
  type: 'regular' | 'ephemeral' | 'error' | 'reply' | 'system' | 'deleted'
  updated_at: string
  user?: z.infer<typeof UserObjectSchema>
} | null

export const MessageSchema: z.ZodType<MessageType> = z
  .looseObject({
    attachments: z.array(AttachmentSchema).meta({ description: 'Array of message attachments' }),
    before_message_send_failed: z
      .boolean()
      .meta({
        description:
          'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
      })
      .exactOptional(),
    cid: z.string().meta({ description: 'Channel unique identifier in <type>:<id> format' }),
    command: z.string().meta({ description: 'Contains provided slash command' }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ description: 'Date/time of creation' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of deletion' })
      .exactOptional(),
    html: z
      .string()
      .meta({
        description:
          'Contains HTML markup of the message. Can only be set when using server-side API',
      }),
    i18n: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Object with translations. Key `language` contains the original language key. Other keys contain translations',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Message ID is unique string identifier of the message' }),
    image_labels: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'Contains image moderation information' })
      .exactOptional(),
    latest_reactions: z
      .array(ReactionSchema)
      .meta({ description: 'List of 10 latest reactions to this message' }),
    mentioned_users: z.array(UserObjectSchema).meta({ description: 'List of mentioned users' }),
    mml: z
      .string()
      .meta({
        description:
          'Should be empty if `text` is provided. Can only be set when using server-side API',
      })
      .exactOptional(),
    own_reactions: z
      .array(ReactionSchema)
      .meta({ description: 'List of 10 latest reactions of authenticated user to this message' }),
    parent_id: z.string().meta({ description: 'ID of parent message (thread)' }).exactOptional(),
    pin_expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when pinned message expires' })
      .exactOptional(),
    pinned: z.boolean().meta({ description: 'Whether message is pinned or not' }),
    pinned_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when message got pinned' })
      .exactOptional(),
    pinned_by: UserObjectSchema.meta({
      description: 'Contains user who pinned the message',
    }).exactOptional(),
    quoted_message: z
      .lazy(() => MessageSchema)
      .meta({ description: 'Contains quoted message' })
      .exactOptional(),
    quoted_message_id: z.string().exactOptional(),
    reaction_counts: z
      .record(z.string(), z.number())
      .meta({
        description:
          'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
      }),
    reaction_scores: z
      .record(z.string(), z.number())
      .meta({
        description:
          'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
      }),
    reply_count: z.number().meta({ description: 'Number of replies to this message' }),
    shadowed: z.boolean().meta({ description: 'Whether the message was shadowed or not' }),
    show_in_channel: z
      .boolean()
      .meta({ description: 'Whether thread reply should be shown in the channel as well' })
      .exactOptional(),
    silent: z.boolean().meta({ description: 'Whether message is silent or not' }),
    text: z
      .string()
      .meta({ description: 'Text of the message. Should be empty if `mml` is provided' }),
    thread_participants: z
      .array(UserObjectSchema)
      .meta({ description: 'List of users who participate in thread' })
      .exactOptional(),
    type: z
      .enum(['regular', 'ephemeral', 'error', 'reply', 'system', 'deleted'])
      .meta({ description: 'Contains type of the message' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' }),
    user: UserObjectSchema.meta({
      description: 'Sender of the message. Required when using server-side API',
    }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'Represents any chat message' })

export type Message = z.infer<typeof MessageSchema>

export const ChannelMessagesSchema = z
  .object({ channel: ChannelResponseSchema.exactOptional(), messages: z.array(MessageSchema) })
  .nullable()

export type ChannelMessages = z.infer<typeof ChannelMessagesSchema>

export const ChannelMuteSchema = z
  .object({
    channel: ChannelResponseSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ description: 'Date/time of creation' }),
    expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of mute expiration' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' }),
    user: UserObjectSchema.meta({ description: 'Owner of channel mute' }).exactOptional(),
  })
  .nullable()

export type ChannelMute = z.infer<typeof ChannelMuteSchema>

export const ChannelResponseRequestSchema = z
  .looseObject({
    auto_translation_enabled: z
      .boolean()
      .meta({ description: 'Whether auto translation is enabled or not' })
      .exactOptional(),
    auto_translation_language: z
      .string()
      .meta({ description: 'Language to translate to when auto translation is active' })
      .exactOptional(),
    cid: z.string().meta({ description: 'Channel CID (<type>:<id>)' }).exactOptional(),
    config: ChannelConfigWithInfoRequestSchema.meta({
      description: 'Channel configuration',
    }).exactOptional(),
    cooldown: z
      .number()
      .meta({ description: 'Cooldown period after sending each message' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation' })
      .exactOptional(),
    created_by: UserObjectRequestSchema.meta({
      description: 'Creator of the channel',
    }).exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of deletion' })
      .exactOptional(),
    disabled: z.boolean().exactOptional(),
    frozen: z.boolean().meta({ description: 'Whether channel is frozen or not' }).exactOptional(),
    hidden: z
      .boolean()
      .meta({ description: 'Whether this channel is hidden by current user or not' })
      .exactOptional(),
    hide_messages_before: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date since when the message history is accessible' })
      .exactOptional(),
    id: z.string().meta({ description: 'Channel unique ID' }).exactOptional(),
    last_message_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of the last message sent' })
      .exactOptional(),
    member_count: z
      .number()
      .meta({ description: 'Number of members in the channel' })
      .exactOptional(),
    members: z
      .array(ChannelMemberRequestSchema)
      .meta({ description: 'List of channel members (max 100)' })
      .exactOptional(),
    mute_expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of mute expiration' })
      .exactOptional(),
    muted: z
      .boolean()
      .meta({ description: 'Whether this channel is muted or not' })
      .exactOptional(),
    own_capabilities: z
      .array(z.string())
      .meta({ description: 'List of channel capabilities of authenticated user' })
      .exactOptional(),
    team: z
      .string()
      .meta({ description: 'Team the channel belongs to (multi-tenant only)' })
      .exactOptional(),
    truncated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of the latest truncation of the channel' })
      .exactOptional(),
    truncated_by: UserObjectRequestSchema.exactOptional(),
    type: z.string().meta({ description: 'Type of the channel' }).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' })
      .exactOptional(),
  })
  .meta({ description: 'Represents channel in chat' })

export type ChannelResponseRequest = z.infer<typeof ChannelResponseRequestSchema>

export const ChannelMuteRequestSchema = z
  .object({
    channel: ChannelResponseRequestSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation' })
      .exactOptional(),
    expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of mute expiration' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' })
      .exactOptional(),
    user: UserObjectRequestSchema.meta({ description: 'Owner of channel mute' }).exactOptional(),
  })
  .nullable()

export type ChannelMuteRequest = z.infer<typeof ChannelMuteRequestSchema>

export const ChannelMutedEventSchema = z
  .object({ created_at: z.iso.datetime({ offset: true }), type: z.string() })
  .nullable()

export type ChannelMutedEvent = z.infer<typeof ChannelMutedEventSchema>

export const PendingMessageSchema = z
  .object({
    channel: ChannelSchema.exactOptional(),
    message: MessageSchema.meta({ description: 'The message' }).exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional data attached to the pending message. This data is discarded once the pending message is committed.',
      })
      .exactOptional(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type PendingMessage = z.infer<typeof PendingMessageSchema>

export const ReadSchema = z
  .object({
    last_read: z.iso.datetime({ offset: true }),
    unread_messages: z.number(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type Read = z.infer<typeof ReadSchema>

export const ChannelStateResponseSchema = z
  .object({
    channel: ChannelResponseSchema.exactOptional(),
    duration: z.string(),
    hidden: z.boolean().exactOptional(),
    hide_messages_before: z.iso.datetime({ offset: true }).exactOptional(),
    members: z.array(ChannelMemberSchema),
    membership: ChannelMemberSchema.exactOptional(),
    messages: z.array(MessageSchema),
    pending_messages: z.array(PendingMessageSchema).exactOptional(),
    pinned_messages: z.array(MessageSchema),
    read: z.array(ReadSchema).exactOptional(),
    watcher_count: z.number().exactOptional(),
    watchers: z.array(UserObjectSchema).exactOptional(),
  })
  .nullable()

export type ChannelStateResponse = z.infer<typeof ChannelStateResponseSchema>

export const ChannelStateResponseFieldsSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  hidden: z
    .boolean()
    .meta({ description: 'Whether this channel is hidden or not' })
    .exactOptional(),
  hide_messages_before: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Messages before this date are hidden from the user' })
    .exactOptional(),
  members: z.array(ChannelMemberSchema).meta({ description: 'List of channel members' }),
  membership: ChannelMemberSchema.meta({
    description: 'Current user membership object',
  }).exactOptional(),
  messages: z.array(MessageSchema).meta({ description: 'List of channel messages' }),
  pending_messages: z
    .array(PendingMessageSchema)
    .meta({ description: 'Pending messages that this user has sent' })
    .exactOptional(),
  pinned_messages: z
    .array(MessageSchema)
    .meta({ description: 'List of pinned messages in the channel' }),
  read: z.array(ReadSchema).meta({ description: 'List of read states' }).exactOptional(),
  watcher_count: z.number().meta({ description: 'Number of channel watchers' }).exactOptional(),
  watchers: z
    .array(UserObjectSchema)
    .meta({ description: 'List of user who is watching the channel' })
    .exactOptional(),
})

export type ChannelStateResponseFields = z.infer<typeof ChannelStateResponseFieldsSchema>

export const ChannelStopWatchingRequestSchema = z
  .object({ client_id: z.string().exactOptional(), connection_id: z.string().exactOptional() })
  .nullable()

export type ChannelStopWatchingRequest = z.infer<typeof ChannelStopWatchingRequestSchema>

export const ChannelTruncatedEventSchema = z
  .object({
    channel: ChannelResponseSchema.exactOptional(),
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    type: z.string(),
  })
  .nullable()

export type ChannelTruncatedEvent = z.infer<typeof ChannelTruncatedEventSchema>

export const PolicyRequest1Schema = z.object({
  action: z.enum(['Deny', 'Allow']),
  name: z.string().meta({ description: 'User-friendly policy name' }),
  owner: z.boolean().meta({ description: 'Whether policy applies to resource owner or not' }),
  priority: z.number().min(1).max(999).meta({ description: 'Policy priority' }),
  resources: z.array(z.string()).meta({ description: 'List of resources to apply policy to' }),
  roles: z.array(z.string()).meta({ description: 'List of roles to apply policy to' }),
})

export type PolicyRequest1 = z.infer<typeof PolicyRequest1Schema>

export const ChannelTypeConfigSchema = z
  .object({
    automod: z.enum(['disabled', 'simple', 'AI']),
    automod_behavior: z.enum(['flag', 'block']),
    automod_thresholds: ThresholdsSchema.exactOptional(),
    blocklist: z.string().exactOptional(),
    blocklist_behavior: z.enum(['flag', 'block']).exactOptional(),
    commands: z
      .array(CommandSchema)
      .meta({ description: 'List of commands that channel supports' }),
    connect_events: z.boolean(),
    created_at: z.iso.datetime({ offset: true }),
    custom_events: z.boolean(),
    grants: z.record(z.string(), z.array(z.string())),
    max_message_length: z.number().max(20000),
    message_retention: z.string(),
    mutes: z.boolean(),
    name: z.string(),
    permissions: z.array(PolicyRequest1Schema),
    push_notifications: z.boolean(),
    quotes: z.boolean(),
    reactions: z.boolean(),
    read_events: z.boolean(),
    reminders: z.boolean(),
    replies: z.boolean(),
    search: z.boolean(),
    typing_events: z.boolean(),
    updated_at: z.iso.datetime({ offset: true }),
    uploads: z.boolean(),
    url_enrichment: z.boolean(),
  })
  .nullable()

export type ChannelTypeConfig = z.infer<typeof ChannelTypeConfigSchema>

export const ChannelUnFrozenEventSchema = z.object({
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  type: z.string(),
})

export type ChannelUnFrozenEvent = z.infer<typeof ChannelUnFrozenEventSchema>

export const ChannelUnmutedEventSchema = z
  .object({ created_at: z.iso.datetime({ offset: true }), type: z.string() })
  .nullable()

export type ChannelUnmutedEvent = z.infer<typeof ChannelUnmutedEventSchema>

export const ChannelUpdatedEventSchema = z
  .object({
    channel: ChannelResponseSchema.exactOptional(),
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    message: MessageSchema.exactOptional(),
    team: z.string().exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type ChannelUpdatedEvent = z.infer<typeof ChannelUpdatedEventSchema>

export const ChannelVisibleEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type ChannelVisibleEvent = z.infer<typeof ChannelVisibleEventSchema>

export const ChannelsResponseSchema = z
  .object({
    channels: z.array(ChannelStateResponseFieldsSchema).meta({ description: 'List of channels' }),
    duration: z.string(),
  })
  .nullable()

export type ChannelsResponse = z.infer<typeof ChannelsResponseSchema>

export const CheckPushRequestSchema = z
  .object({
    apn_template: z.string().meta({ description: 'Push message template for APN' }).exactOptional(),
    firebase_data_template: z
      .string()
      .meta({ description: 'Push message data template for Firebase' })
      .exactOptional(),
    firebase_template: z
      .string()
      .meta({ description: 'Push message template for Firebase' })
      .exactOptional(),
    message_id: z
      .string()
      .meta({ description: 'Message ID to send push notification for' })
      .exactOptional(),
    push_provider_name: z.string().meta({ description: 'Name of push provider' }).exactOptional(),
    push_provider_type: z
      .enum(['firebase', 'apn', 'huawei', 'xiaomi'])
      .meta({ description: 'Push provider type' })
      .exactOptional(),
    skip_devices: z
      .boolean()
      .meta({ description: "Don't require existing devices to render templates" })
      .exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type CheckPushRequest = z.infer<typeof CheckPushRequestSchema>

export const DeviceErrorInfoSchema = z.object({
  error_message: z.string(),
  provider: z.string(),
  provider_name: z.string(),
})

export type DeviceErrorInfo = z.infer<typeof DeviceErrorInfoSchema>

export const CheckPushResponseSchema = z
  .object({
    device_errors: z
      .record(z.string(), DeviceErrorInfoSchema)
      .meta({ description: 'Object with device errors' })
      .exactOptional(),
    duration: z.string(),
    general_errors: z
      .array(z.string())
      .meta({ description: 'List of general errors' })
      .exactOptional(),
    rendered_apn_template: z.string().exactOptional(),
    rendered_firebase_template: z.string().exactOptional(),
    rendered_message: z.record(z.string(), z.string()).exactOptional(),
    skip_devices: z
      .boolean()
      .meta({ description: "Don't require existing devices to render templates" })
      .exactOptional(),
  })
  .nullable()

export type CheckPushResponse = z.infer<typeof CheckPushResponseSchema>

export const CheckSQSRequestSchema = z
  .object({
    sqs_key: z.string().meta({ description: 'AWS SQS access key' }).exactOptional(),
    sqs_secret: z.string().meta({ description: 'AWS SQS key secret' }).exactOptional(),
    sqs_url: z.string().meta({ description: 'AWS SQS endpoint URL' }).exactOptional(),
  })
  .nullable()

export type CheckSQSRequest = z.infer<typeof CheckSQSRequestSchema>

export const CheckSQSResponseSchema = z
  .object({
    data: z.record(z.string(), z.any()).meta({ description: 'Error data' }).exactOptional(),
    duration: z.string(),
    error: z.string().meta({ description: 'Error text' }).exactOptional(),
    status: z.enum(['ok', 'error']).meta({ description: 'Validation result' }),
  })
  .nullable()

export type CheckSQSResponse = z.infer<typeof CheckSQSResponseSchema>

export const CommitMessageRequestSchema = z.object({}).nullable()

export type CommitMessageRequest = z.infer<typeof CommitMessageRequestSchema>

export const ConfigRequestSchema = z.object({
  app_certificate: z.string(),
  app_id: z.string(),
  default_role: z.enum(['attendee', 'publisher', 'subscriber', 'admin']).exactOptional(),
  role_map: z.record(z.string(), z.string()).exactOptional(),
})

export type ConfigRequest = z.infer<typeof ConfigRequestSchema>

export const DeviceFieldsSchema = z.object({
  id: z.string().meta({ description: 'Device ID' }).exactOptional(),
  push_provider: z.enum(['firebase', 'apn', 'huawei', 'xiaomi']).exactOptional(),
  push_provider_name: z
    .string()
    .meta({ description: 'Name of the push provider configuration' })
    .exactOptional(),
})

export type DeviceFields = z.infer<typeof DeviceFieldsSchema>

export const ConnectRequestSchema = z.object({
  device: DeviceFieldsSchema.exactOptional(),
  user_details: UserObjectSchema,
})

export type ConnectRequest = z.infer<typeof ConnectRequestSchema>

export const CreateBlockListRequestSchema = z
  .object({
    name: z.string().max(255).meta({ description: 'Block list name' }),
    words: z.array(z.string()).meta({ description: 'List of words to block' }),
  })
  .nullable()
  .meta({ description: 'Block list contains restricted words' })

export type CreateBlockListRequest = z.infer<typeof CreateBlockListRequestSchema>

export const CreateCallRequestSchema = z
  .object({
    id: z.string(),
    options: z.record(z.string(), z.any()).exactOptional(),
    type: z.enum(['audio', 'video']),
    user: UserObjectRequestSchema.meta({
      description: '**Server-side only**. User object which server acts upon',
    }).exactOptional(),
    user_id: z
      .string()
      .meta({ description: '**Server-side only**. User ID which server acts upon' })
      .exactOptional(),
  })
  .nullable()

export type CreateCallRequest = z.infer<typeof CreateCallRequestSchema>

export const CreateCallResponseSchema = z
  .object({
    agora_app_id: z.string().exactOptional(),
    agora_uid: z.number().exactOptional(),
    call: CallSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    token: z.string(),
  })
  .nullable()

export type CreateCallResponse = z.infer<typeof CreateCallResponseSchema>

export const CreateCampaignRequestSchema = z
  .object({ campaign: CampaignDataRequestSchema })
  .nullable()

export type CreateCampaignRequest = z.infer<typeof CreateCampaignRequestSchema>

export const CreateCampaignResponseSchema = z
  .object({
    campaign: CampaignSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type CreateCampaignResponse = z.infer<typeof CreateCampaignResponseSchema>

export const PolicyRequestSchema = z.object({
  action: z.enum(['Deny', 'Allow']).exactOptional(),
  name: z.string().meta({ description: 'User-friendly policy name' }),
  owner: z
    .boolean()
    .meta({ description: 'Whether policy applies to resource owner or not' })
    .exactOptional(),
  priority: z.number().min(1).max(999).meta({ description: 'Policy priority' }),
  resources: z
    .array(z.string())
    .meta({ description: 'List of resources to apply policy to' })
    .exactOptional(),
  roles: z
    .array(z.string())
    .meta({ description: 'List of roles to apply policy to' })
    .exactOptional(),
})

export type PolicyRequest = z.infer<typeof PolicyRequestSchema>

export const CreateChannelTypeRequestSchema = z
  .object({
    automod: z
      .enum(['disabled', 'simple', 'AI'])
      .meta({ description: 'Enables automatic message moderation' }),
    automod_behavior: z
      .enum(['flag', 'block'])
      .meta({ description: 'Sets behavior of automatic moderation' })
      .exactOptional(),
    blocklist: z.string().meta({ description: 'Name of the blocklist to use' }).exactOptional(),
    blocklist_behavior: z
      .enum(['flag', 'block'])
      .meta({ description: 'Sets behavior of blocklist' })
      .exactOptional(),
    commands: z
      .array(z.string())
      .meta({ description: 'List of commands that channel supports' })
      .exactOptional(),
    connect_events: z.boolean().meta({ description: 'Connect events support' }).exactOptional(),
    custom_events: z.boolean().meta({ description: 'Enables custom events' }).exactOptional(),
    grants: z.record(z.string(), z.array(z.string())).exactOptional(),
    max_message_length: z
      .number()
      .meta({ description: 'Number of maximum message characters' })
      .exactOptional(),
    message_retention: z
      .string()
      .meta({ description: "Number of days to keep messages. 'infinite' disables retention" })
      .exactOptional(),
    mutes: z.boolean().meta({ description: 'Enables mutes' }).exactOptional(),
    name: z.string().meta({ description: 'Channel type name' }),
    permissions: z
      .array(PolicyRequestSchema)
      .meta({ description: 'List of permissions for the channel type' })
      .exactOptional(),
    push_notifications: z
      .boolean()
      .meta({ description: 'Enables push notifications' })
      .exactOptional(),
    reactions: z.boolean().meta({ description: 'Enables message reactions' }).exactOptional(),
    read_events: z.boolean().meta({ description: 'Read events support' }).exactOptional(),
    replies: z.boolean().meta({ description: 'Enables message replies (threads)' }).exactOptional(),
    search: z.boolean().meta({ description: 'Enables message search' }).exactOptional(),
    typing_events: z.boolean().meta({ description: 'Typing events support' }).exactOptional(),
    uploads: z.boolean().meta({ description: 'Enables file uploads' }).exactOptional(),
    url_enrichment: z.boolean().meta({ description: 'Enables URL enrichment' }).exactOptional(),
  })
  .nullable()

export type CreateChannelTypeRequest = z.infer<typeof CreateChannelTypeRequestSchema>

export const CreateChannelTypeResponseSchema = z
  .object({
    automod: z.enum(['disabled', 'simple', 'AI']),
    automod_behavior: z.enum(['flag', 'block']),
    automod_thresholds: ThresholdsSchema.exactOptional(),
    blocklist: z.string().exactOptional(),
    blocklist_behavior: z.enum(['flag', 'block']).exactOptional(),
    commands: z.array(z.string()),
    connect_events: z.boolean(),
    created_at: z.iso.datetime({ offset: true }),
    custom_events: z.boolean(),
    duration: z.string(),
    grants: z.record(z.string(), z.array(z.string())),
    max_message_length: z.number().max(20000),
    message_retention: z.string(),
    mutes: z.boolean(),
    name: z.string(),
    permissions: z.array(PolicyRequest1Schema),
    push_notifications: z.boolean(),
    quotes: z.boolean(),
    reactions: z.boolean(),
    read_events: z.boolean(),
    reminders: z.boolean(),
    replies: z.boolean(),
    search: z.boolean(),
    typing_events: z.boolean(),
    updated_at: z.iso.datetime({ offset: true }),
    uploads: z.boolean(),
    url_enrichment: z.boolean(),
  })
  .nullable()

export type CreateChannelTypeResponse = z.infer<typeof CreateChannelTypeResponseSchema>

export const CreateCommandRequestSchema = z
  .object({
    args: z
      .string()
      .max(255)
      .meta({ description: 'Arguments help text, shown in commands auto-completion' })
      .exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Description, shown in commands auto-completion' }),
    name: z.string().min(1).max(255).meta({ description: 'Unique command name' }),
    set: z
      .string()
      .max(255)
      .meta({ description: 'Set name used for grouping commands' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Represents custom chat command' })

export type CreateCommandRequest = z.infer<typeof CreateCommandRequestSchema>

export const CreateCommandResponseSchema = z
  .object({
    command: CommandSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type CreateCommandResponse = z.infer<typeof CreateCommandResponseSchema>

export const CreateDeviceRequestSchema = z
  .object({
    id: z.string().min(1).max(255).exactOptional(),
    push_provider: z.enum(['firebase', 'apn', 'huawei', 'xiaomi']).exactOptional(),
    push_provider_name: z.string().exactOptional(),
    user: UserObjectRequestSchema.meta({
      description: '**Server-side only**. User object which server acts upon',
    }).exactOptional(),
    user_id: z
      .string()
      .meta({ description: '**Server-side only**. User ID which server acts upon' })
      .exactOptional(),
  })
  .nullable()

export type CreateDeviceRequest = z.infer<typeof CreateDeviceRequestSchema>

export const CreateImportRequestSchema = z
  .object({ mode: z.enum(['insert', 'upsert']).exactOptional(), path: z.string() })
  .nullable()

export type CreateImportRequest = z.infer<typeof CreateImportRequestSchema>

export const ImportTaskHistorySchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    next_state: z.string(),
    prev_state: z.string(),
  })
  .nullable()

export type ImportTaskHistory = z.infer<typeof ImportTaskHistorySchema>

export const ImportTaskSchema = z.object({
  created_at: z.iso.datetime({ offset: true }),
  history: z.array(ImportTaskHistorySchema),
  id: z.string(),
  mode: z.string(),
  path: z.string(),
  result: z.any().exactOptional(),
  size: z.number().exactOptional(),
  state: z.string(),
  updated_at: z.iso.datetime({ offset: true }),
})

export type ImportTask = z.infer<typeof ImportTaskSchema>

export const CreateImportResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    import_task: ImportTaskSchema.exactOptional(),
  })
  .nullable()

export type CreateImportResponse = z.infer<typeof CreateImportResponseSchema>

export const CreateImportURLRequestSchema = z
  .object({ filename: z.string().exactOptional() })
  .nullable()

export type CreateImportURLRequest = z.infer<typeof CreateImportURLRequestSchema>

export const CreateImportURLResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    path: z.string(),
    upload_url: z.string(),
  })
  .nullable()

export type CreateImportURLResponse = z.infer<typeof CreateImportURLResponseSchema>

export const CreateRoleRequestSchema = z
  .object({ name: z.string().max(64).meta({ description: 'Role name' }) })
  .nullable()

export type CreateRoleRequest = z.infer<typeof CreateRoleRequestSchema>

export const RoleSchema = z.object({
  created_at: z.iso.datetime({ offset: true }).meta({ description: 'Date/time of creation' }),
  custom: z.boolean().meta({ description: 'Whether this is a custom role or built-in' }),
  name: z.string().meta({ description: 'Unique role name' }),
  scopes: z
    .array(z.string())
    .meta({
      description:
        'List of scopes where this role is currently present. `.app` means that role is present in app-level grants',
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date/time of the last update' }),
})

export type Role = z.infer<typeof RoleSchema>

export const CreateRoleResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    role: RoleSchema,
  })
  .nullable()

export type CreateRoleResponse = z.infer<typeof CreateRoleResponseSchema>

export const SegmentDataRequestSchema = z.object({
  description: z.string().max(256).exactOptional(),
  filter: z.record(z.string(), z.any()),
  name: z.string().max(128),
  type: z.enum(['user', 'channel']),
})

export type SegmentDataRequest = z.infer<typeof SegmentDataRequestSchema>

export const CreateSegmentRequestSchema = z.object({ segment: SegmentDataRequestSchema }).nullable()

export type CreateSegmentRequest = z.infer<typeof CreateSegmentRequestSchema>

export const SegmentSchema = z.object({
  created_at: z.iso.datetime({ offset: true }),
  description: z.string().max(256),
  filter: z.record(z.string(), z.any()),
  id: z.string(),
  in_use: z.boolean(),
  name: z.string().max(128),
  size: z.number(),
  status: z.string(),
  type: z.enum(['user', 'channel']),
  updated_at: z.iso.datetime({ offset: true }),
})

export type Segment = z.infer<typeof SegmentSchema>

export const CreateSegmentResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    segment: SegmentSchema.exactOptional(),
  })
  .nullable()

export type CreateSegmentResponse = z.infer<typeof CreateSegmentResponseSchema>

export const DeactivateUserRequestSchema = z
  .object({
    created_by_id: z
      .string()
      .meta({ description: 'ID of the user who deactivated the user' })
      .exactOptional(),
    mark_messages_deleted: z
      .boolean()
      .meta({ description: 'Makes messages appear to be deleted' })
      .exactOptional(),
    user_id: z.string(),
  })
  .nullable()

export type DeactivateUserRequest = z.infer<typeof DeactivateUserRequestSchema>

export const DeactivateUserResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type DeactivateUserResponse = z.infer<typeof DeactivateUserResponseSchema>

export const DeactivateUsersRequestSchema = z
  .object({
    created_by_id: z
      .string()
      .meta({ description: 'ID of the user who deactivated the users' })
      .exactOptional(),
    mark_messages_deleted: z
      .boolean()
      .meta({ description: 'Makes messages appear to be deleted' })
      .exactOptional(),
    user_ids: z.array(z.string()).meta({ description: 'User IDs to deactivate' }),
  })
  .nullable()

export type DeactivateUsersRequest = z.infer<typeof DeactivateUsersRequestSchema>

export const DeactivateUsersResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    task_id: z.string(),
  })
  .nullable()

export type DeactivateUsersResponse = z.infer<typeof DeactivateUsersResponseSchema>

export const DeleteCampaignResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type DeleteCampaignResponse = z.infer<typeof DeleteCampaignResponseSchema>

export const DeleteChannelResponseSchema = z
  .object({
    channel: ChannelResponseSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type DeleteChannelResponse = z.infer<typeof DeleteChannelResponseSchema>

export const DeleteChannelsRequestSchema = z
  .object({
    cids: z
      .array(z.string())
      .meta({ description: 'All channels that should be deleted' })
      .exactOptional(),
    hard_delete: z
      .boolean()
      .meta({ description: 'Specify if channels and all ressources should be hard deleted' })
      .exactOptional(),
  })
  .nullable()

export type DeleteChannelsRequest = z.infer<typeof DeleteChannelsRequestSchema>

export const DeleteChannelsResultSchema = z
  .object({ error: z.string().exactOptional(), status: z.string() })
  .nullable()

export type DeleteChannelsResult = z.infer<typeof DeleteChannelsResultSchema>

export const DeleteChannelsResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    result: z.record(z.string(), DeleteChannelsResultSchema).exactOptional(),
    task_id: z.string().exactOptional(),
  })
  .nullable()

export type DeleteChannelsResponse = z.infer<typeof DeleteChannelsResponseSchema>

export const DeleteCommandResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    name: z.string(),
  })
  .nullable()

export type DeleteCommandResponse = z.infer<typeof DeleteCommandResponseSchema>

export const DeleteSegmentResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type DeleteSegmentResponse = z.infer<typeof DeleteSegmentResponseSchema>

export const DeleteUserResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    task_id: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type DeleteUserResponse = z.infer<typeof DeleteUserResponseSchema>

export const DeleteUsersRequestSchema = z
  .object({
    conversations: z
      .enum(['soft', 'hard'])
      .meta({
        description:
          "Conversation channels delete mode.\nConversation channel is any channel which only has two members one of which is the user being deleted.\n\n* null or empty string - doesn't delete any conversation channels\n* soft - marks all conversation channels as deleted (same effect as Delete Channels with 'hard' option disabled)\n* hard - deletes channel and all its data completely including messages (same effect as Delete Channels with 'hard' option enabled)\n",
      })
      .exactOptional(),
    messages: z
      .enum(['soft', 'pruning', 'hard'])
      .meta({
        description:
          "Message delete mode.\n\n* null or empty string - doesn't delete user messages\n* soft - marks all user messages as deleted without removing any related message data\n* pruning - marks all user messages as deleted, nullifies message information and removes some message data such as reactions and flags\n* hard - deletes messages completely with all related information\n",
      })
      .exactOptional(),
    new_channel_owner_id: z.string().exactOptional(),
    user: z
      .enum(['soft', 'pruning', 'hard'])
      .meta({
        description:
          "User delete mode.\n\n* soft - marks user as deleted and retains all user data\n* pruning - marks user as deleted and nullifies user information\n* hard - deletes user completely. Requires 'hard' option for messages and conversations as well\n",
      })
      .exactOptional(),
    user_ids: z.array(z.string()).meta({ description: 'IDs of users to delete' }),
  })
  .nullable()

export type DeleteUsersRequest = z.infer<typeof DeleteUsersRequestSchema>

export const DeleteUsersResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    task_id: z.string(),
  })
  .nullable()

export type DeleteUsersResponse = z.infer<typeof DeleteUsersResponseSchema>

export const DeviceSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).meta({ description: 'Date/time of creation' }),
    disabled: z
      .boolean()
      .meta({ description: 'Whether device is disabled or not' })
      .exactOptional(),
    disabled_reason: z
      .string()
      .meta({ description: 'Reason explaining why device had been disabled' })
      .exactOptional(),
    id: z.string(),
    push_provider: z.string(),
    push_provider_name: z.string().exactOptional(),
    user_id: z.string(),
  })
  .nullable()

export type Device = z.infer<typeof DeviceSchema>

export const DeviceRequestSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation' })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'Whether device is disabled or not' })
      .exactOptional(),
    disabled_reason: z
      .string()
      .meta({ description: 'Reason explaining why device had been disabled' })
      .exactOptional(),
    id: z.string().exactOptional(),
    push_provider: z.string().exactOptional(),
    push_provider_name: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type DeviceRequest = z.infer<typeof DeviceRequestSchema>

export const ErrorResultSchema = z.object({
  description: z.any(),
  stacktrace: z.string().exactOptional(),
  type: z.string(),
  version: z.string().exactOptional(),
})

export type ErrorResult = z.infer<typeof ErrorResultSchema>

export const UserMuteSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).meta({ description: 'Date/time of creation' }),
    expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of mute expiration' })
      .exactOptional(),
    target: UserObjectSchema.meta({ description: "User who's muted" }).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' }),
    user: UserObjectSchema.meta({ description: 'Owner of channel mute' }).exactOptional(),
  })
  .nullable()

export type UserMute = z.infer<typeof UserMuteSchema>

export const OwnUserSchema = z.looseObject({
  banned: z.boolean(),
  channel_mutes: z.array(ChannelMuteSchema),
  created_at: z.iso.datetime({ offset: true }),
  deactivated_at: z.iso.datetime({ offset: true }).exactOptional(),
  deleted_at: z.iso.datetime({ offset: true }).exactOptional(),
  devices: z.array(DeviceSchema),
  id: z.string(),
  invisible: z.boolean().exactOptional(),
  language: z.string(),
  last_active: z.iso.datetime({ offset: true }).exactOptional(),
  latest_hidden_channels: z.array(z.string()).exactOptional(),
  mutes: z.array(UserMuteSchema),
  online: z.boolean(),
  push_notifications: PushNotificationSettingsSchema.exactOptional(),
  role: z.string(),
  teams: z.array(z.string()).exactOptional(),
  total_unread_count: z.number(),
  unread_channels: z.number(),
  unread_count: z.number(),
  updated_at: z.iso.datetime({ offset: true }),
})

export type OwnUser = z.infer<typeof OwnUserSchema>

export const EventSchema = z
  .looseObject({
    automoderation: z
      .boolean()
      .meta({ description: 'Only applicable to `message.flagged` BaseEvent.' })
      .exactOptional(),
    automoderation_scores: ModerationResponseSchema.meta({
      description: 'Only applicable to `message.flagged` BaseEvent.',
    }).exactOptional(),
    channel: ChannelResponseSchema.exactOptional(),
    channel_id: z.string().exactOptional(),
    channel_type: z.string().exactOptional(),
    cid: z.string().meta({ description: 'Channel CID (<type>:<id>)' }).exactOptional(),
    connection_id: z
      .string()
      .meta({ description: 'Only applicable to `health.check` BaseEvent' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ description: 'Date/time of creation' }),
    created_by: UserObjectSchema.meta({
      description:
        'User who issued moderation action. Only applicable to moderation-related events',
    }).exactOptional(),
    me: OwnUserSchema.exactOptional(),
    member: ChannelMemberSchema.exactOptional(),
    message: MessageSchema.exactOptional(),
    parent_id: z
      .string()
      .meta({ description: 'ID of thread. Used in typing events' })
      .exactOptional(),
    reaction: ReactionSchema.exactOptional(),
    reason: z
      .string()
      .meta({ description: 'Ban reason. Only applicable to `user.banned` BaseEvent' })
      .exactOptional(),
    team: z.string().exactOptional(),
    type: z
      .string()
      .meta({
        description: 'Event type. To use custom BaseEvent types see Custom Events documentation',
      }),
    user: UserObjectSchema.exactOptional(),
    user_id: z.string().exactOptional(),
    watcher_count: z
      .number()
      .meta({ description: 'Number of watchers who received this BaseEvent' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an BaseEvent that happened in Stream Chat' })

export type Event = z.infer<typeof EventSchema>

export const ModerationResponseRequestSchema = z.object({
  action: z.string().exactOptional(),
  explicit: z.float32().exactOptional(),
  spam: z.float32().exactOptional(),
  toxic: z.float32().exactOptional(),
})

export type ModerationResponseRequest = z.infer<typeof ModerationResponseRequestSchema>

export const UserMuteRequestSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation' })
      .exactOptional(),
    expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of mute expiration' })
      .exactOptional(),
    target: UserObjectRequestSchema.meta({ description: "User who's muted" }).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' })
      .exactOptional(),
    user: UserObjectRequestSchema.meta({ description: 'Owner of channel mute' }).exactOptional(),
  })
  .nullable()

export type UserMuteRequest = z.infer<typeof UserMuteRequestSchema>

export const OwnUserRequestSchema = z.looseObject({
  banned: z.boolean().exactOptional(),
  channel_mutes: z.array(ChannelMuteRequestSchema).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  deactivated_at: z.iso.datetime({ offset: true }).exactOptional(),
  deleted_at: z.iso.datetime({ offset: true }).exactOptional(),
  devices: z.array(DeviceRequestSchema).exactOptional(),
  id: z.string().exactOptional(),
  invisible: z.boolean().exactOptional(),
  language: z.string().exactOptional(),
  last_active: z.iso.datetime({ offset: true }).exactOptional(),
  latest_hidden_channels: z.array(z.string()).exactOptional(),
  mutes: z.array(UserMuteRequestSchema).exactOptional(),
  online: z.boolean().exactOptional(),
  push_notifications: PushNotificationSettingsRequestSchema.exactOptional(),
  role: z.string().exactOptional(),
  teams: z.array(z.string()).exactOptional(),
  total_unread_count: z.number().exactOptional(),
  unread_channels: z.number().exactOptional(),
  unread_count: z.number().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type OwnUserRequest = z.infer<typeof OwnUserRequestSchema>

export const ReactionRequestSchema = z
  .looseObject({
    message_id: z.string().meta({ description: 'ID of a message user reacted to' }).exactOptional(),
    score: z
      .number()
      .meta({ description: 'Reaction score. If not specified reaction has score of 1' })
      .exactOptional(),
    type: z
      .string()
      .max(30)
      .meta({ description: "The type of reaction (e.g. 'like', 'laugh', 'wow')" }),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z
      .string()
      .meta({ description: 'ID of a user who reacted to a message' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Represents user reaction to a message' })

export type ReactionRequest = z.infer<typeof ReactionRequestSchema>

type MessageRequest1Type = {
  attachments?: z.infer<typeof AttachmentRequestSchema>[]
  before_message_send_failed?: boolean
  cid?: string
  command?: string
  created_at?: string
  deleted_at?: string
  html?: string
  i18n?: { [key: string]: string }
  id?: string
  image_labels?: { [key: string]: string[] }
  latest_reactions?: z.infer<typeof ReactionRequestSchema>[]
  mentioned_users?: z.infer<typeof UserObjectRequestSchema>[]
  mml: string
  own_reactions?: z.infer<typeof ReactionRequestSchema>[]
  parent_id?: string
  pin_expires?: string
  pinned?: boolean
  pinned_at?: string
  pinned_by?: z.infer<typeof UserObjectRequestSchema>
  quoted_message?: MessageRequest1Type
  quoted_message_id?: string
  reaction_counts?: { [key: string]: number }
  reaction_scores?: { [key: string]: number }
  reply_count?: number
  shadowed?: boolean
  show_in_channel?: boolean
  silent?: boolean
  text: string
  thread_participants?: z.infer<typeof UserObjectRequestSchema>[]
  type?: 'regular' | 'ephemeral' | 'error' | 'reply' | 'system' | 'deleted'
  updated_at?: string
  user?: z.infer<typeof UserObjectRequestSchema>
}

export const MessageRequest1Schema: z.ZodType<MessageRequest1Type> = z
  .looseObject({
    attachments: z
      .array(AttachmentRequestSchema)
      .meta({ description: 'Array of message attachments' })
      .exactOptional(),
    before_message_send_failed: z
      .boolean()
      .meta({
        description:
          'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
      })
      .exactOptional(),
    cid: z
      .string()
      .meta({ description: 'Channel unique identifier in <type>:<id> format' })
      .exactOptional(),
    command: z.string().meta({ description: 'Contains provided slash command' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of deletion' })
      .exactOptional(),
    html: z
      .string()
      .meta({
        description:
          'Contains HTML markup of the message. Can only be set when using server-side API',
      })
      .exactOptional(),
    i18n: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Object with translations. Key `language` contains the original language key. Other keys contain translations',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Message ID is unique string identifier of the message' })
      .exactOptional(),
    image_labels: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'Contains image moderation information' })
      .exactOptional(),
    latest_reactions: z
      .array(ReactionRequestSchema)
      .meta({ description: 'List of 10 latest reactions to this message' })
      .exactOptional(),
    mentioned_users: z
      .array(UserObjectRequestSchema)
      .meta({ description: 'List of mentioned users' })
      .exactOptional(),
    mml: z
      .string()
      .meta({
        description:
          'Should be empty if `text` is provided. Can only be set when using server-side API',
      }),
    own_reactions: z
      .array(ReactionRequestSchema)
      .meta({ description: 'List of 10 latest reactions of authenticated user to this message' })
      .exactOptional(),
    parent_id: z.string().meta({ description: 'ID of parent message (thread)' }).exactOptional(),
    pin_expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when pinned message expires' })
      .exactOptional(),
    pinned: z.boolean().meta({ description: 'Whether message is pinned or not' }).exactOptional(),
    pinned_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when message got pinned' })
      .exactOptional(),
    pinned_by: UserObjectRequestSchema.meta({
      description: 'Contains user who pinned the message',
    }).exactOptional(),
    quoted_message: z
      .lazy(() => MessageRequest1Schema)
      .meta({ description: 'Contains quoted message' })
      .exactOptional(),
    quoted_message_id: z.string().exactOptional(),
    reaction_counts: z
      .record(z.string(), z.number())
      .meta({
        description:
          'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
      })
      .exactOptional(),
    reaction_scores: z
      .record(z.string(), z.number())
      .meta({
        description:
          'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
      })
      .exactOptional(),
    reply_count: z
      .number()
      .meta({ description: 'Number of replies to this message' })
      .exactOptional(),
    shadowed: z
      .boolean()
      .meta({ description: 'Whether the message was shadowed or not' })
      .exactOptional(),
    show_in_channel: z
      .boolean()
      .meta({ description: 'Whether thread reply should be shown in the channel as well' })
      .exactOptional(),
    silent: z.boolean().meta({ description: 'Whether message is silent or not' }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'Text of the message. Should be empty if `mml` is provided' }),
    thread_participants: z
      .array(UserObjectRequestSchema)
      .meta({ description: 'List of users who participate in thread' })
      .exactOptional(),
    type: z
      .enum(['regular', 'ephemeral', 'error', 'reply', 'system', 'deleted'])
      .meta({ description: 'Contains type of the message' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' })
      .exactOptional(),
    user: UserObjectRequestSchema.meta({
      description: 'Sender of the message. Required when using server-side API',
    }).exactOptional(),
  })
  .meta({ description: 'Represents any chat message' })

export type MessageRequest1 = z.infer<typeof MessageRequest1Schema>

export const EventRequestSchema = z
  .looseObject({
    automoderation: z
      .boolean()
      .meta({ description: 'Only applicable to `message.flagged` BaseEvent.' })
      .exactOptional(),
    automoderation_scores: ModerationResponseRequestSchema.meta({
      description: 'Only applicable to `message.flagged` BaseEvent.',
    }).exactOptional(),
    channel: ChannelResponseRequestSchema.exactOptional(),
    channel_id: z.string().exactOptional(),
    channel_type: z.string().exactOptional(),
    cid: z.string().meta({ description: 'Channel CID (<type>:<id>)' }).exactOptional(),
    connection_id: z
      .string()
      .meta({ description: 'Only applicable to `health.check` BaseEvent' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of creation' })
      .exactOptional(),
    created_by: UserObjectRequestSchema.meta({
      description:
        'User who issued moderation action. Only applicable to moderation-related events',
    }).exactOptional(),
    me: OwnUserRequestSchema.exactOptional(),
    member: ChannelMemberRequestSchema.exactOptional(),
    message: MessageRequest1Schema.exactOptional(),
    parent_id: z
      .string()
      .meta({ description: 'ID of thread. Used in typing events' })
      .exactOptional(),
    reaction: ReactionRequestSchema.exactOptional(),
    reason: z
      .string()
      .meta({ description: 'Ban reason. Only applicable to `user.banned` BaseEvent' })
      .exactOptional(),
    team: z.string().exactOptional(),
    type: z
      .string()
      .meta({
        description: 'Event type. To use custom BaseEvent types see Custom Events documentation',
      }),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
    watcher_count: z
      .number()
      .meta({ description: 'Number of watchers who received this BaseEvent' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an BaseEvent that happened in Stream Chat' })

export type EventRequest = z.infer<typeof EventRequestSchema>

export const EventResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    event: EventSchema.exactOptional(),
  })
  .nullable()

export type EventResponse = z.infer<typeof EventResponseSchema>

export const ExportChannelsRequestSchema = z
  .object({
    channels: z
      .array(ChannelExportRequestSchema)
      .meta({ description: 'Export options for channels' })
      .exactOptional(),
    clear_deleted_message_text: z
      .boolean()
      .meta({ description: 'Set if deleted message text should be cleared' })
      .exactOptional(),
    export_users: z.boolean().exactOptional(),
    include_truncated_messages: z
      .boolean()
      .meta({ description: 'Set if you want to include truncated messages' })
      .exactOptional(),
    version: z.string().exactOptional(),
  })
  .nullable()

export type ExportChannelsRequest = z.infer<typeof ExportChannelsRequestSchema>

export const ExportChannelsResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    task_id: z.string(),
  })
  .nullable()

export type ExportChannelsResponse = z.infer<typeof ExportChannelsResponseSchema>

export const ExportChannelsResultSchema = z.object({
  path: z.string().meta({ description: 'S3 path of result' }).exactOptional(),
  s3_bucket_name: z.string().meta({ description: 'S3 bucket name result' }).exactOptional(),
  url: z.string().meta({ description: 'URL of result' }),
})

export type ExportChannelsResult = z.infer<typeof ExportChannelsResultSchema>

export const ExportUserResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    messages: z.array(MessageSchema).exactOptional(),
    reactions: z.array(ReactionSchema).exactOptional(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type ExportUserResponse = z.infer<typeof ExportUserResponseSchema>

export const ExportUsersRequestSchema = z.object({ user_ids: z.array(z.string()) }).nullable()

export type ExportUsersRequest = z.infer<typeof ExportUsersRequestSchema>

export const ExportUsersResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    task_id: z.string(),
  })
  .nullable()

export type ExportUsersResponse = z.infer<typeof ExportUsersResponseSchema>

export const FileDeleteResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type FileDeleteResponse = z.infer<typeof FileDeleteResponseSchema>

export const FileUploadConfigRequestSchema = z.object({
  allowed_file_extensions: z.array(z.string()).exactOptional(),
  allowed_mime_types: z.array(z.string()).exactOptional(),
  blocked_file_extensions: z.array(z.string()).exactOptional(),
  blocked_mime_types: z.array(z.string()).exactOptional(),
})

export type FileUploadConfigRequest = z.infer<typeof FileUploadConfigRequestSchema>

export const OnlyUserIDRequestSchema = z.object({ id: z.string() })

export type OnlyUserIDRequest = z.infer<typeof OnlyUserIDRequestSchema>

export const FileUploadRequestSchema = z
  .object({
    file: z.string().meta({ description: 'file field' }).exactOptional(),
    user: OnlyUserIDRequestSchema.meta({
      description: 'user for the request **server side only**',
    }).exactOptional(),
  })
  .nullable()

export type FileUploadRequest = z.infer<typeof FileUploadRequestSchema>

export const FileUploadResponseSchema = z
  .object({
    duration: z.string(),
    file: z
      .string()
      .meta({
        description:
          'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
      })
      .exactOptional(),
    thumb_url: z
      .string()
      .meta({
        description:
          'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
      })
      .exactOptional(),
  })
  .nullable()

export type FileUploadResponse = z.infer<typeof FileUploadResponseSchema>

export const FirebaseConfigRequestSchema = z.object({
  Disabled: z.boolean().meta({ writeOnly: true }).exactOptional(),
  apn_template: z.string().exactOptional(),
  credentials_json: z.string().exactOptional(),
  data_template: z.string().exactOptional(),
  notification_template: z.string().exactOptional(),
  server_key: z.string().exactOptional(),
})

export type FirebaseConfigRequest = z.infer<typeof FirebaseConfigRequestSchema>

export const FlagDetailsSchema = z.looseObject({ automod: AutomodDetailsSchema.exactOptional() })

export type FlagDetails = z.infer<typeof FlagDetailsSchema>

export const FlagSchema = z
  .object({
    approved_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of the approval' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ description: 'Date/time of creation' }),
    created_by_automod: z.boolean(),
    details: FlagDetailsSchema.exactOptional(),
    rejected_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of the rejection' })
      .exactOptional(),
    reviewed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of the review' })
      .exactOptional(),
    target_message: MessageSchema.exactOptional(),
    target_message_id: z.string().meta({ description: 'ID of flagged message' }).exactOptional(),
    target_user: UserObjectSchema.meta({ description: 'Flagged user' }).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date/time of the last update' }),
    user: UserObjectSchema.meta({
      description: 'User who flagged a message or a user',
    }).exactOptional(),
  })
  .meta({ description: 'Contains information about flagged user or message' })

export type Flag = z.infer<typeof FlagSchema>

export const FlagRequestSchema = z
  .object({
    target_message_id: z
      .string()
      .meta({ description: 'ID of the message when reporting a message' })
      .exactOptional(),
    target_user_id: z
      .string()
      .meta({ description: 'ID of the user when reporting a user' })
      .exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type FlagRequest = z.infer<typeof FlagRequestSchema>

export const FlagResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    flag: FlagSchema.exactOptional(),
  })
  .nullable()

export type FlagResponse = z.infer<typeof FlagResponseSchema>

export const GetApplicationResponseSchema = z
  .object({
    app: AppSchema,
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type GetApplicationResponse = z.infer<typeof GetApplicationResponseSchema>

export const GetBlockListResponseSchema = z
  .object({
    blocklist: BlockListSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type GetBlockListResponse = z.infer<typeof GetBlockListResponseSchema>

export const GetCallTokenRequestSchema = z
  .object({
    user: UserObjectRequestSchema.meta({
      description: '**Server-side only**. User object which server acts upon',
    }).exactOptional(),
    user_id: z
      .string()
      .meta({ description: '**Server-side only**. User ID which server acts upon' })
      .exactOptional(),
  })
  .nullable()

export type GetCallTokenRequest = z.infer<typeof GetCallTokenRequestSchema>

export const GetCallTokenResponseSchema = z
  .object({
    agora_app_id: z.string().exactOptional(),
    agora_uid: z.number().exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    token: z.string(),
  })
  .nullable()

export type GetCallTokenResponse = z.infer<typeof GetCallTokenResponseSchema>

export const GetCommandResponseSchema = z
  .object({
    args: z.string(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    description: z.string(),
    duration: z.string(),
    name: z.string(),
    set: z.string(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type GetCommandResponse = z.infer<typeof GetCommandResponseSchema>

export const PermissionSchema = z.object({
  action: z.string().meta({ description: 'Action name this permission is for (e.g. SendMessage)' }),
  condition: z
    .record(z.string(), z.any())
    .meta({
      description: 'MongoDB style condition which decides whether or not the permission is granted',
    })
    .exactOptional(),
  custom: z.boolean().meta({ description: 'Whether this is a custom permission or built-in' }),
  description: z.string().meta({ description: 'Description of the permission' }),
  id: z.string().meta({ description: 'Unique permission ID' }),
  level: z
    .enum(['app', 'channel'])
    .meta({ description: 'Level at which permission could be applied (app or channel)' }),
  name: z.string().meta({ description: 'Name of the permission' }),
  owner: z
    .boolean()
    .meta({ description: 'Whether this permission applies to resource owner or not' }),
  same_team: z
    .boolean()
    .meta({
      description: 'Whether this permission applies to teammates (multi-tenancy mode only)',
    }),
  tags: z.array(z.string()).meta({ description: 'List of tags of the permission' }),
})

export type Permission = z.infer<typeof PermissionSchema>

export const GetCustomPermissionResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    permission: PermissionSchema,
  })
  .nullable()

export type GetCustomPermissionResponse = z.infer<typeof GetCustomPermissionResponseSchema>

export const GetExportChannelsStatusResponseSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    duration: z.string(),
    error: ErrorResultSchema.meta({
      description: 'Contains task error in case of failure',
    }).exactOptional(),
    result: ExportChannelsResultSchema.meta({
      description: 'Contains task result in case of success',
    }).exactOptional(),
    status: z.string(),
    task_id: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .nullable()

export type GetExportChannelsStatusResponse = z.infer<typeof GetExportChannelsStatusResponseSchema>

export const GetImportResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    import_task: ImportTaskSchema.exactOptional(),
  })
  .nullable()

export type GetImportResponse = z.infer<typeof GetImportResponseSchema>

export const GetManyMessagesResponseSchema = z
  .object({
    duration: z.string(),
    messages: z.array(MessageSchema).meta({ description: 'List of messages' }),
  })
  .nullable()

export type GetManyMessagesResponse = z.infer<typeof GetManyMessagesResponseSchema>

export const GetOGResponseSchema = z
  .looseObject({
    actions: z.array(ActionSchema).exactOptional(),
    asset_url: z.string().meta({ description: 'URL of detected video or audio' }).exactOptional(),
    author_icon: z.string().exactOptional(),
    author_link: z.string().meta({ description: 'og:site' }).exactOptional(),
    author_name: z.string().meta({ description: 'og:site_name' }).exactOptional(),
    color: z.string().exactOptional(),
    duration: z.string(),
    fallback: z.string().exactOptional(),
    fields: z.array(FieldSchema).exactOptional(),
    footer: z.string().exactOptional(),
    footer_icon: z.string().exactOptional(),
    giphy: ImagesSchema.exactOptional(),
    image_url: z.string().meta({ description: 'URL of detected image' }).exactOptional(),
    og_scrape_url: z.string().meta({ description: 'extracted url from the text' }).exactOptional(),
    original_height: z.number().exactOptional(),
    original_width: z.number().exactOptional(),
    pretext: z.string().exactOptional(),
    text: z.string().meta({ description: 'og:description' }).exactOptional(),
    thumb_url: z.string().meta({ description: 'URL of detected thumb image' }).exactOptional(),
    title: z.string().meta({ description: 'og:title' }).exactOptional(),
    title_link: z.string().meta({ description: 'og:url' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'Attachment type, could be empty, image, audio or video' })
      .exactOptional(),
  })
  .nullable()

export type GetOGResponse = z.infer<typeof GetOGResponseSchema>

export const LimitInfoSchema = z.object({
  limit: z
    .number()
    .meta({ description: 'The maximum number of calls allowed for the time window' }),
  remaining: z
    .number()
    .meta({ description: 'The number of remaining calls in the current window' }),
  reset: z.number().meta({ description: 'The Unix timestamp of the next window' }),
})

export type LimitInfo = z.infer<typeof LimitInfoSchema>

export const GetRateLimitsResponseSchema = z
  .object({
    android: z
      .record(z.string(), LimitInfoSchema)
      .meta({ description: 'Map of endpoint rate limits for the Android platform' })
      .exactOptional(),
    duration: z.string(),
    ios: z
      .record(z.string(), LimitInfoSchema)
      .meta({ description: 'Map of endpoint rate limits for the iOS platform' })
      .exactOptional(),
    server_side: z
      .record(z.string(), LimitInfoSchema)
      .meta({ description: 'Map of endpoint rate limits for the server-side platform' })
      .exactOptional(),
    web: z
      .record(z.string(), LimitInfoSchema)
      .meta({ description: 'Map of endpoint rate limits for the web platform' })
      .exactOptional(),
  })
  .nullable()

export type GetRateLimitsResponse = z.infer<typeof GetRateLimitsResponseSchema>

export const GetReactionsResponseSchema = z
  .object({
    duration: z.string(),
    reactions: z.array(ReactionSchema).meta({ description: 'List of reactions' }),
  })
  .nullable()

export type GetReactionsResponse = z.infer<typeof GetReactionsResponseSchema>

export const GetRepliesResponseSchema = z
  .object({
    duration: z.string(),
    messages: z.array(MessageSchema).meta({ description: 'List of messages' }),
  })
  .nullable()

export type GetRepliesResponse = z.infer<typeof GetRepliesResponseSchema>

export const GetTaskResponseSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    duration: z.string(),
    error: ErrorResultSchema.meta({ description: 'Error produced by task' }).exactOptional(),
    result: z
      .record(z.string(), z.any())
      .meta({ description: 'Result produced by task after completion' })
      .exactOptional(),
    status: z.string().meta({ description: 'Current status of task' }),
    task_id: z.string().meta({ description: 'ID of task' }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .nullable()

export type GetTaskResponse = z.infer<typeof GetTaskResponseSchema>

export const GuestRequestSchema = z.object({ user: UserObjectRequestSchema }).nullable()

export type GuestRequest = z.infer<typeof GuestRequestSchema>

export const GuestResponseSchema = z
  .object({
    access_token: z.string().meta({ description: 'Authentication token to use for guest user' }),
    duration: z.string(),
    user: UserObjectSchema.meta({ description: 'Created user object' }).exactOptional(),
  })
  .nullable()

export type GuestResponse = z.infer<typeof GuestResponseSchema>

export const HealthCheckEventSchema = z.object({
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  me: OwnUserSchema.exactOptional(),
  type: z.string(),
})

export type HealthCheckEvent = z.infer<typeof HealthCheckEventSchema>

export const HideChannelRequestSchema = z
  .object({
    clear_history: z
      .boolean()
      .meta({ description: 'Whether to clear message history of the channel or not' })
      .exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type HideChannelRequest = z.infer<typeof HideChannelRequestSchema>

export const HideChannelResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type HideChannelResponse = z.infer<typeof HideChannelResponseSchema>

export const HuaweiConfigRequestSchema = z.object({
  Disabled: z.boolean().meta({ writeOnly: true }).exactOptional(),
  id: z.string().exactOptional(),
  secret: z.string().exactOptional(),
})

export type HuaweiConfigRequest = z.infer<typeof HuaweiConfigRequestSchema>

export const ImageSizeSchema = z.object({
  crop: z.enum(['top', 'bottom', 'left', 'right', 'center']).meta({ description: 'Crop mode' }),
  height: z.number().meta({ description: 'Target image height' }),
  resize: z.enum(['clip', 'crop', 'scale', 'fill']).meta({ description: 'Resize method' }),
  width: z.number().meta({ description: 'Target image width' }),
})

export type ImageSize = z.infer<typeof ImageSizeSchema>

export const ImageSizeRequestSchema = z.object({
  crop: z
    .enum(['top', 'bottom', 'left', 'right', 'center'])
    .meta({ description: 'Crop mode' })
    .exactOptional(),
  height: z.number().meta({ description: 'Target image height' }).exactOptional(),
  resize: z
    .enum(['clip', 'crop', 'scale', 'fill'])
    .meta({ description: 'Resize method' })
    .exactOptional(),
  width: z.number().meta({ description: 'Target image width' }).exactOptional(),
})

export type ImageSizeRequest = z.infer<typeof ImageSizeRequestSchema>

export const ImageUploadRequestSchema = z
  .object({
    file: z.string().exactOptional(),
    upload_sizes: z
      .array(ImageSizeRequestSchema)
      .meta({ description: 'field with JSON-encoded array of image size configurations' })
      .exactOptional(),
    user: OnlyUserIDRequestSchema.exactOptional(),
  })
  .nullable()

export type ImageUploadRequest = z.infer<typeof ImageUploadRequestSchema>

export const ImageUploadResponseSchema = z
  .object({
    duration: z.string(),
    file: z
      .string()
      .meta({
        description:
          'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
      })
      .exactOptional(),
    thumb_url: z
      .string()
      .meta({
        description:
          'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
      })
      .exactOptional(),
    upload_sizes: z.array(ImageSizeSchema).exactOptional(),
  })
  .nullable()

export type ImageUploadResponse = z.infer<typeof ImageUploadResponseSchema>

export const ListBlockListResponseSchema = z
  .object({
    blocklists: z.array(BlockListSchema),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type ListBlockListResponse = z.infer<typeof ListBlockListResponseSchema>

export const ListChannelTypesResponseSchema = z
  .object({
    channel_types: z
      .record(z.string(), ChannelTypeConfigSchema)
      .meta({ description: 'Object with all channel types' }),
    duration: z.string(),
  })
  .nullable()

export type ListChannelTypesResponse = z.infer<typeof ListChannelTypesResponseSchema>

export const ListCommandsResponseSchema = z
  .object({
    commands: z.array(CommandSchema),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type ListCommandsResponse = z.infer<typeof ListCommandsResponseSchema>

export const ListDevicesResponseSchema = z
  .object({
    devices: z.array(DeviceSchema).meta({ description: 'List of devices' }),
    duration: z.string(),
  })
  .nullable()

export type ListDevicesResponse = z.infer<typeof ListDevicesResponseSchema>

export const ListImportsResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    import_tasks: z.array(ImportTaskSchema),
  })
  .nullable()

export type ListImportsResponse = z.infer<typeof ListImportsResponseSchema>

export const ListPermissionsResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    permissions: z.array(PermissionSchema),
  })
  .nullable()

export type ListPermissionsResponse = z.infer<typeof ListPermissionsResponseSchema>

export const ListPushProvidersResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    push_providers: z.array(PushProviderSchema),
  })
  .nullable()

export type ListPushProvidersResponse = z.infer<typeof ListPushProvidersResponseSchema>

export const ListRolesResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    roles: z.array(RoleSchema),
  })
  .nullable()

export type ListRolesResponse = z.infer<typeof ListRolesResponseSchema>

export const MarkChannelsReadRequestSchema = z
  .object({ user: UserObjectRequestSchema.exactOptional(), user_id: z.string().exactOptional() })
  .nullable()

export type MarkChannelsReadRequest = z.infer<typeof MarkChannelsReadRequestSchema>

export const MarkReadRequestSchema = z
  .object({
    message_id: z
      .string()
      .meta({ description: 'ID of the message that is considered last read by client' })
      .exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type MarkReadRequest = z.infer<typeof MarkReadRequestSchema>

export const MarkReadResponseSchema = z
  .object({
    duration: z.string(),
    event: EventSchema.meta({ description: 'Mark read event' }).exactOptional(),
  })
  .nullable()

export type MarkReadResponse = z.infer<typeof MarkReadResponseSchema>

export const MarkUnreadRequestSchema = z
  .object({
    message_id: z
      .string()
      .meta({ description: 'ID of the message from where the channel is marked unread' }),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type MarkUnreadRequest = z.infer<typeof MarkUnreadRequestSchema>

export const MemberAddedEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    member: ChannelMemberSchema.exactOptional(),
    team: z.string().exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type MemberAddedEvent = z.infer<typeof MemberAddedEventSchema>

export const MemberRemovedEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    member: ChannelMemberSchema.exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type MemberRemovedEvent = z.infer<typeof MemberRemovedEventSchema>

export const MemberUpdatedEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    member: ChannelMemberSchema.exactOptional(),
    team: z.string().exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type MemberUpdatedEvent = z.infer<typeof MemberUpdatedEventSchema>

export const MembersResponseSchema = z
  .object({
    duration: z.string(),
    members: z.array(ChannelMemberSchema).meta({ description: 'List of found members' }),
  })
  .nullable()

export type MembersResponse = z.infer<typeof MembersResponseSchema>

export const MessageActionRequestSchema = z
  .object({
    ID: z.string().meta({ writeOnly: true }).exactOptional(),
    form_data: z
      .record(z.string(), z.string())
      .meta({ description: 'Data to execute command with' }),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type MessageActionRequest = z.infer<typeof MessageActionRequestSchema>

export const MessageDeletedEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    hard_delete: z.boolean(),
    message: MessageSchema.exactOptional(),
    team: z.string().exactOptional(),
    thread_participants: z.array(UserObjectSchema).exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type MessageDeletedEvent = z.infer<typeof MessageDeletedEventSchema>

export const MessageFlagSchema = z
  .object({
    approved_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    created_by_automod: z.boolean(),
    message: MessageSchema.exactOptional(),
    moderation_result: MessageModerationResultSchema.exactOptional(),
    rejected_at: z.iso.datetime({ offset: true }).exactOptional(),
    reviewed_at: z.iso.datetime({ offset: true }).exactOptional(),
    reviewed_by: UserObjectSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type MessageFlag = z.infer<typeof MessageFlagSchema>

export const MessageFlaggedEventSchema = z
  .object({
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    flag: FlagSchema.exactOptional(),
    message: MessageSchema.exactOptional(),
    thread_participants: z.array(UserObjectSchema).exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type MessageFlaggedEvent = z.infer<typeof MessageFlaggedEventSchema>

export const MessageNewEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    message: MessageSchema.exactOptional(),
    team: z.string().exactOptional(),
    thread_participants: z.array(UserObjectSchema).exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
    watcher_count: z.number(),
  })
  .nullable()

export type MessageNewEvent = z.infer<typeof MessageNewEventSchema>

export const MessageReadEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    team: z.string().exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type MessageReadEvent = z.infer<typeof MessageReadEventSchema>

export const MessageRequestSchema = z
  .looseObject({
    attachments: z
      .array(AttachmentRequestSchema)
      .meta({ description: 'Array of message attachments' }),
    cid: z
      .array(z.number())
      .meta({ description: 'Channel unique identifier in <type>:<id> format' })
      .exactOptional(),
    html: z
      .string()
      .meta({
        description:
          'Contains HTML markup of the message. Can only be set when using server-side API',
      })
      .exactOptional(),
    id: z
      .string()
      .max(255)
      .meta({ description: 'Message ID is unique string identifier of the message' })
      .exactOptional(),
    mentioned_users: z
      .array(z.string())
      .meta({ description: 'List of mentioned users' })
      .exactOptional(),
    mml: z
      .string()
      .meta({
        description:
          'Should be empty if `text` is provided. Can only be set when using server-side API',
      })
      .exactOptional(),
    parent: z.array(z.number()).exactOptional(),
    parent_id: z.string().meta({ description: 'ID of parent message (thread)' }).exactOptional(),
    pin_expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when pinned message expires' })
      .exactOptional(),
    pinned: z.boolean().meta({ description: 'Whether message is pinned or not' }).exactOptional(),
    pinned_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date when message got pinned' })
      .exactOptional(),
    pinned_by: z
      .array(z.number())
      .meta({ description: 'Contains user who pinned the message' })
      .exactOptional(),
    quoted_message_id: z.string().exactOptional(),
    reaction_scores: z
      .array(z.number())
      .meta({
        description:
          'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
      })
      .exactOptional(),
    show_in_channel: z
      .boolean()
      .meta({ description: 'Whether thread reply should be shown in the channel as well' })
      .exactOptional(),
    silent: z.boolean().meta({ description: 'Whether message is silent or not' }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'Text of the message. Should be empty if `mml` is provided' })
      .exactOptional(),
    user: UserObjectRequestSchema.meta({
      description: 'Sender of the message. Required when using server-side API',
    }).exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .meta({ description: 'Represents any chat message' })

export type MessageRequest = z.infer<typeof MessageRequestSchema>

export const MessageResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    message: MessageSchema.exactOptional(),
  })
  .nullable()

export type MessageResponse = z.infer<typeof MessageResponseSchema>

export const MessageUnblockedEventSchema = z.object({
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  message: MessageSchema.exactOptional(),
  thread_participants: z.array(UserObjectSchema).exactOptional(),
  type: z.string(),
  user: UserObjectSchema.exactOptional(),
})

export type MessageUnblockedEvent = z.infer<typeof MessageUnblockedEventSchema>

export const MessageUpdatedEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    message: MessageSchema.exactOptional(),
    team: z.string().exactOptional(),
    thread_participants: z.array(UserObjectSchema).exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type MessageUpdatedEvent = z.infer<typeof MessageUpdatedEventSchema>

export const MessageWithPendingMetadataResponseSchema = z
  .object({
    duration: z.string(),
    message: MessageSchema.exactOptional(),
    pending_message_metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Metadata attached to a message while it is pending' })
      .exactOptional(),
  })
  .nullable()

export type MessageWithPendingMetadataResponse = z.infer<
  typeof MessageWithPendingMetadataResponseSchema
>

export const MuteChannelRequestSchema = z
  .looseObject({
    channel_cids: z
      .array(z.string())
      .meta({ description: 'Channel CIDs to mute (if multiple channels)' }),
    expiration: z
      .number()
      .meta({ description: 'Duration of mute in milliseconds' })
      .exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .refine((val) => ['channel_cid'].every((key) => key in val))
  .nullable()

export type MuteChannelRequest = z.infer<typeof MuteChannelRequestSchema>

export const MuteChannelResponseSchema = z
  .object({
    channel_mute: ChannelMuteSchema.meta({
      description: 'Object with channel mute (if one channel was muted)',
    }).exactOptional(),
    channel_mutes: z
      .array(ChannelMuteSchema)
      .meta({ description: 'Object with mutes (if multiple channels were muted)' })
      .exactOptional(),
    duration: z.string(),
    own_user: OwnUserSchema.meta({
      description: 'Authorized user object with fresh mutes information',
    }).exactOptional(),
  })
  .nullable()

export type MuteChannelResponse = z.infer<typeof MuteChannelResponseSchema>

export const MuteUserRequestSchema = z
  .looseObject({
    target_ids: z.array(z.string()).meta({ description: 'User IDs to mute (if multiple users)' }),
    timeout: z.number().min(0).meta({ description: 'Duration of mute in minutes' }).exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .refine((val) => ['target_id'].every((key) => key in val))
  .nullable()

export type MuteUserRequest = z.infer<typeof MuteUserRequestSchema>

export const MuteUserResponseSchema = z
  .object({
    duration: z.string(),
    mute: UserMuteSchema.meta({
      description: 'Object with user mute (if one user was muted)',
    }).exactOptional(),
    mutes: z
      .array(UserMuteSchema)
      .meta({ description: 'Object with mutes (if multiple users were muted)' })
      .exactOptional(),
    own_user: OwnUserSchema.meta({
      description: 'Authorized user object with fresh mutes information',
    }).exactOptional(),
  })
  .nullable()

export type MuteUserResponse = z.infer<typeof MuteUserResponseSchema>

export const NotificationAddedToChannelEventSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  member: ChannelMemberSchema.exactOptional(),
  type: z.string(),
})

export type NotificationAddedToChannelEvent = z.infer<typeof NotificationAddedToChannelEventSchema>

export const NotificationChannelDeletedEventSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  team: z.string().exactOptional(),
  type: z.string(),
})

export type NotificationChannelDeletedEvent = z.infer<typeof NotificationChannelDeletedEventSchema>

export const NotificationChannelMutesUpdatedEventSchema = z.object({
  created_at: z.iso.datetime({ offset: true }),
  me: OwnUserSchema,
  type: z.string(),
})

export type NotificationChannelMutesUpdatedEvent = z.infer<
  typeof NotificationChannelMutesUpdatedEventSchema
>

export const NotificationChannelTruncatedEventSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  type: z.string(),
})

export type NotificationChannelTruncatedEvent = z.infer<
  typeof NotificationChannelTruncatedEventSchema
>

export const NotificationInviteAcceptedEventSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  member: ChannelMemberSchema.exactOptional(),
  type: z.string(),
  user: UserObjectSchema.exactOptional(),
})

export type NotificationInviteAcceptedEvent = z.infer<typeof NotificationInviteAcceptedEventSchema>

export const NotificationInviteRejectedEventSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  member: ChannelMemberSchema.exactOptional(),
  type: z.string(),
  user: UserObjectSchema.exactOptional(),
})

export type NotificationInviteRejectedEvent = z.infer<typeof NotificationInviteRejectedEventSchema>

export const NotificationInvitedEventSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  member: ChannelMemberSchema.exactOptional(),
  type: z.string(),
  user: UserObjectSchema.exactOptional(),
})

export type NotificationInvitedEvent = z.infer<typeof NotificationInvitedEventSchema>

export const NotificationMarkReadEventSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  team: z.string().exactOptional(),
  total_unread_count: z.number(),
  type: z.string(),
  unread_channels: z.number(),
  unread_count: z.number(),
  user: UserObjectSchema.exactOptional(),
})

export type NotificationMarkReadEvent = z.infer<typeof NotificationMarkReadEventSchema>

export const NotificationMarkUnreadEventSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  team: z.string().exactOptional(),
  total_unread_count: z.number(),
  type: z.string(),
  unread_channels: z.number(),
  unread_count: z.number(),
  user: UserObjectSchema.exactOptional(),
})

export type NotificationMarkUnreadEvent = z.infer<typeof NotificationMarkUnreadEventSchema>

export const NotificationMutesUpdatedEventSchema = z.object({
  created_at: z.iso.datetime({ offset: true }),
  me: OwnUserSchema,
  type: z.string(),
})

export type NotificationMutesUpdatedEvent = z.infer<typeof NotificationMutesUpdatedEventSchema>

export const NotificationNewMessageEventSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  message: MessageSchema,
  team: z.string().exactOptional(),
  type: z.string(),
})

export type NotificationNewMessageEvent = z.infer<typeof NotificationNewMessageEventSchema>

export const NotificationRemovedFromChannelEventSchema = z.object({
  channel: ChannelResponseSchema.exactOptional(),
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  member: ChannelMemberSchema.exactOptional(),
  type: z.string(),
  user: UserObjectSchema.exactOptional(),
})

export type NotificationRemovedFromChannelEvent = z.infer<
  typeof NotificationRemovedFromChannelEventSchema
>

export const PushConfigRequestSchema = z.object({
  offline_only: z.boolean().exactOptional(),
  version: z.enum(['v1', 'v2']).exactOptional(),
})

export type PushConfigRequest = z.infer<typeof PushConfigRequestSchema>

export const PushProviderRequestSchema = z.object({
  apn_auth_key: z.string().exactOptional(),
  apn_auth_type: z.string().exactOptional(),
  apn_development: z.boolean().exactOptional(),
  apn_host: z.string().exactOptional(),
  apn_key_id: z.string().exactOptional(),
  apn_notification_template: z.string().exactOptional(),
  apn_p12_cert: z.string().exactOptional(),
  apn_team_id: z.string().exactOptional(),
  apn_topic: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().max(128).exactOptional(),
  disabled_at: z.iso.datetime({ offset: true }).exactOptional(),
  disabled_reason: z.string().max(255).exactOptional(),
  firebase_apn_template: z.string().exactOptional(),
  firebase_credentials: z.string().exactOptional(),
  firebase_data_template: z.string().exactOptional(),
  firebase_notification_template: z.string().exactOptional(),
  firebase_server_key: z.string().exactOptional(),
  huawei_app_id: z.string().exactOptional(),
  huawei_app_secret: z.string().exactOptional(),
  name: z.string().min(1).max(36),
  type: z.number().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  xiaomi_app_secret: z.string().exactOptional(),
  xiaomi_package_name: z.string().exactOptional(),
})

export type PushProviderRequest = z.infer<typeof PushProviderRequestSchema>

export const SortParamSchema = z
  .object({ direction: z.number().exactOptional(), field: z.string().exactOptional() })
  .nullable()

export type SortParam = z.infer<typeof SortParamSchema>

export const QueryBannedUsersRequestSchema = z.object({
  created_at_after: z.iso.datetime({ offset: true }).exactOptional(),
  created_at_after_or_equal: z.iso.datetime({ offset: true }).exactOptional(),
  created_at_before: z.iso.datetime({ offset: true }).exactOptional(),
  created_at_before_or_equal: z.iso.datetime({ offset: true }).exactOptional(),
  filter_conditions: z.record(z.string(), z.any()),
  limit: z.number().max(300).exactOptional(),
  offset: z.number().max(10000).exactOptional(),
  sort: z.array(SortParamSchema).exactOptional(),
  user: UserObjectSchema.meta({
    description: '**Server-side only**. User object which server acts upon',
  }).exactOptional(),
  user_id: z
    .string()
    .meta({ description: '**Server-side only**. User ID which server acts upon' })
    .exactOptional(),
})

export type QueryBannedUsersRequest = z.infer<typeof QueryBannedUsersRequestSchema>

export const QueryBannedUsersResponseSchema = z
  .object({
    bans: z.array(BanResponseSchema),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type QueryBannedUsersResponse = z.infer<typeof QueryBannedUsersResponseSchema>

export const QueryCampaignsRequestSchema = z.object({
  filter_conditions: z.record(z.string(), z.any()),
  limit: z.number().min(1).max(20).exactOptional(),
  sort: CampaignSortSchema.exactOptional(),
})

export type QueryCampaignsRequest = z.infer<typeof QueryCampaignsRequestSchema>

export const QueryCampaignsResponseSchema = z
  .object({
    campaigns: z.array(CampaignSchema),
    channels: z.record(z.string(), ChannelSchema),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    segments: z.record(z.string(), SegmentSchema),
    users: z.record(z.string(), UserObjectSchema),
  })
  .nullable()

export type QueryCampaignsResponse = z.infer<typeof QueryCampaignsResponseSchema>

export const SortParamRequestSchema = z
  .object({ direction: z.number().exactOptional(), field: z.string().exactOptional() })
  .nullable()

export type SortParamRequest = z.infer<typeof SortParamRequestSchema>

export const QueryChannelsRequestSchema = z
  .object({
    client_id: z.string().exactOptional(),
    connection_id: z.string().exactOptional(),
    filter_conditions: z.record(z.string(), z.any()).exactOptional(),
    limit: z.number().meta({ description: 'Number of channels to limit' }).exactOptional(),
    member_limit: z
      .number()
      .min(0)
      .max(100)
      .meta({ description: 'Number of members to limit' })
      .exactOptional(),
    message_limit: z
      .number()
      .min(0)
      .meta({ description: 'Number of messages to limit' })
      .exactOptional(),
    offset: z.number().meta({ description: 'Channel pagination offset' }).exactOptional(),
    presence: z.boolean().exactOptional(),
    sort: z.array(SortParamRequestSchema).meta({ description: 'List of sort parameters' }),
    state: z
      .boolean()
      .meta({ description: 'Whether to update channel state or not' })
      .exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
    watch: z
      .boolean()
      .meta({ description: 'Whether to start watching found channels or not' })
      .exactOptional(),
  })
  .nullable()

export type QueryChannelsRequest = z.infer<typeof QueryChannelsRequestSchema>

export const QueryMembersRequestSchema = z.object({
  created_at_after: z.iso.datetime({ offset: true }).exactOptional(),
  created_at_after_or_equal: z.iso.datetime({ offset: true }).exactOptional(),
  created_at_before: z.iso.datetime({ offset: true }).exactOptional(),
  created_at_before_or_equal: z.iso.datetime({ offset: true }).exactOptional(),
  filter_conditions: z
    .record(z.string(), z.any())
    .meta({ description: 'Filter to apply to members' }),
  id: z.string().max(64).meta({ description: 'Channel ID to interact with' }).exactOptional(),
  limit: z
    .number()
    .min(0)
    .max(300)
    .meta({ description: 'Number of records to return' })
    .exactOptional(),
  members: z
    .array(ChannelMemberSchema)
    .meta({ description: 'List of members to search in distinct channels' })
    .exactOptional(),
  offset: z
    .number()
    .max(10000)
    .meta({ description: 'Number of records to offset' })
    .exactOptional(),
  sort: z.array(SortParamSchema).meta({ description: 'Array of sort parameters' }).exactOptional(),
  type: z.string().max(64).meta({ description: 'Channel type to interact with' }),
  user: UserObjectSchema.exactOptional(),
  user_id: z.string().exactOptional(),
  user_id_gt: z.string().exactOptional(),
  user_id_gte: z.string().exactOptional(),
  user_id_lt: z.string().exactOptional(),
  user_id_lte: z.string().exactOptional(),
})

export type QueryMembersRequest = z.infer<typeof QueryMembersRequestSchema>

export const QueryMessageFlagsRequestSchema = z.object({
  filter_conditions: z.record(z.string(), z.any()).exactOptional(),
  limit: z.number().min(0).max(300).exactOptional(),
  offset: z.number().max(10000).exactOptional(),
  user: UserObjectSchema.meta({
    description: '**Server-side only**. User object which server acts upon',
  }).exactOptional(),
  user_id: z
    .string()
    .meta({ description: '**Server-side only**. User ID which server acts upon' })
    .exactOptional(),
})

export type QueryMessageFlagsRequest = z.infer<typeof QueryMessageFlagsRequestSchema>

export const QueryMessageFlagsResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    flags: z.array(MessageFlagSchema),
  })
  .nullable()

export type QueryMessageFlagsResponse = z.infer<typeof QueryMessageFlagsResponseSchema>

export const QueryRecipientsRequestSchema = z.object({
  filter_conditions: z.record(z.string(), z.any()),
  limit: z.number().min(1).max(20).exactOptional(),
  sort: CampaignSortSchema.exactOptional(),
})

export type QueryRecipientsRequest = z.infer<typeof QueryRecipientsRequestSchema>

export const RecipientSchema = z
  .object({
    campaign_id: z.string(),
    channel_cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    details: z.string(),
    message_id: z.string(),
    receiver_id: z.string(),
    status: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .nullable()

export type Recipient = z.infer<typeof RecipientSchema>

export const QueryRecipientsResponseSchema = z
  .object({
    campaigns: z.record(z.string(), CampaignSchema),
    channels: z.record(z.string(), ChannelSchema),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    recipients: z.array(RecipientSchema),
    segments: z.record(z.string(), SegmentSchema),
    users: z.record(z.string(), UserObjectSchema),
  })
  .nullable()

export type QueryRecipientsResponse = z.infer<typeof QueryRecipientsResponseSchema>

export const QuerySegmentsRequestSchema = z.object({
  filter_conditions: z.record(z.string(), z.any()),
  limit: z.number().min(1).max(20).exactOptional(),
  sort: CampaignSortSchema.exactOptional(),
})

export type QuerySegmentsRequest = z.infer<typeof QuerySegmentsRequestSchema>

export const QuerySegmentsResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    segments: z.array(SegmentSchema),
  })
  .nullable()

export type QuerySegmentsResponse = z.infer<typeof QuerySegmentsResponseSchema>

export const QueryUsersRequestSchema = z.object({
  client_id: z.string().exactOptional(),
  connection_id: z.string().exactOptional(),
  filter_conditions: z.record(z.string(), z.any()).meta({ description: 'User filters' }),
  id_gt: z.string().exactOptional(),
  id_gte: z.string().exactOptional(),
  id_lt: z.string().exactOptional(),
  id_lte: z.string().exactOptional(),
  limit: z.number().min(0).max(100).exactOptional(),
  offset: z.number().max(1000).exactOptional(),
  presence: z.boolean().meta({ description: 'Request user presence status' }).exactOptional(),
  sort: z.array(SortParamSchema).meta({ description: 'Array of sort parameters' }),
  user: UserObjectSchema.exactOptional(),
  user_id: z.string().exactOptional(),
})

export type QueryUsersRequest = z.infer<typeof QueryUsersRequestSchema>

export const ReactionDeletedEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    message: MessageSchema.exactOptional(),
    reaction: ReactionSchema.exactOptional(),
    team: z.string().exactOptional(),
    thread_participants: z.array(UserObjectSchema).exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type ReactionDeletedEvent = z.infer<typeof ReactionDeletedEventSchema>

export const ReactionNewEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    message: MessageSchema.exactOptional(),
    reaction: ReactionSchema.exactOptional(),
    team: z.string().exactOptional(),
    thread_participants: z.array(UserObjectSchema).exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type ReactionNewEvent = z.infer<typeof ReactionNewEventSchema>

export const ReactionRemovalResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    message: MessageSchema.exactOptional(),
    reaction: ReactionSchema.exactOptional(),
  })
  .nullable()

export type ReactionRemovalResponse = z.infer<typeof ReactionRemovalResponseSchema>

export const ReactionResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    message: MessageSchema.exactOptional(),
    reaction: ReactionSchema.exactOptional(),
  })
  .nullable()

export type ReactionResponse = z.infer<typeof ReactionResponseSchema>

export const ReactionUpdatedEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    message: MessageSchema,
    reaction: ReactionSchema,
    team: z.string().exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type ReactionUpdatedEvent = z.infer<typeof ReactionUpdatedEventSchema>

export const ReactivateUserRequestSchema = z
  .object({
    created_by_id: z
      .string()
      .meta({ description: "ID of the user who's reactivating the user" })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Set this field to put new name for the user' })
      .exactOptional(),
    restore_messages: z
      .boolean()
      .meta({ description: 'Restore previously deleted messages' })
      .exactOptional(),
    user_id: z.string(),
  })
  .nullable()

export type ReactivateUserRequest = z.infer<typeof ReactivateUserRequestSchema>

export const ReactivateUserResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type ReactivateUserResponse = z.infer<typeof ReactivateUserResponseSchema>

export const ReactivateUsersRequestSchema = z
  .object({
    created_by_id: z
      .string()
      .meta({ description: "ID of the user who's reactivating the users" })
      .exactOptional(),
    restore_messages: z
      .boolean()
      .meta({ description: 'Restore previously deleted messages' })
      .exactOptional(),
    user_ids: z.array(z.string()).meta({ description: 'User IDs to reactivate' }),
  })
  .nullable()

export type ReactivateUsersRequest = z.infer<typeof ReactivateUsersRequestSchema>

export const ReactivateUsersResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    task_id: z.string(),
  })
  .nullable()

export type ReactivateUsersResponse = z.infer<typeof ReactivateUsersResponseSchema>

export const ResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type Response = z.infer<typeof ResponseSchema>

export const RestoreUsersRequestSchema = z.object({ user_ids: z.array(z.string()) }).nullable()

export type RestoreUsersRequest = z.infer<typeof RestoreUsersRequestSchema>

export const ResumeCampaignRequestSchema = z.object({})

export type ResumeCampaignRequest = z.infer<typeof ResumeCampaignRequestSchema>

export const ResumeCampaignResponseSchema = z
  .object({
    campaign: CampaignSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type ResumeCampaignResponse = z.infer<typeof ResumeCampaignResponseSchema>

export const ScheduleCampaignRequestSchema = z
  .object({ scheduled_for: z.number().min(0).exactOptional() })
  .nullable()

export type ScheduleCampaignRequest = z.infer<typeof ScheduleCampaignRequestSchema>

export const ScheduleCampaignResponseSchema = z
  .object({
    campaign: CampaignSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type ScheduleCampaignResponse = z.infer<typeof ScheduleCampaignResponseSchema>

export const SearchRequestSchema = z.object({
  filter_conditions: z
    .record(z.string(), z.any())
    .meta({ description: 'Channel filter conditions' }),
  limit: z.number().meta({ description: 'Number of messages to return' }).exactOptional(),
  message_filter_conditions: z
    .record(z.string(), z.any())
    .meta({ description: 'Message filter conditions' })
    .exactOptional(),
  next: z
    .string()
    .meta({ description: 'Pagination parameter. Cannot be used with non-zero offset.' })
    .exactOptional(),
  offset: z
    .number()
    .meta({ description: 'Pagination offset. Cannot be used with sort or next.' })
    .exactOptional(),
  query: z.string().meta({ description: 'Search phrase' }).exactOptional(),
  sort: z
    .array(SortParamSchema)
    .meta({ description: 'Sort parameters. Cannot be used with non-zero offset' })
    .exactOptional(),
})

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const SearchResultMessageSchema = z.looseObject({
  attachments: z.array(AttachmentSchema),
  before_message_send_failed: z.boolean().exactOptional(),
  channel: ChannelResponseSchema.meta({ description: 'Channel object' }).exactOptional(),
  cid: z.string(),
  command: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  deleted_at: z.iso.datetime({ offset: true }).exactOptional(),
  html: z.string(),
  i18n: z.record(z.string(), z.string()).exactOptional(),
  id: z.string(),
  image_labels: z.record(z.string(), z.array(z.string())).exactOptional(),
  latest_reactions: z.array(ReactionSchema),
  mentioned_users: z.array(UserObjectSchema),
  mml: z.string().exactOptional(),
  own_reactions: z.array(ReactionSchema),
  parent_id: z.string().exactOptional(),
  pin_expires: z.iso.datetime({ offset: true }).exactOptional(),
  pinned: z.boolean(),
  pinned_at: z.iso.datetime({ offset: true }).exactOptional(),
  pinned_by: UserObjectSchema.exactOptional(),
  quoted_message: MessageSchema.exactOptional(),
  quoted_message_id: z.string().exactOptional(),
  reaction_counts: z.record(z.string(), z.number()),
  reaction_scores: z.record(z.string(), z.number()),
  reply_count: z.number(),
  shadowed: z.boolean(),
  show_in_channel: z.boolean().exactOptional(),
  silent: z.boolean(),
  text: z.string(),
  thread_participants: z.array(UserObjectSchema).exactOptional(),
  type: z.string(),
  updated_at: z.iso.datetime({ offset: true }),
  user: UserObjectSchema.exactOptional(),
})

export type SearchResultMessage = z.infer<typeof SearchResultMessageSchema>

export const SearchResultSchema = z
  .object({
    message: SearchResultMessageSchema.meta({ description: 'Found message' }).exactOptional(),
  })
  .nullable()

export type SearchResult = z.infer<typeof SearchResultSchema>

export const SearchWarningSchema = z.object({
  channel_search_cids: z
    .array(z.string())
    .meta({ description: 'Channel CIDs for the searched channels' })
    .exactOptional(),
  channel_search_count: z
    .number()
    .meta({ description: 'Number of channels searched' })
    .exactOptional(),
  warning_code: z.number().meta({ description: 'Code corresponding to the warning' }),
  warning_description: z.string().meta({ description: 'Description of the warning' }),
})

export type SearchWarning = z.infer<typeof SearchWarningSchema>

export const SearchResponseSchema = z
  .object({
    duration: z.string(),
    next: z
      .string()
      .meta({ description: 'Value to pass to the next search query in order to paginate' })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description:
          'Value that points to the previous page. Pass as the next value in a search query to paginate backwards',
      })
      .exactOptional(),
    results: z.array(SearchResultSchema).meta({ description: 'Search results' }),
    results_warning: SearchWarningSchema.meta({
      description: 'Warning about the search results',
    }).exactOptional(),
  })
  .nullable()

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const SegmentUpdateableFieldsRequestSchema = z.object({
  description: z.string().max(256).exactOptional(),
  filter: z.record(z.string(), z.any()).exactOptional(),
  name: z.string().max(128).exactOptional(),
  type: z.enum(['user', 'channel']).exactOptional(),
})

export type SegmentUpdateableFieldsRequest = z.infer<typeof SegmentUpdateableFieldsRequestSchema>

export const SendEventRequestSchema = z.object({ event: EventRequestSchema }).nullable()

export type SendEventRequest = z.infer<typeof SendEventRequestSchema>

export const SendMessageRequestSchema = z
  .object({
    force_moderation: z
      .boolean()
      .meta({ description: 'Enable moderation on server-side requests' })
      .exactOptional(),
    is_pending_message: z
      .boolean()
      .meta({
        description:
          'Make the message a pending message. This message will not be viewable to others until it is committed.',
      })
      .exactOptional(),
    message: MessageRequestSchema,
    pending_message_metadata: z.record(z.string(), z.string()).exactOptional(),
    skip_enrich_url: z
      .boolean()
      .meta({ description: 'Do not try to enrich the links within message' })
      .exactOptional(),
    skip_push: z
      .boolean()
      .meta({ description: 'Disables all push notifications for this message' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Contains all information needed to send new message' })

export type SendMessageRequest = z.infer<typeof SendMessageRequestSchema>

export const SendReactionRequestSchema = z
  .object({
    ID: z.string().meta({ writeOnly: true }).exactOptional(),
    enforce_unique: z
      .boolean()
      .meta({ description: 'Whether to replace all existing user reactions' })
      .exactOptional(),
    reaction: ReactionRequestSchema,
    skip_push: z
      .boolean()
      .meta({ description: 'Skips any mobile push notifications' })
      .exactOptional(),
  })
  .nullable()

export type SendReactionRequest = z.infer<typeof SendReactionRequestSchema>

export const UserCustomEventRequestSchema = z.looseObject({
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  type: z.string(),
})

export type UserCustomEventRequest = z.infer<typeof UserCustomEventRequestSchema>

export const SendUserCustomEventRequestSchema = z
  .object({ event: UserCustomEventRequestSchema })
  .nullable()

export type SendUserCustomEventRequest = z.infer<typeof SendUserCustomEventRequestSchema>

export const ShowChannelRequestSchema = z
  .object({ user: UserObjectRequestSchema.exactOptional(), user_id: z.string().exactOptional() })
  .nullable()

export type ShowChannelRequest = z.infer<typeof ShowChannelRequestSchema>

export const ShowChannelResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type ShowChannelResponse = z.infer<typeof ShowChannelResponseSchema>

export const StopCampaignRequestSchema = z.object({}).nullable()

export type StopCampaignRequest = z.infer<typeof StopCampaignRequestSchema>

export const StopCampaignResponseSchema = z
  .object({
    campaign: CampaignSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type StopCampaignResponse = z.infer<typeof StopCampaignResponseSchema>

export const StopWatchingResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type StopWatchingResponse = z.infer<typeof StopWatchingResponseSchema>

export const SyncRequestSchema = z
  .object({
    channel_cids: z
      .array(z.string())
      .meta({ description: 'List of channel CIDs to sync' })
      .exactOptional(),
    client_id: z.string().exactOptional(),
    connection_id: z.string().exactOptional(),
    last_sync_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date from which synchronization should happen' }),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
    watch: z
      .boolean()
      .meta({
        description:
          'If set to true this will start watching requested and newly added channels that user has access to. If error occurred with this option enabled and it is not an input error - channels will still be watched.',
      })
      .exactOptional(),
    with_inaccessible_cids: z
      .boolean()
      .meta({ description: "If set to true this will add 'inaccessible_cids' to response type" })
      .exactOptional(),
  })
  .nullable()

export type SyncRequest = z.infer<typeof SyncRequestSchema>

export const SyncResponseSchema = z
  .object({
    duration: z.string(),
    events: z.array(EventSchema).meta({ description: 'List of events' }),
    inaccessible_cids: z
      .array(z.string())
      .meta({ description: "List of CIDs that user can't access" })
      .exactOptional(),
  })
  .nullable()

export type SyncResponse = z.infer<typeof SyncResponseSchema>

export const TestCampaignRequestSchema = z.object({ users: z.array(z.string()) }).nullable()

export type TestCampaignRequest = z.infer<typeof TestCampaignRequestSchema>

export const TestCampaignResponseSchema = z
  .object({
    details: z.string().exactOptional(),
    duration: z.string(),
    results: z
      .record(z.string(), z.string())
      .meta({ description: 'Result of the test per user' })
      .exactOptional(),
    status: z.string(),
  })
  .nullable()

export type TestCampaignResponse = z.infer<typeof TestCampaignResponseSchema>

export const TranslateMessageRequestSchema = z
  .object({
    language: z
      .enum([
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
      ])
      .meta({ description: 'Language to translate message to' }),
  })
  .nullable()

export type TranslateMessageRequest = z.infer<typeof TranslateMessageRequestSchema>

export const TruncateChannelRequestSchema = z
  .object({
    hard_delete: z
      .boolean()
      .meta({ description: 'Permanently delete channel data (messages, reactions, etc.)' })
      .exactOptional(),
    message: MessageRequestSchema.exactOptional(),
    skip_push: z
      .boolean()
      .meta({ description: 'When `message` is set disables all push notifications for it' })
      .exactOptional(),
    truncated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Truncate channel data up to `truncated_at`. The system message (if provided) creation time is always greater than `truncated_at`',
      })
      .exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type TruncateChannelRequest = z.infer<typeof TruncateChannelRequestSchema>

export const TruncateChannelResponseSchema = z
  .object({
    channel: ChannelResponseSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    message: MessageSchema.exactOptional(),
  })
  .nullable()

export type TruncateChannelResponse = z.infer<typeof TruncateChannelResponseSchema>

export const TypingStartEventSchema = z.object({
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  parent_id: z.string().exactOptional(),
  type: z.string(),
  user: UserObjectSchema.exactOptional(),
})

export type TypingStartEvent = z.infer<typeof TypingStartEventSchema>

export const TypingStopEventSchema = z.object({
  channel_id: z.string(),
  channel_type: z.string(),
  cid: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  parent_id: z.string().exactOptional(),
  type: z.string(),
  user: UserObjectSchema.exactOptional(),
})

export type TypingStopEvent = z.infer<typeof TypingStopEventSchema>

export const UnmuteChannelRequestSchema = z
  .object({
    channel_cid: z.string(),
    channel_cids: z.array(z.string()),
    expiration: z.number().exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type UnmuteChannelRequest = z.infer<typeof UnmuteChannelRequestSchema>

export const UnmuteResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type UnmuteResponse = z.infer<typeof UnmuteResponseSchema>

export const UnmuteUserRequestSchema = z
  .object({
    target_id: z.string(),
    target_ids: z.array(z.string()),
    timeout: z.number().min(0).exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type UnmuteUserRequest = z.infer<typeof UnmuteUserRequestSchema>

export const XiaomiConfigRequestSchema = z.object({
  Disabled: z.boolean().meta({ writeOnly: true }).exactOptional(),
  package_name: z.string().exactOptional(),
  secret: z.string().exactOptional(),
})

export type XiaomiConfigRequest = z.infer<typeof XiaomiConfigRequestSchema>

export const UpdateAppRequestSchema = z
  .object({
    agora_options: ConfigRequestSchema.exactOptional(),
    apn_config: APNConfigRequestSchema.exactOptional(),
    async_moderation_config: AsyncModerationConfigurationRequestSchema.exactOptional(),
    async_url_enrich_enabled: z.boolean().exactOptional(),
    auto_translation_enabled: z.boolean().exactOptional(),
    before_message_send_hook_url: z.string().exactOptional(),
    cdn_expiration_seconds: z.number().min(14400).max(1209600).exactOptional(),
    channel_hide_members_only: z.boolean().exactOptional(),
    custom_action_handler_url: z.string().exactOptional(),
    disable_auth_checks: z.boolean().exactOptional(),
    disable_permissions_checks: z.boolean().exactOptional(),
    enforce_unique_usernames: z.enum(['no', 'app', 'team']).exactOptional(),
    file_upload_config: FileUploadConfigRequestSchema.exactOptional(),
    firebase_config: FirebaseConfigRequestSchema.exactOptional(),
    grants: z.record(z.string(), z.array(z.string())).exactOptional(),
    hms_options: ConfigRequestSchema.exactOptional(),
    huawei_config: HuaweiConfigRequestSchema.exactOptional(),
    image_moderation_block_labels: z.array(z.string()).exactOptional(),
    image_moderation_enabled: z.boolean().exactOptional(),
    image_moderation_labels: z.array(z.string()).exactOptional(),
    image_upload_config: FileUploadConfigRequestSchema.exactOptional(),
    migrate_permissions_to_v2: z.boolean().exactOptional(),
    multi_tenant_enabled: z.boolean().exactOptional(),
    permission_version: z.enum(['v1', 'v2']).exactOptional(),
    push_config: PushConfigRequestSchema.exactOptional(),
    reminders_interval: z.number().min(60).max(86400).exactOptional(),
    revoke_tokens_issued_before: z.iso.datetime({ offset: true }).exactOptional(),
    sqs_key: z.string().exactOptional(),
    sqs_secret: z.string().exactOptional(),
    sqs_url: z.string().exactOptional(),
    user_search_disallowed_roles: z.array(z.string()).exactOptional(),
    video_provider: z.enum(['agora', 'hms']).exactOptional(),
    webhook_events: z.array(z.string()).exactOptional(),
    webhook_url: z.string().exactOptional(),
    xiaomi_config: XiaomiConfigRequestSchema.exactOptional(),
  })
  .nullable()

export type UpdateAppRequest = z.infer<typeof UpdateAppRequestSchema>

export const UpdateBlockListRequestSchema = z
  .object({
    Name: z.string().meta({ writeOnly: true }).exactOptional(),
    words: z.array(z.string()).exactOptional(),
  })
  .nullable()

export type UpdateBlockListRequest = z.infer<typeof UpdateBlockListRequestSchema>

export const UpdateCampaignRequestSchema = z
  .object({ campaign: CampaignUpdateableFieldsRequestSchema })
  .nullable()

export type UpdateCampaignRequest = z.infer<typeof UpdateCampaignRequestSchema>

export const UpdateCampaignResponseSchema = z
  .object({
    campaign: CampaignSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
  })
  .nullable()

export type UpdateCampaignResponse = z.infer<typeof UpdateCampaignResponseSchema>

export const UpdateChannelPartialRequestSchema = z
  .object({
    set: z.record(z.string(), z.any()),
    unset: z.array(z.string()),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type UpdateChannelPartialRequest = z.infer<typeof UpdateChannelPartialRequestSchema>

export const UpdateChannelPartialResponseSchema = z
  .object({
    channel: ChannelResponseSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    members: z.array(ChannelMemberSchema),
  })
  .nullable()

export type UpdateChannelPartialResponse = z.infer<typeof UpdateChannelPartialResponseSchema>

export const UpdateChannelRequestSchema = z
  .object({
    accept_invite: z
      .boolean()
      .meta({ description: 'Set to `true` to accept the invite' })
      .exactOptional(),
    add_members: z
      .array(ChannelMemberRequestSchema)
      .meta({ description: 'List of user IDs to add to the channel' })
      .exactOptional(),
    add_moderators: z
      .array(z.string())
      .meta({ description: 'List of user IDs to make channel moderators' }),
    assign_roles: z
      .array(ChannelMemberRequestSchema)
      .meta({
        description:
          'List of channel member role assignments. If any specified user is not part of the channel, the request will fail',
      })
      .exactOptional(),
    cooldown: z
      .number()
      .min(0)
      .max(120)
      .meta({ description: 'Sets cool down period for the channel in seconds' })
      .exactOptional(),
    data: ChannelRequestSchema.exactOptional(),
    demote_moderators: z
      .array(z.string())
      .meta({ description: 'List of user IDs to take away moderators status from' }),
    hide_history: z
      .boolean()
      .meta({ description: "Set to `true` to hide channel's history when adding new members" })
      .exactOptional(),
    invites: z
      .array(ChannelMemberRequestSchema)
      .meta({ description: 'List of user IDs to invite to the channel' })
      .exactOptional(),
    message: MessageRequestSchema.meta({
      description: 'Message to send to the chat when channel is successfully updated',
    }).exactOptional(),
    reject_invite: z
      .boolean()
      .meta({ description: 'Set to `true` to reject the invite' })
      .exactOptional(),
    remove_members: z
      .array(z.string())
      .meta({ description: 'List of user IDs to remove from the channel' }),
    skip_push: z
      .boolean()
      .meta({ description: 'When `message` is set disables all push notifications for it' })
      .exactOptional(),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type UpdateChannelRequest = z.infer<typeof UpdateChannelRequestSchema>

export const UpdateChannelResponseSchema = z
  .object({
    channel: ChannelResponseSchema.exactOptional(),
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    members: z.array(ChannelMemberSchema),
    message: MessageSchema.exactOptional(),
  })
  .nullable()

export type UpdateChannelResponse = z.infer<typeof UpdateChannelResponseSchema>

export const UpdateChannelTypeRequestSchema = z
  .object({
    NameFromPath: z.string().meta({ writeOnly: true }).exactOptional(),
    automod: z.enum(['disabled', 'simple', 'AI']),
    automod_behavior: z.enum(['flag', 'block']).exactOptional(),
    automod_thresholds: ThresholdsRequestSchema.exactOptional(),
    blocklist: z.string().exactOptional(),
    blocklist_behavior: z.enum(['flag', 'block']).exactOptional(),
    commands: z
      .array(z.string())
      .meta({ description: 'List of commands that channel supports' })
      .exactOptional(),
    connect_events: z.boolean().exactOptional(),
    custom_events: z.boolean().exactOptional(),
    grants: z.record(z.string(), z.array(z.string())).exactOptional(),
    max_message_length: z.number().max(20000).exactOptional(),
    message_retention: z.string().exactOptional(),
    mutes: z.boolean().exactOptional(),
    permissions: z.array(PolicyRequestSchema).exactOptional(),
    push_notifications: z.boolean().exactOptional(),
    quotes: z.boolean().exactOptional(),
    reactions: z.boolean().exactOptional(),
    read_events: z.boolean().exactOptional(),
    reminders: z.boolean().exactOptional(),
    replies: z.boolean().exactOptional(),
    search: z.boolean().exactOptional(),
    typing_events: z.boolean().exactOptional(),
    uploads: z.boolean().exactOptional(),
    url_enrichment: z.boolean().exactOptional(),
  })
  .nullable()

export type UpdateChannelTypeRequest = z.infer<typeof UpdateChannelTypeRequestSchema>

export const UpdateChannelTypeResponseSchema = z
  .object({
    automod: z.enum(['disabled', 'simple', 'AI']),
    automod_behavior: z.enum(['flag', 'block']),
    automod_thresholds: ThresholdsSchema.exactOptional(),
    blocklist: z.string().exactOptional(),
    blocklist_behavior: z.enum(['flag', 'block']).exactOptional(),
    commands: z.array(z.string()),
    connect_events: z.boolean(),
    created_at: z.iso.datetime({ offset: true }),
    custom_events: z.boolean(),
    duration: z.string(),
    grants: z.record(z.string(), z.array(z.string())),
    max_message_length: z.number().max(20000),
    message_retention: z.string(),
    mutes: z.boolean(),
    name: z.string(),
    permissions: z.array(PolicyRequest1Schema),
    push_notifications: z.boolean(),
    quotes: z.boolean(),
    reactions: z.boolean(),
    read_events: z.boolean(),
    reminders: z.boolean(),
    replies: z.boolean(),
    search: z.boolean(),
    typing_events: z.boolean(),
    updated_at: z.iso.datetime({ offset: true }),
    uploads: z.boolean(),
    url_enrichment: z.boolean(),
  })
  .nullable()

export type UpdateChannelTypeResponse = z.infer<typeof UpdateChannelTypeResponseSchema>

export const UpdateCommandRequestSchema = z
  .object({
    Name: z.string().meta({ writeOnly: true }).exactOptional(),
    args: z
      .string()
      .max(255)
      .meta({ description: 'Arguments help text, shown in commands auto-completion' })
      .exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Description, shown in commands auto-completion' }),
    set: z
      .string()
      .max(255)
      .meta({ description: 'Set name used for grouping commands' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Represents custom chat command' })

export type UpdateCommandRequest = z.infer<typeof UpdateCommandRequestSchema>

export const UpdateCommandResponseSchema = z
  .object({ command: CommandSchema.exactOptional(), duration: z.string() })
  .nullable()

export type UpdateCommandResponse = z.infer<typeof UpdateCommandResponseSchema>

export const UpdateMessagePartialRequestSchema = z
  .object({
    set: z.record(z.string(), z.any()).meta({ description: 'Sets new field values' }),
    skip_enrich_url: z
      .boolean()
      .meta({ description: 'Do not try to enrich the links within message' })
      .exactOptional(),
    unset: z.array(z.string()).meta({ description: 'Array of field names to unset' }),
    user: UserObjectRequestSchema.exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .nullable()

export type UpdateMessagePartialRequest = z.infer<typeof UpdateMessagePartialRequestSchema>

export const UpdateMessageRequestSchema = z
  .object({
    message: MessageRequestSchema,
    pending_message_metadata: z.record(z.string(), z.string()).exactOptional(),
    skip_enrich_url: z
      .boolean()
      .meta({ description: 'Do not try to enrich the links within message' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Contains all information needed to update a message' })

export type UpdateMessageRequest = z.infer<typeof UpdateMessageRequestSchema>

export const UpdateSegmentRequestSchema = z
  .object({ segment: SegmentUpdateableFieldsRequestSchema })
  .nullable()

export type UpdateSegmentRequest = z.infer<typeof UpdateSegmentRequestSchema>

export const UpdateSegmentResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    segment: SegmentSchema.exactOptional(),
  })
  .nullable()

export type UpdateSegmentResponse = z.infer<typeof UpdateSegmentResponseSchema>

export const UpdateUserPartialRequestSchema = z
  .object({
    id: z.string().meta({ description: 'User ID to update' }),
    set: z.record(z.string(), z.any()),
    unset: z.array(z.string()),
  })
  .nullable()

export type UpdateUserPartialRequest = z.infer<typeof UpdateUserPartialRequestSchema>

export const UpdateUsersRequestSchema = z
  .object({
    users: z
      .record(z.string(), UserObjectRequestSchema)
      .meta({ description: 'Object containing users' }),
  })
  .nullable()

export type UpdateUsersRequest = z.infer<typeof UpdateUsersRequestSchema>

export const UpdateUsersResponseSchema = z
  .object({
    duration: z.string(),
    users: z.record(z.string(), UserObjectSchema).meta({ description: 'Object containing users' }),
  })
  .nullable()

export type UpdateUsersResponse = z.infer<typeof UpdateUsersResponseSchema>

export const UpsertPushProviderRequestSchema = z
  .object({ push_provider: PushProviderRequestSchema.exactOptional() })
  .nullable()

export type UpsertPushProviderRequest = z.infer<typeof UpsertPushProviderRequestSchema>

export const UpsertPushProviderResponseSchema = z
  .object({
    duration: z.string().meta({ description: 'Duration of the request in human-readable format' }),
    push_provider: PushProviderSchema,
  })
  .nullable()

export type UpsertPushProviderResponse = z.infer<typeof UpsertPushProviderResponseSchema>

export const UserBannedEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    created_by: UserObjectSchema,
    expiration: z.iso.datetime({ offset: true }).exactOptional(),
    reason: z.string().exactOptional(),
    shadow: z.boolean(),
    team: z.string().exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type UserBannedEvent = z.infer<typeof UserBannedEventSchema>

export const UserDeactivatedEventSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    created_by: UserObjectSchema,
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type UserDeactivatedEvent = z.infer<typeof UserDeactivatedEventSchema>

export const UserDeletedEventSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    delete_conversation_channels: z.boolean(),
    hard_delete: z.boolean(),
    mark_messages_deleted: z.boolean(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type UserDeletedEvent = z.infer<typeof UserDeletedEventSchema>

export const UserFlaggedEventSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    target_user: z.string().exactOptional(),
    target_users: z.array(z.string()).exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type UserFlaggedEvent = z.infer<typeof UserFlaggedEventSchema>

export const UserMutedEventSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    target_user: z.string().exactOptional(),
    target_users: z.array(z.string()).exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type UserMutedEvent = z.infer<typeof UserMutedEventSchema>

export const UserPresenceChangedEventSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type UserPresenceChangedEvent = z.infer<typeof UserPresenceChangedEventSchema>

export const UserReactivatedEventSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type UserReactivatedEvent = z.infer<typeof UserReactivatedEventSchema>

export const UserResponseSchema = z
  .looseObject({
    ban_expires: z.iso.datetime({ offset: true }).exactOptional(),
    banned: z.boolean(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    deactivated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    id: z.string(),
    invisible: z.boolean().exactOptional(),
    language: z.string().exactOptional(),
    last_active: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    online: z.boolean().meta({ readOnly: true }),
    push_notifications: PushNotificationSettingsSchema.exactOptional(),
    revoke_tokens_issued_before: z.iso.datetime({ offset: true }).exactOptional(),
    role: z.string(),
    shadow_banned: z.boolean().meta({ description: 'Whether user is shadow banned or not' }),
    teams: z.array(z.string()).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .nullable()

export type UserResponse = z.infer<typeof UserResponseSchema>

export const UserUnbannedEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    shadow: z.boolean(),
    team: z.string().exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type UserUnbannedEvent = z.infer<typeof UserUnbannedEventSchema>

export const UserUnmutedEventSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    target_user: z.string().exactOptional(),
    target_users: z.array(z.string()).exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type UserUnmutedEvent = z.infer<typeof UserUnmutedEventSchema>

export const UserUnreadReminderEventSchema = z.object({
  channels: z.record(z.string(), ChannelMessagesSchema),
  created_at: z.iso.datetime({ offset: true }),
  type: z.string(),
  user: UserObjectSchema.exactOptional(),
})

export type UserUnreadReminderEvent = z.infer<typeof UserUnreadReminderEventSchema>

export const UserUpdatedEventSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
  })
  .nullable()

export type UserUpdatedEvent = z.infer<typeof UserUpdatedEventSchema>

export const UserWatchingStartEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    team: z.string().exactOptional(),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
    watcher_count: z.number(),
  })
  .nullable()

export type UserWatchingStartEvent = z.infer<typeof UserWatchingStartEventSchema>

export const UserWatchingStopEventSchema = z
  .object({
    channel_id: z.string(),
    channel_type: z.string(),
    cid: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    type: z.string(),
    user: UserObjectSchema.exactOptional(),
    watcher_count: z.number(),
  })
  .nullable()

export type UserWatchingStopEvent = z.infer<typeof UserWatchingStopEventSchema>

export const UsersResponseSchema = z
  .object({
    duration: z.string(),
    users: z.array(UserResponseSchema).meta({ description: 'List of found users' }),
  })
  .nullable()

export type UsersResponse = z.infer<typeof UsersResponseSchema>

export const JWTSecurityScheme = {
  description:
    'JWT should be always provided when stream-auth-type=jwt.\n\nUsing JWT auth request could be authenticated as user or as server-side.\n\nWhen using user authentication permission checking is going to be applied to requests based on the user that is\nperforming a request.\n\nThe `authorization` header should be a JWT string signed using the secret attached to the API key used to perform\nrequests.\n\n**WARNING** all client-side official SDK do not ship with token generation; this is to make sure that the API secret is not\nshared with an untrusted party such as a browser or a iOS/Android application. Tokens **must** be generated server-side.\nIf you wish, you can configure your application to ignore authentication (see `disable_auth_check`)\nThe JWT string must include only the user_id claim and can include any built-in JWT claim such as iat, exp as well.\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const ApiKeySecurityScheme = {
  description: 'Application API key should be always set in order to authenticate the request.',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
export const StreamAuthTypeSecurityScheme = {
  description:
    'Stream-Auth-Type should be always set in order to authenticate the request. Possible\nvalues: `jwt` or `anonymous`.\n\n`jwt` allows you to authenticate as a user. With this auth type you should also provide valid JWT in Authorization\nheader.\n\n`anonymous` allows you to authenticate as anonymous user. Please note that most advanced features are not available\nto anonymous users.',
  in: 'header',
  name: 'Stream-Auth-Type',
  type: 'apiKey',
}

export const getAppHandler = defineHandler({ response: GetApplicationResponseSchema })

export const patchAppHandler = defineHandler({
  json: UpdateAppRequestSchema,
  response: ResponseSchema,
})

export const getBlocklistsHandler = defineHandler({ response: ListBlockListResponseSchema })

export const postBlocklistsHandler = defineHandler({
  json: CreateBlockListRequestSchema,
  response: ResponseSchema,
})

export const getBlocklistsNameHandler = defineHandler({ response: GetBlockListResponseSchema })

export const putBlocklistsNameHandler = defineHandler({
  json: UpdateBlockListRequestSchema,
  response: ResponseSchema,
})

export const deleteBlocklistsNameHandler = defineHandler({ response: ResponseSchema })

export const postCallsIndexHandler = defineHandler({
  json: GetCallTokenRequestSchema,
  response: GetCallTokenResponseSchema,
})

export const postCallsCallIdHandler = defineHandler({
  json: GetCallTokenRequestSchema,
  response: GetCallTokenResponseSchema,
})

export const getCampaignsHandler = defineHandler({ response: QueryCampaignsResponseSchema })

export const postCampaignsHandler = defineHandler({
  json: CreateCampaignRequestSchema,
  response: CreateCampaignResponseSchema,
})

export const putCampaignsIdHandler = defineHandler({
  json: UpdateCampaignRequestSchema,
  response: UpdateCampaignResponseSchema,
})

export const deleteCampaignsIdHandler = defineHandler({ response: DeleteCampaignResponseSchema })

export const patchCampaignsIdResumeHandler = defineHandler({
  response: ResumeCampaignResponseSchema,
})

export const patchCampaignsIdScheduleHandler = defineHandler({
  json: ScheduleCampaignRequestSchema,
  response: ScheduleCampaignResponseSchema,
})

export const patchCampaignsIdStopHandler = defineHandler({ response: StopCampaignResponseSchema })

export const postCampaignsIdTestHandler = defineHandler({
  json: TestCampaignRequestSchema,
  response: TestCampaignResponseSchema,
})

export const postChannelsHandler = defineHandler({
  json: QueryChannelsRequestSchema,
  response: ChannelsResponseSchema,
})

export const postChannelsDeleteHandler = defineHandler({
  json: DeleteChannelsRequestSchema,
  response: DeleteChannelsResponseSchema,
})

export const postChannelsReadHandler = defineHandler({
  json: MarkChannelsReadRequestSchema,
  response: MarkReadResponseSchema,
})

export const postChannelsTypeQueryHandler = defineHandler({
  json: ChannelGetOrCreateRequestSchema,
  response: ChannelStateResponseSchema,
})

export const postChannelsTypeIdHandler = defineHandler({
  json: UpdateChannelRequestSchema,
  response: UpdateChannelResponseSchema,
})

export const deleteChannelsTypeIdHandler = defineHandler({ response: DeleteChannelResponseSchema })

export const patchChannelsTypeIdHandler = defineHandler({
  json: UpdateChannelPartialRequestSchema,
  response: UpdateChannelPartialResponseSchema,
})

export const postChannelsTypeIdCallHandler = defineHandler({
  json: CreateCallRequestSchema,
  response: CreateCallResponseSchema,
})

export const postChannelsTypeIdEventHandler = defineHandler({
  json: SendEventRequestSchema,
  response: EventResponseSchema,
})

export const postChannelsTypeIdFileHandler = defineHandler({
  form: z.preprocess(
    (val) => (val === 'null' ? null : val),
    z
      .object({
        file: z.string().meta({ description: 'file field' }).exactOptional(),
        user: OnlyUserIDRequestSchema.meta({
          description: 'user for the request **server side only**',
        }).exactOptional(),
      })
      .nullable(),
  ),
  response: FileUploadResponseSchema,
})

export const deleteChannelsTypeIdFileHandler = defineHandler({
  param: z.object({ type: z.string(), id: z.string() }),
  response: FileDeleteResponseSchema,
})

export const postChannelsTypeIdHideHandler = defineHandler({
  json: HideChannelRequestSchema,
  response: HideChannelResponseSchema,
})

export const postChannelsTypeIdImageHandler = defineHandler({
  form: z.preprocess(
    (val) => (val === 'null' ? null : val),
    z
      .object({
        file: z.string().exactOptional(),
        upload_sizes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                crop: z
                  .enum(['top', 'bottom', 'left', 'right', 'center'])
                  .meta({ description: 'Crop mode' })
                  .exactOptional(),
                height: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Target image height' })
                  .exactOptional(),
                resize: z
                  .enum(['clip', 'crop', 'scale', 'fill'])
                  .meta({ description: 'Resize method' })
                  .exactOptional(),
                width: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Target image width' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'field with JSON-encoded array of image size configurations' })
          .exactOptional(),
        user: OnlyUserIDRequestSchema.exactOptional(),
      })
      .nullable(),
  ),
  response: ImageUploadResponseSchema,
})

export const deleteChannelsTypeIdImageHandler = defineHandler({
  param: z.object({ type: z.string(), id: z.string() }),
  response: FileDeleteResponseSchema,
})

export const postChannelsTypeIdMessageHandler = defineHandler({
  json: SendMessageRequestSchema,
  response: MessageWithPendingMetadataResponseSchema,
})

export const getChannelsTypeIdMessagesHandler = defineHandler({
  response: GetManyMessagesResponseSchema,
})

export const postChannelsTypeIdQueryHandler = defineHandler({
  json: ChannelGetOrCreateRequestSchema,
  response: ChannelStateResponseSchema,
})

export const postChannelsTypeIdReadHandler = defineHandler({
  json: MarkReadRequestSchema,
  response: MarkReadResponseSchema,
})

export const postChannelsTypeIdShowHandler = defineHandler({
  json: ShowChannelRequestSchema,
  response: ShowChannelResponseSchema,
})

export const postChannelsTypeIdStopWatchingHandler = defineHandler({
  json: ChannelStopWatchingRequestSchema,
  response: StopWatchingResponseSchema,
})

export const postChannelsTypeIdTruncateHandler = defineHandler({
  json: TruncateChannelRequestSchema,
  response: TruncateChannelResponseSchema,
})

export const postChannelsTypeIdUnreadHandler = defineHandler({
  json: MarkUnreadRequestSchema,
  response: ResponseSchema,
})

export const getChanneltypesHandler = defineHandler({ response: ListChannelTypesResponseSchema })

export const postChanneltypesHandler = defineHandler({
  json: CreateChannelTypeRequestSchema,
  response: CreateChannelTypeResponseSchema,
})

export const getChanneltypesNameHandler = defineHandler({ response: ResponseSchema })

export const putChanneltypesNameHandler = defineHandler({
  json: UpdateChannelTypeRequestSchema,
  response: UpdateChannelTypeResponseSchema,
})

export const deleteChanneltypesNameHandler = defineHandler({ response: ResponseSchema })

export const postCheckPushHandler = defineHandler({
  json: CheckPushRequestSchema,
  response: CheckPushResponseSchema,
})

export const postCheckSqsHandler = defineHandler({
  json: CheckSQSRequestSchema,
  response: CheckSQSResponseSchema,
})

export const getCommandsHandler = defineHandler({ response: ListCommandsResponseSchema })

export const postCommandsHandler = defineHandler({
  json: CreateCommandRequestSchema,
  response: CreateCommandResponseSchema,
})

export const getCommandsNameHandler = defineHandler({ response: GetCommandResponseSchema })

export const putCommandsNameHandler = defineHandler({
  json: UpdateCommandRequestSchema,
  response: UpdateCommandResponseSchema,
})

export const deleteCommandsNameHandler = defineHandler({ response: DeleteCommandResponseSchema })

export const getConnectHandler = defineHandler({})

export const getDevicesHandler = defineHandler({ response: ListDevicesResponseSchema })

export const postDevicesHandler = defineHandler({
  json: CreateDeviceRequestSchema,
  response: ResponseSchema,
})

export const deleteDevicesHandler = defineHandler({ response: ResponseSchema })

export const postExportUsersHandler = defineHandler({
  json: ExportUsersRequestSchema,
  response: ExportUsersResponseSchema,
})

export const postExportChannelsHandler = defineHandler({
  json: ExportChannelsRequestSchema,
  response: ExportChannelsResponseSchema,
})

export const getExportChannelsIdHandler = defineHandler({
  response: GetExportChannelsStatusResponseSchema,
})

export const postGuestHandler = defineHandler({
  json: GuestRequestSchema,
  response: GuestResponseSchema,
})

export const postImportUrlsHandler = defineHandler({
  json: CreateImportURLRequestSchema,
  response: CreateImportURLResponseSchema,
})

export const getImportsHandler = defineHandler({ response: ListImportsResponseSchema })

export const postImportsHandler = defineHandler({
  json: CreateImportRequestSchema,
  response: CreateImportResponseSchema,
})

export const getImportsIdHandler = defineHandler({ response: GetImportResponseSchema })

export const getLongpollHandler = defineHandler({})

export const getMembersHandler = defineHandler({ response: MembersResponseSchema })

export const getMessagesIdHandler = defineHandler({
  response: MessageWithPendingMetadataResponseSchema,
})

export const putMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateMessagePartialRequestSchema,
  response: MessageResponseSchema,
})

export const postMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateMessageRequestSchema,
  response: MessageResponseSchema,
})

export const deleteMessagesIdHandler = defineHandler({ response: MessageResponseSchema })

export const postMessagesIdActionHandler = defineHandler({
  json: MessageActionRequestSchema,
  response: MessageResponseSchema,
})

export const postMessagesIdCommitHandler = defineHandler({ response: MessageResponseSchema })

export const postMessagesIdReactionHandler = defineHandler({
  json: SendReactionRequestSchema,
  response: ReactionResponseSchema,
})

export const deleteMessagesIdReactionTypeHandler = defineHandler({
  response: ReactionRemovalResponseSchema,
})

export const getMessagesIdReactionsHandler = defineHandler({ response: GetReactionsResponseSchema })

export const postMessagesIdTranslateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: TranslateMessageRequestSchema,
  response: MessageResponseSchema,
})

export const getMessagesParentIdRepliesHandler = defineHandler({
  response: GetRepliesResponseSchema,
})

export const postModerationBanHandler = defineHandler({
  json: BanRequestSchema,
  response: ResponseSchema,
})

export const deleteModerationBanHandler = defineHandler({ response: ResponseSchema })

export const postModerationFlagHandler = defineHandler({
  json: FlagRequestSchema,
  response: FlagResponseSchema,
})

export const getModerationFlagsMessageHandler = defineHandler({
  response: QueryMessageFlagsResponseSchema,
})

export const postModerationMuteHandler = defineHandler({
  json: MuteUserRequestSchema,
  response: MuteUserResponseSchema,
})

export const postModerationMuteChannelHandler = defineHandler({
  json: MuteChannelRequestSchema,
  response: MuteChannelResponseSchema,
})

export const postModerationUnflagHandler = defineHandler({
  json: FlagRequestSchema,
  response: FlagResponseSchema,
})

export const postModerationUnmuteHandler = defineHandler({
  json: UnmuteUserRequestSchema,
  response: UnmuteResponseSchema,
})

export const postModerationUnmuteChannelHandler = defineHandler({
  json: UnmuteChannelRequestSchema,
  response: UnmuteResponseSchema,
})

export const getOgHandler = defineHandler({ response: GetOGResponseSchema })

export const getPermissionsHandler = defineHandler({ response: ListPermissionsResponseSchema })

export const getPermissionsIdHandler = defineHandler({
  response: GetCustomPermissionResponseSchema,
})

export const getPushProvidersHandler = defineHandler({ response: ListPushProvidersResponseSchema })

export const postPushProvidersHandler = defineHandler({
  json: UpsertPushProviderRequestSchema,
  response: UpsertPushProviderResponseSchema,
})

export const deletePushProvidersTypeNameHandler = defineHandler({ response: ResponseSchema })

export const getQueryBannedUsersHandler = defineHandler({
  response: QueryBannedUsersResponseSchema,
})

export const getRateLimitsHandler = defineHandler({ response: GetRateLimitsResponseSchema })

export const getRecipientsHandler = defineHandler({ response: QueryRecipientsResponseSchema })

export const getRolesHandler = defineHandler({ response: ListRolesResponseSchema })

export const postRolesHandler = defineHandler({
  json: CreateRoleRequestSchema,
  response: CreateRoleResponseSchema,
})

export const deleteRolesNameHandler = defineHandler({ response: ResponseSchema })

export const getSearchHandler = defineHandler({ response: SearchResponseSchema })

export const getSegmentsHandler = defineHandler({ response: QuerySegmentsResponseSchema })

export const postSegmentsHandler = defineHandler({
  json: CreateSegmentRequestSchema,
  response: CreateSegmentResponseSchema,
})

export const putSegmentsIdHandler = defineHandler({
  json: UpdateSegmentRequestSchema,
  response: UpdateSegmentResponseSchema,
})

export const deleteSegmentsIdHandler = defineHandler({ response: DeleteSegmentResponseSchema })

export const postSyncHandler = defineHandler({
  json: SyncRequestSchema,
  response: SyncResponseSchema,
})

export const getTasksIdHandler = defineHandler({ response: GetTaskResponseSchema })

export const getUsersHandler = defineHandler({ response: UsersResponseSchema })

export const postUsersHandler = defineHandler({
  json: UpdateUsersRequestSchema,
  response: UpdateUsersResponseSchema,
})

export const patchUsersHandler = defineHandler({
  json: UpdateUserPartialRequestSchema,
  response: UpdateUsersResponseSchema,
})

export const postUsersDeactivateHandler = defineHandler({
  json: DeactivateUsersRequestSchema,
  response: DeactivateUsersResponseSchema,
})

export const postUsersDeleteHandler = defineHandler({
  json: DeleteUsersRequestSchema,
  response: DeleteUsersResponseSchema,
})

export const postUsersReactivateHandler = defineHandler({
  json: ReactivateUsersRequestSchema,
  response: ReactivateUsersResponseSchema,
})

export const postUsersRestoreHandler = defineHandler({
  json: RestoreUsersRequestSchema,
  response: ResponseSchema,
})

export const deleteUsersUserIdHandler = defineHandler({ response: DeleteUserResponseSchema })

export const postUsersUserIdDeactivateHandler = defineHandler({
  json: DeactivateUserRequestSchema,
  response: DeactivateUserResponseSchema,
})

export const postUsersUserIdEventHandler = defineHandler({
  json: SendUserCustomEventRequestSchema,
  response: ResponseSchema,
})

export const getUsersUserIdExportHandler = defineHandler({ response: ExportUserResponseSchema })

export const postUsersUserIdReactivateHandler = defineHandler({
  json: ReactivateUserRequestSchema,
  response: ReactivateUserResponseSchema,
})
