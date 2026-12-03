import * as v from 'valibot'

export const APIErrorSchema = v.pipe(
  v.nullable(
    v.object({
      StatusCode: v.pipe(v.number(), v.description('Response HTTP status code')),
      code: v.pipe(v.number(), v.description('API error code')),
      details: v.pipe(v.array(v.number()), v.description('Additional error-specific information')),
      duration: v.pipe(v.string(), v.description('Request duration')),
      exception_fields: v.optional(
        v.pipe(v.record(v.string(), v.string()), v.description('Additional error info')),
      ),
      message: v.pipe(v.string(), v.description('Message describing an error')),
      more_info: v.pipe(v.string(), v.description('URL with additional information')),
    }),
  ),
  v.metadata({ ref: 'APIError' }),
)

export type APIError = v.InferOutput<typeof APIErrorSchema>

export const APNConfigFieldsSchema = v.pipe(
  v.object({
    auth_key: v.optional(v.string()),
    auth_type: v.optional(v.string()),
    bundle_id: v.optional(v.string()),
    development: v.boolean(),
    enabled: v.boolean(),
    host: v.optional(v.string()),
    key_id: v.optional(v.string()),
    notification_template: v.string(),
    p12_cert: v.optional(v.string()),
    team_id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'APNConfigFields' }),
)

export type APNConfigFields = v.InferOutput<typeof APNConfigFieldsSchema>

export const APNConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      Disabled: v.pipe(v.boolean(), v.metadata({ writeOnly: true })),
      auth_key: v.string(),
      auth_type: v.picklist(['certificate', 'token']),
      bundle_id: v.string(),
      development: v.boolean(),
      host: v.string(),
      key_id: v.string(),
      notification_template: v.string(),
      p12_cert: v.string(),
      team_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'APNConfigRequest' }),
)

export type APNConfigRequest = v.InferOutput<typeof APNConfigRequestSchema>

export const ActionSchema = v.pipe(
  v.nullable(
    v.object({
      name: v.string(),
      style: v.optional(v.string()),
      text: v.string(),
      type: v.string(),
      value: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const ActionRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        name: v.string(),
        style: v.string(),
        text: v.string(),
        type: v.string(),
        value: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'ActionRequest' }),
)

export type ActionRequest = v.InferOutput<typeof ActionRequestSchema>

export const AgoraCallSchema = v.pipe(
  v.object({ channel: v.string() }),
  v.metadata({ ref: 'AgoraCall' }),
)

export type AgoraCall = v.InferOutput<typeof AgoraCallSchema>

export const AnyEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'AnyEvent' }),
)

export type AnyEvent = v.InferOutput<typeof AnyEventSchema>

export const ConfigSchema = v.pipe(
  v.object({
    app_certificate: v.string(),
    app_id: v.string(),
    default_role: v.optional(v.picklist(['attendee', 'publisher', 'subscriber', 'admin'])),
    role_map: v.optional(v.record(v.string(), v.string())),
  }),
  v.metadata({ ref: 'Config' }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const LabelThresholdsSchema = v.pipe(
  v.partial(
    v.object({
      block: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
          v.maxValue(1),
        ),
        v.description('Threshold for automatic message block'),
      ),
      flag: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
          v.maxValue(1),
        ),
        v.description('Threshold for automatic message flag'),
      ),
    }),
  ),
  v.metadata({ ref: 'LabelThresholds' }),
)

export type LabelThresholds = v.InferOutput<typeof LabelThresholdsSchema>

export const ThresholdsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        explicit: v.pipe(LabelThresholdsSchema, v.description('Thresholds for explicit messages')),
        spam: v.pipe(LabelThresholdsSchema, v.description('Thresholds for spam')),
        toxic: v.pipe(LabelThresholdsSchema, v.description('Thresholds for toxic messages')),
      }),
    ),
    v.description('Sets thresholds for AI moderation'),
  ),
  v.metadata({ ref: 'Thresholds' }),
)

export type Thresholds = v.InferOutput<typeof ThresholdsSchema>

export const ChannelConfigSchema = v.pipe(
  v.object({
    automod: v.picklist(['disabled', 'simple', 'AI']),
    automod_behavior: v.picklist(['flag', 'block']),
    automod_thresholds: v.optional(ThresholdsSchema),
    blocklist: v.optional(v.string()),
    blocklist_behavior: v.optional(v.picklist(['flag', 'block'])),
    commands: v.pipe(v.array(v.string()), v.description('List of commands that channel supports')),
    connect_events: v.boolean(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    custom_events: v.boolean(),
    max_message_length: v.pipe(v.number(), v.maxValue(20000)),
    message_retention: v.string(),
    mutes: v.boolean(),
    name: v.string(),
    push_notifications: v.boolean(),
    quotes: v.boolean(),
    reactions: v.boolean(),
    read_events: v.boolean(),
    reminders: v.boolean(),
    replies: v.boolean(),
    search: v.boolean(),
    typing_events: v.boolean(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    uploads: v.boolean(),
    url_enrichment: v.boolean(),
  }),
  v.metadata({ ref: 'ChannelConfig' }),
)

export type ChannelConfig = v.InferOutput<typeof ChannelConfigSchema>

export const FileUploadConfigSchema = v.pipe(
  v.object({
    allowed_file_extensions: v.array(v.string()),
    allowed_mime_types: v.array(v.string()),
    blocked_file_extensions: v.array(v.string()),
    blocked_mime_types: v.array(v.string()),
  }),
  v.metadata({ ref: 'FileUploadConfig' }),
)

export type FileUploadConfig = v.InferOutput<typeof FileUploadConfigSchema>

export const PolicySchema = v.pipe(
  v.object({
    action: v.number(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    owner: v.boolean(),
    priority: v.number(),
    resources: v.array(v.string()),
    roles: v.array(v.string()),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const FirebaseConfigFieldsSchema = v.pipe(
  v.object({
    apn_template: v.string(),
    credentials_json: v.optional(v.string()),
    data_template: v.string(),
    enabled: v.boolean(),
    notification_template: v.string(),
    server_key: v.optional(v.string()),
  }),
  v.metadata({ ref: 'FirebaseConfigFields' }),
)

export type FirebaseConfigFields = v.InferOutput<typeof FirebaseConfigFieldsSchema>

export const HuaweiConfigFieldsSchema = v.pipe(
  v.object({ enabled: v.boolean(), id: v.optional(v.string()), secret: v.optional(v.string()) }),
  v.metadata({ ref: 'HuaweiConfigFields' }),
)

export type HuaweiConfigFields = v.InferOutput<typeof HuaweiConfigFieldsSchema>

export const PushProviderSchema = v.pipe(
  v.nullable(
    v.object({
      apn_auth_key: v.optional(v.string()),
      apn_auth_type: v.optional(v.string()),
      apn_development: v.optional(v.boolean()),
      apn_host: v.optional(v.string()),
      apn_key_id: v.optional(v.string()),
      apn_notification_template: v.optional(v.string()),
      apn_p12_cert: v.optional(v.string()),
      apn_team_id: v.optional(v.string()),
      apn_topic: v.optional(v.string()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
      disabled_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      disabled_reason: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      firebase_apn_template: v.optional(v.string()),
      firebase_credentials: v.optional(v.string()),
      firebase_data_template: v.optional(v.string()),
      firebase_notification_template: v.optional(v.string()),
      firebase_server_key: v.optional(v.string()),
      huawei_app_id: v.optional(v.string()),
      huawei_app_secret: v.optional(v.string()),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      type: v.number(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      xiaomi_app_secret: v.optional(v.string()),
      xiaomi_package_name: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'PushProvider' }),
)

export type PushProvider = v.InferOutput<typeof PushProviderSchema>

export const XiaomiConfigFieldsSchema = v.pipe(
  v.object({
    enabled: v.boolean(),
    package_name: v.optional(v.string()),
    secret: v.optional(v.string()),
  }),
  v.metadata({ ref: 'XiaomiConfigFields' }),
)

export type XiaomiConfigFields = v.InferOutput<typeof XiaomiConfigFieldsSchema>

export const PushNotificationFieldsSchema = v.pipe(
  v.object({
    apn: APNConfigFieldsSchema,
    firebase: FirebaseConfigFieldsSchema,
    huawei: HuaweiConfigFieldsSchema,
    offline_only: v.boolean(),
    providers: v.optional(v.array(PushProviderSchema)),
    version: v.string(),
    xiaomi: XiaomiConfigFieldsSchema,
  }),
  v.metadata({ ref: 'PushNotificationFields' }),
)

export type PushNotificationFields = v.InferOutput<typeof PushNotificationFieldsSchema>

export const AppSchema = v.pipe(
  v.object({
    agora_options: v.optional(ConfigSchema),
    async_url_enrich_enabled: v.boolean(),
    auto_translation_enabled: v.optional(v.boolean()),
    before_message_send_hook_url: v.optional(v.string()),
    campaign_enabled: v.boolean(),
    cdn_expiration_seconds: v.number(),
    channel_configs: v.pipe(
      v.record(v.string(), ChannelConfigSchema),
      v.description('Object with channel configs'),
    ),
    custom_action_handler_url: v.string(),
    disable_auth_checks: v.boolean(),
    disable_permissions_checks: v.boolean(),
    enforce_unique_usernames: v.string(),
    file_upload_config: FileUploadConfigSchema,
    grants: v.record(v.string(), v.array(v.string())),
    hms_options: v.optional(ConfigSchema),
    image_moderation_enabled: v.boolean(),
    image_moderation_labels: v.optional(v.array(v.string())),
    image_upload_config: FileUploadConfigSchema,
    multi_tenant_enabled: v.boolean(),
    name: v.string(),
    organization: v.string(),
    permission_version: v.string(),
    policies: v.record(v.string(), v.array(PolicySchema)),
    push_notifications: PushNotificationFieldsSchema,
    reminders_interval: v.number(),
    revoke_tokens_issued_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    search_backend: v.pipe(
      v.picklist(['elasticsearch', 'postgres', 'disabled']),
      v.description('Backend implementation used for search'),
    ),
    sqs_key: v.string(),
    sqs_secret: v.string(),
    sqs_url: v.string(),
    suspended: v.boolean(),
    suspended_explanation: v.string(),
    user_search_disallowed_roles: v.array(v.string()),
    video_provider: v.string(),
    webhook_events: v.array(v.string()),
    webhook_url: v.string(),
  }),
  v.metadata({ ref: 'App' }),
)

export type App = v.InferOutput<typeof AppSchema>

export const AsyncModerationCallbackConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.picklist(['CALLBACK_MODE_NONE', 'CALLBACK_MODE_REST', 'CALLBACK_MODE_TWIRP']),
      server_url: v.string(),
    }),
  ),
  v.metadata({ ref: 'AsyncModerationCallbackConfigRequest' }),
)

export type AsyncModerationCallbackConfigRequest = v.InferOutput<
  typeof AsyncModerationCallbackConfigRequestSchema
>

export const AsyncModerationConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({ callback: AsyncModerationCallbackConfigRequestSchema, timeout_ms: v.number() }),
  ),
  v.metadata({ ref: 'AsyncModerationConfigurationRequest' }),
)

export type AsyncModerationConfigurationRequest = v.InferOutput<
  typeof AsyncModerationConfigurationRequestSchema
>

export const FieldSchema = v.pipe(
  v.nullable(v.object({ short: v.boolean(), title: v.string(), value: v.string() })),
  v.metadata({ ref: 'Field' }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const ImageDataSchema = v.pipe(
  v.object({
    frames: v.string(),
    height: v.string(),
    size: v.string(),
    url: v.string(),
    width: v.string(),
  }),
  v.metadata({ ref: 'ImageData' }),
)

export type ImageData = v.InferOutput<typeof ImageDataSchema>

export const ImagesSchema = v.pipe(
  v.object({
    fixed_height: ImageDataSchema,
    fixed_height_downsampled: ImageDataSchema,
    fixed_height_still: ImageDataSchema,
    fixed_width: ImageDataSchema,
    fixed_width_downsampled: ImageDataSchema,
    fixed_width_still: ImageDataSchema,
    original: ImageDataSchema,
  }),
  v.metadata({ ref: 'Images' }),
)

export type Images = v.InferOutput<typeof ImagesSchema>

export const AttachmentSchema = v.pipe(
  v.nullable(
    v.partial(
      v.looseObject({
        actions: v.array(ActionSchema),
        asset_url: v.string(),
        author_icon: v.string(),
        author_link: v.string(),
        author_name: v.string(),
        color: v.string(),
        fallback: v.string(),
        fields: v.array(FieldSchema),
        footer: v.string(),
        footer_icon: v.string(),
        giphy: ImagesSchema,
        image_url: v.string(),
        og_scrape_url: v.string(),
        original_height: v.number(),
        original_width: v.number(),
        pretext: v.string(),
        text: v.string(),
        thumb_url: v.string(),
        title: v.string(),
        title_link: v.string(),
        type: v.pipe(v.string(), v.description('Attachment type (e.g. image, video, url)')),
      }),
    ),
  ),
  v.metadata({ ref: 'Attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const FieldRequestSchema = v.pipe(
  v.nullable(v.partial(v.object({ short: v.boolean(), title: v.string(), value: v.string() }))),
  v.metadata({ ref: 'FieldRequest' }),
)

export type FieldRequest = v.InferOutput<typeof FieldRequestSchema>

export const ImageDataRequestSchema = v.pipe(
  v.partial(
    v.object({
      frames: v.string(),
      height: v.string(),
      size: v.string(),
      url: v.string(),
      width: v.string(),
    }),
  ),
  v.metadata({ ref: 'ImageDataRequest' }),
)

export type ImageDataRequest = v.InferOutput<typeof ImageDataRequestSchema>

export const ImagesRequestSchema = v.pipe(
  v.partial(
    v.object({
      fixed_height: ImageDataRequestSchema,
      fixed_height_downsampled: ImageDataRequestSchema,
      fixed_height_still: ImageDataRequestSchema,
      fixed_width: ImageDataRequestSchema,
      fixed_width_downsampled: ImageDataRequestSchema,
      fixed_width_still: ImageDataRequestSchema,
      original: ImageDataRequestSchema,
    }),
  ),
  v.metadata({ ref: 'ImagesRequest' }),
)

export type ImagesRequest = v.InferOutput<typeof ImagesRequestSchema>

export const AttachmentRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.looseObject({
        actions: v.array(ActionRequestSchema),
        asset_url: v.string(),
        author_icon: v.string(),
        author_link: v.string(),
        author_name: v.string(),
        color: v.string(),
        fallback: v.string(),
        fields: v.array(FieldRequestSchema),
        footer: v.string(),
        footer_icon: v.string(),
        giphy: ImagesRequestSchema,
        image_url: v.string(),
        og_scrape_url: v.string(),
        original_height: v.number(),
        original_width: v.number(),
        pretext: v.string(),
        text: v.string(),
        thumb_url: v.string(),
        title: v.string(),
        title_link: v.string(),
        type: v.pipe(v.string(), v.description('Attachment type (e.g. image, video, url)')),
      }),
    ),
  ),
  v.metadata({ ref: 'AttachmentRequest' }),
)

export type AttachmentRequest = v.InferOutput<typeof AttachmentRequestSchema>

export const FlagMessageDetailsSchema = v.pipe(
  v.partial(
    v.object({
      pin_changed: v.boolean(),
      should_enrich: v.boolean(),
      skip_push: v.boolean(),
      updated_by_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'FlagMessageDetails' }),
)

export type FlagMessageDetails = v.InferOutput<typeof FlagMessageDetailsSchema>

export const ModerationResponseSchema = v.pipe(
  v.object({
    action: v.string(),
    explicit: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    spam: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    toxic: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  v.metadata({ ref: 'ModerationResponse' }),
)

export type ModerationResponse = v.InferOutput<typeof ModerationResponseSchema>

export const MessageModerationResultSchema = v.pipe(
  v.object({
    action: v.string(),
    ai_moderation_response: v.optional(ModerationResponseSchema),
    blocked_word: v.optional(v.string()),
    blocklist_name: v.optional(v.string()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    message_id: v.string(),
    moderated_by: v.optional(v.string()),
    moderation_thresholds: v.optional(ThresholdsSchema),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user_bad_karma: v.boolean(),
    user_karma: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  v.metadata({ ref: 'MessageModerationResult' }),
)

export type MessageModerationResult = v.InferOutput<typeof MessageModerationResultSchema>

export const AutomodDetailsSchema = v.pipe(
  v.partial(
    v.object({
      action: v.string(),
      image_labels: v.array(v.string()),
      message_details: FlagMessageDetailsSchema,
      original_message_type: v.string(),
      result: MessageModerationResultSchema,
    }),
  ),
  v.metadata({ ref: 'AutomodDetails' }),
)

export type AutomodDetails = v.InferOutput<typeof AutomodDetailsSchema>

export const PushNotificationSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.boolean(),
      disabled_until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PushNotificationSettingsRequest' }),
)

export type PushNotificationSettingsRequest = v.InferOutput<
  typeof PushNotificationSettingsRequestSchema
>

export const UserObjectRequestSchema = v.pipe(
  v.pipe(
    v.looseObject({
      ban_expires: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expiration date of the ban'),
        ),
      ),
      banned: v.optional(v.pipe(v.boolean(), v.description('Whether a user is banned or not'))),
      id: v.pipe(v.string(), v.description('Unique user identifier')),
      invisible: v.optional(v.boolean()),
      language: v.optional(v.pipe(v.string(), v.description('Preferred language of a user'))),
      push_notifications: v.optional(PushNotificationSettingsRequestSchema),
      revoke_tokens_issued_before: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Revocation date for tokens'),
        ),
      ),
      role: v.optional(v.pipe(v.string(), v.description('Determines the set of user permissions'))),
      teams: v.optional(
        v.pipe(v.array(v.string()), v.description('List of teams user is a part of')),
      ),
    }),
    v.description('Represents chat user'),
  ),
  v.metadata({ ref: 'UserObjectRequest' }),
)

export type UserObjectRequest = v.InferOutput<typeof UserObjectRequestSchema>

export const BanRequestSchema = v.pipe(
  v.nullable(
    v.object({
      banned_by: v.optional(
        v.pipe(UserObjectRequestSchema, v.description('User who issued a ban')),
      ),
      banned_by_id: v.optional(v.pipe(v.string(), v.description('User ID who issued a ban'))),
      id: v.optional(v.pipe(v.string(), v.description('Channel ID to ban user in'))),
      ip_ban: v.optional(v.pipe(v.boolean(), v.description('Whether to perform IP ban or not'))),
      reason: v.optional(v.pipe(v.string(), v.description('Ban reason'))),
      shadow: v.optional(
        v.pipe(v.boolean(), v.description('Whether to perform shadow ban or not')),
      ),
      target_user_id: v.pipe(v.string(), v.description('ID of user to ban')),
      timeout: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Timeout of ban in minutes. User will be unbanned after this period of time',
          ),
        ),
      ),
      type: v.optional(v.pipe(v.string(), v.description('Channel type to ban user in'))),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'BanRequest' }),
)

export type BanRequest = v.InferOutput<typeof BanRequestSchema>

export const PushNotificationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.boolean(),
      disabled_until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PushNotificationSettings' }),
)

export type PushNotificationSettings = v.InferOutput<typeof PushNotificationSettingsSchema>

export const UserObjectSchema = v.pipe(
  v.pipe(
    v.looseObject({
      ban_expires: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expiration date of the ban'),
        ),
      ),
      banned: v.pipe(v.boolean(), v.description('Whether a user is banned or not')),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
          v.metadata({ readOnly: true }),
        ),
      ),
      deactivated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of deactivation'),
          v.metadata({ readOnly: true }),
        ),
      ),
      deleted_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of deletion'),
          v.metadata({ readOnly: true }),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique user identifier')),
      invisible: v.optional(v.boolean()),
      language: v.optional(v.pipe(v.string(), v.description('Preferred language of a user'))),
      last_active: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of last activity'),
          v.metadata({ readOnly: true }),
        ),
      ),
      online: v.pipe(
        v.boolean(),
        v.description('Whether a user online or not'),
        v.metadata({ readOnly: true }),
      ),
      push_notifications: v.optional(PushNotificationSettingsSchema),
      revoke_tokens_issued_before: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Revocation date for tokens'),
        ),
      ),
      role: v.pipe(v.string(), v.description('Determines the set of user permissions')),
      teams: v.optional(
        v.pipe(v.array(v.string()), v.description('List of teams user is a part of')),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of the last update'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description('Represents chat user'),
  ),
  v.metadata({ ref: 'UserObject' }),
)

export type UserObject = v.InferOutput<typeof UserObjectSchema>

export const CommandSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.object({
        args: v.pipe(
          v.string(),
          v.description('Arguments help text, shown in commands auto-completion'),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date/time of creation'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('Description, shown in commands auto-completion'),
        ),
        name: v.pipe(v.string(), v.description('Unique command name')),
        set: v.pipe(v.string(), v.description('Set name used for grouping commands')),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date/time of the last update'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    ),
    v.description('Represents custom chat command'),
  ),
  v.metadata({ ref: 'Command' }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const ChannelConfigWithInfoSchema = v.pipe(
  v.object({
    automod: v.picklist(['disabled', 'simple', 'AI']),
    automod_behavior: v.picklist(['flag', 'block']),
    automod_thresholds: v.optional(ThresholdsSchema),
    blocklist: v.optional(v.string()),
    blocklist_behavior: v.optional(v.picklist(['flag', 'block'])),
    commands: v.array(CommandSchema),
    connect_events: v.boolean(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    custom_events: v.boolean(),
    grants: v.optional(v.record(v.string(), v.array(v.string()))),
    max_message_length: v.pipe(v.number(), v.maxValue(20000)),
    message_retention: v.string(),
    mutes: v.boolean(),
    name: v.string(),
    push_notifications: v.boolean(),
    quotes: v.boolean(),
    reactions: v.boolean(),
    read_events: v.boolean(),
    reminders: v.boolean(),
    replies: v.boolean(),
    search: v.boolean(),
    typing_events: v.boolean(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    uploads: v.boolean(),
    url_enrichment: v.boolean(),
  }),
  v.metadata({ ref: 'ChannelConfigWithInfo' }),
)

export type ChannelConfigWithInfo = v.InferOutput<typeof ChannelConfigWithInfoSchema>

export const ChannelMemberSchema = v.pipe(
  v.nullable(
    v.object({
      ban_expires: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expiration date of the ban'),
        ),
      ),
      banned: v.pipe(v.boolean(), v.description('Whether member is banned this channel or not')),
      channel_role: v.pipe(v.string(), v.description('Role of the member in the channel')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date/time of creation'),
      ),
      deleted_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      invite_accepted_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when invite was accepted'),
        ),
      ),
      invite_rejected_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when invite was rejected'),
        ),
      ),
      invited: v.optional(v.pipe(v.boolean(), v.description('Whether member was invited or not'))),
      is_moderator: v.optional(
        v.pipe(v.boolean(), v.description('Whether member is channel moderator or not')),
      ),
      role: v.optional(
        v.pipe(
          v.picklist(['member', 'moderator', 'admin', 'owner']),
          v.description(
            'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
          ),
        ),
      ),
      shadow_banned: v.pipe(
        v.boolean(),
        v.description('Whether member is shadow banned in this channel or not'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date/time of the last update'),
      ),
      user: v.optional(UserObjectSchema),
      user_id: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'ChannelMember' }),
)

export type ChannelMember = v.InferOutput<typeof ChannelMemberSchema>

export const ChannelResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      auto_translation_enabled: v.optional(
        v.pipe(v.boolean(), v.description('Whether auto translation is enabled or not')),
      ),
      auto_translation_language: v.optional(
        v.pipe(
          v.string(),
          v.description('Language to translate to when auto translation is active'),
        ),
      ),
      cid: v.pipe(v.string(), v.description('Channel CID (<type>:<id>)')),
      config: v.optional(
        v.pipe(ChannelConfigWithInfoSchema, v.description('Channel configuration')),
      ),
      cooldown: v.optional(
        v.pipe(v.number(), v.description('Cooldown period after sending each message')),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
        ),
      ),
      created_by: v.optional(v.pipe(UserObjectSchema, v.description('Creator of the channel'))),
      deleted_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of deletion'),
        ),
      ),
      disabled: v.boolean(),
      frozen: v.pipe(v.boolean(), v.description('Whether channel is frozen or not')),
      hidden: v.optional(
        v.pipe(v.boolean(), v.description('Whether this channel is hidden by current user or not')),
      ),
      hide_messages_before: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date since when the message history is accessible'),
        ),
      ),
      id: v.pipe(v.string(), v.description('Channel unique ID')),
      last_message_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of the last message sent'),
        ),
      ),
      member_count: v.optional(
        v.pipe(v.number(), v.description('Number of members in the channel')),
      ),
      members: v.optional(
        v.pipe(v.array(ChannelMemberSchema), v.description('List of channel members (max 100)')),
      ),
      mute_expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of mute expiration'),
        ),
      ),
      muted: v.optional(v.pipe(v.boolean(), v.description('Whether this channel is muted or not'))),
      own_capabilities: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('List of channel capabilities of authenticated user'),
        ),
      ),
      team: v.optional(
        v.pipe(v.string(), v.description('Team the channel belongs to (multi-tenant only)')),
      ),
      truncated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of the latest truncation of the channel'),
        ),
      ),
      truncated_by: v.optional(UserObjectSchema),
      type: v.pipe(v.string(), v.description('Type of the channel')),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of the last update'),
        ),
      ),
    }),
    v.description('Represents channel in chat'),
  ),
  v.metadata({ ref: 'ChannelResponse' }),
)

export type ChannelResponse = v.InferOutput<typeof ChannelResponseSchema>

export const BanResponseSchema = v.pipe(
  v.nullable(
    v.object({
      banned_by: v.optional(UserObjectSchema),
      channel: v.optional(ChannelResponseSchema),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      expires: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      reason: v.optional(v.string()),
      shadow: v.optional(v.boolean()),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'BanResponse' }),
)

export type BanResponse = v.InferOutput<typeof BanResponseSchema>

export const BlockListSchema = v.pipe(
  v.pipe(
    v.object({
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
        ),
      ),
      name: v.pipe(v.string(), v.description('Block list name')),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of the last update'),
        ),
      ),
      words: v.pipe(v.array(v.string()), v.description('List of words to block')),
    }),
    v.description('Block list contains restricted words'),
  ),
  v.metadata({ ref: 'BlockList' }),
)

export type BlockList = v.InferOutput<typeof BlockListSchema>

export const HMSCallSchema = v.pipe(
  v.object({ room_id: v.string(), room_name: v.string() }),
  v.metadata({ ref: 'HMSCall' }),
)

export type HMSCall = v.InferOutput<typeof HMSCallSchema>

export const CallSchema = v.pipe(
  v.object({
    agora: v.optional(AgoraCallSchema),
    hms: v.optional(HMSCallSchema),
    id: v.string(),
    provider: v.string(),
    type: v.string(),
  }),
  v.metadata({ ref: 'Call' }),
)

export type Call = v.InferOutput<typeof CallSchema>

export const CampaignSchema = v.pipe(
  v.object({
    attachments: v.array(AttachmentSchema),
    channel_type: v.pipe(v.string(), v.maxCodePoints(64)),
    completed_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    defaults: v.record(v.string(), v.string()),
    description: v.pipe(v.string(), v.maxCodePoints(1024)),
    details: v.optional(v.string()),
    errored_messages: v.optional(v.number()),
    failed_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.string(),
    name: v.pipe(v.string(), v.maxCodePoints(256)),
    resumed_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    scheduled_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    scheduled_for: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    segment_id: v.string(),
    sender_id: v.string(),
    sent_messages: v.optional(v.number()),
    status: v.optional(v.string()),
    stopped_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    task_id: v.optional(v.string()),
    text: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'Campaign' }),
)

export type Campaign = v.InferOutput<typeof CampaignSchema>

export const CampaignDataRequestSchema = v.pipe(
  v.object({
    attachments: v.optional(v.array(AttachmentRequestSchema)),
    channel_type: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
    defaults: v.optional(v.record(v.string(), v.string())),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
    name: v.pipe(v.string(), v.maxCodePoints(256)),
    segment_id: v.string(),
    sender_id: v.string(),
    text: v.string(),
  }),
  v.metadata({ ref: 'CampaignDataRequest' }),
)

export type CampaignDataRequest = v.InferOutput<typeof CampaignDataRequestSchema>

export const CampaignSortFieldSchema = v.pipe(
  v.object({ field: v.string(), value: v.any() }),
  v.metadata({ ref: 'CampaignSortField' }),
)

export type CampaignSortField = v.InferOutput<typeof CampaignSortFieldSchema>

export const CampaignSortSchema = v.pipe(
  v.object({
    direction: v.optional(v.picklist(['asc', 'desc'])),
    fields: v.array(CampaignSortFieldSchema),
  }),
  v.metadata({ ref: 'CampaignSort' }),
)

export type CampaignSort = v.InferOutput<typeof CampaignSortSchema>

export const CampaignUpdateableFieldsRequestSchema = v.pipe(
  v.partial(
    v.object({
      attachments: v.array(AttachmentRequestSchema),
      channel_type: v.pipe(v.string(), v.maxCodePoints(64)),
      defaults: v.record(v.string(), v.string()),
      description: v.pipe(v.string(), v.maxCodePoints(1024)),
      name: v.pipe(v.string(), v.maxCodePoints(256)),
      segment_id: v.string(),
      sender_id: v.string(),
      text: v.string(),
    }),
  ),
  v.metadata({ ref: 'CampaignUpdateableFieldsRequest' }),
)

export type CampaignUpdateableFieldsRequest = v.InferOutput<
  typeof CampaignUpdateableFieldsRequestSchema
>

export const ChannelSchema = v.pipe(
  v.looseObject({
    auto_translation_enabled: v.optional(v.boolean()),
    auto_translation_language: v.string(),
    cid: v.string(),
    config: v.optional(ChannelConfigSchema),
    config_overrides: v.optional(ChannelConfigSchema),
    cooldown: v.optional(v.number()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: v.optional(UserObjectSchema),
    deleted_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    disabled: v.boolean(),
    frozen: v.boolean(),
    id: v.string(),
    invites: v.optional(v.array(ChannelMemberSchema)),
    last_message_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    member_count: v.optional(v.number()),
    members: v.optional(v.array(ChannelMemberSchema)),
    team: v.optional(v.string()),
    truncated_by: v.optional(UserObjectSchema),
    type: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ChannelConfigRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blocklist: v.string(),
        blocklist_behavior: v.picklist(['flag', 'block']),
        commands: v.array(v.string()),
        grants: v.record(v.string(), v.array(v.string())),
        max_message_length: v.pipe(
          v.pipe(v.number(), v.maxValue(20000)),
          v.description('Overrides max message length'),
        ),
        quotes: v.pipe(v.boolean(), v.description('Enables message quotes')),
        reactions: v.pipe(v.boolean(), v.description('Enables or disables reactions')),
        replies: v.pipe(v.boolean(), v.description('Enables message replies (threads)')),
        typing_events: v.pipe(v.boolean(), v.description('Enables or disables typing events')),
        uploads: v.pipe(v.boolean(), v.description('Enables or disables file uploads')),
        url_enrichment: v.pipe(v.boolean(), v.description('Enables or disables URL enrichment')),
      }),
    ),
    v.description('Channel configuration overrides'),
  ),
  v.metadata({ ref: 'ChannelConfigRequest' }),
)

export type ChannelConfigRequest = v.InferOutput<typeof ChannelConfigRequestSchema>

export const LabelThresholdsRequestSchema = v.pipe(
  v.partial(
    v.object({
      block: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
          v.maxValue(1),
        ),
        v.description('Threshold for automatic message block'),
      ),
      flag: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
          v.maxValue(1),
        ),
        v.description('Threshold for automatic message flag'),
      ),
    }),
  ),
  v.metadata({ ref: 'LabelThresholdsRequest' }),
)

export type LabelThresholdsRequest = v.InferOutput<typeof LabelThresholdsRequestSchema>

export const ThresholdsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        explicit: v.pipe(
          LabelThresholdsRequestSchema,
          v.description('Thresholds for explicit messages'),
        ),
        spam: v.pipe(LabelThresholdsRequestSchema, v.description('Thresholds for spam')),
        toxic: v.pipe(LabelThresholdsRequestSchema, v.description('Thresholds for toxic messages')),
      }),
    ),
    v.description('Sets thresholds for AI moderation'),
  ),
  v.metadata({ ref: 'ThresholdsRequest' }),
)

export type ThresholdsRequest = v.InferOutput<typeof ThresholdsRequestSchema>

export const CommandRequestSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          args: v.pipe(
            v.string(),
            v.description('Arguments help text, shown in commands auto-completion'),
          ),
          description: v.pipe(
            v.string(),
            v.description('Description, shown in commands auto-completion'),
          ),
          name: v.pipe(v.string(), v.description('Unique command name')),
          set: v.pipe(v.string(), v.description('Set name used for grouping commands')),
        }),
      ),
    ),
    v.description('Represents custom chat command'),
  ),
  v.metadata({ ref: 'CommandRequest' }),
)

export type CommandRequest = v.InferOutput<typeof CommandRequestSchema>

export const ChannelConfigWithInfoRequestSchema = v.pipe(
  v.object({
    automod: v.picklist(['disabled', 'simple', 'AI']),
    automod_behavior: v.optional(v.picklist(['flag', 'block'])),
    automod_thresholds: v.optional(ThresholdsRequestSchema),
    blocklist: v.optional(v.string()),
    blocklist_behavior: v.optional(v.picklist(['flag', 'block'])),
    commands: v.optional(v.array(CommandRequestSchema)),
    connect_events: v.optional(v.boolean()),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    custom_events: v.optional(v.boolean()),
    grants: v.optional(v.record(v.string(), v.array(v.string()))),
    max_message_length: v.optional(v.pipe(v.number(), v.maxValue(20000))),
    message_retention: v.optional(v.string()),
    mutes: v.optional(v.boolean()),
    name: v.optional(v.string()),
    push_notifications: v.optional(v.boolean()),
    quotes: v.optional(v.boolean()),
    reactions: v.optional(v.boolean()),
    read_events: v.optional(v.boolean()),
    reminders: v.optional(v.boolean()),
    replies: v.optional(v.boolean()),
    search: v.optional(v.boolean()),
    typing_events: v.optional(v.boolean()),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    uploads: v.optional(v.boolean()),
    url_enrichment: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'ChannelConfigWithInfoRequest' }),
)

export type ChannelConfigWithInfoRequest = v.InferOutput<typeof ChannelConfigWithInfoRequestSchema>

export const ChannelCreatedEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ChannelCreatedEvent' }),
)

export type ChannelCreatedEvent = v.InferOutput<typeof ChannelCreatedEventSchema>

export const ChannelDeletedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel: v.optional(ChannelResponseSchema),
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      team: v.optional(v.string()),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ChannelDeletedEvent' }),
)

export type ChannelDeletedEvent = v.InferOutput<typeof ChannelDeletedEventSchema>

export const ChannelExportRequestSchema = v.pipe(
  v.partial(
    v.object({
      cid: v.string(),
      id: v.pipe(v.string(), v.description('Channel ID')),
      messages_since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date to export messages since'),
      ),
      messages_until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date to export messages until'),
      ),
      type: v.pipe(v.string(), v.description('Channel type')),
    }),
  ),
  v.metadata({ ref: 'ChannelExportRequest' }),
)

export type ChannelExportRequest = v.InferOutput<typeof ChannelExportRequestSchema>

export const ChannelFrozenEventSchema = v.pipe(
  v.object({
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: v.string(),
  }),
  v.metadata({ ref: 'ChannelFrozenEvent' }),
)

export type ChannelFrozenEvent = v.InferOutput<typeof ChannelFrozenEventSchema>

export const ChannelMemberRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        ban_expires: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expiration date of the ban'),
        ),
        banned: v.pipe(v.boolean(), v.description('Whether member is banned this channel or not')),
        channel_role: v.pipe(v.string(), v.description('Role of the member in the channel')),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
        ),
        deleted_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        invite_accepted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when invite was accepted'),
        ),
        invite_rejected_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when invite was rejected'),
        ),
        invited: v.pipe(v.boolean(), v.description('Whether member was invited or not')),
        is_moderator: v.pipe(
          v.boolean(),
          v.description('Whether member is channel moderator or not'),
        ),
        role: v.pipe(
          v.picklist(['member', 'moderator', 'admin', 'owner']),
          v.description(
            'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
          ),
        ),
        shadow_banned: v.pipe(
          v.boolean(),
          v.description('Whether member is shadow banned in this channel or not'),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of the last update'),
        ),
        user: UserObjectRequestSchema,
        user_id: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'ChannelMemberRequest' }),
)

export type ChannelMemberRequest = v.InferOutput<typeof ChannelMemberRequestSchema>

export const ChannelRequestSchema = v.pipe(
  v.partial(
    v.looseObject({
      auto_translation_enabled: v.pipe(
        v.boolean(),
        v.description('Enable or disable auto translation'),
      ),
      auto_translation_language: v.pipe(
        v.string(),
        v.description('Switch auto translation language'),
      ),
      config_overrides: ChannelConfigRequestSchema,
      created_by: UserObjectRequestSchema,
      disabled: v.boolean(),
      frozen: v.pipe(v.boolean(), v.description('Freeze or unfreeze the channel')),
      members: v.array(ChannelMemberRequestSchema),
      own_capabilities: v.array(v.number()),
      team: v.pipe(
        v.string(),
        v.description('Team the channel belongs to (if multi-tenant mode is enabled)'),
      ),
      truncated_at: v.array(v.number()),
      truncated_by: v.array(v.number()),
      truncated_by_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'ChannelRequest' }),
)

export type ChannelRequest = v.InferOutput<typeof ChannelRequestSchema>

export const PaginationParamsRequestSchema = v.pipe(
  v.partial(
    v.object({
      id_gt: v.number(),
      id_gte: v.number(),
      id_lt: v.number(),
      id_lte: v.number(),
      limit: v.pipe(v.number(), v.minValue(0)),
      offset: v.number(),
    }),
  ),
  v.metadata({ ref: 'PaginationParamsRequest' }),
)

export type PaginationParamsRequest = v.InferOutput<typeof PaginationParamsRequestSchema>

export const MessagePaginationParamsRequestSchema = v.pipe(
  v.partial(
    v.object({
      created_at_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_at_after_or_equal: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_at_around: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_at_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_at_before_or_equal: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id_around: v.string(),
      id_gt: v.string(),
      id_gte: v.string(),
      id_lt: v.string(),
      id_lte: v.string(),
      limit: v.pipe(v.number(), v.minValue(0)),
      offset: v.number(),
    }),
  ),
  v.metadata({ ref: 'MessagePaginationParamsRequest' }),
)

export type MessagePaginationParamsRequest = v.InferOutput<
  typeof MessagePaginationParamsRequestSchema
>

export const ChannelGetOrCreateRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        client_id: v.string(),
        connection_id: v.string(),
        data: ChannelRequestSchema,
        members: PaginationParamsRequestSchema,
        messages: MessagePaginationParamsRequestSchema,
        presence: v.pipe(v.boolean(), v.description('Fetch user presence info')),
        state: v.pipe(v.boolean(), v.description('Refresh channel state')),
        watch: v.pipe(v.boolean(), v.description('Start watching the channel')),
        watchers: PaginationParamsRequestSchema,
      }),
    ),
  ),
  v.metadata({ ref: 'ChannelGetOrCreateRequest' }),
)

export type ChannelGetOrCreateRequest = v.InferOutput<typeof ChannelGetOrCreateRequestSchema>

export const ChannelHiddenEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel: v.optional(ChannelResponseSchema),
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      clear_history: v.boolean(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'ChannelHiddenEvent' }),
)

export type ChannelHiddenEvent = v.InferOutput<typeof ChannelHiddenEventSchema>

export const ChannelKickedEventSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: v.string(),
  }),
  v.metadata({ ref: 'ChannelKickedEvent' }),
)

export type ChannelKickedEvent = v.InferOutput<typeof ChannelKickedEventSchema>

export const ReactionSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.looseObject({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
          v.metadata({ readOnly: true }),
        ),
        message_id: v.pipe(v.string(), v.description('ID of a message user reacted to')),
        score: v.pipe(
          v.number(),
          v.description('Reaction score. If not specified reaction has score of 1'),
        ),
        type: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(30)),
          v.description("The type of reaction (e.g. 'like', 'laugh', 'wow')"),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of the last update'),
          v.metadata({ readOnly: true }),
        ),
        user: v.optional(UserObjectSchema),
        user_id: v.optional(
          v.pipe(v.string(), v.description('ID of a user who reacted to a message')),
        ),
      }),
    ),
    v.description('Represents user reaction to a message'),
  ),
  v.metadata({ ref: 'Reaction' }),
)

export type Reaction = v.InferOutput<typeof ReactionSchema>

type MessageType = {
  attachments: v.InferOutput<typeof AttachmentSchema>[]
  before_message_send_failed?: boolean | undefined
  cid: string
  command?: string | undefined
  created_at: string
  deleted_at?: string | undefined
  html: string
  i18n?: { [key: string]: string } | undefined
  id: string
  image_labels?: { [key: string]: string[] } | undefined
  latest_reactions: v.InferOutput<typeof ReactionSchema>[]
  mentioned_users: v.InferOutput<typeof UserObjectSchema>[]
  mml?: string | undefined
  own_reactions: v.InferOutput<typeof ReactionSchema>[]
  parent_id?: string | undefined
  pin_expires?: string | undefined
  pinned: boolean
  pinned_at?: string | undefined
  pinned_by?: v.InferOutput<typeof UserObjectSchema> | undefined
  quoted_message?: MessageType | undefined
  quoted_message_id?: string | undefined
  reaction_counts: { [key: string]: number }
  reaction_scores: { [key: string]: number }
  reply_count: number
  shadowed: boolean
  show_in_channel?: boolean | undefined
  silent: boolean
  text: string
  thread_participants?: v.InferOutput<typeof UserObjectSchema>[] | undefined
  type: 'regular' | 'ephemeral' | 'error' | 'reply' | 'system' | 'deleted'
  updated_at: string
  user?: v.InferOutput<typeof UserObjectSchema> | undefined
} | null

export const MessageSchema: v.GenericSchema<MessageType> = v.pipe(
  v.pipe(
    v.nullable(
      v.looseObject({
        attachments: v.pipe(
          v.array(AttachmentSchema),
          v.description('Array of message attachments'),
        ),
        before_message_send_failed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
            ),
          ),
        ),
        cid: v.pipe(v.string(), v.description('Channel unique identifier in <type>:<id> format')),
        command: v.optional(v.pipe(v.string(), v.description('Contains provided slash command'))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
        ),
        deleted_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date/time of deletion'),
          ),
        ),
        html: v.pipe(
          v.string(),
          v.description(
            'Contains HTML markup of the message. Can only be set when using server-side API',
          ),
        ),
        i18n: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Object with translations. Key `language` contains the original language key. Other keys contain translations',
            ),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('Message ID is unique string identifier of the message'),
        ),
        image_labels: v.optional(
          v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description('Contains image moderation information'),
          ),
        ),
        latest_reactions: v.pipe(
          v.array(ReactionSchema),
          v.description('List of 10 latest reactions to this message'),
        ),
        mentioned_users: v.pipe(
          v.array(UserObjectSchema),
          v.description('List of mentioned users'),
        ),
        mml: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Should be empty if `text` is provided. Can only be set when using server-side API',
            ),
          ),
        ),
        own_reactions: v.pipe(
          v.array(ReactionSchema),
          v.description('List of 10 latest reactions of authenticated user to this message'),
        ),
        parent_id: v.optional(v.pipe(v.string(), v.description('ID of parent message (thread)'))),
        pin_expires: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date when pinned message expires'),
          ),
        ),
        pinned: v.pipe(v.boolean(), v.description('Whether message is pinned or not')),
        pinned_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date when message got pinned'),
          ),
        ),
        pinned_by: v.optional(
          v.pipe(UserObjectSchema, v.description('Contains user who pinned the message')),
        ),
        quoted_message: v.optional(
          v.pipe(
            v.lazy(() => MessageSchema),
            v.description('Contains quoted message'),
          ),
        ),
        quoted_message_id: v.optional(v.string()),
        reaction_counts: v.pipe(
          v.record(v.string(), v.number()),
          v.description(
            'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
          ),
        ),
        reaction_scores: v.pipe(
          v.record(v.string(), v.number()),
          v.description(
            'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
          ),
        ),
        reply_count: v.pipe(v.number(), v.description('Number of replies to this message')),
        shadowed: v.pipe(v.boolean(), v.description('Whether the message was shadowed or not')),
        show_in_channel: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether thread reply should be shown in the channel as well'),
          ),
        ),
        silent: v.pipe(v.boolean(), v.description('Whether message is silent or not')),
        text: v.pipe(
          v.string(),
          v.description('Text of the message. Should be empty if `mml` is provided'),
        ),
        thread_participants: v.optional(
          v.pipe(
            v.array(UserObjectSchema),
            v.description('List of users who participate in thread'),
          ),
        ),
        type: v.pipe(
          v.picklist(['regular', 'ephemeral', 'error', 'reply', 'system', 'deleted']),
          v.description('Contains type of the message'),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of the last update'),
        ),
        user: v.optional(
          v.pipe(
            UserObjectSchema,
            v.description('Sender of the message. Required when using server-side API'),
          ),
        ),
      }),
    ),
    v.description('Represents any chat message'),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const ChannelMessagesSchema = v.pipe(
  v.nullable(
    v.object({ channel: v.optional(ChannelResponseSchema), messages: v.array(MessageSchema) }),
  ),
  v.metadata({ ref: 'ChannelMessages' }),
)

export type ChannelMessages = v.InferOutput<typeof ChannelMessagesSchema>

export const ChannelMuteSchema = v.pipe(
  v.nullable(
    v.object({
      channel: v.optional(ChannelResponseSchema),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date/time of creation'),
      ),
      expires: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of mute expiration'),
        ),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date/time of the last update'),
      ),
      user: v.optional(v.pipe(UserObjectSchema, v.description('Owner of channel mute'))),
    }),
  ),
  v.metadata({ ref: 'ChannelMute' }),
)

export type ChannelMute = v.InferOutput<typeof ChannelMuteSchema>

export const ChannelResponseRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        auto_translation_enabled: v.pipe(
          v.boolean(),
          v.description('Whether auto translation is enabled or not'),
        ),
        auto_translation_language: v.pipe(
          v.string(),
          v.description('Language to translate to when auto translation is active'),
        ),
        cid: v.pipe(v.string(), v.description('Channel CID (<type>:<id>)')),
        config: v.pipe(ChannelConfigWithInfoRequestSchema, v.description('Channel configuration')),
        cooldown: v.pipe(v.number(), v.description('Cooldown period after sending each message')),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
        ),
        created_by: v.pipe(UserObjectRequestSchema, v.description('Creator of the channel')),
        deleted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of deletion'),
        ),
        disabled: v.boolean(),
        frozen: v.pipe(v.boolean(), v.description('Whether channel is frozen or not')),
        hidden: v.pipe(
          v.boolean(),
          v.description('Whether this channel is hidden by current user or not'),
        ),
        hide_messages_before: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date since when the message history is accessible'),
        ),
        id: v.pipe(v.string(), v.description('Channel unique ID')),
        last_message_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of the last message sent'),
        ),
        member_count: v.pipe(v.number(), v.description('Number of members in the channel')),
        members: v.pipe(
          v.array(ChannelMemberRequestSchema),
          v.description('List of channel members (max 100)'),
        ),
        mute_expires_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of mute expiration'),
        ),
        muted: v.pipe(v.boolean(), v.description('Whether this channel is muted or not')),
        own_capabilities: v.pipe(
          v.array(v.string()),
          v.description('List of channel capabilities of authenticated user'),
        ),
        team: v.pipe(v.string(), v.description('Team the channel belongs to (multi-tenant only)')),
        truncated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of the latest truncation of the channel'),
        ),
        truncated_by: UserObjectRequestSchema,
        type: v.pipe(v.string(), v.description('Type of the channel')),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of the last update'),
        ),
      }),
    ),
    v.description('Represents channel in chat'),
  ),
  v.metadata({ ref: 'ChannelResponseRequest' }),
)

export type ChannelResponseRequest = v.InferOutput<typeof ChannelResponseRequestSchema>

export const ChannelMuteRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        channel: ChannelResponseRequestSchema,
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
        ),
        expires: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of mute expiration'),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of the last update'),
        ),
        user: v.pipe(UserObjectRequestSchema, v.description('Owner of channel mute')),
      }),
    ),
  ),
  v.metadata({ ref: 'ChannelMuteRequest' }),
)

export type ChannelMuteRequest = v.InferOutput<typeof ChannelMuteRequestSchema>

export const ChannelMutedEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ChannelMutedEvent' }),
)

export type ChannelMutedEvent = v.InferOutput<typeof ChannelMutedEventSchema>

export const PendingMessageSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        channel: ChannelSchema,
        message: v.pipe(MessageSchema, v.description('The message')),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Additional data attached to the pending message. This data is discarded once the pending message is committed.',
          ),
        ),
        user: UserObjectSchema,
      }),
    ),
  ),
  v.metadata({ ref: 'PendingMessage' }),
)

export type PendingMessage = v.InferOutput<typeof PendingMessageSchema>

export const ReadSchema = v.pipe(
  v.nullable(
    v.object({
      last_read: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      unread_messages: v.number(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'Read' }),
)

export type Read = v.InferOutput<typeof ReadSchema>

export const ChannelStateResponseSchema = v.pipe(
  v.nullable(
    v.object({
      channel: v.optional(ChannelResponseSchema),
      duration: v.string(),
      hidden: v.optional(v.boolean()),
      hide_messages_before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      members: v.array(ChannelMemberSchema),
      membership: v.optional(ChannelMemberSchema),
      messages: v.array(MessageSchema),
      pending_messages: v.optional(v.array(PendingMessageSchema)),
      pinned_messages: v.array(MessageSchema),
      read: v.optional(v.array(ReadSchema)),
      watcher_count: v.optional(v.number()),
      watchers: v.optional(v.array(UserObjectSchema)),
    }),
  ),
  v.metadata({ ref: 'ChannelStateResponse' }),
)

export type ChannelStateResponse = v.InferOutput<typeof ChannelStateResponseSchema>

export const ChannelStateResponseFieldsSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    hidden: v.optional(v.pipe(v.boolean(), v.description('Whether this channel is hidden or not'))),
    hide_messages_before: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Messages before this date are hidden from the user'),
      ),
    ),
    members: v.pipe(v.array(ChannelMemberSchema), v.description('List of channel members')),
    membership: v.optional(
      v.pipe(ChannelMemberSchema, v.description('Current user membership object')),
    ),
    messages: v.pipe(v.array(MessageSchema), v.description('List of channel messages')),
    pending_messages: v.optional(
      v.pipe(
        v.array(PendingMessageSchema),
        v.description('Pending messages that this user has sent'),
      ),
    ),
    pinned_messages: v.pipe(
      v.array(MessageSchema),
      v.description('List of pinned messages in the channel'),
    ),
    read: v.optional(v.pipe(v.array(ReadSchema), v.description('List of read states'))),
    watcher_count: v.optional(v.pipe(v.number(), v.description('Number of channel watchers'))),
    watchers: v.optional(
      v.pipe(v.array(UserObjectSchema), v.description('List of user who is watching the channel')),
    ),
  }),
  v.metadata({ ref: 'ChannelStateResponseFields' }),
)

export type ChannelStateResponseFields = v.InferOutput<typeof ChannelStateResponseFieldsSchema>

export const ChannelStopWatchingRequestSchema = v.pipe(
  v.nullable(v.partial(v.object({ client_id: v.string(), connection_id: v.string() }))),
  v.metadata({ ref: 'ChannelStopWatchingRequest' }),
)

export type ChannelStopWatchingRequest = v.InferOutput<typeof ChannelStopWatchingRequestSchema>

export const ChannelTruncatedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel: v.optional(ChannelResponseSchema),
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ChannelTruncatedEvent' }),
)

export type ChannelTruncatedEvent = v.InferOutput<typeof ChannelTruncatedEventSchema>

export const PolicyRequest1Schema = v.pipe(
  v.object({
    action: v.picklist(['Deny', 'Allow']),
    name: v.pipe(v.string(), v.description('User-friendly policy name')),
    owner: v.pipe(v.boolean(), v.description('Whether policy applies to resource owner or not')),
    priority: v.pipe(
      v.pipe(v.number(), v.minValue(1), v.maxValue(999)),
      v.description('Policy priority'),
    ),
    resources: v.pipe(v.array(v.string()), v.description('List of resources to apply policy to')),
    roles: v.pipe(v.array(v.string()), v.description('List of roles to apply policy to')),
  }),
  v.metadata({ ref: 'PolicyRequest_1' }),
)

export type PolicyRequest1 = v.InferOutput<typeof PolicyRequest1Schema>

export const ChannelTypeConfigSchema = v.pipe(
  v.nullable(
    v.object({
      automod: v.picklist(['disabled', 'simple', 'AI']),
      automod_behavior: v.picklist(['flag', 'block']),
      automod_thresholds: v.optional(ThresholdsSchema),
      blocklist: v.optional(v.string()),
      blocklist_behavior: v.optional(v.picklist(['flag', 'block'])),
      commands: v.pipe(
        v.array(CommandSchema),
        v.description('List of commands that channel supports'),
      ),
      connect_events: v.boolean(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      custom_events: v.boolean(),
      grants: v.record(v.string(), v.array(v.string())),
      max_message_length: v.pipe(v.number(), v.maxValue(20000)),
      message_retention: v.string(),
      mutes: v.boolean(),
      name: v.string(),
      permissions: v.array(PolicyRequest1Schema),
      push_notifications: v.boolean(),
      quotes: v.boolean(),
      reactions: v.boolean(),
      read_events: v.boolean(),
      reminders: v.boolean(),
      replies: v.boolean(),
      search: v.boolean(),
      typing_events: v.boolean(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      uploads: v.boolean(),
      url_enrichment: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ChannelTypeConfig' }),
)

export type ChannelTypeConfig = v.InferOutput<typeof ChannelTypeConfigSchema>

export const ChannelUnFrozenEventSchema = v.pipe(
  v.object({
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: v.string(),
  }),
  v.metadata({ ref: 'ChannelUnFrozenEvent' }),
)

export type ChannelUnFrozenEvent = v.InferOutput<typeof ChannelUnFrozenEventSchema>

export const ChannelUnmutedEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ChannelUnmutedEvent' }),
)

export type ChannelUnmutedEvent = v.InferOutput<typeof ChannelUnmutedEventSchema>

export const ChannelUpdatedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel: v.optional(ChannelResponseSchema),
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      message: v.optional(MessageSchema),
      team: v.optional(v.string()),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'ChannelUpdatedEvent' }),
)

export type ChannelUpdatedEvent = v.InferOutput<typeof ChannelUpdatedEventSchema>

export const ChannelVisibleEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'ChannelVisibleEvent' }),
)

export type ChannelVisibleEvent = v.InferOutput<typeof ChannelVisibleEventSchema>

export const ChannelsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      channels: v.pipe(
        v.array(ChannelStateResponseFieldsSchema),
        v.description('List of channels'),
      ),
      duration: v.string(),
    }),
  ),
  v.metadata({ ref: 'ChannelsResponse' }),
)

export type ChannelsResponse = v.InferOutput<typeof ChannelsResponseSchema>

export const CheckPushRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        apn_template: v.pipe(v.string(), v.description('Push message template for APN')),
        firebase_data_template: v.pipe(
          v.string(),
          v.description('Push message data template for Firebase'),
        ),
        firebase_template: v.pipe(v.string(), v.description('Push message template for Firebase')),
        message_id: v.pipe(v.string(), v.description('Message ID to send push notification for')),
        push_provider_name: v.pipe(v.string(), v.description('Name of push provider')),
        push_provider_type: v.pipe(
          v.picklist(['firebase', 'apn', 'huawei', 'xiaomi']),
          v.description('Push provider type'),
        ),
        skip_devices: v.pipe(
          v.boolean(),
          v.description("Don't require existing devices to render templates"),
        ),
        user: UserObjectRequestSchema,
        user_id: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'CheckPushRequest' }),
)

export type CheckPushRequest = v.InferOutput<typeof CheckPushRequestSchema>

export const DeviceErrorInfoSchema = v.pipe(
  v.object({ error_message: v.string(), provider: v.string(), provider_name: v.string() }),
  v.metadata({ ref: 'DeviceErrorInfo' }),
)

export type DeviceErrorInfo = v.InferOutput<typeof DeviceErrorInfoSchema>

export const CheckPushResponseSchema = v.pipe(
  v.nullable(
    v.object({
      device_errors: v.optional(
        v.pipe(
          v.record(v.string(), DeviceErrorInfoSchema),
          v.description('Object with device errors'),
        ),
      ),
      duration: v.string(),
      general_errors: v.optional(
        v.pipe(v.array(v.string()), v.description('List of general errors')),
      ),
      rendered_apn_template: v.optional(v.string()),
      rendered_firebase_template: v.optional(v.string()),
      rendered_message: v.optional(v.record(v.string(), v.string())),
      skip_devices: v.optional(
        v.pipe(v.boolean(), v.description("Don't require existing devices to render templates")),
      ),
    }),
  ),
  v.metadata({ ref: 'CheckPushResponse' }),
)

export type CheckPushResponse = v.InferOutput<typeof CheckPushResponseSchema>

export const CheckSQSRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        sqs_key: v.pipe(v.string(), v.description('AWS SQS access key')),
        sqs_secret: v.pipe(v.string(), v.description('AWS SQS key secret')),
        sqs_url: v.pipe(v.string(), v.description('AWS SQS endpoint URL')),
      }),
    ),
  ),
  v.metadata({ ref: 'CheckSQSRequest' }),
)

export type CheckSQSRequest = v.InferOutput<typeof CheckSQSRequestSchema>

export const CheckSQSResponseSchema = v.pipe(
  v.nullable(
    v.object({
      data: v.optional(v.pipe(v.record(v.string(), v.any()), v.description('Error data'))),
      duration: v.string(),
      error: v.optional(v.pipe(v.string(), v.description('Error text'))),
      status: v.pipe(v.picklist(['ok', 'error']), v.description('Validation result')),
    }),
  ),
  v.metadata({ ref: 'CheckSQSResponse' }),
)

export type CheckSQSResponse = v.InferOutput<typeof CheckSQSResponseSchema>

export const CommitMessageRequestSchema = v.pipe(
  v.nullable(v.object({})),
  v.metadata({ ref: 'CommitMessageRequest' }),
)

export type CommitMessageRequest = v.InferOutput<typeof CommitMessageRequestSchema>

export const ConfigRequestSchema = v.pipe(
  v.object({
    app_certificate: v.string(),
    app_id: v.string(),
    default_role: v.optional(v.picklist(['attendee', 'publisher', 'subscriber', 'admin'])),
    role_map: v.optional(v.record(v.string(), v.string())),
  }),
  v.metadata({ ref: 'ConfigRequest' }),
)

export type ConfigRequest = v.InferOutput<typeof ConfigRequestSchema>

export const DeviceFieldsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Device ID')),
      push_provider: v.picklist(['firebase', 'apn', 'huawei', 'xiaomi']),
      push_provider_name: v.pipe(
        v.string(),
        v.description('Name of the push provider configuration'),
      ),
    }),
  ),
  v.metadata({ ref: 'DeviceFields' }),
)

export type DeviceFields = v.InferOutput<typeof DeviceFieldsSchema>

export const ConnectRequestSchema = v.pipe(
  v.object({ device: v.optional(DeviceFieldsSchema), user_details: UserObjectSchema }),
  v.metadata({ ref: 'ConnectRequest' }),
)

export type ConnectRequest = v.InferOutput<typeof ConnectRequestSchema>

export const CreateBlockListRequestSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.object({
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Block list name')),
        words: v.pipe(v.array(v.string()), v.description('List of words to block')),
      }),
    ),
    v.description('Block list contains restricted words'),
  ),
  v.metadata({ ref: 'CreateBlockListRequest' }),
)

export type CreateBlockListRequest = v.InferOutput<typeof CreateBlockListRequestSchema>

export const CreateCallRequestSchema = v.pipe(
  v.nullable(
    v.object({
      id: v.string(),
      options: v.optional(v.record(v.string(), v.any())),
      type: v.picklist(['audio', 'video']),
      user: v.optional(
        v.pipe(
          UserObjectRequestSchema,
          v.description('**Server-side only**. User object which server acts upon'),
        ),
      ),
      user_id: v.optional(
        v.pipe(v.string(), v.description('**Server-side only**. User ID which server acts upon')),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateCallRequest' }),
)

export type CreateCallRequest = v.InferOutput<typeof CreateCallRequestSchema>

export const CreateCallResponseSchema = v.pipe(
  v.nullable(
    v.object({
      agora_app_id: v.optional(v.string()),
      agora_uid: v.optional(v.number()),
      call: v.optional(CallSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      token: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreateCallResponse' }),
)

export type CreateCallResponse = v.InferOutput<typeof CreateCallResponseSchema>

export const CreateCampaignRequestSchema = v.pipe(
  v.nullable(v.object({ campaign: CampaignDataRequestSchema })),
  v.metadata({ ref: 'CreateCampaignRequest' }),
)

export type CreateCampaignRequest = v.InferOutput<typeof CreateCampaignRequestSchema>

export const CreateCampaignResponseSchema = v.pipe(
  v.nullable(
    v.object({
      campaign: v.optional(CampaignSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateCampaignResponse' }),
)

export type CreateCampaignResponse = v.InferOutput<typeof CreateCampaignResponseSchema>

export const PolicyRequestSchema = v.pipe(
  v.object({
    action: v.optional(v.picklist(['Deny', 'Allow'])),
    name: v.pipe(v.string(), v.description('User-friendly policy name')),
    owner: v.optional(
      v.pipe(v.boolean(), v.description('Whether policy applies to resource owner or not')),
    ),
    priority: v.pipe(
      v.pipe(v.number(), v.minValue(1), v.maxValue(999)),
      v.description('Policy priority'),
    ),
    resources: v.optional(
      v.pipe(v.array(v.string()), v.description('List of resources to apply policy to')),
    ),
    roles: v.optional(
      v.pipe(v.array(v.string()), v.description('List of roles to apply policy to')),
    ),
  }),
  v.metadata({ ref: 'PolicyRequest' }),
)

export type PolicyRequest = v.InferOutput<typeof PolicyRequestSchema>

export const CreateChannelTypeRequestSchema = v.pipe(
  v.nullable(
    v.object({
      automod: v.pipe(
        v.picklist(['disabled', 'simple', 'AI']),
        v.description('Enables automatic message moderation'),
      ),
      automod_behavior: v.optional(
        v.pipe(
          v.picklist(['flag', 'block']),
          v.description('Sets behavior of automatic moderation'),
        ),
      ),
      blocklist: v.optional(v.pipe(v.string(), v.description('Name of the blocklist to use'))),
      blocklist_behavior: v.optional(
        v.pipe(v.picklist(['flag', 'block']), v.description('Sets behavior of blocklist')),
      ),
      commands: v.optional(
        v.pipe(v.array(v.string()), v.description('List of commands that channel supports')),
      ),
      connect_events: v.optional(v.pipe(v.boolean(), v.description('Connect events support'))),
      custom_events: v.optional(v.pipe(v.boolean(), v.description('Enables custom events'))),
      grants: v.optional(v.record(v.string(), v.array(v.string()))),
      max_message_length: v.optional(
        v.pipe(v.number(), v.description('Number of maximum message characters')),
      ),
      message_retention: v.optional(
        v.pipe(
          v.string(),
          v.description("Number of days to keep messages. 'infinite' disables retention"),
        ),
      ),
      mutes: v.optional(v.pipe(v.boolean(), v.description('Enables mutes'))),
      name: v.pipe(v.string(), v.description('Channel type name')),
      permissions: v.optional(
        v.pipe(
          v.array(PolicyRequestSchema),
          v.description('List of permissions for the channel type'),
        ),
      ),
      push_notifications: v.optional(
        v.pipe(v.boolean(), v.description('Enables push notifications')),
      ),
      reactions: v.optional(v.pipe(v.boolean(), v.description('Enables message reactions'))),
      read_events: v.optional(v.pipe(v.boolean(), v.description('Read events support'))),
      replies: v.optional(v.pipe(v.boolean(), v.description('Enables message replies (threads)'))),
      search: v.optional(v.pipe(v.boolean(), v.description('Enables message search'))),
      typing_events: v.optional(v.pipe(v.boolean(), v.description('Typing events support'))),
      uploads: v.optional(v.pipe(v.boolean(), v.description('Enables file uploads'))),
      url_enrichment: v.optional(v.pipe(v.boolean(), v.description('Enables URL enrichment'))),
    }),
  ),
  v.metadata({ ref: 'CreateChannelTypeRequest' }),
)

export type CreateChannelTypeRequest = v.InferOutput<typeof CreateChannelTypeRequestSchema>

export const CreateChannelTypeResponseSchema = v.pipe(
  v.nullable(
    v.object({
      automod: v.picklist(['disabled', 'simple', 'AI']),
      automod_behavior: v.picklist(['flag', 'block']),
      automod_thresholds: v.optional(ThresholdsSchema),
      blocklist: v.optional(v.string()),
      blocklist_behavior: v.optional(v.picklist(['flag', 'block'])),
      commands: v.array(v.string()),
      connect_events: v.boolean(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      custom_events: v.boolean(),
      duration: v.string(),
      grants: v.record(v.string(), v.array(v.string())),
      max_message_length: v.pipe(v.number(), v.maxValue(20000)),
      message_retention: v.string(),
      mutes: v.boolean(),
      name: v.string(),
      permissions: v.array(PolicyRequest1Schema),
      push_notifications: v.boolean(),
      quotes: v.boolean(),
      reactions: v.boolean(),
      read_events: v.boolean(),
      reminders: v.boolean(),
      replies: v.boolean(),
      search: v.boolean(),
      typing_events: v.boolean(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      uploads: v.boolean(),
      url_enrichment: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'CreateChannelTypeResponse' }),
)

export type CreateChannelTypeResponse = v.InferOutput<typeof CreateChannelTypeResponseSchema>

export const CreateCommandRequestSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.object({
        args: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Arguments help text, shown in commands auto-completion'),
          ),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Description, shown in commands auto-completion'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Unique command name'),
        ),
        set: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Set name used for grouping commands'),
          ),
        ),
      }),
    ),
    v.description('Represents custom chat command'),
  ),
  v.metadata({ ref: 'CreateCommandRequest' }),
)

export type CreateCommandRequest = v.InferOutput<typeof CreateCommandRequestSchema>

export const CreateCommandResponseSchema = v.pipe(
  v.nullable(
    v.object({
      command: v.optional(CommandSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateCommandResponse' }),
)

export type CreateCommandResponse = v.InferOutput<typeof CreateCommandResponseSchema>

export const CreateDeviceRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        push_provider: v.picklist(['firebase', 'apn', 'huawei', 'xiaomi']),
        push_provider_name: v.string(),
        user: v.pipe(
          UserObjectRequestSchema,
          v.description('**Server-side only**. User object which server acts upon'),
        ),
        user_id: v.pipe(
          v.string(),
          v.description('**Server-side only**. User ID which server acts upon'),
        ),
      }),
    ),
  ),
  v.metadata({ ref: 'CreateDeviceRequest' }),
)

export type CreateDeviceRequest = v.InferOutput<typeof CreateDeviceRequestSchema>

export const CreateImportRequestSchema = v.pipe(
  v.nullable(v.object({ mode: v.optional(v.picklist(['insert', 'upsert'])), path: v.string() })),
  v.metadata({ ref: 'CreateImportRequest' }),
)

export type CreateImportRequest = v.InferOutput<typeof CreateImportRequestSchema>

export const ImportTaskHistorySchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      next_state: v.string(),
      prev_state: v.string(),
    }),
  ),
  v.metadata({ ref: 'ImportTaskHistory' }),
)

export type ImportTaskHistory = v.InferOutput<typeof ImportTaskHistorySchema>

export const ImportTaskSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    history: v.array(ImportTaskHistorySchema),
    id: v.string(),
    mode: v.string(),
    path: v.string(),
    result: v.optional(v.any()),
    size: v.optional(v.number()),
    state: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'ImportTask' }),
)

export type ImportTask = v.InferOutput<typeof ImportTaskSchema>

export const CreateImportResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      import_task: v.optional(ImportTaskSchema),
    }),
  ),
  v.metadata({ ref: 'CreateImportResponse' }),
)

export type CreateImportResponse = v.InferOutput<typeof CreateImportResponseSchema>

export const CreateImportURLRequestSchema = v.pipe(
  v.nullable(v.partial(v.object({ filename: v.string() }))),
  v.metadata({ ref: 'CreateImportURLRequest' }),
)

export type CreateImportURLRequest = v.InferOutput<typeof CreateImportURLRequestSchema>

export const CreateImportURLResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      path: v.string(),
      upload_url: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreateImportURLResponse' }),
)

export type CreateImportURLResponse = v.InferOutput<typeof CreateImportURLResponseSchema>

export const CreateRoleRequestSchema = v.pipe(
  v.nullable(
    v.object({ name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Role name')) }),
  ),
  v.metadata({ ref: 'CreateRoleRequest' }),
)

export type CreateRoleRequest = v.InferOutput<typeof CreateRoleRequestSchema>

export const RoleSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date/time of creation'),
    ),
    custom: v.pipe(v.boolean(), v.description('Whether this is a custom role or built-in')),
    name: v.pipe(v.string(), v.description('Unique role name')),
    scopes: v.pipe(
      v.array(v.string()),
      v.description(
        'List of scopes where this role is currently present. `.app` means that role is present in app-level grants',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date/time of the last update'),
    ),
  }),
  v.metadata({ ref: 'Role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const CreateRoleResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      role: RoleSchema,
    }),
  ),
  v.metadata({ ref: 'CreateRoleResponse' }),
)

export type CreateRoleResponse = v.InferOutput<typeof CreateRoleResponseSchema>

export const SegmentDataRequestSchema = v.pipe(
  v.object({
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
    filter: v.record(v.string(), v.any()),
    name: v.pipe(v.string(), v.maxCodePoints(128)),
    type: v.picklist(['user', 'channel']),
  }),
  v.metadata({ ref: 'SegmentDataRequest' }),
)

export type SegmentDataRequest = v.InferOutput<typeof SegmentDataRequestSchema>

export const CreateSegmentRequestSchema = v.pipe(
  v.nullable(v.object({ segment: SegmentDataRequestSchema })),
  v.metadata({ ref: 'CreateSegmentRequest' }),
)

export type CreateSegmentRequest = v.InferOutput<typeof CreateSegmentRequestSchema>

export const SegmentSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(v.string(), v.maxCodePoints(256)),
    filter: v.record(v.string(), v.any()),
    id: v.string(),
    in_use: v.boolean(),
    name: v.pipe(v.string(), v.maxCodePoints(128)),
    size: v.number(),
    status: v.string(),
    type: v.picklist(['user', 'channel']),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'Segment' }),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const CreateSegmentResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      segment: v.optional(SegmentSchema),
    }),
  ),
  v.metadata({ ref: 'CreateSegmentResponse' }),
)

export type CreateSegmentResponse = v.InferOutput<typeof CreateSegmentResponseSchema>

export const DeactivateUserRequestSchema = v.pipe(
  v.nullable(
    v.object({
      created_by_id: v.optional(
        v.pipe(v.string(), v.description('ID of the user who deactivated the user')),
      ),
      mark_messages_deleted: v.optional(
        v.pipe(v.boolean(), v.description('Makes messages appear to be deleted')),
      ),
      user_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'DeactivateUserRequest' }),
)

export type DeactivateUserRequest = v.InferOutput<typeof DeactivateUserRequestSchema>

export const DeactivateUserResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'DeactivateUserResponse' }),
)

export type DeactivateUserResponse = v.InferOutput<typeof DeactivateUserResponseSchema>

export const DeactivateUsersRequestSchema = v.pipe(
  v.nullable(
    v.object({
      created_by_id: v.optional(
        v.pipe(v.string(), v.description('ID of the user who deactivated the users')),
      ),
      mark_messages_deleted: v.optional(
        v.pipe(v.boolean(), v.description('Makes messages appear to be deleted')),
      ),
      user_ids: v.pipe(v.array(v.string()), v.description('User IDs to deactivate')),
    }),
  ),
  v.metadata({ ref: 'DeactivateUsersRequest' }),
)

export type DeactivateUsersRequest = v.InferOutput<typeof DeactivateUsersRequestSchema>

export const DeactivateUsersResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      task_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'DeactivateUsersResponse' }),
)

export type DeactivateUsersResponse = v.InferOutput<typeof DeactivateUsersResponseSchema>

export const DeleteCampaignResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'DeleteCampaignResponse' }),
)

export type DeleteCampaignResponse = v.InferOutput<typeof DeleteCampaignResponseSchema>

export const DeleteChannelResponseSchema = v.pipe(
  v.nullable(
    v.object({
      channel: v.optional(ChannelResponseSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'DeleteChannelResponse' }),
)

export type DeleteChannelResponse = v.InferOutput<typeof DeleteChannelResponseSchema>

export const DeleteChannelsRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        cids: v.pipe(v.array(v.string()), v.description('All channels that should be deleted')),
        hard_delete: v.pipe(
          v.boolean(),
          v.description('Specify if channels and all ressources should be hard deleted'),
        ),
      }),
    ),
  ),
  v.metadata({ ref: 'DeleteChannelsRequest' }),
)

export type DeleteChannelsRequest = v.InferOutput<typeof DeleteChannelsRequestSchema>

export const DeleteChannelsResultSchema = v.pipe(
  v.nullable(v.object({ error: v.optional(v.string()), status: v.string() })),
  v.metadata({ ref: 'DeleteChannelsResult' }),
)

export type DeleteChannelsResult = v.InferOutput<typeof DeleteChannelsResultSchema>

export const DeleteChannelsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      result: v.optional(v.record(v.string(), DeleteChannelsResultSchema)),
      task_id: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'DeleteChannelsResponse' }),
)

export type DeleteChannelsResponse = v.InferOutput<typeof DeleteChannelsResponseSchema>

export const DeleteCommandResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'DeleteCommandResponse' }),
)

export type DeleteCommandResponse = v.InferOutput<typeof DeleteCommandResponseSchema>

export const DeleteSegmentResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'DeleteSegmentResponse' }),
)

export type DeleteSegmentResponse = v.InferOutput<typeof DeleteSegmentResponseSchema>

export const DeleteUserResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      task_id: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'DeleteUserResponse' }),
)

export type DeleteUserResponse = v.InferOutput<typeof DeleteUserResponseSchema>

export const DeleteUsersRequestSchema = v.pipe(
  v.nullable(
    v.object({
      conversations: v.optional(
        v.pipe(
          v.picklist(['soft', 'hard']),
          v.description(
            "Conversation channels delete mode.\nConversation channel is any channel which only has two members one of which is the user being deleted.\n\n* null or empty string - doesn't delete any conversation channels\n* soft - marks all conversation channels as deleted (same effect as Delete Channels with 'hard' option disabled)\n* hard - deletes channel and all its data completely including messages (same effect as Delete Channels with 'hard' option enabled)\n",
          ),
        ),
      ),
      messages: v.optional(
        v.pipe(
          v.picklist(['soft', 'pruning', 'hard']),
          v.description(
            "Message delete mode.\n\n* null or empty string - doesn't delete user messages\n* soft - marks all user messages as deleted without removing any related message data\n* pruning - marks all user messages as deleted, nullifies message information and removes some message data such as reactions and flags\n* hard - deletes messages completely with all related information\n",
          ),
        ),
      ),
      new_channel_owner_id: v.optional(v.string()),
      user: v.optional(
        v.pipe(
          v.picklist(['soft', 'pruning', 'hard']),
          v.description(
            "User delete mode.\n\n* soft - marks user as deleted and retains all user data\n* pruning - marks user as deleted and nullifies user information\n* hard - deletes user completely. Requires 'hard' option for messages and conversations as well\n",
          ),
        ),
      ),
      user_ids: v.pipe(v.array(v.string()), v.description('IDs of users to delete')),
    }),
  ),
  v.metadata({ ref: 'DeleteUsersRequest' }),
)

export type DeleteUsersRequest = v.InferOutput<typeof DeleteUsersRequestSchema>

export const DeleteUsersResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      task_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'DeleteUsersResponse' }),
)

export type DeleteUsersResponse = v.InferOutput<typeof DeleteUsersResponseSchema>

export const DeviceSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date/time of creation'),
      ),
      disabled: v.optional(v.pipe(v.boolean(), v.description('Whether device is disabled or not'))),
      disabled_reason: v.optional(
        v.pipe(v.string(), v.description('Reason explaining why device had been disabled')),
      ),
      id: v.string(),
      push_provider: v.string(),
      push_provider_name: v.optional(v.string()),
      user_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
        ),
        disabled: v.pipe(v.boolean(), v.description('Whether device is disabled or not')),
        disabled_reason: v.pipe(
          v.string(),
          v.description('Reason explaining why device had been disabled'),
        ),
        id: v.string(),
        push_provider: v.string(),
        push_provider_name: v.string(),
        user_id: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'DeviceRequest' }),
)

export type DeviceRequest = v.InferOutput<typeof DeviceRequestSchema>

export const ErrorResultSchema = v.pipe(
  v.object({
    description: v.any(),
    stacktrace: v.optional(v.string()),
    type: v.string(),
    version: v.optional(v.string()),
  }),
  v.metadata({ ref: 'ErrorResult' }),
)

export type ErrorResult = v.InferOutput<typeof ErrorResultSchema>

export const UserMuteSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date/time of creation'),
      ),
      expires: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of mute expiration'),
        ),
      ),
      target: v.optional(v.pipe(UserObjectSchema, v.description("User who's muted"))),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date/time of the last update'),
      ),
      user: v.optional(v.pipe(UserObjectSchema, v.description('Owner of channel mute'))),
    }),
  ),
  v.metadata({ ref: 'UserMute' }),
)

export type UserMute = v.InferOutput<typeof UserMuteSchema>

export const OwnUserSchema = v.pipe(
  v.looseObject({
    banned: v.boolean(),
    channel_mutes: v.array(ChannelMuteSchema),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deactivated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    devices: v.array(DeviceSchema),
    id: v.string(),
    invisible: v.optional(v.boolean()),
    language: v.string(),
    last_active: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    latest_hidden_channels: v.optional(v.array(v.string())),
    mutes: v.array(UserMuteSchema),
    online: v.boolean(),
    push_notifications: v.optional(PushNotificationSettingsSchema),
    role: v.string(),
    teams: v.optional(v.array(v.string())),
    total_unread_count: v.number(),
    unread_channels: v.number(),
    unread_count: v.number(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'OwnUser' }),
)

export type OwnUser = v.InferOutput<typeof OwnUserSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.looseObject({
      automoderation: v.optional(
        v.pipe(v.boolean(), v.description('Only applicable to `message.flagged` BaseEvent.')),
      ),
      automoderation_scores: v.optional(
        v.pipe(
          ModerationResponseSchema,
          v.description('Only applicable to `message.flagged` BaseEvent.'),
        ),
      ),
      channel: v.optional(ChannelResponseSchema),
      channel_id: v.optional(v.string()),
      channel_type: v.optional(v.string()),
      cid: v.optional(v.pipe(v.string(), v.description('Channel CID (<type>:<id>)'))),
      connection_id: v.optional(
        v.pipe(v.string(), v.description('Only applicable to `health.check` BaseEvent')),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date/time of creation'),
      ),
      created_by: v.optional(
        v.pipe(
          UserObjectSchema,
          v.description(
            'User who issued moderation action. Only applicable to moderation-related events',
          ),
        ),
      ),
      me: v.optional(OwnUserSchema),
      member: v.optional(ChannelMemberSchema),
      message: v.optional(MessageSchema),
      parent_id: v.optional(
        v.pipe(v.string(), v.description('ID of thread. Used in typing events')),
      ),
      reaction: v.optional(ReactionSchema),
      reason: v.optional(
        v.pipe(v.string(), v.description('Ban reason. Only applicable to `user.banned` BaseEvent')),
      ),
      team: v.optional(v.string()),
      type: v.pipe(
        v.string(),
        v.description('Event type. To use custom BaseEvent types see Custom Events documentation'),
      ),
      user: v.optional(UserObjectSchema),
      user_id: v.optional(v.string()),
      watcher_count: v.optional(
        v.pipe(v.number(), v.description('Number of watchers who received this BaseEvent')),
      ),
    }),
    v.description('Represents an BaseEvent that happened in Stream Chat'),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ModerationResponseRequestSchema = v.pipe(
  v.partial(
    v.object({
      action: v.string(),
      explicit: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      spam: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      toxic: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.metadata({ ref: 'ModerationResponseRequest' }),
)

export type ModerationResponseRequest = v.InferOutput<typeof ModerationResponseRequestSchema>

export const UserMuteRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
        ),
        expires: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of mute expiration'),
        ),
        target: v.pipe(UserObjectRequestSchema, v.description("User who's muted")),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of the last update'),
        ),
        user: v.pipe(UserObjectRequestSchema, v.description('Owner of channel mute')),
      }),
    ),
  ),
  v.metadata({ ref: 'UserMuteRequest' }),
)

export type UserMuteRequest = v.InferOutput<typeof UserMuteRequestSchema>

export const OwnUserRequestSchema = v.pipe(
  v.partial(
    v.looseObject({
      banned: v.boolean(),
      channel_mutes: v.array(ChannelMuteRequestSchema),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      deactivated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      deleted_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      devices: v.array(DeviceRequestSchema),
      id: v.string(),
      invisible: v.boolean(),
      language: v.string(),
      last_active: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      latest_hidden_channels: v.array(v.string()),
      mutes: v.array(UserMuteRequestSchema),
      online: v.boolean(),
      push_notifications: PushNotificationSettingsRequestSchema,
      role: v.string(),
      teams: v.array(v.string()),
      total_unread_count: v.number(),
      unread_channels: v.number(),
      unread_count: v.number(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OwnUserRequest' }),
)

export type OwnUserRequest = v.InferOutput<typeof OwnUserRequestSchema>

export const ReactionRequestSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.looseObject({
        message_id: v.optional(
          v.pipe(v.string(), v.description('ID of a message user reacted to')),
        ),
        score: v.optional(
          v.pipe(
            v.number(),
            v.description('Reaction score. If not specified reaction has score of 1'),
          ),
        ),
        type: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(30)),
          v.description("The type of reaction (e.g. 'like', 'laugh', 'wow')"),
        ),
        user: v.optional(UserObjectRequestSchema),
        user_id: v.optional(
          v.pipe(v.string(), v.description('ID of a user who reacted to a message')),
        ),
      }),
    ),
    v.description('Represents user reaction to a message'),
  ),
  v.metadata({ ref: 'ReactionRequest' }),
)

export type ReactionRequest = v.InferOutput<typeof ReactionRequestSchema>

type MessageRequest1Type = {
  attachments?: v.InferOutput<typeof AttachmentRequestSchema>[] | undefined
  before_message_send_failed?: boolean | undefined
  cid?: string | undefined
  command?: string | undefined
  created_at?: string | undefined
  deleted_at?: string | undefined
  html?: string | undefined
  i18n?: { [key: string]: string } | undefined
  id?: string | undefined
  image_labels?: { [key: string]: string[] } | undefined
  latest_reactions?: v.InferOutput<typeof ReactionRequestSchema>[] | undefined
  mentioned_users?: v.InferOutput<typeof UserObjectRequestSchema>[] | undefined
  mml: string
  own_reactions?: v.InferOutput<typeof ReactionRequestSchema>[] | undefined
  parent_id?: string | undefined
  pin_expires?: string | undefined
  pinned?: boolean | undefined
  pinned_at?: string | undefined
  pinned_by?: v.InferOutput<typeof UserObjectRequestSchema> | undefined
  quoted_message?: MessageRequest1Type | undefined
  quoted_message_id?: string | undefined
  reaction_counts?: { [key: string]: number } | undefined
  reaction_scores?: { [key: string]: number } | undefined
  reply_count?: number | undefined
  shadowed?: boolean | undefined
  show_in_channel?: boolean | undefined
  silent?: boolean | undefined
  text: string
  thread_participants?: v.InferOutput<typeof UserObjectRequestSchema>[] | undefined
  type?: 'regular' | 'ephemeral' | 'error' | 'reply' | 'system' | 'deleted' | undefined
  updated_at?: string | undefined
  user?: v.InferOutput<typeof UserObjectRequestSchema> | undefined
}

export const MessageRequest1Schema: v.GenericSchema<MessageRequest1Type> = v.pipe(
  v.pipe(
    v.looseObject({
      attachments: v.optional(
        v.pipe(v.array(AttachmentRequestSchema), v.description('Array of message attachments')),
      ),
      before_message_send_failed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
          ),
        ),
      ),
      cid: v.optional(
        v.pipe(v.string(), v.description('Channel unique identifier in <type>:<id> format')),
      ),
      command: v.optional(v.pipe(v.string(), v.description('Contains provided slash command'))),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
        ),
      ),
      deleted_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of deletion'),
        ),
      ),
      html: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Contains HTML markup of the message. Can only be set when using server-side API',
          ),
        ),
      ),
      i18n: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Object with translations. Key `language` contains the original language key. Other keys contain translations',
          ),
        ),
      ),
      id: v.optional(
        v.pipe(v.string(), v.description('Message ID is unique string identifier of the message')),
      ),
      image_labels: v.optional(
        v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description('Contains image moderation information'),
        ),
      ),
      latest_reactions: v.optional(
        v.pipe(
          v.array(ReactionRequestSchema),
          v.description('List of 10 latest reactions to this message'),
        ),
      ),
      mentioned_users: v.optional(
        v.pipe(v.array(UserObjectRequestSchema), v.description('List of mentioned users')),
      ),
      mml: v.pipe(
        v.string(),
        v.description(
          'Should be empty if `text` is provided. Can only be set when using server-side API',
        ),
      ),
      own_reactions: v.optional(
        v.pipe(
          v.array(ReactionRequestSchema),
          v.description('List of 10 latest reactions of authenticated user to this message'),
        ),
      ),
      parent_id: v.optional(v.pipe(v.string(), v.description('ID of parent message (thread)'))),
      pin_expires: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when pinned message expires'),
        ),
      ),
      pinned: v.optional(v.pipe(v.boolean(), v.description('Whether message is pinned or not'))),
      pinned_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when message got pinned'),
        ),
      ),
      pinned_by: v.optional(
        v.pipe(UserObjectRequestSchema, v.description('Contains user who pinned the message')),
      ),
      quoted_message: v.optional(
        v.pipe(
          v.lazy(() => MessageRequest1Schema),
          v.description('Contains quoted message'),
        ),
      ),
      quoted_message_id: v.optional(v.string()),
      reaction_counts: v.optional(
        v.pipe(
          v.record(v.string(), v.number()),
          v.description(
            'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
          ),
        ),
      ),
      reaction_scores: v.optional(
        v.pipe(
          v.record(v.string(), v.number()),
          v.description(
            'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
          ),
        ),
      ),
      reply_count: v.optional(
        v.pipe(v.number(), v.description('Number of replies to this message')),
      ),
      shadowed: v.optional(
        v.pipe(v.boolean(), v.description('Whether the message was shadowed or not')),
      ),
      show_in_channel: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether thread reply should be shown in the channel as well'),
        ),
      ),
      silent: v.optional(v.pipe(v.boolean(), v.description('Whether message is silent or not'))),
      text: v.pipe(
        v.string(),
        v.description('Text of the message. Should be empty if `mml` is provided'),
      ),
      thread_participants: v.optional(
        v.pipe(
          v.array(UserObjectRequestSchema),
          v.description('List of users who participate in thread'),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['regular', 'ephemeral', 'error', 'reply', 'system', 'deleted']),
          v.description('Contains type of the message'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of the last update'),
        ),
      ),
      user: v.optional(
        v.pipe(
          UserObjectRequestSchema,
          v.description('Sender of the message. Required when using server-side API'),
        ),
      ),
    }),
    v.description('Represents any chat message'),
  ),
  v.metadata({ ref: 'MessageRequest_1' }),
)

export type MessageRequest1 = v.InferOutput<typeof MessageRequest1Schema>

export const EventRequestSchema = v.pipe(
  v.pipe(
    v.looseObject({
      automoderation: v.optional(
        v.pipe(v.boolean(), v.description('Only applicable to `message.flagged` BaseEvent.')),
      ),
      automoderation_scores: v.optional(
        v.pipe(
          ModerationResponseRequestSchema,
          v.description('Only applicable to `message.flagged` BaseEvent.'),
        ),
      ),
      channel: v.optional(ChannelResponseRequestSchema),
      channel_id: v.optional(v.string()),
      channel_type: v.optional(v.string()),
      cid: v.optional(v.pipe(v.string(), v.description('Channel CID (<type>:<id>)'))),
      connection_id: v.optional(
        v.pipe(v.string(), v.description('Only applicable to `health.check` BaseEvent')),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date/time of creation'),
        ),
      ),
      created_by: v.optional(
        v.pipe(
          UserObjectRequestSchema,
          v.description(
            'User who issued moderation action. Only applicable to moderation-related events',
          ),
        ),
      ),
      me: v.optional(OwnUserRequestSchema),
      member: v.optional(ChannelMemberRequestSchema),
      message: v.optional(MessageRequest1Schema),
      parent_id: v.optional(
        v.pipe(v.string(), v.description('ID of thread. Used in typing events')),
      ),
      reaction: v.optional(ReactionRequestSchema),
      reason: v.optional(
        v.pipe(v.string(), v.description('Ban reason. Only applicable to `user.banned` BaseEvent')),
      ),
      team: v.optional(v.string()),
      type: v.pipe(
        v.string(),
        v.description('Event type. To use custom BaseEvent types see Custom Events documentation'),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
      watcher_count: v.optional(
        v.pipe(v.number(), v.description('Number of watchers who received this BaseEvent')),
      ),
    }),
    v.description('Represents an BaseEvent that happened in Stream Chat'),
  ),
  v.metadata({ ref: 'EventRequest' }),
)

export type EventRequest = v.InferOutput<typeof EventRequestSchema>

export const EventResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      event: v.optional(EventSchema),
    }),
  ),
  v.metadata({ ref: 'EventResponse' }),
)

export type EventResponse = v.InferOutput<typeof EventResponseSchema>

export const ExportChannelsRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        channels: v.pipe(
          v.array(ChannelExportRequestSchema),
          v.description('Export options for channels'),
        ),
        clear_deleted_message_text: v.pipe(
          v.boolean(),
          v.description('Set if deleted message text should be cleared'),
        ),
        export_users: v.boolean(),
        include_truncated_messages: v.pipe(
          v.boolean(),
          v.description('Set if you want to include truncated messages'),
        ),
        version: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'ExportChannelsRequest' }),
)

export type ExportChannelsRequest = v.InferOutput<typeof ExportChannelsRequestSchema>

export const ExportChannelsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      task_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'ExportChannelsResponse' }),
)

export type ExportChannelsResponse = v.InferOutput<typeof ExportChannelsResponseSchema>

export const ExportChannelsResultSchema = v.pipe(
  v.object({
    path: v.optional(v.pipe(v.string(), v.description('S3 path of result'))),
    s3_bucket_name: v.optional(v.pipe(v.string(), v.description('S3 bucket name result'))),
    url: v.pipe(v.string(), v.description('URL of result')),
  }),
  v.metadata({ ref: 'ExportChannelsResult' }),
)

export type ExportChannelsResult = v.InferOutput<typeof ExportChannelsResultSchema>

export const ExportUserResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      messages: v.optional(v.array(MessageSchema)),
      reactions: v.optional(v.array(ReactionSchema)),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'ExportUserResponse' }),
)

export type ExportUserResponse = v.InferOutput<typeof ExportUserResponseSchema>

export const ExportUsersRequestSchema = v.pipe(
  v.nullable(v.object({ user_ids: v.array(v.string()) })),
  v.metadata({ ref: 'ExportUsersRequest' }),
)

export type ExportUsersRequest = v.InferOutput<typeof ExportUsersRequestSchema>

export const ExportUsersResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      task_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'ExportUsersResponse' }),
)

export type ExportUsersResponse = v.InferOutput<typeof ExportUsersResponseSchema>

export const FileDeleteResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'FileDeleteResponse' }),
)

export type FileDeleteResponse = v.InferOutput<typeof FileDeleteResponseSchema>

export const FileUploadConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      allowed_file_extensions: v.array(v.string()),
      allowed_mime_types: v.array(v.string()),
      blocked_file_extensions: v.array(v.string()),
      blocked_mime_types: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'FileUploadConfigRequest' }),
)

export type FileUploadConfigRequest = v.InferOutput<typeof FileUploadConfigRequestSchema>

export const OnlyUserIDRequestSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ ref: 'OnlyUserIDRequest' }),
)

export type OnlyUserIDRequest = v.InferOutput<typeof OnlyUserIDRequestSchema>

export const FileUploadRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        file: v.pipe(v.string(), v.description('file field')),
        user: v.pipe(
          OnlyUserIDRequestSchema,
          v.description('user for the request **server side only**'),
        ),
      }),
    ),
  ),
  v.metadata({ ref: 'FileUploadRequest' }),
)

export type FileUploadRequest = v.InferOutput<typeof FileUploadRequestSchema>

export const FileUploadResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      file: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
          ),
        ),
      ),
      thumb_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
          ),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FileUploadResponse' }),
)

export type FileUploadResponse = v.InferOutput<typeof FileUploadResponseSchema>

export const FirebaseConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      Disabled: v.pipe(v.boolean(), v.metadata({ writeOnly: true })),
      apn_template: v.string(),
      credentials_json: v.string(),
      data_template: v.string(),
      notification_template: v.string(),
      server_key: v.string(),
    }),
  ),
  v.metadata({ ref: 'FirebaseConfigRequest' }),
)

export type FirebaseConfigRequest = v.InferOutput<typeof FirebaseConfigRequestSchema>

export const FlagDetailsSchema = v.pipe(
  v.partial(v.looseObject({ automod: AutomodDetailsSchema })),
  v.metadata({ ref: 'FlagDetails' }),
)

export type FlagDetails = v.InferOutput<typeof FlagDetailsSchema>

export const FlagSchema = v.pipe(
  v.pipe(
    v.object({
      approved_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of the approval'),
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date/time of creation'),
      ),
      created_by_automod: v.boolean(),
      details: v.optional(FlagDetailsSchema),
      rejected_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of the rejection'),
        ),
      ),
      reviewed_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of the review'),
        ),
      ),
      target_message: v.optional(MessageSchema),
      target_message_id: v.optional(v.pipe(v.string(), v.description('ID of flagged message'))),
      target_user: v.optional(v.pipe(UserObjectSchema, v.description('Flagged user'))),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date/time of the last update'),
      ),
      user: v.optional(
        v.pipe(UserObjectSchema, v.description('User who flagged a message or a user')),
      ),
    }),
    v.description('Contains information about flagged user or message'),
  ),
  v.metadata({ ref: 'Flag' }),
)

export type Flag = v.InferOutput<typeof FlagSchema>

export const FlagRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        target_message_id: v.pipe(
          v.string(),
          v.description('ID of the message when reporting a message'),
        ),
        target_user_id: v.pipe(v.string(), v.description('ID of the user when reporting a user')),
        user: UserObjectRequestSchema,
        user_id: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'FlagRequest' }),
)

export type FlagRequest = v.InferOutput<typeof FlagRequestSchema>

export const FlagResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      flag: v.optional(FlagSchema),
    }),
  ),
  v.metadata({ ref: 'FlagResponse' }),
)

export type FlagResponse = v.InferOutput<typeof FlagResponseSchema>

export const GetApplicationResponseSchema = v.pipe(
  v.nullable(
    v.object({
      app: AppSchema,
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetApplicationResponse' }),
)

export type GetApplicationResponse = v.InferOutput<typeof GetApplicationResponseSchema>

export const GetBlockListResponseSchema = v.pipe(
  v.nullable(
    v.object({
      blocklist: v.optional(BlockListSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetBlockListResponse' }),
)

export type GetBlockListResponse = v.InferOutput<typeof GetBlockListResponseSchema>

export const GetCallTokenRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        user: v.pipe(
          UserObjectRequestSchema,
          v.description('**Server-side only**. User object which server acts upon'),
        ),
        user_id: v.pipe(
          v.string(),
          v.description('**Server-side only**. User ID which server acts upon'),
        ),
      }),
    ),
  ),
  v.metadata({ ref: 'GetCallTokenRequest' }),
)

export type GetCallTokenRequest = v.InferOutput<typeof GetCallTokenRequestSchema>

export const GetCallTokenResponseSchema = v.pipe(
  v.nullable(
    v.object({
      agora_app_id: v.optional(v.string()),
      agora_uid: v.optional(v.number()),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      token: v.string(),
    }),
  ),
  v.metadata({ ref: 'GetCallTokenResponse' }),
)

export type GetCallTokenResponse = v.InferOutput<typeof GetCallTokenResponseSchema>

export const GetCommandResponseSchema = v.pipe(
  v.nullable(
    v.object({
      args: v.string(),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      description: v.string(),
      duration: v.string(),
      name: v.string(),
      set: v.string(),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GetCommandResponse' }),
)

export type GetCommandResponse = v.InferOutput<typeof GetCommandResponseSchema>

export const PermissionSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.string(),
      v.description('Action name this permission is for (e.g. SendMessage)'),
    ),
    condition: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'MongoDB style condition which decides whether or not the permission is granted',
        ),
      ),
    ),
    custom: v.pipe(v.boolean(), v.description('Whether this is a custom permission or built-in')),
    description: v.pipe(v.string(), v.description('Description of the permission')),
    id: v.pipe(v.string(), v.description('Unique permission ID')),
    level: v.pipe(
      v.picklist(['app', 'channel']),
      v.description('Level at which permission could be applied (app or channel)'),
    ),
    name: v.pipe(v.string(), v.description('Name of the permission')),
    owner: v.pipe(
      v.boolean(),
      v.description('Whether this permission applies to resource owner or not'),
    ),
    same_team: v.pipe(
      v.boolean(),
      v.description('Whether this permission applies to teammates (multi-tenancy mode only)'),
    ),
    tags: v.pipe(v.array(v.string()), v.description('List of tags of the permission')),
  }),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const GetCustomPermissionResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      permission: PermissionSchema,
    }),
  ),
  v.metadata({ ref: 'GetCustomPermissionResponse' }),
)

export type GetCustomPermissionResponse = v.InferOutput<typeof GetCustomPermissionResponseSchema>

export const GetExportChannelsStatusResponseSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      duration: v.string(),
      error: v.optional(
        v.pipe(ErrorResultSchema, v.description('Contains task error in case of failure')),
      ),
      result: v.optional(
        v.pipe(
          ExportChannelsResultSchema,
          v.description('Contains task result in case of success'),
        ),
      ),
      status: v.string(),
      task_id: v.string(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GetExportChannelsStatusResponse' }),
)

export type GetExportChannelsStatusResponse = v.InferOutput<
  typeof GetExportChannelsStatusResponseSchema
>

export const GetImportResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      import_task: v.optional(ImportTaskSchema),
    }),
  ),
  v.metadata({ ref: 'GetImportResponse' }),
)

export type GetImportResponse = v.InferOutput<typeof GetImportResponseSchema>

export const GetManyMessagesResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      messages: v.pipe(v.array(MessageSchema), v.description('List of messages')),
    }),
  ),
  v.metadata({ ref: 'GetManyMessagesResponse' }),
)

export type GetManyMessagesResponse = v.InferOutput<typeof GetManyMessagesResponseSchema>

export const GetOGResponseSchema = v.pipe(
  v.nullable(
    v.looseObject({
      actions: v.optional(v.array(ActionSchema)),
      asset_url: v.optional(v.pipe(v.string(), v.description('URL of detected video or audio'))),
      author_icon: v.optional(v.string()),
      author_link: v.optional(v.pipe(v.string(), v.description('og:site'))),
      author_name: v.optional(v.pipe(v.string(), v.description('og:site_name'))),
      color: v.optional(v.string()),
      duration: v.string(),
      fallback: v.optional(v.string()),
      fields: v.optional(v.array(FieldSchema)),
      footer: v.optional(v.string()),
      footer_icon: v.optional(v.string()),
      giphy: v.optional(ImagesSchema),
      image_url: v.optional(v.pipe(v.string(), v.description('URL of detected image'))),
      og_scrape_url: v.optional(v.pipe(v.string(), v.description('extracted url from the text'))),
      original_height: v.optional(v.number()),
      original_width: v.optional(v.number()),
      pretext: v.optional(v.string()),
      text: v.optional(v.pipe(v.string(), v.description('og:description'))),
      thumb_url: v.optional(v.pipe(v.string(), v.description('URL of detected thumb image'))),
      title: v.optional(v.pipe(v.string(), v.description('og:title'))),
      title_link: v.optional(v.pipe(v.string(), v.description('og:url'))),
      type: v.optional(
        v.pipe(v.string(), v.description('Attachment type, could be empty, image, audio or video')),
      ),
    }),
  ),
  v.metadata({ ref: 'GetOGResponse' }),
)

export type GetOGResponse = v.InferOutput<typeof GetOGResponseSchema>

export const LimitInfoSchema = v.pipe(
  v.object({
    limit: v.pipe(
      v.number(),
      v.description('The maximum number of calls allowed for the time window'),
    ),
    remaining: v.pipe(
      v.number(),
      v.description('The number of remaining calls in the current window'),
    ),
    reset: v.pipe(v.number(), v.description('The Unix timestamp of the next window')),
  }),
  v.metadata({ ref: 'LimitInfo' }),
)

export type LimitInfo = v.InferOutput<typeof LimitInfoSchema>

export const GetRateLimitsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      android: v.optional(
        v.pipe(
          v.record(v.string(), LimitInfoSchema),
          v.description('Map of endpoint rate limits for the Android platform'),
        ),
      ),
      duration: v.string(),
      ios: v.optional(
        v.pipe(
          v.record(v.string(), LimitInfoSchema),
          v.description('Map of endpoint rate limits for the iOS platform'),
        ),
      ),
      server_side: v.optional(
        v.pipe(
          v.record(v.string(), LimitInfoSchema),
          v.description('Map of endpoint rate limits for the server-side platform'),
        ),
      ),
      web: v.optional(
        v.pipe(
          v.record(v.string(), LimitInfoSchema),
          v.description('Map of endpoint rate limits for the web platform'),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GetRateLimitsResponse' }),
)

export type GetRateLimitsResponse = v.InferOutput<typeof GetRateLimitsResponseSchema>

export const GetReactionsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      reactions: v.pipe(v.array(ReactionSchema), v.description('List of reactions')),
    }),
  ),
  v.metadata({ ref: 'GetReactionsResponse' }),
)

export type GetReactionsResponse = v.InferOutput<typeof GetReactionsResponseSchema>

export const GetRepliesResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      messages: v.pipe(v.array(MessageSchema), v.description('List of messages')),
    }),
  ),
  v.metadata({ ref: 'GetRepliesResponse' }),
)

export type GetRepliesResponse = v.InferOutput<typeof GetRepliesResponseSchema>

export const GetTaskResponseSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      duration: v.string(),
      error: v.optional(v.pipe(ErrorResultSchema, v.description('Error produced by task'))),
      result: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('Result produced by task after completion'),
        ),
      ),
      status: v.pipe(v.string(), v.description('Current status of task')),
      task_id: v.pipe(v.string(), v.description('ID of task')),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GetTaskResponse' }),
)

export type GetTaskResponse = v.InferOutput<typeof GetTaskResponseSchema>

export const GuestRequestSchema = v.pipe(
  v.nullable(v.object({ user: UserObjectRequestSchema })),
  v.metadata({ ref: 'GuestRequest' }),
)

export type GuestRequest = v.InferOutput<typeof GuestRequestSchema>

export const GuestResponseSchema = v.pipe(
  v.nullable(
    v.object({
      access_token: v.pipe(v.string(), v.description('Authentication token to use for guest user')),
      duration: v.string(),
      user: v.optional(v.pipe(UserObjectSchema, v.description('Created user object'))),
    }),
  ),
  v.metadata({ ref: 'GuestResponse' }),
)

export type GuestResponse = v.InferOutput<typeof GuestResponseSchema>

export const HealthCheckEventSchema = v.pipe(
  v.object({
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    me: v.optional(OwnUserSchema),
    type: v.string(),
  }),
  v.metadata({ ref: 'HealthCheckEvent' }),
)

export type HealthCheckEvent = v.InferOutput<typeof HealthCheckEventSchema>

export const HideChannelRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        clear_history: v.pipe(
          v.boolean(),
          v.description('Whether to clear message history of the channel or not'),
        ),
        user: UserObjectRequestSchema,
        user_id: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'HideChannelRequest' }),
)

export type HideChannelRequest = v.InferOutput<typeof HideChannelRequestSchema>

export const HideChannelResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'HideChannelResponse' }),
)

export type HideChannelResponse = v.InferOutput<typeof HideChannelResponseSchema>

export const HuaweiConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      Disabled: v.pipe(v.boolean(), v.metadata({ writeOnly: true })),
      id: v.string(),
      secret: v.string(),
    }),
  ),
  v.metadata({ ref: 'HuaweiConfigRequest' }),
)

export type HuaweiConfigRequest = v.InferOutput<typeof HuaweiConfigRequestSchema>

export const ImageSizeSchema = v.pipe(
  v.object({
    crop: v.pipe(
      v.picklist(['top', 'bottom', 'left', 'right', 'center']),
      v.description('Crop mode'),
    ),
    height: v.pipe(v.number(), v.description('Target image height')),
    resize: v.pipe(v.picklist(['clip', 'crop', 'scale', 'fill']), v.description('Resize method')),
    width: v.pipe(v.number(), v.description('Target image width')),
  }),
  v.metadata({ ref: 'ImageSize' }),
)

export type ImageSize = v.InferOutput<typeof ImageSizeSchema>

export const ImageSizeRequestSchema = v.pipe(
  v.partial(
    v.object({
      crop: v.pipe(
        v.picklist(['top', 'bottom', 'left', 'right', 'center']),
        v.description('Crop mode'),
      ),
      height: v.pipe(v.number(), v.description('Target image height')),
      resize: v.pipe(v.picklist(['clip', 'crop', 'scale', 'fill']), v.description('Resize method')),
      width: v.pipe(v.number(), v.description('Target image width')),
    }),
  ),
  v.metadata({ ref: 'ImageSizeRequest' }),
)

export type ImageSizeRequest = v.InferOutput<typeof ImageSizeRequestSchema>

export const ImageUploadRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        file: v.string(),
        upload_sizes: v.pipe(
          v.array(ImageSizeRequestSchema),
          v.description('field with JSON-encoded array of image size configurations'),
        ),
        user: OnlyUserIDRequestSchema,
      }),
    ),
  ),
  v.metadata({ ref: 'ImageUploadRequest' }),
)

export type ImageUploadRequest = v.InferOutput<typeof ImageUploadRequestSchema>

export const ImageUploadResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      file: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
          ),
        ),
      ),
      thumb_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
          ),
        ),
      ),
      upload_sizes: v.optional(v.array(ImageSizeSchema)),
    }),
  ),
  v.metadata({ ref: 'ImageUploadResponse' }),
)

export type ImageUploadResponse = v.InferOutput<typeof ImageUploadResponseSchema>

export const ListBlockListResponseSchema = v.pipe(
  v.nullable(
    v.object({
      blocklists: v.array(BlockListSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListBlockListResponse' }),
)

export type ListBlockListResponse = v.InferOutput<typeof ListBlockListResponseSchema>

export const ListChannelTypesResponseSchema = v.pipe(
  v.nullable(
    v.object({
      channel_types: v.pipe(
        v.record(v.string(), ChannelTypeConfigSchema),
        v.description('Object with all channel types'),
      ),
      duration: v.string(),
    }),
  ),
  v.metadata({ ref: 'ListChannelTypesResponse' }),
)

export type ListChannelTypesResponse = v.InferOutput<typeof ListChannelTypesResponseSchema>

export const ListCommandsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      commands: v.array(CommandSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'ListCommandsResponse' }),
)

export type ListCommandsResponse = v.InferOutput<typeof ListCommandsResponseSchema>

export const ListDevicesResponseSchema = v.pipe(
  v.nullable(
    v.object({
      devices: v.pipe(v.array(DeviceSchema), v.description('List of devices')),
      duration: v.string(),
    }),
  ),
  v.metadata({ ref: 'ListDevicesResponse' }),
)

export type ListDevicesResponse = v.InferOutput<typeof ListDevicesResponseSchema>

export const ListImportsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      import_tasks: v.array(ImportTaskSchema),
    }),
  ),
  v.metadata({ ref: 'ListImportsResponse' }),
)

export type ListImportsResponse = v.InferOutput<typeof ListImportsResponseSchema>

export const ListPermissionsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      permissions: v.array(PermissionSchema),
    }),
  ),
  v.metadata({ ref: 'ListPermissionsResponse' }),
)

export type ListPermissionsResponse = v.InferOutput<typeof ListPermissionsResponseSchema>

export const ListPushProvidersResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      push_providers: v.array(PushProviderSchema),
    }),
  ),
  v.metadata({ ref: 'ListPushProvidersResponse' }),
)

export type ListPushProvidersResponse = v.InferOutput<typeof ListPushProvidersResponseSchema>

export const ListRolesResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      roles: v.array(RoleSchema),
    }),
  ),
  v.metadata({ ref: 'ListRolesResponse' }),
)

export type ListRolesResponse = v.InferOutput<typeof ListRolesResponseSchema>

export const MarkChannelsReadRequestSchema = v.pipe(
  v.nullable(v.partial(v.object({ user: UserObjectRequestSchema, user_id: v.string() }))),
  v.metadata({ ref: 'MarkChannelsReadRequest' }),
)

export type MarkChannelsReadRequest = v.InferOutput<typeof MarkChannelsReadRequestSchema>

export const MarkReadRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        message_id: v.pipe(
          v.string(),
          v.description('ID of the message that is considered last read by client'),
        ),
        user: UserObjectRequestSchema,
        user_id: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'MarkReadRequest' }),
)

export type MarkReadRequest = v.InferOutput<typeof MarkReadRequestSchema>

export const MarkReadResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      event: v.optional(v.pipe(EventSchema, v.description('Mark read event'))),
    }),
  ),
  v.metadata({ ref: 'MarkReadResponse' }),
)

export type MarkReadResponse = v.InferOutput<typeof MarkReadResponseSchema>

export const MarkUnreadRequestSchema = v.pipe(
  v.nullable(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.description('ID of the message from where the channel is marked unread'),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'MarkUnreadRequest' }),
)

export type MarkUnreadRequest = v.InferOutput<typeof MarkUnreadRequestSchema>

export const MemberAddedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      member: v.optional(ChannelMemberSchema),
      team: v.optional(v.string()),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'MemberAddedEvent' }),
)

export type MemberAddedEvent = v.InferOutput<typeof MemberAddedEventSchema>

export const MemberRemovedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      member: v.optional(ChannelMemberSchema),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'MemberRemovedEvent' }),
)

export type MemberRemovedEvent = v.InferOutput<typeof MemberRemovedEventSchema>

export const MemberUpdatedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      member: v.optional(ChannelMemberSchema),
      team: v.optional(v.string()),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'MemberUpdatedEvent' }),
)

export type MemberUpdatedEvent = v.InferOutput<typeof MemberUpdatedEventSchema>

export const MembersResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      members: v.pipe(v.array(ChannelMemberSchema), v.description('List of found members')),
    }),
  ),
  v.metadata({ ref: 'MembersResponse' }),
)

export type MembersResponse = v.InferOutput<typeof MembersResponseSchema>

export const MessageActionRequestSchema = v.pipe(
  v.nullable(
    v.object({
      ID: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      form_data: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Data to execute command with'),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'MessageActionRequest' }),
)

export type MessageActionRequest = v.InferOutput<typeof MessageActionRequestSchema>

export const MessageDeletedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      hard_delete: v.boolean(),
      message: v.optional(MessageSchema),
      team: v.optional(v.string()),
      thread_participants: v.optional(v.array(UserObjectSchema)),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'MessageDeletedEvent' }),
)

export type MessageDeletedEvent = v.InferOutput<typeof MessageDeletedEventSchema>

export const MessageFlagSchema = v.pipe(
  v.nullable(
    v.object({
      approved_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_by_automod: v.boolean(),
      message: v.optional(MessageSchema),
      moderation_result: v.optional(MessageModerationResultSchema),
      rejected_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      reviewed_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      reviewed_by: v.optional(UserObjectSchema),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'MessageFlag' }),
)

export type MessageFlag = v.InferOutput<typeof MessageFlagSchema>

export const MessageFlaggedEventSchema = v.pipe(
  v.nullable(
    v.object({
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      flag: v.optional(FlagSchema),
      message: v.optional(MessageSchema),
      thread_participants: v.optional(v.array(UserObjectSchema)),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'MessageFlaggedEvent' }),
)

export type MessageFlaggedEvent = v.InferOutput<typeof MessageFlaggedEventSchema>

export const MessageNewEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      message: v.optional(MessageSchema),
      team: v.optional(v.string()),
      thread_participants: v.optional(v.array(UserObjectSchema)),
      type: v.string(),
      user: v.optional(UserObjectSchema),
      watcher_count: v.number(),
    }),
  ),
  v.metadata({ ref: 'MessageNewEvent' }),
)

export type MessageNewEvent = v.InferOutput<typeof MessageNewEventSchema>

export const MessageReadEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      team: v.optional(v.string()),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'MessageReadEvent' }),
)

export type MessageReadEvent = v.InferOutput<typeof MessageReadEventSchema>

export const MessageRequestSchema = v.pipe(
  v.pipe(
    v.looseObject({
      attachments: v.pipe(
        v.array(AttachmentRequestSchema),
        v.description('Array of message attachments'),
      ),
      cid: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description('Channel unique identifier in <type>:<id> format'),
        ),
      ),
      html: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Contains HTML markup of the message. Can only be set when using server-side API',
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Message ID is unique string identifier of the message'),
        ),
      ),
      mentioned_users: v.optional(
        v.pipe(v.array(v.string()), v.description('List of mentioned users')),
      ),
      mml: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Should be empty if `text` is provided. Can only be set when using server-side API',
          ),
        ),
      ),
      parent: v.optional(v.array(v.number())),
      parent_id: v.optional(v.pipe(v.string(), v.description('ID of parent message (thread)'))),
      pin_expires: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when pinned message expires'),
        ),
      ),
      pinned: v.optional(v.pipe(v.boolean(), v.description('Whether message is pinned or not'))),
      pinned_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Date when message got pinned'),
        ),
      ),
      pinned_by: v.optional(
        v.pipe(v.array(v.number()), v.description('Contains user who pinned the message')),
      ),
      quoted_message_id: v.optional(v.string()),
      reaction_scores: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description(
            'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
          ),
        ),
      ),
      show_in_channel: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether thread reply should be shown in the channel as well'),
        ),
      ),
      silent: v.optional(v.pipe(v.boolean(), v.description('Whether message is silent or not'))),
      text: v.optional(
        v.pipe(
          v.string(),
          v.description('Text of the message. Should be empty if `mml` is provided'),
        ),
      ),
      user: v.optional(
        v.pipe(
          UserObjectRequestSchema,
          v.description('Sender of the message. Required when using server-side API'),
        ),
      ),
      user_id: v.optional(v.string()),
    }),
    v.description('Represents any chat message'),
  ),
  v.metadata({ ref: 'MessageRequest' }),
)

export type MessageRequest = v.InferOutput<typeof MessageRequestSchema>

export const MessageResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      message: v.optional(MessageSchema),
    }),
  ),
  v.metadata({ ref: 'MessageResponse' }),
)

export type MessageResponse = v.InferOutput<typeof MessageResponseSchema>

export const MessageUnblockedEventSchema = v.pipe(
  v.object({
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    message: v.optional(MessageSchema),
    thread_participants: v.optional(v.array(UserObjectSchema)),
    type: v.string(),
    user: v.optional(UserObjectSchema),
  }),
  v.metadata({ ref: 'MessageUnblockedEvent' }),
)

export type MessageUnblockedEvent = v.InferOutput<typeof MessageUnblockedEventSchema>

export const MessageUpdatedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      message: v.optional(MessageSchema),
      team: v.optional(v.string()),
      thread_participants: v.optional(v.array(UserObjectSchema)),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'MessageUpdatedEvent' }),
)

export type MessageUpdatedEvent = v.InferOutput<typeof MessageUpdatedEventSchema>

export const MessageWithPendingMetadataResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      message: v.optional(MessageSchema),
      pending_message_metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Metadata attached to a message while it is pending'),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MessageWithPendingMetadataResponse' }),
)

export type MessageWithPendingMetadataResponse = v.InferOutput<
  typeof MessageWithPendingMetadataResponseSchema
>

export const MuteChannelRequestSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.looseObject({
        channel_cids: v.pipe(
          v.array(v.string()),
          v.description('Channel CIDs to mute (if multiple channels)'),
        ),
        expiration: v.optional(
          v.pipe(v.number(), v.description('Duration of mute in milliseconds')),
        ),
        user: v.optional(UserObjectRequestSchema),
        user_id: v.optional(v.string()),
      }),
      v.check((input) => ['channel_cid'].every((key) => key in input)),
    ),
  ),
  v.metadata({ ref: 'MuteChannelRequest' }),
)

export type MuteChannelRequest = v.InferOutput<typeof MuteChannelRequestSchema>

export const MuteChannelResponseSchema = v.pipe(
  v.nullable(
    v.object({
      channel_mute: v.optional(
        v.pipe(
          ChannelMuteSchema,
          v.description('Object with channel mute (if one channel was muted)'),
        ),
      ),
      channel_mutes: v.optional(
        v.pipe(
          v.array(ChannelMuteSchema),
          v.description('Object with mutes (if multiple channels were muted)'),
        ),
      ),
      duration: v.string(),
      own_user: v.optional(
        v.pipe(OwnUserSchema, v.description('Authorized user object with fresh mutes information')),
      ),
    }),
  ),
  v.metadata({ ref: 'MuteChannelResponse' }),
)

export type MuteChannelResponse = v.InferOutput<typeof MuteChannelResponseSchema>

export const MuteUserRequestSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.looseObject({
        target_ids: v.pipe(
          v.array(v.string()),
          v.description('User IDs to mute (if multiple users)'),
        ),
        timeout: v.optional(
          v.pipe(v.pipe(v.number(), v.minValue(0)), v.description('Duration of mute in minutes')),
        ),
        user: v.optional(UserObjectRequestSchema),
        user_id: v.optional(v.string()),
      }),
      v.check((input) => ['target_id'].every((key) => key in input)),
    ),
  ),
  v.metadata({ ref: 'MuteUserRequest' }),
)

export type MuteUserRequest = v.InferOutput<typeof MuteUserRequestSchema>

export const MuteUserResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      mute: v.optional(
        v.pipe(UserMuteSchema, v.description('Object with user mute (if one user was muted)')),
      ),
      mutes: v.optional(
        v.pipe(
          v.array(UserMuteSchema),
          v.description('Object with mutes (if multiple users were muted)'),
        ),
      ),
      own_user: v.optional(
        v.pipe(OwnUserSchema, v.description('Authorized user object with fresh mutes information')),
      ),
    }),
  ),
  v.metadata({ ref: 'MuteUserResponse' }),
)

export type MuteUserResponse = v.InferOutput<typeof MuteUserResponseSchema>

export const NotificationAddedToChannelEventSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    member: v.optional(ChannelMemberSchema),
    type: v.string(),
  }),
  v.metadata({ ref: 'NotificationAddedToChannelEvent' }),
)

export type NotificationAddedToChannelEvent = v.InferOutput<
  typeof NotificationAddedToChannelEventSchema
>

export const NotificationChannelDeletedEventSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    team: v.optional(v.string()),
    type: v.string(),
  }),
  v.metadata({ ref: 'NotificationChannelDeletedEvent' }),
)

export type NotificationChannelDeletedEvent = v.InferOutput<
  typeof NotificationChannelDeletedEventSchema
>

export const NotificationChannelMutesUpdatedEventSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    me: OwnUserSchema,
    type: v.string(),
  }),
  v.metadata({ ref: 'NotificationChannelMutesUpdatedEvent' }),
)

export type NotificationChannelMutesUpdatedEvent = v.InferOutput<
  typeof NotificationChannelMutesUpdatedEventSchema
>

export const NotificationChannelTruncatedEventSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: v.string(),
  }),
  v.metadata({ ref: 'NotificationChannelTruncatedEvent' }),
)

export type NotificationChannelTruncatedEvent = v.InferOutput<
  typeof NotificationChannelTruncatedEventSchema
>

export const NotificationInviteAcceptedEventSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    member: v.optional(ChannelMemberSchema),
    type: v.string(),
    user: v.optional(UserObjectSchema),
  }),
  v.metadata({ ref: 'NotificationInviteAcceptedEvent' }),
)

export type NotificationInviteAcceptedEvent = v.InferOutput<
  typeof NotificationInviteAcceptedEventSchema
>

export const NotificationInviteRejectedEventSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    member: v.optional(ChannelMemberSchema),
    type: v.string(),
    user: v.optional(UserObjectSchema),
  }),
  v.metadata({ ref: 'NotificationInviteRejectedEvent' }),
)

export type NotificationInviteRejectedEvent = v.InferOutput<
  typeof NotificationInviteRejectedEventSchema
>

export const NotificationInvitedEventSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    member: v.optional(ChannelMemberSchema),
    type: v.string(),
    user: v.optional(UserObjectSchema),
  }),
  v.metadata({ ref: 'NotificationInvitedEvent' }),
)

export type NotificationInvitedEvent = v.InferOutput<typeof NotificationInvitedEventSchema>

export const NotificationMarkReadEventSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    team: v.optional(v.string()),
    total_unread_count: v.number(),
    type: v.string(),
    unread_channels: v.number(),
    unread_count: v.number(),
    user: v.optional(UserObjectSchema),
  }),
  v.metadata({ ref: 'NotificationMarkReadEvent' }),
)

export type NotificationMarkReadEvent = v.InferOutput<typeof NotificationMarkReadEventSchema>

export const NotificationMarkUnreadEventSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    team: v.optional(v.string()),
    total_unread_count: v.number(),
    type: v.string(),
    unread_channels: v.number(),
    unread_count: v.number(),
    user: v.optional(UserObjectSchema),
  }),
  v.metadata({ ref: 'NotificationMarkUnreadEvent' }),
)

export type NotificationMarkUnreadEvent = v.InferOutput<typeof NotificationMarkUnreadEventSchema>

export const NotificationMutesUpdatedEventSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    me: OwnUserSchema,
    type: v.string(),
  }),
  v.metadata({ ref: 'NotificationMutesUpdatedEvent' }),
)

export type NotificationMutesUpdatedEvent = v.InferOutput<
  typeof NotificationMutesUpdatedEventSchema
>

export const NotificationNewMessageEventSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    message: MessageSchema,
    team: v.optional(v.string()),
    type: v.string(),
  }),
  v.metadata({ ref: 'NotificationNewMessageEvent' }),
)

export type NotificationNewMessageEvent = v.InferOutput<typeof NotificationNewMessageEventSchema>

export const NotificationRemovedFromChannelEventSchema = v.pipe(
  v.object({
    channel: v.optional(ChannelResponseSchema),
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    member: v.optional(ChannelMemberSchema),
    type: v.string(),
    user: v.optional(UserObjectSchema),
  }),
  v.metadata({ ref: 'NotificationRemovedFromChannelEvent' }),
)

export type NotificationRemovedFromChannelEvent = v.InferOutput<
  typeof NotificationRemovedFromChannelEventSchema
>

export const PushConfigRequestSchema = v.pipe(
  v.partial(v.object({ offline_only: v.boolean(), version: v.picklist(['v1', 'v2']) })),
  v.metadata({ ref: 'PushConfigRequest' }),
)

export type PushConfigRequest = v.InferOutput<typeof PushConfigRequestSchema>

export const PushProviderRequestSchema = v.pipe(
  v.object({
    apn_auth_key: v.optional(v.string()),
    apn_auth_type: v.optional(v.string()),
    apn_development: v.optional(v.boolean()),
    apn_host: v.optional(v.string()),
    apn_key_id: v.optional(v.string()),
    apn_notification_template: v.optional(v.string()),
    apn_p12_cert: v.optional(v.string()),
    apn_team_id: v.optional(v.string()),
    apn_topic: v.optional(v.string()),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    disabled_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    disabled_reason: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    firebase_apn_template: v.optional(v.string()),
    firebase_credentials: v.optional(v.string()),
    firebase_data_template: v.optional(v.string()),
    firebase_notification_template: v.optional(v.string()),
    firebase_server_key: v.optional(v.string()),
    huawei_app_id: v.optional(v.string()),
    huawei_app_secret: v.optional(v.string()),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
    type: v.optional(v.number()),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    xiaomi_app_secret: v.optional(v.string()),
    xiaomi_package_name: v.optional(v.string()),
  }),
  v.metadata({ ref: 'PushProviderRequest' }),
)

export type PushProviderRequest = v.InferOutput<typeof PushProviderRequestSchema>

export const SortParamSchema = v.pipe(
  v.nullable(v.partial(v.object({ direction: v.number(), field: v.string() }))),
  v.metadata({ ref: 'SortParam' }),
)

export type SortParam = v.InferOutput<typeof SortParamSchema>

export const QueryBannedUsersRequestSchema = v.pipe(
  v.object({
    created_at_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at_after_or_equal: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at_before_or_equal: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    filter_conditions: v.record(v.string(), v.any()),
    limit: v.optional(v.pipe(v.number(), v.maxValue(300))),
    offset: v.optional(v.pipe(v.number(), v.maxValue(10000))),
    sort: v.optional(v.array(SortParamSchema)),
    user: v.optional(
      v.pipe(
        UserObjectSchema,
        v.description('**Server-side only**. User object which server acts upon'),
      ),
    ),
    user_id: v.optional(
      v.pipe(v.string(), v.description('**Server-side only**. User ID which server acts upon')),
    ),
  }),
  v.metadata({ ref: 'QueryBannedUsersRequest' }),
)

export type QueryBannedUsersRequest = v.InferOutput<typeof QueryBannedUsersRequestSchema>

export const QueryBannedUsersResponseSchema = v.pipe(
  v.nullable(
    v.object({
      bans: v.array(BanResponseSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'QueryBannedUsersResponse' }),
)

export type QueryBannedUsersResponse = v.InferOutput<typeof QueryBannedUsersResponseSchema>

export const QueryCampaignsRequestSchema = v.pipe(
  v.object({
    filter_conditions: v.record(v.string(), v.any()),
    limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(20))),
    sort: v.optional(CampaignSortSchema),
  }),
  v.metadata({ ref: 'QueryCampaignsRequest' }),
)

export type QueryCampaignsRequest = v.InferOutput<typeof QueryCampaignsRequestSchema>

export const QueryCampaignsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      campaigns: v.array(CampaignSchema),
      channels: v.record(v.string(), ChannelSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      segments: v.record(v.string(), SegmentSchema),
      users: v.record(v.string(), UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'QueryCampaignsResponse' }),
)

export type QueryCampaignsResponse = v.InferOutput<typeof QueryCampaignsResponseSchema>

export const SortParamRequestSchema = v.pipe(
  v.nullable(v.partial(v.object({ direction: v.number(), field: v.string() }))),
  v.metadata({ ref: 'SortParamRequest' }),
)

export type SortParamRequest = v.InferOutput<typeof SortParamRequestSchema>

export const QueryChannelsRequestSchema = v.pipe(
  v.nullable(
    v.object({
      client_id: v.optional(v.string()),
      connection_id: v.optional(v.string()),
      filter_conditions: v.optional(v.record(v.string(), v.any())),
      limit: v.optional(v.pipe(v.number(), v.description('Number of channels to limit'))),
      member_limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description('Number of members to limit'),
        ),
      ),
      message_limit: v.optional(
        v.pipe(v.pipe(v.number(), v.minValue(0)), v.description('Number of messages to limit')),
      ),
      offset: v.optional(v.pipe(v.number(), v.description('Channel pagination offset'))),
      presence: v.optional(v.boolean()),
      sort: v.pipe(v.array(SortParamRequestSchema), v.description('List of sort parameters')),
      state: v.optional(
        v.pipe(v.boolean(), v.description('Whether to update channel state or not')),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
      watch: v.optional(
        v.pipe(v.boolean(), v.description('Whether to start watching found channels or not')),
      ),
    }),
  ),
  v.metadata({ ref: 'QueryChannelsRequest' }),
)

export type QueryChannelsRequest = v.InferOutput<typeof QueryChannelsRequestSchema>

export const QueryMembersRequestSchema = v.pipe(
  v.object({
    created_at_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at_after_or_equal: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at_before_or_equal: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    filter_conditions: v.pipe(
      v.record(v.string(), v.any()),
      v.description('Filter to apply to members'),
    ),
    id: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Channel ID to interact with')),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(300)),
        v.description('Number of records to return'),
      ),
    ),
    members: v.optional(
      v.pipe(
        v.array(ChannelMemberSchema),
        v.description('List of members to search in distinct channels'),
      ),
    ),
    offset: v.optional(
      v.pipe(v.pipe(v.number(), v.maxValue(10000)), v.description('Number of records to offset')),
    ),
    sort: v.optional(v.pipe(v.array(SortParamSchema), v.description('Array of sort parameters'))),
    type: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description('Channel type to interact with'),
    ),
    user: v.optional(UserObjectSchema),
    user_id: v.optional(v.string()),
    user_id_gt: v.optional(v.string()),
    user_id_gte: v.optional(v.string()),
    user_id_lt: v.optional(v.string()),
    user_id_lte: v.optional(v.string()),
  }),
  v.metadata({ ref: 'QueryMembersRequest' }),
)

export type QueryMembersRequest = v.InferOutput<typeof QueryMembersRequestSchema>

export const QueryMessageFlagsRequestSchema = v.pipe(
  v.partial(
    v.object({
      filter_conditions: v.record(v.string(), v.any()),
      limit: v.pipe(v.number(), v.minValue(0), v.maxValue(300)),
      offset: v.pipe(v.number(), v.maxValue(10000)),
      user: v.pipe(
        UserObjectSchema,
        v.description('**Server-side only**. User object which server acts upon'),
      ),
      user_id: v.pipe(
        v.string(),
        v.description('**Server-side only**. User ID which server acts upon'),
      ),
    }),
  ),
  v.metadata({ ref: 'QueryMessageFlagsRequest' }),
)

export type QueryMessageFlagsRequest = v.InferOutput<typeof QueryMessageFlagsRequestSchema>

export const QueryMessageFlagsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      flags: v.array(MessageFlagSchema),
    }),
  ),
  v.metadata({ ref: 'QueryMessageFlagsResponse' }),
)

export type QueryMessageFlagsResponse = v.InferOutput<typeof QueryMessageFlagsResponseSchema>

export const QueryRecipientsRequestSchema = v.pipe(
  v.object({
    filter_conditions: v.record(v.string(), v.any()),
    limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(20))),
    sort: v.optional(CampaignSortSchema),
  }),
  v.metadata({ ref: 'QueryRecipientsRequest' }),
)

export type QueryRecipientsRequest = v.InferOutput<typeof QueryRecipientsRequestSchema>

export const RecipientSchema = v.pipe(
  v.nullable(
    v.object({
      campaign_id: v.string(),
      channel_cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      details: v.string(),
      message_id: v.string(),
      receiver_id: v.string(),
      status: v.string(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Recipient' }),
)

export type Recipient = v.InferOutput<typeof RecipientSchema>

export const QueryRecipientsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      campaigns: v.record(v.string(), CampaignSchema),
      channels: v.record(v.string(), ChannelSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      recipients: v.array(RecipientSchema),
      segments: v.record(v.string(), SegmentSchema),
      users: v.record(v.string(), UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'QueryRecipientsResponse' }),
)

export type QueryRecipientsResponse = v.InferOutput<typeof QueryRecipientsResponseSchema>

export const QuerySegmentsRequestSchema = v.pipe(
  v.object({
    filter_conditions: v.record(v.string(), v.any()),
    limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(20))),
    sort: v.optional(CampaignSortSchema),
  }),
  v.metadata({ ref: 'QuerySegmentsRequest' }),
)

export type QuerySegmentsRequest = v.InferOutput<typeof QuerySegmentsRequestSchema>

export const QuerySegmentsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      segments: v.array(SegmentSchema),
    }),
  ),
  v.metadata({ ref: 'QuerySegmentsResponse' }),
)

export type QuerySegmentsResponse = v.InferOutput<typeof QuerySegmentsResponseSchema>

export const QueryUsersRequestSchema = v.pipe(
  v.object({
    client_id: v.optional(v.string()),
    connection_id: v.optional(v.string()),
    filter_conditions: v.pipe(v.record(v.string(), v.any()), v.description('User filters')),
    id_gt: v.optional(v.string()),
    id_gte: v.optional(v.string()),
    id_lt: v.optional(v.string()),
    id_lte: v.optional(v.string()),
    limit: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
    offset: v.optional(v.pipe(v.number(), v.maxValue(1000))),
    presence: v.optional(v.pipe(v.boolean(), v.description('Request user presence status'))),
    sort: v.pipe(v.array(SortParamSchema), v.description('Array of sort parameters')),
    user: v.optional(UserObjectSchema),
    user_id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'QueryUsersRequest' }),
)

export type QueryUsersRequest = v.InferOutput<typeof QueryUsersRequestSchema>

export const ReactionDeletedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      message: v.optional(MessageSchema),
      reaction: v.optional(ReactionSchema),
      team: v.optional(v.string()),
      thread_participants: v.optional(v.array(UserObjectSchema)),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'ReactionDeletedEvent' }),
)

export type ReactionDeletedEvent = v.InferOutput<typeof ReactionDeletedEventSchema>

export const ReactionNewEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      message: v.optional(MessageSchema),
      reaction: v.optional(ReactionSchema),
      team: v.optional(v.string()),
      thread_participants: v.optional(v.array(UserObjectSchema)),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'ReactionNewEvent' }),
)

export type ReactionNewEvent = v.InferOutput<typeof ReactionNewEventSchema>

export const ReactionRemovalResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      message: v.optional(MessageSchema),
      reaction: v.optional(ReactionSchema),
    }),
  ),
  v.metadata({ ref: 'ReactionRemovalResponse' }),
)

export type ReactionRemovalResponse = v.InferOutput<typeof ReactionRemovalResponseSchema>

export const ReactionResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      message: v.optional(MessageSchema),
      reaction: v.optional(ReactionSchema),
    }),
  ),
  v.metadata({ ref: 'ReactionResponse' }),
)

export type ReactionResponse = v.InferOutput<typeof ReactionResponseSchema>

export const ReactionUpdatedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      message: MessageSchema,
      reaction: ReactionSchema,
      team: v.optional(v.string()),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'ReactionUpdatedEvent' }),
)

export type ReactionUpdatedEvent = v.InferOutput<typeof ReactionUpdatedEventSchema>

export const ReactivateUserRequestSchema = v.pipe(
  v.nullable(
    v.object({
      created_by_id: v.optional(
        v.pipe(v.string(), v.description("ID of the user who's reactivating the user")),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('Set this field to put new name for the user')),
      ),
      restore_messages: v.optional(
        v.pipe(v.boolean(), v.description('Restore previously deleted messages')),
      ),
      user_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'ReactivateUserRequest' }),
)

export type ReactivateUserRequest = v.InferOutput<typeof ReactivateUserRequestSchema>

export const ReactivateUserResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'ReactivateUserResponse' }),
)

export type ReactivateUserResponse = v.InferOutput<typeof ReactivateUserResponseSchema>

export const ReactivateUsersRequestSchema = v.pipe(
  v.nullable(
    v.object({
      created_by_id: v.optional(
        v.pipe(v.string(), v.description("ID of the user who's reactivating the users")),
      ),
      restore_messages: v.optional(
        v.pipe(v.boolean(), v.description('Restore previously deleted messages')),
      ),
      user_ids: v.pipe(v.array(v.string()), v.description('User IDs to reactivate')),
    }),
  ),
  v.metadata({ ref: 'ReactivateUsersRequest' }),
)

export type ReactivateUsersRequest = v.InferOutput<typeof ReactivateUsersRequestSchema>

export const ReactivateUsersResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      task_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'ReactivateUsersResponse' }),
)

export type ReactivateUsersResponse = v.InferOutput<typeof ReactivateUsersResponseSchema>

export const ResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'Response' }),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const RestoreUsersRequestSchema = v.pipe(
  v.nullable(v.object({ user_ids: v.array(v.string()) })),
  v.metadata({ ref: 'RestoreUsersRequest' }),
)

export type RestoreUsersRequest = v.InferOutput<typeof RestoreUsersRequestSchema>

export const ResumeCampaignRequestSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ResumeCampaignRequest' }),
)

export type ResumeCampaignRequest = v.InferOutput<typeof ResumeCampaignRequestSchema>

export const ResumeCampaignResponseSchema = v.pipe(
  v.nullable(
    v.object({
      campaign: v.optional(CampaignSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'ResumeCampaignResponse' }),
)

export type ResumeCampaignResponse = v.InferOutput<typeof ResumeCampaignResponseSchema>

export const ScheduleCampaignRequestSchema = v.pipe(
  v.nullable(v.partial(v.object({ scheduled_for: v.pipe(v.number(), v.minValue(0)) }))),
  v.metadata({ ref: 'ScheduleCampaignRequest' }),
)

export type ScheduleCampaignRequest = v.InferOutput<typeof ScheduleCampaignRequestSchema>

export const ScheduleCampaignResponseSchema = v.pipe(
  v.nullable(
    v.object({
      campaign: v.optional(CampaignSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'ScheduleCampaignResponse' }),
)

export type ScheduleCampaignResponse = v.InferOutput<typeof ScheduleCampaignResponseSchema>

export const SearchRequestSchema = v.pipe(
  v.object({
    filter_conditions: v.pipe(
      v.record(v.string(), v.any()),
      v.description('Channel filter conditions'),
    ),
    limit: v.optional(v.pipe(v.number(), v.description('Number of messages to return'))),
    message_filter_conditions: v.optional(
      v.pipe(v.record(v.string(), v.any()), v.description('Message filter conditions')),
    ),
    next: v.optional(
      v.pipe(
        v.string(),
        v.description('Pagination parameter. Cannot be used with non-zero offset.'),
      ),
    ),
    offset: v.optional(
      v.pipe(v.number(), v.description('Pagination offset. Cannot be used with sort or next.')),
    ),
    query: v.optional(v.pipe(v.string(), v.description('Search phrase'))),
    sort: v.optional(
      v.pipe(
        v.array(SortParamSchema),
        v.description('Sort parameters. Cannot be used with non-zero offset'),
      ),
    ),
  }),
  v.metadata({ ref: 'SearchRequest' }),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const SearchResultMessageSchema = v.pipe(
  v.looseObject({
    attachments: v.array(AttachmentSchema),
    before_message_send_failed: v.optional(v.boolean()),
    channel: v.optional(v.pipe(ChannelResponseSchema, v.description('Channel object'))),
    cid: v.string(),
    command: v.optional(v.string()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    html: v.string(),
    i18n: v.optional(v.record(v.string(), v.string())),
    id: v.string(),
    image_labels: v.optional(v.record(v.string(), v.array(v.string()))),
    latest_reactions: v.array(ReactionSchema),
    mentioned_users: v.array(UserObjectSchema),
    mml: v.optional(v.string()),
    own_reactions: v.array(ReactionSchema),
    parent_id: v.optional(v.string()),
    pin_expires: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pinned: v.boolean(),
    pinned_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pinned_by: v.optional(UserObjectSchema),
    quoted_message: v.optional(MessageSchema),
    quoted_message_id: v.optional(v.string()),
    reaction_counts: v.record(v.string(), v.number()),
    reaction_scores: v.record(v.string(), v.number()),
    reply_count: v.number(),
    shadowed: v.boolean(),
    show_in_channel: v.optional(v.boolean()),
    silent: v.boolean(),
    text: v.string(),
    thread_participants: v.optional(v.array(UserObjectSchema)),
    type: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.optional(UserObjectSchema),
  }),
  v.metadata({ ref: 'SearchResultMessage' }),
)

export type SearchResultMessage = v.InferOutput<typeof SearchResultMessageSchema>

export const SearchResultSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({ message: v.pipe(SearchResultMessageSchema, v.description('Found message')) }),
    ),
  ),
  v.metadata({ ref: 'SearchResult' }),
)

export type SearchResult = v.InferOutput<typeof SearchResultSchema>

export const SearchWarningSchema = v.pipe(
  v.object({
    channel_search_cids: v.optional(
      v.pipe(v.array(v.string()), v.description('Channel CIDs for the searched channels')),
    ),
    channel_search_count: v.optional(
      v.pipe(v.number(), v.description('Number of channels searched')),
    ),
    warning_code: v.pipe(v.number(), v.description('Code corresponding to the warning')),
    warning_description: v.pipe(v.string(), v.description('Description of the warning')),
  }),
  v.metadata({ ref: 'SearchWarning' }),
)

export type SearchWarning = v.InferOutput<typeof SearchWarningSchema>

export const SearchResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      next: v.optional(
        v.pipe(
          v.string(),
          v.description('Value to pass to the next search query in order to paginate'),
        ),
      ),
      previous: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value that points to the previous page. Pass as the next value in a search query to paginate backwards',
          ),
        ),
      ),
      results: v.pipe(v.array(SearchResultSchema), v.description('Search results')),
      results_warning: v.optional(
        v.pipe(SearchWarningSchema, v.description('Warning about the search results')),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchResponse' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const SegmentUpdateableFieldsRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.maxCodePoints(256)),
      filter: v.record(v.string(), v.any()),
      name: v.pipe(v.string(), v.maxCodePoints(128)),
      type: v.picklist(['user', 'channel']),
    }),
  ),
  v.metadata({ ref: 'SegmentUpdateableFieldsRequest' }),
)

export type SegmentUpdateableFieldsRequest = v.InferOutput<
  typeof SegmentUpdateableFieldsRequestSchema
>

export const SendEventRequestSchema = v.pipe(
  v.nullable(v.object({ event: EventRequestSchema })),
  v.metadata({ ref: 'SendEventRequest' }),
)

export type SendEventRequest = v.InferOutput<typeof SendEventRequestSchema>

export const SendMessageRequestSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.object({
        force_moderation: v.optional(
          v.pipe(v.boolean(), v.description('Enable moderation on server-side requests')),
        ),
        is_pending_message: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Make the message a pending message. This message will not be viewable to others until it is committed.',
            ),
          ),
        ),
        message: MessageRequestSchema,
        pending_message_metadata: v.optional(v.record(v.string(), v.string())),
        skip_enrich_url: v.optional(
          v.pipe(v.boolean(), v.description('Do not try to enrich the links within message')),
        ),
        skip_push: v.optional(
          v.pipe(v.boolean(), v.description('Disables all push notifications for this message')),
        ),
      }),
    ),
    v.description('Contains all information needed to send new message'),
  ),
  v.metadata({ ref: 'SendMessageRequest' }),
)

export type SendMessageRequest = v.InferOutput<typeof SendMessageRequestSchema>

export const SendReactionRequestSchema = v.pipe(
  v.nullable(
    v.object({
      ID: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      enforce_unique: v.optional(
        v.pipe(v.boolean(), v.description('Whether to replace all existing user reactions')),
      ),
      reaction: ReactionRequestSchema,
      skip_push: v.optional(
        v.pipe(v.boolean(), v.description('Skips any mobile push notifications')),
      ),
    }),
  ),
  v.metadata({ ref: 'SendReactionRequest' }),
)

export type SendReactionRequest = v.InferOutput<typeof SendReactionRequestSchema>

export const UserCustomEventRequestSchema = v.pipe(
  v.looseObject({
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    type: v.string(),
  }),
  v.metadata({ ref: 'UserCustomEventRequest' }),
)

export type UserCustomEventRequest = v.InferOutput<typeof UserCustomEventRequestSchema>

export const SendUserCustomEventRequestSchema = v.pipe(
  v.nullable(v.object({ event: UserCustomEventRequestSchema })),
  v.metadata({ ref: 'SendUserCustomEventRequest' }),
)

export type SendUserCustomEventRequest = v.InferOutput<typeof SendUserCustomEventRequestSchema>

export const ShowChannelRequestSchema = v.pipe(
  v.nullable(v.partial(v.object({ user: UserObjectRequestSchema, user_id: v.string() }))),
  v.metadata({ ref: 'ShowChannelRequest' }),
)

export type ShowChannelRequest = v.InferOutput<typeof ShowChannelRequestSchema>

export const ShowChannelResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'ShowChannelResponse' }),
)

export type ShowChannelResponse = v.InferOutput<typeof ShowChannelResponseSchema>

export const StopCampaignRequestSchema = v.pipe(
  v.nullable(v.object({})),
  v.metadata({ ref: 'StopCampaignRequest' }),
)

export type StopCampaignRequest = v.InferOutput<typeof StopCampaignRequestSchema>

export const StopCampaignResponseSchema = v.pipe(
  v.nullable(
    v.object({
      campaign: v.optional(CampaignSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'StopCampaignResponse' }),
)

export type StopCampaignResponse = v.InferOutput<typeof StopCampaignResponseSchema>

export const StopWatchingResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'StopWatchingResponse' }),
)

export type StopWatchingResponse = v.InferOutput<typeof StopWatchingResponseSchema>

export const SyncRequestSchema = v.pipe(
  v.nullable(
    v.object({
      channel_cids: v.optional(
        v.pipe(v.array(v.string()), v.description('List of channel CIDs to sync')),
      ),
      client_id: v.optional(v.string()),
      connection_id: v.optional(v.string()),
      last_sync_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date from which synchronization should happen'),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
      watch: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to true this will start watching requested and newly added channels that user has access to. If error occurred with this option enabled and it is not an input error - channels will still be watched.',
          ),
        ),
      ),
      with_inaccessible_cids: v.optional(
        v.pipe(
          v.boolean(),
          v.description("If set to true this will add 'inaccessible_cids' to response type"),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SyncRequest' }),
)

export type SyncRequest = v.InferOutput<typeof SyncRequestSchema>

export const SyncResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      events: v.pipe(v.array(EventSchema), v.description('List of events')),
      inaccessible_cids: v.optional(
        v.pipe(v.array(v.string()), v.description("List of CIDs that user can't access")),
      ),
    }),
  ),
  v.metadata({ ref: 'SyncResponse' }),
)

export type SyncResponse = v.InferOutput<typeof SyncResponseSchema>

export const TestCampaignRequestSchema = v.pipe(
  v.nullable(v.object({ users: v.array(v.string()) })),
  v.metadata({ ref: 'TestCampaignRequest' }),
)

export type TestCampaignRequest = v.InferOutput<typeof TestCampaignRequestSchema>

export const TestCampaignResponseSchema = v.pipe(
  v.nullable(
    v.object({
      details: v.optional(v.string()),
      duration: v.string(),
      results: v.optional(
        v.pipe(v.record(v.string(), v.string()), v.description('Result of the test per user')),
      ),
      status: v.string(),
    }),
  ),
  v.metadata({ ref: 'TestCampaignResponse' }),
)

export type TestCampaignResponse = v.InferOutput<typeof TestCampaignResponseSchema>

export const TranslateMessageRequestSchema = v.pipe(
  v.nullable(
    v.object({
      language: v.pipe(
        v.picklist([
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
        ]),
        v.description('Language to translate message to'),
      ),
    }),
  ),
  v.metadata({ ref: 'TranslateMessageRequest' }),
)

export type TranslateMessageRequest = v.InferOutput<typeof TranslateMessageRequestSchema>

export const TruncateChannelRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        hard_delete: v.pipe(
          v.boolean(),
          v.description('Permanently delete channel data (messages, reactions, etc.)'),
        ),
        message: MessageRequestSchema,
        skip_push: v.pipe(
          v.boolean(),
          v.description('When `message` is set disables all push notifications for it'),
        ),
        truncated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Truncate channel data up to `truncated_at`. The system message (if provided) creation time is always greater than `truncated_at`',
          ),
        ),
        user: UserObjectRequestSchema,
        user_id: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'TruncateChannelRequest' }),
)

export type TruncateChannelRequest = v.InferOutput<typeof TruncateChannelRequestSchema>

export const TruncateChannelResponseSchema = v.pipe(
  v.nullable(
    v.object({
      channel: v.optional(ChannelResponseSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      message: v.optional(MessageSchema),
    }),
  ),
  v.metadata({ ref: 'TruncateChannelResponse' }),
)

export type TruncateChannelResponse = v.InferOutput<typeof TruncateChannelResponseSchema>

export const TypingStartEventSchema = v.pipe(
  v.object({
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    parent_id: v.optional(v.string()),
    type: v.string(),
    user: v.optional(UserObjectSchema),
  }),
  v.metadata({ ref: 'TypingStartEvent' }),
)

export type TypingStartEvent = v.InferOutput<typeof TypingStartEventSchema>

export const TypingStopEventSchema = v.pipe(
  v.object({
    channel_id: v.string(),
    channel_type: v.string(),
    cid: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    parent_id: v.optional(v.string()),
    type: v.string(),
    user: v.optional(UserObjectSchema),
  }),
  v.metadata({ ref: 'TypingStopEvent' }),
)

export type TypingStopEvent = v.InferOutput<typeof TypingStopEventSchema>

export const UnmuteChannelRequestSchema = v.pipe(
  v.nullable(
    v.object({
      channel_cid: v.string(),
      channel_cids: v.array(v.string()),
      expiration: v.optional(v.number()),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'UnmuteChannelRequest' }),
)

export type UnmuteChannelRequest = v.InferOutput<typeof UnmuteChannelRequestSchema>

export const UnmuteResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'UnmuteResponse' }),
)

export type UnmuteResponse = v.InferOutput<typeof UnmuteResponseSchema>

export const UnmuteUserRequestSchema = v.pipe(
  v.nullable(
    v.object({
      target_id: v.string(),
      target_ids: v.array(v.string()),
      timeout: v.optional(v.pipe(v.number(), v.minValue(0))),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'UnmuteUserRequest' }),
)

export type UnmuteUserRequest = v.InferOutput<typeof UnmuteUserRequestSchema>

export const XiaomiConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      Disabled: v.pipe(v.boolean(), v.metadata({ writeOnly: true })),
      package_name: v.string(),
      secret: v.string(),
    }),
  ),
  v.metadata({ ref: 'XiaomiConfigRequest' }),
)

export type XiaomiConfigRequest = v.InferOutput<typeof XiaomiConfigRequestSchema>

export const UpdateAppRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        agora_options: ConfigRequestSchema,
        apn_config: APNConfigRequestSchema,
        async_moderation_config: AsyncModerationConfigurationRequestSchema,
        async_url_enrich_enabled: v.boolean(),
        auto_translation_enabled: v.boolean(),
        before_message_send_hook_url: v.string(),
        cdn_expiration_seconds: v.pipe(v.number(), v.minValue(14400), v.maxValue(1209600)),
        channel_hide_members_only: v.boolean(),
        custom_action_handler_url: v.string(),
        disable_auth_checks: v.boolean(),
        disable_permissions_checks: v.boolean(),
        enforce_unique_usernames: v.picklist(['no', 'app', 'team']),
        file_upload_config: FileUploadConfigRequestSchema,
        firebase_config: FirebaseConfigRequestSchema,
        grants: v.record(v.string(), v.array(v.string())),
        hms_options: ConfigRequestSchema,
        huawei_config: HuaweiConfigRequestSchema,
        image_moderation_block_labels: v.array(v.string()),
        image_moderation_enabled: v.boolean(),
        image_moderation_labels: v.array(v.string()),
        image_upload_config: FileUploadConfigRequestSchema,
        migrate_permissions_to_v2: v.boolean(),
        multi_tenant_enabled: v.boolean(),
        permission_version: v.picklist(['v1', 'v2']),
        push_config: PushConfigRequestSchema,
        reminders_interval: v.pipe(v.number(), v.minValue(60), v.maxValue(86400)),
        revoke_tokens_issued_before: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        sqs_key: v.string(),
        sqs_secret: v.string(),
        sqs_url: v.string(),
        user_search_disallowed_roles: v.array(v.string()),
        video_provider: v.picklist(['agora', 'hms']),
        webhook_events: v.array(v.string()),
        webhook_url: v.string(),
        xiaomi_config: XiaomiConfigRequestSchema,
      }),
    ),
  ),
  v.metadata({ ref: 'UpdateAppRequest' }),
)

export type UpdateAppRequest = v.InferOutput<typeof UpdateAppRequestSchema>

export const UpdateBlockListRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        Name: v.pipe(v.string(), v.metadata({ writeOnly: true })),
        words: v.array(v.string()),
      }),
    ),
  ),
  v.metadata({ ref: 'UpdateBlockListRequest' }),
)

export type UpdateBlockListRequest = v.InferOutput<typeof UpdateBlockListRequestSchema>

export const UpdateCampaignRequestSchema = v.pipe(
  v.nullable(v.object({ campaign: CampaignUpdateableFieldsRequestSchema })),
  v.metadata({ ref: 'UpdateCampaignRequest' }),
)

export type UpdateCampaignRequest = v.InferOutput<typeof UpdateCampaignRequestSchema>

export const UpdateCampaignResponseSchema = v.pipe(
  v.nullable(
    v.object({
      campaign: v.optional(CampaignSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateCampaignResponse' }),
)

export type UpdateCampaignResponse = v.InferOutput<typeof UpdateCampaignResponseSchema>

export const UpdateChannelPartialRequestSchema = v.pipe(
  v.nullable(
    v.object({
      set: v.record(v.string(), v.any()),
      unset: v.array(v.string()),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'UpdateChannelPartialRequest' }),
)

export type UpdateChannelPartialRequest = v.InferOutput<typeof UpdateChannelPartialRequestSchema>

export const UpdateChannelPartialResponseSchema = v.pipe(
  v.nullable(
    v.object({
      channel: v.optional(ChannelResponseSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      members: v.array(ChannelMemberSchema),
    }),
  ),
  v.metadata({ ref: 'UpdateChannelPartialResponse' }),
)

export type UpdateChannelPartialResponse = v.InferOutput<typeof UpdateChannelPartialResponseSchema>

export const UpdateChannelRequestSchema = v.pipe(
  v.nullable(
    v.object({
      accept_invite: v.optional(
        v.pipe(v.boolean(), v.description('Set to `true` to accept the invite')),
      ),
      add_members: v.optional(
        v.pipe(
          v.array(ChannelMemberRequestSchema),
          v.description('List of user IDs to add to the channel'),
        ),
      ),
      add_moderators: v.pipe(
        v.array(v.string()),
        v.description('List of user IDs to make channel moderators'),
      ),
      assign_roles: v.optional(
        v.pipe(
          v.array(ChannelMemberRequestSchema),
          v.description(
            'List of channel member role assignments. If any specified user is not part of the channel, the request will fail',
          ),
        ),
      ),
      cooldown: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(120)),
          v.description('Sets cool down period for the channel in seconds'),
        ),
      ),
      data: v.optional(ChannelRequestSchema),
      demote_moderators: v.pipe(
        v.array(v.string()),
        v.description('List of user IDs to take away moderators status from'),
      ),
      hide_history: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Set to `true` to hide channel's history when adding new members"),
        ),
      ),
      invites: v.optional(
        v.pipe(
          v.array(ChannelMemberRequestSchema),
          v.description('List of user IDs to invite to the channel'),
        ),
      ),
      message: v.optional(
        v.pipe(
          MessageRequestSchema,
          v.description('Message to send to the chat when channel is successfully updated'),
        ),
      ),
      reject_invite: v.optional(
        v.pipe(v.boolean(), v.description('Set to `true` to reject the invite')),
      ),
      remove_members: v.pipe(
        v.array(v.string()),
        v.description('List of user IDs to remove from the channel'),
      ),
      skip_push: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When `message` is set disables all push notifications for it'),
        ),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'UpdateChannelRequest' }),
)

export type UpdateChannelRequest = v.InferOutput<typeof UpdateChannelRequestSchema>

export const UpdateChannelResponseSchema = v.pipe(
  v.nullable(
    v.object({
      channel: v.optional(ChannelResponseSchema),
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      members: v.array(ChannelMemberSchema),
      message: v.optional(MessageSchema),
    }),
  ),
  v.metadata({ ref: 'UpdateChannelResponse' }),
)

export type UpdateChannelResponse = v.InferOutput<typeof UpdateChannelResponseSchema>

export const UpdateChannelTypeRequestSchema = v.pipe(
  v.nullable(
    v.object({
      NameFromPath: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      automod: v.picklist(['disabled', 'simple', 'AI']),
      automod_behavior: v.optional(v.picklist(['flag', 'block'])),
      automod_thresholds: v.optional(ThresholdsRequestSchema),
      blocklist: v.optional(v.string()),
      blocklist_behavior: v.optional(v.picklist(['flag', 'block'])),
      commands: v.optional(
        v.pipe(v.array(v.string()), v.description('List of commands that channel supports')),
      ),
      connect_events: v.optional(v.boolean()),
      custom_events: v.optional(v.boolean()),
      grants: v.optional(v.record(v.string(), v.array(v.string()))),
      max_message_length: v.optional(v.pipe(v.number(), v.maxValue(20000))),
      message_retention: v.optional(v.string()),
      mutes: v.optional(v.boolean()),
      permissions: v.optional(v.array(PolicyRequestSchema)),
      push_notifications: v.optional(v.boolean()),
      quotes: v.optional(v.boolean()),
      reactions: v.optional(v.boolean()),
      read_events: v.optional(v.boolean()),
      reminders: v.optional(v.boolean()),
      replies: v.optional(v.boolean()),
      search: v.optional(v.boolean()),
      typing_events: v.optional(v.boolean()),
      uploads: v.optional(v.boolean()),
      url_enrichment: v.optional(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'UpdateChannelTypeRequest' }),
)

export type UpdateChannelTypeRequest = v.InferOutput<typeof UpdateChannelTypeRequestSchema>

export const UpdateChannelTypeResponseSchema = v.pipe(
  v.nullable(
    v.object({
      automod: v.picklist(['disabled', 'simple', 'AI']),
      automod_behavior: v.picklist(['flag', 'block']),
      automod_thresholds: v.optional(ThresholdsSchema),
      blocklist: v.optional(v.string()),
      blocklist_behavior: v.optional(v.picklist(['flag', 'block'])),
      commands: v.array(v.string()),
      connect_events: v.boolean(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      custom_events: v.boolean(),
      duration: v.string(),
      grants: v.record(v.string(), v.array(v.string())),
      max_message_length: v.pipe(v.number(), v.maxValue(20000)),
      message_retention: v.string(),
      mutes: v.boolean(),
      name: v.string(),
      permissions: v.array(PolicyRequest1Schema),
      push_notifications: v.boolean(),
      quotes: v.boolean(),
      reactions: v.boolean(),
      read_events: v.boolean(),
      reminders: v.boolean(),
      replies: v.boolean(),
      search: v.boolean(),
      typing_events: v.boolean(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      uploads: v.boolean(),
      url_enrichment: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'UpdateChannelTypeResponse' }),
)

export type UpdateChannelTypeResponse = v.InferOutput<typeof UpdateChannelTypeResponseSchema>

export const UpdateCommandRequestSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.object({
        Name: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
        args: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Arguments help text, shown in commands auto-completion'),
          ),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Description, shown in commands auto-completion'),
        ),
        set: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Set name used for grouping commands'),
          ),
        ),
      }),
    ),
    v.description('Represents custom chat command'),
  ),
  v.metadata({ ref: 'UpdateCommandRequest' }),
)

export type UpdateCommandRequest = v.InferOutput<typeof UpdateCommandRequestSchema>

export const UpdateCommandResponseSchema = v.pipe(
  v.nullable(v.object({ command: v.optional(CommandSchema), duration: v.string() })),
  v.metadata({ ref: 'UpdateCommandResponse' }),
)

export type UpdateCommandResponse = v.InferOutput<typeof UpdateCommandResponseSchema>

export const UpdateMessagePartialRequestSchema = v.pipe(
  v.nullable(
    v.object({
      set: v.pipe(v.record(v.string(), v.any()), v.description('Sets new field values')),
      skip_enrich_url: v.optional(
        v.pipe(v.boolean(), v.description('Do not try to enrich the links within message')),
      ),
      unset: v.pipe(v.array(v.string()), v.description('Array of field names to unset')),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'UpdateMessagePartialRequest' }),
)

export type UpdateMessagePartialRequest = v.InferOutput<typeof UpdateMessagePartialRequestSchema>

export const UpdateMessageRequestSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.object({
        message: MessageRequestSchema,
        pending_message_metadata: v.optional(v.record(v.string(), v.string())),
        skip_enrich_url: v.optional(
          v.pipe(v.boolean(), v.description('Do not try to enrich the links within message')),
        ),
      }),
    ),
    v.description('Contains all information needed to update a message'),
  ),
  v.metadata({ ref: 'UpdateMessageRequest' }),
)

export type UpdateMessageRequest = v.InferOutput<typeof UpdateMessageRequestSchema>

export const UpdateSegmentRequestSchema = v.pipe(
  v.nullable(v.object({ segment: SegmentUpdateableFieldsRequestSchema })),
  v.metadata({ ref: 'UpdateSegmentRequest' }),
)

export type UpdateSegmentRequest = v.InferOutput<typeof UpdateSegmentRequestSchema>

export const UpdateSegmentResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      segment: v.optional(SegmentSchema),
    }),
  ),
  v.metadata({ ref: 'UpdateSegmentResponse' }),
)

export type UpdateSegmentResponse = v.InferOutput<typeof UpdateSegmentResponseSchema>

export const UpdateUserPartialRequestSchema = v.pipe(
  v.nullable(
    v.object({
      id: v.pipe(v.string(), v.description('User ID to update')),
      set: v.record(v.string(), v.any()),
      unset: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'UpdateUserPartialRequest' }),
)

export type UpdateUserPartialRequest = v.InferOutput<typeof UpdateUserPartialRequestSchema>

export const UpdateUsersRequestSchema = v.pipe(
  v.nullable(
    v.object({
      users: v.pipe(
        v.record(v.string(), UserObjectRequestSchema),
        v.description('Object containing users'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateUsersRequest' }),
)

export type UpdateUsersRequest = v.InferOutput<typeof UpdateUsersRequestSchema>

export const UpdateUsersResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      users: v.pipe(
        v.record(v.string(), UserObjectSchema),
        v.description('Object containing users'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateUsersResponse' }),
)

export type UpdateUsersResponse = v.InferOutput<typeof UpdateUsersResponseSchema>

export const UpsertPushProviderRequestSchema = v.pipe(
  v.nullable(v.partial(v.object({ push_provider: PushProviderRequestSchema }))),
  v.metadata({ ref: 'UpsertPushProviderRequest' }),
)

export type UpsertPushProviderRequest = v.InferOutput<typeof UpsertPushProviderRequestSchema>

export const UpsertPushProviderResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description('Duration of the request in human-readable format'),
      ),
      push_provider: PushProviderSchema,
    }),
  ),
  v.metadata({ ref: 'UpsertPushProviderResponse' }),
)

export type UpsertPushProviderResponse = v.InferOutput<typeof UpsertPushProviderResponseSchema>

export const UserBannedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_by: UserObjectSchema,
      expiration: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      reason: v.optional(v.string()),
      shadow: v.boolean(),
      team: v.optional(v.string()),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'UserBannedEvent' }),
)

export type UserBannedEvent = v.InferOutput<typeof UserBannedEventSchema>

export const UserDeactivatedEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_by: UserObjectSchema,
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'UserDeactivatedEvent' }),
)

export type UserDeactivatedEvent = v.InferOutput<typeof UserDeactivatedEventSchema>

export const UserDeletedEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      delete_conversation_channels: v.boolean(),
      hard_delete: v.boolean(),
      mark_messages_deleted: v.boolean(),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'UserDeletedEvent' }),
)

export type UserDeletedEvent = v.InferOutput<typeof UserDeletedEventSchema>

export const UserFlaggedEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      target_user: v.optional(v.string()),
      target_users: v.optional(v.array(v.string())),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'UserFlaggedEvent' }),
)

export type UserFlaggedEvent = v.InferOutput<typeof UserFlaggedEventSchema>

export const UserMutedEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      target_user: v.optional(v.string()),
      target_users: v.optional(v.array(v.string())),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'UserMutedEvent' }),
)

export type UserMutedEvent = v.InferOutput<typeof UserMutedEventSchema>

export const UserPresenceChangedEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'UserPresenceChangedEvent' }),
)

export type UserPresenceChangedEvent = v.InferOutput<typeof UserPresenceChangedEventSchema>

export const UserReactivatedEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'UserReactivatedEvent' }),
)

export type UserReactivatedEvent = v.InferOutput<typeof UserReactivatedEventSchema>

export const UserResponseSchema = v.pipe(
  v.nullable(
    v.looseObject({
      ban_expires: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      banned: v.boolean(),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      deactivated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      deleted_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      id: v.string(),
      invisible: v.optional(v.boolean()),
      language: v.optional(v.string()),
      last_active: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      online: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      push_notifications: v.optional(PushNotificationSettingsSchema),
      revoke_tokens_issued_before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      role: v.string(),
      shadow_banned: v.pipe(v.boolean(), v.description('Whether user is shadow banned or not')),
      teams: v.optional(v.array(v.string())),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UserResponse' }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const UserUnbannedEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      shadow: v.boolean(),
      team: v.optional(v.string()),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'UserUnbannedEvent' }),
)

export type UserUnbannedEvent = v.InferOutput<typeof UserUnbannedEventSchema>

export const UserUnmutedEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      target_user: v.optional(v.string()),
      target_users: v.optional(v.array(v.string())),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'UserUnmutedEvent' }),
)

export type UserUnmutedEvent = v.InferOutput<typeof UserUnmutedEventSchema>

export const UserUnreadReminderEventSchema = v.pipe(
  v.object({
    channels: v.record(v.string(), ChannelMessagesSchema),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: v.string(),
    user: v.optional(UserObjectSchema),
  }),
  v.metadata({ ref: 'UserUnreadReminderEvent' }),
)

export type UserUnreadReminderEvent = v.InferOutput<typeof UserUnreadReminderEventSchema>

export const UserUpdatedEventSchema = v.pipe(
  v.nullable(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type: v.string(),
      user: v.optional(UserObjectSchema),
    }),
  ),
  v.metadata({ ref: 'UserUpdatedEvent' }),
)

export type UserUpdatedEvent = v.InferOutput<typeof UserUpdatedEventSchema>

export const UserWatchingStartEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      team: v.optional(v.string()),
      type: v.string(),
      user: v.optional(UserObjectSchema),
      watcher_count: v.number(),
    }),
  ),
  v.metadata({ ref: 'UserWatchingStartEvent' }),
)

export type UserWatchingStartEvent = v.InferOutput<typeof UserWatchingStartEventSchema>

export const UserWatchingStopEventSchema = v.pipe(
  v.nullable(
    v.object({
      channel_id: v.string(),
      channel_type: v.string(),
      cid: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      type: v.string(),
      user: v.optional(UserObjectSchema),
      watcher_count: v.number(),
    }),
  ),
  v.metadata({ ref: 'UserWatchingStopEvent' }),
)

export type UserWatchingStopEvent = v.InferOutput<typeof UserWatchingStopEventSchema>

export const UsersResponseSchema = v.pipe(
  v.nullable(
    v.object({
      duration: v.string(),
      users: v.pipe(v.array(UserResponseSchema), v.description('List of found users')),
    }),
  ),
  v.metadata({ ref: 'UsersResponse' }),
)

export type UsersResponse = v.InferOutput<typeof UsersResponseSchema>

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
