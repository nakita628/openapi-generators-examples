import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const APIErrorSchema = Schema.NullOr(
  Schema.Struct({
    StatusCode: Schema.Number.annotate({ description: 'Response HTTP status code' }),
    code: Schema.Number.annotate({ description: 'API error code' }),
    details: Schema.Array(Schema.Number).annotate({
      description: 'Additional error-specific information',
    }),
    duration: Schema.String.annotate({ description: 'Request duration' }),
    exception_fields: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Additional error info',
      }),
    ),
    message: Schema.String.annotate({ description: 'Message describing an error' }),
    more_info: Schema.String.annotate({ description: 'URL with additional information' }),
  }),
)

export type APIError = Schema.Schema.Type<typeof APIErrorSchema>

export const APNConfigFieldsSchema = Schema.Struct({
  auth_key: Schema.optionalKey(Schema.String),
  auth_type: Schema.optionalKey(Schema.String),
  bundle_id: Schema.optionalKey(Schema.String),
  development: Schema.Boolean,
  enabled: Schema.Boolean,
  host: Schema.optionalKey(Schema.String),
  key_id: Schema.optionalKey(Schema.String),
  notification_template: Schema.String,
  p12_cert: Schema.optionalKey(Schema.String),
  team_id: Schema.optionalKey(Schema.String),
})

export type APNConfigFields = Schema.Schema.Type<typeof APNConfigFieldsSchema>

export const APNConfigRequestSchema = Schema.Struct({
  Disabled: Schema.optionalKey(Schema.Boolean.annotate({ writeOnly: true })),
  auth_key: Schema.optionalKey(Schema.String),
  auth_type: Schema.optionalKey(Schema.Literals(['certificate', 'token'])),
  bundle_id: Schema.optionalKey(Schema.String),
  development: Schema.optionalKey(Schema.Boolean),
  host: Schema.optionalKey(Schema.String),
  key_id: Schema.optionalKey(Schema.String),
  notification_template: Schema.optionalKey(Schema.String),
  p12_cert: Schema.optionalKey(Schema.String),
  team_id: Schema.optionalKey(Schema.String),
})

export type APNConfigRequest = Schema.Schema.Type<typeof APNConfigRequestSchema>

export const ActionSchema = Schema.NullOr(
  Schema.Struct({
    name: Schema.String,
    style: Schema.optionalKey(Schema.String),
    text: Schema.String,
    type: Schema.String,
    value: Schema.optionalKey(Schema.String),
  }),
)

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const ActionRequestSchema = Schema.NullOr(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    style: Schema.optionalKey(Schema.String),
    text: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
    value: Schema.optionalKey(Schema.String),
  }),
)

export type ActionRequest = Schema.Schema.Type<typeof ActionRequestSchema>

export const AgoraCallSchema = Schema.Struct({ channel: Schema.String })

export type AgoraCall = Schema.Schema.Type<typeof AgoraCallSchema>

export const AnyEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: Schema.String,
  }),
)

export type AnyEvent = Schema.Schema.Type<typeof AnyEventSchema>

export const ConfigSchema = Schema.Struct({
  app_certificate: Schema.String,
  app_id: Schema.String,
  default_role: Schema.optionalKey(
    Schema.Literals(['attendee', 'publisher', 'subscriber', 'admin']),
  ),
  role_map: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const LabelThresholdsSchema = Schema.Struct({
  block: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({ description: 'Threshold for automatic message block' }),
  ),
  flag: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({ description: 'Threshold for automatic message flag' }),
  ),
})

export type LabelThresholds = Schema.Schema.Type<typeof LabelThresholdsSchema>

export const ThresholdsSchema = Schema.Struct({
  explicit: Schema.optionalKey(
    LabelThresholdsSchema.annotate({ description: 'Thresholds for explicit messages' }),
  ),
  spam: Schema.optionalKey(LabelThresholdsSchema.annotate({ description: 'Thresholds for spam' })),
  toxic: Schema.optionalKey(
    LabelThresholdsSchema.annotate({ description: 'Thresholds for toxic messages' }),
  ),
}).annotate({ description: 'Sets thresholds for AI moderation' })

export type Thresholds = Schema.Schema.Type<typeof ThresholdsSchema>

export const ChannelConfigSchema = Schema.Struct({
  automod: Schema.Literals(['disabled', 'simple', 'AI']),
  automod_behavior: Schema.Literals(['flag', 'block']),
  automod_thresholds: Schema.optionalKey(ThresholdsSchema),
  blocklist: Schema.optionalKey(Schema.String),
  blocklist_behavior: Schema.optionalKey(Schema.Literals(['flag', 'block'])),
  commands: Schema.Array(Schema.String).annotate({
    description: 'List of commands that channel supports',
  }),
  connect_events: Schema.Boolean,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  custom_events: Schema.Boolean,
  max_message_length: Schema.Number.check(Schema.isLessThanOrEqualTo(20000)),
  message_retention: Schema.String,
  mutes: Schema.Boolean,
  name: Schema.String,
  push_notifications: Schema.Boolean,
  quotes: Schema.Boolean,
  reactions: Schema.Boolean,
  read_events: Schema.Boolean,
  reminders: Schema.Boolean,
  replies: Schema.Boolean,
  search: Schema.Boolean,
  typing_events: Schema.Boolean,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  uploads: Schema.Boolean,
  url_enrichment: Schema.Boolean,
})

export type ChannelConfig = Schema.Schema.Type<typeof ChannelConfigSchema>

export const FileUploadConfigSchema = Schema.Struct({
  allowed_file_extensions: Schema.Array(Schema.String),
  allowed_mime_types: Schema.Array(Schema.String),
  blocked_file_extensions: Schema.Array(Schema.String),
  blocked_mime_types: Schema.Array(Schema.String),
})

export type FileUploadConfig = Schema.Schema.Type<typeof FileUploadConfigSchema>

export const PolicySchema = Schema.Struct({
  action: Schema.Number,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  name: Schema.String,
  owner: Schema.Boolean,
  priority: Schema.Number,
  resources: Schema.Array(Schema.String),
  roles: Schema.Array(Schema.String),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const FirebaseConfigFieldsSchema = Schema.Struct({
  apn_template: Schema.String,
  credentials_json: Schema.optionalKey(Schema.String),
  data_template: Schema.String,
  enabled: Schema.Boolean,
  notification_template: Schema.String,
  server_key: Schema.optionalKey(Schema.String),
})

export type FirebaseConfigFields = Schema.Schema.Type<typeof FirebaseConfigFieldsSchema>

export const HuaweiConfigFieldsSchema = Schema.Struct({
  enabled: Schema.Boolean,
  id: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
})

export type HuaweiConfigFields = Schema.Schema.Type<typeof HuaweiConfigFieldsSchema>

export const PushProviderSchema = Schema.NullOr(
  Schema.Struct({
    apn_auth_key: Schema.optionalKey(Schema.String),
    apn_auth_type: Schema.optionalKey(Schema.String),
    apn_development: Schema.optionalKey(Schema.Boolean),
    apn_host: Schema.optionalKey(Schema.String),
    apn_key_id: Schema.optionalKey(Schema.String),
    apn_notification_template: Schema.optionalKey(Schema.String),
    apn_p12_cert: Schema.optionalKey(Schema.String),
    apn_team_id: Schema.optionalKey(Schema.String),
    apn_topic: Schema.optionalKey(Schema.String),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
    disabled_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    disabled_reason: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
    firebase_apn_template: Schema.optionalKey(Schema.String),
    firebase_credentials: Schema.optionalKey(Schema.String),
    firebase_data_template: Schema.optionalKey(Schema.String),
    firebase_notification_template: Schema.optionalKey(Schema.String),
    firebase_server_key: Schema.optionalKey(Schema.String),
    huawei_app_id: Schema.optionalKey(Schema.String),
    huawei_app_secret: Schema.optionalKey(Schema.String),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ),
    type: Schema.Number,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    xiaomi_app_secret: Schema.optionalKey(Schema.String),
    xiaomi_package_name: Schema.optionalKey(Schema.String),
  }),
)

export type PushProvider = Schema.Schema.Type<typeof PushProviderSchema>

export const XiaomiConfigFieldsSchema = Schema.Struct({
  enabled: Schema.Boolean,
  package_name: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
})

export type XiaomiConfigFields = Schema.Schema.Type<typeof XiaomiConfigFieldsSchema>

export const PushNotificationFieldsSchema = Schema.Struct({
  apn: APNConfigFieldsSchema,
  firebase: FirebaseConfigFieldsSchema,
  huawei: HuaweiConfigFieldsSchema,
  offline_only: Schema.Boolean,
  providers: Schema.optionalKey(Schema.Array(PushProviderSchema)),
  version: Schema.String,
  xiaomi: XiaomiConfigFieldsSchema,
})

export type PushNotificationFields = Schema.Schema.Type<typeof PushNotificationFieldsSchema>

export const AppSchema = Schema.Struct({
  agora_options: Schema.optionalKey(ConfigSchema),
  async_url_enrich_enabled: Schema.Boolean,
  auto_translation_enabled: Schema.optionalKey(Schema.Boolean),
  before_message_send_hook_url: Schema.optionalKey(Schema.String),
  campaign_enabled: Schema.Boolean,
  cdn_expiration_seconds: Schema.Number,
  channel_configs: Schema.Record(Schema.String, ChannelConfigSchema).annotate({
    description: 'Object with channel configs',
  }),
  custom_action_handler_url: Schema.String,
  disable_auth_checks: Schema.Boolean,
  disable_permissions_checks: Schema.Boolean,
  enforce_unique_usernames: Schema.String,
  file_upload_config: FileUploadConfigSchema,
  grants: Schema.Record(Schema.String, Schema.Array(Schema.String)),
  hms_options: Schema.optionalKey(ConfigSchema),
  image_moderation_enabled: Schema.Boolean,
  image_moderation_labels: Schema.optionalKey(Schema.Array(Schema.String)),
  image_upload_config: FileUploadConfigSchema,
  multi_tenant_enabled: Schema.Boolean,
  name: Schema.String,
  organization: Schema.String,
  permission_version: Schema.String,
  policies: Schema.Record(Schema.String, Schema.Array(PolicySchema)),
  push_notifications: PushNotificationFieldsSchema,
  reminders_interval: Schema.Number,
  revoke_tokens_issued_before: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  search_backend: Schema.Literals(['elasticsearch', 'postgres', 'disabled']).annotate({
    description: 'Backend implementation used for search',
  }),
  sqs_key: Schema.String,
  sqs_secret: Schema.String,
  sqs_url: Schema.String,
  suspended: Schema.Boolean,
  suspended_explanation: Schema.String,
  user_search_disallowed_roles: Schema.Array(Schema.String),
  video_provider: Schema.String,
  webhook_events: Schema.Array(Schema.String),
  webhook_url: Schema.String,
})

export type App = Schema.Schema.Type<typeof AppSchema>

export const AsyncModerationCallbackConfigRequestSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Literals(['CALLBACK_MODE_NONE', 'CALLBACK_MODE_REST', 'CALLBACK_MODE_TWIRP']),
  ),
  server_url: Schema.optionalKey(Schema.String),
})

export type AsyncModerationCallbackConfigRequest = Schema.Schema.Type<
  typeof AsyncModerationCallbackConfigRequestSchema
>

export const AsyncModerationConfigurationRequestSchema = Schema.Struct({
  callback: Schema.optionalKey(AsyncModerationCallbackConfigRequestSchema),
  timeout_ms: Schema.optionalKey(Schema.Number),
})

export type AsyncModerationConfigurationRequest = Schema.Schema.Type<
  typeof AsyncModerationConfigurationRequestSchema
>

export const FieldSchema = Schema.NullOr(
  Schema.Struct({ short: Schema.Boolean, title: Schema.String, value: Schema.String }),
)

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const ImageDataSchema = Schema.Struct({
  frames: Schema.String,
  height: Schema.String,
  size: Schema.String,
  url: Schema.String,
  width: Schema.String,
})

export type ImageData = Schema.Schema.Type<typeof ImageDataSchema>

export const ImagesSchema = Schema.Struct({
  fixed_height: ImageDataSchema,
  fixed_height_downsampled: ImageDataSchema,
  fixed_height_still: ImageDataSchema,
  fixed_width: ImageDataSchema,
  fixed_width_downsampled: ImageDataSchema,
  fixed_width_still: ImageDataSchema,
  original: ImageDataSchema,
})

export type Images = Schema.Schema.Type<typeof ImagesSchema>

export const AttachmentSchema = Schema.NullOr(
  Schema.Struct({
    actions: Schema.optionalKey(Schema.Array(ActionSchema)),
    asset_url: Schema.optionalKey(Schema.String),
    author_icon: Schema.optionalKey(Schema.String),
    author_link: Schema.optionalKey(Schema.String),
    author_name: Schema.optionalKey(Schema.String),
    color: Schema.optionalKey(Schema.String),
    fallback: Schema.optionalKey(Schema.String),
    fields: Schema.optionalKey(Schema.Array(FieldSchema)),
    footer: Schema.optionalKey(Schema.String),
    footer_icon: Schema.optionalKey(Schema.String),
    giphy: Schema.optionalKey(ImagesSchema),
    image_url: Schema.optionalKey(Schema.String),
    og_scrape_url: Schema.optionalKey(Schema.String),
    original_height: Schema.optionalKey(Schema.Number),
    original_width: Schema.optionalKey(Schema.Number),
    pretext: Schema.optionalKey(Schema.String),
    text: Schema.optionalKey(Schema.String),
    thumb_url: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
    title_link: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Attachment type (e.g. image, video, url)' }),
    ),
  }),
)

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const FieldRequestSchema = Schema.NullOr(
  Schema.Struct({
    short: Schema.optionalKey(Schema.Boolean),
    title: Schema.optionalKey(Schema.String),
    value: Schema.optionalKey(Schema.String),
  }),
)

export type FieldRequest = Schema.Schema.Type<typeof FieldRequestSchema>

export const ImageDataRequestSchema = Schema.Struct({
  frames: Schema.optionalKey(Schema.String),
  height: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.String),
})

export type ImageDataRequest = Schema.Schema.Type<typeof ImageDataRequestSchema>

export const ImagesRequestSchema = Schema.Struct({
  fixed_height: Schema.optionalKey(ImageDataRequestSchema),
  fixed_height_downsampled: Schema.optionalKey(ImageDataRequestSchema),
  fixed_height_still: Schema.optionalKey(ImageDataRequestSchema),
  fixed_width: Schema.optionalKey(ImageDataRequestSchema),
  fixed_width_downsampled: Schema.optionalKey(ImageDataRequestSchema),
  fixed_width_still: Schema.optionalKey(ImageDataRequestSchema),
  original: Schema.optionalKey(ImageDataRequestSchema),
})

export type ImagesRequest = Schema.Schema.Type<typeof ImagesRequestSchema>

export const AttachmentRequestSchema = Schema.NullOr(
  Schema.Struct({
    actions: Schema.optionalKey(Schema.Array(ActionRequestSchema)),
    asset_url: Schema.optionalKey(Schema.String),
    author_icon: Schema.optionalKey(Schema.String),
    author_link: Schema.optionalKey(Schema.String),
    author_name: Schema.optionalKey(Schema.String),
    color: Schema.optionalKey(Schema.String),
    fallback: Schema.optionalKey(Schema.String),
    fields: Schema.optionalKey(Schema.Array(FieldRequestSchema)),
    footer: Schema.optionalKey(Schema.String),
    footer_icon: Schema.optionalKey(Schema.String),
    giphy: Schema.optionalKey(ImagesRequestSchema),
    image_url: Schema.optionalKey(Schema.String),
    og_scrape_url: Schema.optionalKey(Schema.String),
    original_height: Schema.optionalKey(Schema.Number),
    original_width: Schema.optionalKey(Schema.Number),
    pretext: Schema.optionalKey(Schema.String),
    text: Schema.optionalKey(Schema.String),
    thumb_url: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
    title_link: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Attachment type (e.g. image, video, url)' }),
    ),
  }),
)

export type AttachmentRequest = Schema.Schema.Type<typeof AttachmentRequestSchema>

export const FlagMessageDetailsSchema = Schema.Struct({
  pin_changed: Schema.optionalKey(Schema.Boolean),
  should_enrich: Schema.optionalKey(Schema.Boolean),
  skip_push: Schema.optionalKey(Schema.Boolean),
  updated_by_id: Schema.optionalKey(Schema.String),
})

export type FlagMessageDetails = Schema.Schema.Type<typeof FlagMessageDetailsSchema>

export const ModerationResponseSchema = Schema.Struct({
  action: Schema.String,
  explicit: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  spam: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  toxic: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
})

export type ModerationResponse = Schema.Schema.Type<typeof ModerationResponseSchema>

export const MessageModerationResultSchema = Schema.Struct({
  action: Schema.String,
  ai_moderation_response: Schema.optionalKey(ModerationResponseSchema),
  blocked_word: Schema.optionalKey(Schema.String),
  blocklist_name: Schema.optionalKey(Schema.String),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  message_id: Schema.String,
  moderated_by: Schema.optionalKey(Schema.String),
  moderation_thresholds: Schema.optionalKey(ThresholdsSchema),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  user_bad_karma: Schema.Boolean,
  user_karma: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
})

export type MessageModerationResult = Schema.Schema.Type<typeof MessageModerationResultSchema>

export const AutomodDetailsSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.String),
  image_labels: Schema.optionalKey(Schema.Array(Schema.String)),
  message_details: Schema.optionalKey(FlagMessageDetailsSchema),
  original_message_type: Schema.optionalKey(Schema.String),
  result: Schema.optionalKey(MessageModerationResultSchema),
})

export type AutomodDetails = Schema.Schema.Type<typeof AutomodDetailsSchema>

export const PushNotificationSettingsRequestSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  disabled_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type PushNotificationSettingsRequest = Schema.Schema.Type<
  typeof PushNotificationSettingsRequestSchema
>

export const UserObjectRequestSchema = Schema.Struct({
  ban_expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date of the ban' }),
  ),
  banned: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether a user is banned or not' }),
  ),
  id: Schema.String.annotate({ description: 'Unique user identifier' }),
  invisible: Schema.optionalKey(Schema.Boolean),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Preferred language of a user' }),
  ),
  push_notifications: Schema.optionalKey(PushNotificationSettingsRequestSchema),
  revoke_tokens_issued_before: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Revocation date for tokens' }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'Determines the set of user permissions' }),
  ),
  teams: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of teams user is a part of' }),
  ),
}).annotate({ description: 'Represents chat user' })

export type UserObjectRequest = Schema.Schema.Type<typeof UserObjectRequestSchema>

export const BanRequestSchema = Schema.NullOr(
  Schema.Struct({
    banned_by: Schema.optionalKey(
      UserObjectRequestSchema.annotate({ description: 'User who issued a ban' }),
    ),
    banned_by_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'User ID who issued a ban' }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'Channel ID to ban user in' })),
    ip_ban: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether to perform IP ban or not' }),
    ),
    reason: Schema.optionalKey(Schema.String.annotate({ description: 'Ban reason' })),
    shadow: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether to perform shadow ban or not' }),
    ),
    target_user_id: Schema.String.annotate({ description: 'ID of user to ban' }),
    timeout: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Timeout of ban in minutes. User will be unbanned after this period of time',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Channel type to ban user in' }),
    ),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type BanRequest = Schema.Schema.Type<typeof BanRequestSchema>

export const PushNotificationSettingsSchema = Schema.Struct({
  disabled: Schema.optionalKey(Schema.Boolean),
  disabled_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type PushNotificationSettings = Schema.Schema.Type<typeof PushNotificationSettingsSchema>

export const UserObjectSchema = Schema.Struct({
  ban_expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date of the ban' }),
  ),
  banned: Schema.Boolean.annotate({ description: 'Whether a user is banned or not' }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation', readOnly: true }),
  ),
  deactivated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of deactivation', readOnly: true }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of deletion', readOnly: true }),
  ),
  id: Schema.String.annotate({ description: 'Unique user identifier' }),
  invisible: Schema.optionalKey(Schema.Boolean),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Preferred language of a user' }),
  ),
  last_active: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of last activity', readOnly: true }),
  ),
  online: Schema.Boolean.annotate({ description: 'Whether a user online or not', readOnly: true }),
  push_notifications: Schema.optionalKey(PushNotificationSettingsSchema),
  revoke_tokens_issued_before: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Revocation date for tokens' }),
  ),
  role: Schema.String.annotate({ description: 'Determines the set of user permissions' }),
  teams: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of teams user is a part of' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of the last update', readOnly: true }),
  ),
}).annotate({ description: 'Represents chat user' })

export type UserObject = Schema.Schema.Type<typeof UserObjectSchema>

export const CommandSchema = Schema.NullOr(
  Schema.Struct({
    args: Schema.String.annotate({
      description: 'Arguments help text, shown in commands auto-completion',
    }),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of creation', readOnly: true }),
    ),
    description: Schema.String.annotate({
      description: 'Description, shown in commands auto-completion',
    }),
    name: Schema.String.annotate({ description: 'Unique command name' }),
    set: Schema.String.annotate({ description: 'Set name used for grouping commands' }),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of the last update', readOnly: true }),
    ),
  }),
).annotate({ description: 'Represents custom chat command' })

export type Command = Schema.Schema.Type<typeof CommandSchema>

export const ChannelConfigWithInfoSchema = Schema.Struct({
  automod: Schema.Literals(['disabled', 'simple', 'AI']),
  automod_behavior: Schema.Literals(['flag', 'block']),
  automod_thresholds: Schema.optionalKey(ThresholdsSchema),
  blocklist: Schema.optionalKey(Schema.String),
  blocklist_behavior: Schema.optionalKey(Schema.Literals(['flag', 'block'])),
  commands: Schema.Array(CommandSchema),
  connect_events: Schema.Boolean,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  custom_events: Schema.Boolean,
  grants: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  max_message_length: Schema.Number.check(Schema.isLessThanOrEqualTo(20000)),
  message_retention: Schema.String,
  mutes: Schema.Boolean,
  name: Schema.String,
  push_notifications: Schema.Boolean,
  quotes: Schema.Boolean,
  reactions: Schema.Boolean,
  read_events: Schema.Boolean,
  reminders: Schema.Boolean,
  replies: Schema.Boolean,
  search: Schema.Boolean,
  typing_events: Schema.Boolean,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  uploads: Schema.Boolean,
  url_enrichment: Schema.Boolean,
})

export type ChannelConfigWithInfo = Schema.Schema.Type<typeof ChannelConfigWithInfoSchema>

export const ChannelMemberSchema = Schema.NullOr(
  Schema.Struct({
    ban_expires: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Expiration date of the ban' }),
    ),
    banned: Schema.Boolean.annotate({
      description: 'Whether member is banned this channel or not',
    }),
    channel_role: Schema.String.annotate({ description: 'Role of the member in the channel' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation' }),
    deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    invite_accepted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date when invite was accepted' }),
    ),
    invite_rejected_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date when invite was rejected' }),
    ),
    invited: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether member was invited or not' }),
    ),
    is_moderator: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether member is channel moderator or not' }),
    ),
    role: Schema.optionalKey(
      Schema.Literals(['member', 'moderator', 'admin', 'owner']).annotate({
        description:
          'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
      }),
    ),
    shadow_banned: Schema.Boolean.annotate({
      description: 'Whether member is shadow banned in this channel or not',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of the last update' }),
    user: Schema.optionalKey(UserObjectSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type ChannelMember = Schema.Schema.Type<typeof ChannelMemberSchema>

export const ChannelResponseSchema = Schema.Struct({
  auto_translation_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether auto translation is enabled or not' }),
  ),
  auto_translation_language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Language to translate to when auto translation is active',
    }),
  ),
  cid: Schema.String.annotate({ description: 'Channel CID (<type>:<id>)' }),
  config: Schema.optionalKey(
    ChannelConfigWithInfoSchema.annotate({ description: 'Channel configuration' }),
  ),
  cooldown: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cooldown period after sending each message' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation' }),
  ),
  created_by: Schema.optionalKey(
    UserObjectSchema.annotate({ description: 'Creator of the channel' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of deletion' }),
  ),
  disabled: Schema.Boolean,
  frozen: Schema.Boolean.annotate({ description: 'Whether channel is frozen or not' }),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this channel is hidden by current user or not',
    }),
  ),
  hide_messages_before: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date since when the message history is accessible' }),
  ),
  id: Schema.String.annotate({ description: 'Channel unique ID' }),
  last_message_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of the last message sent' }),
  ),
  member_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of members in the channel' }),
  ),
  members: Schema.optionalKey(
    Schema.Array(ChannelMemberSchema).annotate({
      description: 'List of channel members (max 100)',
    }),
  ),
  mute_expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of mute expiration' }),
  ),
  muted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this channel is muted or not' }),
  ),
  own_capabilities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of channel capabilities of authenticated user',
    }),
  ),
  team: Schema.optionalKey(
    Schema.String.annotate({ description: 'Team the channel belongs to (multi-tenant only)' }),
  ),
  truncated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of the latest truncation of the channel' }),
  ),
  truncated_by: Schema.optionalKey(UserObjectSchema),
  type: Schema.String.annotate({ description: 'Type of the channel' }),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of the last update' }),
  ),
}).annotate({ description: 'Represents channel in chat' })

export type ChannelResponse = Schema.Schema.Type<typeof ChannelResponseSchema>

export const BanResponseSchema = Schema.NullOr(
  Schema.Struct({
    banned_by: Schema.optionalKey(UserObjectSchema),
    channel: Schema.optionalKey(ChannelResponseSchema),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expires: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    reason: Schema.optionalKey(Schema.String),
    shadow: Schema.optionalKey(Schema.Boolean),
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type BanResponse = Schema.Schema.Type<typeof BanResponseSchema>

export const BlockListSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation' }),
  ),
  name: Schema.String.annotate({ description: 'Block list name' }),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of the last update' }),
  ),
  words: Schema.Array(Schema.String).annotate({ description: 'List of words to block' }),
}).annotate({ description: 'Block list contains restricted words' })

export type BlockList = Schema.Schema.Type<typeof BlockListSchema>

export const HMSCallSchema = Schema.Struct({ room_id: Schema.String, room_name: Schema.String })

export type HMSCall = Schema.Schema.Type<typeof HMSCallSchema>

export const CallSchema = Schema.Struct({
  agora: Schema.optionalKey(AgoraCallSchema),
  hms: Schema.optionalKey(HMSCallSchema),
  id: Schema.String,
  provider: Schema.String,
  type: Schema.String,
})

export type Call = Schema.Schema.Type<typeof CallSchema>

export const CampaignSchema = Schema.Struct({
  attachments: Schema.Array(AttachmentSchema),
  channel_type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  defaults: Schema.Record(Schema.String, Schema.String),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
  details: Schema.optionalKey(Schema.String),
  errored_messages: Schema.optionalKey(Schema.Number),
  failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.String,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  resumed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  scheduled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  scheduled_for: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  segment_id: Schema.String,
  sender_id: Schema.String,
  sent_messages: Schema.optionalKey(Schema.Number),
  status: Schema.optionalKey(Schema.String),
  stopped_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  task_id: Schema.optionalKey(Schema.String),
  text: Schema.String,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type Campaign = Schema.Schema.Type<typeof CampaignSchema>

export const CampaignDataRequestSchema = Schema.Struct({
  attachments: Schema.optionalKey(Schema.Array(AttachmentRequestSchema)),
  channel_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  defaults: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  segment_id: Schema.String,
  sender_id: Schema.String,
  text: Schema.String,
})

export type CampaignDataRequest = Schema.Schema.Type<typeof CampaignDataRequestSchema>

export const CampaignSortFieldSchema = Schema.Struct({
  field: Schema.String,
  value: Schema.Unknown,
})

export type CampaignSortField = Schema.Schema.Type<typeof CampaignSortFieldSchema>

export const CampaignSortSchema = Schema.Struct({
  direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
  fields: Schema.Array(CampaignSortFieldSchema),
})

export type CampaignSort = Schema.Schema.Type<typeof CampaignSortSchema>

export const CampaignUpdateableFieldsRequestSchema = Schema.Struct({
  attachments: Schema.optionalKey(Schema.Array(AttachmentRequestSchema)),
  channel_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  defaults: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  segment_id: Schema.optionalKey(Schema.String),
  sender_id: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
})

export type CampaignUpdateableFieldsRequest = Schema.Schema.Type<
  typeof CampaignUpdateableFieldsRequestSchema
>

export const ChannelSchema = Schema.Struct({
  auto_translation_enabled: Schema.optionalKey(Schema.Boolean),
  auto_translation_language: Schema.String,
  cid: Schema.String,
  config: Schema.optionalKey(ChannelConfigSchema),
  config_overrides: Schema.optionalKey(ChannelConfigSchema),
  cooldown: Schema.optionalKey(Schema.Number),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_by: Schema.optionalKey(UserObjectSchema),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  disabled: Schema.Boolean,
  frozen: Schema.Boolean,
  id: Schema.String,
  invites: Schema.optionalKey(Schema.Array(ChannelMemberSchema)),
  last_message_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  member_count: Schema.optionalKey(Schema.Number),
  members: Schema.optionalKey(Schema.Array(ChannelMemberSchema)),
  team: Schema.optionalKey(Schema.String),
  truncated_by: Schema.optionalKey(UserObjectSchema),
  type: Schema.String,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const ChannelConfigRequestSchema = Schema.Struct({
  blocklist: Schema.optionalKey(Schema.String),
  blocklist_behavior: Schema.optionalKey(Schema.Literals(['flag', 'block'])),
  commands: Schema.optionalKey(Schema.Array(Schema.String)),
  grants: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  max_message_length: Schema.optionalKey(
    Schema.Number.check(Schema.isLessThanOrEqualTo(20000)).annotate({
      description: 'Overrides max message length',
    }),
  ),
  quotes: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enables message quotes' })),
  reactions: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables or disables reactions' }),
  ),
  replies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables message replies (threads)' }),
  ),
  typing_events: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables or disables typing events' }),
  ),
  uploads: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables or disables file uploads' }),
  ),
  url_enrichment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables or disables URL enrichment' }),
  ),
}).annotate({ description: 'Channel configuration overrides' })

export type ChannelConfigRequest = Schema.Schema.Type<typeof ChannelConfigRequestSchema>

export const LabelThresholdsRequestSchema = Schema.Struct({
  block: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({ description: 'Threshold for automatic message block' }),
  ),
  flag: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({ description: 'Threshold for automatic message flag' }),
  ),
})

export type LabelThresholdsRequest = Schema.Schema.Type<typeof LabelThresholdsRequestSchema>

export const ThresholdsRequestSchema = Schema.Struct({
  explicit: Schema.optionalKey(
    LabelThresholdsRequestSchema.annotate({ description: 'Thresholds for explicit messages' }),
  ),
  spam: Schema.optionalKey(
    LabelThresholdsRequestSchema.annotate({ description: 'Thresholds for spam' }),
  ),
  toxic: Schema.optionalKey(
    LabelThresholdsRequestSchema.annotate({ description: 'Thresholds for toxic messages' }),
  ),
}).annotate({ description: 'Sets thresholds for AI moderation' })

export type ThresholdsRequest = Schema.Schema.Type<typeof ThresholdsRequestSchema>

export const CommandRequestSchema = Schema.NullOr(
  Schema.Struct({
    args: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Arguments help text, shown in commands auto-completion',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description, shown in commands auto-completion' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Unique command name' })),
    set: Schema.optionalKey(
      Schema.String.annotate({ description: 'Set name used for grouping commands' }),
    ),
  }),
).annotate({ description: 'Represents custom chat command' })

export type CommandRequest = Schema.Schema.Type<typeof CommandRequestSchema>

export const ChannelConfigWithInfoRequestSchema = Schema.Struct({
  automod: Schema.Literals(['disabled', 'simple', 'AI']),
  automod_behavior: Schema.optionalKey(Schema.Literals(['flag', 'block'])),
  automod_thresholds: Schema.optionalKey(ThresholdsRequestSchema),
  blocklist: Schema.optionalKey(Schema.String),
  blocklist_behavior: Schema.optionalKey(Schema.Literals(['flag', 'block'])),
  commands: Schema.optionalKey(Schema.Array(CommandRequestSchema)),
  connect_events: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  custom_events: Schema.optionalKey(Schema.Boolean),
  grants: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  max_message_length: Schema.optionalKey(Schema.Number.check(Schema.isLessThanOrEqualTo(20000))),
  message_retention: Schema.optionalKey(Schema.String),
  mutes: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  push_notifications: Schema.optionalKey(Schema.Boolean),
  quotes: Schema.optionalKey(Schema.Boolean),
  reactions: Schema.optionalKey(Schema.Boolean),
  read_events: Schema.optionalKey(Schema.Boolean),
  reminders: Schema.optionalKey(Schema.Boolean),
  replies: Schema.optionalKey(Schema.Boolean),
  search: Schema.optionalKey(Schema.Boolean),
  typing_events: Schema.optionalKey(Schema.Boolean),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  uploads: Schema.optionalKey(Schema.Boolean),
  url_enrichment: Schema.optionalKey(Schema.Boolean),
})

export type ChannelConfigWithInfoRequest = Schema.Schema.Type<
  typeof ChannelConfigWithInfoRequestSchema
>

export const ChannelCreatedEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: Schema.String,
  }),
)

export type ChannelCreatedEvent = Schema.Schema.Type<typeof ChannelCreatedEventSchema>

export const ChannelDeletedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseSchema),
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    team: Schema.optionalKey(Schema.String),
    type: Schema.String,
  }),
)

export type ChannelDeletedEvent = Schema.Schema.Type<typeof ChannelDeletedEventSchema>

export const ChannelExportRequestSchema = Schema.Struct({
  cid: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Channel ID' })),
  messages_since: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date to export messages since' }),
  ),
  messages_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date to export messages until' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Channel type' })),
})

export type ChannelExportRequest = Schema.Schema.Type<typeof ChannelExportRequestSchema>

export const ChannelFrozenEventSchema = Schema.Struct({
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  type: Schema.String,
})

export type ChannelFrozenEvent = Schema.Schema.Type<typeof ChannelFrozenEventSchema>

export const ChannelMemberRequestSchema = Schema.NullOr(
  Schema.Struct({
    ban_expires: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Expiration date of the ban' }),
    ),
    banned: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether member is banned this channel or not' }),
    ),
    channel_role: Schema.optionalKey(
      Schema.String.annotate({ description: 'Role of the member in the channel' }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of creation' }),
    ),
    deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    invite_accepted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date when invite was accepted' }),
    ),
    invite_rejected_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date when invite was rejected' }),
    ),
    invited: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether member was invited or not' }),
    ),
    is_moderator: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether member is channel moderator or not' }),
    ),
    role: Schema.optionalKey(
      Schema.Literals(['member', 'moderator', 'admin', 'owner']).annotate({
        description:
          'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
      }),
    ),
    shadow_banned: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether member is shadow banned in this channel or not',
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of the last update' }),
    ),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type ChannelMemberRequest = Schema.Schema.Type<typeof ChannelMemberRequestSchema>

export const ChannelRequestSchema = Schema.Struct({
  auto_translation_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable or disable auto translation' }),
  ),
  auto_translation_language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Switch auto translation language' }),
  ),
  config_overrides: Schema.optionalKey(ChannelConfigRequestSchema),
  created_by: Schema.optionalKey(UserObjectRequestSchema),
  disabled: Schema.optionalKey(Schema.Boolean),
  frozen: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Freeze or unfreeze the channel' }),
  ),
  members: Schema.optionalKey(Schema.Array(ChannelMemberRequestSchema)),
  own_capabilities: Schema.optionalKey(Schema.Array(Schema.Number)),
  team: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Team the channel belongs to (if multi-tenant mode is enabled)',
    }),
  ),
  truncated_at: Schema.optionalKey(Schema.Array(Schema.Number)),
  truncated_by: Schema.optionalKey(Schema.Array(Schema.Number)),
  truncated_by_id: Schema.optionalKey(Schema.String),
})

export type ChannelRequest = Schema.Schema.Type<typeof ChannelRequestSchema>

export const PaginationParamsRequestSchema = Schema.Struct({
  id_gt: Schema.optionalKey(Schema.Number),
  id_gte: Schema.optionalKey(Schema.Number),
  id_lt: Schema.optionalKey(Schema.Number),
  id_lte: Schema.optionalKey(Schema.Number),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
  offset: Schema.optionalKey(Schema.Number),
})

export type PaginationParamsRequest = Schema.Schema.Type<typeof PaginationParamsRequestSchema>

export const MessagePaginationParamsRequestSchema = Schema.Struct({
  created_at_after: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at_after_or_equal: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at_around: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at_before: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at_before_or_equal: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id_around: Schema.optionalKey(Schema.String),
  id_gt: Schema.optionalKey(Schema.String),
  id_gte: Schema.optionalKey(Schema.String),
  id_lt: Schema.optionalKey(Schema.String),
  id_lte: Schema.optionalKey(Schema.String),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
  offset: Schema.optionalKey(Schema.Number),
})

export type MessagePaginationParamsRequest = Schema.Schema.Type<
  typeof MessagePaginationParamsRequestSchema
>

export const ChannelGetOrCreateRequestSchema = Schema.NullOr(
  Schema.Struct({
    client_id: Schema.optionalKey(Schema.String),
    connection_id: Schema.optionalKey(Schema.String),
    data: Schema.optionalKey(ChannelRequestSchema),
    members: Schema.optionalKey(PaginationParamsRequestSchema),
    messages: Schema.optionalKey(MessagePaginationParamsRequestSchema),
    presence: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Fetch user presence info' }),
    ),
    state: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Refresh channel state' })),
    watch: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start watching the channel' }),
    ),
    watchers: Schema.optionalKey(PaginationParamsRequestSchema),
  }),
)

export type ChannelGetOrCreateRequest = Schema.Schema.Type<typeof ChannelGetOrCreateRequestSchema>

export const ChannelHiddenEventSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseSchema),
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    clear_history: Schema.Boolean,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type ChannelHiddenEvent = Schema.Schema.Type<typeof ChannelHiddenEventSchema>

export const ChannelKickedEventSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  type: Schema.String,
})

export type ChannelKickedEvent = Schema.Schema.Type<typeof ChannelKickedEventSchema>

export const ReactionSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation', readOnly: true }),
    message_id: Schema.String.annotate({ description: 'ID of a message user reacted to' }),
    score: Schema.Number.annotate({
      description: 'Reaction score. If not specified reaction has score of 1',
    }),
    type: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: "The type of reaction (e.g. 'like', 'laugh', 'wow')" }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of the last update', readOnly: true }),
    user: Schema.optionalKey(UserObjectSchema),
    user_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of a user who reacted to a message' }),
    ),
  }),
).annotate({ description: 'Represents user reaction to a message' })

export type Reaction = Schema.Schema.Type<typeof ReactionSchema>

type MessageType = {
  attachments: readonly Schema.Schema.Type<typeof AttachmentSchema>[]
  before_message_send_failed?: boolean
  cid: string
  command?: string
  created_at: string
  deleted_at?: string
  html: string
  i18n?: { [key: string]: string }
  id: string
  image_labels?: { [key: string]: readonly string[] }
  latest_reactions: readonly Schema.Schema.Type<typeof ReactionSchema>[]
  mentioned_users: readonly Schema.Schema.Type<typeof UserObjectSchema>[]
  mml?: string
  own_reactions: readonly Schema.Schema.Type<typeof ReactionSchema>[]
  parent_id?: string
  pin_expires?: string
  pinned: boolean
  pinned_at?: string
  pinned_by?: Schema.Schema.Type<typeof UserObjectSchema>
  quoted_message?: MessageType
  quoted_message_id?: string
  reaction_counts: { [key: string]: number }
  reaction_scores: { [key: string]: number }
  reply_count: number
  shadowed: boolean
  show_in_channel?: boolean
  silent: boolean
  text: string
  thread_participants?: readonly Schema.Schema.Type<typeof UserObjectSchema>[]
  type: 'regular' | 'ephemeral' | 'error' | 'reply' | 'system' | 'deleted'
  updated_at: string
  user?: Schema.Schema.Type<typeof UserObjectSchema>
} | null

export const MessageSchema: Schema.Codec<MessageType, unknown> = Schema.NullOr(
  Schema.Struct({
    attachments: Schema.Array(AttachmentSchema).annotate({
      description: 'Array of message attachments',
    }),
    before_message_send_failed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
      }),
    ),
    cid: Schema.String.annotate({ description: 'Channel unique identifier in <type>:<id> format' }),
    command: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contains provided slash command' }),
    ),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation' }),
    deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of deletion' }),
    ),
    html: Schema.String.annotate({
      description:
        'Contains HTML markup of the message. Can only be set when using server-side API',
    }),
    i18n: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Object with translations. Key `language` contains the original language key. Other keys contain translations',
      }),
    ),
    id: Schema.String.annotate({
      description: 'Message ID is unique string identifier of the message',
    }),
    image_labels: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
        description: 'Contains image moderation information',
      }),
    ),
    latest_reactions: Schema.Array(ReactionSchema).annotate({
      description: 'List of 10 latest reactions to this message',
    }),
    mentioned_users: Schema.Array(UserObjectSchema).annotate({
      description: 'List of mentioned users',
    }),
    mml: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Should be empty if `text` is provided. Can only be set when using server-side API',
      }),
    ),
    own_reactions: Schema.Array(ReactionSchema).annotate({
      description: 'List of 10 latest reactions of authenticated user to this message',
    }),
    parent_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of parent message (thread)' }),
    ),
    pin_expires: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date when pinned message expires' }),
    ),
    pinned: Schema.Boolean.annotate({ description: 'Whether message is pinned or not' }),
    pinned_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date when message got pinned' }),
    ),
    pinned_by: Schema.optionalKey(
      UserObjectSchema.annotate({ description: 'Contains user who pinned the message' }),
    ),
    quoted_message: Schema.optionalKey(
      Schema.suspend(() => MessageSchema).annotate({ description: 'Contains quoted message' }),
    ),
    quoted_message_id: Schema.optionalKey(Schema.String),
    reaction_counts: Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
    }),
    reaction_scores: Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
    }),
    reply_count: Schema.Number.annotate({ description: 'Number of replies to this message' }),
    shadowed: Schema.Boolean.annotate({ description: 'Whether the message was shadowed or not' }),
    show_in_channel: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether thread reply should be shown in the channel as well',
      }),
    ),
    silent: Schema.Boolean.annotate({ description: 'Whether message is silent or not' }),
    text: Schema.String.annotate({
      description: 'Text of the message. Should be empty if `mml` is provided',
    }),
    thread_participants: Schema.optionalKey(
      Schema.Array(UserObjectSchema).annotate({
        description: 'List of users who participate in thread',
      }),
    ),
    type: Schema.Literals(['regular', 'ephemeral', 'error', 'reply', 'system', 'deleted']).annotate(
      { description: 'Contains type of the message' },
    ),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of the last update' }),
    user: Schema.optionalKey(
      UserObjectSchema.annotate({
        description: 'Sender of the message. Required when using server-side API',
      }),
    ),
  }),
).annotate({ description: 'Represents any chat message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const ChannelMessagesSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseSchema),
    messages: Schema.Array(MessageSchema),
  }),
)

export type ChannelMessages = Schema.Schema.Type<typeof ChannelMessagesSchema>

export const ChannelMuteSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseSchema),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation' }),
    expires: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of mute expiration' }),
    ),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of the last update' }),
    user: Schema.optionalKey(UserObjectSchema.annotate({ description: 'Owner of channel mute' })),
  }),
)

export type ChannelMute = Schema.Schema.Type<typeof ChannelMuteSchema>

export const ChannelResponseRequestSchema = Schema.Struct({
  auto_translation_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether auto translation is enabled or not' }),
  ),
  auto_translation_language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Language to translate to when auto translation is active',
    }),
  ),
  cid: Schema.optionalKey(Schema.String.annotate({ description: 'Channel CID (<type>:<id>)' })),
  config: Schema.optionalKey(
    ChannelConfigWithInfoRequestSchema.annotate({ description: 'Channel configuration' }),
  ),
  cooldown: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cooldown period after sending each message' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation' }),
  ),
  created_by: Schema.optionalKey(
    UserObjectRequestSchema.annotate({ description: 'Creator of the channel' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of deletion' }),
  ),
  disabled: Schema.optionalKey(Schema.Boolean),
  frozen: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether channel is frozen or not' }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this channel is hidden by current user or not',
    }),
  ),
  hide_messages_before: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date since when the message history is accessible' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Channel unique ID' })),
  last_message_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of the last message sent' }),
  ),
  member_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of members in the channel' }),
  ),
  members: Schema.optionalKey(
    Schema.Array(ChannelMemberRequestSchema).annotate({
      description: 'List of channel members (max 100)',
    }),
  ),
  mute_expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of mute expiration' }),
  ),
  muted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this channel is muted or not' }),
  ),
  own_capabilities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of channel capabilities of authenticated user',
    }),
  ),
  team: Schema.optionalKey(
    Schema.String.annotate({ description: 'Team the channel belongs to (multi-tenant only)' }),
  ),
  truncated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of the latest truncation of the channel' }),
  ),
  truncated_by: Schema.optionalKey(UserObjectRequestSchema),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of the channel' })),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of the last update' }),
  ),
}).annotate({ description: 'Represents channel in chat' })

export type ChannelResponseRequest = Schema.Schema.Type<typeof ChannelResponseRequestSchema>

export const ChannelMuteRequestSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseRequestSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of creation' }),
    ),
    expires: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of mute expiration' }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of the last update' }),
    ),
    user: Schema.optionalKey(
      UserObjectRequestSchema.annotate({ description: 'Owner of channel mute' }),
    ),
  }),
)

export type ChannelMuteRequest = Schema.Schema.Type<typeof ChannelMuteRequestSchema>

export const ChannelMutedEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: Schema.String,
  }),
)

export type ChannelMutedEvent = Schema.Schema.Type<typeof ChannelMutedEventSchema>

export const PendingMessageSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelSchema),
    message: Schema.optionalKey(MessageSchema.annotate({ description: 'The message' })),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Additional data attached to the pending message. This data is discarded once the pending message is committed.',
      }),
    ),
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type PendingMessage = Schema.Schema.Type<typeof PendingMessageSchema>

export const ReadSchema = Schema.NullOr(
  Schema.Struct({
    last_read: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    unread_messages: Schema.Number,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type Read = Schema.Schema.Type<typeof ReadSchema>

export const ChannelStateResponseSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseSchema),
    duration: Schema.String,
    hidden: Schema.optionalKey(Schema.Boolean),
    hide_messages_before: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    members: Schema.Array(ChannelMemberSchema),
    membership: Schema.optionalKey(ChannelMemberSchema),
    messages: Schema.Array(MessageSchema),
    pending_messages: Schema.optionalKey(Schema.Array(PendingMessageSchema)),
    pinned_messages: Schema.Array(MessageSchema),
    read: Schema.optionalKey(Schema.Array(ReadSchema)),
    watcher_count: Schema.optionalKey(Schema.Number),
    watchers: Schema.optionalKey(Schema.Array(UserObjectSchema)),
  }),
)

export type ChannelStateResponse = Schema.Schema.Type<typeof ChannelStateResponseSchema>

export const ChannelStateResponseFieldsSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this channel is hidden or not' }),
  ),
  hide_messages_before: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Messages before this date are hidden from the user' }),
  ),
  members: Schema.Array(ChannelMemberSchema).annotate({ description: 'List of channel members' }),
  membership: Schema.optionalKey(
    ChannelMemberSchema.annotate({ description: 'Current user membership object' }),
  ),
  messages: Schema.Array(MessageSchema).annotate({ description: 'List of channel messages' }),
  pending_messages: Schema.optionalKey(
    Schema.Array(PendingMessageSchema).annotate({
      description: 'Pending messages that this user has sent',
    }),
  ),
  pinned_messages: Schema.Array(MessageSchema).annotate({
    description: 'List of pinned messages in the channel',
  }),
  read: Schema.optionalKey(
    Schema.Array(ReadSchema).annotate({ description: 'List of read states' }),
  ),
  watcher_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of channel watchers' }),
  ),
  watchers: Schema.optionalKey(
    Schema.Array(UserObjectSchema).annotate({
      description: 'List of user who is watching the channel',
    }),
  ),
})

export type ChannelStateResponseFields = Schema.Schema.Type<typeof ChannelStateResponseFieldsSchema>

export const ChannelStopWatchingRequestSchema = Schema.NullOr(
  Schema.Struct({
    client_id: Schema.optionalKey(Schema.String),
    connection_id: Schema.optionalKey(Schema.String),
  }),
)

export type ChannelStopWatchingRequest = Schema.Schema.Type<typeof ChannelStopWatchingRequestSchema>

export const ChannelTruncatedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseSchema),
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: Schema.String,
  }),
)

export type ChannelTruncatedEvent = Schema.Schema.Type<typeof ChannelTruncatedEventSchema>

export const PolicyRequest1Schema = Schema.Struct({
  action: Schema.Literals(['Deny', 'Allow']),
  name: Schema.String.annotate({ description: 'User-friendly policy name' }),
  owner: Schema.Boolean.annotate({
    description: 'Whether policy applies to resource owner or not',
  }),
  priority: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(999),
  ).annotate({ description: 'Policy priority' }),
  resources: Schema.Array(Schema.String).annotate({
    description: 'List of resources to apply policy to',
  }),
  roles: Schema.Array(Schema.String).annotate({ description: 'List of roles to apply policy to' }),
})

export type PolicyRequest1 = Schema.Schema.Type<typeof PolicyRequest1Schema>

export const ChannelTypeConfigSchema = Schema.NullOr(
  Schema.Struct({
    automod: Schema.Literals(['disabled', 'simple', 'AI']),
    automod_behavior: Schema.Literals(['flag', 'block']),
    automod_thresholds: Schema.optionalKey(ThresholdsSchema),
    blocklist: Schema.optionalKey(Schema.String),
    blocklist_behavior: Schema.optionalKey(Schema.Literals(['flag', 'block'])),
    commands: Schema.Array(CommandSchema).annotate({
      description: 'List of commands that channel supports',
    }),
    connect_events: Schema.Boolean,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    custom_events: Schema.Boolean,
    grants: Schema.Record(Schema.String, Schema.Array(Schema.String)),
    max_message_length: Schema.Number.check(Schema.isLessThanOrEqualTo(20000)),
    message_retention: Schema.String,
    mutes: Schema.Boolean,
    name: Schema.String,
    permissions: Schema.Array(PolicyRequest1Schema),
    push_notifications: Schema.Boolean,
    quotes: Schema.Boolean,
    reactions: Schema.Boolean,
    read_events: Schema.Boolean,
    reminders: Schema.Boolean,
    replies: Schema.Boolean,
    search: Schema.Boolean,
    typing_events: Schema.Boolean,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    uploads: Schema.Boolean,
    url_enrichment: Schema.Boolean,
  }),
)

export type ChannelTypeConfig = Schema.Schema.Type<typeof ChannelTypeConfigSchema>

export const ChannelUnFrozenEventSchema = Schema.Struct({
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  type: Schema.String,
})

export type ChannelUnFrozenEvent = Schema.Schema.Type<typeof ChannelUnFrozenEventSchema>

export const ChannelUnmutedEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: Schema.String,
  }),
)

export type ChannelUnmutedEvent = Schema.Schema.Type<typeof ChannelUnmutedEventSchema>

export const ChannelUpdatedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseSchema),
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    message: Schema.optionalKey(MessageSchema),
    team: Schema.optionalKey(Schema.String),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type ChannelUpdatedEvent = Schema.Schema.Type<typeof ChannelUpdatedEventSchema>

export const ChannelVisibleEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type ChannelVisibleEvent = Schema.Schema.Type<typeof ChannelVisibleEventSchema>

export const ChannelsResponseSchema = Schema.NullOr(
  Schema.Struct({
    channels: Schema.Array(ChannelStateResponseFieldsSchema).annotate({
      description: 'List of channels',
    }),
    duration: Schema.String,
  }),
)

export type ChannelsResponse = Schema.Schema.Type<typeof ChannelsResponseSchema>

export const CheckPushRequestSchema = Schema.NullOr(
  Schema.Struct({
    apn_template: Schema.optionalKey(
      Schema.String.annotate({ description: 'Push message template for APN' }),
    ),
    firebase_data_template: Schema.optionalKey(
      Schema.String.annotate({ description: 'Push message data template for Firebase' }),
    ),
    firebase_template: Schema.optionalKey(
      Schema.String.annotate({ description: 'Push message template for Firebase' }),
    ),
    message_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Message ID to send push notification for' }),
    ),
    push_provider_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of push provider' }),
    ),
    push_provider_type: Schema.optionalKey(
      Schema.Literals(['firebase', 'apn', 'huawei', 'xiaomi']).annotate({
        description: 'Push provider type',
      }),
    ),
    skip_devices: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Don't require existing devices to render templates",
      }),
    ),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type CheckPushRequest = Schema.Schema.Type<typeof CheckPushRequestSchema>

export const DeviceErrorInfoSchema = Schema.Struct({
  error_message: Schema.String,
  provider: Schema.String,
  provider_name: Schema.String,
})

export type DeviceErrorInfo = Schema.Schema.Type<typeof DeviceErrorInfoSchema>

export const CheckPushResponseSchema = Schema.NullOr(
  Schema.Struct({
    device_errors: Schema.optionalKey(
      Schema.Record(Schema.String, DeviceErrorInfoSchema).annotate({
        description: 'Object with device errors',
      }),
    ),
    duration: Schema.String,
    general_errors: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of general errors' }),
    ),
    rendered_apn_template: Schema.optionalKey(Schema.String),
    rendered_firebase_template: Schema.optionalKey(Schema.String),
    rendered_message: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    skip_devices: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Don't require existing devices to render templates",
      }),
    ),
  }),
)

export type CheckPushResponse = Schema.Schema.Type<typeof CheckPushResponseSchema>

export const CheckSQSRequestSchema = Schema.NullOr(
  Schema.Struct({
    sqs_key: Schema.optionalKey(Schema.String.annotate({ description: 'AWS SQS access key' })),
    sqs_secret: Schema.optionalKey(Schema.String.annotate({ description: 'AWS SQS key secret' })),
    sqs_url: Schema.optionalKey(Schema.String.annotate({ description: 'AWS SQS endpoint URL' })),
  }),
)

export type CheckSQSRequest = Schema.Schema.Type<typeof CheckSQSRequestSchema>

export const CheckSQSResponseSchema = Schema.NullOr(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({ description: 'Error data' }),
    ),
    duration: Schema.String,
    error: Schema.optionalKey(Schema.String.annotate({ description: 'Error text' })),
    status: Schema.Literals(['ok', 'error']).annotate({ description: 'Validation result' }),
  }),
)

export type CheckSQSResponse = Schema.Schema.Type<typeof CheckSQSResponseSchema>

export const CommitMessageRequestSchema = Schema.NullOr(Schema.Struct({}))

export type CommitMessageRequest = Schema.Schema.Type<typeof CommitMessageRequestSchema>

export const ConfigRequestSchema = Schema.Struct({
  app_certificate: Schema.String,
  app_id: Schema.String,
  default_role: Schema.optionalKey(
    Schema.Literals(['attendee', 'publisher', 'subscriber', 'admin']),
  ),
  role_map: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type ConfigRequest = Schema.Schema.Type<typeof ConfigRequestSchema>

export const DeviceFieldsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Device ID' })),
  push_provider: Schema.optionalKey(Schema.Literals(['firebase', 'apn', 'huawei', 'xiaomi'])),
  push_provider_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the push provider configuration' }),
  ),
})

export type DeviceFields = Schema.Schema.Type<typeof DeviceFieldsSchema>

export const ConnectRequestSchema = Schema.Struct({
  device: Schema.optionalKey(DeviceFieldsSchema),
  user_details: UserObjectSchema,
})

export type ConnectRequest = Schema.Schema.Type<typeof ConnectRequestSchema>

export const CreateBlockListRequestSchema = Schema.NullOr(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Block list name' }),
    words: Schema.Array(Schema.String).annotate({ description: 'List of words to block' }),
  }),
).annotate({ description: 'Block list contains restricted words' })

export type CreateBlockListRequest = Schema.Schema.Type<typeof CreateBlockListRequestSchema>

export const CreateCallRequestSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.String,
    options: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
    type: Schema.Literals(['audio', 'video']),
    user: Schema.optionalKey(
      UserObjectRequestSchema.annotate({
        description: '**Server-side only**. User object which server acts upon',
      }),
    ),
    user_id: Schema.optionalKey(
      Schema.String.annotate({
        description: '**Server-side only**. User ID which server acts upon',
      }),
    ),
  }),
)

export type CreateCallRequest = Schema.Schema.Type<typeof CreateCallRequestSchema>

export const CreateCallResponseSchema = Schema.NullOr(
  Schema.Struct({
    agora_app_id: Schema.optionalKey(Schema.String),
    agora_uid: Schema.optionalKey(Schema.Number),
    call: Schema.optionalKey(CallSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    token: Schema.String,
  }),
)

export type CreateCallResponse = Schema.Schema.Type<typeof CreateCallResponseSchema>

export const CreateCampaignRequestSchema = Schema.NullOr(
  Schema.Struct({ campaign: CampaignDataRequestSchema }),
)

export type CreateCampaignRequest = Schema.Schema.Type<typeof CreateCampaignRequestSchema>

export const CreateCampaignResponseSchema = Schema.NullOr(
  Schema.Struct({
    campaign: Schema.optionalKey(CampaignSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type CreateCampaignResponse = Schema.Schema.Type<typeof CreateCampaignResponseSchema>

export const PolicyRequestSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.Literals(['Deny', 'Allow'])),
  name: Schema.String.annotate({ description: 'User-friendly policy name' }),
  owner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether policy applies to resource owner or not' }),
  ),
  priority: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(999),
  ).annotate({ description: 'Policy priority' }),
  resources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of resources to apply policy to' }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of roles to apply policy to' }),
  ),
})

export type PolicyRequest = Schema.Schema.Type<typeof PolicyRequestSchema>

export const CreateChannelTypeRequestSchema = Schema.NullOr(
  Schema.Struct({
    automod: Schema.Literals(['disabled', 'simple', 'AI']).annotate({
      description: 'Enables automatic message moderation',
    }),
    automod_behavior: Schema.optionalKey(
      Schema.Literals(['flag', 'block']).annotate({
        description: 'Sets behavior of automatic moderation',
      }),
    ),
    blocklist: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of the blocklist to use' }),
    ),
    blocklist_behavior: Schema.optionalKey(
      Schema.Literals(['flag', 'block']).annotate({ description: 'Sets behavior of blocklist' }),
    ),
    commands: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of commands that channel supports',
      }),
    ),
    connect_events: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Connect events support' }),
    ),
    custom_events: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enables custom events' }),
    ),
    grants: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
    max_message_length: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Number of maximum message characters' }),
    ),
    message_retention: Schema.optionalKey(
      Schema.String.annotate({
        description: "Number of days to keep messages. 'infinite' disables retention",
      }),
    ),
    mutes: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enables mutes' })),
    name: Schema.String.annotate({ description: 'Channel type name' }),
    permissions: Schema.optionalKey(
      Schema.Array(PolicyRequestSchema).annotate({
        description: 'List of permissions for the channel type',
      }),
    ),
    push_notifications: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enables push notifications' }),
    ),
    reactions: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enables message reactions' }),
    ),
    read_events: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Read events support' }),
    ),
    replies: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enables message replies (threads)' }),
    ),
    search: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enables message search' })),
    typing_events: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Typing events support' }),
    ),
    uploads: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enables file uploads' })),
    url_enrichment: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enables URL enrichment' }),
    ),
  }),
)

export type CreateChannelTypeRequest = Schema.Schema.Type<typeof CreateChannelTypeRequestSchema>

export const CreateChannelTypeResponseSchema = Schema.NullOr(
  Schema.Struct({
    automod: Schema.Literals(['disabled', 'simple', 'AI']),
    automod_behavior: Schema.Literals(['flag', 'block']),
    automod_thresholds: Schema.optionalKey(ThresholdsSchema),
    blocklist: Schema.optionalKey(Schema.String),
    blocklist_behavior: Schema.optionalKey(Schema.Literals(['flag', 'block'])),
    commands: Schema.Array(Schema.String),
    connect_events: Schema.Boolean,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    custom_events: Schema.Boolean,
    duration: Schema.String,
    grants: Schema.Record(Schema.String, Schema.Array(Schema.String)),
    max_message_length: Schema.Number.check(Schema.isLessThanOrEqualTo(20000)),
    message_retention: Schema.String,
    mutes: Schema.Boolean,
    name: Schema.String,
    permissions: Schema.Array(PolicyRequest1Schema),
    push_notifications: Schema.Boolean,
    quotes: Schema.Boolean,
    reactions: Schema.Boolean,
    read_events: Schema.Boolean,
    reminders: Schema.Boolean,
    replies: Schema.Boolean,
    search: Schema.Boolean,
    typing_events: Schema.Boolean,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    uploads: Schema.Boolean,
    url_enrichment: Schema.Boolean,
  }),
)

export type CreateChannelTypeResponse = Schema.Schema.Type<typeof CreateChannelTypeResponseSchema>

export const CreateCommandRequestSchema = Schema.NullOr(
  Schema.Struct({
    args: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Arguments help text, shown in commands auto-completion' }),
    ),
    description: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Description, shown in commands auto-completion' }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Unique command name' }),
    set: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Set name used for grouping commands' }),
    ),
  }),
).annotate({ description: 'Represents custom chat command' })

export type CreateCommandRequest = Schema.Schema.Type<typeof CreateCommandRequestSchema>

export const CreateCommandResponseSchema = Schema.NullOr(
  Schema.Struct({
    command: Schema.optionalKey(CommandSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type CreateCommandResponse = Schema.Schema.Type<typeof CreateCommandResponseSchema>

export const CreateDeviceRequestSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
    push_provider: Schema.optionalKey(Schema.Literals(['firebase', 'apn', 'huawei', 'xiaomi'])),
    push_provider_name: Schema.optionalKey(Schema.String),
    user: Schema.optionalKey(
      UserObjectRequestSchema.annotate({
        description: '**Server-side only**. User object which server acts upon',
      }),
    ),
    user_id: Schema.optionalKey(
      Schema.String.annotate({
        description: '**Server-side only**. User ID which server acts upon',
      }),
    ),
  }),
)

export type CreateDeviceRequest = Schema.Schema.Type<typeof CreateDeviceRequestSchema>

export const CreateImportRequestSchema = Schema.NullOr(
  Schema.Struct({
    mode: Schema.optionalKey(Schema.Literals(['insert', 'upsert'])),
    path: Schema.String,
  }),
)

export type CreateImportRequest = Schema.Schema.Type<typeof CreateImportRequestSchema>

export const ImportTaskHistorySchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    next_state: Schema.String,
    prev_state: Schema.String,
  }),
)

export type ImportTaskHistory = Schema.Schema.Type<typeof ImportTaskHistorySchema>

export const ImportTaskSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  history: Schema.Array(ImportTaskHistorySchema),
  id: Schema.String,
  mode: Schema.String,
  path: Schema.String,
  result: Schema.optionalKey(Schema.Unknown),
  size: Schema.optionalKey(Schema.Number),
  state: Schema.String,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ImportTask = Schema.Schema.Type<typeof ImportTaskSchema>

export const CreateImportResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    import_task: Schema.optionalKey(ImportTaskSchema),
  }),
)

export type CreateImportResponse = Schema.Schema.Type<typeof CreateImportResponseSchema>

export const CreateImportURLRequestSchema = Schema.NullOr(
  Schema.Struct({ filename: Schema.optionalKey(Schema.String) }),
)

export type CreateImportURLRequest = Schema.Schema.Type<typeof CreateImportURLRequestSchema>

export const CreateImportURLResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    path: Schema.String,
    upload_url: Schema.String,
  }),
)

export type CreateImportURLResponse = Schema.Schema.Type<typeof CreateImportURLResponseSchema>

export const CreateRoleRequestSchema = Schema.NullOr(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Role name' }),
  }),
)

export type CreateRoleRequest = Schema.Schema.Type<typeof CreateRoleRequestSchema>

export const RoleSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date/time of creation' }),
  custom: Schema.Boolean.annotate({ description: 'Whether this is a custom role or built-in' }),
  name: Schema.String.annotate({ description: 'Unique role name' }),
  scopes: Schema.Array(Schema.String).annotate({
    description:
      'List of scopes where this role is currently present. `.app` means that role is present in app-level grants',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date/time of the last update' }),
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const CreateRoleResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    role: RoleSchema,
  }),
)

export type CreateRoleResponse = Schema.Schema.Type<typeof CreateRoleResponseSchema>

export const SegmentDataRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  filter: Schema.Record(Schema.String, Schema.Unknown),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  type: Schema.Literals(['user', 'channel']),
})

export type SegmentDataRequest = Schema.Schema.Type<typeof SegmentDataRequestSchema>

export const CreateSegmentRequestSchema = Schema.NullOr(
  Schema.Struct({ segment: SegmentDataRequestSchema }),
)

export type CreateSegmentRequest = Schema.Schema.Type<typeof CreateSegmentRequestSchema>

export const SegmentSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  filter: Schema.Record(Schema.String, Schema.Unknown),
  id: Schema.String,
  in_use: Schema.Boolean,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.Number,
  status: Schema.String,
  type: Schema.Literals(['user', 'channel']),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type Segment = Schema.Schema.Type<typeof SegmentSchema>

export const CreateSegmentResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    segment: Schema.optionalKey(SegmentSchema),
  }),
)

export type CreateSegmentResponse = Schema.Schema.Type<typeof CreateSegmentResponseSchema>

export const DeactivateUserRequestSchema = Schema.NullOr(
  Schema.Struct({
    created_by_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the user who deactivated the user' }),
    ),
    mark_messages_deleted: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Makes messages appear to be deleted' }),
    ),
    user_id: Schema.String,
  }),
)

export type DeactivateUserRequest = Schema.Schema.Type<typeof DeactivateUserRequestSchema>

export const DeactivateUserResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type DeactivateUserResponse = Schema.Schema.Type<typeof DeactivateUserResponseSchema>

export const DeactivateUsersRequestSchema = Schema.NullOr(
  Schema.Struct({
    created_by_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the user who deactivated the users' }),
    ),
    mark_messages_deleted: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Makes messages appear to be deleted' }),
    ),
    user_ids: Schema.Array(Schema.String).annotate({ description: 'User IDs to deactivate' }),
  }),
)

export type DeactivateUsersRequest = Schema.Schema.Type<typeof DeactivateUsersRequestSchema>

export const DeactivateUsersResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    task_id: Schema.String,
  }),
)

export type DeactivateUsersResponse = Schema.Schema.Type<typeof DeactivateUsersResponseSchema>

export const DeleteCampaignResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type DeleteCampaignResponse = Schema.Schema.Type<typeof DeleteCampaignResponseSchema>

export const DeleteChannelResponseSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type DeleteChannelResponse = Schema.Schema.Type<typeof DeleteChannelResponseSchema>

export const DeleteChannelsRequestSchema = Schema.NullOr(
  Schema.Struct({
    cids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'All channels that should be deleted' }),
    ),
    hard_delete: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Specify if channels and all ressources should be hard deleted',
      }),
    ),
  }),
)

export type DeleteChannelsRequest = Schema.Schema.Type<typeof DeleteChannelsRequestSchema>

export const DeleteChannelsResultSchema = Schema.NullOr(
  Schema.Struct({ error: Schema.optionalKey(Schema.String), status: Schema.String }),
)

export type DeleteChannelsResult = Schema.Schema.Type<typeof DeleteChannelsResultSchema>

export const DeleteChannelsResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    result: Schema.optionalKey(Schema.Record(Schema.String, DeleteChannelsResultSchema)),
    task_id: Schema.optionalKey(Schema.String),
  }),
)

export type DeleteChannelsResponse = Schema.Schema.Type<typeof DeleteChannelsResponseSchema>

export const DeleteCommandResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    name: Schema.String,
  }),
)

export type DeleteCommandResponse = Schema.Schema.Type<typeof DeleteCommandResponseSchema>

export const DeleteSegmentResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type DeleteSegmentResponse = Schema.Schema.Type<typeof DeleteSegmentResponseSchema>

export const DeleteUserResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    task_id: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type DeleteUserResponse = Schema.Schema.Type<typeof DeleteUserResponseSchema>

export const DeleteUsersRequestSchema = Schema.NullOr(
  Schema.Struct({
    conversations: Schema.optionalKey(
      Schema.Literals(['soft', 'hard']).annotate({
        description:
          "Conversation channels delete mode.\nConversation channel is any channel which only has two members one of which is the user being deleted.\n\n* null or empty string - doesn't delete any conversation channels\n* soft - marks all conversation channels as deleted (same effect as Delete Channels with 'hard' option disabled)\n* hard - deletes channel and all its data completely including messages (same effect as Delete Channels with 'hard' option enabled)\n",
      }),
    ),
    messages: Schema.optionalKey(
      Schema.Literals(['soft', 'pruning', 'hard']).annotate({
        description:
          "Message delete mode.\n\n* null or empty string - doesn't delete user messages\n* soft - marks all user messages as deleted without removing any related message data\n* pruning - marks all user messages as deleted, nullifies message information and removes some message data such as reactions and flags\n* hard - deletes messages completely with all related information\n",
      }),
    ),
    new_channel_owner_id: Schema.optionalKey(Schema.String),
    user: Schema.optionalKey(
      Schema.Literals(['soft', 'pruning', 'hard']).annotate({
        description:
          "User delete mode.\n\n* soft - marks user as deleted and retains all user data\n* pruning - marks user as deleted and nullifies user information\n* hard - deletes user completely. Requires 'hard' option for messages and conversations as well\n",
      }),
    ),
    user_ids: Schema.Array(Schema.String).annotate({ description: 'IDs of users to delete' }),
  }),
)

export type DeleteUsersRequest = Schema.Schema.Type<typeof DeleteUsersRequestSchema>

export const DeleteUsersResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    task_id: Schema.String,
  }),
)

export type DeleteUsersResponse = Schema.Schema.Type<typeof DeleteUsersResponseSchema>

export const DeviceSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation' }),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether device is disabled or not' }),
    ),
    disabled_reason: Schema.optionalKey(
      Schema.String.annotate({ description: 'Reason explaining why device had been disabled' }),
    ),
    id: Schema.String,
    push_provider: Schema.String,
    push_provider_name: Schema.optionalKey(Schema.String),
    user_id: Schema.String,
  }),
)

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const DeviceRequestSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of creation' }),
    ),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether device is disabled or not' }),
    ),
    disabled_reason: Schema.optionalKey(
      Schema.String.annotate({ description: 'Reason explaining why device had been disabled' }),
    ),
    id: Schema.optionalKey(Schema.String),
    push_provider: Schema.optionalKey(Schema.String),
    push_provider_name: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type DeviceRequest = Schema.Schema.Type<typeof DeviceRequestSchema>

export const ErrorResultSchema = Schema.Struct({
  description: Schema.Unknown,
  stacktrace: Schema.optionalKey(Schema.String),
  type: Schema.String,
  version: Schema.optionalKey(Schema.String),
})

export type ErrorResult = Schema.Schema.Type<typeof ErrorResultSchema>

export const UserMuteSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation' }),
    expires: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of mute expiration' }),
    ),
    target: Schema.optionalKey(UserObjectSchema.annotate({ description: "User who's muted" })),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of the last update' }),
    user: Schema.optionalKey(UserObjectSchema.annotate({ description: 'Owner of channel mute' })),
  }),
)

export type UserMute = Schema.Schema.Type<typeof UserMuteSchema>

export const OwnUserSchema = Schema.Struct({
  banned: Schema.Boolean,
  channel_mutes: Schema.Array(ChannelMuteSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deactivated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  devices: Schema.Array(DeviceSchema),
  id: Schema.String,
  invisible: Schema.optionalKey(Schema.Boolean),
  language: Schema.String,
  last_active: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  latest_hidden_channels: Schema.optionalKey(Schema.Array(Schema.String)),
  mutes: Schema.Array(UserMuteSchema),
  online: Schema.Boolean,
  push_notifications: Schema.optionalKey(PushNotificationSettingsSchema),
  role: Schema.String,
  teams: Schema.optionalKey(Schema.Array(Schema.String)),
  total_unread_count: Schema.Number,
  unread_channels: Schema.Number,
  unread_count: Schema.Number,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type OwnUser = Schema.Schema.Type<typeof OwnUserSchema>

export const EventSchema = Schema.Struct({
  automoderation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only applicable to `message.flagged` BaseEvent.' }),
  ),
  automoderation_scores: Schema.optionalKey(
    ModerationResponseSchema.annotate({
      description: 'Only applicable to `message.flagged` BaseEvent.',
    }),
  ),
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.optionalKey(Schema.String),
  channel_type: Schema.optionalKey(Schema.String),
  cid: Schema.optionalKey(Schema.String.annotate({ description: 'Channel CID (<type>:<id>)' })),
  connection_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only applicable to `health.check` BaseEvent' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date/time of creation' }),
  created_by: Schema.optionalKey(
    UserObjectSchema.annotate({
      description:
        'User who issued moderation action. Only applicable to moderation-related events',
    }),
  ),
  me: Schema.optionalKey(OwnUserSchema),
  member: Schema.optionalKey(ChannelMemberSchema),
  message: Schema.optionalKey(MessageSchema),
  parent_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of thread. Used in typing events' }),
  ),
  reaction: Schema.optionalKey(ReactionSchema),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ban reason. Only applicable to `user.banned` BaseEvent',
    }),
  ),
  team: Schema.optionalKey(Schema.String),
  type: Schema.String.annotate({
    description: 'Event type. To use custom BaseEvent types see Custom Events documentation',
  }),
  user: Schema.optionalKey(UserObjectSchema),
  user_id: Schema.optionalKey(Schema.String),
  watcher_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of watchers who received this BaseEvent' }),
  ),
}).annotate({ description: 'Represents an BaseEvent that happened in Stream Chat' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ModerationResponseRequestSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.String),
  explicit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  spam: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  toxic: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type ModerationResponseRequest = Schema.Schema.Type<typeof ModerationResponseRequestSchema>

export const UserMuteRequestSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of creation' }),
    ),
    expires: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of mute expiration' }),
    ),
    target: Schema.optionalKey(
      UserObjectRequestSchema.annotate({ description: "User who's muted" }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date/time of the last update' }),
    ),
    user: Schema.optionalKey(
      UserObjectRequestSchema.annotate({ description: 'Owner of channel mute' }),
    ),
  }),
)

export type UserMuteRequest = Schema.Schema.Type<typeof UserMuteRequestSchema>

export const OwnUserRequestSchema = Schema.Struct({
  banned: Schema.optionalKey(Schema.Boolean),
  channel_mutes: Schema.optionalKey(Schema.Array(ChannelMuteRequestSchema)),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deactivated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  devices: Schema.optionalKey(Schema.Array(DeviceRequestSchema)),
  id: Schema.optionalKey(Schema.String),
  invisible: Schema.optionalKey(Schema.Boolean),
  language: Schema.optionalKey(Schema.String),
  last_active: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  latest_hidden_channels: Schema.optionalKey(Schema.Array(Schema.String)),
  mutes: Schema.optionalKey(Schema.Array(UserMuteRequestSchema)),
  online: Schema.optionalKey(Schema.Boolean),
  push_notifications: Schema.optionalKey(PushNotificationSettingsRequestSchema),
  role: Schema.optionalKey(Schema.String),
  teams: Schema.optionalKey(Schema.Array(Schema.String)),
  total_unread_count: Schema.optionalKey(Schema.Number),
  unread_channels: Schema.optionalKey(Schema.Number),
  unread_count: Schema.optionalKey(Schema.Number),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type OwnUserRequest = Schema.Schema.Type<typeof OwnUserRequestSchema>

export const ReactionRequestSchema = Schema.NullOr(
  Schema.Struct({
    message_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of a message user reacted to' }),
    ),
    score: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Reaction score. If not specified reaction has score of 1',
      }),
    ),
    type: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: "The type of reaction (e.g. 'like', 'laugh', 'wow')" }),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of a user who reacted to a message' }),
    ),
  }),
).annotate({ description: 'Represents user reaction to a message' })

export type ReactionRequest = Schema.Schema.Type<typeof ReactionRequestSchema>

type MessageRequest1Type = {
  attachments?: readonly Schema.Schema.Type<typeof AttachmentRequestSchema>[]
  before_message_send_failed?: boolean
  cid?: string
  command?: string
  created_at?: string
  deleted_at?: string
  html?: string
  i18n?: { [key: string]: string }
  id?: string
  image_labels?: { [key: string]: readonly string[] }
  latest_reactions?: readonly Schema.Schema.Type<typeof ReactionRequestSchema>[]
  mentioned_users?: readonly Schema.Schema.Type<typeof UserObjectRequestSchema>[]
  mml: string
  own_reactions?: readonly Schema.Schema.Type<typeof ReactionRequestSchema>[]
  parent_id?: string
  pin_expires?: string
  pinned?: boolean
  pinned_at?: string
  pinned_by?: Schema.Schema.Type<typeof UserObjectRequestSchema>
  quoted_message?: MessageRequest1Type
  quoted_message_id?: string
  reaction_counts?: { [key: string]: number }
  reaction_scores?: { [key: string]: number }
  reply_count?: number
  shadowed?: boolean
  show_in_channel?: boolean
  silent?: boolean
  text: string
  thread_participants?: readonly Schema.Schema.Type<typeof UserObjectRequestSchema>[]
  type?: 'regular' | 'ephemeral' | 'error' | 'reply' | 'system' | 'deleted'
  updated_at?: string
  user?: Schema.Schema.Type<typeof UserObjectRequestSchema>
}

export const MessageRequest1Schema: Schema.Codec<MessageRequest1Type, unknown> = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Array(AttachmentRequestSchema).annotate({ description: 'Array of message attachments' }),
  ),
  before_message_send_failed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
    }),
  ),
  cid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Channel unique identifier in <type>:<id> format' }),
  ),
  command: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contains provided slash command' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of deletion' }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains HTML markup of the message. Can only be set when using server-side API',
    }),
  ),
  i18n: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Object with translations. Key `language` contains the original language key. Other keys contain translations',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message ID is unique string identifier of the message',
    }),
  ),
  image_labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'Contains image moderation information',
    }),
  ),
  latest_reactions: Schema.optionalKey(
    Schema.Array(ReactionRequestSchema).annotate({
      description: 'List of 10 latest reactions to this message',
    }),
  ),
  mentioned_users: Schema.optionalKey(
    Schema.Array(UserObjectRequestSchema).annotate({ description: 'List of mentioned users' }),
  ),
  mml: Schema.String.annotate({
    description:
      'Should be empty if `text` is provided. Can only be set when using server-side API',
  }),
  own_reactions: Schema.optionalKey(
    Schema.Array(ReactionRequestSchema).annotate({
      description: 'List of 10 latest reactions of authenticated user to this message',
    }),
  ),
  parent_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of parent message (thread)' }),
  ),
  pin_expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date when pinned message expires' }),
  ),
  pinned: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether message is pinned or not' }),
  ),
  pinned_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date when message got pinned' }),
  ),
  pinned_by: Schema.optionalKey(
    UserObjectRequestSchema.annotate({ description: 'Contains user who pinned the message' }),
  ),
  quoted_message: Schema.optionalKey(
    Schema.suspend(() => MessageRequest1Schema).annotate({
      description: 'Contains quoted message',
    }),
  ),
  quoted_message_id: Schema.optionalKey(Schema.String),
  reaction_counts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
    }),
  ),
  reaction_scores: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
    }),
  ),
  reply_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of replies to this message' }),
  ),
  shadowed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the message was shadowed or not' }),
  ),
  show_in_channel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether thread reply should be shown in the channel as well',
    }),
  ),
  silent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether message is silent or not' }),
  ),
  text: Schema.String.annotate({
    description: 'Text of the message. Should be empty if `mml` is provided',
  }),
  thread_participants: Schema.optionalKey(
    Schema.Array(UserObjectRequestSchema).annotate({
      description: 'List of users who participate in thread',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['regular', 'ephemeral', 'error', 'reply', 'system', 'deleted']).annotate({
      description: 'Contains type of the message',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of the last update' }),
  ),
  user: Schema.optionalKey(
    UserObjectRequestSchema.annotate({
      description: 'Sender of the message. Required when using server-side API',
    }),
  ),
}).annotate({ description: 'Represents any chat message' })

export type MessageRequest1 = Schema.Schema.Type<typeof MessageRequest1Schema>

export const EventRequestSchema = Schema.Struct({
  automoderation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only applicable to `message.flagged` BaseEvent.' }),
  ),
  automoderation_scores: Schema.optionalKey(
    ModerationResponseRequestSchema.annotate({
      description: 'Only applicable to `message.flagged` BaseEvent.',
    }),
  ),
  channel: Schema.optionalKey(ChannelResponseRequestSchema),
  channel_id: Schema.optionalKey(Schema.String),
  channel_type: Schema.optionalKey(Schema.String),
  cid: Schema.optionalKey(Schema.String.annotate({ description: 'Channel CID (<type>:<id>)' })),
  connection_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only applicable to `health.check` BaseEvent' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date/time of creation' }),
  ),
  created_by: Schema.optionalKey(
    UserObjectRequestSchema.annotate({
      description:
        'User who issued moderation action. Only applicable to moderation-related events',
    }),
  ),
  me: Schema.optionalKey(OwnUserRequestSchema),
  member: Schema.optionalKey(ChannelMemberRequestSchema),
  message: Schema.optionalKey(MessageRequest1Schema),
  parent_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of thread. Used in typing events' }),
  ),
  reaction: Schema.optionalKey(ReactionRequestSchema),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ban reason. Only applicable to `user.banned` BaseEvent',
    }),
  ),
  team: Schema.optionalKey(Schema.String),
  type: Schema.String.annotate({
    description: 'Event type. To use custom BaseEvent types see Custom Events documentation',
  }),
  user: Schema.optionalKey(UserObjectRequestSchema),
  user_id: Schema.optionalKey(Schema.String),
  watcher_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of watchers who received this BaseEvent' }),
  ),
}).annotate({ description: 'Represents an BaseEvent that happened in Stream Chat' })

export type EventRequest = Schema.Schema.Type<typeof EventRequestSchema>

export const EventResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    event: Schema.optionalKey(EventSchema),
  }),
)

export type EventResponse = Schema.Schema.Type<typeof EventResponseSchema>

export const ExportChannelsRequestSchema = Schema.NullOr(
  Schema.Struct({
    channels: Schema.optionalKey(
      Schema.Array(ChannelExportRequestSchema).annotate({
        description: 'Export options for channels',
      }),
    ),
    clear_deleted_message_text: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Set if deleted message text should be cleared' }),
    ),
    export_users: Schema.optionalKey(Schema.Boolean),
    include_truncated_messages: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Set if you want to include truncated messages' }),
    ),
    version: Schema.optionalKey(Schema.String),
  }),
)

export type ExportChannelsRequest = Schema.Schema.Type<typeof ExportChannelsRequestSchema>

export const ExportChannelsResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    task_id: Schema.String,
  }),
)

export type ExportChannelsResponse = Schema.Schema.Type<typeof ExportChannelsResponseSchema>

export const ExportChannelsResultSchema = Schema.Struct({
  path: Schema.optionalKey(Schema.String.annotate({ description: 'S3 path of result' })),
  s3_bucket_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'S3 bucket name result' }),
  ),
  url: Schema.String.annotate({ description: 'URL of result' }),
})

export type ExportChannelsResult = Schema.Schema.Type<typeof ExportChannelsResultSchema>

export const ExportUserResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    messages: Schema.optionalKey(Schema.Array(MessageSchema)),
    reactions: Schema.optionalKey(Schema.Array(ReactionSchema)),
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type ExportUserResponse = Schema.Schema.Type<typeof ExportUserResponseSchema>

export const ExportUsersRequestSchema = Schema.NullOr(
  Schema.Struct({ user_ids: Schema.Array(Schema.String) }),
)

export type ExportUsersRequest = Schema.Schema.Type<typeof ExportUsersRequestSchema>

export const ExportUsersResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    task_id: Schema.String,
  }),
)

export type ExportUsersResponse = Schema.Schema.Type<typeof ExportUsersResponseSchema>

export const FileDeleteResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type FileDeleteResponse = Schema.Schema.Type<typeof FileDeleteResponseSchema>

export const FileUploadConfigRequestSchema = Schema.Struct({
  allowed_file_extensions: Schema.optionalKey(Schema.Array(Schema.String)),
  allowed_mime_types: Schema.optionalKey(Schema.Array(Schema.String)),
  blocked_file_extensions: Schema.optionalKey(Schema.Array(Schema.String)),
  blocked_mime_types: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type FileUploadConfigRequest = Schema.Schema.Type<typeof FileUploadConfigRequestSchema>

export const OnlyUserIDRequestSchema = Schema.Struct({ id: Schema.String })

export type OnlyUserIDRequest = Schema.Schema.Type<typeof OnlyUserIDRequestSchema>

export const FileUploadRequestSchema = Schema.NullOr(
  Schema.Struct({
    file: Schema.optionalKey(Schema.String.annotate({ description: 'file field' })),
    user: Schema.optionalKey(
      OnlyUserIDRequestSchema.annotate({
        description: 'user for the request **server side only**',
      }),
    ),
  }),
)

export type FileUploadRequest = Schema.Schema.Type<typeof FileUploadRequestSchema>

export const FileUploadResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    file: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
      }),
    ),
    thumb_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
      }),
    ),
  }),
)

export type FileUploadResponse = Schema.Schema.Type<typeof FileUploadResponseSchema>

export const FirebaseConfigRequestSchema = Schema.Struct({
  Disabled: Schema.optionalKey(Schema.Boolean.annotate({ writeOnly: true })),
  apn_template: Schema.optionalKey(Schema.String),
  credentials_json: Schema.optionalKey(Schema.String),
  data_template: Schema.optionalKey(Schema.String),
  notification_template: Schema.optionalKey(Schema.String),
  server_key: Schema.optionalKey(Schema.String),
})

export type FirebaseConfigRequest = Schema.Schema.Type<typeof FirebaseConfigRequestSchema>

export const FlagDetailsSchema = Schema.Struct({
  automod: Schema.optionalKey(AutomodDetailsSchema),
})

export type FlagDetails = Schema.Schema.Type<typeof FlagDetailsSchema>

export const FlagSchema = Schema.Struct({
  approved_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of the approval' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date/time of creation' }),
  created_by_automod: Schema.Boolean,
  details: Schema.optionalKey(FlagDetailsSchema),
  rejected_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of the rejection' }),
  ),
  reviewed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of the review' }),
  ),
  target_message: Schema.optionalKey(MessageSchema),
  target_message_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of flagged message' }),
  ),
  target_user: Schema.optionalKey(UserObjectSchema.annotate({ description: 'Flagged user' })),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date/time of the last update' }),
  user: Schema.optionalKey(
    UserObjectSchema.annotate({ description: 'User who flagged a message or a user' }),
  ),
}).annotate({ description: 'Contains information about flagged user or message' })

export type Flag = Schema.Schema.Type<typeof FlagSchema>

export const FlagRequestSchema = Schema.NullOr(
  Schema.Struct({
    target_message_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the message when reporting a message' }),
    ),
    target_user_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the user when reporting a user' }),
    ),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type FlagRequest = Schema.Schema.Type<typeof FlagRequestSchema>

export const FlagResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    flag: Schema.optionalKey(FlagSchema),
  }),
)

export type FlagResponse = Schema.Schema.Type<typeof FlagResponseSchema>

export const GetApplicationResponseSchema = Schema.NullOr(
  Schema.Struct({
    app: AppSchema,
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type GetApplicationResponse = Schema.Schema.Type<typeof GetApplicationResponseSchema>

export const GetBlockListResponseSchema = Schema.NullOr(
  Schema.Struct({
    blocklist: Schema.optionalKey(BlockListSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type GetBlockListResponse = Schema.Schema.Type<typeof GetBlockListResponseSchema>

export const GetCallTokenRequestSchema = Schema.NullOr(
  Schema.Struct({
    user: Schema.optionalKey(
      UserObjectRequestSchema.annotate({
        description: '**Server-side only**. User object which server acts upon',
      }),
    ),
    user_id: Schema.optionalKey(
      Schema.String.annotate({
        description: '**Server-side only**. User ID which server acts upon',
      }),
    ),
  }),
)

export type GetCallTokenRequest = Schema.Schema.Type<typeof GetCallTokenRequestSchema>

export const GetCallTokenResponseSchema = Schema.NullOr(
  Schema.Struct({
    agora_app_id: Schema.optionalKey(Schema.String),
    agora_uid: Schema.optionalKey(Schema.Number),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    token: Schema.String,
  }),
)

export type GetCallTokenResponse = Schema.Schema.Type<typeof GetCallTokenResponseSchema>

export const GetCommandResponseSchema = Schema.NullOr(
  Schema.Struct({
    args: Schema.String,
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    description: Schema.String,
    duration: Schema.String,
    name: Schema.String,
    set: Schema.String,
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
)

export type GetCommandResponse = Schema.Schema.Type<typeof GetCommandResponseSchema>

export const PermissionSchema = Schema.Struct({
  action: Schema.String.annotate({
    description: 'Action name this permission is for (e.g. SendMessage)',
  }),
  condition: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'MongoDB style condition which decides whether or not the permission is granted',
    }),
  ),
  custom: Schema.Boolean.annotate({
    description: 'Whether this is a custom permission or built-in',
  }),
  description: Schema.String.annotate({ description: 'Description of the permission' }),
  id: Schema.String.annotate({ description: 'Unique permission ID' }),
  level: Schema.Literals(['app', 'channel']).annotate({
    description: 'Level at which permission could be applied (app or channel)',
  }),
  name: Schema.String.annotate({ description: 'Name of the permission' }),
  owner: Schema.Boolean.annotate({
    description: 'Whether this permission applies to resource owner or not',
  }),
  same_team: Schema.Boolean.annotate({
    description: 'Whether this permission applies to teammates (multi-tenancy mode only)',
  }),
  tags: Schema.Array(Schema.String).annotate({ description: 'List of tags of the permission' }),
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const GetCustomPermissionResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    permission: PermissionSchema,
  }),
)

export type GetCustomPermissionResponse = Schema.Schema.Type<
  typeof GetCustomPermissionResponseSchema
>

export const GetExportChannelsStatusResponseSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    duration: Schema.String,
    error: Schema.optionalKey(
      ErrorResultSchema.annotate({ description: 'Contains task error in case of failure' }),
    ),
    result: Schema.optionalKey(
      ExportChannelsResultSchema.annotate({
        description: 'Contains task result in case of success',
      }),
    ),
    status: Schema.String,
    task_id: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type GetExportChannelsStatusResponse = Schema.Schema.Type<
  typeof GetExportChannelsStatusResponseSchema
>

export const GetImportResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    import_task: Schema.optionalKey(ImportTaskSchema),
  }),
)

export type GetImportResponse = Schema.Schema.Type<typeof GetImportResponseSchema>

export const GetManyMessagesResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    messages: Schema.Array(MessageSchema).annotate({ description: 'List of messages' }),
  }),
)

export type GetManyMessagesResponse = Schema.Schema.Type<typeof GetManyMessagesResponseSchema>

export const GetOGResponseSchema = Schema.NullOr(
  Schema.Struct({
    actions: Schema.optionalKey(Schema.Array(ActionSchema)),
    asset_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL of detected video or audio' }),
    ),
    author_icon: Schema.optionalKey(Schema.String),
    author_link: Schema.optionalKey(Schema.String.annotate({ description: 'og:site' })),
    author_name: Schema.optionalKey(Schema.String.annotate({ description: 'og:site_name' })),
    color: Schema.optionalKey(Schema.String),
    duration: Schema.String,
    fallback: Schema.optionalKey(Schema.String),
    fields: Schema.optionalKey(Schema.Array(FieldSchema)),
    footer: Schema.optionalKey(Schema.String),
    footer_icon: Schema.optionalKey(Schema.String),
    giphy: Schema.optionalKey(ImagesSchema),
    image_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL of detected image' })),
    og_scrape_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'extracted url from the text' }),
    ),
    original_height: Schema.optionalKey(Schema.Number),
    original_width: Schema.optionalKey(Schema.Number),
    pretext: Schema.optionalKey(Schema.String),
    text: Schema.optionalKey(Schema.String.annotate({ description: 'og:description' })),
    thumb_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL of detected thumb image' }),
    ),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'og:title' })),
    title_link: Schema.optionalKey(Schema.String.annotate({ description: 'og:url' })),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Attachment type, could be empty, image, audio or video',
      }),
    ),
  }),
)

export type GetOGResponse = Schema.Schema.Type<typeof GetOGResponseSchema>

export const LimitInfoSchema = Schema.Struct({
  limit: Schema.Number.annotate({
    description: 'The maximum number of calls allowed for the time window',
  }),
  remaining: Schema.Number.annotate({
    description: 'The number of remaining calls in the current window',
  }),
  reset: Schema.Number.annotate({ description: 'The Unix timestamp of the next window' }),
})

export type LimitInfo = Schema.Schema.Type<typeof LimitInfoSchema>

export const GetRateLimitsResponseSchema = Schema.NullOr(
  Schema.Struct({
    android: Schema.optionalKey(
      Schema.Record(Schema.String, LimitInfoSchema).annotate({
        description: 'Map of endpoint rate limits for the Android platform',
      }),
    ),
    duration: Schema.String,
    ios: Schema.optionalKey(
      Schema.Record(Schema.String, LimitInfoSchema).annotate({
        description: 'Map of endpoint rate limits for the iOS platform',
      }),
    ),
    server_side: Schema.optionalKey(
      Schema.Record(Schema.String, LimitInfoSchema).annotate({
        description: 'Map of endpoint rate limits for the server-side platform',
      }),
    ),
    web: Schema.optionalKey(
      Schema.Record(Schema.String, LimitInfoSchema).annotate({
        description: 'Map of endpoint rate limits for the web platform',
      }),
    ),
  }),
)

export type GetRateLimitsResponse = Schema.Schema.Type<typeof GetRateLimitsResponseSchema>

export const GetReactionsResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    reactions: Schema.Array(ReactionSchema).annotate({ description: 'List of reactions' }),
  }),
)

export type GetReactionsResponse = Schema.Schema.Type<typeof GetReactionsResponseSchema>

export const GetRepliesResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    messages: Schema.Array(MessageSchema).annotate({ description: 'List of messages' }),
  }),
)

export type GetRepliesResponse = Schema.Schema.Type<typeof GetRepliesResponseSchema>

export const GetTaskResponseSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    duration: Schema.String,
    error: Schema.optionalKey(
      ErrorResultSchema.annotate({ description: 'Error produced by task' }),
    ),
    result: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description: 'Result produced by task after completion',
      }),
    ),
    status: Schema.String.annotate({ description: 'Current status of task' }),
    task_id: Schema.String.annotate({ description: 'ID of task' }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type GetTaskResponse = Schema.Schema.Type<typeof GetTaskResponseSchema>

export const GuestRequestSchema = Schema.NullOr(Schema.Struct({ user: UserObjectRequestSchema }))

export type GuestRequest = Schema.Schema.Type<typeof GuestRequestSchema>

export const GuestResponseSchema = Schema.NullOr(
  Schema.Struct({
    access_token: Schema.String.annotate({
      description: 'Authentication token to use for guest user',
    }),
    duration: Schema.String,
    user: Schema.optionalKey(UserObjectSchema.annotate({ description: 'Created user object' })),
  }),
)

export type GuestResponse = Schema.Schema.Type<typeof GuestResponseSchema>

export const HealthCheckEventSchema = Schema.Struct({
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  me: Schema.optionalKey(OwnUserSchema),
  type: Schema.String,
})

export type HealthCheckEvent = Schema.Schema.Type<typeof HealthCheckEventSchema>

export const HideChannelRequestSchema = Schema.NullOr(
  Schema.Struct({
    clear_history: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to clear message history of the channel or not',
      }),
    ),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type HideChannelRequest = Schema.Schema.Type<typeof HideChannelRequestSchema>

export const HideChannelResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type HideChannelResponse = Schema.Schema.Type<typeof HideChannelResponseSchema>

export const HuaweiConfigRequestSchema = Schema.Struct({
  Disabled: Schema.optionalKey(Schema.Boolean.annotate({ writeOnly: true })),
  id: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
})

export type HuaweiConfigRequest = Schema.Schema.Type<typeof HuaweiConfigRequestSchema>

export const ImageSizeSchema = Schema.Struct({
  crop: Schema.Literals(['top', 'bottom', 'left', 'right', 'center']).annotate({
    description: 'Crop mode',
  }),
  height: Schema.Number.annotate({ description: 'Target image height' }),
  resize: Schema.Literals(['clip', 'crop', 'scale', 'fill']).annotate({
    description: 'Resize method',
  }),
  width: Schema.Number.annotate({ description: 'Target image width' }),
})

export type ImageSize = Schema.Schema.Type<typeof ImageSizeSchema>

export const ImageSizeRequestSchema = Schema.Struct({
  crop: Schema.optionalKey(
    Schema.Literals(['top', 'bottom', 'left', 'right', 'center']).annotate({
      description: 'Crop mode',
    }),
  ),
  height: Schema.optionalKey(Schema.Number.annotate({ description: 'Target image height' })),
  resize: Schema.optionalKey(
    Schema.Literals(['clip', 'crop', 'scale', 'fill']).annotate({ description: 'Resize method' }),
  ),
  width: Schema.optionalKey(Schema.Number.annotate({ description: 'Target image width' })),
})

export type ImageSizeRequest = Schema.Schema.Type<typeof ImageSizeRequestSchema>

export const ImageUploadRequestSchema = Schema.NullOr(
  Schema.Struct({
    file: Schema.optionalKey(Schema.String),
    upload_sizes: Schema.optionalKey(
      Schema.Array(ImageSizeRequestSchema).annotate({
        description: 'field with JSON-encoded array of image size configurations',
      }),
    ),
    user: Schema.optionalKey(OnlyUserIDRequestSchema),
  }),
)

export type ImageUploadRequest = Schema.Schema.Type<typeof ImageUploadRequestSchema>

export const ImageUploadResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    file: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
      }),
    ),
    thumb_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
      }),
    ),
    upload_sizes: Schema.optionalKey(Schema.Array(ImageSizeSchema)),
  }),
)

export type ImageUploadResponse = Schema.Schema.Type<typeof ImageUploadResponseSchema>

export const ListBlockListResponseSchema = Schema.NullOr(
  Schema.Struct({
    blocklists: Schema.Array(BlockListSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type ListBlockListResponse = Schema.Schema.Type<typeof ListBlockListResponseSchema>

export const ListChannelTypesResponseSchema = Schema.NullOr(
  Schema.Struct({
    channel_types: Schema.Record(Schema.String, ChannelTypeConfigSchema).annotate({
      description: 'Object with all channel types',
    }),
    duration: Schema.String,
  }),
)

export type ListChannelTypesResponse = Schema.Schema.Type<typeof ListChannelTypesResponseSchema>

export const ListCommandsResponseSchema = Schema.NullOr(
  Schema.Struct({
    commands: Schema.Array(CommandSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type ListCommandsResponse = Schema.Schema.Type<typeof ListCommandsResponseSchema>

export const ListDevicesResponseSchema = Schema.NullOr(
  Schema.Struct({
    devices: Schema.Array(DeviceSchema).annotate({ description: 'List of devices' }),
    duration: Schema.String,
  }),
)

export type ListDevicesResponse = Schema.Schema.Type<typeof ListDevicesResponseSchema>

export const ListImportsResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    import_tasks: Schema.Array(ImportTaskSchema),
  }),
)

export type ListImportsResponse = Schema.Schema.Type<typeof ListImportsResponseSchema>

export const ListPermissionsResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    permissions: Schema.Array(PermissionSchema),
  }),
)

export type ListPermissionsResponse = Schema.Schema.Type<typeof ListPermissionsResponseSchema>

export const ListPushProvidersResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    push_providers: Schema.Array(PushProviderSchema),
  }),
)

export type ListPushProvidersResponse = Schema.Schema.Type<typeof ListPushProvidersResponseSchema>

export const ListRolesResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    roles: Schema.Array(RoleSchema),
  }),
)

export type ListRolesResponse = Schema.Schema.Type<typeof ListRolesResponseSchema>

export const MarkChannelsReadRequestSchema = Schema.NullOr(
  Schema.Struct({
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type MarkChannelsReadRequest = Schema.Schema.Type<typeof MarkChannelsReadRequestSchema>

export const MarkReadRequestSchema = Schema.NullOr(
  Schema.Struct({
    message_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the message that is considered last read by client',
      }),
    ),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type MarkReadRequest = Schema.Schema.Type<typeof MarkReadRequestSchema>

export const MarkReadResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    event: Schema.optionalKey(EventSchema.annotate({ description: 'Mark read event' })),
  }),
)

export type MarkReadResponse = Schema.Schema.Type<typeof MarkReadResponseSchema>

export const MarkUnreadRequestSchema = Schema.NullOr(
  Schema.Struct({
    message_id: Schema.String.annotate({
      description: 'ID of the message from where the channel is marked unread',
    }),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type MarkUnreadRequest = Schema.Schema.Type<typeof MarkUnreadRequestSchema>

export const MemberAddedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    member: Schema.optionalKey(ChannelMemberSchema),
    team: Schema.optionalKey(Schema.String),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type MemberAddedEvent = Schema.Schema.Type<typeof MemberAddedEventSchema>

export const MemberRemovedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    member: Schema.optionalKey(ChannelMemberSchema),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type MemberRemovedEvent = Schema.Schema.Type<typeof MemberRemovedEventSchema>

export const MemberUpdatedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    member: Schema.optionalKey(ChannelMemberSchema),
    team: Schema.optionalKey(Schema.String),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type MemberUpdatedEvent = Schema.Schema.Type<typeof MemberUpdatedEventSchema>

export const MembersResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    members: Schema.Array(ChannelMemberSchema).annotate({ description: 'List of found members' }),
  }),
)

export type MembersResponse = Schema.Schema.Type<typeof MembersResponseSchema>

export const MessageActionRequestSchema = Schema.NullOr(
  Schema.Struct({
    ID: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
    form_data: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Data to execute command with',
    }),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type MessageActionRequest = Schema.Schema.Type<typeof MessageActionRequestSchema>

export const MessageDeletedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    hard_delete: Schema.Boolean,
    message: Schema.optionalKey(MessageSchema),
    team: Schema.optionalKey(Schema.String),
    thread_participants: Schema.optionalKey(Schema.Array(UserObjectSchema)),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type MessageDeletedEvent = Schema.Schema.Type<typeof MessageDeletedEventSchema>

export const MessageFlagSchema = Schema.NullOr(
  Schema.Struct({
    approved_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by_automod: Schema.Boolean,
    message: Schema.optionalKey(MessageSchema),
    moderation_result: Schema.optionalKey(MessageModerationResultSchema),
    rejected_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    reviewed_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    reviewed_by: Schema.optionalKey(UserObjectSchema),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type MessageFlag = Schema.Schema.Type<typeof MessageFlagSchema>

export const MessageFlaggedEventSchema = Schema.NullOr(
  Schema.Struct({
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    flag: Schema.optionalKey(FlagSchema),
    message: Schema.optionalKey(MessageSchema),
    thread_participants: Schema.optionalKey(Schema.Array(UserObjectSchema)),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type MessageFlaggedEvent = Schema.Schema.Type<typeof MessageFlaggedEventSchema>

export const MessageNewEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    message: Schema.optionalKey(MessageSchema),
    team: Schema.optionalKey(Schema.String),
    thread_participants: Schema.optionalKey(Schema.Array(UserObjectSchema)),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
    watcher_count: Schema.Number,
  }),
)

export type MessageNewEvent = Schema.Schema.Type<typeof MessageNewEventSchema>

export const MessageReadEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    team: Schema.optionalKey(Schema.String),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type MessageReadEvent = Schema.Schema.Type<typeof MessageReadEventSchema>

export const MessageRequestSchema = Schema.Struct({
  attachments: Schema.Array(AttachmentRequestSchema).annotate({
    description: 'Array of message attachments',
  }),
  cid: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'Channel unique identifier in <type>:<id> format',
    }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains HTML markup of the message. Can only be set when using server-side API',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Message ID is unique string identifier of the message' }),
  ),
  mentioned_users: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of mentioned users' }),
  ),
  mml: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Should be empty if `text` is provided. Can only be set when using server-side API',
    }),
  ),
  parent: Schema.optionalKey(Schema.Array(Schema.Number)),
  parent_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of parent message (thread)' }),
  ),
  pin_expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date when pinned message expires' }),
  ),
  pinned: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether message is pinned or not' }),
  ),
  pinned_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date when message got pinned' }),
  ),
  pinned_by: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({ description: 'Contains user who pinned the message' }),
  ),
  quoted_message_id: Schema.optionalKey(Schema.String),
  reaction_scores: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
    }),
  ),
  show_in_channel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether thread reply should be shown in the channel as well',
    }),
  ),
  silent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether message is silent or not' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text of the message. Should be empty if `mml` is provided',
    }),
  ),
  user: Schema.optionalKey(
    UserObjectRequestSchema.annotate({
      description: 'Sender of the message. Required when using server-side API',
    }),
  ),
  user_id: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Represents any chat message' })

export type MessageRequest = Schema.Schema.Type<typeof MessageRequestSchema>

export const MessageResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    message: Schema.optionalKey(MessageSchema),
  }),
)

export type MessageResponse = Schema.Schema.Type<typeof MessageResponseSchema>

export const MessageUnblockedEventSchema = Schema.Struct({
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  message: Schema.optionalKey(MessageSchema),
  thread_participants: Schema.optionalKey(Schema.Array(UserObjectSchema)),
  type: Schema.String,
  user: Schema.optionalKey(UserObjectSchema),
})

export type MessageUnblockedEvent = Schema.Schema.Type<typeof MessageUnblockedEventSchema>

export const MessageUpdatedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    message: Schema.optionalKey(MessageSchema),
    team: Schema.optionalKey(Schema.String),
    thread_participants: Schema.optionalKey(Schema.Array(UserObjectSchema)),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type MessageUpdatedEvent = Schema.Schema.Type<typeof MessageUpdatedEventSchema>

export const MessageWithPendingMetadataResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    message: Schema.optionalKey(MessageSchema),
    pending_message_metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Metadata attached to a message while it is pending',
      }),
    ),
  }),
)

export type MessageWithPendingMetadataResponse = Schema.Schema.Type<
  typeof MessageWithPendingMetadataResponseSchema
>

export const MuteChannelRequestSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      channel_cids: Schema.Array(Schema.String).annotate({
        description: 'Channel CIDs to mute (if multiple channels)',
      }),
      expiration: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Duration of mute in milliseconds' }),
      ),
      user: Schema.optionalKey(UserObjectRequestSchema),
      user_id: Schema.optionalKey(Schema.String),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['channel_cid'].every((key) => key in input))),
)

export type MuteChannelRequest = Schema.Schema.Type<typeof MuteChannelRequestSchema>

export const MuteChannelResponseSchema = Schema.NullOr(
  Schema.Struct({
    channel_mute: Schema.optionalKey(
      ChannelMuteSchema.annotate({
        description: 'Object with channel mute (if one channel was muted)',
      }),
    ),
    channel_mutes: Schema.optionalKey(
      Schema.Array(ChannelMuteSchema).annotate({
        description: 'Object with mutes (if multiple channels were muted)',
      }),
    ),
    duration: Schema.String,
    own_user: Schema.optionalKey(
      OwnUserSchema.annotate({
        description: 'Authorized user object with fresh mutes information',
      }),
    ),
  }),
)

export type MuteChannelResponse = Schema.Schema.Type<typeof MuteChannelResponseSchema>

export const MuteUserRequestSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      target_ids: Schema.Array(Schema.String).annotate({
        description: 'User IDs to mute (if multiple users)',
      }),
      timeout: Schema.optionalKey(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'Duration of mute in minutes',
        }),
      ),
      user: Schema.optionalKey(UserObjectRequestSchema),
      user_id: Schema.optionalKey(Schema.String),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['target_id'].every((key) => key in input))),
)

export type MuteUserRequest = Schema.Schema.Type<typeof MuteUserRequestSchema>

export const MuteUserResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    mute: Schema.optionalKey(
      UserMuteSchema.annotate({ description: 'Object with user mute (if one user was muted)' }),
    ),
    mutes: Schema.optionalKey(
      Schema.Array(UserMuteSchema).annotate({
        description: 'Object with mutes (if multiple users were muted)',
      }),
    ),
    own_user: Schema.optionalKey(
      OwnUserSchema.annotate({
        description: 'Authorized user object with fresh mutes information',
      }),
    ),
  }),
)

export type MuteUserResponse = Schema.Schema.Type<typeof MuteUserResponseSchema>

export const NotificationAddedToChannelEventSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  member: Schema.optionalKey(ChannelMemberSchema),
  type: Schema.String,
})

export type NotificationAddedToChannelEvent = Schema.Schema.Type<
  typeof NotificationAddedToChannelEventSchema
>

export const NotificationChannelDeletedEventSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  team: Schema.optionalKey(Schema.String),
  type: Schema.String,
})

export type NotificationChannelDeletedEvent = Schema.Schema.Type<
  typeof NotificationChannelDeletedEventSchema
>

export const NotificationChannelMutesUpdatedEventSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  me: OwnUserSchema,
  type: Schema.String,
})

export type NotificationChannelMutesUpdatedEvent = Schema.Schema.Type<
  typeof NotificationChannelMutesUpdatedEventSchema
>

export const NotificationChannelTruncatedEventSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  type: Schema.String,
})

export type NotificationChannelTruncatedEvent = Schema.Schema.Type<
  typeof NotificationChannelTruncatedEventSchema
>

export const NotificationInviteAcceptedEventSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  member: Schema.optionalKey(ChannelMemberSchema),
  type: Schema.String,
  user: Schema.optionalKey(UserObjectSchema),
})

export type NotificationInviteAcceptedEvent = Schema.Schema.Type<
  typeof NotificationInviteAcceptedEventSchema
>

export const NotificationInviteRejectedEventSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  member: Schema.optionalKey(ChannelMemberSchema),
  type: Schema.String,
  user: Schema.optionalKey(UserObjectSchema),
})

export type NotificationInviteRejectedEvent = Schema.Schema.Type<
  typeof NotificationInviteRejectedEventSchema
>

export const NotificationInvitedEventSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  member: Schema.optionalKey(ChannelMemberSchema),
  type: Schema.String,
  user: Schema.optionalKey(UserObjectSchema),
})

export type NotificationInvitedEvent = Schema.Schema.Type<typeof NotificationInvitedEventSchema>

export const NotificationMarkReadEventSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  team: Schema.optionalKey(Schema.String),
  total_unread_count: Schema.Number,
  type: Schema.String,
  unread_channels: Schema.Number,
  unread_count: Schema.Number,
  user: Schema.optionalKey(UserObjectSchema),
})

export type NotificationMarkReadEvent = Schema.Schema.Type<typeof NotificationMarkReadEventSchema>

export const NotificationMarkUnreadEventSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  team: Schema.optionalKey(Schema.String),
  total_unread_count: Schema.Number,
  type: Schema.String,
  unread_channels: Schema.Number,
  unread_count: Schema.Number,
  user: Schema.optionalKey(UserObjectSchema),
})

export type NotificationMarkUnreadEvent = Schema.Schema.Type<
  typeof NotificationMarkUnreadEventSchema
>

export const NotificationMutesUpdatedEventSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  me: OwnUserSchema,
  type: Schema.String,
})

export type NotificationMutesUpdatedEvent = Schema.Schema.Type<
  typeof NotificationMutesUpdatedEventSchema
>

export const NotificationNewMessageEventSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  message: MessageSchema,
  team: Schema.optionalKey(Schema.String),
  type: Schema.String,
})

export type NotificationNewMessageEvent = Schema.Schema.Type<
  typeof NotificationNewMessageEventSchema
>

export const NotificationRemovedFromChannelEventSchema = Schema.Struct({
  channel: Schema.optionalKey(ChannelResponseSchema),
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  member: Schema.optionalKey(ChannelMemberSchema),
  type: Schema.String,
  user: Schema.optionalKey(UserObjectSchema),
})

export type NotificationRemovedFromChannelEvent = Schema.Schema.Type<
  typeof NotificationRemovedFromChannelEventSchema
>

export const PushConfigRequestSchema = Schema.Struct({
  offline_only: Schema.optionalKey(Schema.Boolean),
  version: Schema.optionalKey(Schema.Literals(['v1', 'v2'])),
})

export type PushConfigRequest = Schema.Schema.Type<typeof PushConfigRequestSchema>

export const PushProviderRequestSchema = Schema.Struct({
  apn_auth_key: Schema.optionalKey(Schema.String),
  apn_auth_type: Schema.optionalKey(Schema.String),
  apn_development: Schema.optionalKey(Schema.Boolean),
  apn_host: Schema.optionalKey(Schema.String),
  apn_key_id: Schema.optionalKey(Schema.String),
  apn_notification_template: Schema.optionalKey(Schema.String),
  apn_p12_cert: Schema.optionalKey(Schema.String),
  apn_team_id: Schema.optionalKey(Schema.String),
  apn_topic: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  disabled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  disabled_reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  firebase_apn_template: Schema.optionalKey(Schema.String),
  firebase_credentials: Schema.optionalKey(Schema.String),
  firebase_data_template: Schema.optionalKey(Schema.String),
  firebase_notification_template: Schema.optionalKey(Schema.String),
  firebase_server_key: Schema.optionalKey(Schema.String),
  huawei_app_id: Schema.optionalKey(Schema.String),
  huawei_app_secret: Schema.optionalKey(Schema.String),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 36, {
      expected: 'a string of at most 36 characters',
    }),
  ),
  type: Schema.optionalKey(Schema.Number),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  xiaomi_app_secret: Schema.optionalKey(Schema.String),
  xiaomi_package_name: Schema.optionalKey(Schema.String),
})

export type PushProviderRequest = Schema.Schema.Type<typeof PushProviderRequestSchema>

export const SortParamSchema = Schema.NullOr(
  Schema.Struct({
    direction: Schema.optionalKey(Schema.Number),
    field: Schema.optionalKey(Schema.String),
  }),
)

export type SortParam = Schema.Schema.Type<typeof SortParamSchema>

export const QueryBannedUsersRequestSchema = Schema.Struct({
  created_at_after: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at_after_or_equal: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at_before: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at_before_or_equal: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  filter_conditions: Schema.Record(Schema.String, Schema.Unknown),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isLessThanOrEqualTo(300))),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isLessThanOrEqualTo(10000))),
  sort: Schema.optionalKey(Schema.Array(SortParamSchema)),
  user: Schema.optionalKey(
    UserObjectSchema.annotate({
      description: '**Server-side only**. User object which server acts upon',
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({ description: '**Server-side only**. User ID which server acts upon' }),
  ),
})

export type QueryBannedUsersRequest = Schema.Schema.Type<typeof QueryBannedUsersRequestSchema>

export const QueryBannedUsersResponseSchema = Schema.NullOr(
  Schema.Struct({
    bans: Schema.Array(BanResponseSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type QueryBannedUsersResponse = Schema.Schema.Type<typeof QueryBannedUsersResponseSchema>

export const QueryCampaignsRequestSchema = Schema.Struct({
  filter_conditions: Schema.Record(Schema.String, Schema.Unknown),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20)),
  ),
  sort: Schema.optionalKey(CampaignSortSchema),
})

export type QueryCampaignsRequest = Schema.Schema.Type<typeof QueryCampaignsRequestSchema>

export const QueryCampaignsResponseSchema = Schema.NullOr(
  Schema.Struct({
    campaigns: Schema.Array(CampaignSchema),
    channels: Schema.Record(Schema.String, ChannelSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    segments: Schema.Record(Schema.String, SegmentSchema),
    users: Schema.Record(Schema.String, UserObjectSchema),
  }),
)

export type QueryCampaignsResponse = Schema.Schema.Type<typeof QueryCampaignsResponseSchema>

export const SortParamRequestSchema = Schema.NullOr(
  Schema.Struct({
    direction: Schema.optionalKey(Schema.Number),
    field: Schema.optionalKey(Schema.String),
  }),
)

export type SortParamRequest = Schema.Schema.Type<typeof SortParamRequestSchema>

export const QueryChannelsRequestSchema = Schema.NullOr(
  Schema.Struct({
    client_id: Schema.optionalKey(Schema.String),
    connection_id: Schema.optionalKey(Schema.String),
    filter_conditions: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
    limit: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Number of channels to limit' }),
    ),
    member_limit: Schema.optionalKey(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ).annotate({ description: 'Number of members to limit' }),
    ),
    message_limit: Schema.optionalKey(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Number of messages to limit',
      }),
    ),
    offset: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Channel pagination offset' }),
    ),
    presence: Schema.optionalKey(Schema.Boolean),
    sort: Schema.Array(SortParamRequestSchema).annotate({ description: 'List of sort parameters' }),
    state: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether to update channel state or not' }),
    ),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
    watch: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether to start watching found channels or not' }),
    ),
  }),
)

export type QueryChannelsRequest = Schema.Schema.Type<typeof QueryChannelsRequestSchema>

export const QueryMembersRequestSchema = Schema.Struct({
  created_at_after: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at_after_or_equal: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at_before: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at_before_or_equal: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  filter_conditions: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description: 'Filter to apply to members',
  }),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Channel ID to interact with' }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(300)).annotate(
      { description: 'Number of records to return' },
    ),
  ),
  members: Schema.optionalKey(
    Schema.Array(ChannelMemberSchema).annotate({
      description: 'List of members to search in distinct channels',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isLessThanOrEqualTo(10000)).annotate({
      description: 'Number of records to offset',
    }),
  ),
  sort: Schema.optionalKey(
    Schema.Array(SortParamSchema).annotate({ description: 'Array of sort parameters' }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'Channel type to interact with' }),
  user: Schema.optionalKey(UserObjectSchema),
  user_id: Schema.optionalKey(Schema.String),
  user_id_gt: Schema.optionalKey(Schema.String),
  user_id_gte: Schema.optionalKey(Schema.String),
  user_id_lt: Schema.optionalKey(Schema.String),
  user_id_lte: Schema.optionalKey(Schema.String),
})

export type QueryMembersRequest = Schema.Schema.Type<typeof QueryMembersRequestSchema>

export const QueryMessageFlagsRequestSchema = Schema.Struct({
  filter_conditions: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(300)),
  ),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isLessThanOrEqualTo(10000))),
  user: Schema.optionalKey(
    UserObjectSchema.annotate({
      description: '**Server-side only**. User object which server acts upon',
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({ description: '**Server-side only**. User ID which server acts upon' }),
  ),
})

export type QueryMessageFlagsRequest = Schema.Schema.Type<typeof QueryMessageFlagsRequestSchema>

export const QueryMessageFlagsResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    flags: Schema.Array(MessageFlagSchema),
  }),
)

export type QueryMessageFlagsResponse = Schema.Schema.Type<typeof QueryMessageFlagsResponseSchema>

export const QueryRecipientsRequestSchema = Schema.Struct({
  filter_conditions: Schema.Record(Schema.String, Schema.Unknown),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20)),
  ),
  sort: Schema.optionalKey(CampaignSortSchema),
})

export type QueryRecipientsRequest = Schema.Schema.Type<typeof QueryRecipientsRequestSchema>

export const RecipientSchema = Schema.NullOr(
  Schema.Struct({
    campaign_id: Schema.String,
    channel_cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    details: Schema.String,
    message_id: Schema.String,
    receiver_id: Schema.String,
    status: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Recipient = Schema.Schema.Type<typeof RecipientSchema>

export const QueryRecipientsResponseSchema = Schema.NullOr(
  Schema.Struct({
    campaigns: Schema.Record(Schema.String, CampaignSchema),
    channels: Schema.Record(Schema.String, ChannelSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    recipients: Schema.Array(RecipientSchema),
    segments: Schema.Record(Schema.String, SegmentSchema),
    users: Schema.Record(Schema.String, UserObjectSchema),
  }),
)

export type QueryRecipientsResponse = Schema.Schema.Type<typeof QueryRecipientsResponseSchema>

export const QuerySegmentsRequestSchema = Schema.Struct({
  filter_conditions: Schema.Record(Schema.String, Schema.Unknown),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20)),
  ),
  sort: Schema.optionalKey(CampaignSortSchema),
})

export type QuerySegmentsRequest = Schema.Schema.Type<typeof QuerySegmentsRequestSchema>

export const QuerySegmentsResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    segments: Schema.Array(SegmentSchema),
  }),
)

export type QuerySegmentsResponse = Schema.Schema.Type<typeof QuerySegmentsResponseSchema>

export const QueryUsersRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  connection_id: Schema.optionalKey(Schema.String),
  filter_conditions: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description: 'User filters',
  }),
  id_gt: Schema.optionalKey(Schema.String),
  id_gte: Schema.optionalKey(Schema.String),
  id_lt: Schema.optionalKey(Schema.String),
  id_lte: Schema.optionalKey(Schema.String),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
  ),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isLessThanOrEqualTo(1000))),
  presence: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Request user presence status' }),
  ),
  sort: Schema.Array(SortParamSchema).annotate({ description: 'Array of sort parameters' }),
  user: Schema.optionalKey(UserObjectSchema),
  user_id: Schema.optionalKey(Schema.String),
})

export type QueryUsersRequest = Schema.Schema.Type<typeof QueryUsersRequestSchema>

export const ReactionDeletedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    message: Schema.optionalKey(MessageSchema),
    reaction: Schema.optionalKey(ReactionSchema),
    team: Schema.optionalKey(Schema.String),
    thread_participants: Schema.optionalKey(Schema.Array(UserObjectSchema)),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type ReactionDeletedEvent = Schema.Schema.Type<typeof ReactionDeletedEventSchema>

export const ReactionNewEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    message: Schema.optionalKey(MessageSchema),
    reaction: Schema.optionalKey(ReactionSchema),
    team: Schema.optionalKey(Schema.String),
    thread_participants: Schema.optionalKey(Schema.Array(UserObjectSchema)),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type ReactionNewEvent = Schema.Schema.Type<typeof ReactionNewEventSchema>

export const ReactionRemovalResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    message: Schema.optionalKey(MessageSchema),
    reaction: Schema.optionalKey(ReactionSchema),
  }),
)

export type ReactionRemovalResponse = Schema.Schema.Type<typeof ReactionRemovalResponseSchema>

export const ReactionResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    message: Schema.optionalKey(MessageSchema),
    reaction: Schema.optionalKey(ReactionSchema),
  }),
)

export type ReactionResponse = Schema.Schema.Type<typeof ReactionResponseSchema>

export const ReactionUpdatedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    message: MessageSchema,
    reaction: ReactionSchema,
    team: Schema.optionalKey(Schema.String),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type ReactionUpdatedEvent = Schema.Schema.Type<typeof ReactionUpdatedEventSchema>

export const ReactivateUserRequestSchema = Schema.NullOr(
  Schema.Struct({
    created_by_id: Schema.optionalKey(
      Schema.String.annotate({ description: "ID of the user who's reactivating the user" }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Set this field to put new name for the user' }),
    ),
    restore_messages: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Restore previously deleted messages' }),
    ),
    user_id: Schema.String,
  }),
)

export type ReactivateUserRequest = Schema.Schema.Type<typeof ReactivateUserRequestSchema>

export const ReactivateUserResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type ReactivateUserResponse = Schema.Schema.Type<typeof ReactivateUserResponseSchema>

export const ReactivateUsersRequestSchema = Schema.NullOr(
  Schema.Struct({
    created_by_id: Schema.optionalKey(
      Schema.String.annotate({ description: "ID of the user who's reactivating the users" }),
    ),
    restore_messages: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Restore previously deleted messages' }),
    ),
    user_ids: Schema.Array(Schema.String).annotate({ description: 'User IDs to reactivate' }),
  }),
)

export type ReactivateUsersRequest = Schema.Schema.Type<typeof ReactivateUsersRequestSchema>

export const ReactivateUsersResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    task_id: Schema.String,
  }),
)

export type ReactivateUsersResponse = Schema.Schema.Type<typeof ReactivateUsersResponseSchema>

export const ResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const RestoreUsersRequestSchema = Schema.NullOr(
  Schema.Struct({ user_ids: Schema.Array(Schema.String) }),
)

export type RestoreUsersRequest = Schema.Schema.Type<typeof RestoreUsersRequestSchema>

export const ResumeCampaignRequestSchema = Schema.Struct({})

export type ResumeCampaignRequest = Schema.Schema.Type<typeof ResumeCampaignRequestSchema>

export const ResumeCampaignResponseSchema = Schema.NullOr(
  Schema.Struct({
    campaign: Schema.optionalKey(CampaignSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type ResumeCampaignResponse = Schema.Schema.Type<typeof ResumeCampaignResponseSchema>

export const ScheduleCampaignRequestSchema = Schema.NullOr(
  Schema.Struct({
    scheduled_for: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
  }),
)

export type ScheduleCampaignRequest = Schema.Schema.Type<typeof ScheduleCampaignRequestSchema>

export const ScheduleCampaignResponseSchema = Schema.NullOr(
  Schema.Struct({
    campaign: Schema.optionalKey(CampaignSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type ScheduleCampaignResponse = Schema.Schema.Type<typeof ScheduleCampaignResponseSchema>

export const SearchRequestSchema = Schema.Struct({
  filter_conditions: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description: 'Channel filter conditions',
  }),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of messages to return' }),
  ),
  message_filter_conditions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Message filter conditions',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination parameter. Cannot be used with non-zero offset.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Pagination offset. Cannot be used with sort or next.' }),
  ),
  query: Schema.optionalKey(Schema.String.annotate({ description: 'Search phrase' })),
  sort: Schema.optionalKey(
    Schema.Array(SortParamSchema).annotate({
      description: 'Sort parameters. Cannot be used with non-zero offset',
    }),
  ),
})

export type SearchRequest = Schema.Schema.Type<typeof SearchRequestSchema>

export const SearchResultMessageSchema = Schema.Struct({
  attachments: Schema.Array(AttachmentSchema),
  before_message_send_failed: Schema.optionalKey(Schema.Boolean),
  channel: Schema.optionalKey(ChannelResponseSchema.annotate({ description: 'Channel object' })),
  cid: Schema.String,
  command: Schema.optionalKey(Schema.String),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  html: Schema.String,
  i18n: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  id: Schema.String,
  image_labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  latest_reactions: Schema.Array(ReactionSchema),
  mentioned_users: Schema.Array(UserObjectSchema),
  mml: Schema.optionalKey(Schema.String),
  own_reactions: Schema.Array(ReactionSchema),
  parent_id: Schema.optionalKey(Schema.String),
  pin_expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pinned: Schema.Boolean,
  pinned_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pinned_by: Schema.optionalKey(UserObjectSchema),
  quoted_message: Schema.optionalKey(MessageSchema),
  quoted_message_id: Schema.optionalKey(Schema.String),
  reaction_counts: Schema.Record(Schema.String, Schema.Number),
  reaction_scores: Schema.Record(Schema.String, Schema.Number),
  reply_count: Schema.Number,
  shadowed: Schema.Boolean,
  show_in_channel: Schema.optionalKey(Schema.Boolean),
  silent: Schema.Boolean,
  text: Schema.String,
  thread_participants: Schema.optionalKey(Schema.Array(UserObjectSchema)),
  type: Schema.String,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  user: Schema.optionalKey(UserObjectSchema),
})

export type SearchResultMessage = Schema.Schema.Type<typeof SearchResultMessageSchema>

export const SearchResultSchema = Schema.NullOr(
  Schema.Struct({
    message: Schema.optionalKey(
      SearchResultMessageSchema.annotate({ description: 'Found message' }),
    ),
  }),
)

export type SearchResult = Schema.Schema.Type<typeof SearchResultSchema>

export const SearchWarningSchema = Schema.Struct({
  channel_search_cids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Channel CIDs for the searched channels' }),
  ),
  channel_search_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of channels searched' }),
  ),
  warning_code: Schema.Number.annotate({ description: 'Code corresponding to the warning' }),
  warning_description: Schema.String.annotate({ description: 'Description of the warning' }),
})

export type SearchWarning = Schema.Schema.Type<typeof SearchWarningSchema>

export const SearchResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    next: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Value to pass to the next search query in order to paginate',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Value that points to the previous page. Pass as the next value in a search query to paginate backwards',
      }),
    ),
    results: Schema.Array(SearchResultSchema).annotate({ description: 'Search results' }),
    results_warning: Schema.optionalKey(
      SearchWarningSchema.annotate({ description: 'Warning about the search results' }),
    ),
  }),
)

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const SegmentUpdateableFieldsRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  filter: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals(['user', 'channel'])),
})

export type SegmentUpdateableFieldsRequest = Schema.Schema.Type<
  typeof SegmentUpdateableFieldsRequestSchema
>

export const SendEventRequestSchema = Schema.NullOr(Schema.Struct({ event: EventRequestSchema }))

export type SendEventRequest = Schema.Schema.Type<typeof SendEventRequestSchema>

export const SendMessageRequestSchema = Schema.NullOr(
  Schema.Struct({
    force_moderation: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enable moderation on server-side requests' }),
    ),
    is_pending_message: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Make the message a pending message. This message will not be viewable to others until it is committed.',
      }),
    ),
    message: MessageRequestSchema,
    pending_message_metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    skip_enrich_url: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Do not try to enrich the links within message' }),
    ),
    skip_push: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Disables all push notifications for this message' }),
    ),
  }),
).annotate({ description: 'Contains all information needed to send new message' })

export type SendMessageRequest = Schema.Schema.Type<typeof SendMessageRequestSchema>

export const SendReactionRequestSchema = Schema.NullOr(
  Schema.Struct({
    ID: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
    enforce_unique: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether to replace all existing user reactions' }),
    ),
    reaction: ReactionRequestSchema,
    skip_push: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Skips any mobile push notifications' }),
    ),
  }),
)

export type SendReactionRequest = Schema.Schema.Type<typeof SendReactionRequestSchema>

export const UserCustomEventRequestSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  type: Schema.String,
})

export type UserCustomEventRequest = Schema.Schema.Type<typeof UserCustomEventRequestSchema>

export const SendUserCustomEventRequestSchema = Schema.NullOr(
  Schema.Struct({ event: UserCustomEventRequestSchema }),
)

export type SendUserCustomEventRequest = Schema.Schema.Type<typeof SendUserCustomEventRequestSchema>

export const ShowChannelRequestSchema = Schema.NullOr(
  Schema.Struct({
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type ShowChannelRequest = Schema.Schema.Type<typeof ShowChannelRequestSchema>

export const ShowChannelResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type ShowChannelResponse = Schema.Schema.Type<typeof ShowChannelResponseSchema>

export const StopCampaignRequestSchema = Schema.NullOr(Schema.Struct({}))

export type StopCampaignRequest = Schema.Schema.Type<typeof StopCampaignRequestSchema>

export const StopCampaignResponseSchema = Schema.NullOr(
  Schema.Struct({
    campaign: Schema.optionalKey(CampaignSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type StopCampaignResponse = Schema.Schema.Type<typeof StopCampaignResponseSchema>

export const StopWatchingResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type StopWatchingResponse = Schema.Schema.Type<typeof StopWatchingResponseSchema>

export const SyncRequestSchema = Schema.NullOr(
  Schema.Struct({
    channel_cids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of channel CIDs to sync' }),
    ),
    client_id: Schema.optionalKey(Schema.String),
    connection_id: Schema.optionalKey(Schema.String),
    last_sync_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date from which synchronization should happen' }),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
    watch: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to true this will start watching requested and newly added channels that user has access to. If error occurred with this option enabled and it is not an input error - channels will still be watched.',
      }),
    ),
    with_inaccessible_cids: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "If set to true this will add 'inaccessible_cids' to response type",
      }),
    ),
  }),
)

export type SyncRequest = Schema.Schema.Type<typeof SyncRequestSchema>

export const SyncResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    events: Schema.Array(EventSchema).annotate({ description: 'List of events' }),
    inaccessible_cids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: "List of CIDs that user can't access" }),
    ),
  }),
)

export type SyncResponse = Schema.Schema.Type<typeof SyncResponseSchema>

export const TestCampaignRequestSchema = Schema.NullOr(
  Schema.Struct({ users: Schema.Array(Schema.String) }),
)

export type TestCampaignRequest = Schema.Schema.Type<typeof TestCampaignRequestSchema>

export const TestCampaignResponseSchema = Schema.NullOr(
  Schema.Struct({
    details: Schema.optionalKey(Schema.String),
    duration: Schema.String,
    results: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Result of the test per user',
      }),
    ),
    status: Schema.String,
  }),
)

export type TestCampaignResponse = Schema.Schema.Type<typeof TestCampaignResponseSchema>

export const TranslateMessageRequestSchema = Schema.NullOr(
  Schema.Struct({
    language: Schema.Literals([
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
    ]).annotate({ description: 'Language to translate message to' }),
  }),
)

export type TranslateMessageRequest = Schema.Schema.Type<typeof TranslateMessageRequestSchema>

export const TruncateChannelRequestSchema = Schema.NullOr(
  Schema.Struct({
    hard_delete: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Permanently delete channel data (messages, reactions, etc.)',
      }),
    ),
    message: Schema.optionalKey(MessageRequestSchema),
    skip_push: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'When `message` is set disables all push notifications for it',
      }),
    ),
    truncated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Truncate channel data up to `truncated_at`. The system message (if provided) creation time is always greater than `truncated_at`',
      }),
    ),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type TruncateChannelRequest = Schema.Schema.Type<typeof TruncateChannelRequestSchema>

export const TruncateChannelResponseSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    message: Schema.optionalKey(MessageSchema),
  }),
)

export type TruncateChannelResponse = Schema.Schema.Type<typeof TruncateChannelResponseSchema>

export const TypingStartEventSchema = Schema.Struct({
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  parent_id: Schema.optionalKey(Schema.String),
  type: Schema.String,
  user: Schema.optionalKey(UserObjectSchema),
})

export type TypingStartEvent = Schema.Schema.Type<typeof TypingStartEventSchema>

export const TypingStopEventSchema = Schema.Struct({
  channel_id: Schema.String,
  channel_type: Schema.String,
  cid: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  parent_id: Schema.optionalKey(Schema.String),
  type: Schema.String,
  user: Schema.optionalKey(UserObjectSchema),
})

export type TypingStopEvent = Schema.Schema.Type<typeof TypingStopEventSchema>

export const UnmuteChannelRequestSchema = Schema.NullOr(
  Schema.Struct({
    channel_cid: Schema.String,
    channel_cids: Schema.Array(Schema.String),
    expiration: Schema.optionalKey(Schema.Number),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type UnmuteChannelRequest = Schema.Schema.Type<typeof UnmuteChannelRequestSchema>

export const UnmuteResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type UnmuteResponse = Schema.Schema.Type<typeof UnmuteResponseSchema>

export const UnmuteUserRequestSchema = Schema.NullOr(
  Schema.Struct({
    target_id: Schema.String,
    target_ids: Schema.Array(Schema.String),
    timeout: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type UnmuteUserRequest = Schema.Schema.Type<typeof UnmuteUserRequestSchema>

export const XiaomiConfigRequestSchema = Schema.Struct({
  Disabled: Schema.optionalKey(Schema.Boolean.annotate({ writeOnly: true })),
  package_name: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
})

export type XiaomiConfigRequest = Schema.Schema.Type<typeof XiaomiConfigRequestSchema>

export const UpdateAppRequestSchema = Schema.NullOr(
  Schema.Struct({
    agora_options: Schema.optionalKey(ConfigRequestSchema),
    apn_config: Schema.optionalKey(APNConfigRequestSchema),
    async_moderation_config: Schema.optionalKey(AsyncModerationConfigurationRequestSchema),
    async_url_enrich_enabled: Schema.optionalKey(Schema.Boolean),
    auto_translation_enabled: Schema.optionalKey(Schema.Boolean),
    before_message_send_hook_url: Schema.optionalKey(Schema.String),
    cdn_expiration_seconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(14400),
        Schema.isLessThanOrEqualTo(1209600),
      ),
    ),
    channel_hide_members_only: Schema.optionalKey(Schema.Boolean),
    custom_action_handler_url: Schema.optionalKey(Schema.String),
    disable_auth_checks: Schema.optionalKey(Schema.Boolean),
    disable_permissions_checks: Schema.optionalKey(Schema.Boolean),
    enforce_unique_usernames: Schema.optionalKey(Schema.Literals(['no', 'app', 'team'])),
    file_upload_config: Schema.optionalKey(FileUploadConfigRequestSchema),
    firebase_config: Schema.optionalKey(FirebaseConfigRequestSchema),
    grants: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
    hms_options: Schema.optionalKey(ConfigRequestSchema),
    huawei_config: Schema.optionalKey(HuaweiConfigRequestSchema),
    image_moderation_block_labels: Schema.optionalKey(Schema.Array(Schema.String)),
    image_moderation_enabled: Schema.optionalKey(Schema.Boolean),
    image_moderation_labels: Schema.optionalKey(Schema.Array(Schema.String)),
    image_upload_config: Schema.optionalKey(FileUploadConfigRequestSchema),
    migrate_permissions_to_v2: Schema.optionalKey(Schema.Boolean),
    multi_tenant_enabled: Schema.optionalKey(Schema.Boolean),
    permission_version: Schema.optionalKey(Schema.Literals(['v1', 'v2'])),
    push_config: Schema.optionalKey(PushConfigRequestSchema),
    reminders_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(60), Schema.isLessThanOrEqualTo(86400)),
    ),
    revoke_tokens_issued_before: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    sqs_key: Schema.optionalKey(Schema.String),
    sqs_secret: Schema.optionalKey(Schema.String),
    sqs_url: Schema.optionalKey(Schema.String),
    user_search_disallowed_roles: Schema.optionalKey(Schema.Array(Schema.String)),
    video_provider: Schema.optionalKey(Schema.Literals(['agora', 'hms'])),
    webhook_events: Schema.optionalKey(Schema.Array(Schema.String)),
    webhook_url: Schema.optionalKey(Schema.String),
    xiaomi_config: Schema.optionalKey(XiaomiConfigRequestSchema),
  }),
)

export type UpdateAppRequest = Schema.Schema.Type<typeof UpdateAppRequestSchema>

export const UpdateBlockListRequestSchema = Schema.NullOr(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
    words: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
)

export type UpdateBlockListRequest = Schema.Schema.Type<typeof UpdateBlockListRequestSchema>

export const UpdateCampaignRequestSchema = Schema.NullOr(
  Schema.Struct({ campaign: CampaignUpdateableFieldsRequestSchema }),
)

export type UpdateCampaignRequest = Schema.Schema.Type<typeof UpdateCampaignRequestSchema>

export const UpdateCampaignResponseSchema = Schema.NullOr(
  Schema.Struct({
    campaign: Schema.optionalKey(CampaignSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
  }),
)

export type UpdateCampaignResponse = Schema.Schema.Type<typeof UpdateCampaignResponseSchema>

export const UpdateChannelPartialRequestSchema = Schema.NullOr(
  Schema.Struct({
    set: Schema.Record(Schema.String, Schema.Unknown),
    unset: Schema.Array(Schema.String),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type UpdateChannelPartialRequest = Schema.Schema.Type<
  typeof UpdateChannelPartialRequestSchema
>

export const UpdateChannelPartialResponseSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    members: Schema.Array(ChannelMemberSchema),
  }),
)

export type UpdateChannelPartialResponse = Schema.Schema.Type<
  typeof UpdateChannelPartialResponseSchema
>

export const UpdateChannelRequestSchema = Schema.NullOr(
  Schema.Struct({
    accept_invite: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Set to `true` to accept the invite' }),
    ),
    add_members: Schema.optionalKey(
      Schema.Array(ChannelMemberRequestSchema).annotate({
        description: 'List of user IDs to add to the channel',
      }),
    ),
    add_moderators: Schema.Array(Schema.String).annotate({
      description: 'List of user IDs to make channel moderators',
    }),
    assign_roles: Schema.optionalKey(
      Schema.Array(ChannelMemberRequestSchema).annotate({
        description:
          'List of channel member role assignments. If any specified user is not part of the channel, the request will fail',
      }),
    ),
    cooldown: Schema.optionalKey(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(120),
      ).annotate({ description: 'Sets cool down period for the channel in seconds' }),
    ),
    data: Schema.optionalKey(ChannelRequestSchema),
    demote_moderators: Schema.Array(Schema.String).annotate({
      description: 'List of user IDs to take away moderators status from',
    }),
    hide_history: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Set to `true` to hide channel's history when adding new members",
      }),
    ),
    invites: Schema.optionalKey(
      Schema.Array(ChannelMemberRequestSchema).annotate({
        description: 'List of user IDs to invite to the channel',
      }),
    ),
    message: Schema.optionalKey(
      MessageRequestSchema.annotate({
        description: 'Message to send to the chat when channel is successfully updated',
      }),
    ),
    reject_invite: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Set to `true` to reject the invite' }),
    ),
    remove_members: Schema.Array(Schema.String).annotate({
      description: 'List of user IDs to remove from the channel',
    }),
    skip_push: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'When `message` is set disables all push notifications for it',
      }),
    ),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type UpdateChannelRequest = Schema.Schema.Type<typeof UpdateChannelRequestSchema>

export const UpdateChannelResponseSchema = Schema.NullOr(
  Schema.Struct({
    channel: Schema.optionalKey(ChannelResponseSchema),
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    members: Schema.Array(ChannelMemberSchema),
    message: Schema.optionalKey(MessageSchema),
  }),
)

export type UpdateChannelResponse = Schema.Schema.Type<typeof UpdateChannelResponseSchema>

export const UpdateChannelTypeRequestSchema = Schema.NullOr(
  Schema.Struct({
    NameFromPath: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
    automod: Schema.Literals(['disabled', 'simple', 'AI']),
    automod_behavior: Schema.optionalKey(Schema.Literals(['flag', 'block'])),
    automod_thresholds: Schema.optionalKey(ThresholdsRequestSchema),
    blocklist: Schema.optionalKey(Schema.String),
    blocklist_behavior: Schema.optionalKey(Schema.Literals(['flag', 'block'])),
    commands: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of commands that channel supports',
      }),
    ),
    connect_events: Schema.optionalKey(Schema.Boolean),
    custom_events: Schema.optionalKey(Schema.Boolean),
    grants: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
    max_message_length: Schema.optionalKey(Schema.Number.check(Schema.isLessThanOrEqualTo(20000))),
    message_retention: Schema.optionalKey(Schema.String),
    mutes: Schema.optionalKey(Schema.Boolean),
    permissions: Schema.optionalKey(Schema.Array(PolicyRequestSchema)),
    push_notifications: Schema.optionalKey(Schema.Boolean),
    quotes: Schema.optionalKey(Schema.Boolean),
    reactions: Schema.optionalKey(Schema.Boolean),
    read_events: Schema.optionalKey(Schema.Boolean),
    reminders: Schema.optionalKey(Schema.Boolean),
    replies: Schema.optionalKey(Schema.Boolean),
    search: Schema.optionalKey(Schema.Boolean),
    typing_events: Schema.optionalKey(Schema.Boolean),
    uploads: Schema.optionalKey(Schema.Boolean),
    url_enrichment: Schema.optionalKey(Schema.Boolean),
  }),
)

export type UpdateChannelTypeRequest = Schema.Schema.Type<typeof UpdateChannelTypeRequestSchema>

export const UpdateChannelTypeResponseSchema = Schema.NullOr(
  Schema.Struct({
    automod: Schema.Literals(['disabled', 'simple', 'AI']),
    automod_behavior: Schema.Literals(['flag', 'block']),
    automod_thresholds: Schema.optionalKey(ThresholdsSchema),
    blocklist: Schema.optionalKey(Schema.String),
    blocklist_behavior: Schema.optionalKey(Schema.Literals(['flag', 'block'])),
    commands: Schema.Array(Schema.String),
    connect_events: Schema.Boolean,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    custom_events: Schema.Boolean,
    duration: Schema.String,
    grants: Schema.Record(Schema.String, Schema.Array(Schema.String)),
    max_message_length: Schema.Number.check(Schema.isLessThanOrEqualTo(20000)),
    message_retention: Schema.String,
    mutes: Schema.Boolean,
    name: Schema.String,
    permissions: Schema.Array(PolicyRequest1Schema),
    push_notifications: Schema.Boolean,
    quotes: Schema.Boolean,
    reactions: Schema.Boolean,
    read_events: Schema.Boolean,
    reminders: Schema.Boolean,
    replies: Schema.Boolean,
    search: Schema.Boolean,
    typing_events: Schema.Boolean,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    uploads: Schema.Boolean,
    url_enrichment: Schema.Boolean,
  }),
)

export type UpdateChannelTypeResponse = Schema.Schema.Type<typeof UpdateChannelTypeResponseSchema>

export const UpdateCommandRequestSchema = Schema.NullOr(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
    args: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Arguments help text, shown in commands auto-completion' }),
    ),
    description: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Description, shown in commands auto-completion' }),
    set: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Set name used for grouping commands' }),
    ),
  }),
).annotate({ description: 'Represents custom chat command' })

export type UpdateCommandRequest = Schema.Schema.Type<typeof UpdateCommandRequestSchema>

export const UpdateCommandResponseSchema = Schema.NullOr(
  Schema.Struct({ command: Schema.optionalKey(CommandSchema), duration: Schema.String }),
)

export type UpdateCommandResponse = Schema.Schema.Type<typeof UpdateCommandResponseSchema>

export const UpdateMessagePartialRequestSchema = Schema.NullOr(
  Schema.Struct({
    set: Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Sets new field values',
    }),
    skip_enrich_url: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Do not try to enrich the links within message' }),
    ),
    unset: Schema.Array(Schema.String).annotate({ description: 'Array of field names to unset' }),
    user: Schema.optionalKey(UserObjectRequestSchema),
    user_id: Schema.optionalKey(Schema.String),
  }),
)

export type UpdateMessagePartialRequest = Schema.Schema.Type<
  typeof UpdateMessagePartialRequestSchema
>

export const UpdateMessageRequestSchema = Schema.NullOr(
  Schema.Struct({
    message: MessageRequestSchema,
    pending_message_metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    skip_enrich_url: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Do not try to enrich the links within message' }),
    ),
  }),
).annotate({ description: 'Contains all information needed to update a message' })

export type UpdateMessageRequest = Schema.Schema.Type<typeof UpdateMessageRequestSchema>

export const UpdateSegmentRequestSchema = Schema.NullOr(
  Schema.Struct({ segment: SegmentUpdateableFieldsRequestSchema }),
)

export type UpdateSegmentRequest = Schema.Schema.Type<typeof UpdateSegmentRequestSchema>

export const UpdateSegmentResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    segment: Schema.optionalKey(SegmentSchema),
  }),
)

export type UpdateSegmentResponse = Schema.Schema.Type<typeof UpdateSegmentResponseSchema>

export const UpdateUserPartialRequestSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'User ID to update' }),
    set: Schema.Record(Schema.String, Schema.Unknown),
    unset: Schema.Array(Schema.String),
  }),
)

export type UpdateUserPartialRequest = Schema.Schema.Type<typeof UpdateUserPartialRequestSchema>

export const UpdateUsersRequestSchema = Schema.NullOr(
  Schema.Struct({
    users: Schema.Record(Schema.String, UserObjectRequestSchema).annotate({
      description: 'Object containing users',
    }),
  }),
)

export type UpdateUsersRequest = Schema.Schema.Type<typeof UpdateUsersRequestSchema>

export const UpdateUsersResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    users: Schema.Record(Schema.String, UserObjectSchema).annotate({
      description: 'Object containing users',
    }),
  }),
)

export type UpdateUsersResponse = Schema.Schema.Type<typeof UpdateUsersResponseSchema>

export const UpsertPushProviderRequestSchema = Schema.NullOr(
  Schema.Struct({ push_provider: Schema.optionalKey(PushProviderRequestSchema) }),
)

export type UpsertPushProviderRequest = Schema.Schema.Type<typeof UpsertPushProviderRequestSchema>

export const UpsertPushProviderResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String.annotate({
      description: 'Duration of the request in human-readable format',
    }),
    push_provider: PushProviderSchema,
  }),
)

export type UpsertPushProviderResponse = Schema.Schema.Type<typeof UpsertPushProviderResponseSchema>

export const UserBannedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: UserObjectSchema,
    expiration: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    reason: Schema.optionalKey(Schema.String),
    shadow: Schema.Boolean,
    team: Schema.optionalKey(Schema.String),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type UserBannedEvent = Schema.Schema.Type<typeof UserBannedEventSchema>

export const UserDeactivatedEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: UserObjectSchema,
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type UserDeactivatedEvent = Schema.Schema.Type<typeof UserDeactivatedEventSchema>

export const UserDeletedEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    delete_conversation_channels: Schema.Boolean,
    hard_delete: Schema.Boolean,
    mark_messages_deleted: Schema.Boolean,
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type UserDeletedEvent = Schema.Schema.Type<typeof UserDeletedEventSchema>

export const UserFlaggedEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    target_user: Schema.optionalKey(Schema.String),
    target_users: Schema.optionalKey(Schema.Array(Schema.String)),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type UserFlaggedEvent = Schema.Schema.Type<typeof UserFlaggedEventSchema>

export const UserMutedEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    target_user: Schema.optionalKey(Schema.String),
    target_users: Schema.optionalKey(Schema.Array(Schema.String)),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type UserMutedEvent = Schema.Schema.Type<typeof UserMutedEventSchema>

export const UserPresenceChangedEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type UserPresenceChangedEvent = Schema.Schema.Type<typeof UserPresenceChangedEventSchema>

export const UserReactivatedEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type UserReactivatedEvent = Schema.Schema.Type<typeof UserReactivatedEventSchema>

export const UserResponseSchema = Schema.NullOr(
  Schema.Struct({
    ban_expires: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    banned: Schema.Boolean,
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    deactivated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    id: Schema.String,
    invisible: Schema.optionalKey(Schema.Boolean),
    language: Schema.optionalKey(Schema.String),
    last_active: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    online: Schema.Boolean.annotate({ readOnly: true }),
    push_notifications: Schema.optionalKey(PushNotificationSettingsSchema),
    revoke_tokens_issued_before: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    role: Schema.String,
    shadow_banned: Schema.Boolean.annotate({ description: 'Whether user is shadow banned or not' }),
    teams: Schema.optionalKey(Schema.Array(Schema.String)),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
)

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const UserUnbannedEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    shadow: Schema.Boolean,
    team: Schema.optionalKey(Schema.String),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type UserUnbannedEvent = Schema.Schema.Type<typeof UserUnbannedEventSchema>

export const UserUnmutedEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    target_user: Schema.optionalKey(Schema.String),
    target_users: Schema.optionalKey(Schema.Array(Schema.String)),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type UserUnmutedEvent = Schema.Schema.Type<typeof UserUnmutedEventSchema>

export const UserUnreadReminderEventSchema = Schema.Struct({
  channels: Schema.Record(Schema.String, ChannelMessagesSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  type: Schema.String,
  user: Schema.optionalKey(UserObjectSchema),
})

export type UserUnreadReminderEvent = Schema.Schema.Type<typeof UserUnreadReminderEventSchema>

export const UserUpdatedEventSchema = Schema.NullOr(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
  }),
)

export type UserUpdatedEvent = Schema.Schema.Type<typeof UserUpdatedEventSchema>

export const UserWatchingStartEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    team: Schema.optionalKey(Schema.String),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
    watcher_count: Schema.Number,
  }),
)

export type UserWatchingStartEvent = Schema.Schema.Type<typeof UserWatchingStartEventSchema>

export const UserWatchingStopEventSchema = Schema.NullOr(
  Schema.Struct({
    channel_id: Schema.String,
    channel_type: Schema.String,
    cid: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: Schema.String,
    user: Schema.optionalKey(UserObjectSchema),
    watcher_count: Schema.Number,
  }),
)

export type UserWatchingStopEvent = Schema.Schema.Type<typeof UserWatchingStopEventSchema>

export const UsersResponseSchema = Schema.NullOr(
  Schema.Struct({
    duration: Schema.String,
    users: Schema.Array(UserResponseSchema).annotate({ description: 'List of found users' }),
  }),
)

export type UsersResponse = Schema.Schema.Type<typeof UsersResponseSchema>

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

export const getAppHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetApplicationResponseSchema),
})

export const patchAppHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateAppRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const getBlocklistsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListBlockListResponseSchema),
})

export const postBlocklistsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateBlockListRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const getBlocklistsNameHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetBlockListResponseSchema),
})

export const putBlocklistsNameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateBlockListRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const deleteBlocklistsNameHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const postCallsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GetCallTokenRequestSchema),
  response: Schema.toStandardSchemaV1(GetCallTokenResponseSchema),
})

export const postCallsCallIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GetCallTokenRequestSchema),
  response: Schema.toStandardSchemaV1(GetCallTokenResponseSchema),
})

export const getCampaignsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(QueryCampaignsResponseSchema),
})

export const postCampaignsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateCampaignRequestSchema),
  response: Schema.toStandardSchemaV1(CreateCampaignResponseSchema),
})

export const putCampaignsIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateCampaignRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateCampaignResponseSchema),
})

export const deleteCampaignsIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DeleteCampaignResponseSchema),
})

export const patchCampaignsIdResumeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ResumeCampaignResponseSchema),
})

export const patchCampaignsIdScheduleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScheduleCampaignRequestSchema),
  response: Schema.toStandardSchemaV1(ScheduleCampaignResponseSchema),
})

export const patchCampaignsIdStopHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StopCampaignResponseSchema),
})

export const postCampaignsIdTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TestCampaignRequestSchema),
  response: Schema.toStandardSchemaV1(TestCampaignResponseSchema),
})

export const postChannelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QueryChannelsRequestSchema),
  response: Schema.toStandardSchemaV1(ChannelsResponseSchema),
})

export const postChannelsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteChannelsRequestSchema),
  response: Schema.toStandardSchemaV1(DeleteChannelsResponseSchema),
})

export const postChannelsReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkChannelsReadRequestSchema),
  response: Schema.toStandardSchemaV1(MarkReadResponseSchema),
})

export const postChannelsTypeQueryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChannelGetOrCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ChannelStateResponseSchema),
})

export const postChannelsTypeIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateChannelRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateChannelResponseSchema),
})

export const deleteChannelsTypeIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DeleteChannelResponseSchema),
})

export const patchChannelsTypeIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateChannelPartialRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateChannelPartialResponseSchema),
})

export const postChannelsTypeIdCallHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateCallRequestSchema),
  response: Schema.toStandardSchemaV1(CreateCallResponseSchema),
})

export const postChannelsTypeIdEventHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendEventRequestSchema),
  response: Schema.toStandardSchemaV1(EventResponseSchema),
})

export const postChannelsTypeIdFileHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === 'null' ? null : input),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.NullOr(
          Schema.Struct({
            file: Schema.optionalKey(Schema.String.annotate({ description: 'file field' })),
            user: Schema.optionalKey(
              OnlyUserIDRequestSchema.annotate({
                description: 'user for the request **server side only**',
              }),
            ),
          }),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(FileUploadResponseSchema),
})

export const deleteChannelsTypeIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(FileDeleteResponseSchema),
})

export const postChannelsTypeIdHideHandler = defineHandler({
  json: Schema.toStandardSchemaV1(HideChannelRequestSchema),
  response: Schema.toStandardSchemaV1(HideChannelResponseSchema),
})

export const postChannelsTypeIdImageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === 'null' ? null : input),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.NullOr(
          Schema.Struct({
            file: Schema.optionalKey(Schema.String),
            upload_sizes: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      crop: Schema.optionalKey(
                        Schema.Literals(['top', 'bottom', 'left', 'right', 'center']).annotate({
                          description: 'Crop mode',
                        }),
                      ),
                      height: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Target image height' }),
                      ),
                      resize: Schema.optionalKey(
                        Schema.Literals(['clip', 'crop', 'scale', 'fill']).annotate({
                          description: 'Resize method',
                        }),
                      ),
                      width: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Target image width' }),
                      ),
                    }),
                  ),
                ),
              ).annotate({
                description: 'field with JSON-encoded array of image size configurations',
              }),
            ),
            user: Schema.optionalKey(OnlyUserIDRequestSchema),
          }),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(ImageUploadResponseSchema),
})

export const deleteChannelsTypeIdImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(FileDeleteResponseSchema),
})

export const postChannelsTypeIdMessageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendMessageRequestSchema),
  response: Schema.toStandardSchemaV1(MessageWithPendingMetadataResponseSchema),
})

export const getChannelsTypeIdMessagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetManyMessagesResponseSchema),
})

export const postChannelsTypeIdQueryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChannelGetOrCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ChannelStateResponseSchema),
})

export const postChannelsTypeIdReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkReadRequestSchema),
  response: Schema.toStandardSchemaV1(MarkReadResponseSchema),
})

export const postChannelsTypeIdShowHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ShowChannelRequestSchema),
  response: Schema.toStandardSchemaV1(ShowChannelResponseSchema),
})

export const postChannelsTypeIdStopWatchingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChannelStopWatchingRequestSchema),
  response: Schema.toStandardSchemaV1(StopWatchingResponseSchema),
})

export const postChannelsTypeIdTruncateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TruncateChannelRequestSchema),
  response: Schema.toStandardSchemaV1(TruncateChannelResponseSchema),
})

export const postChannelsTypeIdUnreadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkUnreadRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const getChanneltypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListChannelTypesResponseSchema),
})

export const postChanneltypesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateChannelTypeRequestSchema),
  response: Schema.toStandardSchemaV1(CreateChannelTypeResponseSchema),
})

export const getChanneltypesNameHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const putChanneltypesNameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateChannelTypeRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateChannelTypeResponseSchema),
})

export const deleteChanneltypesNameHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const postCheckPushHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CheckPushRequestSchema),
  response: Schema.toStandardSchemaV1(CheckPushResponseSchema),
})

export const postCheckSqsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CheckSQSRequestSchema),
  response: Schema.toStandardSchemaV1(CheckSQSResponseSchema),
})

export const getCommandsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListCommandsResponseSchema),
})

export const postCommandsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateCommandRequestSchema),
  response: Schema.toStandardSchemaV1(CreateCommandResponseSchema),
})

export const getCommandsNameHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetCommandResponseSchema),
})

export const putCommandsNameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateCommandRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateCommandResponseSchema),
})

export const deleteCommandsNameHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DeleteCommandResponseSchema),
})

export const getConnectHandler = defineHandler({})

export const getDevicesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListDevicesResponseSchema),
})

export const postDevicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDeviceRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const deleteDevicesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const postExportUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExportUsersRequestSchema),
  response: Schema.toStandardSchemaV1(ExportUsersResponseSchema),
})

export const postExportChannelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExportChannelsRequestSchema),
  response: Schema.toStandardSchemaV1(ExportChannelsResponseSchema),
})

export const getExportChannelsIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetExportChannelsStatusResponseSchema),
})

export const postGuestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GuestRequestSchema),
  response: Schema.toStandardSchemaV1(GuestResponseSchema),
})

export const postImportUrlsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateImportURLRequestSchema),
  response: Schema.toStandardSchemaV1(CreateImportURLResponseSchema),
})

export const getImportsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListImportsResponseSchema),
})

export const postImportsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateImportRequestSchema),
  response: Schema.toStandardSchemaV1(CreateImportResponseSchema),
})

export const getImportsIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetImportResponseSchema),
})

export const getLongpollHandler = defineHandler({})

export const getMembersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MembersResponseSchema),
})

export const getMessagesIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MessageWithPendingMetadataResponseSchema),
})

export const putMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateMessagePartialRequestSchema),
  response: Schema.toStandardSchemaV1(MessageResponseSchema),
})

export const postMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateMessageRequestSchema),
  response: Schema.toStandardSchemaV1(MessageResponseSchema),
})

export const deleteMessagesIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MessageResponseSchema),
})

export const postMessagesIdActionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MessageActionRequestSchema),
  response: Schema.toStandardSchemaV1(MessageResponseSchema),
})

export const postMessagesIdCommitHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MessageResponseSchema),
})

export const postMessagesIdReactionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendReactionRequestSchema),
  response: Schema.toStandardSchemaV1(ReactionResponseSchema),
})

export const deleteMessagesIdReactionTypeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ReactionRemovalResponseSchema),
})

export const getMessagesIdReactionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetReactionsResponseSchema),
})

export const postMessagesIdTranslateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(TranslateMessageRequestSchema),
  response: Schema.toStandardSchemaV1(MessageResponseSchema),
})

export const getMessagesParentIdRepliesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetRepliesResponseSchema),
})

export const postModerationBanHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BanRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const deleteModerationBanHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const postModerationFlagHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FlagRequestSchema),
  response: Schema.toStandardSchemaV1(FlagResponseSchema),
})

export const getModerationFlagsMessageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(QueryMessageFlagsResponseSchema),
})

export const postModerationMuteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MuteUserRequestSchema),
  response: Schema.toStandardSchemaV1(MuteUserResponseSchema),
})

export const postModerationMuteChannelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MuteChannelRequestSchema),
  response: Schema.toStandardSchemaV1(MuteChannelResponseSchema),
})

export const postModerationUnflagHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FlagRequestSchema),
  response: Schema.toStandardSchemaV1(FlagResponseSchema),
})

export const postModerationUnmuteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UnmuteUserRequestSchema),
  response: Schema.toStandardSchemaV1(UnmuteResponseSchema),
})

export const postModerationUnmuteChannelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UnmuteChannelRequestSchema),
  response: Schema.toStandardSchemaV1(UnmuteResponseSchema),
})

export const getOgHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetOGResponseSchema),
})

export const getPermissionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListPermissionsResponseSchema),
})

export const getPermissionsIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetCustomPermissionResponseSchema),
})

export const getPushProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListPushProvidersResponseSchema),
})

export const postPushProvidersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpsertPushProviderRequestSchema),
  response: Schema.toStandardSchemaV1(UpsertPushProviderResponseSchema),
})

export const deletePushProvidersTypeNameHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const getQueryBannedUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(QueryBannedUsersResponseSchema),
})

export const getRateLimitsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetRateLimitsResponseSchema),
})

export const getRecipientsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(QueryRecipientsResponseSchema),
})

export const getRolesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListRolesResponseSchema),
})

export const postRolesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateRoleRequestSchema),
  response: Schema.toStandardSchemaV1(CreateRoleResponseSchema),
})

export const deleteRolesNameHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const getSearchHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SearchResponseSchema),
})

export const getSegmentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(QuerySegmentsResponseSchema),
})

export const postSegmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSegmentRequestSchema),
  response: Schema.toStandardSchemaV1(CreateSegmentResponseSchema),
})

export const putSegmentsIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateSegmentRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateSegmentResponseSchema),
})

export const deleteSegmentsIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DeleteSegmentResponseSchema),
})

export const postSyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SyncRequestSchema),
  response: Schema.toStandardSchemaV1(SyncResponseSchema),
})

export const getTasksIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetTaskResponseSchema),
})

export const getUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UsersResponseSchema),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateUsersRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateUsersResponseSchema),
})

export const patchUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateUserPartialRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateUsersResponseSchema),
})

export const postUsersDeactivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeactivateUsersRequestSchema),
  response: Schema.toStandardSchemaV1(DeactivateUsersResponseSchema),
})

export const postUsersDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteUsersRequestSchema),
  response: Schema.toStandardSchemaV1(DeleteUsersResponseSchema),
})

export const postUsersReactivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReactivateUsersRequestSchema),
  response: Schema.toStandardSchemaV1(ReactivateUsersResponseSchema),
})

export const postUsersRestoreHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RestoreUsersRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const deleteUsersUserIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DeleteUserResponseSchema),
})

export const postUsersUserIdDeactivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeactivateUserRequestSchema),
  response: Schema.toStandardSchemaV1(DeactivateUserResponseSchema),
})

export const postUsersUserIdEventHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendUserCustomEventRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const getUsersUserIdExportHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ExportUserResponseSchema),
})

export const postUsersUserIdReactivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReactivateUserRequestSchema),
  response: Schema.toStandardSchemaV1(ReactivateUserResponseSchema),
})
