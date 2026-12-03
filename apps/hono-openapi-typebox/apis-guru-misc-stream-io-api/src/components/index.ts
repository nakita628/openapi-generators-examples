import { Type, type Static } from 'typebox'

export const APIErrorSchema = Type.Union([
  Type.Object(
    {
      StatusCode: Type.Number({ description: 'Response HTTP status code' }),
      code: Type.Number({ description: 'API error code' }),
      details: Type.Array(Type.Number(), { description: 'Additional error-specific information' }),
      duration: Type.String({ description: 'Request duration' }),
      exception_fields: Type.Optional(
        Type.Record(Type.String(), Type.String(), { description: 'Additional error info' }),
      ),
      message: Type.String({ description: 'Message describing an error' }),
      more_info: Type.String({ description: 'URL with additional information' }),
    },
    { ref: 'APIError' },
  ),
  Type.Null(),
])

export type APIError = Static<typeof APIErrorSchema>

export const APNConfigFieldsSchema = Type.Object(
  {
    auth_key: Type.Optional(Type.String()),
    auth_type: Type.Optional(Type.String()),
    bundle_id: Type.Optional(Type.String()),
    development: Type.Boolean(),
    enabled: Type.Boolean(),
    host: Type.Optional(Type.String()),
    key_id: Type.Optional(Type.String()),
    notification_template: Type.String(),
    p12_cert: Type.Optional(Type.String()),
    team_id: Type.Optional(Type.String()),
  },
  { ref: 'APNConfigFields' },
)

export type APNConfigFields = Static<typeof APNConfigFieldsSchema>

export const APNConfigRequestSchema = Type.Object(
  {
    Disabled: Type.Optional(Type.Boolean({ writeOnly: true })),
    auth_key: Type.Optional(Type.String()),
    auth_type: Type.Optional(Type.Union([Type.Literal('certificate'), Type.Literal('token')])),
    bundle_id: Type.Optional(Type.String()),
    development: Type.Optional(Type.Boolean()),
    host: Type.Optional(Type.String()),
    key_id: Type.Optional(Type.String()),
    notification_template: Type.Optional(Type.String()),
    p12_cert: Type.Optional(Type.String()),
    team_id: Type.Optional(Type.String()),
  },
  { ref: 'APNConfigRequest' },
)

export type APNConfigRequest = Static<typeof APNConfigRequestSchema>

export const ActionSchema = Type.Union([
  Type.Object(
    {
      name: Type.String(),
      style: Type.Optional(Type.String()),
      text: Type.String(),
      type: Type.String(),
      value: Type.Optional(Type.String()),
    },
    { ref: 'Action' },
  ),
  Type.Null(),
])

export type Action = Static<typeof ActionSchema>

export const ActionRequestSchema = Type.Union([
  Type.Object(
    {
      name: Type.Optional(Type.String()),
      style: Type.Optional(Type.String()),
      text: Type.Optional(Type.String()),
      type: Type.Optional(Type.String()),
      value: Type.Optional(Type.String()),
    },
    { ref: 'ActionRequest' },
  ),
  Type.Null(),
])

export type ActionRequest = Static<typeof ActionRequestSchema>

export const AgoraCallSchema = Type.Object({ channel: Type.String() }, { ref: 'AgoraCall' })

export type AgoraCall = Static<typeof AgoraCallSchema>

export const AnyEventSchema = Type.Union([
  Type.Object(
    { created_at: Type.String({ format: 'date-time' }), type: Type.String() },
    { ref: 'AnyEvent' },
  ),
  Type.Null(),
])

export type AnyEvent = Static<typeof AnyEventSchema>

export const ConfigSchema = Type.Object(
  {
    app_certificate: Type.String(),
    app_id: Type.String(),
    default_role: Type.Optional(
      Type.Union([
        Type.Literal('attendee'),
        Type.Literal('publisher'),
        Type.Literal('subscriber'),
        Type.Literal('admin'),
      ]),
    ),
    role_map: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'Config' },
)

export type Config = Static<typeof ConfigSchema>

export const LabelThresholdsSchema = Type.Object(
  {
    block: Type.Optional(
      Type.Number({ minimum: 0, maximum: 1, description: 'Threshold for automatic message block' }),
    ),
    flag: Type.Optional(
      Type.Number({ minimum: 0, maximum: 1, description: 'Threshold for automatic message flag' }),
    ),
  },
  { ref: 'LabelThresholds' },
)

export type LabelThresholds = Static<typeof LabelThresholdsSchema>

export const ThresholdsSchema = Type.Object(
  {
    explicit: Type.Optional(LabelThresholdsSchema),
    spam: Type.Optional(LabelThresholdsSchema),
    toxic: Type.Optional(LabelThresholdsSchema),
  },
  { ref: 'Thresholds', description: 'Sets thresholds for AI moderation' },
)

export type Thresholds = Static<typeof ThresholdsSchema>

export const ChannelConfigSchema = Type.Object(
  {
    automod: Type.Union([Type.Literal('disabled'), Type.Literal('simple'), Type.Literal('AI')]),
    automod_behavior: Type.Union([Type.Literal('flag'), Type.Literal('block')]),
    automod_thresholds: Type.Optional(ThresholdsSchema),
    blocklist: Type.Optional(Type.String()),
    blocklist_behavior: Type.Optional(Type.Union([Type.Literal('flag'), Type.Literal('block')])),
    commands: Type.Array(Type.String(), { description: 'List of commands that channel supports' }),
    connect_events: Type.Boolean(),
    created_at: Type.String({ format: 'date-time' }),
    custom_events: Type.Boolean(),
    max_message_length: Type.Number({ maximum: 20000 }),
    message_retention: Type.String(),
    mutes: Type.Boolean(),
    name: Type.String(),
    push_notifications: Type.Boolean(),
    quotes: Type.Boolean(),
    reactions: Type.Boolean(),
    read_events: Type.Boolean(),
    reminders: Type.Boolean(),
    replies: Type.Boolean(),
    search: Type.Boolean(),
    typing_events: Type.Boolean(),
    updated_at: Type.String({ format: 'date-time' }),
    uploads: Type.Boolean(),
    url_enrichment: Type.Boolean(),
  },
  { ref: 'ChannelConfig' },
)

export type ChannelConfig = Static<typeof ChannelConfigSchema>

export const FileUploadConfigSchema = Type.Object(
  {
    allowed_file_extensions: Type.Array(Type.String()),
    allowed_mime_types: Type.Array(Type.String()),
    blocked_file_extensions: Type.Array(Type.String()),
    blocked_mime_types: Type.Array(Type.String()),
  },
  { ref: 'FileUploadConfig' },
)

export type FileUploadConfig = Static<typeof FileUploadConfigSchema>

export const PolicySchema = Type.Object(
  {
    action: Type.Number(),
    created_at: Type.String({ format: 'date-time' }),
    name: Type.String(),
    owner: Type.Boolean(),
    priority: Type.Number(),
    resources: Type.Array(Type.String()),
    roles: Type.Array(Type.String()),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Policy' },
)

export type Policy = Static<typeof PolicySchema>

export const FirebaseConfigFieldsSchema = Type.Object(
  {
    apn_template: Type.String(),
    credentials_json: Type.Optional(Type.String()),
    data_template: Type.String(),
    enabled: Type.Boolean(),
    notification_template: Type.String(),
    server_key: Type.Optional(Type.String()),
  },
  { ref: 'FirebaseConfigFields' },
)

export type FirebaseConfigFields = Static<typeof FirebaseConfigFieldsSchema>

export const HuaweiConfigFieldsSchema = Type.Object(
  {
    enabled: Type.Boolean(),
    id: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
  },
  { ref: 'HuaweiConfigFields' },
)

export type HuaweiConfigFields = Static<typeof HuaweiConfigFieldsSchema>

export const PushProviderSchema = Type.Union([
  Type.Object(
    {
      apn_auth_key: Type.Optional(Type.String()),
      apn_auth_type: Type.Optional(Type.String()),
      apn_development: Type.Optional(Type.Boolean()),
      apn_host: Type.Optional(Type.String()),
      apn_key_id: Type.Optional(Type.String()),
      apn_notification_template: Type.Optional(Type.String()),
      apn_p12_cert: Type.Optional(Type.String()),
      apn_team_id: Type.Optional(Type.String()),
      apn_topic: Type.Optional(Type.String()),
      created_at: Type.String({ format: 'date-time' }),
      description: Type.Optional(Type.String({ maxLength: 128 })),
      disabled_at: Type.Optional(Type.String({ format: 'date-time' })),
      disabled_reason: Type.Optional(Type.String({ maxLength: 255 })),
      firebase_apn_template: Type.Optional(Type.String()),
      firebase_credentials: Type.Optional(Type.String()),
      firebase_data_template: Type.Optional(Type.String()),
      firebase_notification_template: Type.Optional(Type.String()),
      firebase_server_key: Type.Optional(Type.String()),
      huawei_app_id: Type.Optional(Type.String()),
      huawei_app_secret: Type.Optional(Type.String()),
      name: Type.String({ minLength: 1, maxLength: 36 }),
      type: Type.Number(),
      updated_at: Type.String({ format: 'date-time' }),
      xiaomi_app_secret: Type.Optional(Type.String()),
      xiaomi_package_name: Type.Optional(Type.String()),
    },
    { ref: 'PushProvider' },
  ),
  Type.Null(),
])

export type PushProvider = Static<typeof PushProviderSchema>

export const XiaomiConfigFieldsSchema = Type.Object(
  {
    enabled: Type.Boolean(),
    package_name: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
  },
  { ref: 'XiaomiConfigFields' },
)

export type XiaomiConfigFields = Static<typeof XiaomiConfigFieldsSchema>

export const PushNotificationFieldsSchema = Type.Object(
  {
    apn: APNConfigFieldsSchema,
    firebase: FirebaseConfigFieldsSchema,
    huawei: HuaweiConfigFieldsSchema,
    offline_only: Type.Boolean(),
    providers: Type.Optional(Type.Array(PushProviderSchema)),
    version: Type.String(),
    xiaomi: XiaomiConfigFieldsSchema,
  },
  { ref: 'PushNotificationFields' },
)

export type PushNotificationFields = Static<typeof PushNotificationFieldsSchema>

export const AppSchema = Type.Object(
  {
    agora_options: Type.Optional(ConfigSchema),
    async_url_enrich_enabled: Type.Boolean(),
    auto_translation_enabled: Type.Optional(Type.Boolean()),
    before_message_send_hook_url: Type.Optional(Type.String()),
    campaign_enabled: Type.Boolean(),
    cdn_expiration_seconds: Type.Number(),
    channel_configs: Type.Record(Type.String(), ChannelConfigSchema, {
      description: 'Object with channel configs',
    }),
    custom_action_handler_url: Type.String(),
    disable_auth_checks: Type.Boolean(),
    disable_permissions_checks: Type.Boolean(),
    enforce_unique_usernames: Type.String(),
    file_upload_config: FileUploadConfigSchema,
    grants: Type.Record(Type.String(), Type.Array(Type.String())),
    hms_options: Type.Optional(ConfigSchema),
    image_moderation_enabled: Type.Boolean(),
    image_moderation_labels: Type.Optional(Type.Array(Type.String())),
    image_upload_config: FileUploadConfigSchema,
    multi_tenant_enabled: Type.Boolean(),
    name: Type.String(),
    organization: Type.String(),
    permission_version: Type.String(),
    policies: Type.Record(Type.String(), Type.Array(PolicySchema)),
    push_notifications: PushNotificationFieldsSchema,
    reminders_interval: Type.Number(),
    revoke_tokens_issued_before: Type.Optional(Type.String({ format: 'date-time' })),
    search_backend: Type.Union(
      [Type.Literal('elasticsearch'), Type.Literal('postgres'), Type.Literal('disabled')],
      { description: 'Backend implementation used for search' },
    ),
    sqs_key: Type.String(),
    sqs_secret: Type.String(),
    sqs_url: Type.String(),
    suspended: Type.Boolean(),
    suspended_explanation: Type.String(),
    user_search_disallowed_roles: Type.Array(Type.String()),
    video_provider: Type.String(),
    webhook_events: Type.Array(Type.String()),
    webhook_url: Type.String(),
  },
  { ref: 'App' },
)

export type App = Static<typeof AppSchema>

export const AsyncModerationCallbackConfigRequestSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union([
        Type.Literal('CALLBACK_MODE_NONE'),
        Type.Literal('CALLBACK_MODE_REST'),
        Type.Literal('CALLBACK_MODE_TWIRP'),
      ]),
    ),
    server_url: Type.Optional(Type.String()),
  },
  { ref: 'AsyncModerationCallbackConfigRequest' },
)

export type AsyncModerationCallbackConfigRequest = Static<
  typeof AsyncModerationCallbackConfigRequestSchema
>

export const AsyncModerationConfigurationRequestSchema = Type.Object(
  {
    callback: Type.Optional(AsyncModerationCallbackConfigRequestSchema),
    timeout_ms: Type.Optional(Type.Number()),
  },
  { ref: 'AsyncModerationConfigurationRequest' },
)

export type AsyncModerationConfigurationRequest = Static<
  typeof AsyncModerationConfigurationRequestSchema
>

export const FieldSchema = Type.Union([
  Type.Object(
    { short: Type.Boolean(), title: Type.String(), value: Type.String() },
    { ref: 'Field' },
  ),
  Type.Null(),
])

export type Field = Static<typeof FieldSchema>

export const ImageDataSchema = Type.Object(
  {
    frames: Type.String(),
    height: Type.String(),
    size: Type.String(),
    url: Type.String(),
    width: Type.String(),
  },
  { ref: 'ImageData' },
)

export type ImageData = Static<typeof ImageDataSchema>

export const ImagesSchema = Type.Object(
  {
    fixed_height: ImageDataSchema,
    fixed_height_downsampled: ImageDataSchema,
    fixed_height_still: ImageDataSchema,
    fixed_width: ImageDataSchema,
    fixed_width_downsampled: ImageDataSchema,
    fixed_width_still: ImageDataSchema,
    original: ImageDataSchema,
  },
  { ref: 'Images' },
)

export type Images = Static<typeof ImagesSchema>

export const AttachmentSchema = Type.Union([
  Type.Object(
    {
      actions: Type.Optional(Type.Array(ActionSchema)),
      asset_url: Type.Optional(Type.String()),
      author_icon: Type.Optional(Type.String()),
      author_link: Type.Optional(Type.String()),
      author_name: Type.Optional(Type.String()),
      color: Type.Optional(Type.String()),
      fallback: Type.Optional(Type.String()),
      fields: Type.Optional(Type.Array(FieldSchema)),
      footer: Type.Optional(Type.String()),
      footer_icon: Type.Optional(Type.String()),
      giphy: Type.Optional(ImagesSchema),
      image_url: Type.Optional(Type.String()),
      og_scrape_url: Type.Optional(Type.String()),
      original_height: Type.Optional(Type.Number()),
      original_width: Type.Optional(Type.Number()),
      pretext: Type.Optional(Type.String()),
      text: Type.Optional(Type.String()),
      thumb_url: Type.Optional(Type.String()),
      title: Type.Optional(Type.String()),
      title_link: Type.Optional(Type.String()),
      type: Type.Optional(Type.String({ description: 'Attachment type (e.g. image, video, url)' })),
    },
    { ref: 'Attachment' },
  ),
  Type.Null(),
])

export type Attachment = Static<typeof AttachmentSchema>

export const FieldRequestSchema = Type.Union([
  Type.Object(
    {
      short: Type.Optional(Type.Boolean()),
      title: Type.Optional(Type.String()),
      value: Type.Optional(Type.String()),
    },
    { ref: 'FieldRequest' },
  ),
  Type.Null(),
])

export type FieldRequest = Static<typeof FieldRequestSchema>

export const ImageDataRequestSchema = Type.Object(
  {
    frames: Type.Optional(Type.String()),
    height: Type.Optional(Type.String()),
    size: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    width: Type.Optional(Type.String()),
  },
  { ref: 'ImageDataRequest' },
)

export type ImageDataRequest = Static<typeof ImageDataRequestSchema>

export const ImagesRequestSchema = Type.Object(
  {
    fixed_height: Type.Optional(ImageDataRequestSchema),
    fixed_height_downsampled: Type.Optional(ImageDataRequestSchema),
    fixed_height_still: Type.Optional(ImageDataRequestSchema),
    fixed_width: Type.Optional(ImageDataRequestSchema),
    fixed_width_downsampled: Type.Optional(ImageDataRequestSchema),
    fixed_width_still: Type.Optional(ImageDataRequestSchema),
    original: Type.Optional(ImageDataRequestSchema),
  },
  { ref: 'ImagesRequest' },
)

export type ImagesRequest = Static<typeof ImagesRequestSchema>

export const AttachmentRequestSchema = Type.Union([
  Type.Object(
    {
      actions: Type.Optional(Type.Array(ActionRequestSchema)),
      asset_url: Type.Optional(Type.String()),
      author_icon: Type.Optional(Type.String()),
      author_link: Type.Optional(Type.String()),
      author_name: Type.Optional(Type.String()),
      color: Type.Optional(Type.String()),
      fallback: Type.Optional(Type.String()),
      fields: Type.Optional(Type.Array(FieldRequestSchema)),
      footer: Type.Optional(Type.String()),
      footer_icon: Type.Optional(Type.String()),
      giphy: Type.Optional(ImagesRequestSchema),
      image_url: Type.Optional(Type.String()),
      og_scrape_url: Type.Optional(Type.String()),
      original_height: Type.Optional(Type.Number()),
      original_width: Type.Optional(Type.Number()),
      pretext: Type.Optional(Type.String()),
      text: Type.Optional(Type.String()),
      thumb_url: Type.Optional(Type.String()),
      title: Type.Optional(Type.String()),
      title_link: Type.Optional(Type.String()),
      type: Type.Optional(Type.String({ description: 'Attachment type (e.g. image, video, url)' })),
    },
    { ref: 'AttachmentRequest' },
  ),
  Type.Null(),
])

export type AttachmentRequest = Static<typeof AttachmentRequestSchema>

export const FlagMessageDetailsSchema = Type.Object(
  {
    pin_changed: Type.Optional(Type.Boolean()),
    should_enrich: Type.Optional(Type.Boolean()),
    skip_push: Type.Optional(Type.Boolean()),
    updated_by_id: Type.Optional(Type.String()),
  },
  { ref: 'FlagMessageDetails' },
)

export type FlagMessageDetails = Static<typeof FlagMessageDetailsSchema>

export const ModerationResponseSchema = Type.Object(
  { action: Type.String(), explicit: Type.Number(), spam: Type.Number(), toxic: Type.Number() },
  { ref: 'ModerationResponse' },
)

export type ModerationResponse = Static<typeof ModerationResponseSchema>

export const MessageModerationResultSchema = Type.Object(
  {
    action: Type.String(),
    ai_moderation_response: Type.Optional(ModerationResponseSchema),
    blocked_word: Type.Optional(Type.String()),
    blocklist_name: Type.Optional(Type.String()),
    created_at: Type.String({ format: 'date-time' }),
    message_id: Type.String(),
    moderated_by: Type.Optional(Type.String()),
    moderation_thresholds: Type.Optional(ThresholdsSchema),
    updated_at: Type.String({ format: 'date-time' }),
    user_bad_karma: Type.Boolean(),
    user_karma: Type.Number(),
  },
  { ref: 'MessageModerationResult' },
)

export type MessageModerationResult = Static<typeof MessageModerationResultSchema>

export const AutomodDetailsSchema = Type.Object(
  {
    action: Type.Optional(Type.String()),
    image_labels: Type.Optional(Type.Array(Type.String())),
    message_details: Type.Optional(FlagMessageDetailsSchema),
    original_message_type: Type.Optional(Type.String()),
    result: Type.Optional(MessageModerationResultSchema),
  },
  { ref: 'AutomodDetails' },
)

export type AutomodDetails = Static<typeof AutomodDetailsSchema>

export const PushNotificationSettingsRequestSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    disabled_until: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'PushNotificationSettingsRequest' },
)

export type PushNotificationSettingsRequest = Static<typeof PushNotificationSettingsRequestSchema>

export const UserObjectRequestSchema = Type.Object(
  {
    ban_expires: Type.Optional(
      Type.String({ format: 'date-time', description: 'Expiration date of the ban' }),
    ),
    banned: Type.Optional(Type.Boolean({ description: 'Whether a user is banned or not' })),
    id: Type.String({ description: 'Unique user identifier' }),
    invisible: Type.Optional(Type.Boolean()),
    language: Type.Optional(Type.String({ description: 'Preferred language of a user' })),
    push_notifications: Type.Optional(PushNotificationSettingsRequestSchema),
    revoke_tokens_issued_before: Type.Optional(
      Type.String({ format: 'date-time', description: 'Revocation date for tokens' }),
    ),
    role: Type.Optional(Type.String({ description: 'Determines the set of user permissions' })),
    teams: Type.Optional(
      Type.Array(Type.String(), { description: 'List of teams user is a part of' }),
    ),
  },
  { ref: 'UserObjectRequest', description: 'Represents chat user' },
)

export type UserObjectRequest = Static<typeof UserObjectRequestSchema>

export const BanRequestSchema = Type.Union([
  Type.Object(
    {
      banned_by: Type.Optional(UserObjectRequestSchema),
      banned_by_id: Type.Optional(Type.String({ description: 'User ID who issued a ban' })),
      id: Type.Optional(Type.String({ description: 'Channel ID to ban user in' })),
      ip_ban: Type.Optional(Type.Boolean({ description: 'Whether to perform IP ban or not' })),
      reason: Type.Optional(Type.String({ description: 'Ban reason' })),
      shadow: Type.Optional(Type.Boolean({ description: 'Whether to perform shadow ban or not' })),
      target_user_id: Type.String({ description: 'ID of user to ban' }),
      timeout: Type.Optional(
        Type.Number({
          description: 'Timeout of ban in minutes. User will be unbanned after this period of time',
        }),
      ),
      type: Type.Optional(Type.String({ description: 'Channel type to ban user in' })),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'BanRequest' },
  ),
  Type.Null(),
])

export type BanRequest = Static<typeof BanRequestSchema>

export const PushNotificationSettingsSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean()),
    disabled_until: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'PushNotificationSettings' },
)

export type PushNotificationSettings = Static<typeof PushNotificationSettingsSchema>

export const UserObjectSchema = Type.Object(
  {
    ban_expires: Type.Optional(
      Type.String({ format: 'date-time', description: 'Expiration date of the ban' }),
    ),
    banned: Type.Boolean({ description: 'Whether a user is banned or not' }),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date/time of creation', readOnly: true }),
    ),
    deactivated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of deactivation', readOnly: true }),
    ),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date/time of deletion', readOnly: true }),
    ),
    id: Type.String({ description: 'Unique user identifier' }),
    invisible: Type.Optional(Type.Boolean()),
    language: Type.Optional(Type.String({ description: 'Preferred language of a user' })),
    last_active: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of last activity', readOnly: true }),
    ),
    online: Type.Boolean({ description: 'Whether a user online or not', readOnly: true }),
    push_notifications: Type.Optional(PushNotificationSettingsSchema),
    revoke_tokens_issued_before: Type.Optional(
      Type.String({ format: 'date-time', description: 'Revocation date for tokens' }),
    ),
    role: Type.String({ description: 'Determines the set of user permissions' }),
    teams: Type.Optional(
      Type.Array(Type.String(), { description: 'List of teams user is a part of' }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date/time of the last update',
        readOnly: true,
      }),
    ),
  },
  { ref: 'UserObject', description: 'Represents chat user' },
)

export type UserObject = Static<typeof UserObjectSchema>

export const CommandSchema = Type.Union([
  Type.Object(
    {
      args: Type.String({ description: 'Arguments help text, shown in commands auto-completion' }),
      created_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of creation', readOnly: true }),
      ),
      description: Type.String({ description: 'Description, shown in commands auto-completion' }),
      name: Type.String({ description: 'Unique command name' }),
      set: Type.String({ description: 'Set name used for grouping commands' }),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'Date/time of the last update',
          readOnly: true,
        }),
      ),
    },
    { ref: 'Command', description: 'Represents custom chat command' },
  ),
  Type.Null(),
])

export type Command = Static<typeof CommandSchema>

export const ChannelConfigWithInfoSchema = Type.Object(
  {
    automod: Type.Union([Type.Literal('disabled'), Type.Literal('simple'), Type.Literal('AI')]),
    automod_behavior: Type.Union([Type.Literal('flag'), Type.Literal('block')]),
    automod_thresholds: Type.Optional(ThresholdsSchema),
    blocklist: Type.Optional(Type.String()),
    blocklist_behavior: Type.Optional(Type.Union([Type.Literal('flag'), Type.Literal('block')])),
    commands: Type.Array(CommandSchema),
    connect_events: Type.Boolean(),
    created_at: Type.String({ format: 'date-time' }),
    custom_events: Type.Boolean(),
    grants: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    max_message_length: Type.Number({ maximum: 20000 }),
    message_retention: Type.String(),
    mutes: Type.Boolean(),
    name: Type.String(),
    push_notifications: Type.Boolean(),
    quotes: Type.Boolean(),
    reactions: Type.Boolean(),
    read_events: Type.Boolean(),
    reminders: Type.Boolean(),
    replies: Type.Boolean(),
    search: Type.Boolean(),
    typing_events: Type.Boolean(),
    updated_at: Type.String({ format: 'date-time' }),
    uploads: Type.Boolean(),
    url_enrichment: Type.Boolean(),
  },
  { ref: 'ChannelConfigWithInfo' },
)

export type ChannelConfigWithInfo = Static<typeof ChannelConfigWithInfoSchema>

export const ChannelMemberSchema = Type.Union([
  Type.Object(
    {
      ban_expires: Type.Optional(
        Type.String({ format: 'date-time', description: 'Expiration date of the ban' }),
      ),
      banned: Type.Boolean({ description: 'Whether member is banned this channel or not' }),
      channel_role: Type.String({ description: 'Role of the member in the channel' }),
      created_at: Type.String({ format: 'date-time', description: 'Date/time of creation' }),
      deleted_at: Type.Optional(Type.String({ format: 'date-time' })),
      invite_accepted_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date when invite was accepted' }),
      ),
      invite_rejected_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date when invite was rejected' }),
      ),
      invited: Type.Optional(Type.Boolean({ description: 'Whether member was invited or not' })),
      is_moderator: Type.Optional(
        Type.Boolean({ description: 'Whether member is channel moderator or not' }),
      ),
      role: Type.Optional(
        Type.Union(
          [
            Type.Literal('member'),
            Type.Literal('moderator'),
            Type.Literal('admin'),
            Type.Literal('owner'),
          ],
          {
            description:
              'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
          },
        ),
      ),
      shadow_banned: Type.Boolean({
        description: 'Whether member is shadow banned in this channel or not',
      }),
      updated_at: Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
      user: Type.Optional(UserObjectSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'ChannelMember' },
  ),
  Type.Null(),
])

export type ChannelMember = Static<typeof ChannelMemberSchema>

export const ChannelResponseSchema = Type.Object(
  {
    auto_translation_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether auto translation is enabled or not' }),
    ),
    auto_translation_language: Type.Optional(
      Type.String({ description: 'Language to translate to when auto translation is active' }),
    ),
    cid: Type.String({ description: 'Channel CID (<type>:<id>)' }),
    config: Type.Optional(ChannelConfigWithInfoSchema),
    cooldown: Type.Optional(
      Type.Number({ description: 'Cooldown period after sending each message' }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date/time of creation' }),
    ),
    created_by: Type.Optional(UserObjectSchema),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date/time of deletion' }),
    ),
    disabled: Type.Boolean(),
    frozen: Type.Boolean({ description: 'Whether channel is frozen or not' }),
    hidden: Type.Optional(
      Type.Boolean({ description: 'Whether this channel is hidden by current user or not' }),
    ),
    hide_messages_before: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date since when the message history is accessible',
      }),
    ),
    id: Type.String({ description: 'Channel unique ID' }),
    last_message_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of the last message sent' }),
    ),
    member_count: Type.Optional(Type.Number({ description: 'Number of members in the channel' })),
    members: Type.Optional(
      Type.Array(ChannelMemberSchema, { description: 'List of channel members (max 100)' }),
    ),
    mute_expires_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of mute expiration' }),
    ),
    muted: Type.Optional(Type.Boolean({ description: 'Whether this channel is muted or not' })),
    own_capabilities: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of channel capabilities of authenticated user',
      }),
    ),
    team: Type.Optional(
      Type.String({ description: 'Team the channel belongs to (multi-tenant only)' }),
    ),
    truncated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date of the latest truncation of the channel',
      }),
    ),
    truncated_by: Type.Optional(UserObjectSchema),
    type: Type.String({ description: 'Type of the channel' }),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
    ),
  },
  { ref: 'ChannelResponse', description: 'Represents channel in chat' },
)

export type ChannelResponse = Static<typeof ChannelResponseSchema>

export const BanResponseSchema = Type.Union([
  Type.Object(
    {
      banned_by: Type.Optional(UserObjectSchema),
      channel: Type.Optional(ChannelResponseSchema),
      created_at: Type.String({ format: 'date-time' }),
      expires: Type.Optional(Type.String({ format: 'date-time' })),
      reason: Type.Optional(Type.String()),
      shadow: Type.Optional(Type.Boolean()),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'BanResponse' },
  ),
  Type.Null(),
])

export type BanResponse = Static<typeof BanResponseSchema>

export const BlockListSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date/time of creation' }),
    ),
    name: Type.String({ description: 'Block list name' }),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
    ),
    words: Type.Array(Type.String(), { description: 'List of words to block' }),
  },
  { ref: 'BlockList', description: 'Block list contains restricted words' },
)

export type BlockList = Static<typeof BlockListSchema>

export const HMSCallSchema = Type.Object(
  { room_id: Type.String(), room_name: Type.String() },
  { ref: 'HMSCall' },
)

export type HMSCall = Static<typeof HMSCallSchema>

export const CallSchema = Type.Object(
  {
    agora: Type.Optional(AgoraCallSchema),
    hms: Type.Optional(HMSCallSchema),
    id: Type.String(),
    provider: Type.String(),
    type: Type.String(),
  },
  { ref: 'Call' },
)

export type Call = Static<typeof CallSchema>

export const CampaignSchema = Type.Object(
  {
    attachments: Type.Array(AttachmentSchema),
    channel_type: Type.String({ maxLength: 64 }),
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_at: Type.String({ format: 'date-time' }),
    defaults: Type.Record(Type.String(), Type.String()),
    description: Type.String({ maxLength: 1024 }),
    details: Type.Optional(Type.String()),
    errored_messages: Type.Optional(Type.Number()),
    failed_at: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.String(),
    name: Type.String({ maxLength: 256 }),
    resumed_at: Type.Optional(Type.String({ format: 'date-time' })),
    scheduled_at: Type.Optional(Type.String({ format: 'date-time' })),
    scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
    segment_id: Type.String(),
    sender_id: Type.String(),
    sent_messages: Type.Optional(Type.Number()),
    status: Type.Optional(Type.String()),
    stopped_at: Type.Optional(Type.String({ format: 'date-time' })),
    task_id: Type.Optional(Type.String()),
    text: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Campaign' },
)

export type Campaign = Static<typeof CampaignSchema>

export const CampaignDataRequestSchema = Type.Object(
  {
    attachments: Type.Optional(Type.Array(AttachmentRequestSchema)),
    channel_type: Type.Optional(Type.String({ maxLength: 64 })),
    defaults: Type.Optional(Type.Record(Type.String(), Type.String())),
    description: Type.Optional(Type.String({ maxLength: 1024 })),
    name: Type.String({ maxLength: 256 }),
    segment_id: Type.String(),
    sender_id: Type.String(),
    text: Type.String(),
  },
  { ref: 'CampaignDataRequest' },
)

export type CampaignDataRequest = Static<typeof CampaignDataRequestSchema>

export const CampaignSortFieldSchema = Type.Object(
  { field: Type.String(), value: Type.Any() },
  { ref: 'CampaignSortField' },
)

export type CampaignSortField = Static<typeof CampaignSortFieldSchema>

export const CampaignSortSchema = Type.Object(
  {
    direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
    fields: Type.Array(CampaignSortFieldSchema),
  },
  { ref: 'CampaignSort' },
)

export type CampaignSort = Static<typeof CampaignSortSchema>

export const CampaignUpdateableFieldsRequestSchema = Type.Object(
  {
    attachments: Type.Optional(Type.Array(AttachmentRequestSchema)),
    channel_type: Type.Optional(Type.String({ maxLength: 64 })),
    defaults: Type.Optional(Type.Record(Type.String(), Type.String())),
    description: Type.Optional(Type.String({ maxLength: 1024 })),
    name: Type.Optional(Type.String({ maxLength: 256 })),
    segment_id: Type.Optional(Type.String()),
    sender_id: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
  },
  { ref: 'CampaignUpdateableFieldsRequest' },
)

export type CampaignUpdateableFieldsRequest = Static<typeof CampaignUpdateableFieldsRequestSchema>

export const ChannelSchema = Type.Object(
  {
    auto_translation_enabled: Type.Optional(Type.Boolean()),
    auto_translation_language: Type.String(),
    cid: Type.String(),
    config: Type.Optional(ChannelConfigSchema),
    config_overrides: Type.Optional(ChannelConfigSchema),
    cooldown: Type.Optional(Type.Number()),
    created_at: Type.String({ format: 'date-time' }),
    created_by: Type.Optional(UserObjectSchema),
    deleted_at: Type.Optional(Type.String({ format: 'date-time' })),
    disabled: Type.Boolean(),
    frozen: Type.Boolean(),
    id: Type.String(),
    invites: Type.Optional(Type.Array(ChannelMemberSchema)),
    last_message_at: Type.Optional(Type.String({ format: 'date-time' })),
    member_count: Type.Optional(Type.Number()),
    members: Type.Optional(Type.Array(ChannelMemberSchema)),
    team: Type.Optional(Type.String()),
    truncated_by: Type.Optional(UserObjectSchema),
    type: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Channel' },
)

export type Channel = Static<typeof ChannelSchema>

export const ChannelConfigRequestSchema = Type.Object(
  {
    blocklist: Type.Optional(Type.String()),
    blocklist_behavior: Type.Optional(Type.Union([Type.Literal('flag'), Type.Literal('block')])),
    commands: Type.Optional(Type.Array(Type.String())),
    grants: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    max_message_length: Type.Optional(
      Type.Number({ maximum: 20000, description: 'Overrides max message length' }),
    ),
    quotes: Type.Optional(Type.Boolean({ description: 'Enables message quotes' })),
    reactions: Type.Optional(Type.Boolean({ description: 'Enables or disables reactions' })),
    replies: Type.Optional(Type.Boolean({ description: 'Enables message replies (threads)' })),
    typing_events: Type.Optional(
      Type.Boolean({ description: 'Enables or disables typing events' }),
    ),
    uploads: Type.Optional(Type.Boolean({ description: 'Enables or disables file uploads' })),
    url_enrichment: Type.Optional(
      Type.Boolean({ description: 'Enables or disables URL enrichment' }),
    ),
  },
  { ref: 'ChannelConfigRequest', description: 'Channel configuration overrides' },
)

export type ChannelConfigRequest = Static<typeof ChannelConfigRequestSchema>

export const LabelThresholdsRequestSchema = Type.Object(
  {
    block: Type.Optional(
      Type.Number({ minimum: 0, maximum: 1, description: 'Threshold for automatic message block' }),
    ),
    flag: Type.Optional(
      Type.Number({ minimum: 0, maximum: 1, description: 'Threshold for automatic message flag' }),
    ),
  },
  { ref: 'LabelThresholdsRequest' },
)

export type LabelThresholdsRequest = Static<typeof LabelThresholdsRequestSchema>

export const ThresholdsRequestSchema = Type.Object(
  {
    explicit: Type.Optional(LabelThresholdsRequestSchema),
    spam: Type.Optional(LabelThresholdsRequestSchema),
    toxic: Type.Optional(LabelThresholdsRequestSchema),
  },
  { ref: 'ThresholdsRequest', description: 'Sets thresholds for AI moderation' },
)

export type ThresholdsRequest = Static<typeof ThresholdsRequestSchema>

export const CommandRequestSchema = Type.Union([
  Type.Object(
    {
      args: Type.Optional(
        Type.String({ description: 'Arguments help text, shown in commands auto-completion' }),
      ),
      description: Type.Optional(
        Type.String({ description: 'Description, shown in commands auto-completion' }),
      ),
      name: Type.Optional(Type.String({ description: 'Unique command name' })),
      set: Type.Optional(Type.String({ description: 'Set name used for grouping commands' })),
    },
    { ref: 'CommandRequest', description: 'Represents custom chat command' },
  ),
  Type.Null(),
])

export type CommandRequest = Static<typeof CommandRequestSchema>

export const ChannelConfigWithInfoRequestSchema = Type.Object(
  {
    automod: Type.Union([Type.Literal('disabled'), Type.Literal('simple'), Type.Literal('AI')]),
    automod_behavior: Type.Optional(Type.Union([Type.Literal('flag'), Type.Literal('block')])),
    automod_thresholds: Type.Optional(ThresholdsRequestSchema),
    blocklist: Type.Optional(Type.String()),
    blocklist_behavior: Type.Optional(Type.Union([Type.Literal('flag'), Type.Literal('block')])),
    commands: Type.Optional(Type.Array(CommandRequestSchema)),
    connect_events: Type.Optional(Type.Boolean()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    custom_events: Type.Optional(Type.Boolean()),
    grants: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    max_message_length: Type.Optional(Type.Number({ maximum: 20000 })),
    message_retention: Type.Optional(Type.String()),
    mutes: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    push_notifications: Type.Optional(Type.Boolean()),
    quotes: Type.Optional(Type.Boolean()),
    reactions: Type.Optional(Type.Boolean()),
    read_events: Type.Optional(Type.Boolean()),
    reminders: Type.Optional(Type.Boolean()),
    replies: Type.Optional(Type.Boolean()),
    search: Type.Optional(Type.Boolean()),
    typing_events: Type.Optional(Type.Boolean()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    uploads: Type.Optional(Type.Boolean()),
    url_enrichment: Type.Optional(Type.Boolean()),
  },
  { ref: 'ChannelConfigWithInfoRequest' },
)

export type ChannelConfigWithInfoRequest = Static<typeof ChannelConfigWithInfoRequestSchema>

export const ChannelCreatedEventSchema = Type.Union([
  Type.Object(
    { created_at: Type.String({ format: 'date-time' }), type: Type.String() },
    { ref: 'ChannelCreatedEvent' },
  ),
  Type.Null(),
])

export type ChannelCreatedEvent = Static<typeof ChannelCreatedEventSchema>

export const ChannelDeletedEventSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelResponseSchema),
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      team: Type.Optional(Type.String()),
      type: Type.String(),
    },
    { ref: 'ChannelDeletedEvent' },
  ),
  Type.Null(),
])

export type ChannelDeletedEvent = Static<typeof ChannelDeletedEventSchema>

export const ChannelExportRequestSchema = Type.Object(
  {
    cid: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ description: 'Channel ID' })),
    messages_since: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date to export messages since' }),
    ),
    messages_until: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date to export messages until' }),
    ),
    type: Type.Optional(Type.String({ description: 'Channel type' })),
  },
  { ref: 'ChannelExportRequest' },
)

export type ChannelExportRequest = Static<typeof ChannelExportRequestSchema>

export const ChannelFrozenEventSchema = Type.Object(
  {
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    type: Type.String(),
  },
  { ref: 'ChannelFrozenEvent' },
)

export type ChannelFrozenEvent = Static<typeof ChannelFrozenEventSchema>

export const ChannelMemberRequestSchema = Type.Union([
  Type.Object(
    {
      ban_expires: Type.Optional(
        Type.String({ format: 'date-time', description: 'Expiration date of the ban' }),
      ),
      banned: Type.Optional(
        Type.Boolean({ description: 'Whether member is banned this channel or not' }),
      ),
      channel_role: Type.Optional(
        Type.String({ description: 'Role of the member in the channel' }),
      ),
      created_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of creation' }),
      ),
      deleted_at: Type.Optional(Type.String({ format: 'date-time' })),
      invite_accepted_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date when invite was accepted' }),
      ),
      invite_rejected_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date when invite was rejected' }),
      ),
      invited: Type.Optional(Type.Boolean({ description: 'Whether member was invited or not' })),
      is_moderator: Type.Optional(
        Type.Boolean({ description: 'Whether member is channel moderator or not' }),
      ),
      role: Type.Optional(
        Type.Union(
          [
            Type.Literal('member'),
            Type.Literal('moderator'),
            Type.Literal('admin'),
            Type.Literal('owner'),
          ],
          {
            description:
              'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
          },
        ),
      ),
      shadow_banned: Type.Optional(
        Type.Boolean({ description: 'Whether member is shadow banned in this channel or not' }),
      ),
      updated_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
      ),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'ChannelMemberRequest' },
  ),
  Type.Null(),
])

export type ChannelMemberRequest = Static<typeof ChannelMemberRequestSchema>

export const ChannelRequestSchema = Type.Object(
  {
    auto_translation_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable or disable auto translation' }),
    ),
    auto_translation_language: Type.Optional(
      Type.String({ description: 'Switch auto translation language' }),
    ),
    config_overrides: Type.Optional(ChannelConfigRequestSchema),
    created_by: Type.Optional(UserObjectRequestSchema),
    disabled: Type.Optional(Type.Boolean()),
    frozen: Type.Optional(Type.Boolean({ description: 'Freeze or unfreeze the channel' })),
    members: Type.Optional(Type.Array(ChannelMemberRequestSchema)),
    own_capabilities: Type.Optional(Type.Array(Type.Number())),
    team: Type.Optional(
      Type.String({ description: 'Team the channel belongs to (if multi-tenant mode is enabled)' }),
    ),
    truncated_at: Type.Optional(Type.Array(Type.Number())),
    truncated_by: Type.Optional(Type.Array(Type.Number())),
    truncated_by_id: Type.Optional(Type.String()),
  },
  { ref: 'ChannelRequest' },
)

export type ChannelRequest = Static<typeof ChannelRequestSchema>

export const PaginationParamsRequestSchema = Type.Object(
  {
    id_gt: Type.Optional(Type.Number()),
    id_gte: Type.Optional(Type.Number()),
    id_lt: Type.Optional(Type.Number()),
    id_lte: Type.Optional(Type.Number()),
    limit: Type.Optional(Type.Number({ minimum: 0 })),
    offset: Type.Optional(Type.Number()),
  },
  { ref: 'PaginationParamsRequest' },
)

export type PaginationParamsRequest = Static<typeof PaginationParamsRequestSchema>

export const MessagePaginationParamsRequestSchema = Type.Object(
  {
    created_at_after: Type.Optional(Type.String({ format: 'date-time' })),
    created_at_after_or_equal: Type.Optional(Type.String({ format: 'date-time' })),
    created_at_around: Type.Optional(Type.String({ format: 'date-time' })),
    created_at_before: Type.Optional(Type.String({ format: 'date-time' })),
    created_at_before_or_equal: Type.Optional(Type.String({ format: 'date-time' })),
    id_around: Type.Optional(Type.String()),
    id_gt: Type.Optional(Type.String()),
    id_gte: Type.Optional(Type.String()),
    id_lt: Type.Optional(Type.String()),
    id_lte: Type.Optional(Type.String()),
    limit: Type.Optional(Type.Number({ minimum: 0 })),
    offset: Type.Optional(Type.Number()),
  },
  { ref: 'MessagePaginationParamsRequest' },
)

export type MessagePaginationParamsRequest = Static<typeof MessagePaginationParamsRequestSchema>

export const ChannelGetOrCreateRequestSchema = Type.Union([
  Type.Object(
    {
      client_id: Type.Optional(Type.String()),
      connection_id: Type.Optional(Type.String()),
      data: Type.Optional(ChannelRequestSchema),
      members: Type.Optional(PaginationParamsRequestSchema),
      messages: Type.Optional(MessagePaginationParamsRequestSchema),
      presence: Type.Optional(Type.Boolean({ description: 'Fetch user presence info' })),
      state: Type.Optional(Type.Boolean({ description: 'Refresh channel state' })),
      watch: Type.Optional(Type.Boolean({ description: 'Start watching the channel' })),
      watchers: Type.Optional(PaginationParamsRequestSchema),
    },
    { ref: 'ChannelGetOrCreateRequest' },
  ),
  Type.Null(),
])

export type ChannelGetOrCreateRequest = Static<typeof ChannelGetOrCreateRequestSchema>

export const ChannelHiddenEventSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelResponseSchema),
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      clear_history: Type.Boolean(),
      created_at: Type.String({ format: 'date-time' }),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'ChannelHiddenEvent' },
  ),
  Type.Null(),
])

export type ChannelHiddenEvent = Static<typeof ChannelHiddenEventSchema>

export const ChannelKickedEventSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    type: Type.String(),
  },
  { ref: 'ChannelKickedEvent' },
)

export type ChannelKickedEvent = Static<typeof ChannelKickedEventSchema>

export const ReactionSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({
        format: 'date-time',
        description: 'Date/time of creation',
        readOnly: true,
      }),
      message_id: Type.String({ description: 'ID of a message user reacted to' }),
      score: Type.Number({
        description: 'Reaction score. If not specified reaction has score of 1',
      }),
      type: Type.String({
        maxLength: 30,
        description: "The type of reaction (e.g. 'like', 'laugh', 'wow')",
      }),
      updated_at: Type.String({
        format: 'date-time',
        description: 'Date/time of the last update',
        readOnly: true,
      }),
      user: Type.Optional(UserObjectSchema),
      user_id: Type.Optional(Type.String({ description: 'ID of a user who reacted to a message' })),
    },
    { ref: 'Reaction', description: 'Represents user reaction to a message' },
  ),
  Type.Null(),
])

export type Reaction = Static<typeof ReactionSchema>

export const MessageSchema = Type.Cyclic(
  {
    MessageSchema: Type.Union([
      Type.Object(
        {
          attachments: Type.Array(AttachmentSchema, {
            description: 'Array of message attachments',
          }),
          before_message_send_failed: Type.Optional(
            Type.Boolean({
              description:
                'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
            }),
          ),
          cid: Type.String({ description: 'Channel unique identifier in <type>:<id> format' }),
          command: Type.Optional(Type.String({ description: 'Contains provided slash command' })),
          created_at: Type.String({ format: 'date-time', description: 'Date/time of creation' }),
          deleted_at: Type.Optional(
            Type.String({ format: 'date-time', description: 'Date/time of deletion' }),
          ),
          html: Type.String({
            description:
              'Contains HTML markup of the message. Can only be set when using server-side API',
          }),
          i18n: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Object with translations. Key `language` contains the original language key. Other keys contain translations',
            }),
          ),
          id: Type.String({ description: 'Message ID is unique string identifier of the message' }),
          image_labels: Type.Optional(
            Type.Record(Type.String(), Type.Array(Type.String()), {
              description: 'Contains image moderation information',
            }),
          ),
          latest_reactions: Type.Array(ReactionSchema, {
            description: 'List of 10 latest reactions to this message',
          }),
          mentioned_users: Type.Array(UserObjectSchema, { description: 'List of mentioned users' }),
          mml: Type.Optional(
            Type.String({
              description:
                'Should be empty if `text` is provided. Can only be set when using server-side API',
            }),
          ),
          own_reactions: Type.Array(ReactionSchema, {
            description: 'List of 10 latest reactions of authenticated user to this message',
          }),
          parent_id: Type.Optional(Type.String({ description: 'ID of parent message (thread)' })),
          pin_expires: Type.Optional(
            Type.String({ format: 'date-time', description: 'Date when pinned message expires' }),
          ),
          pinned: Type.Boolean({ description: 'Whether message is pinned or not' }),
          pinned_at: Type.Optional(
            Type.String({ format: 'date-time', description: 'Date when message got pinned' }),
          ),
          pinned_by: Type.Optional(UserObjectSchema),
          quoted_message: Type.Optional(
            Type.Ref('MessageSchema', { description: 'Contains quoted message' }),
          ),
          quoted_message_id: Type.Optional(Type.String()),
          reaction_counts: Type.Record(Type.String(), Type.Number(), {
            description:
              'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
          }),
          reaction_scores: Type.Record(Type.String(), Type.Number(), {
            description:
              'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
          }),
          reply_count: Type.Number({ description: 'Number of replies to this message' }),
          shadowed: Type.Boolean({ description: 'Whether the message was shadowed or not' }),
          show_in_channel: Type.Optional(
            Type.Boolean({
              description: 'Whether thread reply should be shown in the channel as well',
            }),
          ),
          silent: Type.Boolean({ description: 'Whether message is silent or not' }),
          text: Type.String({
            description: 'Text of the message. Should be empty if `mml` is provided',
          }),
          thread_participants: Type.Optional(
            Type.Array(UserObjectSchema, {
              description: 'List of users who participate in thread',
            }),
          ),
          type: Type.Union(
            [
              Type.Literal('regular'),
              Type.Literal('ephemeral'),
              Type.Literal('error'),
              Type.Literal('reply'),
              Type.Literal('system'),
              Type.Literal('deleted'),
            ],
            { description: 'Contains type of the message' },
          ),
          updated_at: Type.String({
            format: 'date-time',
            description: 'Date/time of the last update',
          }),
          user: Type.Optional(UserObjectSchema),
        },
        { description: 'Represents any chat message' },
      ),
      Type.Null(),
    ]),
  },
  'MessageSchema',
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const ChannelMessagesSchema = Type.Union([
  Type.Object(
    { channel: Type.Optional(ChannelResponseSchema), messages: Type.Array(MessageSchema) },
    { ref: 'ChannelMessages' },
  ),
  Type.Null(),
])

export type ChannelMessages = Static<typeof ChannelMessagesSchema>

export const ChannelMuteSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelResponseSchema),
      created_at: Type.String({ format: 'date-time', description: 'Date/time of creation' }),
      expires: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of mute expiration' }),
      ),
      updated_at: Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'ChannelMute' },
  ),
  Type.Null(),
])

export type ChannelMute = Static<typeof ChannelMuteSchema>

export const ChannelResponseRequestSchema = Type.Object(
  {
    auto_translation_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether auto translation is enabled or not' }),
    ),
    auto_translation_language: Type.Optional(
      Type.String({ description: 'Language to translate to when auto translation is active' }),
    ),
    cid: Type.Optional(Type.String({ description: 'Channel CID (<type>:<id>)' })),
    config: Type.Optional(ChannelConfigWithInfoRequestSchema),
    cooldown: Type.Optional(
      Type.Number({ description: 'Cooldown period after sending each message' }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date/time of creation' }),
    ),
    created_by: Type.Optional(UserObjectRequestSchema),
    deleted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date/time of deletion' }),
    ),
    disabled: Type.Optional(Type.Boolean()),
    frozen: Type.Optional(Type.Boolean({ description: 'Whether channel is frozen or not' })),
    hidden: Type.Optional(
      Type.Boolean({ description: 'Whether this channel is hidden by current user or not' }),
    ),
    hide_messages_before: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date since when the message history is accessible',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Channel unique ID' })),
    last_message_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of the last message sent' }),
    ),
    member_count: Type.Optional(Type.Number({ description: 'Number of members in the channel' })),
    members: Type.Optional(
      Type.Array(ChannelMemberRequestSchema, { description: 'List of channel members (max 100)' }),
    ),
    mute_expires_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of mute expiration' }),
    ),
    muted: Type.Optional(Type.Boolean({ description: 'Whether this channel is muted or not' })),
    own_capabilities: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of channel capabilities of authenticated user',
      }),
    ),
    team: Type.Optional(
      Type.String({ description: 'Team the channel belongs to (multi-tenant only)' }),
    ),
    truncated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date of the latest truncation of the channel',
      }),
    ),
    truncated_by: Type.Optional(UserObjectRequestSchema),
    type: Type.Optional(Type.String({ description: 'Type of the channel' })),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
    ),
  },
  { ref: 'ChannelResponseRequest', description: 'Represents channel in chat' },
)

export type ChannelResponseRequest = Static<typeof ChannelResponseRequestSchema>

export const ChannelMuteRequestSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelResponseRequestSchema),
      created_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of creation' }),
      ),
      expires: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of mute expiration' }),
      ),
      updated_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
      ),
      user: Type.Optional(UserObjectRequestSchema),
    },
    { ref: 'ChannelMuteRequest' },
  ),
  Type.Null(),
])

export type ChannelMuteRequest = Static<typeof ChannelMuteRequestSchema>

export const ChannelMutedEventSchema = Type.Union([
  Type.Object(
    { created_at: Type.String({ format: 'date-time' }), type: Type.String() },
    { ref: 'ChannelMutedEvent' },
  ),
  Type.Null(),
])

export type ChannelMutedEvent = Static<typeof ChannelMutedEventSchema>

export const PendingMessageSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelSchema),
      message: Type.Optional(MessageSchema),
      metadata: Type.Optional(
        Type.Record(Type.String(), Type.String(), {
          description:
            'Additional data attached to the pending message. This data is discarded once the pending message is committed.',
        }),
      ),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'PendingMessage' },
  ),
  Type.Null(),
])

export type PendingMessage = Static<typeof PendingMessageSchema>

export const ReadSchema = Type.Union([
  Type.Object(
    {
      last_read: Type.String({ format: 'date-time' }),
      unread_messages: Type.Number(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'Read' },
  ),
  Type.Null(),
])

export type Read = Static<typeof ReadSchema>

export const ChannelStateResponseSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelResponseSchema),
      duration: Type.String(),
      hidden: Type.Optional(Type.Boolean()),
      hide_messages_before: Type.Optional(Type.String({ format: 'date-time' })),
      members: Type.Array(ChannelMemberSchema),
      membership: Type.Optional(ChannelMemberSchema),
      messages: Type.Array(MessageSchema),
      pending_messages: Type.Optional(Type.Array(PendingMessageSchema)),
      pinned_messages: Type.Array(MessageSchema),
      read: Type.Optional(Type.Array(ReadSchema)),
      watcher_count: Type.Optional(Type.Number()),
      watchers: Type.Optional(Type.Array(UserObjectSchema)),
    },
    { ref: 'ChannelStateResponse' },
  ),
  Type.Null(),
])

export type ChannelStateResponse = Static<typeof ChannelStateResponseSchema>

export const ChannelStateResponseFieldsSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    hidden: Type.Optional(Type.Boolean({ description: 'Whether this channel is hidden or not' })),
    hide_messages_before: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Messages before this date are hidden from the user',
      }),
    ),
    members: Type.Array(ChannelMemberSchema, { description: 'List of channel members' }),
    membership: Type.Optional(ChannelMemberSchema),
    messages: Type.Array(MessageSchema, { description: 'List of channel messages' }),
    pending_messages: Type.Optional(
      Type.Array(PendingMessageSchema, { description: 'Pending messages that this user has sent' }),
    ),
    pinned_messages: Type.Array(MessageSchema, {
      description: 'List of pinned messages in the channel',
    }),
    read: Type.Optional(Type.Array(ReadSchema, { description: 'List of read states' })),
    watcher_count: Type.Optional(Type.Number({ description: 'Number of channel watchers' })),
    watchers: Type.Optional(
      Type.Array(UserObjectSchema, { description: 'List of user who is watching the channel' }),
    ),
  },
  { ref: 'ChannelStateResponseFields' },
)

export type ChannelStateResponseFields = Static<typeof ChannelStateResponseFieldsSchema>

export const ChannelStopWatchingRequestSchema = Type.Union([
  Type.Object(
    { client_id: Type.Optional(Type.String()), connection_id: Type.Optional(Type.String()) },
    { ref: 'ChannelStopWatchingRequest' },
  ),
  Type.Null(),
])

export type ChannelStopWatchingRequest = Static<typeof ChannelStopWatchingRequestSchema>

export const ChannelTruncatedEventSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelResponseSchema),
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      type: Type.String(),
    },
    { ref: 'ChannelTruncatedEvent' },
  ),
  Type.Null(),
])

export type ChannelTruncatedEvent = Static<typeof ChannelTruncatedEventSchema>

export const PolicyRequest1Schema = Type.Object(
  {
    action: Type.Union([Type.Literal('Deny'), Type.Literal('Allow')]),
    name: Type.String({ description: 'User-friendly policy name' }),
    owner: Type.Boolean({ description: 'Whether policy applies to resource owner or not' }),
    priority: Type.Number({ minimum: 1, maximum: 999, description: 'Policy priority' }),
    resources: Type.Array(Type.String(), { description: 'List of resources to apply policy to' }),
    roles: Type.Array(Type.String(), { description: 'List of roles to apply policy to' }),
  },
  { ref: 'PolicyRequest_1' },
)

export type PolicyRequest1 = Static<typeof PolicyRequest1Schema>

export const ChannelTypeConfigSchema = Type.Union([
  Type.Object(
    {
      automod: Type.Union([Type.Literal('disabled'), Type.Literal('simple'), Type.Literal('AI')]),
      automod_behavior: Type.Union([Type.Literal('flag'), Type.Literal('block')]),
      automod_thresholds: Type.Optional(ThresholdsSchema),
      blocklist: Type.Optional(Type.String()),
      blocklist_behavior: Type.Optional(Type.Union([Type.Literal('flag'), Type.Literal('block')])),
      commands: Type.Array(CommandSchema, {
        description: 'List of commands that channel supports',
      }),
      connect_events: Type.Boolean(),
      created_at: Type.String({ format: 'date-time' }),
      custom_events: Type.Boolean(),
      grants: Type.Record(Type.String(), Type.Array(Type.String())),
      max_message_length: Type.Number({ maximum: 20000 }),
      message_retention: Type.String(),
      mutes: Type.Boolean(),
      name: Type.String(),
      permissions: Type.Array(PolicyRequest1Schema),
      push_notifications: Type.Boolean(),
      quotes: Type.Boolean(),
      reactions: Type.Boolean(),
      read_events: Type.Boolean(),
      reminders: Type.Boolean(),
      replies: Type.Boolean(),
      search: Type.Boolean(),
      typing_events: Type.Boolean(),
      updated_at: Type.String({ format: 'date-time' }),
      uploads: Type.Boolean(),
      url_enrichment: Type.Boolean(),
    },
    { ref: 'ChannelTypeConfig' },
  ),
  Type.Null(),
])

export type ChannelTypeConfig = Static<typeof ChannelTypeConfigSchema>

export const ChannelUnFrozenEventSchema = Type.Object(
  {
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    type: Type.String(),
  },
  { ref: 'ChannelUnFrozenEvent' },
)

export type ChannelUnFrozenEvent = Static<typeof ChannelUnFrozenEventSchema>

export const ChannelUnmutedEventSchema = Type.Union([
  Type.Object(
    { created_at: Type.String({ format: 'date-time' }), type: Type.String() },
    { ref: 'ChannelUnmutedEvent' },
  ),
  Type.Null(),
])

export type ChannelUnmutedEvent = Static<typeof ChannelUnmutedEventSchema>

export const ChannelUpdatedEventSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelResponseSchema),
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      message: Type.Optional(MessageSchema),
      team: Type.Optional(Type.String()),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'ChannelUpdatedEvent' },
  ),
  Type.Null(),
])

export type ChannelUpdatedEvent = Static<typeof ChannelUpdatedEventSchema>

export const ChannelVisibleEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'ChannelVisibleEvent' },
  ),
  Type.Null(),
])

export type ChannelVisibleEvent = Static<typeof ChannelVisibleEventSchema>

export const ChannelsResponseSchema = Type.Union([
  Type.Object(
    {
      channels: Type.Array(ChannelStateResponseFieldsSchema, { description: 'List of channels' }),
      duration: Type.String(),
    },
    { ref: 'ChannelsResponse' },
  ),
  Type.Null(),
])

export type ChannelsResponse = Static<typeof ChannelsResponseSchema>

export const CheckPushRequestSchema = Type.Union([
  Type.Object(
    {
      apn_template: Type.Optional(Type.String({ description: 'Push message template for APN' })),
      firebase_data_template: Type.Optional(
        Type.String({ description: 'Push message data template for Firebase' }),
      ),
      firebase_template: Type.Optional(
        Type.String({ description: 'Push message template for Firebase' }),
      ),
      message_id: Type.Optional(
        Type.String({ description: 'Message ID to send push notification for' }),
      ),
      push_provider_name: Type.Optional(Type.String({ description: 'Name of push provider' })),
      push_provider_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('firebase'),
            Type.Literal('apn'),
            Type.Literal('huawei'),
            Type.Literal('xiaomi'),
          ],
          { description: 'Push provider type' },
        ),
      ),
      skip_devices: Type.Optional(
        Type.Boolean({ description: "Don't require existing devices to render templates" }),
      ),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'CheckPushRequest' },
  ),
  Type.Null(),
])

export type CheckPushRequest = Static<typeof CheckPushRequestSchema>

export const DeviceErrorInfoSchema = Type.Object(
  { error_message: Type.String(), provider: Type.String(), provider_name: Type.String() },
  { ref: 'DeviceErrorInfo' },
)

export type DeviceErrorInfo = Static<typeof DeviceErrorInfoSchema>

export const CheckPushResponseSchema = Type.Union([
  Type.Object(
    {
      device_errors: Type.Optional(
        Type.Record(Type.String(), DeviceErrorInfoSchema, {
          description: 'Object with device errors',
        }),
      ),
      duration: Type.String(),
      general_errors: Type.Optional(
        Type.Array(Type.String(), { description: 'List of general errors' }),
      ),
      rendered_apn_template: Type.Optional(Type.String()),
      rendered_firebase_template: Type.Optional(Type.String()),
      rendered_message: Type.Optional(Type.Record(Type.String(), Type.String())),
      skip_devices: Type.Optional(
        Type.Boolean({ description: "Don't require existing devices to render templates" }),
      ),
    },
    { ref: 'CheckPushResponse' },
  ),
  Type.Null(),
])

export type CheckPushResponse = Static<typeof CheckPushResponseSchema>

export const CheckSQSRequestSchema = Type.Union([
  Type.Object(
    {
      sqs_key: Type.Optional(Type.String({ description: 'AWS SQS access key' })),
      sqs_secret: Type.Optional(Type.String({ description: 'AWS SQS key secret' })),
      sqs_url: Type.Optional(Type.String({ description: 'AWS SQS endpoint URL' })),
    },
    { ref: 'CheckSQSRequest' },
  ),
  Type.Null(),
])

export type CheckSQSRequest = Static<typeof CheckSQSRequestSchema>

export const CheckSQSResponseSchema = Type.Union([
  Type.Object(
    {
      data: Type.Optional(Type.Record(Type.String(), Type.Any(), { description: 'Error data' })),
      duration: Type.String(),
      error: Type.Optional(Type.String({ description: 'Error text' })),
      status: Type.Union([Type.Literal('ok'), Type.Literal('error')], {
        description: 'Validation result',
      }),
    },
    { ref: 'CheckSQSResponse' },
  ),
  Type.Null(),
])

export type CheckSQSResponse = Static<typeof CheckSQSResponseSchema>

export const CommitMessageRequestSchema = Type.Union([
  Type.Object({}, { ref: 'CommitMessageRequest' }),
  Type.Null(),
])

export type CommitMessageRequest = Static<typeof CommitMessageRequestSchema>

export const ConfigRequestSchema = Type.Object(
  {
    app_certificate: Type.String(),
    app_id: Type.String(),
    default_role: Type.Optional(
      Type.Union([
        Type.Literal('attendee'),
        Type.Literal('publisher'),
        Type.Literal('subscriber'),
        Type.Literal('admin'),
      ]),
    ),
    role_map: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'ConfigRequest' },
)

export type ConfigRequest = Static<typeof ConfigRequestSchema>

export const DeviceFieldsSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Device ID' })),
    push_provider: Type.Optional(
      Type.Union([
        Type.Literal('firebase'),
        Type.Literal('apn'),
        Type.Literal('huawei'),
        Type.Literal('xiaomi'),
      ]),
    ),
    push_provider_name: Type.Optional(
      Type.String({ description: 'Name of the push provider configuration' }),
    ),
  },
  { ref: 'DeviceFields' },
)

export type DeviceFields = Static<typeof DeviceFieldsSchema>

export const ConnectRequestSchema = Type.Object(
  { device: Type.Optional(DeviceFieldsSchema), user_details: UserObjectSchema },
  { ref: 'ConnectRequest' },
)

export type ConnectRequest = Static<typeof ConnectRequestSchema>

export const CreateBlockListRequestSchema = Type.Union([
  Type.Object(
    {
      name: Type.String({ maxLength: 255, description: 'Block list name' }),
      words: Type.Array(Type.String(), { description: 'List of words to block' }),
    },
    { ref: 'CreateBlockListRequest', description: 'Block list contains restricted words' },
  ),
  Type.Null(),
])

export type CreateBlockListRequest = Static<typeof CreateBlockListRequestSchema>

export const CreateCallRequestSchema = Type.Union([
  Type.Object(
    {
      id: Type.String(),
      options: Type.Optional(Type.Record(Type.String(), Type.Any())),
      type: Type.Union([Type.Literal('audio'), Type.Literal('video')]),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(
        Type.String({ description: '**Server-side only**. User ID which server acts upon' }),
      ),
    },
    { ref: 'CreateCallRequest' },
  ),
  Type.Null(),
])

export type CreateCallRequest = Static<typeof CreateCallRequestSchema>

export const CreateCallResponseSchema = Type.Union([
  Type.Object(
    {
      agora_app_id: Type.Optional(Type.String()),
      agora_uid: Type.Optional(Type.Number()),
      call: Type.Optional(CallSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      token: Type.String(),
    },
    { ref: 'CreateCallResponse' },
  ),
  Type.Null(),
])

export type CreateCallResponse = Static<typeof CreateCallResponseSchema>

export const CreateCampaignRequestSchema = Type.Union([
  Type.Object({ campaign: CampaignDataRequestSchema }, { ref: 'CreateCampaignRequest' }),
  Type.Null(),
])

export type CreateCampaignRequest = Static<typeof CreateCampaignRequestSchema>

export const CreateCampaignResponseSchema = Type.Union([
  Type.Object(
    {
      campaign: Type.Optional(CampaignSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'CreateCampaignResponse' },
  ),
  Type.Null(),
])

export type CreateCampaignResponse = Static<typeof CreateCampaignResponseSchema>

export const PolicyRequestSchema = Type.Object(
  {
    action: Type.Optional(Type.Union([Type.Literal('Deny'), Type.Literal('Allow')])),
    name: Type.String({ description: 'User-friendly policy name' }),
    owner: Type.Optional(
      Type.Boolean({ description: 'Whether policy applies to resource owner or not' }),
    ),
    priority: Type.Number({ minimum: 1, maximum: 999, description: 'Policy priority' }),
    resources: Type.Optional(
      Type.Array(Type.String(), { description: 'List of resources to apply policy to' }),
    ),
    roles: Type.Optional(
      Type.Array(Type.String(), { description: 'List of roles to apply policy to' }),
    ),
  },
  { ref: 'PolicyRequest' },
)

export type PolicyRequest = Static<typeof PolicyRequestSchema>

export const CreateChannelTypeRequestSchema = Type.Union([
  Type.Object(
    {
      automod: Type.Union([Type.Literal('disabled'), Type.Literal('simple'), Type.Literal('AI')], {
        description: 'Enables automatic message moderation',
      }),
      automod_behavior: Type.Optional(
        Type.Union([Type.Literal('flag'), Type.Literal('block')], {
          description: 'Sets behavior of automatic moderation',
        }),
      ),
      blocklist: Type.Optional(Type.String({ description: 'Name of the blocklist to use' })),
      blocklist_behavior: Type.Optional(
        Type.Union([Type.Literal('flag'), Type.Literal('block')], {
          description: 'Sets behavior of blocklist',
        }),
      ),
      commands: Type.Optional(
        Type.Array(Type.String(), { description: 'List of commands that channel supports' }),
      ),
      connect_events: Type.Optional(Type.Boolean({ description: 'Connect events support' })),
      custom_events: Type.Optional(Type.Boolean({ description: 'Enables custom events' })),
      grants: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
      max_message_length: Type.Optional(
        Type.Number({ description: 'Number of maximum message characters' }),
      ),
      message_retention: Type.Optional(
        Type.String({
          description: "Number of days to keep messages. 'infinite' disables retention",
        }),
      ),
      mutes: Type.Optional(Type.Boolean({ description: 'Enables mutes' })),
      name: Type.String({ description: 'Channel type name' }),
      permissions: Type.Optional(
        Type.Array(PolicyRequestSchema, {
          description: 'List of permissions for the channel type',
        }),
      ),
      push_notifications: Type.Optional(
        Type.Boolean({ description: 'Enables push notifications' }),
      ),
      reactions: Type.Optional(Type.Boolean({ description: 'Enables message reactions' })),
      read_events: Type.Optional(Type.Boolean({ description: 'Read events support' })),
      replies: Type.Optional(Type.Boolean({ description: 'Enables message replies (threads)' })),
      search: Type.Optional(Type.Boolean({ description: 'Enables message search' })),
      typing_events: Type.Optional(Type.Boolean({ description: 'Typing events support' })),
      uploads: Type.Optional(Type.Boolean({ description: 'Enables file uploads' })),
      url_enrichment: Type.Optional(Type.Boolean({ description: 'Enables URL enrichment' })),
    },
    { ref: 'CreateChannelTypeRequest' },
  ),
  Type.Null(),
])

export type CreateChannelTypeRequest = Static<typeof CreateChannelTypeRequestSchema>

export const CreateChannelTypeResponseSchema = Type.Union([
  Type.Object(
    {
      automod: Type.Union([Type.Literal('disabled'), Type.Literal('simple'), Type.Literal('AI')]),
      automod_behavior: Type.Union([Type.Literal('flag'), Type.Literal('block')]),
      automod_thresholds: Type.Optional(ThresholdsSchema),
      blocklist: Type.Optional(Type.String()),
      blocklist_behavior: Type.Optional(Type.Union([Type.Literal('flag'), Type.Literal('block')])),
      commands: Type.Array(Type.String()),
      connect_events: Type.Boolean(),
      created_at: Type.String({ format: 'date-time' }),
      custom_events: Type.Boolean(),
      duration: Type.String(),
      grants: Type.Record(Type.String(), Type.Array(Type.String())),
      max_message_length: Type.Number({ maximum: 20000 }),
      message_retention: Type.String(),
      mutes: Type.Boolean(),
      name: Type.String(),
      permissions: Type.Array(PolicyRequest1Schema),
      push_notifications: Type.Boolean(),
      quotes: Type.Boolean(),
      reactions: Type.Boolean(),
      read_events: Type.Boolean(),
      reminders: Type.Boolean(),
      replies: Type.Boolean(),
      search: Type.Boolean(),
      typing_events: Type.Boolean(),
      updated_at: Type.String({ format: 'date-time' }),
      uploads: Type.Boolean(),
      url_enrichment: Type.Boolean(),
    },
    { ref: 'CreateChannelTypeResponse' },
  ),
  Type.Null(),
])

export type CreateChannelTypeResponse = Static<typeof CreateChannelTypeResponseSchema>

export const CreateCommandRequestSchema = Type.Union([
  Type.Object(
    {
      args: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'Arguments help text, shown in commands auto-completion',
        }),
      ),
      description: Type.String({
        maxLength: 255,
        description: 'Description, shown in commands auto-completion',
      }),
      name: Type.String({ minLength: 1, maxLength: 255, description: 'Unique command name' }),
      set: Type.Optional(
        Type.String({ maxLength: 255, description: 'Set name used for grouping commands' }),
      ),
    },
    { ref: 'CreateCommandRequest', description: 'Represents custom chat command' },
  ),
  Type.Null(),
])

export type CreateCommandRequest = Static<typeof CreateCommandRequestSchema>

export const CreateCommandResponseSchema = Type.Union([
  Type.Object(
    {
      command: Type.Optional(CommandSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'CreateCommandResponse' },
  ),
  Type.Null(),
])

export type CreateCommandResponse = Static<typeof CreateCommandResponseSchema>

export const CreateDeviceRequestSchema = Type.Union([
  Type.Object(
    {
      id: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
      push_provider: Type.Optional(
        Type.Union([
          Type.Literal('firebase'),
          Type.Literal('apn'),
          Type.Literal('huawei'),
          Type.Literal('xiaomi'),
        ]),
      ),
      push_provider_name: Type.Optional(Type.String()),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(
        Type.String({ description: '**Server-side only**. User ID which server acts upon' }),
      ),
    },
    { ref: 'CreateDeviceRequest' },
  ),
  Type.Null(),
])

export type CreateDeviceRequest = Static<typeof CreateDeviceRequestSchema>

export const CreateImportRequestSchema = Type.Union([
  Type.Object(
    {
      mode: Type.Optional(Type.Union([Type.Literal('insert'), Type.Literal('upsert')])),
      path: Type.String(),
    },
    { ref: 'CreateImportRequest' },
  ),
  Type.Null(),
])

export type CreateImportRequest = Static<typeof CreateImportRequestSchema>

export const ImportTaskHistorySchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time' }),
      next_state: Type.String(),
      prev_state: Type.String(),
    },
    { ref: 'ImportTaskHistory' },
  ),
  Type.Null(),
])

export type ImportTaskHistory = Static<typeof ImportTaskHistorySchema>

export const ImportTaskSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    history: Type.Array(ImportTaskHistorySchema),
    id: Type.String(),
    mode: Type.String(),
    path: Type.String(),
    result: Type.Optional(Type.Any()),
    size: Type.Optional(Type.Number()),
    state: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ImportTask' },
)

export type ImportTask = Static<typeof ImportTaskSchema>

export const CreateImportResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      import_task: Type.Optional(ImportTaskSchema),
    },
    { ref: 'CreateImportResponse' },
  ),
  Type.Null(),
])

export type CreateImportResponse = Static<typeof CreateImportResponseSchema>

export const CreateImportURLRequestSchema = Type.Union([
  Type.Object({ filename: Type.Optional(Type.String()) }, { ref: 'CreateImportURLRequest' }),
  Type.Null(),
])

export type CreateImportURLRequest = Static<typeof CreateImportURLRequestSchema>

export const CreateImportURLResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      path: Type.String(),
      upload_url: Type.String(),
    },
    { ref: 'CreateImportURLResponse' },
  ),
  Type.Null(),
])

export type CreateImportURLResponse = Static<typeof CreateImportURLResponseSchema>

export const CreateRoleRequestSchema = Type.Union([
  Type.Object(
    { name: Type.String({ maxLength: 64, description: 'Role name' }) },
    { ref: 'CreateRoleRequest' },
  ),
  Type.Null(),
])

export type CreateRoleRequest = Static<typeof CreateRoleRequestSchema>

export const RoleSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time', description: 'Date/time of creation' }),
    custom: Type.Boolean({ description: 'Whether this is a custom role or built-in' }),
    name: Type.String({ description: 'Unique role name' }),
    scopes: Type.Array(Type.String(), {
      description:
        'List of scopes where this role is currently present. `.app` means that role is present in app-level grants',
    }),
    updated_at: Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
  },
  { ref: 'Role' },
)

export type Role = Static<typeof RoleSchema>

export const CreateRoleResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      role: RoleSchema,
    },
    { ref: 'CreateRoleResponse' },
  ),
  Type.Null(),
])

export type CreateRoleResponse = Static<typeof CreateRoleResponseSchema>

export const SegmentDataRequestSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ maxLength: 256 })),
    filter: Type.Record(Type.String(), Type.Any()),
    name: Type.String({ maxLength: 128 }),
    type: Type.Union([Type.Literal('user'), Type.Literal('channel')]),
  },
  { ref: 'SegmentDataRequest' },
)

export type SegmentDataRequest = Static<typeof SegmentDataRequestSchema>

export const CreateSegmentRequestSchema = Type.Union([
  Type.Object({ segment: SegmentDataRequestSchema }, { ref: 'CreateSegmentRequest' }),
  Type.Null(),
])

export type CreateSegmentRequest = Static<typeof CreateSegmentRequestSchema>

export const SegmentSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    description: Type.String({ maxLength: 256 }),
    filter: Type.Record(Type.String(), Type.Any()),
    id: Type.String(),
    in_use: Type.Boolean(),
    name: Type.String({ maxLength: 128 }),
    size: Type.Number(),
    status: Type.String(),
    type: Type.Union([Type.Literal('user'), Type.Literal('channel')]),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Segment' },
)

export type Segment = Static<typeof SegmentSchema>

export const CreateSegmentResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      segment: Type.Optional(SegmentSchema),
    },
    { ref: 'CreateSegmentResponse' },
  ),
  Type.Null(),
])

export type CreateSegmentResponse = Static<typeof CreateSegmentResponseSchema>

export const DeactivateUserRequestSchema = Type.Union([
  Type.Object(
    {
      created_by_id: Type.Optional(
        Type.String({ description: 'ID of the user who deactivated the user' }),
      ),
      mark_messages_deleted: Type.Optional(
        Type.Boolean({ description: 'Makes messages appear to be deleted' }),
      ),
      user_id: Type.String(),
    },
    { ref: 'DeactivateUserRequest' },
  ),
  Type.Null(),
])

export type DeactivateUserRequest = Static<typeof DeactivateUserRequestSchema>

export const DeactivateUserResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'DeactivateUserResponse' },
  ),
  Type.Null(),
])

export type DeactivateUserResponse = Static<typeof DeactivateUserResponseSchema>

export const DeactivateUsersRequestSchema = Type.Union([
  Type.Object(
    {
      created_by_id: Type.Optional(
        Type.String({ description: 'ID of the user who deactivated the users' }),
      ),
      mark_messages_deleted: Type.Optional(
        Type.Boolean({ description: 'Makes messages appear to be deleted' }),
      ),
      user_ids: Type.Array(Type.String(), { description: 'User IDs to deactivate' }),
    },
    { ref: 'DeactivateUsersRequest' },
  ),
  Type.Null(),
])

export type DeactivateUsersRequest = Static<typeof DeactivateUsersRequestSchema>

export const DeactivateUsersResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      task_id: Type.String(),
    },
    { ref: 'DeactivateUsersResponse' },
  ),
  Type.Null(),
])

export type DeactivateUsersResponse = Static<typeof DeactivateUsersResponseSchema>

export const DeleteCampaignResponseSchema = Type.Union([
  Type.Object(
    { duration: Type.String({ description: 'Duration of the request in human-readable format' }) },
    { ref: 'DeleteCampaignResponse' },
  ),
  Type.Null(),
])

export type DeleteCampaignResponse = Static<typeof DeleteCampaignResponseSchema>

export const DeleteChannelResponseSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelResponseSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'DeleteChannelResponse' },
  ),
  Type.Null(),
])

export type DeleteChannelResponse = Static<typeof DeleteChannelResponseSchema>

export const DeleteChannelsRequestSchema = Type.Union([
  Type.Object(
    {
      cids: Type.Optional(
        Type.Array(Type.String(), { description: 'All channels that should be deleted' }),
      ),
      hard_delete: Type.Optional(
        Type.Boolean({
          description: 'Specify if channels and all ressources should be hard deleted',
        }),
      ),
    },
    { ref: 'DeleteChannelsRequest' },
  ),
  Type.Null(),
])

export type DeleteChannelsRequest = Static<typeof DeleteChannelsRequestSchema>

export const DeleteChannelsResultSchema = Type.Union([
  Type.Object(
    { error: Type.Optional(Type.String()), status: Type.String() },
    { ref: 'DeleteChannelsResult' },
  ),
  Type.Null(),
])

export type DeleteChannelsResult = Static<typeof DeleteChannelsResultSchema>

export const DeleteChannelsResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      result: Type.Optional(Type.Record(Type.String(), DeleteChannelsResultSchema)),
      task_id: Type.Optional(Type.String()),
    },
    { ref: 'DeleteChannelsResponse' },
  ),
  Type.Null(),
])

export type DeleteChannelsResponse = Static<typeof DeleteChannelsResponseSchema>

export const DeleteCommandResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      name: Type.String(),
    },
    { ref: 'DeleteCommandResponse' },
  ),
  Type.Null(),
])

export type DeleteCommandResponse = Static<typeof DeleteCommandResponseSchema>

export const DeleteSegmentResponseSchema = Type.Union([
  Type.Object(
    { duration: Type.String({ description: 'Duration of the request in human-readable format' }) },
    { ref: 'DeleteSegmentResponse' },
  ),
  Type.Null(),
])

export type DeleteSegmentResponse = Static<typeof DeleteSegmentResponseSchema>

export const DeleteUserResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      task_id: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'DeleteUserResponse' },
  ),
  Type.Null(),
])

export type DeleteUserResponse = Static<typeof DeleteUserResponseSchema>

export const DeleteUsersRequestSchema = Type.Union([
  Type.Object(
    {
      conversations: Type.Optional(
        Type.Union([Type.Literal('soft'), Type.Literal('hard')], {
          description:
            "Conversation channels delete mode.\nConversation channel is any channel which only has two members one of which is the user being deleted.\n\n* null or empty string - doesn't delete any conversation channels\n* soft - marks all conversation channels as deleted (same effect as Delete Channels with 'hard' option disabled)\n* hard - deletes channel and all its data completely including messages (same effect as Delete Channels with 'hard' option enabled)\n",
        }),
      ),
      messages: Type.Optional(
        Type.Union([Type.Literal('soft'), Type.Literal('pruning'), Type.Literal('hard')], {
          description:
            "Message delete mode.\n\n* null or empty string - doesn't delete user messages\n* soft - marks all user messages as deleted without removing any related message data\n* pruning - marks all user messages as deleted, nullifies message information and removes some message data such as reactions and flags\n* hard - deletes messages completely with all related information\n",
        }),
      ),
      new_channel_owner_id: Type.Optional(Type.String()),
      user: Type.Optional(
        Type.Union([Type.Literal('soft'), Type.Literal('pruning'), Type.Literal('hard')], {
          description:
            "User delete mode.\n\n* soft - marks user as deleted and retains all user data\n* pruning - marks user as deleted and nullifies user information\n* hard - deletes user completely. Requires 'hard' option for messages and conversations as well\n",
        }),
      ),
      user_ids: Type.Array(Type.String(), { description: 'IDs of users to delete' }),
    },
    { ref: 'DeleteUsersRequest' },
  ),
  Type.Null(),
])

export type DeleteUsersRequest = Static<typeof DeleteUsersRequestSchema>

export const DeleteUsersResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      task_id: Type.String(),
    },
    { ref: 'DeleteUsersResponse' },
  ),
  Type.Null(),
])

export type DeleteUsersResponse = Static<typeof DeleteUsersResponseSchema>

export const DeviceSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time', description: 'Date/time of creation' }),
      disabled: Type.Optional(Type.Boolean({ description: 'Whether device is disabled or not' })),
      disabled_reason: Type.Optional(
        Type.String({ description: 'Reason explaining why device had been disabled' }),
      ),
      id: Type.String(),
      push_provider: Type.String(),
      push_provider_name: Type.Optional(Type.String()),
      user_id: Type.String(),
    },
    { ref: 'Device' },
  ),
  Type.Null(),
])

export type Device = Static<typeof DeviceSchema>

export const DeviceRequestSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of creation' }),
      ),
      disabled: Type.Optional(Type.Boolean({ description: 'Whether device is disabled or not' })),
      disabled_reason: Type.Optional(
        Type.String({ description: 'Reason explaining why device had been disabled' }),
      ),
      id: Type.Optional(Type.String()),
      push_provider: Type.Optional(Type.String()),
      push_provider_name: Type.Optional(Type.String()),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'DeviceRequest' },
  ),
  Type.Null(),
])

export type DeviceRequest = Static<typeof DeviceRequestSchema>

export const ErrorResultSchema = Type.Object(
  {
    description: Type.Any(),
    stacktrace: Type.Optional(Type.String()),
    type: Type.String(),
    version: Type.Optional(Type.String()),
  },
  { ref: 'ErrorResult' },
)

export type ErrorResult = Static<typeof ErrorResultSchema>

export const UserMuteSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time', description: 'Date/time of creation' }),
      expires: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of mute expiration' }),
      ),
      target: Type.Optional(UserObjectSchema),
      updated_at: Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'UserMute' },
  ),
  Type.Null(),
])

export type UserMute = Static<typeof UserMuteSchema>

export const OwnUserSchema = Type.Object(
  {
    banned: Type.Boolean(),
    channel_mutes: Type.Array(ChannelMuteSchema),
    created_at: Type.String({ format: 'date-time' }),
    deactivated_at: Type.Optional(Type.String({ format: 'date-time' })),
    deleted_at: Type.Optional(Type.String({ format: 'date-time' })),
    devices: Type.Array(DeviceSchema),
    id: Type.String(),
    invisible: Type.Optional(Type.Boolean()),
    language: Type.String(),
    last_active: Type.Optional(Type.String({ format: 'date-time' })),
    latest_hidden_channels: Type.Optional(Type.Array(Type.String())),
    mutes: Type.Array(UserMuteSchema),
    online: Type.Boolean(),
    push_notifications: Type.Optional(PushNotificationSettingsSchema),
    role: Type.String(),
    teams: Type.Optional(Type.Array(Type.String())),
    total_unread_count: Type.Number(),
    unread_channels: Type.Number(),
    unread_count: Type.Number(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'OwnUser' },
)

export type OwnUser = Static<typeof OwnUserSchema>

export const EventSchema = Type.Object(
  {
    automoderation: Type.Optional(
      Type.Boolean({ description: 'Only applicable to `message.flagged` BaseEvent.' }),
    ),
    automoderation_scores: Type.Optional(ModerationResponseSchema),
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.Optional(Type.String()),
    channel_type: Type.Optional(Type.String()),
    cid: Type.Optional(Type.String({ description: 'Channel CID (<type>:<id>)' })),
    connection_id: Type.Optional(
      Type.String({ description: 'Only applicable to `health.check` BaseEvent' }),
    ),
    created_at: Type.String({ format: 'date-time', description: 'Date/time of creation' }),
    created_by: Type.Optional(UserObjectSchema),
    me: Type.Optional(OwnUserSchema),
    member: Type.Optional(ChannelMemberSchema),
    message: Type.Optional(MessageSchema),
    parent_id: Type.Optional(Type.String({ description: 'ID of thread. Used in typing events' })),
    reaction: Type.Optional(ReactionSchema),
    reason: Type.Optional(
      Type.String({ description: 'Ban reason. Only applicable to `user.banned` BaseEvent' }),
    ),
    team: Type.Optional(Type.String()),
    type: Type.String({
      description: 'Event type. To use custom BaseEvent types see Custom Events documentation',
    }),
    user: Type.Optional(UserObjectSchema),
    user_id: Type.Optional(Type.String()),
    watcher_count: Type.Optional(
      Type.Number({ description: 'Number of watchers who received this BaseEvent' }),
    ),
  },
  { ref: 'Event', description: 'Represents an BaseEvent that happened in Stream Chat' },
)

export type Event = Static<typeof EventSchema>

export const ModerationResponseRequestSchema = Type.Object(
  {
    action: Type.Optional(Type.String()),
    explicit: Type.Optional(Type.Number()),
    spam: Type.Optional(Type.Number()),
    toxic: Type.Optional(Type.Number()),
  },
  { ref: 'ModerationResponseRequest' },
)

export type ModerationResponseRequest = Static<typeof ModerationResponseRequestSchema>

export const UserMuteRequestSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of creation' }),
      ),
      expires: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of mute expiration' }),
      ),
      target: Type.Optional(UserObjectRequestSchema),
      updated_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
      ),
      user: Type.Optional(UserObjectRequestSchema),
    },
    { ref: 'UserMuteRequest' },
  ),
  Type.Null(),
])

export type UserMuteRequest = Static<typeof UserMuteRequestSchema>

export const OwnUserRequestSchema = Type.Object(
  {
    banned: Type.Optional(Type.Boolean()),
    channel_mutes: Type.Optional(Type.Array(ChannelMuteRequestSchema)),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    deactivated_at: Type.Optional(Type.String({ format: 'date-time' })),
    deleted_at: Type.Optional(Type.String({ format: 'date-time' })),
    devices: Type.Optional(Type.Array(DeviceRequestSchema)),
    id: Type.Optional(Type.String()),
    invisible: Type.Optional(Type.Boolean()),
    language: Type.Optional(Type.String()),
    last_active: Type.Optional(Type.String({ format: 'date-time' })),
    latest_hidden_channels: Type.Optional(Type.Array(Type.String())),
    mutes: Type.Optional(Type.Array(UserMuteRequestSchema)),
    online: Type.Optional(Type.Boolean()),
    push_notifications: Type.Optional(PushNotificationSettingsRequestSchema),
    role: Type.Optional(Type.String()),
    teams: Type.Optional(Type.Array(Type.String())),
    total_unread_count: Type.Optional(Type.Number()),
    unread_channels: Type.Optional(Type.Number()),
    unread_count: Type.Optional(Type.Number()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'OwnUserRequest' },
)

export type OwnUserRequest = Static<typeof OwnUserRequestSchema>

export const ReactionRequestSchema = Type.Union([
  Type.Object(
    {
      message_id: Type.Optional(Type.String({ description: 'ID of a message user reacted to' })),
      score: Type.Optional(
        Type.Number({ description: 'Reaction score. If not specified reaction has score of 1' }),
      ),
      type: Type.String({
        maxLength: 30,
        description: "The type of reaction (e.g. 'like', 'laugh', 'wow')",
      }),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String({ description: 'ID of a user who reacted to a message' })),
    },
    { ref: 'ReactionRequest', description: 'Represents user reaction to a message' },
  ),
  Type.Null(),
])

export type ReactionRequest = Static<typeof ReactionRequestSchema>

export const MessageRequest1Schema = Type.Cyclic(
  {
    MessageRequest1Schema: Type.Object(
      {
        attachments: Type.Optional(
          Type.Array(AttachmentRequestSchema, { description: 'Array of message attachments' }),
        ),
        before_message_send_failed: Type.Optional(
          Type.Boolean({
            description:
              'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
          }),
        ),
        cid: Type.Optional(
          Type.String({ description: 'Channel unique identifier in <type>:<id> format' }),
        ),
        command: Type.Optional(Type.String({ description: 'Contains provided slash command' })),
        created_at: Type.Optional(
          Type.String({ format: 'date-time', description: 'Date/time of creation' }),
        ),
        deleted_at: Type.Optional(
          Type.String({ format: 'date-time', description: 'Date/time of deletion' }),
        ),
        html: Type.Optional(
          Type.String({
            description:
              'Contains HTML markup of the message. Can only be set when using server-side API',
          }),
        ),
        i18n: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Object with translations. Key `language` contains the original language key. Other keys contain translations',
          }),
        ),
        id: Type.Optional(
          Type.String({ description: 'Message ID is unique string identifier of the message' }),
        ),
        image_labels: Type.Optional(
          Type.Record(Type.String(), Type.Array(Type.String()), {
            description: 'Contains image moderation information',
          }),
        ),
        latest_reactions: Type.Optional(
          Type.Array(ReactionRequestSchema, {
            description: 'List of 10 latest reactions to this message',
          }),
        ),
        mentioned_users: Type.Optional(
          Type.Array(UserObjectRequestSchema, { description: 'List of mentioned users' }),
        ),
        mml: Type.String({
          description:
            'Should be empty if `text` is provided. Can only be set when using server-side API',
        }),
        own_reactions: Type.Optional(
          Type.Array(ReactionRequestSchema, {
            description: 'List of 10 latest reactions of authenticated user to this message',
          }),
        ),
        parent_id: Type.Optional(Type.String({ description: 'ID of parent message (thread)' })),
        pin_expires: Type.Optional(
          Type.String({ format: 'date-time', description: 'Date when pinned message expires' }),
        ),
        pinned: Type.Optional(Type.Boolean({ description: 'Whether message is pinned or not' })),
        pinned_at: Type.Optional(
          Type.String({ format: 'date-time', description: 'Date when message got pinned' }),
        ),
        pinned_by: Type.Optional(UserObjectRequestSchema),
        quoted_message: Type.Optional(
          Type.Ref('MessageRequest1Schema', { description: 'Contains quoted message' }),
        ),
        quoted_message_id: Type.Optional(Type.String()),
        reaction_counts: Type.Optional(
          Type.Record(Type.String(), Type.Number(), {
            description:
              'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
          }),
        ),
        reaction_scores: Type.Optional(
          Type.Record(Type.String(), Type.Number(), {
            description:
              'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
          }),
        ),
        reply_count: Type.Optional(
          Type.Number({ description: 'Number of replies to this message' }),
        ),
        shadowed: Type.Optional(
          Type.Boolean({ description: 'Whether the message was shadowed or not' }),
        ),
        show_in_channel: Type.Optional(
          Type.Boolean({
            description: 'Whether thread reply should be shown in the channel as well',
          }),
        ),
        silent: Type.Optional(Type.Boolean({ description: 'Whether message is silent or not' })),
        text: Type.String({
          description: 'Text of the message. Should be empty if `mml` is provided',
        }),
        thread_participants: Type.Optional(
          Type.Array(UserObjectRequestSchema, {
            description: 'List of users who participate in thread',
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('regular'),
              Type.Literal('ephemeral'),
              Type.Literal('error'),
              Type.Literal('reply'),
              Type.Literal('system'),
              Type.Literal('deleted'),
            ],
            { description: 'Contains type of the message' },
          ),
        ),
        updated_at: Type.Optional(
          Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
        ),
        user: Type.Optional(UserObjectRequestSchema),
      },
      { description: 'Represents any chat message' },
    ),
  },
  'MessageRequest1Schema',
  { ref: 'MessageRequest_1' },
)

export type MessageRequest1 = Static<typeof MessageRequest1Schema>

export const EventRequestSchema = Type.Object(
  {
    automoderation: Type.Optional(
      Type.Boolean({ description: 'Only applicable to `message.flagged` BaseEvent.' }),
    ),
    automoderation_scores: Type.Optional(ModerationResponseRequestSchema),
    channel: Type.Optional(ChannelResponseRequestSchema),
    channel_id: Type.Optional(Type.String()),
    channel_type: Type.Optional(Type.String()),
    cid: Type.Optional(Type.String({ description: 'Channel CID (<type>:<id>)' })),
    connection_id: Type.Optional(
      Type.String({ description: 'Only applicable to `health.check` BaseEvent' }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date/time of creation' }),
    ),
    created_by: Type.Optional(UserObjectRequestSchema),
    me: Type.Optional(OwnUserRequestSchema),
    member: Type.Optional(ChannelMemberRequestSchema),
    message: Type.Optional(MessageRequest1Schema),
    parent_id: Type.Optional(Type.String({ description: 'ID of thread. Used in typing events' })),
    reaction: Type.Optional(ReactionRequestSchema),
    reason: Type.Optional(
      Type.String({ description: 'Ban reason. Only applicable to `user.banned` BaseEvent' }),
    ),
    team: Type.Optional(Type.String()),
    type: Type.String({
      description: 'Event type. To use custom BaseEvent types see Custom Events documentation',
    }),
    user: Type.Optional(UserObjectRequestSchema),
    user_id: Type.Optional(Type.String()),
    watcher_count: Type.Optional(
      Type.Number({ description: 'Number of watchers who received this BaseEvent' }),
    ),
  },
  { ref: 'EventRequest', description: 'Represents an BaseEvent that happened in Stream Chat' },
)

export type EventRequest = Static<typeof EventRequestSchema>

export const EventResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      event: Type.Optional(EventSchema),
    },
    { ref: 'EventResponse' },
  ),
  Type.Null(),
])

export type EventResponse = Static<typeof EventResponseSchema>

export const ExportChannelsRequestSchema = Type.Union([
  Type.Object(
    {
      channels: Type.Optional(
        Type.Array(ChannelExportRequestSchema, { description: 'Export options for channels' }),
      ),
      clear_deleted_message_text: Type.Optional(
        Type.Boolean({ description: 'Set if deleted message text should be cleared' }),
      ),
      export_users: Type.Optional(Type.Boolean()),
      include_truncated_messages: Type.Optional(
        Type.Boolean({ description: 'Set if you want to include truncated messages' }),
      ),
      version: Type.Optional(Type.String()),
    },
    { ref: 'ExportChannelsRequest' },
  ),
  Type.Null(),
])

export type ExportChannelsRequest = Static<typeof ExportChannelsRequestSchema>

export const ExportChannelsResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      task_id: Type.String(),
    },
    { ref: 'ExportChannelsResponse' },
  ),
  Type.Null(),
])

export type ExportChannelsResponse = Static<typeof ExportChannelsResponseSchema>

export const ExportChannelsResultSchema = Type.Object(
  {
    path: Type.Optional(Type.String({ description: 'S3 path of result' })),
    s3_bucket_name: Type.Optional(Type.String({ description: 'S3 bucket name result' })),
    url: Type.String({ description: 'URL of result' }),
  },
  { ref: 'ExportChannelsResult' },
)

export type ExportChannelsResult = Static<typeof ExportChannelsResultSchema>

export const ExportUserResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      messages: Type.Optional(Type.Array(MessageSchema)),
      reactions: Type.Optional(Type.Array(ReactionSchema)),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'ExportUserResponse' },
  ),
  Type.Null(),
])

export type ExportUserResponse = Static<typeof ExportUserResponseSchema>

export const ExportUsersRequestSchema = Type.Union([
  Type.Object({ user_ids: Type.Array(Type.String()) }, { ref: 'ExportUsersRequest' }),
  Type.Null(),
])

export type ExportUsersRequest = Static<typeof ExportUsersRequestSchema>

export const ExportUsersResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      task_id: Type.String(),
    },
    { ref: 'ExportUsersResponse' },
  ),
  Type.Null(),
])

export type ExportUsersResponse = Static<typeof ExportUsersResponseSchema>

export const FileDeleteResponseSchema = Type.Union([
  Type.Object(
    { duration: Type.String({ description: 'Duration of the request in human-readable format' }) },
    { ref: 'FileDeleteResponse' },
  ),
  Type.Null(),
])

export type FileDeleteResponse = Static<typeof FileDeleteResponseSchema>

export const FileUploadConfigRequestSchema = Type.Object(
  {
    allowed_file_extensions: Type.Optional(Type.Array(Type.String())),
    allowed_mime_types: Type.Optional(Type.Array(Type.String())),
    blocked_file_extensions: Type.Optional(Type.Array(Type.String())),
    blocked_mime_types: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'FileUploadConfigRequest' },
)

export type FileUploadConfigRequest = Static<typeof FileUploadConfigRequestSchema>

export const OnlyUserIDRequestSchema = Type.Object(
  { id: Type.String() },
  { ref: 'OnlyUserIDRequest' },
)

export type OnlyUserIDRequest = Static<typeof OnlyUserIDRequestSchema>

export const FileUploadRequestSchema = Type.Union([
  Type.Object(
    {
      file: Type.Optional(Type.String({ description: 'file field' })),
      user: Type.Optional(OnlyUserIDRequestSchema),
    },
    { ref: 'FileUploadRequest' },
  ),
  Type.Null(),
])

export type FileUploadRequest = Static<typeof FileUploadRequestSchema>

export const FileUploadResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      file: Type.Optional(
        Type.String({
          description:
            'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
        }),
      ),
      thumb_url: Type.Optional(
        Type.String({
          description:
            'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
        }),
      ),
    },
    { ref: 'FileUploadResponse' },
  ),
  Type.Null(),
])

export type FileUploadResponse = Static<typeof FileUploadResponseSchema>

export const FirebaseConfigRequestSchema = Type.Object(
  {
    Disabled: Type.Optional(Type.Boolean({ writeOnly: true })),
    apn_template: Type.Optional(Type.String()),
    credentials_json: Type.Optional(Type.String()),
    data_template: Type.Optional(Type.String()),
    notification_template: Type.Optional(Type.String()),
    server_key: Type.Optional(Type.String()),
  },
  { ref: 'FirebaseConfigRequest' },
)

export type FirebaseConfigRequest = Static<typeof FirebaseConfigRequestSchema>

export const FlagDetailsSchema = Type.Object(
  { automod: Type.Optional(AutomodDetailsSchema) },
  { ref: 'FlagDetails' },
)

export type FlagDetails = Static<typeof FlagDetailsSchema>

export const FlagSchema = Type.Object(
  {
    approved_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of the approval' }),
    ),
    created_at: Type.String({ format: 'date-time', description: 'Date/time of creation' }),
    created_by_automod: Type.Boolean(),
    details: Type.Optional(FlagDetailsSchema),
    rejected_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of the rejection' }),
    ),
    reviewed_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of the review' }),
    ),
    target_message: Type.Optional(MessageSchema),
    target_message_id: Type.Optional(Type.String({ description: 'ID of flagged message' })),
    target_user: Type.Optional(UserObjectSchema),
    updated_at: Type.String({ format: 'date-time', description: 'Date/time of the last update' }),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'Flag', description: 'Contains information about flagged user or message' },
)

export type Flag = Static<typeof FlagSchema>

export const FlagRequestSchema = Type.Union([
  Type.Object(
    {
      target_message_id: Type.Optional(
        Type.String({ description: 'ID of the message when reporting a message' }),
      ),
      target_user_id: Type.Optional(
        Type.String({ description: 'ID of the user when reporting a user' }),
      ),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'FlagRequest' },
  ),
  Type.Null(),
])

export type FlagRequest = Static<typeof FlagRequestSchema>

export const FlagResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      flag: Type.Optional(FlagSchema),
    },
    { ref: 'FlagResponse' },
  ),
  Type.Null(),
])

export type FlagResponse = Static<typeof FlagResponseSchema>

export const GetApplicationResponseSchema = Type.Union([
  Type.Object(
    {
      app: AppSchema,
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'GetApplicationResponse' },
  ),
  Type.Null(),
])

export type GetApplicationResponse = Static<typeof GetApplicationResponseSchema>

export const GetBlockListResponseSchema = Type.Union([
  Type.Object(
    {
      blocklist: Type.Optional(BlockListSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'GetBlockListResponse' },
  ),
  Type.Null(),
])

export type GetBlockListResponse = Static<typeof GetBlockListResponseSchema>

export const GetCallTokenRequestSchema = Type.Union([
  Type.Object(
    {
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(
        Type.String({ description: '**Server-side only**. User ID which server acts upon' }),
      ),
    },
    { ref: 'GetCallTokenRequest' },
  ),
  Type.Null(),
])

export type GetCallTokenRequest = Static<typeof GetCallTokenRequestSchema>

export const GetCallTokenResponseSchema = Type.Union([
  Type.Object(
    {
      agora_app_id: Type.Optional(Type.String()),
      agora_uid: Type.Optional(Type.Number()),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      token: Type.String(),
    },
    { ref: 'GetCallTokenResponse' },
  ),
  Type.Null(),
])

export type GetCallTokenResponse = Static<typeof GetCallTokenResponseSchema>

export const GetCommandResponseSchema = Type.Union([
  Type.Object(
    {
      args: Type.String(),
      created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      description: Type.String(),
      duration: Type.String(),
      name: Type.String(),
      set: Type.String(),
      updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    },
    { ref: 'GetCommandResponse' },
  ),
  Type.Null(),
])

export type GetCommandResponse = Static<typeof GetCommandResponseSchema>

export const PermissionSchema = Type.Object(
  {
    action: Type.String({ description: 'Action name this permission is for (e.g. SendMessage)' }),
    condition: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'MongoDB style condition which decides whether or not the permission is granted',
      }),
    ),
    custom: Type.Boolean({ description: 'Whether this is a custom permission or built-in' }),
    description: Type.String({ description: 'Description of the permission' }),
    id: Type.String({ description: 'Unique permission ID' }),
    level: Type.Union([Type.Literal('app'), Type.Literal('channel')], {
      description: 'Level at which permission could be applied (app or channel)',
    }),
    name: Type.String({ description: 'Name of the permission' }),
    owner: Type.Boolean({
      description: 'Whether this permission applies to resource owner or not',
    }),
    same_team: Type.Boolean({
      description: 'Whether this permission applies to teammates (multi-tenancy mode only)',
    }),
    tags: Type.Array(Type.String(), { description: 'List of tags of the permission' }),
  },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const GetCustomPermissionResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      permission: PermissionSchema,
    },
    { ref: 'GetCustomPermissionResponse' },
  ),
  Type.Null(),
])

export type GetCustomPermissionResponse = Static<typeof GetCustomPermissionResponseSchema>

export const GetExportChannelsStatusResponseSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time' }),
      duration: Type.String(),
      error: Type.Optional(ErrorResultSchema),
      result: Type.Optional(ExportChannelsResultSchema),
      status: Type.String(),
      task_id: Type.String(),
      updated_at: Type.String({ format: 'date-time' }),
    },
    { ref: 'GetExportChannelsStatusResponse' },
  ),
  Type.Null(),
])

export type GetExportChannelsStatusResponse = Static<typeof GetExportChannelsStatusResponseSchema>

export const GetImportResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      import_task: Type.Optional(ImportTaskSchema),
    },
    { ref: 'GetImportResponse' },
  ),
  Type.Null(),
])

export type GetImportResponse = Static<typeof GetImportResponseSchema>

export const GetManyMessagesResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      messages: Type.Array(MessageSchema, { description: 'List of messages' }),
    },
    { ref: 'GetManyMessagesResponse' },
  ),
  Type.Null(),
])

export type GetManyMessagesResponse = Static<typeof GetManyMessagesResponseSchema>

export const GetOGResponseSchema = Type.Union([
  Type.Object(
    {
      actions: Type.Optional(Type.Array(ActionSchema)),
      asset_url: Type.Optional(Type.String({ description: 'URL of detected video or audio' })),
      author_icon: Type.Optional(Type.String()),
      author_link: Type.Optional(Type.String({ description: 'og:site' })),
      author_name: Type.Optional(Type.String({ description: 'og:site_name' })),
      color: Type.Optional(Type.String()),
      duration: Type.String(),
      fallback: Type.Optional(Type.String()),
      fields: Type.Optional(Type.Array(FieldSchema)),
      footer: Type.Optional(Type.String()),
      footer_icon: Type.Optional(Type.String()),
      giphy: Type.Optional(ImagesSchema),
      image_url: Type.Optional(Type.String({ description: 'URL of detected image' })),
      og_scrape_url: Type.Optional(Type.String({ description: 'extracted url from the text' })),
      original_height: Type.Optional(Type.Number()),
      original_width: Type.Optional(Type.Number()),
      pretext: Type.Optional(Type.String()),
      text: Type.Optional(Type.String({ description: 'og:description' })),
      thumb_url: Type.Optional(Type.String({ description: 'URL of detected thumb image' })),
      title: Type.Optional(Type.String({ description: 'og:title' })),
      title_link: Type.Optional(Type.String({ description: 'og:url' })),
      type: Type.Optional(
        Type.String({ description: 'Attachment type, could be empty, image, audio or video' }),
      ),
    },
    { ref: 'GetOGResponse' },
  ),
  Type.Null(),
])

export type GetOGResponse = Static<typeof GetOGResponseSchema>

export const LimitInfoSchema = Type.Object(
  {
    limit: Type.Number({ description: 'The maximum number of calls allowed for the time window' }),
    remaining: Type.Number({ description: 'The number of remaining calls in the current window' }),
    reset: Type.Number({ description: 'The Unix timestamp of the next window' }),
  },
  { ref: 'LimitInfo' },
)

export type LimitInfo = Static<typeof LimitInfoSchema>

export const GetRateLimitsResponseSchema = Type.Union([
  Type.Object(
    {
      android: Type.Optional(
        Type.Record(Type.String(), LimitInfoSchema, {
          description: 'Map of endpoint rate limits for the Android platform',
        }),
      ),
      duration: Type.String(),
      ios: Type.Optional(
        Type.Record(Type.String(), LimitInfoSchema, {
          description: 'Map of endpoint rate limits for the iOS platform',
        }),
      ),
      server_side: Type.Optional(
        Type.Record(Type.String(), LimitInfoSchema, {
          description: 'Map of endpoint rate limits for the server-side platform',
        }),
      ),
      web: Type.Optional(
        Type.Record(Type.String(), LimitInfoSchema, {
          description: 'Map of endpoint rate limits for the web platform',
        }),
      ),
    },
    { ref: 'GetRateLimitsResponse' },
  ),
  Type.Null(),
])

export type GetRateLimitsResponse = Static<typeof GetRateLimitsResponseSchema>

export const GetReactionsResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      reactions: Type.Array(ReactionSchema, { description: 'List of reactions' }),
    },
    { ref: 'GetReactionsResponse' },
  ),
  Type.Null(),
])

export type GetReactionsResponse = Static<typeof GetReactionsResponseSchema>

export const GetRepliesResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      messages: Type.Array(MessageSchema, { description: 'List of messages' }),
    },
    { ref: 'GetRepliesResponse' },
  ),
  Type.Null(),
])

export type GetRepliesResponse = Static<typeof GetRepliesResponseSchema>

export const GetTaskResponseSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time' }),
      duration: Type.String(),
      error: Type.Optional(ErrorResultSchema),
      result: Type.Optional(
        Type.Record(Type.String(), Type.Any(), {
          description: 'Result produced by task after completion',
        }),
      ),
      status: Type.String({ description: 'Current status of task' }),
      task_id: Type.String({ description: 'ID of task' }),
      updated_at: Type.String({ format: 'date-time' }),
    },
    { ref: 'GetTaskResponse' },
  ),
  Type.Null(),
])

export type GetTaskResponse = Static<typeof GetTaskResponseSchema>

export const GuestRequestSchema = Type.Union([
  Type.Object({ user: UserObjectRequestSchema }, { ref: 'GuestRequest' }),
  Type.Null(),
])

export type GuestRequest = Static<typeof GuestRequestSchema>

export const GuestResponseSchema = Type.Union([
  Type.Object(
    {
      access_token: Type.String({ description: 'Authentication token to use for guest user' }),
      duration: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'GuestResponse' },
  ),
  Type.Null(),
])

export type GuestResponse = Static<typeof GuestResponseSchema>

export const HealthCheckEventSchema = Type.Object(
  {
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    me: Type.Optional(OwnUserSchema),
    type: Type.String(),
  },
  { ref: 'HealthCheckEvent' },
)

export type HealthCheckEvent = Static<typeof HealthCheckEventSchema>

export const HideChannelRequestSchema = Type.Union([
  Type.Object(
    {
      clear_history: Type.Optional(
        Type.Boolean({ description: 'Whether to clear message history of the channel or not' }),
      ),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'HideChannelRequest' },
  ),
  Type.Null(),
])

export type HideChannelRequest = Static<typeof HideChannelRequestSchema>

export const HideChannelResponseSchema = Type.Union([
  Type.Object(
    { duration: Type.String({ description: 'Duration of the request in human-readable format' }) },
    { ref: 'HideChannelResponse' },
  ),
  Type.Null(),
])

export type HideChannelResponse = Static<typeof HideChannelResponseSchema>

export const HuaweiConfigRequestSchema = Type.Object(
  {
    Disabled: Type.Optional(Type.Boolean({ writeOnly: true })),
    id: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
  },
  { ref: 'HuaweiConfigRequest' },
)

export type HuaweiConfigRequest = Static<typeof HuaweiConfigRequestSchema>

export const ImageSizeSchema = Type.Object(
  {
    crop: Type.Union(
      [
        Type.Literal('top'),
        Type.Literal('bottom'),
        Type.Literal('left'),
        Type.Literal('right'),
        Type.Literal('center'),
      ],
      { description: 'Crop mode' },
    ),
    height: Type.Number({ description: 'Target image height' }),
    resize: Type.Union(
      [Type.Literal('clip'), Type.Literal('crop'), Type.Literal('scale'), Type.Literal('fill')],
      { description: 'Resize method' },
    ),
    width: Type.Number({ description: 'Target image width' }),
  },
  { ref: 'ImageSize' },
)

export type ImageSize = Static<typeof ImageSizeSchema>

export const ImageSizeRequestSchema = Type.Object(
  {
    crop: Type.Optional(
      Type.Union(
        [
          Type.Literal('top'),
          Type.Literal('bottom'),
          Type.Literal('left'),
          Type.Literal('right'),
          Type.Literal('center'),
        ],
        { description: 'Crop mode' },
      ),
    ),
    height: Type.Optional(Type.Number({ description: 'Target image height' })),
    resize: Type.Optional(
      Type.Union(
        [Type.Literal('clip'), Type.Literal('crop'), Type.Literal('scale'), Type.Literal('fill')],
        { description: 'Resize method' },
      ),
    ),
    width: Type.Optional(Type.Number({ description: 'Target image width' })),
  },
  { ref: 'ImageSizeRequest' },
)

export type ImageSizeRequest = Static<typeof ImageSizeRequestSchema>

export const ImageUploadRequestSchema = Type.Union([
  Type.Object(
    {
      file: Type.Optional(Type.String()),
      upload_sizes: Type.Optional(
        Type.Array(ImageSizeRequestSchema, {
          description: 'field with JSON-encoded array of image size configurations',
        }),
      ),
      user: Type.Optional(OnlyUserIDRequestSchema),
    },
    { ref: 'ImageUploadRequest' },
  ),
  Type.Null(),
])

export type ImageUploadRequest = Static<typeof ImageUploadRequestSchema>

export const ImageUploadResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      file: Type.Optional(
        Type.String({
          description:
            'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
        }),
      ),
      thumb_url: Type.Optional(
        Type.String({
          description:
            'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
        }),
      ),
      upload_sizes: Type.Optional(Type.Array(ImageSizeSchema)),
    },
    { ref: 'ImageUploadResponse' },
  ),
  Type.Null(),
])

export type ImageUploadResponse = Static<typeof ImageUploadResponseSchema>

export const ListBlockListResponseSchema = Type.Union([
  Type.Object(
    {
      blocklists: Type.Array(BlockListSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'ListBlockListResponse' },
  ),
  Type.Null(),
])

export type ListBlockListResponse = Static<typeof ListBlockListResponseSchema>

export const ListChannelTypesResponseSchema = Type.Union([
  Type.Object(
    {
      channel_types: Type.Record(Type.String(), ChannelTypeConfigSchema, {
        description: 'Object with all channel types',
      }),
      duration: Type.String(),
    },
    { ref: 'ListChannelTypesResponse' },
  ),
  Type.Null(),
])

export type ListChannelTypesResponse = Static<typeof ListChannelTypesResponseSchema>

export const ListCommandsResponseSchema = Type.Union([
  Type.Object(
    {
      commands: Type.Array(CommandSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'ListCommandsResponse' },
  ),
  Type.Null(),
])

export type ListCommandsResponse = Static<typeof ListCommandsResponseSchema>

export const ListDevicesResponseSchema = Type.Union([
  Type.Object(
    {
      devices: Type.Array(DeviceSchema, { description: 'List of devices' }),
      duration: Type.String(),
    },
    { ref: 'ListDevicesResponse' },
  ),
  Type.Null(),
])

export type ListDevicesResponse = Static<typeof ListDevicesResponseSchema>

export const ListImportsResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      import_tasks: Type.Array(ImportTaskSchema),
    },
    { ref: 'ListImportsResponse' },
  ),
  Type.Null(),
])

export type ListImportsResponse = Static<typeof ListImportsResponseSchema>

export const ListPermissionsResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      permissions: Type.Array(PermissionSchema),
    },
    { ref: 'ListPermissionsResponse' },
  ),
  Type.Null(),
])

export type ListPermissionsResponse = Static<typeof ListPermissionsResponseSchema>

export const ListPushProvidersResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      push_providers: Type.Array(PushProviderSchema),
    },
    { ref: 'ListPushProvidersResponse' },
  ),
  Type.Null(),
])

export type ListPushProvidersResponse = Static<typeof ListPushProvidersResponseSchema>

export const ListRolesResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      roles: Type.Array(RoleSchema),
    },
    { ref: 'ListRolesResponse' },
  ),
  Type.Null(),
])

export type ListRolesResponse = Static<typeof ListRolesResponseSchema>

export const MarkChannelsReadRequestSchema = Type.Union([
  Type.Object(
    { user: Type.Optional(UserObjectRequestSchema), user_id: Type.Optional(Type.String()) },
    { ref: 'MarkChannelsReadRequest' },
  ),
  Type.Null(),
])

export type MarkChannelsReadRequest = Static<typeof MarkChannelsReadRequestSchema>

export const MarkReadRequestSchema = Type.Union([
  Type.Object(
    {
      message_id: Type.Optional(
        Type.String({ description: 'ID of the message that is considered last read by client' }),
      ),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'MarkReadRequest' },
  ),
  Type.Null(),
])

export type MarkReadRequest = Static<typeof MarkReadRequestSchema>

export const MarkReadResponseSchema = Type.Union([
  Type.Object(
    { duration: Type.String(), event: Type.Optional(EventSchema) },
    { ref: 'MarkReadResponse' },
  ),
  Type.Null(),
])

export type MarkReadResponse = Static<typeof MarkReadResponseSchema>

export const MarkUnreadRequestSchema = Type.Union([
  Type.Object(
    {
      message_id: Type.String({
        description: 'ID of the message from where the channel is marked unread',
      }),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'MarkUnreadRequest' },
  ),
  Type.Null(),
])

export type MarkUnreadRequest = Static<typeof MarkUnreadRequestSchema>

export const MemberAddedEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      member: Type.Optional(ChannelMemberSchema),
      team: Type.Optional(Type.String()),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'MemberAddedEvent' },
  ),
  Type.Null(),
])

export type MemberAddedEvent = Static<typeof MemberAddedEventSchema>

export const MemberRemovedEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      member: Type.Optional(ChannelMemberSchema),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'MemberRemovedEvent' },
  ),
  Type.Null(),
])

export type MemberRemovedEvent = Static<typeof MemberRemovedEventSchema>

export const MemberUpdatedEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      member: Type.Optional(ChannelMemberSchema),
      team: Type.Optional(Type.String()),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'MemberUpdatedEvent' },
  ),
  Type.Null(),
])

export type MemberUpdatedEvent = Static<typeof MemberUpdatedEventSchema>

export const MembersResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      members: Type.Array(ChannelMemberSchema, { description: 'List of found members' }),
    },
    { ref: 'MembersResponse' },
  ),
  Type.Null(),
])

export type MembersResponse = Static<typeof MembersResponseSchema>

export const MessageActionRequestSchema = Type.Union([
  Type.Object(
    {
      ID: Type.Optional(Type.String({ writeOnly: true })),
      form_data: Type.Record(Type.String(), Type.String(), {
        description: 'Data to execute command with',
      }),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'MessageActionRequest' },
  ),
  Type.Null(),
])

export type MessageActionRequest = Static<typeof MessageActionRequestSchema>

export const MessageDeletedEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      hard_delete: Type.Boolean(),
      message: Type.Optional(MessageSchema),
      team: Type.Optional(Type.String()),
      thread_participants: Type.Optional(Type.Array(UserObjectSchema)),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'MessageDeletedEvent' },
  ),
  Type.Null(),
])

export type MessageDeletedEvent = Static<typeof MessageDeletedEventSchema>

export const MessageFlagSchema = Type.Union([
  Type.Object(
    {
      approved_at: Type.Optional(Type.String({ format: 'date-time' })),
      created_at: Type.String({ format: 'date-time' }),
      created_by_automod: Type.Boolean(),
      message: Type.Optional(MessageSchema),
      moderation_result: Type.Optional(MessageModerationResultSchema),
      rejected_at: Type.Optional(Type.String({ format: 'date-time' })),
      reviewed_at: Type.Optional(Type.String({ format: 'date-time' })),
      reviewed_by: Type.Optional(UserObjectSchema),
      updated_at: Type.String({ format: 'date-time' }),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'MessageFlag' },
  ),
  Type.Null(),
])

export type MessageFlag = Static<typeof MessageFlagSchema>

export const MessageFlaggedEventSchema = Type.Union([
  Type.Object(
    {
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      flag: Type.Optional(FlagSchema),
      message: Type.Optional(MessageSchema),
      thread_participants: Type.Optional(Type.Array(UserObjectSchema)),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'MessageFlaggedEvent' },
  ),
  Type.Null(),
])

export type MessageFlaggedEvent = Static<typeof MessageFlaggedEventSchema>

export const MessageNewEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      message: Type.Optional(MessageSchema),
      team: Type.Optional(Type.String()),
      thread_participants: Type.Optional(Type.Array(UserObjectSchema)),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
      watcher_count: Type.Number(),
    },
    { ref: 'MessageNewEvent' },
  ),
  Type.Null(),
])

export type MessageNewEvent = Static<typeof MessageNewEventSchema>

export const MessageReadEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      team: Type.Optional(Type.String()),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'MessageReadEvent' },
  ),
  Type.Null(),
])

export type MessageReadEvent = Static<typeof MessageReadEventSchema>

export const MessageRequestSchema = Type.Object(
  {
    attachments: Type.Array(AttachmentRequestSchema, {
      description: 'Array of message attachments',
    }),
    cid: Type.Optional(
      Type.Array(Type.Number(), { description: 'Channel unique identifier in <type>:<id> format' }),
    ),
    html: Type.Optional(
      Type.String({
        description:
          'Contains HTML markup of the message. Can only be set when using server-side API',
      }),
    ),
    id: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Message ID is unique string identifier of the message',
      }),
    ),
    mentioned_users: Type.Optional(
      Type.Array(Type.String(), { description: 'List of mentioned users' }),
    ),
    mml: Type.Optional(
      Type.String({
        description:
          'Should be empty if `text` is provided. Can only be set when using server-side API',
      }),
    ),
    parent: Type.Optional(Type.Array(Type.Number())),
    parent_id: Type.Optional(Type.String({ description: 'ID of parent message (thread)' })),
    pin_expires: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date when pinned message expires' }),
    ),
    pinned: Type.Optional(Type.Boolean({ description: 'Whether message is pinned or not' })),
    pinned_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Date when message got pinned' }),
        Type.Null(),
      ]),
    ),
    pinned_by: Type.Optional(
      Type.Array(Type.Number(), { description: 'Contains user who pinned the message' }),
    ),
    quoted_message_id: Type.Optional(Type.String()),
    reaction_scores: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
      }),
    ),
    show_in_channel: Type.Optional(
      Type.Boolean({ description: 'Whether thread reply should be shown in the channel as well' }),
    ),
    silent: Type.Optional(Type.Boolean({ description: 'Whether message is silent or not' })),
    text: Type.Optional(
      Type.String({ description: 'Text of the message. Should be empty if `mml` is provided' }),
    ),
    user: Type.Optional(UserObjectRequestSchema),
    user_id: Type.Optional(Type.String()),
  },
  { ref: 'MessageRequest', description: 'Represents any chat message' },
)

export type MessageRequest = Static<typeof MessageRequestSchema>

export const MessageResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      message: Type.Optional(MessageSchema),
    },
    { ref: 'MessageResponse' },
  ),
  Type.Null(),
])

export type MessageResponse = Static<typeof MessageResponseSchema>

export const MessageUnblockedEventSchema = Type.Object(
  {
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    message: Type.Optional(MessageSchema),
    thread_participants: Type.Optional(Type.Array(UserObjectSchema)),
    type: Type.String(),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'MessageUnblockedEvent' },
)

export type MessageUnblockedEvent = Static<typeof MessageUnblockedEventSchema>

export const MessageUpdatedEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      message: Type.Optional(MessageSchema),
      team: Type.Optional(Type.String()),
      thread_participants: Type.Optional(Type.Array(UserObjectSchema)),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'MessageUpdatedEvent' },
  ),
  Type.Null(),
])

export type MessageUpdatedEvent = Static<typeof MessageUpdatedEventSchema>

export const MessageWithPendingMetadataResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      message: Type.Optional(MessageSchema),
      pending_message_metadata: Type.Optional(
        Type.Record(Type.String(), Type.String(), {
          description: 'Metadata attached to a message while it is pending',
        }),
      ),
    },
    { ref: 'MessageWithPendingMetadataResponse' },
  ),
  Type.Null(),
])

export type MessageWithPendingMetadataResponse = Static<
  typeof MessageWithPendingMetadataResponseSchema
>

export const MuteChannelRequestSchema = Type.Union([
  Type.Object(
    {
      channel_cids: Type.Array(Type.String(), {
        description: 'Channel CIDs to mute (if multiple channels)',
      }),
      expiration: Type.Optional(Type.Number({ description: 'Duration of mute in milliseconds' })),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
      channel_cid: Type.Unknown(),
    },
    { ref: 'MuteChannelRequest' },
  ),
  Type.Null(),
])

export type MuteChannelRequest = Static<typeof MuteChannelRequestSchema>

export const MuteChannelResponseSchema = Type.Union([
  Type.Object(
    {
      channel_mute: Type.Optional(ChannelMuteSchema),
      channel_mutes: Type.Optional(
        Type.Array(ChannelMuteSchema, {
          description: 'Object with mutes (if multiple channels were muted)',
        }),
      ),
      duration: Type.String(),
      own_user: Type.Optional(OwnUserSchema),
    },
    { ref: 'MuteChannelResponse' },
  ),
  Type.Null(),
])

export type MuteChannelResponse = Static<typeof MuteChannelResponseSchema>

export const MuteUserRequestSchema = Type.Union([
  Type.Object(
    {
      target_ids: Type.Array(Type.String(), {
        description: 'User IDs to mute (if multiple users)',
      }),
      timeout: Type.Optional(
        Type.Number({ minimum: 0, description: 'Duration of mute in minutes' }),
      ),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
      target_id: Type.Unknown(),
    },
    { ref: 'MuteUserRequest' },
  ),
  Type.Null(),
])

export type MuteUserRequest = Static<typeof MuteUserRequestSchema>

export const MuteUserResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      mute: Type.Optional(UserMuteSchema),
      mutes: Type.Optional(
        Type.Array(UserMuteSchema, {
          description: 'Object with mutes (if multiple users were muted)',
        }),
      ),
      own_user: Type.Optional(OwnUserSchema),
    },
    { ref: 'MuteUserResponse' },
  ),
  Type.Null(),
])

export type MuteUserResponse = Static<typeof MuteUserResponseSchema>

export const NotificationAddedToChannelEventSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    member: Type.Optional(ChannelMemberSchema),
    type: Type.String(),
  },
  { ref: 'NotificationAddedToChannelEvent' },
)

export type NotificationAddedToChannelEvent = Static<typeof NotificationAddedToChannelEventSchema>

export const NotificationChannelDeletedEventSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    team: Type.Optional(Type.String()),
    type: Type.String(),
  },
  { ref: 'NotificationChannelDeletedEvent' },
)

export type NotificationChannelDeletedEvent = Static<typeof NotificationChannelDeletedEventSchema>

export const NotificationChannelMutesUpdatedEventSchema = Type.Object(
  { created_at: Type.String({ format: 'date-time' }), me: OwnUserSchema, type: Type.String() },
  { ref: 'NotificationChannelMutesUpdatedEvent' },
)

export type NotificationChannelMutesUpdatedEvent = Static<
  typeof NotificationChannelMutesUpdatedEventSchema
>

export const NotificationChannelTruncatedEventSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    type: Type.String(),
  },
  { ref: 'NotificationChannelTruncatedEvent' },
)

export type NotificationChannelTruncatedEvent = Static<
  typeof NotificationChannelTruncatedEventSchema
>

export const NotificationInviteAcceptedEventSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    member: Type.Optional(ChannelMemberSchema),
    type: Type.String(),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'NotificationInviteAcceptedEvent' },
)

export type NotificationInviteAcceptedEvent = Static<typeof NotificationInviteAcceptedEventSchema>

export const NotificationInviteRejectedEventSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    member: Type.Optional(ChannelMemberSchema),
    type: Type.String(),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'NotificationInviteRejectedEvent' },
)

export type NotificationInviteRejectedEvent = Static<typeof NotificationInviteRejectedEventSchema>

export const NotificationInvitedEventSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    member: Type.Optional(ChannelMemberSchema),
    type: Type.String(),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'NotificationInvitedEvent' },
)

export type NotificationInvitedEvent = Static<typeof NotificationInvitedEventSchema>

export const NotificationMarkReadEventSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    team: Type.Optional(Type.String()),
    total_unread_count: Type.Number(),
    type: Type.String(),
    unread_channels: Type.Number(),
    unread_count: Type.Number(),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'NotificationMarkReadEvent' },
)

export type NotificationMarkReadEvent = Static<typeof NotificationMarkReadEventSchema>

export const NotificationMarkUnreadEventSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    team: Type.Optional(Type.String()),
    total_unread_count: Type.Number(),
    type: Type.String(),
    unread_channels: Type.Number(),
    unread_count: Type.Number(),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'NotificationMarkUnreadEvent' },
)

export type NotificationMarkUnreadEvent = Static<typeof NotificationMarkUnreadEventSchema>

export const NotificationMutesUpdatedEventSchema = Type.Object(
  { created_at: Type.String({ format: 'date-time' }), me: OwnUserSchema, type: Type.String() },
  { ref: 'NotificationMutesUpdatedEvent' },
)

export type NotificationMutesUpdatedEvent = Static<typeof NotificationMutesUpdatedEventSchema>

export const NotificationNewMessageEventSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    message: MessageSchema,
    team: Type.Optional(Type.String()),
    type: Type.String(),
  },
  { ref: 'NotificationNewMessageEvent' },
)

export type NotificationNewMessageEvent = Static<typeof NotificationNewMessageEventSchema>

export const NotificationRemovedFromChannelEventSchema = Type.Object(
  {
    channel: Type.Optional(ChannelResponseSchema),
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    member: Type.Optional(ChannelMemberSchema),
    type: Type.String(),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'NotificationRemovedFromChannelEvent' },
)

export type NotificationRemovedFromChannelEvent = Static<
  typeof NotificationRemovedFromChannelEventSchema
>

export const PushConfigRequestSchema = Type.Object(
  {
    offline_only: Type.Optional(Type.Boolean()),
    version: Type.Optional(Type.Union([Type.Literal('v1'), Type.Literal('v2')])),
  },
  { ref: 'PushConfigRequest' },
)

export type PushConfigRequest = Static<typeof PushConfigRequestSchema>

export const PushProviderRequestSchema = Type.Object(
  {
    apn_auth_key: Type.Optional(Type.String()),
    apn_auth_type: Type.Optional(Type.String()),
    apn_development: Type.Optional(Type.Boolean()),
    apn_host: Type.Optional(Type.String()),
    apn_key_id: Type.Optional(Type.String()),
    apn_notification_template: Type.Optional(Type.String()),
    apn_p12_cert: Type.Optional(Type.String()),
    apn_team_id: Type.Optional(Type.String()),
    apn_topic: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String({ maxLength: 128 })),
    disabled_at: Type.Optional(Type.String({ format: 'date-time' })),
    disabled_reason: Type.Optional(Type.String({ maxLength: 255 })),
    firebase_apn_template: Type.Optional(Type.String()),
    firebase_credentials: Type.Optional(Type.String()),
    firebase_data_template: Type.Optional(Type.String()),
    firebase_notification_template: Type.Optional(Type.String()),
    firebase_server_key: Type.Optional(Type.String()),
    huawei_app_id: Type.Optional(Type.String()),
    huawei_app_secret: Type.Optional(Type.String()),
    name: Type.String({ minLength: 1, maxLength: 36 }),
    type: Type.Optional(Type.Number()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    xiaomi_app_secret: Type.Optional(Type.String()),
    xiaomi_package_name: Type.Optional(Type.String()),
  },
  { ref: 'PushProviderRequest' },
)

export type PushProviderRequest = Static<typeof PushProviderRequestSchema>

export const SortParamSchema = Type.Union([
  Type.Object(
    { direction: Type.Optional(Type.Number()), field: Type.Optional(Type.String()) },
    { ref: 'SortParam' },
  ),
  Type.Null(),
])

export type SortParam = Static<typeof SortParamSchema>

export const QueryBannedUsersRequestSchema = Type.Object(
  {
    created_at_after: Type.Optional(Type.String({ format: 'date-time' })),
    created_at_after_or_equal: Type.Optional(Type.String({ format: 'date-time' })),
    created_at_before: Type.Optional(Type.String({ format: 'date-time' })),
    created_at_before_or_equal: Type.Optional(Type.String({ format: 'date-time' })),
    filter_conditions: Type.Record(Type.String(), Type.Any()),
    limit: Type.Optional(Type.Number({ maximum: 300 })),
    offset: Type.Optional(Type.Number({ maximum: 10000 })),
    sort: Type.Optional(Type.Array(SortParamSchema)),
    user: Type.Optional(UserObjectSchema),
    user_id: Type.Optional(
      Type.String({ description: '**Server-side only**. User ID which server acts upon' }),
    ),
  },
  { ref: 'QueryBannedUsersRequest' },
)

export type QueryBannedUsersRequest = Static<typeof QueryBannedUsersRequestSchema>

export const QueryBannedUsersResponseSchema = Type.Union([
  Type.Object(
    {
      bans: Type.Array(BanResponseSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'QueryBannedUsersResponse' },
  ),
  Type.Null(),
])

export type QueryBannedUsersResponse = Static<typeof QueryBannedUsersResponseSchema>

export const QueryCampaignsRequestSchema = Type.Object(
  {
    filter_conditions: Type.Record(Type.String(), Type.Any()),
    limit: Type.Optional(Type.Number({ minimum: 1, maximum: 20 })),
    sort: Type.Optional(CampaignSortSchema),
  },
  { ref: 'QueryCampaignsRequest' },
)

export type QueryCampaignsRequest = Static<typeof QueryCampaignsRequestSchema>

export const QueryCampaignsResponseSchema = Type.Union([
  Type.Object(
    {
      campaigns: Type.Array(CampaignSchema),
      channels: Type.Record(Type.String(), ChannelSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      segments: Type.Record(Type.String(), SegmentSchema),
      users: Type.Record(Type.String(), UserObjectSchema),
    },
    { ref: 'QueryCampaignsResponse' },
  ),
  Type.Null(),
])

export type QueryCampaignsResponse = Static<typeof QueryCampaignsResponseSchema>

export const SortParamRequestSchema = Type.Union([
  Type.Object(
    { direction: Type.Optional(Type.Number()), field: Type.Optional(Type.String()) },
    { ref: 'SortParamRequest' },
  ),
  Type.Null(),
])

export type SortParamRequest = Static<typeof SortParamRequestSchema>

export const QueryChannelsRequestSchema = Type.Union([
  Type.Object(
    {
      client_id: Type.Optional(Type.String()),
      connection_id: Type.Optional(Type.String()),
      filter_conditions: Type.Optional(Type.Record(Type.String(), Type.Any())),
      limit: Type.Optional(Type.Number({ description: 'Number of channels to limit' })),
      member_limit: Type.Optional(
        Type.Number({ minimum: 0, maximum: 100, description: 'Number of members to limit' }),
      ),
      message_limit: Type.Optional(
        Type.Number({ minimum: 0, description: 'Number of messages to limit' }),
      ),
      offset: Type.Optional(Type.Number({ description: 'Channel pagination offset' })),
      presence: Type.Optional(Type.Boolean()),
      sort: Type.Array(SortParamRequestSchema, { description: 'List of sort parameters' }),
      state: Type.Optional(Type.Boolean({ description: 'Whether to update channel state or not' })),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
      watch: Type.Optional(
        Type.Boolean({ description: 'Whether to start watching found channels or not' }),
      ),
    },
    { ref: 'QueryChannelsRequest' },
  ),
  Type.Null(),
])

export type QueryChannelsRequest = Static<typeof QueryChannelsRequestSchema>

export const QueryMembersRequestSchema = Type.Object(
  {
    created_at_after: Type.Optional(Type.String({ format: 'date-time' })),
    created_at_after_or_equal: Type.Optional(Type.String({ format: 'date-time' })),
    created_at_before: Type.Optional(Type.String({ format: 'date-time' })),
    created_at_before_or_equal: Type.Optional(Type.String({ format: 'date-time' })),
    filter_conditions: Type.Record(Type.String(), Type.Any(), {
      description: 'Filter to apply to members',
    }),
    id: Type.Optional(Type.String({ maxLength: 64, description: 'Channel ID to interact with' })),
    limit: Type.Optional(
      Type.Number({ minimum: 0, maximum: 300, description: 'Number of records to return' }),
    ),
    members: Type.Optional(
      Type.Array(ChannelMemberSchema, {
        description: 'List of members to search in distinct channels',
      }),
    ),
    offset: Type.Optional(
      Type.Number({ maximum: 10000, description: 'Number of records to offset' }),
    ),
    sort: Type.Optional(Type.Array(SortParamSchema, { description: 'Array of sort parameters' })),
    type: Type.String({ maxLength: 64, description: 'Channel type to interact with' }),
    user: Type.Optional(UserObjectSchema),
    user_id: Type.Optional(Type.String()),
    user_id_gt: Type.Optional(Type.String()),
    user_id_gte: Type.Optional(Type.String()),
    user_id_lt: Type.Optional(Type.String()),
    user_id_lte: Type.Optional(Type.String()),
  },
  { ref: 'QueryMembersRequest' },
)

export type QueryMembersRequest = Static<typeof QueryMembersRequestSchema>

export const QueryMessageFlagsRequestSchema = Type.Object(
  {
    filter_conditions: Type.Optional(Type.Record(Type.String(), Type.Any())),
    limit: Type.Optional(Type.Number({ minimum: 0, maximum: 300 })),
    offset: Type.Optional(Type.Number({ maximum: 10000 })),
    user: Type.Optional(UserObjectSchema),
    user_id: Type.Optional(
      Type.String({ description: '**Server-side only**. User ID which server acts upon' }),
    ),
  },
  { ref: 'QueryMessageFlagsRequest' },
)

export type QueryMessageFlagsRequest = Static<typeof QueryMessageFlagsRequestSchema>

export const QueryMessageFlagsResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      flags: Type.Array(MessageFlagSchema),
    },
    { ref: 'QueryMessageFlagsResponse' },
  ),
  Type.Null(),
])

export type QueryMessageFlagsResponse = Static<typeof QueryMessageFlagsResponseSchema>

export const QueryRecipientsRequestSchema = Type.Object(
  {
    filter_conditions: Type.Record(Type.String(), Type.Any()),
    limit: Type.Optional(Type.Number({ minimum: 1, maximum: 20 })),
    sort: Type.Optional(CampaignSortSchema),
  },
  { ref: 'QueryRecipientsRequest' },
)

export type QueryRecipientsRequest = Static<typeof QueryRecipientsRequestSchema>

export const RecipientSchema = Type.Union([
  Type.Object(
    {
      campaign_id: Type.String(),
      channel_cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      details: Type.String(),
      message_id: Type.String(),
      receiver_id: Type.String(),
      status: Type.String(),
      updated_at: Type.String({ format: 'date-time' }),
    },
    { ref: 'Recipient' },
  ),
  Type.Null(),
])

export type Recipient = Static<typeof RecipientSchema>

export const QueryRecipientsResponseSchema = Type.Union([
  Type.Object(
    {
      campaigns: Type.Record(Type.String(), CampaignSchema),
      channels: Type.Record(Type.String(), ChannelSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      recipients: Type.Array(RecipientSchema),
      segments: Type.Record(Type.String(), SegmentSchema),
      users: Type.Record(Type.String(), UserObjectSchema),
    },
    { ref: 'QueryRecipientsResponse' },
  ),
  Type.Null(),
])

export type QueryRecipientsResponse = Static<typeof QueryRecipientsResponseSchema>

export const QuerySegmentsRequestSchema = Type.Object(
  {
    filter_conditions: Type.Record(Type.String(), Type.Any()),
    limit: Type.Optional(Type.Number({ minimum: 1, maximum: 20 })),
    sort: Type.Optional(CampaignSortSchema),
  },
  { ref: 'QuerySegmentsRequest' },
)

export type QuerySegmentsRequest = Static<typeof QuerySegmentsRequestSchema>

export const QuerySegmentsResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      segments: Type.Array(SegmentSchema),
    },
    { ref: 'QuerySegmentsResponse' },
  ),
  Type.Null(),
])

export type QuerySegmentsResponse = Static<typeof QuerySegmentsResponseSchema>

export const QueryUsersRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    connection_id: Type.Optional(Type.String()),
    filter_conditions: Type.Record(Type.String(), Type.Any(), { description: 'User filters' }),
    id_gt: Type.Optional(Type.String()),
    id_gte: Type.Optional(Type.String()),
    id_lt: Type.Optional(Type.String()),
    id_lte: Type.Optional(Type.String()),
    limit: Type.Optional(Type.Number({ minimum: 0, maximum: 100 })),
    offset: Type.Optional(Type.Number({ maximum: 1000 })),
    presence: Type.Optional(Type.Boolean({ description: 'Request user presence status' })),
    sort: Type.Array(SortParamSchema, { description: 'Array of sort parameters' }),
    user: Type.Optional(UserObjectSchema),
    user_id: Type.Optional(Type.String()),
  },
  { ref: 'QueryUsersRequest' },
)

export type QueryUsersRequest = Static<typeof QueryUsersRequestSchema>

export const ReactionDeletedEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      message: Type.Optional(MessageSchema),
      reaction: Type.Optional(ReactionSchema),
      team: Type.Optional(Type.String()),
      thread_participants: Type.Optional(Type.Array(UserObjectSchema)),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'ReactionDeletedEvent' },
  ),
  Type.Null(),
])

export type ReactionDeletedEvent = Static<typeof ReactionDeletedEventSchema>

export const ReactionNewEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      message: Type.Optional(MessageSchema),
      reaction: Type.Optional(ReactionSchema),
      team: Type.Optional(Type.String()),
      thread_participants: Type.Optional(Type.Array(UserObjectSchema)),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'ReactionNewEvent' },
  ),
  Type.Null(),
])

export type ReactionNewEvent = Static<typeof ReactionNewEventSchema>

export const ReactionRemovalResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      message: Type.Optional(MessageSchema),
      reaction: Type.Optional(ReactionSchema),
    },
    { ref: 'ReactionRemovalResponse' },
  ),
  Type.Null(),
])

export type ReactionRemovalResponse = Static<typeof ReactionRemovalResponseSchema>

export const ReactionResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      message: Type.Optional(MessageSchema),
      reaction: Type.Optional(ReactionSchema),
    },
    { ref: 'ReactionResponse' },
  ),
  Type.Null(),
])

export type ReactionResponse = Static<typeof ReactionResponseSchema>

export const ReactionUpdatedEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      message: MessageSchema,
      reaction: ReactionSchema,
      team: Type.Optional(Type.String()),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'ReactionUpdatedEvent' },
  ),
  Type.Null(),
])

export type ReactionUpdatedEvent = Static<typeof ReactionUpdatedEventSchema>

export const ReactivateUserRequestSchema = Type.Union([
  Type.Object(
    {
      created_by_id: Type.Optional(
        Type.String({ description: "ID of the user who's reactivating the user" }),
      ),
      name: Type.Optional(
        Type.String({ description: 'Set this field to put new name for the user' }),
      ),
      restore_messages: Type.Optional(
        Type.Boolean({ description: 'Restore previously deleted messages' }),
      ),
      user_id: Type.String(),
    },
    { ref: 'ReactivateUserRequest' },
  ),
  Type.Null(),
])

export type ReactivateUserRequest = Static<typeof ReactivateUserRequestSchema>

export const ReactivateUserResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'ReactivateUserResponse' },
  ),
  Type.Null(),
])

export type ReactivateUserResponse = Static<typeof ReactivateUserResponseSchema>

export const ReactivateUsersRequestSchema = Type.Union([
  Type.Object(
    {
      created_by_id: Type.Optional(
        Type.String({ description: "ID of the user who's reactivating the users" }),
      ),
      restore_messages: Type.Optional(
        Type.Boolean({ description: 'Restore previously deleted messages' }),
      ),
      user_ids: Type.Array(Type.String(), { description: 'User IDs to reactivate' }),
    },
    { ref: 'ReactivateUsersRequest' },
  ),
  Type.Null(),
])

export type ReactivateUsersRequest = Static<typeof ReactivateUsersRequestSchema>

export const ReactivateUsersResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      task_id: Type.String(),
    },
    { ref: 'ReactivateUsersResponse' },
  ),
  Type.Null(),
])

export type ReactivateUsersResponse = Static<typeof ReactivateUsersResponseSchema>

export const ResponseSchema = Type.Union([
  Type.Object(
    { duration: Type.String({ description: 'Duration of the request in human-readable format' }) },
    { ref: 'Response' },
  ),
  Type.Null(),
])

export type Response = Static<typeof ResponseSchema>

export const RestoreUsersRequestSchema = Type.Union([
  Type.Object({ user_ids: Type.Array(Type.String()) }, { ref: 'RestoreUsersRequest' }),
  Type.Null(),
])

export type RestoreUsersRequest = Static<typeof RestoreUsersRequestSchema>

export const ResumeCampaignRequestSchema = Type.Object({}, { ref: 'ResumeCampaignRequest' })

export type ResumeCampaignRequest = Static<typeof ResumeCampaignRequestSchema>

export const ResumeCampaignResponseSchema = Type.Union([
  Type.Object(
    {
      campaign: Type.Optional(CampaignSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'ResumeCampaignResponse' },
  ),
  Type.Null(),
])

export type ResumeCampaignResponse = Static<typeof ResumeCampaignResponseSchema>

export const ScheduleCampaignRequestSchema = Type.Union([
  Type.Object(
    { scheduled_for: Type.Optional(Type.Number({ minimum: 0 })) },
    { ref: 'ScheduleCampaignRequest' },
  ),
  Type.Null(),
])

export type ScheduleCampaignRequest = Static<typeof ScheduleCampaignRequestSchema>

export const ScheduleCampaignResponseSchema = Type.Union([
  Type.Object(
    {
      campaign: Type.Optional(CampaignSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'ScheduleCampaignResponse' },
  ),
  Type.Null(),
])

export type ScheduleCampaignResponse = Static<typeof ScheduleCampaignResponseSchema>

export const SearchRequestSchema = Type.Object(
  {
    filter_conditions: Type.Record(Type.String(), Type.Any(), {
      description: 'Channel filter conditions',
    }),
    limit: Type.Optional(Type.Number({ description: 'Number of messages to return' })),
    message_filter_conditions: Type.Optional(
      Type.Record(Type.String(), Type.Any(), { description: 'Message filter conditions' }),
    ),
    next: Type.Optional(
      Type.String({ description: 'Pagination parameter. Cannot be used with non-zero offset.' }),
    ),
    offset: Type.Optional(
      Type.Number({ description: 'Pagination offset. Cannot be used with sort or next.' }),
    ),
    query: Type.Optional(Type.String({ description: 'Search phrase' })),
    sort: Type.Optional(
      Type.Array(SortParamSchema, {
        description: 'Sort parameters. Cannot be used with non-zero offset',
      }),
    ),
  },
  { ref: 'SearchRequest' },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const SearchResultMessageSchema = Type.Object(
  {
    attachments: Type.Array(AttachmentSchema),
    before_message_send_failed: Type.Optional(Type.Boolean()),
    channel: Type.Optional(ChannelResponseSchema),
    cid: Type.String(),
    command: Type.Optional(Type.String()),
    created_at: Type.String({ format: 'date-time' }),
    deleted_at: Type.Optional(Type.String({ format: 'date-time' })),
    html: Type.String(),
    i18n: Type.Optional(Type.Record(Type.String(), Type.String())),
    id: Type.String(),
    image_labels: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    latest_reactions: Type.Array(ReactionSchema),
    mentioned_users: Type.Array(UserObjectSchema),
    mml: Type.Optional(Type.String()),
    own_reactions: Type.Array(ReactionSchema),
    parent_id: Type.Optional(Type.String()),
    pin_expires: Type.Optional(Type.String({ format: 'date-time' })),
    pinned: Type.Boolean(),
    pinned_at: Type.Optional(Type.String({ format: 'date-time' })),
    pinned_by: Type.Optional(UserObjectSchema),
    quoted_message: Type.Optional(MessageSchema),
    quoted_message_id: Type.Optional(Type.String()),
    reaction_counts: Type.Record(Type.String(), Type.Number()),
    reaction_scores: Type.Record(Type.String(), Type.Number()),
    reply_count: Type.Number(),
    shadowed: Type.Boolean(),
    show_in_channel: Type.Optional(Type.Boolean()),
    silent: Type.Boolean(),
    text: Type.String(),
    thread_participants: Type.Optional(Type.Array(UserObjectSchema)),
    type: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'SearchResultMessage' },
)

export type SearchResultMessage = Static<typeof SearchResultMessageSchema>

export const SearchResultSchema = Type.Union([
  Type.Object({ message: Type.Optional(SearchResultMessageSchema) }, { ref: 'SearchResult' }),
  Type.Null(),
])

export type SearchResult = Static<typeof SearchResultSchema>

export const SearchWarningSchema = Type.Object(
  {
    channel_search_cids: Type.Optional(
      Type.Array(Type.String(), { description: 'Channel CIDs for the searched channels' }),
    ),
    channel_search_count: Type.Optional(
      Type.Number({ description: 'Number of channels searched' }),
    ),
    warning_code: Type.Number({ description: 'Code corresponding to the warning' }),
    warning_description: Type.String({ description: 'Description of the warning' }),
  },
  { ref: 'SearchWarning' },
)

export type SearchWarning = Static<typeof SearchWarningSchema>

export const SearchResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      next: Type.Optional(
        Type.String({ description: 'Value to pass to the next search query in order to paginate' }),
      ),
      previous: Type.Optional(
        Type.String({
          description:
            'Value that points to the previous page. Pass as the next value in a search query to paginate backwards',
        }),
      ),
      results: Type.Array(SearchResultSchema, { description: 'Search results' }),
      results_warning: Type.Optional(SearchWarningSchema),
    },
    { ref: 'SearchResponse' },
  ),
  Type.Null(),
])

export type SearchResponse = Static<typeof SearchResponseSchema>

export const SegmentUpdateableFieldsRequestSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ maxLength: 256 })),
    filter: Type.Optional(Type.Record(Type.String(), Type.Any())),
    name: Type.Optional(Type.String({ maxLength: 128 })),
    type: Type.Optional(Type.Union([Type.Literal('user'), Type.Literal('channel')])),
  },
  { ref: 'SegmentUpdateableFieldsRequest' },
)

export type SegmentUpdateableFieldsRequest = Static<typeof SegmentUpdateableFieldsRequestSchema>

export const SendEventRequestSchema = Type.Union([
  Type.Object({ event: EventRequestSchema }, { ref: 'SendEventRequest' }),
  Type.Null(),
])

export type SendEventRequest = Static<typeof SendEventRequestSchema>

export const SendMessageRequestSchema = Type.Union([
  Type.Object(
    {
      force_moderation: Type.Optional(
        Type.Boolean({ description: 'Enable moderation on server-side requests' }),
      ),
      is_pending_message: Type.Optional(
        Type.Boolean({
          description:
            'Make the message a pending message. This message will not be viewable to others until it is committed.',
        }),
      ),
      message: MessageRequestSchema,
      pending_message_metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      skip_enrich_url: Type.Optional(
        Type.Boolean({ description: 'Do not try to enrich the links within message' }),
      ),
      skip_push: Type.Optional(
        Type.Boolean({ description: 'Disables all push notifications for this message' }),
      ),
    },
    {
      ref: 'SendMessageRequest',
      description: 'Contains all information needed to send new message',
    },
  ),
  Type.Null(),
])

export type SendMessageRequest = Static<typeof SendMessageRequestSchema>

export const SendReactionRequestSchema = Type.Union([
  Type.Object(
    {
      ID: Type.Optional(Type.String({ writeOnly: true })),
      enforce_unique: Type.Optional(
        Type.Boolean({ description: 'Whether to replace all existing user reactions' }),
      ),
      reaction: ReactionRequestSchema,
      skip_push: Type.Optional(
        Type.Boolean({ description: 'Skips any mobile push notifications' }),
      ),
    },
    { ref: 'SendReactionRequest' },
  ),
  Type.Null(),
])

export type SendReactionRequest = Static<typeof SendReactionRequestSchema>

export const UserCustomEventRequestSchema = Type.Object(
  { created_at: Type.Optional(Type.String({ format: 'date-time' })), type: Type.String() },
  { ref: 'UserCustomEventRequest' },
)

export type UserCustomEventRequest = Static<typeof UserCustomEventRequestSchema>

export const SendUserCustomEventRequestSchema = Type.Union([
  Type.Object({ event: UserCustomEventRequestSchema }, { ref: 'SendUserCustomEventRequest' }),
  Type.Null(),
])

export type SendUserCustomEventRequest = Static<typeof SendUserCustomEventRequestSchema>

export const ShowChannelRequestSchema = Type.Union([
  Type.Object(
    { user: Type.Optional(UserObjectRequestSchema), user_id: Type.Optional(Type.String()) },
    { ref: 'ShowChannelRequest' },
  ),
  Type.Null(),
])

export type ShowChannelRequest = Static<typeof ShowChannelRequestSchema>

export const ShowChannelResponseSchema = Type.Union([
  Type.Object(
    { duration: Type.String({ description: 'Duration of the request in human-readable format' }) },
    { ref: 'ShowChannelResponse' },
  ),
  Type.Null(),
])

export type ShowChannelResponse = Static<typeof ShowChannelResponseSchema>

export const StopCampaignRequestSchema = Type.Union([
  Type.Object({}, { ref: 'StopCampaignRequest' }),
  Type.Null(),
])

export type StopCampaignRequest = Static<typeof StopCampaignRequestSchema>

export const StopCampaignResponseSchema = Type.Union([
  Type.Object(
    {
      campaign: Type.Optional(CampaignSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'StopCampaignResponse' },
  ),
  Type.Null(),
])

export type StopCampaignResponse = Static<typeof StopCampaignResponseSchema>

export const StopWatchingResponseSchema = Type.Union([
  Type.Object(
    { duration: Type.String({ description: 'Duration of the request in human-readable format' }) },
    { ref: 'StopWatchingResponse' },
  ),
  Type.Null(),
])

export type StopWatchingResponse = Static<typeof StopWatchingResponseSchema>

export const SyncRequestSchema = Type.Union([
  Type.Object(
    {
      channel_cids: Type.Optional(
        Type.Array(Type.String(), { description: 'List of channel CIDs to sync' }),
      ),
      client_id: Type.Optional(Type.String()),
      connection_id: Type.Optional(Type.String()),
      last_sync_at: Type.String({
        format: 'date-time',
        description: 'Date from which synchronization should happen',
      }),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
      watch: Type.Optional(
        Type.Boolean({
          description:
            'If set to true this will start watching requested and newly added channels that user has access to. If error occurred with this option enabled and it is not an input error - channels will still be watched.',
        }),
      ),
      with_inaccessible_cids: Type.Optional(
        Type.Boolean({
          description: "If set to true this will add 'inaccessible_cids' to response type",
        }),
      ),
    },
    { ref: 'SyncRequest' },
  ),
  Type.Null(),
])

export type SyncRequest = Static<typeof SyncRequestSchema>

export const SyncResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      events: Type.Array(EventSchema, { description: 'List of events' }),
      inaccessible_cids: Type.Optional(
        Type.Array(Type.String(), { description: "List of CIDs that user can't access" }),
      ),
    },
    { ref: 'SyncResponse' },
  ),
  Type.Null(),
])

export type SyncResponse = Static<typeof SyncResponseSchema>

export const TestCampaignRequestSchema = Type.Union([
  Type.Object({ users: Type.Array(Type.String()) }, { ref: 'TestCampaignRequest' }),
  Type.Null(),
])

export type TestCampaignRequest = Static<typeof TestCampaignRequestSchema>

export const TestCampaignResponseSchema = Type.Union([
  Type.Object(
    {
      details: Type.Optional(Type.String()),
      duration: Type.String(),
      results: Type.Optional(
        Type.Record(Type.String(), Type.String(), { description: 'Result of the test per user' }),
      ),
      status: Type.String(),
    },
    { ref: 'TestCampaignResponse' },
  ),
  Type.Null(),
])

export type TestCampaignResponse = Static<typeof TestCampaignResponseSchema>

export const TranslateMessageRequestSchema = Type.Union([
  Type.Object(
    {
      language: Type.Union(
        [
          Type.Literal('af'),
          Type.Literal('sq'),
          Type.Literal('am'),
          Type.Literal('ar'),
          Type.Literal('az'),
          Type.Literal('bn'),
          Type.Literal('bs'),
          Type.Literal('bg'),
          Type.Literal('zh'),
          Type.Literal('zh-TW'),
          Type.Literal('hr'),
          Type.Literal('cs'),
          Type.Literal('da'),
          Type.Literal('fa-AF'),
          Type.Literal('nl'),
          Type.Literal('en'),
          Type.Literal('et'),
          Type.Literal('fi'),
          Type.Literal('fr'),
          Type.Literal('fr-CA'),
          Type.Literal('ka'),
          Type.Literal('de'),
          Type.Literal('el'),
          Type.Literal('ha'),
          Type.Literal('he'),
          Type.Literal('hi'),
          Type.Literal('hu'),
          Type.Literal('id'),
          Type.Literal('it'),
          Type.Literal('ja'),
          Type.Literal('ko'),
          Type.Literal('lv'),
          Type.Literal('ms'),
          Type.Literal('no'),
          Type.Literal('fa'),
          Type.Literal('ps'),
          Type.Literal('pl'),
          Type.Literal('pt'),
          Type.Literal('ro'),
          Type.Literal('ru'),
          Type.Literal('sr'),
          Type.Literal('sk'),
          Type.Literal('sl'),
          Type.Literal('so'),
          Type.Literal('es'),
          Type.Literal('es-MX'),
          Type.Literal('sw'),
          Type.Literal('sv'),
          Type.Literal('tl'),
          Type.Literal('ta'),
          Type.Literal('th'),
          Type.Literal('tr'),
          Type.Literal('uk'),
          Type.Literal('ur'),
          Type.Literal('vi'),
        ],
        { description: 'Language to translate message to' },
      ),
    },
    { ref: 'TranslateMessageRequest' },
  ),
  Type.Null(),
])

export type TranslateMessageRequest = Static<typeof TranslateMessageRequestSchema>

export const TruncateChannelRequestSchema = Type.Union([
  Type.Object(
    {
      hard_delete: Type.Optional(
        Type.Boolean({
          description: 'Permanently delete channel data (messages, reactions, etc.)',
        }),
      ),
      message: Type.Optional(MessageRequestSchema),
      skip_push: Type.Optional(
        Type.Boolean({
          description: 'When `message` is set disables all push notifications for it',
        }),
      ),
      truncated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Truncate channel data up to `truncated_at`. The system message (if provided) creation time is always greater than `truncated_at`',
        }),
      ),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'TruncateChannelRequest' },
  ),
  Type.Null(),
])

export type TruncateChannelRequest = Static<typeof TruncateChannelRequestSchema>

export const TruncateChannelResponseSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelResponseSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      message: Type.Optional(MessageSchema),
    },
    { ref: 'TruncateChannelResponse' },
  ),
  Type.Null(),
])

export type TruncateChannelResponse = Static<typeof TruncateChannelResponseSchema>

export const TypingStartEventSchema = Type.Object(
  {
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    parent_id: Type.Optional(Type.String()),
    type: Type.String(),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'TypingStartEvent' },
)

export type TypingStartEvent = Static<typeof TypingStartEventSchema>

export const TypingStopEventSchema = Type.Object(
  {
    channel_id: Type.String(),
    channel_type: Type.String(),
    cid: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    parent_id: Type.Optional(Type.String()),
    type: Type.String(),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'TypingStopEvent' },
)

export type TypingStopEvent = Static<typeof TypingStopEventSchema>

export const UnmuteChannelRequestSchema = Type.Union([
  Type.Object(
    {
      channel_cid: Type.String(),
      channel_cids: Type.Array(Type.String()),
      expiration: Type.Optional(Type.Number()),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'UnmuteChannelRequest' },
  ),
  Type.Null(),
])

export type UnmuteChannelRequest = Static<typeof UnmuteChannelRequestSchema>

export const UnmuteResponseSchema = Type.Union([
  Type.Object(
    { duration: Type.String({ description: 'Duration of the request in human-readable format' }) },
    { ref: 'UnmuteResponse' },
  ),
  Type.Null(),
])

export type UnmuteResponse = Static<typeof UnmuteResponseSchema>

export const UnmuteUserRequestSchema = Type.Union([
  Type.Object(
    {
      target_id: Type.String(),
      target_ids: Type.Array(Type.String()),
      timeout: Type.Optional(Type.Number({ minimum: 0 })),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'UnmuteUserRequest' },
  ),
  Type.Null(),
])

export type UnmuteUserRequest = Static<typeof UnmuteUserRequestSchema>

export const XiaomiConfigRequestSchema = Type.Object(
  {
    Disabled: Type.Optional(Type.Boolean({ writeOnly: true })),
    package_name: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
  },
  { ref: 'XiaomiConfigRequest' },
)

export type XiaomiConfigRequest = Static<typeof XiaomiConfigRequestSchema>

export const UpdateAppRequestSchema = Type.Union([
  Type.Object(
    {
      agora_options: Type.Optional(ConfigRequestSchema),
      apn_config: Type.Optional(APNConfigRequestSchema),
      async_moderation_config: Type.Optional(AsyncModerationConfigurationRequestSchema),
      async_url_enrich_enabled: Type.Optional(Type.Boolean()),
      auto_translation_enabled: Type.Optional(Type.Boolean()),
      before_message_send_hook_url: Type.Optional(Type.String()),
      cdn_expiration_seconds: Type.Optional(Type.Number({ minimum: 14400, maximum: 1209600 })),
      channel_hide_members_only: Type.Optional(Type.Boolean()),
      custom_action_handler_url: Type.Optional(Type.String()),
      disable_auth_checks: Type.Optional(Type.Boolean()),
      disable_permissions_checks: Type.Optional(Type.Boolean()),
      enforce_unique_usernames: Type.Optional(
        Type.Union([Type.Literal('no'), Type.Literal('app'), Type.Literal('team')]),
      ),
      file_upload_config: Type.Optional(FileUploadConfigRequestSchema),
      firebase_config: Type.Optional(FirebaseConfigRequestSchema),
      grants: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
      hms_options: Type.Optional(ConfigRequestSchema),
      huawei_config: Type.Optional(HuaweiConfigRequestSchema),
      image_moderation_block_labels: Type.Optional(Type.Array(Type.String())),
      image_moderation_enabled: Type.Optional(Type.Boolean()),
      image_moderation_labels: Type.Optional(Type.Array(Type.String())),
      image_upload_config: Type.Optional(FileUploadConfigRequestSchema),
      migrate_permissions_to_v2: Type.Optional(Type.Boolean()),
      multi_tenant_enabled: Type.Optional(Type.Boolean()),
      permission_version: Type.Optional(Type.Union([Type.Literal('v1'), Type.Literal('v2')])),
      push_config: Type.Optional(PushConfigRequestSchema),
      reminders_interval: Type.Optional(Type.Number({ minimum: 60, maximum: 86400 })),
      revoke_tokens_issued_before: Type.Optional(Type.String({ format: 'date-time' })),
      sqs_key: Type.Optional(Type.String()),
      sqs_secret: Type.Optional(Type.String()),
      sqs_url: Type.Optional(Type.String()),
      user_search_disallowed_roles: Type.Optional(Type.Array(Type.String())),
      video_provider: Type.Optional(Type.Union([Type.Literal('agora'), Type.Literal('hms')])),
      webhook_events: Type.Optional(Type.Array(Type.String())),
      webhook_url: Type.Optional(Type.String()),
      xiaomi_config: Type.Optional(XiaomiConfigRequestSchema),
    },
    { ref: 'UpdateAppRequest' },
  ),
  Type.Null(),
])

export type UpdateAppRequest = Static<typeof UpdateAppRequestSchema>

export const UpdateBlockListRequestSchema = Type.Union([
  Type.Object(
    {
      Name: Type.Optional(Type.String({ writeOnly: true })),
      words: Type.Optional(Type.Array(Type.String())),
    },
    { ref: 'UpdateBlockListRequest' },
  ),
  Type.Null(),
])

export type UpdateBlockListRequest = Static<typeof UpdateBlockListRequestSchema>

export const UpdateCampaignRequestSchema = Type.Union([
  Type.Object(
    { campaign: CampaignUpdateableFieldsRequestSchema },
    { ref: 'UpdateCampaignRequest' },
  ),
  Type.Null(),
])

export type UpdateCampaignRequest = Static<typeof UpdateCampaignRequestSchema>

export const UpdateCampaignResponseSchema = Type.Union([
  Type.Object(
    {
      campaign: Type.Optional(CampaignSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
    },
    { ref: 'UpdateCampaignResponse' },
  ),
  Type.Null(),
])

export type UpdateCampaignResponse = Static<typeof UpdateCampaignResponseSchema>

export const UpdateChannelPartialRequestSchema = Type.Union([
  Type.Object(
    {
      set: Type.Record(Type.String(), Type.Any()),
      unset: Type.Array(Type.String()),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'UpdateChannelPartialRequest' },
  ),
  Type.Null(),
])

export type UpdateChannelPartialRequest = Static<typeof UpdateChannelPartialRequestSchema>

export const UpdateChannelPartialResponseSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelResponseSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      members: Type.Array(ChannelMemberSchema),
    },
    { ref: 'UpdateChannelPartialResponse' },
  ),
  Type.Null(),
])

export type UpdateChannelPartialResponse = Static<typeof UpdateChannelPartialResponseSchema>

export const UpdateChannelRequestSchema = Type.Union([
  Type.Object(
    {
      accept_invite: Type.Optional(
        Type.Boolean({ description: 'Set to `true` to accept the invite' }),
      ),
      add_members: Type.Optional(
        Type.Array(ChannelMemberRequestSchema, {
          description: 'List of user IDs to add to the channel',
        }),
      ),
      add_moderators: Type.Array(Type.String(), {
        description: 'List of user IDs to make channel moderators',
      }),
      assign_roles: Type.Optional(
        Type.Array(ChannelMemberRequestSchema, {
          description:
            'List of channel member role assignments. If any specified user is not part of the channel, the request will fail',
        }),
      ),
      cooldown: Type.Optional(
        Type.Number({
          minimum: 0,
          maximum: 120,
          description: 'Sets cool down period for the channel in seconds',
        }),
      ),
      data: Type.Optional(ChannelRequestSchema),
      demote_moderators: Type.Array(Type.String(), {
        description: 'List of user IDs to take away moderators status from',
      }),
      hide_history: Type.Optional(
        Type.Boolean({
          description: "Set to `true` to hide channel's history when adding new members",
        }),
      ),
      invites: Type.Optional(
        Type.Array(ChannelMemberRequestSchema, {
          description: 'List of user IDs to invite to the channel',
        }),
      ),
      message: Type.Optional(MessageRequestSchema),
      reject_invite: Type.Optional(
        Type.Boolean({ description: 'Set to `true` to reject the invite' }),
      ),
      remove_members: Type.Array(Type.String(), {
        description: 'List of user IDs to remove from the channel',
      }),
      skip_push: Type.Optional(
        Type.Boolean({
          description: 'When `message` is set disables all push notifications for it',
        }),
      ),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'UpdateChannelRequest' },
  ),
  Type.Null(),
])

export type UpdateChannelRequest = Static<typeof UpdateChannelRequestSchema>

export const UpdateChannelResponseSchema = Type.Union([
  Type.Object(
    {
      channel: Type.Optional(ChannelResponseSchema),
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      members: Type.Array(ChannelMemberSchema),
      message: Type.Optional(MessageSchema),
    },
    { ref: 'UpdateChannelResponse' },
  ),
  Type.Null(),
])

export type UpdateChannelResponse = Static<typeof UpdateChannelResponseSchema>

export const UpdateChannelTypeRequestSchema = Type.Union([
  Type.Object(
    {
      NameFromPath: Type.Optional(Type.String({ writeOnly: true })),
      automod: Type.Union([Type.Literal('disabled'), Type.Literal('simple'), Type.Literal('AI')]),
      automod_behavior: Type.Optional(Type.Union([Type.Literal('flag'), Type.Literal('block')])),
      automod_thresholds: Type.Optional(ThresholdsRequestSchema),
      blocklist: Type.Optional(Type.String()),
      blocklist_behavior: Type.Optional(Type.Union([Type.Literal('flag'), Type.Literal('block')])),
      commands: Type.Optional(
        Type.Array(Type.String(), { description: 'List of commands that channel supports' }),
      ),
      connect_events: Type.Optional(Type.Boolean()),
      custom_events: Type.Optional(Type.Boolean()),
      grants: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
      max_message_length: Type.Optional(Type.Number({ maximum: 20000 })),
      message_retention: Type.Optional(Type.String()),
      mutes: Type.Optional(Type.Boolean()),
      permissions: Type.Optional(Type.Array(PolicyRequestSchema)),
      push_notifications: Type.Optional(Type.Boolean()),
      quotes: Type.Optional(Type.Boolean()),
      reactions: Type.Optional(Type.Boolean()),
      read_events: Type.Optional(Type.Boolean()),
      reminders: Type.Optional(Type.Boolean()),
      replies: Type.Optional(Type.Boolean()),
      search: Type.Optional(Type.Boolean()),
      typing_events: Type.Optional(Type.Boolean()),
      uploads: Type.Optional(Type.Boolean()),
      url_enrichment: Type.Optional(Type.Boolean()),
    },
    { ref: 'UpdateChannelTypeRequest' },
  ),
  Type.Null(),
])

export type UpdateChannelTypeRequest = Static<typeof UpdateChannelTypeRequestSchema>

export const UpdateChannelTypeResponseSchema = Type.Union([
  Type.Object(
    {
      automod: Type.Union([Type.Literal('disabled'), Type.Literal('simple'), Type.Literal('AI')]),
      automod_behavior: Type.Union([Type.Literal('flag'), Type.Literal('block')]),
      automod_thresholds: Type.Optional(ThresholdsSchema),
      blocklist: Type.Optional(Type.String()),
      blocklist_behavior: Type.Optional(Type.Union([Type.Literal('flag'), Type.Literal('block')])),
      commands: Type.Array(Type.String()),
      connect_events: Type.Boolean(),
      created_at: Type.String({ format: 'date-time' }),
      custom_events: Type.Boolean(),
      duration: Type.String(),
      grants: Type.Record(Type.String(), Type.Array(Type.String())),
      max_message_length: Type.Number({ maximum: 20000 }),
      message_retention: Type.String(),
      mutes: Type.Boolean(),
      name: Type.String(),
      permissions: Type.Array(PolicyRequest1Schema),
      push_notifications: Type.Boolean(),
      quotes: Type.Boolean(),
      reactions: Type.Boolean(),
      read_events: Type.Boolean(),
      reminders: Type.Boolean(),
      replies: Type.Boolean(),
      search: Type.Boolean(),
      typing_events: Type.Boolean(),
      updated_at: Type.String({ format: 'date-time' }),
      uploads: Type.Boolean(),
      url_enrichment: Type.Boolean(),
    },
    { ref: 'UpdateChannelTypeResponse' },
  ),
  Type.Null(),
])

export type UpdateChannelTypeResponse = Static<typeof UpdateChannelTypeResponseSchema>

export const UpdateCommandRequestSchema = Type.Union([
  Type.Object(
    {
      Name: Type.Optional(Type.String({ writeOnly: true })),
      args: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'Arguments help text, shown in commands auto-completion',
        }),
      ),
      description: Type.String({
        maxLength: 255,
        description: 'Description, shown in commands auto-completion',
      }),
      set: Type.Optional(
        Type.String({ maxLength: 255, description: 'Set name used for grouping commands' }),
      ),
    },
    { ref: 'UpdateCommandRequest', description: 'Represents custom chat command' },
  ),
  Type.Null(),
])

export type UpdateCommandRequest = Static<typeof UpdateCommandRequestSchema>

export const UpdateCommandResponseSchema = Type.Union([
  Type.Object(
    { command: Type.Optional(CommandSchema), duration: Type.String() },
    { ref: 'UpdateCommandResponse' },
  ),
  Type.Null(),
])

export type UpdateCommandResponse = Static<typeof UpdateCommandResponseSchema>

export const UpdateMessagePartialRequestSchema = Type.Union([
  Type.Object(
    {
      set: Type.Record(Type.String(), Type.Any(), { description: 'Sets new field values' }),
      skip_enrich_url: Type.Optional(
        Type.Boolean({ description: 'Do not try to enrich the links within message' }),
      ),
      unset: Type.Array(Type.String(), { description: 'Array of field names to unset' }),
      user: Type.Optional(UserObjectRequestSchema),
      user_id: Type.Optional(Type.String()),
    },
    { ref: 'UpdateMessagePartialRequest' },
  ),
  Type.Null(),
])

export type UpdateMessagePartialRequest = Static<typeof UpdateMessagePartialRequestSchema>

export const UpdateMessageRequestSchema = Type.Union([
  Type.Object(
    {
      message: MessageRequestSchema,
      pending_message_metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      skip_enrich_url: Type.Optional(
        Type.Boolean({ description: 'Do not try to enrich the links within message' }),
      ),
    },
    {
      ref: 'UpdateMessageRequest',
      description: 'Contains all information needed to update a message',
    },
  ),
  Type.Null(),
])

export type UpdateMessageRequest = Static<typeof UpdateMessageRequestSchema>

export const UpdateSegmentRequestSchema = Type.Union([
  Type.Object({ segment: SegmentUpdateableFieldsRequestSchema }, { ref: 'UpdateSegmentRequest' }),
  Type.Null(),
])

export type UpdateSegmentRequest = Static<typeof UpdateSegmentRequestSchema>

export const UpdateSegmentResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      segment: Type.Optional(SegmentSchema),
    },
    { ref: 'UpdateSegmentResponse' },
  ),
  Type.Null(),
])

export type UpdateSegmentResponse = Static<typeof UpdateSegmentResponseSchema>

export const UpdateUserPartialRequestSchema = Type.Union([
  Type.Object(
    {
      id: Type.String({ description: 'User ID to update' }),
      set: Type.Record(Type.String(), Type.Any()),
      unset: Type.Array(Type.String()),
    },
    { ref: 'UpdateUserPartialRequest' },
  ),
  Type.Null(),
])

export type UpdateUserPartialRequest = Static<typeof UpdateUserPartialRequestSchema>

export const UpdateUsersRequestSchema = Type.Union([
  Type.Object(
    {
      users: Type.Record(Type.String(), UserObjectRequestSchema, {
        description: 'Object containing users',
      }),
    },
    { ref: 'UpdateUsersRequest' },
  ),
  Type.Null(),
])

export type UpdateUsersRequest = Static<typeof UpdateUsersRequestSchema>

export const UpdateUsersResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      users: Type.Record(Type.String(), UserObjectSchema, {
        description: 'Object containing users',
      }),
    },
    { ref: 'UpdateUsersResponse' },
  ),
  Type.Null(),
])

export type UpdateUsersResponse = Static<typeof UpdateUsersResponseSchema>

export const UpsertPushProviderRequestSchema = Type.Union([
  Type.Object(
    { push_provider: Type.Optional(PushProviderRequestSchema) },
    { ref: 'UpsertPushProviderRequest' },
  ),
  Type.Null(),
])

export type UpsertPushProviderRequest = Static<typeof UpsertPushProviderRequestSchema>

export const UpsertPushProviderResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String({ description: 'Duration of the request in human-readable format' }),
      push_provider: PushProviderSchema,
    },
    { ref: 'UpsertPushProviderResponse' },
  ),
  Type.Null(),
])

export type UpsertPushProviderResponse = Static<typeof UpsertPushProviderResponseSchema>

export const UserBannedEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      created_by: UserObjectSchema,
      expiration: Type.Optional(Type.String({ format: 'date-time' })),
      reason: Type.Optional(Type.String()),
      shadow: Type.Boolean(),
      team: Type.Optional(Type.String()),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'UserBannedEvent' },
  ),
  Type.Null(),
])

export type UserBannedEvent = Static<typeof UserBannedEventSchema>

export const UserDeactivatedEventSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time' }),
      created_by: UserObjectSchema,
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'UserDeactivatedEvent' },
  ),
  Type.Null(),
])

export type UserDeactivatedEvent = Static<typeof UserDeactivatedEventSchema>

export const UserDeletedEventSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time' }),
      delete_conversation_channels: Type.Boolean(),
      hard_delete: Type.Boolean(),
      mark_messages_deleted: Type.Boolean(),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'UserDeletedEvent' },
  ),
  Type.Null(),
])

export type UserDeletedEvent = Static<typeof UserDeletedEventSchema>

export const UserFlaggedEventSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time' }),
      target_user: Type.Optional(Type.String()),
      target_users: Type.Optional(Type.Array(Type.String())),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'UserFlaggedEvent' },
  ),
  Type.Null(),
])

export type UserFlaggedEvent = Static<typeof UserFlaggedEventSchema>

export const UserMutedEventSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time' }),
      target_user: Type.Optional(Type.String()),
      target_users: Type.Optional(Type.Array(Type.String())),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'UserMutedEvent' },
  ),
  Type.Null(),
])

export type UserMutedEvent = Static<typeof UserMutedEventSchema>

export const UserPresenceChangedEventSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time' }),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'UserPresenceChangedEvent' },
  ),
  Type.Null(),
])

export type UserPresenceChangedEvent = Static<typeof UserPresenceChangedEventSchema>

export const UserReactivatedEventSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time' }),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'UserReactivatedEvent' },
  ),
  Type.Null(),
])

export type UserReactivatedEvent = Static<typeof UserReactivatedEventSchema>

export const UserResponseSchema = Type.Union([
  Type.Object(
    {
      ban_expires: Type.Optional(Type.String({ format: 'date-time' })),
      banned: Type.Boolean(),
      created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      deactivated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      deleted_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      id: Type.String(),
      invisible: Type.Optional(Type.Boolean()),
      language: Type.Optional(Type.String()),
      last_active: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      online: Type.Boolean({ readOnly: true }),
      push_notifications: Type.Optional(PushNotificationSettingsSchema),
      revoke_tokens_issued_before: Type.Optional(Type.String({ format: 'date-time' })),
      role: Type.String(),
      shadow_banned: Type.Boolean({ description: 'Whether user is shadow banned or not' }),
      teams: Type.Optional(Type.Array(Type.String())),
      updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    },
    { ref: 'UserResponse' },
  ),
  Type.Null(),
])

export type UserResponse = Static<typeof UserResponseSchema>

export const UserUnbannedEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      shadow: Type.Boolean(),
      team: Type.Optional(Type.String()),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'UserUnbannedEvent' },
  ),
  Type.Null(),
])

export type UserUnbannedEvent = Static<typeof UserUnbannedEventSchema>

export const UserUnmutedEventSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time' }),
      target_user: Type.Optional(Type.String()),
      target_users: Type.Optional(Type.Array(Type.String())),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'UserUnmutedEvent' },
  ),
  Type.Null(),
])

export type UserUnmutedEvent = Static<typeof UserUnmutedEventSchema>

export const UserUnreadReminderEventSchema = Type.Object(
  {
    channels: Type.Record(Type.String(), ChannelMessagesSchema),
    created_at: Type.String({ format: 'date-time' }),
    type: Type.String(),
    user: Type.Optional(UserObjectSchema),
  },
  { ref: 'UserUnreadReminderEvent' },
)

export type UserUnreadReminderEvent = Static<typeof UserUnreadReminderEventSchema>

export const UserUpdatedEventSchema = Type.Union([
  Type.Object(
    {
      created_at: Type.String({ format: 'date-time' }),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
    },
    { ref: 'UserUpdatedEvent' },
  ),
  Type.Null(),
])

export type UserUpdatedEvent = Static<typeof UserUpdatedEventSchema>

export const UserWatchingStartEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      team: Type.Optional(Type.String()),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
      watcher_count: Type.Number(),
    },
    { ref: 'UserWatchingStartEvent' },
  ),
  Type.Null(),
])

export type UserWatchingStartEvent = Static<typeof UserWatchingStartEventSchema>

export const UserWatchingStopEventSchema = Type.Union([
  Type.Object(
    {
      channel_id: Type.String(),
      channel_type: Type.String(),
      cid: Type.String(),
      created_at: Type.String({ format: 'date-time' }),
      type: Type.String(),
      user: Type.Optional(UserObjectSchema),
      watcher_count: Type.Number(),
    },
    { ref: 'UserWatchingStopEvent' },
  ),
  Type.Null(),
])

export type UserWatchingStopEvent = Static<typeof UserWatchingStopEventSchema>

export const UsersResponseSchema = Type.Union([
  Type.Object(
    {
      duration: Type.String(),
      users: Type.Array(UserResponseSchema, { description: 'List of found users' }),
    },
    { ref: 'UsersResponse' },
  ),
  Type.Null(),
])

export type UsersResponse = Static<typeof UsersResponseSchema>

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
