import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AICapabilitySchema = type({
  'kind?': type(
    "'AI_CAPABILITY_KIND_UNSPECIFIED' | 'TEXT_GENERATION' | 'TRANSCRIPTION' | 'EMBEDDING'",
  ).describe('The capability.'),
  'suggestedModel?': type('string').describe(
    'A model that serves the capability well. Empty when there is no single good default.',
  ),
}).describe('AICapability is one capability an AI provider type can serve.')

export type AICapability = typeof AICapabilitySchema.infer

export const AIProviderTypeInfoSchema = type({
  'type?': type(
    "'AI_PROVIDER_TYPE_UNSPECIFIED' | 'OPENAI' | 'GEMINI' | 'ANTHROPIC' | 'DEEPSEEK' | 'OPENROUTER' | 'OLLAMA' | 'OPENAI_COMPATIBLE' | 'ANTHROPIC_COMPATIBLE'",
  ).describe('The type described.'),
  'defaultEndpoint?': type('string').describe(
    'The endpoint used when a provider leaves its endpoint empty. Empty when the type requires an endpoint.',
  ),
  'apiKeyRequired?': type('boolean').describe('Whether a provider of this type needs an API key.'),
  'apiKeyUrl?': type('string').describe(
    'Where to create an API key for this type. Empty when there is no single place.',
  ),
  'local?': type('boolean').describe(
    "Whether the service usually runs on the administrator's own machine or network rather than in the cloud.",
  ),
  'capabilities?': type(AICapabilitySchema)
    .array()
    .describe('The capabilities a provider of this type can serve.'),
}).describe('AIProviderTypeInfo describes one AI provider type.')

export type AIProviderTypeInfo = typeof AIProviderTypeInfoSchema.infer

export const AcceptSpaceInvitationRequestSchema = type({
  name: type('string').describe(
    'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
  ),
}).describe('Request message for SpaceService.AcceptSpaceInvitation.')

export type AcceptSpaceInvitationRequest = typeof AcceptSpaceInvitationRequestSchema.infer

export const MotionMediaSchema = type({
  'family?': type(
    "'MOTION_MEDIA_FAMILY_UNSPECIFIED' | 'APPLE_LIVE_PHOTO' | 'ANDROID_MOTION_PHOTO'",
  ).describe('The motion photo format.'),
  'role?': type("'MOTION_MEDIA_ROLE_UNSPECIFIED' | 'STILL' | 'VIDEO' | 'CONTAINER'").describe(
    'The part this attachment plays in the motion photo.',
  ),
  'groupId?': type('string').describe(
    "Groups the attachments that belong to one motion photo. Required for client-supplied Apple Live Photo metadata;\n for an Android motion photo it is the attachment's own ID.",
  ),
  'presentationTimestampUs?': type('string').describe(
    'Presentation timestamp of the still frame within the video, in microseconds.',
  ),
  'hasEmbeddedVideo?': type('boolean').describe(
    'Whether the file embeds the motion video, as in an Android motion photo container.',
  ),
}).describe('MotionMedia links the parts of a motion photo.')

export type MotionMedia = typeof MotionMediaSchema.infer

export const MediaCaptureTimeSchema = type({
  'localDateTime?': type('string').describe(
    'Local date and time without a time zone, formatted as YYYY-MM-DDTHH:mm:ss[.fraction].',
  ),
  'utcOffset?': type('string').describe('UTC offset formatted as Z or +/-HH:MM.'),
}).describe('MediaCaptureTime is the local time at which media was captured.')

export type MediaCaptureTime = typeof MediaCaptureTimeSchema.infer

export const MediaLocationSchema = type({
  'latitude?': type('number').describe(
    'WGS84 latitude in decimal degrees. Must be provided with longitude.',
  ),
  'longitude?': type('number').describe(
    'WGS84 longitude in decimal degrees. Must be provided with latitude.',
  ),
  'altitudeMeters?': type('number').describe('Signed altitude in meters relative to sea level.'),
}).describe('MediaLocation is the geographic location at which media was captured.')

export type MediaLocation = typeof MediaLocationSchema.infer

export const PhotoMetadataSchema = type({
  'captureTime?': MediaCaptureTimeSchema.describe('Capture time as recorded by the source media.'),
  'location?': MediaLocationSchema.describe('Geographic location recorded by the source media.'),
  'sourceExifOrientation?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'EXIF orientation value from 1 through 8 as recorded by the source file.\n This value is informational and must not be reapplied to the stored attachment;\n width and height already describe its display-oriented dimensions.',
  ),
  'cameraMake?': type('string').describe('The camera manufacturer.'),
  'cameraModel?': type('string').describe('The camera model.'),
  'lensModel?': type('string').describe('The lens model.'),
  'fNumber?': type('number').describe('The aperture f-number.'),
  'exposureTimeSeconds?': type('number').describe('The exposure time in seconds.'),
  'iso?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ISO sensitivity.',
  ),
  'focalLengthMm?': type('number').describe('The focal length in millimeters.'),
}).describe('PhotoMetadata is metadata recorded by the source of a photo.')

export type PhotoMetadata = typeof PhotoMetadataSchema.infer

export const VideoMetadataSchema = type({
  'durationSeconds?': type('number').describe('The duration of the video in seconds.'),
}).describe('VideoMetadata is metadata recorded by the source of a video.')

export type VideoMetadata = typeof VideoMetadataSchema.infer

export const MediaMetadataSchema = type({
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Display-oriented width in pixels. Must be provided with height.',
  ),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Display-oriented height in pixels. Must be provided with width.',
  ),
  'photo?': PhotoMetadataSchema.describe('Photo metadata, for image attachments.'),
  'video?': VideoMetadataSchema.describe('Video metadata, for video attachments.'),
}).describe(
  'MediaMetadata contains normalized metadata explicitly supplied by a client.\n The service validates and stores this data but does not extract it from the media file.',
)

export type MediaMetadata = typeof MediaMetadataSchema.infer

export const AttachmentSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
  ),
  'creator?': type('string').describe(
    'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
  ),
  filename: type('string').describe('Required. The filename of the attachment.'),
  type: type('string').describe(
    'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
  ),
  'content?': type('string').describe('Input only. The content of the attachment.'),
  'externalLink?': type('string').describe(
    'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
  ),
  'motionMedia?': MotionMediaSchema.describe(
    'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
  ),
  'mediaMetadata?': MediaMetadataSchema.describe(
    'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
  ),
  'memo?': type('string').describe(
    'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
  ),
  'size?': type('string').describe('Output only. The size of the stored content in bytes.'),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. The creation time.'),
}).describe('Attachment is a file uploaded by a user, optionally linked to a memo.')

export type Attachment = typeof AttachmentSchema.infer

export const BatchDeleteAttachmentsRequestSchema = type({
  names: type('string[]').describe(
    'Required. The names of the attachments to delete, at most 100. Duplicate names are ignored.\n Format: attachments/{attachment}',
  ),
}).describe('Request message for AttachmentService.BatchDeleteAttachments.')

export type BatchDeleteAttachmentsRequest = typeof BatchDeleteAttachmentsRequestSchema.infer

export const BatchGetInstanceSettingsRequestSchema = type({
  names: type('string[]').describe(
    'Required. The resource names of the instance settings. At most 100.\n Format: instance/settings/{setting}',
  ),
}).describe('Request message for InstanceService.BatchGetInstanceSettings.')

export type BatchGetInstanceSettingsRequest = typeof BatchGetInstanceSettingsRequestSchema.infer

export const GeneralSettingCustomProfileSchema = type({
  'title?': type('string').describe('The instance title.'),
  'description?': type('string').describe('The instance description.'),
  'logoUrl?': type('string').describe('The URL of the instance logo.'),
}).describe('CustomProfile is the instance branding.')

export type GeneralSettingCustomProfile = typeof GeneralSettingCustomProfileSchema.infer

export const InstanceSettingGeneralSettingSchema = type({
  'customProfile?': GeneralSettingCustomProfileSchema.describe('Branding shown in the web app.'),
  'disallowUserRegistration?': type('boolean').describe(
    'Whether user self-registration is disabled.',
  ),
  'disallowPasswordAuth?': type('boolean').describe('Whether password authentication is disabled.'),
  'disallowChangeUsername?': type('boolean').describe(
    'Whether users are prevented from changing their username.',
  ),
  'disallowChangeNickname?': type('boolean').describe(
    'Whether users are prevented from changing their nickname.',
  ),
  'weekStartDayOffset?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The first day of the week as an offset from Sunday.\n 0: Sunday, 1: Monday, 2: Tuesday, 3: Wednesday, 4: Thursday, 5: Friday, 6: Saturday.\n Default is Sunday.',
  ),
  'additionalStyle?': type('string').describe('Custom CSS injected into the web app.'),
  'additionalScript?': type('string').describe('Custom JavaScript injected into the web app.'),
}).describe('GeneralSetting is the general instance configuration.')

export type InstanceSettingGeneralSetting = typeof InstanceSettingGeneralSettingSchema.infer

export const StorageS3ConfigSchema = type({
  'endpoint?': type('string').describe('The S3 endpoint URL.'),
  'region?': type('string').describe('The S3 region.'),
  'bucket?': type('string').describe('The S3 bucket.'),
  'accessKeyId?': type('string').describe('The S3 access key ID.'),
  'accessKeySecret?': type('string').describe(
    'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
  ),
  'usePathStyle?': type('boolean').describe(
    'Whether to use path-style addressing instead of virtual-hosted-style.',
  ),
  'insecureSkipTlsVerify?': type('boolean').describe(
    'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
  ),
}).describe(
  'S3Config is the configuration of an S3-compatible object store.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
)

export type StorageS3Config = typeof StorageS3ConfigSchema.infer

export const InstanceSettingStorageSchema = type({
  'id?': type('string').describe('The stable identifier referenced by attachments.'),
  'name?': type('string').describe('The human-readable storage name.'),
  'type?': type("'STORAGE_TYPE_UNSPECIFIED' | 'DATABASE' | 'LOCAL' | 'S3'").describe(
    'The storage backend.',
  ),
  's3Config?': StorageS3ConfigSchema.describe('The configuration of an S3 storage.'),
}).describe('Storage is a configured attachment storage instance.')

export type InstanceSettingStorage = typeof InstanceSettingStorageSchema.infer

export const StorageSettingS3ConfigSchema = type({
  'endpoint?': type('string').describe('The S3 endpoint URL.'),
  'region?': type('string').describe('The S3 region.'),
  'bucket?': type('string').describe('The S3 bucket.'),
  'accessKeyId?': type('string').describe('The S3 access key ID.'),
  'accessKeySecret?': type('string').describe(
    'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
  ),
  'usePathStyle?': type('boolean').describe(
    'Whether to use path-style addressing instead of virtual-hosted-style.',
  ),
  'insecureSkipTlsVerify?': type('boolean').describe(
    'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
  ),
}).describe(
  'S3Config is the legacy S3 configuration, retained for compatibility with existing clients.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
)

export type StorageSettingS3Config = typeof StorageSettingS3ConfigSchema.infer

export const InstanceSettingStorageSettingSchema = type({
  'storages?': type(InstanceSettingStorageSchema)
    .array()
    .describe(
      'Configured storage instances, including inactive instances still referenced by attachments.',
    ),
  'defaultStorageId?': type('string').describe('The ID of the storage used for new attachments.'),
  'filepathTemplate?': type('string').describe(
    'The template of attachment file paths.\n Default is assets/{timestamp}_{uuid}_{filename}.',
  ),
  'storageType?': type("'STORAGE_TYPE_UNSPECIFIED' | 'DATABASE' | 'LOCAL' | 'S3'").describe(
    'Legacy compatibility field. New clients use default_storage_id.',
  ),
  's3Config?': StorageSettingS3ConfigSchema.describe(
    'Legacy compatibility field. New clients use storages.',
  ),
}).describe('StorageSetting is the attachment storage configuration.')

export type InstanceSettingStorageSetting = typeof InstanceSettingStorageSettingSchema.infer

export const ColorSchema = type({
  'red?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of red in the color as a value in the interval [0, 1].'),
  'green?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of green in the color as a value in the interval [0, 1].'),
  'blue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of blue in the color as a value in the interval [0, 1].'),
  'alpha?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The fraction of this color that should be applied to the pixel. That is,\n the final pixel color is defined by the equation:\n\n   `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)`\n\n This means that a value of 1.0 corresponds to a solid color, whereas\n a value of 0.0 corresponds to a completely transparent color. This\n uses a wrapper message rather than a simple float scalar so that it is\n possible to distinguish between a default value and the value being unset.\n If omitted, this color object is rendered as a solid color\n (as if the alpha value had been explicitly given a value of 1.0).',
    ),
}).describe(
  "Represents a color in the RGBA color space. This representation is designed\n for simplicity of conversion to/from color representations in various\n languages over compactness. For example, the fields of this representation\n can be trivially provided to the constructor of `java.awt.Color` in Java; it\n can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha`\n method in iOS; and, with just a little work, it can be easily formatted into\n a CSS `rgba()` string in JavaScript.\n\n This reference page doesn't carry information about the absolute color\n space\n that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB,\n DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color\n space.\n\n When color equality needs to be decided, implementations, unless\n documented otherwise, treat two colors as equal if all their red,\n green, blue, and alpha values each differ by at most 1e-5.\n\n Example (Java):\n\n      import com.google.type.Color;\n\n      // ...\n      public static java.awt.Color fromProto(Color protocolor) {\n        float alpha = protocolor.hasAlpha()\n            ? protocolor.getAlpha().getValue()\n            : 1.0;\n\n        return new java.awt.Color(\n            protocolor.getRed(),\n            protocolor.getGreen(),\n            protocolor.getBlue(),\n            alpha);\n      }\n\n      public static Color toProto(java.awt.Color color) {\n        float red = (float) color.getRed();\n        float green = (float) color.getGreen();\n        float blue = (float) color.getBlue();\n        float denominator = 255.0;\n        Color.Builder resultBuilder =\n            Color\n                .newBuilder()\n                .setRed(red / denominator)\n                .setGreen(green / denominator)\n                .setBlue(blue / denominator);\n        int alpha = color.getAlpha();\n        if (alpha != 255) {\n          result.setAlpha(\n              FloatValue\n                  .newBuilder()\n                  .setValue(((float) alpha) / denominator)\n                  .build());\n        }\n        return resultBuilder.build();\n      }\n      // ...\n\n Example (iOS / Obj-C):\n\n      // ...\n      static UIColor* fromProto(Color* protocolor) {\n         float red = [protocolor red];\n         float green = [protocolor green];\n         float blue = [protocolor blue];\n         FloatValue* alpha_wrapper = [protocolor alpha];\n         float alpha = 1.0;\n         if (alpha_wrapper != nil) {\n           alpha = [alpha_wrapper value];\n         }\n         return [UIColor colorWithRed:red green:green blue:blue alpha:alpha];\n      }\n\n      static Color* toProto(UIColor* color) {\n          CGFloat red, green, blue, alpha;\n          if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) {\n            return nil;\n          }\n          Color* result = [[Color alloc] init];\n          [result setRed:red];\n          [result setGreen:green];\n          [result setBlue:blue];\n          if (alpha <= 0.9999) {\n            [result setAlpha:floatWrapperWithValue(alpha)];\n          }\n          [result autorelease];\n          return result;\n     }\n     // ...\n\n  Example (JavaScript):\n\n     // ...\n\n     var protoToCssColor = function(rgb_color) {\n        var redFrac = rgb_color.red || 0.0;\n        var greenFrac = rgb_color.green || 0.0;\n        var blueFrac = rgb_color.blue || 0.0;\n        var red = Math.floor(redFrac * 255);\n        var green = Math.floor(greenFrac * 255);\n        var blue = Math.floor(blueFrac * 255);\n\n        if (!('alpha' in rgb_color)) {\n           return rgbToCssColor(red, green, blue);\n        }\n\n        var alphaFrac = rgb_color.alpha.value || 0.0;\n        var rgbParams = [red, green, blue].join(',');\n        return ['rgba(', rgbParams, ',', alphaFrac, ')'].join('');\n     };\n\n     var rgbToCssColor = function(red, green, blue) {\n       var rgbNumber = new Number((red << 16) | (green << 8) | blue);\n       var hexString = rgbNumber.toString(16);\n       var missingZeros = 6 - hexString.length;\n       var resultBuilder = ['#'];\n       for (var i = 0; i < missingZeros; i++) {\n          resultBuilder.push('0');\n       }\n       resultBuilder.push(hexString);\n       return resultBuilder.join('');\n     };\n\n     // ...",
)

export type Color = typeof ColorSchema.infer

export const InstanceSettingTagMetadataSchema = type({
  'backgroundColor?': ColorSchema.describe(
    'The background color of the tag label. When unset, the default tag color is used.',
  ),
  'blurContent?': type('boolean').describe(
    'Whether memos with this tag have their content blurred.',
  ),
}).describe('TagMetadata is the display metadata for a tag.')

export type InstanceSettingTagMetadata = typeof InstanceSettingTagMetadataSchema.infer

export const InstanceSettingTagsSettingSchema = type({
  'tags?': type({ '[string]': InstanceSettingTagMetadataSchema }).describe(
    'Map of tag name pattern to tag metadata.\n Each key is treated as an anchored regular expression (^pattern$), so a single entry like "project/.*" matches\n all tags under that prefix. Exact tag names are also valid.',
  ),
}).describe(
  'TagsSetting is the instance-wide tag metadata configuration.\n Active tag metadata is stored in per-user tag settings. This message remains for backward compatibility with\n existing clients and migrations.',
)

export type InstanceSettingTagsSetting = typeof InstanceSettingTagsSettingSchema.infer

export const NotificationSettingEmailSettingSchema = type({
  'enabled?': type('boolean').describe('Whether email notifications are enabled.'),
  'smtpHost?': type('string').describe('The SMTP server host.'),
  'smtpPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The SMTP server port.',
  ),
  'smtpUsername?': type('string').describe('The SMTP username.'),
  'smtpPassword?': type('string').describe(
    'Input only. The SMTP password. Never returned. An empty value keeps the stored password, unless the host,\n port, username or encryption settings change.',
  ),
  'useTls?': type('boolean').describe('Whether to use STARTTLS.'),
  'useSsl?': type('boolean').describe('Whether to use implicit SSL/TLS.'),
  'fromEmail?': type('string').describe('The sender email address.'),
  'fromName?': type('string').describe('The sender display name.'),
  'replyTo?': type('string').describe('The Reply-To email address.'),
}).describe('EmailSetting is the SMTP configuration for notification emails.')

export type NotificationSettingEmailSetting = typeof NotificationSettingEmailSettingSchema.infer

export const InstanceSettingNotificationSettingSchema = type({
  'email?': NotificationSettingEmailSettingSchema.describe('The email delivery configuration.'),
}).describe('NotificationSetting is the notification transport configuration.')

export type InstanceSettingNotificationSetting =
  typeof InstanceSettingNotificationSettingSchema.infer

export const InstanceSettingAIProviderConfigSchema = type({
  'id?': type('string').describe(
    'The provider ID, unique within the setting. Generated when empty.',
  ),
  title: type('string').describe('Required. The display title.'),
  type: type(
    "'AI_PROVIDER_TYPE_UNSPECIFIED' | 'OPENAI' | 'GEMINI' | 'ANTHROPIC' | 'DEEPSEEK' | 'OPENROUTER' | 'OLLAMA' | 'OPENAI_COMPATIBLE' | 'ANTHROPIC_COMPATIBLE'",
  ).describe('Required. The service the provider connects to.'),
  'endpoint?': type('string').describe(
    "The base URL of the provider API. Empty selects the type's default endpoint; a value equal to the default is\n stored as empty. Required for the *_COMPATIBLE types.\n\n An address without a path takes the path of the type's default endpoint, so http://host:11434 is stored as\n http://host:11434/v1 for OLLAMA. A trailing /v1 is dropped for the Anthropic types, whose API adds it.\n An endpoint with a query or fragment is refused.",
  ),
  'apiKey?': type('string').describe(
    'Input only. The API key. Never returned. Required unless the type marks it optional. An empty value keeps the\n stored key while type and endpoint are unchanged; changing either requires the key again, so that it is never\n sent to a different service.',
  ),
  'apiKeySet?': type('boolean').describe('Output only. Whether an API key is stored.'),
  'apiKeyHint?': type('string').describe('Output only. A masked hint of the stored API key.'),
}).describe('AIProviderConfig is one connection to an AI provider.')

export type InstanceSettingAIProviderConfig = typeof InstanceSettingAIProviderConfigSchema.infer

export const InstanceSettingTranscriptionConfigSchema = type({
  providerId: type('string').describe('Required. The ID of an entry in AISetting.providers.'),
  model: type('string').describe("Required. The provider's model identifier."),
  'language?': type('string').describe(
    'The ISO 639-1 language hint sent to the provider. Empty lets the provider detect the language.',
  ),
  'prompt?': type('string').describe('A spelling and vocabulary hint sent to the provider.'),
}).describe('TranscriptionConfig selects the provider and model for speech to text.')

export type InstanceSettingTranscriptionConfig =
  typeof InstanceSettingTranscriptionConfigSchema.infer

export const InstanceSettingTextGenerationConfigSchema = type({
  providerId: type('string').describe('Required. The ID of an entry in AISetting.providers.'),
  model: type('string').describe("Required. The provider's model identifier."),
}).describe('TextGenerationConfig selects the provider and model for text generation.')

export type InstanceSettingTextGenerationConfig =
  typeof InstanceSettingTextGenerationConfigSchema.infer

export const InstanceSettingEmbeddingConfigSchema = type({
  providerId: type('string').describe('Required. The ID of an entry in AISetting.providers.'),
  model: type('string').describe("Required. The provider's model identifier."),
}).describe('EmbeddingConfig selects the provider and model for text embedding.')

export type InstanceSettingEmbeddingConfig = typeof InstanceSettingEmbeddingConfigSchema.infer

export const InstanceSettingAISettingSchema = type({
  'providers?': type(InstanceSettingAIProviderConfigSchema)
    .array()
    .describe('The provider connections the capabilities below can use.'),
  'transcription?': InstanceSettingTranscriptionConfigSchema.describe(
    'The speech-to-text capability, used by AIService.Transcribe. Unset turns it off.',
  ),
  'textGeneration?': InstanceSettingTextGenerationConfigSchema.describe(
    'The text generation capability, used by AIService.SuggestTags. Unset turns it off.',
  ),
  'embedding?': InstanceSettingEmbeddingConfigSchema.describe(
    'The text embedding capability, used by MemoService.SemanticSearchMemos. Unset turns it off and deletes\n the stored embeddings; setting it indexes every memo in the background.',
  ),
}).describe(
  "AISetting is the instance's AI configuration: the provider connections, and the provider and model that\n serve each capability. Admin only. The setting is read and replaced whole.",
)

export type InstanceSettingAISetting = typeof InstanceSettingAISettingSchema.infer

export const InstanceSettingAccessSettingSchema = type({
  'accessMode?': type(
    "'INSTANCE_ACCESS_MODE_UNSPECIFIED' | 'INSTANCE_ACCESS_MODE_PRIVATE' | 'INSTANCE_ACCESS_MODE_PUBLIC'",
  ).describe(
    'Whether unauthenticated users may access instance content. Must be PRIVATE or PUBLIC on update.',
  ),
}).describe('AccessSetting is the instance access policy.')

export type InstanceSettingAccessSetting = typeof InstanceSettingAccessSettingSchema.infer

export const UsageLimitsSettingUsageLimitSchema = type({
  'users?': type('string[]').describe(
    'The users the entry applies to. Not repeated within an entry.\n Format: users/{user}',
  ),
  'allUsers?': type('boolean').describe(
    'Whether the entry applies to every user. Exactly one entry has it, and\n it is the last entry. An entry has users or all_users, never both.',
  ),
  'memoCount?': type('string').describe(
    'The number of memos the user may have created, comments and archived\n memos included.',
  ),
  'memoContentBytes?': type('string').describe("The UTF-8 size in bytes of one memo's content."),
  'storageBytes?': type('string').describe(
    "The total size in bytes of the user's uploads. External links do not\n count.",
  ),
  'uploadBytes?': type('string').describe('The size in bytes of one uploaded file.'),
}).describe(
  'UsageLimit is one entry: who it applies to and the limit for each\n metric. An unset limit is unlimited, as is 0.',
)

export type UsageLimitsSettingUsageLimit = typeof UsageLimitsSettingUsageLimitSchema.infer

export const InstanceSettingUsageLimitsSettingSchema = type({
  'limits?': type(UsageLimitsSettingUsageLimitSchema)
    .array()
    .describe(
      'The entries, in the order they are checked. At most 100, naming at most\n 1,000 users in all.',
    ),
}).describe(
  "UsageLimitsSetting is an ordered list of limit sets. The first entry that\n names a user is that user's limit set, whole. The last entry has all_users\n set and is the default. The setting is read and replaced whole. Admins\n are limited like everyone else.",
)

export type InstanceSettingUsageLimitsSetting = typeof InstanceSettingUsageLimitsSettingSchema.infer

export const InstanceSettingSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the instance setting. {setting} is a Key value, such as GENERAL.\n Format: instance/settings/{setting}',
  ),
  'generalSetting?': InstanceSettingGeneralSettingSchema.describe(
    'The value of the GENERAL setting.',
  ),
  'storageSetting?': InstanceSettingStorageSettingSchema.describe(
    'The value of the STORAGE setting.',
  ),
  'tagsSetting?': InstanceSettingTagsSettingSchema.describe('The value of the TAGS setting.'),
  'notificationSetting?': InstanceSettingNotificationSettingSchema.describe(
    'The value of the NOTIFICATION setting.',
  ),
  'aiSetting?': InstanceSettingAISettingSchema.describe('The value of the AI setting.'),
  'accessSetting?': InstanceSettingAccessSettingSchema.describe('The value of the ACCESS setting.'),
  'usageLimitsSetting?': InstanceSettingUsageLimitsSettingSchema.describe(
    'The value of the USAGE_LIMITS setting.',
  ),
}).describe('InstanceSetting is one group of instance-wide settings, selected by its key.')

export type InstanceSetting = typeof InstanceSettingSchema.infer

export const BatchGetInstanceSettingsResponseSchema = type({
  'instanceSettings?': type(InstanceSettingSchema)
    .array()
    .describe('The instance settings, in the same order as the requested names.'),
}).describe('Response message for InstanceService.BatchGetInstanceSettings.')

export type BatchGetInstanceSettingsResponse = typeof BatchGetInstanceSettingsResponseSchema.infer

export const BatchGetLinkMetadataRequestSchema = type({
  urls: type('string[]').describe('Required. The link URLs. At most 10.'),
}).describe('Request message for MemoService.BatchGetLinkMetadata.')

export type BatchGetLinkMetadataRequest = typeof BatchGetLinkMetadataRequestSchema.infer

export const LinkMetadataSchema = type({
  'url?': type('string').describe('The link URL as given in the request.'),
  'title?': type('string').describe('The page title.'),
  'description?': type('string').describe('The page description.'),
  'image?': type('string').describe('The preview image URL.'),
}).describe('LinkMetadata is the preview metadata of a web link.')

export type LinkMetadata = typeof LinkMetadataSchema.infer

export const BatchGetLinkMetadataResponseSchema = type({
  'linkMetadata?': type(LinkMetadataSchema)
    .array()
    .describe('The link metadata, in the same order as the requested URLs.'),
}).describe('Response message for MemoService.BatchGetLinkMetadata.')

export type BatchGetLinkMetadataResponse = typeof BatchGetLinkMetadataResponseSchema.infer

export const BatchGetUsersRequestSchema = type({
  names: type('string[]').describe(
    'Required. The resource names of the users to get. Empty and duplicate\n entries are ignored. At most 100 non-empty names are allowed.\n Format: users/{user}',
  ),
}).describe('Request message for UserService.BatchGetUsers.')

export type BatchGetUsersRequest = typeof BatchGetUsersRequestSchema.infer

export const UserSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
  ),
  username: type('string').describe('Required. The unique username, used to sign in.'),
  'displayName?': type('string').describe('Optional. The display name of the user.'),
  'email?': type('string').describe(
    'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
  ),
  'avatarUrl?': type('string').describe(
    'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
  ),
  'description?': type('string').describe('Optional. The description of the user.'),
  'password?': type('string').describe('Input only. The password of the user. Never returned.'),
  role: type("'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'").describe(
    'Required. The role of the user. Only admins can change it.',
  ),
  state: type("'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'").describe(
    'Required. The state of the user. Only admins can change it.',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. The creation timestamp.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. The last update timestamp.'),
}).describe('User is an account on the instance.')

export type User = typeof UserSchema.infer

export const BatchGetUsersResponseSchema = type({
  'users?': type(UserSchema).array().describe('The active users that match the requested names.'),
}).describe('Response message for UserService.BatchGetUsers.')

export type BatchGetUsersResponse = typeof BatchGetUsersResponseSchema.infer

export const ConfigurationStatusManagedResourceSchema = type({
  'resource?': type('string').describe(
    'The resource name.\n Format: identity-providers/{idp}, instance/settings/{setting}, or users/{user}',
  ),
  'source?': type('string').describe('The configuration file that declares the resource.'),
  'managedFields?': type('string[]').describe(
    'The field paths, in JSON names, the configuration manages; "*" means the whole resource.',
  ),
  'ignoredFields?': type('string[]').describe(
    'The managed field paths the configuration does not write after creation, so the API accepts edits to them.',
  ),
}).describe('ManagedResource is one resource the configuration manages.')

export type ConfigurationStatusManagedResource =
  typeof ConfigurationStatusManagedResourceSchema.infer

export const ConfigurationStatusSchema = type({
  'serial?': type('string').describe(
    'The state record serial; zero before any apply has changed something.',
  ),
  'configDigest?': type('string').describe(
    'Identifies the applied configuration, with sensitive values masked before hashing.',
  ),
  'appliedBy?': type('string').describe(
    'The apply path ("cli" or "startup") and the host of the last apply.',
  ),
  'version?': type('string').describe('The Memos version of the last apply.'),
  'managedResources?': type(ConfigurationStatusManagedResourceSchema)
    .array()
    .describe('The resources the configuration manages.'),
  'applyTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the last apply that changed something ran.'),
}).describe('ConfigurationStatus is what declarative configuration manages on the instance.')

export type ConfigurationStatus = typeof ConfigurationStatusSchema.infer

export const CreateLinkedIdentityRequestSchema = type({
  parent: type('string').describe(
    'Required. The user who owns the linked identity. Must be the caller.\n Format: users/{user}',
  ),
  identityProvider: type('string').describe(
    'Required. The identity provider to link.\n Format: identity-providers/{idp}',
  ),
  code: type('string').describe('Required. The authorization code from the identity provider.'),
  redirectUri: type('string').describe(
    "Required. The redirect URI used in the OAuth flow.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
  ),
  'codeVerifier?': type('string').describe(
    'Optional. The PKCE code verifier used in the OAuth flow.',
  ),
}).describe('Request message for UserService.CreateLinkedIdentity.')

export type CreateLinkedIdentityRequest = typeof CreateLinkedIdentityRequestSchema.infer

export const CreatePersonalAccessTokenRequestSchema = type({
  parent: type('string').describe(
    'Required. The user who owns the token. Must be the caller.\n Format: users/{user}',
  ),
  'description?': type('string').describe('Optional. The description of the token.'),
  'expiresInDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The lifetime of the token in days. 0 means the token never\n expires.',
  ),
}).describe('Request message for UserService.CreatePersonalAccessToken.')

export type CreatePersonalAccessTokenRequest = typeof CreatePersonalAccessTokenRequestSchema.infer

export const PersonalAccessTokenSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the personal access token.\n Format: users/{user}/personalAccessTokens/{personal_access_token}',
  ),
  'description?': type('string').describe('Optional. The description of the token.'),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. The creation time.'),
  'expireTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Optional. The expiration time. Unset means the token never expires.'),
  'lastUseTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. The time the token was last used.'),
}).describe(
  'PersonalAccessToken is a long-lived token for API and script access.\n PATs are distinct from short-lived JWT access tokens used for session\n authentication.',
)

export type PersonalAccessToken = typeof PersonalAccessTokenSchema.infer

export const CreatePersonalAccessTokenResponseSchema = type({
  'personalAccessToken?': PersonalAccessTokenSchema.describe('The personal access token metadata.'),
  'token?': type('string').describe('The token value. This is the only time it is returned.'),
}).describe('Response message for UserService.CreatePersonalAccessToken.')

export type CreatePersonalAccessTokenResponse = typeof CreatePersonalAccessTokenResponseSchema.infer

export const DeclineSpaceInvitationRequestSchema = type({
  name: type('string').describe(
    'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
  ),
}).describe('Request message for SpaceService.DeclineSpaceInvitation.')

export type DeclineSpaceInvitationRequest = typeof DeclineSpaceInvitationRequestSchema.infer

export const EmbeddingIndexStatusSchema = type({
  'memoCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of memos on the instance, comments and archived memos included.',
  ),
  'indexedCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of memos indexed with the current embedding model and text. Zero when the embedding capability\n is off.',
  ),
  'lastFailureReason?': type('string').describe(
    "The AI failure reason of the indexer's last failed provider call, as in the errors of AIService.SuggestTags.\n Empty when its last call succeeded or none has failed since the server started.",
  ),
  'lastFailureTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the last failed provider call happened. Unset when last_failure_reason is empty.',
  ),
}).describe(
  'EmbeddingIndexStatus is the progress of the index that MemoService.SemanticSearchMemos reads.',
)

export type EmbeddingIndexStatus = typeof EmbeddingIndexStatusSchema.infer

export const FieldMappingSchema = type({
  'identifier?': type('string').describe(
    'The claim that uniquely identifies the user. Sign-in fails when it is missing or empty.',
  ),
  'displayName?': type('string').describe(
    'The claim used as the display name. Falls back to the identifier when unset.',
  ),
  'email?': type('string').describe('The claim used as the email address.'),
  'avatarUrl?': type('string').describe('The claim used as the avatar URL.'),
}).describe(
  'FieldMapping maps user info claims of an OAuth2 identity provider to user fields.\n Each field holds the name of a claim.',
)

export type FieldMapping = typeof FieldMappingSchema.infer

export const GetCurrentUserResponseSchema = type({
  'user?': UserSchema.describe('The authenticated user.'),
}).describe('Response message for AuthService.GetCurrentUser.')

export type GetCurrentUserResponse = typeof GetCurrentUserResponseSchema.infer

export const GetUserWebhookSigningSecretResponseSchema = type({
  'signingSecret?': type('string').describe(
    'The signing secret, in the Standard Webhooks "whsec_<base64>" form.',
  ),
}).describe('Response message for UserService.GetUserWebhookSigningSecret.')

export type GetUserWebhookSigningSecretResponse =
  typeof GetUserWebhookSigningSecretResponseSchema.infer

export const GoogleProtobufAnySchema = type({
  '@type?': type('string').describe('The type of the serialized message.'),
  '+': 'delete',
}).describe(
  'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
)

export type GoogleProtobufAny = typeof GoogleProtobufAnySchema.infer

export const OAuth2ConfigSchema = type({
  'clientId?': type('string').describe('The OAuth2 client ID.'),
  'clientSecret?': type('string').describe(
    'The OAuth2 client secret. Write-only: it is never returned in responses.',
  ),
  'authUrl?': type('string').describe('The authorization endpoint URL.'),
  'tokenUrl?': type('string').describe(
    'The token endpoint URL, used to exchange the authorization code for an access token.',
  ),
  'userInfoUrl?': type('string').describe(
    'The user info endpoint URL, used to fetch the claims of the signed-in user.',
  ),
  'scopes?': type('string[]').describe('The scopes to request.'),
  'fieldMapping?': FieldMappingSchema.describe('How user info claims map to user fields.'),
}).describe('OAuth2Config is the configuration of an OAuth2 identity provider.')

export type OAuth2Config = typeof OAuth2ConfigSchema.infer

export const IdentityProviderConfigSchema = type({
  'oauth2Config?': OAuth2ConfigSchema.describe('The configuration of an OAuth2 identity provider.'),
}).describe('IdentityProviderConfig is the type-specific configuration of an identity provider.')

export type IdentityProviderConfig = typeof IdentityProviderConfigSchema.infer

export const IdentityProviderSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
  ),
  type: type("'TYPE_UNSPECIFIED' | 'OAUTH2'").describe(
    'Required. The type of the identity provider.',
  ),
  title: type('string').describe('Required. The display title of the identity provider.'),
  'identifierFilter?': type('string').describe(
    'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
  ),
  config: IdentityProviderConfigSchema.describe(
    'Required. The type-specific configuration of the identity provider.',
  ),
}).describe('IdentityProvider is an external identity provider users can sign in with.')

export type IdentityProvider = typeof IdentityProviderSchema.infer

export const ImportMemosIssueSchema = type({
  'memoUid?': type('string').describe('The archive memo UID the issue concerns, if any.'),
  'message?': type('string').describe('A description of the issue.'),
}).describe(
  'ImportMemosIssue is one warning or failure of an import, tied to the memo\n UID from the archive when there is one.',
)

export type ImportMemosIssue = typeof ImportMemosIssueSchema.infer

export const ImportMemosPlanSchema = type({
  'exportTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the archive was written.'),
  'exporter?': type('string').describe('Username of the user who exported the archive.'),
  'generator?': type('string').describe('The software that wrote the archive.'),
  'memoCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of memo records in the archive.',
  ),
  'attachmentCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of attachment files in the archive.',
  ),
  'new?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Memos whose UID nobody on the instance holds.',
  ),
  'existing?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Memos the user already holds; the conflict policy applies to them.',
  ),
  'renamed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Memos whose UID another account holds; they are imported under fresh UIDs.',
  ),
  'warnings?': type(ImportMemosIssueSchema)
    .array()
    .describe('Deviations the archive reader corrected while validating.'),
}).describe('ImportMemosPlan describes what importing a staged archive would do.')

export type ImportMemosPlan = typeof ImportMemosPlanSchema.infer

export const ImportMemosReportSchema = type({
  'created?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of memos created.',
  ),
  'updated?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of existing memos replaced under the REPLACE policy.',
  ),
  'skipped?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of existing memos left untouched under the SKIP policy.',
  ),
  'failed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of memos that could not be imported.',
  ),
  'warnings?': type(ImportMemosIssueSchema)
    .array()
    .describe('Deviations the importer corrected or tolerated.'),
  'failures?': type(ImportMemosIssueSchema)
    .array()
    .describe('One entry per failed memo, with the reason.'),
}).describe('ImportMemosReport is the outcome of an import.')

export type ImportMemosReport = typeof ImportMemosReportSchema.infer

export const ImportMemosSpecSchema = type({
  'totalSize?': type('string').describe('Optional. Total size of the archive in bytes.'),
}).describe('ImportMemosSpec describes a new memo import upload.')

export type ImportMemosSpec = typeof ImportMemosSpecSchema.infer

export const ImportMemosRequestSchema = type({
  name: type('string').describe(
    'Required. The user who receives the memos. Must be the caller.\n Format: users/{user}',
  ),
  'spec?': ImportMemosSpecSchema.describe(
    'Starts a new upload. The same call may also carry data and finish_write.',
  ),
  'uploadId?': type('string').describe('Continues the upload identified by a previous response.'),
  writeOffset: type('string').describe(
    'Required. Zero-based byte offset at which data is written. Must equal the\n committed size, except when retrying the most recently accepted chunk\n with identical bytes and offset, which is accepted without writing again.',
  ),
  'data?': type('string').describe(
    'Optional. Archive bytes, at most max_chunk_size long. With no data and\n finish_write false, the call reports progress without writing, and\n write_offset is ignored.',
  ),
  'finishWrite?': type('boolean').describe(
    'Optional. Finish the upload after writing data. The committed size must\n then equal total_size. The archive is validated and, unless\n validate_only is set, imported. Any later call for an imported upload\n returns the same report.',
  ),
  'conflictPolicy?': type(
    "'CONFLICT_POLICY_UNSPECIFIED' | 'SKIP' | 'REPLACE' | 'DUPLICATE'",
  ).describe('Optional. Read on the finishing call that imports. Unspecified means SKIP.'),
  'validateOnly?': type('boolean').describe(
    'Optional. On a finishing call, validate the archive and return the plan\n without importing. The upload stays staged so a later finishing call can\n import it.',
  ),
}).describe('Request message for UserService.ImportMemos.')

export type ImportMemosRequest = typeof ImportMemosRequestSchema.infer

export const ImportMemosResponseSchema = type({
  'uploadId?': type('string').describe(
    'Opaque ID for subsequent calls. This is not a resource name.',
  ),
  'committedSize?': type('string').describe('Number of archive bytes committed so far.'),
  'maxChunkSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of data bytes accepted in one call.',
  ),
  'plan?': ImportMemosPlanSchema.describe(
    'What the import would do. Set by a finishing call with validate_only.',
  ),
  'report?': ImportMemosReportSchema.describe(
    'What the import did. Set by a finishing call that imported.',
  ),
}).describe('Response message for UserService.ImportMemos.')

export type ImportMemosResponse = typeof ImportMemosResponseSchema.infer

export const InstanceProfileChallengeSchema = type({
  'provider?': type('string').describe(
    'The challenge provider, which selects the widget the web app renders.',
  ),
  'siteKey?': type('string').describe("The provider's public site key for the widget."),
}).describe('Challenge describes a proof-of-humanity challenge widget.')

export type InstanceProfileChallenge = typeof InstanceProfileChallengeSchema.infer

export const InstanceProfileAIFeaturesSchema = type({
  'transcription?': type('boolean').describe('Whether AIService.Transcribe is available.'),
  'tagSuggestions?': type('boolean').describe('Whether AIService.SuggestTags is available.'),
  'semanticSearch?': type('boolean').describe(
    'Whether MemoService.SemanticSearchMemos is available.',
  ),
}).describe('AIFeatures says which AI features the instance can serve.')

export type InstanceProfileAIFeatures = typeof InstanceProfileAIFeaturesSchema.infer

export const InstanceProfileSchema = type({
  'version?': type('string').describe('The version of the running server.'),
  'commit?': type('string').describe('The build commit of the running server.'),
  'demo?': type('boolean').describe('Whether the instance runs in demo mode.'),
  'instanceUrl?': type('string').describe('The configured URL of the instance.'),
  'accessMode?': type(
    "'INSTANCE_ACCESS_MODE_UNSPECIFIED' | 'INSTANCE_ACCESS_MODE_PRIVATE' | 'INSTANCE_ACCESS_MODE_PUBLIC'",
  ).describe('Whether unauthenticated users may access instance content.'),
  'needsSetup?': type('boolean').describe(
    'Whether the instance has no users yet and requires initial setup (creating the first admin account).\n Unlike a null admin, this stays false once any user exists, so an instance that has lost its admins is not\n mistaken for a fresh install.',
  ),
  'admin?': UserSchema.describe(
    "The first administrator of the instance, for display purposes.\n Only set for signed-in callers; anonymous requests never receive it, so the admin's login identifier is not\n disclosed before authentication. May also be null on an instance that has lost all admins; use needs_setup to\n determine whether initial setup is required.",
  ),
  'challenge?': InstanceProfileChallengeSchema.describe(
    'The proof-of-humanity challenge required on signup and password sign-in.\n Absent when none is configured, which is the case on every self-hosted instance.',
  ),
  'aiFeatures?': InstanceProfileAIFeaturesSchema.describe(
    'The AI features that are ready to use, derived from the AI setting.\n Only set for signed-in callers.',
  ),
}).describe('InstanceProfile is the basic information about the instance.')

export type InstanceProfile = typeof InstanceProfileSchema.infer

export const InstanceStatsDatabaseStatsSchema = type({
  'driver?': type('string').describe('The database driver: "sqlite", "mysql" or "postgres".'),
  'sizeBytes?': type('string').describe('The database size in bytes. -1 if unavailable.'),
}).describe('DatabaseStats is the database size statistics.')

export type InstanceStatsDatabaseStats = typeof InstanceStatsDatabaseStatsSchema.infer

export const InstanceStatsSchema = type({
  'database?': InstanceStatsDatabaseStatsSchema.describe('The database size statistics.'),
  'localStorageBytes?': type('string').describe(
    'The recursive size of the data directory in bytes. -1 if unavailable.',
  ),
  'generatedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the snapshot was generated on the server.'),
}).describe("InstanceStats is a snapshot of the instance's resource usage.")

export type InstanceStats = typeof InstanceStatsSchema.infer

export const LinkedIdentitySchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the linked identity. {linked_identity} is\n the ID of the identity provider.\n Format: users/{user}/linkedIdentities/{linked_identity}',
  ),
  'identityProvider?': type('string').describe(
    'Output only. The resource name of the identity provider.\n Format: identity-providers/{idp}',
  ),
  'externalUid?': type('string').describe(
    'The external user identifier from the identity provider: the subject that\n signs in as this user. Set by signing in through the provider, or declared\n in a configuration file for a declared user.',
  ),
}).describe('LinkedIdentity is an SSO identity linked to a user account.')

export type LinkedIdentity = typeof LinkedIdentitySchema.infer

export const ListAIProviderModelsResponseSchema = type({
  'models?': type('string[]').describe(
    'The model identifiers the provider reports, sorted. Empty when the provider does not list its models.',
  ),
}).describe('Response message for AIService.ListAIProviderModels.')

export type ListAIProviderModelsResponse = typeof ListAIProviderModelsResponseSchema.infer

export const ListAIProviderTypesResponseSchema = type({
  'providerTypes?': type(AIProviderTypeInfoSchema)
    .array()
    .describe('Every supported type, in the order a picker should offer them.'),
}).describe('Response message for AIService.ListAIProviderTypes.')

export type ListAIProviderTypesResponse = typeof ListAIProviderTypesResponseSchema.infer

export const ListAttachmentsResponseSchema = type({
  'attachments?': type(AttachmentSchema).array().describe('The attachments.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for AttachmentService.ListAttachments.')

export type ListAttachmentsResponse = typeof ListAttachmentsResponseSchema.infer

export const ListIdentityProvidersResponseSchema = type({
  'identityProviders?': type(IdentityProviderSchema).array().describe('The identity providers.'),
}).describe('Response message for IdentityProviderService.ListIdentityProviders.')

export type ListIdentityProvidersResponse = typeof ListIdentityProvidersResponseSchema.infer

export const ListLinkedIdentitiesResponseSchema = type({
  'linkedIdentities?': type(LinkedIdentitySchema).array().describe('The linked identities.'),
}).describe('Response message for UserService.ListLinkedIdentities.')

export type ListLinkedIdentitiesResponse = typeof ListLinkedIdentitiesResponseSchema.infer

export const ListMemoAttachmentsResponseSchema = type({
  'attachments?': type(AttachmentSchema).array().describe('The attachments.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for MemoService.ListMemoAttachments.')

export type ListMemoAttachmentsResponse = typeof ListMemoAttachmentsResponseSchema.infer

export const ReactionSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the reaction.\n Format: memos/{memo}/reactions/{reaction}',
  ),
  'creator?': type('string').describe(
    'Output only. The resource name of the creator.\n Format: users/{user}',
  ),
  reactionType: type('string').describe(
    'Required. The reaction, such as an emoji ("👍", "❤️", "😄").',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. The creation time.'),
}).describe('Reaction is a reaction a user leaves on a memo.')

export type Reaction = typeof ReactionSchema.infer

export const ListMemoReactionsResponseSchema = type({
  'reactions?': type(ReactionSchema).array().describe('The reactions.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for MemoService.ListMemoReactions.')

export type ListMemoReactionsResponse = typeof ListMemoReactionsResponseSchema.infer

export const MemoRelationMemoRefSchema = type({
  name: type('string').describe('Required. The resource name of the memo.\n Format: memos/{memo}'),
  'snippet?': type('string').describe(
    'Output only. A plain-text snippet of the memo content. Empty in\n ListMemos responses.',
  ),
}).describe('MemoRef identifies a memo in a relation.')

export type MemoRelationMemoRef = typeof MemoRelationMemoRefSchema.infer

export const MemoRelationSchema = type({
  memo: MemoRelationMemoRefSchema.describe('Required. The source memo of the relation.'),
  relatedMemo: MemoRelationMemoRefSchema.describe('Required. The target memo of the relation.'),
  type: type("'TYPE_UNSPECIFIED' | 'REFERENCE'").describe('Required. The type of the relation.'),
}).describe('MemoRelation is a directed link from one memo to another.')

export type MemoRelation = typeof MemoRelationSchema.infer

export const ListMemoRelationsResponseSchema = type({
  'relations?': type(MemoRelationSchema).array().describe('The relations.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for MemoService.ListMemoRelations.')

export type ListMemoRelationsResponse = typeof ListMemoRelationsResponseSchema.infer

export const MemoShareSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the share. The {share} segment is the\n opaque token used in the share URL.\n Format: memos/{memo}/shares/{share}',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. The creation time.'),
  'expireTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Optional. The time after which the share link stops working. Must be in\n the future when set. If unset, the link never expires.',
  ),
}).describe(
  'MemoShare is an access grant that permits read-only access to a memo via an\n opaque bearer token.',
)

export type MemoShare = typeof MemoShareSchema.infer

export const ListMemoSharesResponseSchema = type({
  'memoShares?': type(MemoShareSchema).array().describe('The share links.'),
}).describe('Response message for MemoService.ListMemoShares.')

export type ListMemoSharesResponse = typeof ListMemoSharesResponseSchema.infer

export const MemoViewIconSchema = type({
  'emoji?': type('string').describe('A Unicode emoji sequence.'),
  'lucide?': type('string').describe('A canonical Lucide icon name, such as "leaf".'),
})

export type MemoViewIcon = typeof MemoViewIconSchema.infer

export const MemoViewSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
  ),
  title: type('string').describe('Required. The title of the memo view.'),
  filter: type('string').describe(
    'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
  ),
  'icon?': MemoViewIconSchema.describe(
    'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
  ),
}).describe("MemoView is a user's saved memo filter.")

export type MemoView = typeof MemoViewSchema.infer

export const ListMemoViewsResponseSchema = type({
  'memoViews?': type(MemoViewSchema).array().describe('The memo views.'),
}).describe('Response message for UserService.ListMemoViews.')

export type ListMemoViewsResponse = typeof ListMemoViewsResponseSchema.infer

export const LocationSchema = type({
  'placeholder?': type('string').describe('Optional. A human-readable label for the location.'),
  'latitude?': type('number').describe('Optional. The latitude of the location.'),
  'longitude?': type('number').describe('Optional. The longitude of the location.'),
}).describe('Location is a geographic location attached to a memo.')

export type Location = typeof LocationSchema.infer

export const MemoPropertySchema = type({
  'title?': type('string').describe(
    'The text of the H1 heading when it is the first block of the content.',
  ),
  'hasLink?': type('boolean').describe('Whether the content contains a link.'),
  'hasCode?': type('boolean').describe('Whether the content contains inline code or a code block.'),
  'hasTaskList?': type('boolean').describe('Whether the content contains a task list.'),
  'hasIncompleteTasks?': type('boolean').describe(
    'Whether the content contains an unchecked task.',
  ),
  'hasInlineImage?': type('boolean').describe('Whether the content contains a Markdown image.'),
}).describe('Property holds properties computed from the memo content.')

export type MemoProperty = typeof MemoPropertySchema.infer

export const MemoSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
  ),
  'creator?': type('string').describe(
    'Output only. The resource name of the creator.\n Format: users/{user}',
  ),
  'space?': type('string').describe(
    'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
  ),
  content: type('string').describe(
    "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
  ),
  'location?': LocationSchema.describe('Optional. The location of the memo.'),
  visibility: type(
    "'VISIBILITY_UNSPECIFIED' | 'PRIVATE' | 'PROTECTED' | 'PUBLIC' | 'SPACE'",
  ).describe(
    'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
  ),
  state: type("'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'").describe(
    'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
  ),
  'pinned?': type('boolean').describe(
    'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
  ),
  'attachments?': type(AttachmentSchema)
    .array()
    .describe('Optional. The attachments of the memo. Setting it replaces the full set.'),
  'relations?': type(MemoRelationSchema)
    .array()
    .describe('Optional. The relations of the memo in both directions.'),
  'reactions?': type(ReactionSchema).array().describe('Output only. The reactions to the memo.'),
  'parent?': type('string').describe(
    'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
  ),
  'tags?': type('string[]').describe('Output only. The tags extracted from the content.'),
  'property?': MemoPropertySchema.describe(
    'Output only. The properties computed from the content.',
  ),
  'snippet?': type('string').describe('Output only. A plain-text snippet of the content.'),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Optional. The creation time. Defaults to the current time when unset on\n creation.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Optional. The last update time. Defaults to the current time when unset on\n creation.',
  ),
  'commentCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of comments directly on this memo that the caller\n can read.',
  ),
}).describe('Memo is a Markdown note written by a user.')

export type Memo = typeof MemoSchema.infer

export const ListMemosResponseSchema = type({
  'memos?': type(MemoSchema).array().describe('The memos.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for MemoService.ListMemos.')

export type ListMemosResponse = typeof ListMemosResponseSchema.infer

export const ListPersonalAccessTokensResponseSchema = type({
  'personalAccessTokens?': type(PersonalAccessTokenSchema)
    .array()
    .describe('The personal access tokens, without their token values.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for UserService.ListPersonalAccessTokens.')

export type ListPersonalAccessTokensResponse = typeof ListPersonalAccessTokensResponseSchema.infer

export const SpaceIconSchema = type({
  'emoji?': type('string').describe('A Unicode emoji sequence.'),
  'lucide?': type('string').describe('A canonical Lucide icon name, such as "leaf".'),
}).describe('Icon is the display icon of a space.')

export type SpaceIcon = typeof SpaceIconSchema.infer

export const SpaceSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the space.\n Format: spaces/{space}',
  ),
  title: type('string').describe('Required. The human-readable title.'),
  'description?': type('string').describe('Optional. A description of the space.'),
  'icon?': SpaceIconSchema.describe(
    'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
  ),
  'currentUserRole?': type("'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'").describe(
    "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
  ),
  'memberCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
  ),
}).describe('Space is a collaboration boundary for placed memos.')

export type Space = typeof SpaceSchema.infer

export const SpaceInvitationSchema = type({
  'name?': type('string').describe(
    "Identifier. The resource name of the invitation. The invitation segment\n is the invitee's username.\n Format: spaces/{space}/invitations/{invitation}",
  ),
  invitee: type('string').describe('Required. The invited user.\n Format: users/{user}'),
  role: type("'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'").describe(
    'Required. The role the user receives after accepting the invitation.',
  ),
  'space?': SpaceSchema.describe(
    'Output only. The space the user is invited to, as metadata only. This lets\n an invitee understand the invitation without membership-based GetSpace\n access.',
  ),
}).describe('SpaceInvitation is a pending invitation for an existing user to join a space.')

export type SpaceInvitation = typeof SpaceInvitationSchema.infer

export const ListSpaceInvitationsResponseSchema = type({
  'spaceInvitations?': type(SpaceInvitationSchema)
    .array()
    .describe('The pending invitations for the space.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for SpaceService.ListSpaceInvitations.')

export type ListSpaceInvitationsResponse = typeof ListSpaceInvitationsResponseSchema.infer

export const SpaceMemberSchema = type({
  'name?': type('string').describe(
    "Identifier. The resource name of the membership. The member segment is\n the member's username.\n Format: spaces/{space}/members/{member}",
  ),
  user: type('string').describe('Required. The member user.\n Format: users/{user}'),
  role: type("'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'").describe(
    "Required. The member's role within this space.",
  ),
}).describe("SpaceMember is a user's membership and governance role in a space.")

export type SpaceMember = typeof SpaceMemberSchema.infer

export const ListSpaceMembersResponseSchema = type({
  'spaceMembers?': type(SpaceMemberSchema).array().describe('The members of the space.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for SpaceService.ListSpaceMembers.')

export type ListSpaceMembersResponse = typeof ListSpaceMembersResponseSchema.infer

export const ListSpacesResponseSchema = type({
  'spaces?': type(SpaceSchema).array().describe('The spaces of which the caller is a member.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for SpaceService.ListSpaces.')

export type ListSpacesResponse = typeof ListSpacesResponseSchema.infer

export const UserNotificationMemoCommentPayloadSchema = type({
  'memo?': type('string').describe('The comment memo.\n Format: memos/{memo}'),
  'relatedMemo?': type('string').describe('The memo that was commented on.\n Format: memos/{memo}'),
  'memoSnippet?': type('string').describe('Preview text of the comment memo.'),
  'relatedMemoSnippet?': type('string').describe('Preview text of the related memo.'),
}).describe('MemoCommentPayload holds the details of a MEMO_COMMENT notification.')

export type UserNotificationMemoCommentPayload =
  typeof UserNotificationMemoCommentPayloadSchema.infer

export const UserNotificationMemoMentionPayloadSchema = type({
  'memo?': type('string').describe('The memo that contains the mention.\n Format: memos/{memo}'),
  'relatedMemo?': type('string').describe(
    'The related parent memo when the mention was created in a comment.\n Format: memos/{memo}',
  ),
  'memoSnippet?': type('string').describe('Preview text of the memo that contains the mention.'),
  'relatedMemoSnippet?': type('string').describe('Preview text of the related parent memo.'),
}).describe('MemoMentionPayload holds the details of a MEMO_MENTION notification.')

export type UserNotificationMemoMentionPayload =
  typeof UserNotificationMemoMentionPayloadSchema.infer

export const UserNotificationSpaceInvitationPayloadSchema = type({
  'spaceInvitation?': type('string').describe(
    'The invitation.\n Format: spaces/{space}/invitations/{invitation}',
  ),
  'space?': SpaceSchema.describe('The read-only Space summary carried by the invitation.'),
  'role?': type("'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'").describe(
    'The role the invitation offers.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'ACCEPTED'").describe(
    'The current state of the invitation for the receiver.',
  ),
}).describe('SpaceInvitationPayload holds the details of a SPACE_INVITATION\n notification.')

export type UserNotificationSpaceInvitationPayload =
  typeof UserNotificationSpaceInvitationPayloadSchema.infer

export const UserNotificationSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the notification.\n Format: users/{user}/notifications/{notification}',
  ),
  'sender?': type('string').describe(
    'Output only. The user who caused the notification.\n Format: users/{user}',
  ),
  'senderUser?': UserSchema.describe('Output only. The sender user details.'),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'MEMO_COMMENT' | 'MEMO_MENTION' | 'SPACE_INVITATION'",
  ).describe('Output only. The type of the notification.'),
  'memoComment?': UserNotificationMemoCommentPayloadSchema.describe(
    'Output only. Details of a MEMO_COMMENT notification.',
  ),
  'memoMention?': UserNotificationMemoMentionPayloadSchema.describe(
    'Output only. Details of a MEMO_MENTION notification.',
  ),
  'spaceInvitation?': UserNotificationSpaceInvitationPayloadSchema.describe(
    'Output only. Details of a SPACE_INVITATION notification.',
  ),
  'status?': type("'STATUS_UNSPECIFIED' | 'UNREAD' | 'ARCHIVED'").describe(
    'Optional. The status of the notification.',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. The creation timestamp.'),
}).describe('UserNotification is a notification delivered to a user.')

export type UserNotification = typeof UserNotificationSchema.infer

export const ListUserNotificationsResponseSchema = type({
  'notifications?': type(UserNotificationSchema).array().describe('The notifications.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for UserService.ListUserNotifications.')

export type ListUserNotificationsResponse = typeof ListUserNotificationsResponseSchema.infer

export const UserSettingGeneralSettingSchema = type({
  'locale?': type('string').describe('Optional. The preferred locale of the user.'),
  'memoVisibility?': type('string').describe(
    'Optional. The default visibility of new memos: PRIVATE, PROTECTED or\n PUBLIC.',
  ),
  'theme?': type('string').describe(
    'Optional. The preferred theme of the user. This references a CSS file in\n the web/public/themes/ directory. If not set, the default theme is used.',
  ),
  'saveMediaMetadata?': type('boolean').describe(
    'Optional. Whether the official client should save metadata from future\n media uploads.',
  ),
}).describe('GeneralSetting holds general user preferences.')

export type UserSettingGeneralSetting = typeof UserSettingGeneralSettingSchema.infer

export const UserWebhookSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
  ),
  'displayName?': type('string').describe('A human-readable name for the webhook.'),
  'url?': type('string').describe('The URL the webhook request is sent to. Required on create.'),
  'signingSecret?': type('string').describe(
    'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
  ),
  'signingSecretSet?': type('boolean').describe(
    'Output only. Whether a signing secret is configured for this webhook.',
  ),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. The creation timestamp. Currently never set.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Output only. The last update timestamp. Currently never set.'),
}).describe('UserWebhook is a webhook owned by a user.')

export type UserWebhook = typeof UserWebhookSchema.infer

export const UserSettingWebhooksSettingSchema = type({
  'webhooks?': type(UserWebhookSchema).array().describe("The user's webhooks."),
}).describe("WebhooksSetting holds a user's webhooks.")

export type UserSettingWebhooksSetting = typeof UserSettingWebhooksSettingSchema.infer

export const UserSettingTagMetadataSchema = type({
  'backgroundColor?': ColorSchema.describe(
    'Optional. The background color of the tag label. When unset, the default\n tag color is used.',
  ),
  'blurContent?': type('boolean').describe(
    'Optional. Whether memos with this tag have their content blurred.',
  ),
}).describe('TagMetadata holds user-specific display rules for a tag.')

export type UserSettingTagMetadata = typeof UserSettingTagMetadataSchema.infer

export const UserSettingTagsSettingSchema = type({
  'tags?': type({ '[string]': UserSettingTagMetadataSchema }).describe(
    'Optional. Map of tag name pattern to tag metadata. Each key is treated as\n an anchored regular expression (^pattern$).',
  ),
}).describe('TagsSetting holds user-specific tag metadata.')

export type UserSettingTagsSetting = typeof UserSettingTagsSettingSchema.infer

export const UserSettingEditorSettingSchema = type({
  'sourceMode?': type('boolean').describe(
    'Optional. Whether the official client\'s memo editor uses source mode,\n which shows and edits memos as Markdown text instead of formatted text.\n The official client calls this "Markdown mode".',
  ),
}).describe("EditorSetting holds the user's memo editor preferences.")

export type UserSettingEditorSetting = typeof UserSettingEditorSettingSchema.infer

export const UserSettingSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the user setting. {setting} is the\n setting key, such as GENERAL.\n Format: users/{user}/settings/{setting}',
  ),
  'generalSetting?': UserSettingGeneralSettingSchema.describe('The value of the GENERAL setting.'),
  'webhooksSetting?': UserSettingWebhooksSettingSchema.describe(
    'The value of the WEBHOOKS setting.',
  ),
  'tagsSetting?': UserSettingTagsSettingSchema.describe('The value of the TAGS setting.'),
  'editorSetting?': UserSettingEditorSettingSchema.describe('The value of the EDITOR setting.'),
}).describe("UserSetting is one group of a user's preferences, identified by its key.")

export type UserSetting = typeof UserSettingSchema.infer

export const ListUserSettingsResponseSchema = type({
  'userSettings?': type(UserSettingSchema).array().describe('The user settings.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for UserService.ListUserSettings.')

export type ListUserSettingsResponse = typeof ListUserSettingsResponseSchema.infer

export const ListUserSpaceInvitationsResponseSchema = type({
  'spaceInvitations?': type(SpaceInvitationSchema)
    .array()
    .describe('The pending invitations received by the user.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for SpaceService.ListUserSpaceInvitations.')

export type ListUserSpaceInvitationsResponse = typeof ListUserSpaceInvitationsResponseSchema.infer

export const UserStatsMemoTypeStatsSchema = type({
  'linkCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of memos that contain a link.',
  ),
  'codeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of memos that contain code.',
  ),
  'todoCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of memos that contain a task list.',
  ),
  'undoCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of memos that contain incomplete tasks.',
  ),
}).describe('MemoTypeStats counts memos by the kind of content they contain.')

export type UserStatsMemoTypeStats = typeof UserStatsMemoTypeStatsSchema.infer

export const UserStatsSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the user statistics singleton.\n Format: users/{user}/stats',
  ),
  'totalMemoCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of counted memos.',
  ),
  'memoTypeStats?': UserStatsMemoTypeStatsSchema.describe(
    'The number of counted memos by content type.',
  ),
  'tagCounts?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe('The number of counted memos per tag.'),
  'pinnedMemos?': type('string[]').describe(
    'The pinned memos among the counted memos.\n Format: memos/{memo}',
  ),
  'memoCreatedTimestamps?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .array()
    .describe('The creation timestamps of the counted memos, one per memo.'),
  'memoUpdatedTimestamps?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .array()
    .describe(
      "The latest update timestamps of the counted memos (one per memo, mirrors\n memo_created_timestamps). Used by the activity heatmap when the client's\n view is set to update_time basis.",
    ),
  'attachmentStorageBytes?': type('string').describe(
    "Output only. Total persisted attachment size in bytes, including unlinked\n uploads and attachments in all spaces. Excludes temporary uploads and\n derived files. Returned only by GetUserStats for the authenticated user's\n own stats, independently of the request's memo filter.",
  ),
}).describe(
  "UserStats is a summary of a user's memos. Comments are counted unless the\n filter excludes them with `parent == null`.",
)

export type UserStats = typeof UserStatsSchema.infer

export const ListUserStatsResponseSchema = type({
  'userStats?': type(UserStatsSchema).array().describe('The statistics, one entry per user.'),
}).describe('Response message for UserService.ListUserStats.')

export type ListUserStatsResponse = typeof ListUserStatsResponseSchema.infer

export const ListUserWebhooksResponseSchema = type({
  'webhooks?': type(UserWebhookSchema).array().describe('The webhooks.'),
}).describe('Response message for UserService.ListUserWebhooks.')

export type ListUserWebhooksResponse = typeof ListUserWebhooksResponseSchema.infer

export const ListUsersResponseSchema = type({
  'users?': type(UserSchema).array().describe('The users.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for UserService.ListUsers.')

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const RefreshTokenRequestSchema = type({}).describe(
  'Request message for AuthService.RefreshToken.\n It has no fields: the refresh token is read from the HttpOnly cookie.',
)

export type RefreshTokenRequest = typeof RefreshTokenRequestSchema.infer

export const RefreshTokenResponseSchema = type({
  'accessToken?': type('string').describe('The new short-lived access token.'),
  'accessTokenExpireTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the new access token expires.'),
}).describe('Response message for AuthService.RefreshToken.')

export type RefreshTokenResponse = typeof RefreshTokenResponseSchema.infer

export const ReorderMemoViewsRequestSchema = type({
  parent: type('string').describe(
    'Required. The user whose memo views are reordered.\n Format: users/{user}',
  ),
  names: type('string[]').describe(
    "Required. The resource names of all the user's memo views, in the new\n order. The service rejects a list that omits a memo view, repeats one, or\n names one the user does not have.\n Format: users/{user}/views/{view}",
  ),
}).describe('Request message for UserService.ReorderMemoViews.')

export type ReorderMemoViewsRequest = typeof ReorderMemoViewsRequestSchema.infer

export const ReorderMemoViewsResponseSchema = type({
  'memoViews?': type(MemoViewSchema).array().describe('The memo views in their new order.'),
}).describe('Response message for UserService.ReorderMemoViews.')

export type ReorderMemoViewsResponse = typeof ReorderMemoViewsResponseSchema.infer

export const SemanticSearchMemosResponseSchema = type({
  'memos?': type(MemoSchema).array().describe('The memos, closest to the query in meaning first.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page. Empty when there are no more pages.',
  ),
}).describe('Response message for MemoService.SemanticSearchMemos.')

export type SemanticSearchMemosResponse = typeof SemanticSearchMemosResponseSchema.infer

export const SetMemoAttachmentsRequestSchema = type({
  name: type('string').describe('Required. The resource name of the memo.\n Format: memos/{memo}'),
  attachments: type(AttachmentSchema)
    .array()
    .describe('Required. The complete set of attachments for the memo.'),
}).describe('Request message for MemoService.SetMemoAttachments.')

export type SetMemoAttachmentsRequest = typeof SetMemoAttachmentsRequestSchema.infer

export const SetMemoRelationsRequestSchema = type({
  name: type('string').describe('Required. The resource name of the memo.\n Format: memos/{memo}'),
  relations: type(MemoRelationSchema)
    .array()
    .describe('Required. The complete set of relations for the memo.'),
}).describe('Request message for MemoService.SetMemoRelations.')

export type SetMemoRelationsRequest = typeof SetMemoRelationsRequestSchema.infer

export const SignInRequestPasswordCredentialsSchema = type({
  username: type('string').describe('Required. The username to sign in with.'),
  password: type('string').describe('Required. The password to sign in with.'),
}).describe(
  'PasswordCredentials are a username and password.\n Regular users cannot use them when the instance disallows password sign-in.',
)

export type SignInRequestPasswordCredentials = typeof SignInRequestPasswordCredentialsSchema.infer

export const SignInRequestSsoCredentialsSchema = type({
  identityProvider: type('string').describe(
    'Required. The resource name of the identity provider.\n Format: identity-providers/{idp}',
  ),
  code: type('string').describe(
    'Required. The authorization code returned by the identity provider.',
  ),
  redirectUri: type('string').describe(
    "Required. The redirect URI used in the authorization request.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
  ),
  'codeVerifier?': type('string').describe(
    'Optional. The PKCE code verifier (RFC 7636). Set it when the authorization request used a code challenge.',
  ),
}).describe(
  'SsoCredentials are the result of an OAuth2 authorization code flow with an identity provider.\n A first sign-in creates a local user unless the instance disallows user registration.',
)

export type SignInRequestSsoCredentials = typeof SignInRequestSsoCredentialsSchema.infer

export const SignInRequestSchema = type({
  'passwordCredentials?': SignInRequestPasswordCredentialsSchema.describe(
    'Username and password credentials.',
  ),
  'ssoCredentials?': SignInRequestSsoCredentialsSchema.describe(
    'SSO credentials from an OAuth2 authorization code flow.',
  ),
}).describe('Request message for AuthService.SignIn.')

export type SignInRequest = typeof SignInRequestSchema.infer

export const SignInResponseSchema = type({
  'user?': UserSchema.describe('The signed-in user.'),
  'accessToken?': type('string').describe(
    'The short-lived access token for API requests.\n Keep it in memory only, not in localStorage.',
  ),
  'accessTokenExpireTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the access token expires.\n Call RefreshToken before this time.'),
}).describe('Response message for AuthService.SignIn.')

export type SignInResponse = typeof SignInResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
  ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
  ),
  'details?': type(GoogleProtobufAnySchema)
    .array()
    .describe(
      'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
    ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const SuggestTagsRequestSchema = type({
  content: type('string').describe('The current Markdown draft, up to 64 KiB.'),
  'candidateTags?': type('string[]').describe(
    'Optional vocabulary to prefer. Supply up to 64 tag values without the leading hash, each at most 256 bytes.\n Values that are not valid tags are ignored.',
  ),
}).describe('Request message for AIService.SuggestTags.')

export type SuggestTagsRequest = typeof SuggestTagsRequestSchema.infer

export const SuggestTagsResponseSchema = type({
  'tags?': type('string[]').describe(
    'Up to three matching candidates, most relevant first. If none fit, this may contain one new tag.\n Values omit the leading hash and exclude tags already in the draft. The list may be empty.',
  ),
}).describe('Response message for AIService.SuggestTags.')

export type SuggestTagsResponse = typeof SuggestTagsResponseSchema.infer

export const TestInstanceEmailSettingRequestSchema = type({
  'email?': NotificationSettingEmailSettingSchema.describe(
    'Optional. The SMTP settings to test. If omitted, the stored notification email setting is used. An empty\n password reuses the stored password when the connection settings are unchanged.',
  ),
  'recipientEmail?': type('string').describe(
    "Optional. The recipient email address. If omitted, the current user's email address is used.",
  ),
}).describe('Request message for InstanceService.TestInstanceEmailSetting.')

export type TestInstanceEmailSettingRequest = typeof TestInstanceEmailSettingRequestSchema.infer

export const TranscriptionAudioSchema = type({
  'content?': type('string').describe('Input only. Inline audio bytes, at most 25 MiB.'),
  'uri?': type('string').describe(
    'URI of the audio content. Reserved for future use; the service rejects requests that set it.',
  ),
  'filename?': type('string').describe('Optional. The uploaded filename, at most 255 characters.'),
  'contentType?': type('string').describe(
    'Optional. The MIME type of the audio. If empty, the service detects it from the content.',
  ),
}).describe('TranscriptionAudio is the audio input for a transcription.')

export type TranscriptionAudio = typeof TranscriptionAudioSchema.infer

export const TranscribeRequestSchema = type({
  audio: TranscriptionAudioSchema.describe('Required. The audio to transcribe.'),
}).describe('Request message for AIService.Transcribe.')

export type TranscribeRequest = typeof TranscribeRequestSchema.infer

export const TranscribeResponseSchema = type({
  'text?': type('string').describe('The transcribed text.'),
}).describe('Response message for AIService.Transcribe.')

export type TranscribeResponse = typeof TranscribeResponseSchema.infer

export const UploadAttachmentSpecSchema = type({
  attachment: AttachmentSchema.describe(
    'Required. Metadata for the attachment to create. content must be empty; file bytes are sent in data.',
  ),
  'attachmentId?': type('string').describe(
    'Optional. The ID to use for the attachment. If empty, a unique ID is generated.\n Format: ^[a-zA-Z0-9]([a-zA-Z0-9-]{0,34}[a-zA-Z0-9])?$',
  ),
  'totalSize?': type('string').describe(
    'Optional. Total size of the file in bytes before media processing. Zero represents an empty file.',
  ),
  'replaceAttachment?': type('string').describe(
    'Optional. The name of an existing attachment whose content the finished upload replaces, instead of creating one.\n The attachment keeps its name, memo and creation time; its filename, type, size and media metadata come from this\n upload, and its cached thumbnail is dropped. attachment_id and attachment.memo must be empty. Only the uploader of\n the attachment or an admin may replace it. An external link or part of a motion photo cannot be replaced.\n Format: attachments/{attachment}',
  ),
}).describe(
  'UploadAttachmentSpec describes the attachment that a new upload creates, or whose content it replaces.',
)

export type UploadAttachmentSpec = typeof UploadAttachmentSpecSchema.infer

export const UploadAttachmentRequestSchema = type({
  'spec?': UploadAttachmentSpecSchema.describe(
    'Starts a new upload. The same call may also carry data and finish_write.',
  ),
  'uploadId?': type('string').describe('Continues the upload identified by a previous response.'),
  writeOffset: type('string').describe(
    'Required. Zero-based byte offset at which data is written. Must equal the committed size, except when retrying\n the most recently accepted chunk with identical bytes and offset, which is accepted without writing again.',
  ),
  'data?': type('string').describe(
    'Optional. File bytes, at most max_chunk_size long. With no data and finish_write false, the call reports\n progress without writing, and write_offset is ignored.',
  ),
  'finishWrite?': type('boolean').describe(
    'Optional. Finalize the upload after writing data. The committed size must then equal total_size. Any later call\n for the same upload_id returns the created attachment.',
  ),
}).describe('Request message for AttachmentService.UploadAttachment.')

export type UploadAttachmentRequest = typeof UploadAttachmentRequestSchema.infer

export const UploadAttachmentResponseSchema = type({
  'uploadId?': type('string').describe(
    'Opaque ID for subsequent calls. This is not a resource name.',
  ),
  'committedSize?': type('string').describe('Number of file bytes committed so far.'),
  'maxChunkSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of data bytes accepted in one call.',
  ),
  'attachment?': AttachmentSchema.describe(
    'The created attachment. Set once the upload has been finalized.',
  ),
}).describe('Response message for AttachmentService.UploadAttachment.')

export type UploadAttachmentResponse = typeof UploadAttachmentResponseSchema.infer

export const UpsertMemoReactionRequestSchema = type({
  parent: type('string').describe(
    'Required. The resource name of the memo.\n Format: memos/{memo}',
  ),
  reaction: ReactionSchema.describe(
    'Required. The reaction to upsert. Only reaction_type is used.',
  ),
}).describe('Request message for MemoService.UpsertMemoReaction.')

export type UpsertMemoReactionRequest = typeof UpsertMemoReactionRequestSchema.infer

export const UserUsageLimitsSchema = type({
  'memoCount?': type('string').describe('The number of memos the user may have created.'),
  'memoContentBytes?': type('string').describe("The UTF-8 size in bytes of one memo's content."),
  'storageBytes?': type('string').describe("The total size in bytes of the user's uploads."),
  'uploadBytes?': type('string').describe('The size in bytes of one uploaded file.'),
}).describe('Limits is the limit for each metric. An unset limit is unlimited, as is 0.')

export type UserUsageLimits = typeof UserUsageLimitsSchema.infer

export const UserUsageSchema = type({
  'name?': type('string').describe(
    'Identifier. The resource name of the user usage singleton.\n Format: users/{user}/usage',
  ),
  'memoCount?': type('string').describe(
    'The number of memos the user created, including comments, archived\n memos, and memos in Spaces.',
  ),
  'storageBytes?': type('string').describe(
    "The total size in bytes of the user's uploads, including uploads not\n attached to a memo. External links do not count.",
  ),
  'limits?': UserUsageLimitsSchema.describe(
    'The limit set in effect: the first USAGE_LIMITS entry that names the\n user, or the default. An unset limit is unlimited.',
  ),
  'limitIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The position of the entry in effect in the USAGE_LIMITS setting, starting\n at 0. The default is the last entry.',
  ),
}).describe("UserUsage is a user's usage and the limit set in effect for the user.")

export type UserUsage = typeof UserUsageSchema.infer

export const getApiAiEmbeddingIndexStatusHandler = defineHandler({
  response: { '~standard': EmbeddingIndexStatusSchema['~standard'] },
})

export const getApiAiProviderTypesHandler = defineHandler({
  response: { '~standard': ListAIProviderTypesResponseSchema['~standard'] },
})

export const getApiAiProvidersProviderIdModelsHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  response: { '~standard': ListAIProviderModelsResponseSchema['~standard'] },
})

export const postApiAiSuggestTagsHandler = defineHandler({
  json: { '~standard': SuggestTagsRequestSchema['~standard'] },
  response: { '~standard': SuggestTagsResponseSchema['~standard'] },
})

export const postApiAiTranscribeHandler = defineHandler({
  json: { '~standard': TranscribeRequestSchema['~standard'] },
  response: { '~standard': TranscribeResponseSchema['~standard'] },
})

export const getApiAttachmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAttachmentsResponseSchema['~standard'] },
})

export const postApiAttachmentsHandler = defineHandler({
  query: { '~standard': type({ 'attachmentId?': 'string' })['~standard'] },
  json: { '~standard': AttachmentSchema['~standard'] },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const getApiAttachmentsAttachmentHandler = defineHandler({
  param: { '~standard': type({ attachment: 'string' })['~standard'] },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const deleteApiAttachmentsAttachmentHandler = defineHandler({
  param: { '~standard': type({ attachment: 'string' })['~standard'] },
})

export const patchApiAttachmentsAttachmentHandler = defineHandler({
  param: { '~standard': type({ attachment: 'string' })['~standard'] },
  query: { '~standard': type({ 'updateMask?': 'string' })['~standard'] },
  json: { '~standard': AttachmentSchema['~standard'] },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const postApiAttachmentsBatchDeleteHandler = defineHandler({
  json: { '~standard': BatchDeleteAttachmentsRequestSchema['~standard'] },
})

export const postApiAttachmentsUploadHandler = defineHandler({
  json: { '~standard': UploadAttachmentRequestSchema['~standard'] },
  response: { '~standard': UploadAttachmentResponseSchema['~standard'] },
})

export const getApiAuthMeHandler = defineHandler({
  response: { '~standard': GetCurrentUserResponseSchema['~standard'] },
})

export const postApiAuthRefreshHandler = defineHandler({
  json: { '~standard': RefreshTokenRequestSchema['~standard'] },
  response: { '~standard': RefreshTokenResponseSchema['~standard'] },
})

export const postApiAuthSigninHandler = defineHandler({
  json: { '~standard': SignInRequestSchema['~standard'] },
  response: { '~standard': SignInResponseSchema['~standard'] },
})

export const postApiAuthSignoutHandler = defineHandler({})

export const getApiIdentityProvidersHandler = defineHandler({
  response: { '~standard': ListIdentityProvidersResponseSchema['~standard'] },
})

export const postApiIdentityProvidersHandler = defineHandler({
  query: { '~standard': type({ 'identityProviderId?': 'string' })['~standard'] },
  json: { '~standard': IdentityProviderSchema['~standard'] },
  response: { '~standard': IdentityProviderSchema['~standard'] },
})

export const getApiIdentityProvidersIdentityProviderHandler = defineHandler({
  param: { '~standard': type({ 'identity-provider': 'string' })['~standard'] },
  response: { '~standard': IdentityProviderSchema['~standard'] },
})

export const deleteApiIdentityProvidersIdentityProviderHandler = defineHandler({
  param: { '~standard': type({ 'identity-provider': 'string' })['~standard'] },
})

export const patchApiIdentityProvidersIdentityProviderHandler = defineHandler({
  param: { '~standard': type({ 'identity-provider': 'string' })['~standard'] },
  query: { '~standard': type({ 'updateMask?': 'string' })['~standard'] },
  json: { '~standard': IdentityProviderSchema['~standard'] },
  response: { '~standard': IdentityProviderSchema['~standard'] },
})

export const getApiInstanceConfigurationHandler = defineHandler({
  response: { '~standard': ConfigurationStatusSchema['~standard'] },
})

export const getApiInstanceProfileHandler = defineHandler({
  response: { '~standard': InstanceProfileSchema['~standard'] },
})

export const postApiInstanceSettingsNotificationTestEmailHandler = defineHandler({
  json: { '~standard': TestInstanceEmailSettingRequestSchema['~standard'] },
})

export const postApiInstanceSettingsBatchGetHandler = defineHandler({
  json: { '~standard': BatchGetInstanceSettingsRequestSchema['~standard'] },
  response: { '~standard': BatchGetInstanceSettingsResponseSchema['~standard'] },
})

export const getApiInstanceStatsHandler = defineHandler({
  response: { '~standard': InstanceStatsSchema['~standard'] },
})

export const getApiInstanceInstanceHandler = defineHandler({
  param: { '~standard': type({ instance: 'string' })['~standard'] },
  response: { '~standard': InstanceSettingSchema['~standard'] },
})

export const patchApiInstanceInstanceHandler = defineHandler({
  param: { '~standard': type({ instance: 'string' })['~standard'] },
  query: { '~standard': type({ 'updateMask?': 'string' })['~standard'] },
  json: { '~standard': InstanceSettingSchema['~standard'] },
  response: { '~standard': InstanceSettingSchema['~standard'] },
})

export const getApiMemosHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': "'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'",
    })['~standard'],
  },
  response: { '~standard': ListMemosResponseSchema['~standard'] },
})

export const postApiMemosHandler = defineHandler({
  query: { '~standard': type({ 'memoId?': 'string' })['~standard'] },
  json: { '~standard': MemoSchema['~standard'] },
  response: { '~standard': MemoSchema['~standard'] },
})

export const getApiMemosLinkMetadataHandler = defineHandler({
  query: { '~standard': type({ 'url?': 'string' })['~standard'] },
  response: { '~standard': LinkMetadataSchema['~standard'] },
})

export const postApiMemosLinkMetadataBatchGetHandler = defineHandler({
  json: { '~standard': BatchGetLinkMetadataRequestSchema['~standard'] },
  response: { '~standard': BatchGetLinkMetadataResponseSchema['~standard'] },
})

export const getApiMemosMemoHandler = defineHandler({
  param: { '~standard': type({ memo: 'string' })['~standard'] },
  response: { '~standard': MemoSchema['~standard'] },
})

export const deleteApiMemosMemoHandler = defineHandler({
  param: { '~standard': type({ memo: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const patchApiMemosMemoHandler = defineHandler({
  param: { '~standard': type({ memo: 'string' })['~standard'] },
  query: { '~standard': type({ 'updateMask?': 'string' })['~standard'] },
  json: { '~standard': MemoSchema['~standard'] },
  response: { '~standard': MemoSchema['~standard'] },
})

export const getApiMemosMemoAttachmentsHandler = defineHandler({
  param: { '~standard': type({ memo: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMemoAttachmentsResponseSchema['~standard'] },
})

export const patchApiMemosMemoAttachmentsHandler = defineHandler({
  param: { '~standard': type({ memo: 'string' })['~standard'] },
  json: { '~standard': SetMemoAttachmentsRequestSchema['~standard'] },
})

export const getApiMemosMemoReactionsHandler = defineHandler({
  param: { '~standard': type({ memo: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMemoReactionsResponseSchema['~standard'] },
})

export const postApiMemosMemoReactionsHandler = defineHandler({
  param: { '~standard': type({ memo: 'string' })['~standard'] },
  json: { '~standard': UpsertMemoReactionRequestSchema['~standard'] },
  response: { '~standard': ReactionSchema['~standard'] },
})

export const deleteApiMemosMemoReactionsReactionHandler = defineHandler({
  param: { '~standard': type({ memo: 'string', reaction: 'string' })['~standard'] },
})

export const getApiMemosMemoRelationsHandler = defineHandler({
  param: { '~standard': type({ memo: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMemoRelationsResponseSchema['~standard'] },
})

export const patchApiMemosMemoRelationsHandler = defineHandler({
  param: { '~standard': type({ memo: 'string' })['~standard'] },
  json: { '~standard': SetMemoRelationsRequestSchema['~standard'] },
})

export const getApiMemosMemoSharesHandler = defineHandler({
  param: { '~standard': type({ memo: 'string' })['~standard'] },
  response: { '~standard': ListMemoSharesResponseSchema['~standard'] },
})

export const postApiMemosMemoSharesHandler = defineHandler({
  param: { '~standard': type({ memo: 'string' })['~standard'] },
  json: { '~standard': MemoShareSchema['~standard'] },
  response: { '~standard': MemoShareSchema['~standard'] },
})

export const deleteApiMemosMemoSharesShareHandler = defineHandler({
  param: { '~standard': type({ memo: 'string', share: 'string' })['~standard'] },
})

export const getApiMemosSemanticSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
      'filter?': 'string',
      'state?': "'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'",
    })['~standard'],
  },
  response: { '~standard': SemanticSearchMemosResponseSchema['~standard'] },
})

export const getApiSharesShareTokenMemoHandler = defineHandler({
  param: { '~standard': type({ shareToken: 'string' })['~standard'] },
  response: { '~standard': MemoSchema['~standard'] },
})

export const getApiSpacesHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSpacesResponseSchema['~standard'] },
})

export const postApiSpacesHandler = defineHandler({
  query: { '~standard': type({ 'spaceId?': 'string' })['~standard'] },
  json: { '~standard': SpaceSchema['~standard'] },
  response: { '~standard': SpaceSchema['~standard'] },
})

export const getApiSpacesSpaceHandler = defineHandler({
  param: { '~standard': type({ space: 'string' })['~standard'] },
  response: { '~standard': SpaceSchema['~standard'] },
})

export const deleteApiSpacesSpaceHandler = defineHandler({
  param: { '~standard': type({ space: 'string' })['~standard'] },
})

export const patchApiSpacesSpaceHandler = defineHandler({
  param: { '~standard': type({ space: 'string' })['~standard'] },
  query: { '~standard': type({ 'updateMask?': 'string' })['~standard'] },
  json: { '~standard': SpaceSchema['~standard'] },
  response: { '~standard': SpaceSchema['~standard'] },
})

export const getApiSpacesSpaceInvitationsHandler = defineHandler({
  param: { '~standard': type({ space: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSpaceInvitationsResponseSchema['~standard'] },
})

export const postApiSpacesSpaceInvitationsHandler = defineHandler({
  param: { '~standard': type({ space: 'string' })['~standard'] },
  json: { '~standard': SpaceInvitationSchema['~standard'] },
  response: { '~standard': SpaceInvitationSchema['~standard'] },
})

export const getApiSpacesSpaceInvitationsInvitationHandler = defineHandler({
  param: { '~standard': type({ space: 'string', invitation: 'string' })['~standard'] },
  response: { '~standard': SpaceInvitationSchema['~standard'] },
})

export const deleteApiSpacesSpaceInvitationsInvitationHandler = defineHandler({
  param: { '~standard': type({ space: 'string', invitation: 'string' })['~standard'] },
})

export const postApiSpacesSpaceInvitationsInvitationAcceptHandler = defineHandler({
  param: { '~standard': type({ space: 'string', invitation: 'string' })['~standard'] },
  json: { '~standard': AcceptSpaceInvitationRequestSchema['~standard'] },
  response: { '~standard': SpaceMemberSchema['~standard'] },
})

export const postApiSpacesSpaceInvitationsInvitationDeclineHandler = defineHandler({
  param: { '~standard': type({ space: 'string', invitation: 'string' })['~standard'] },
  json: { '~standard': DeclineSpaceInvitationRequestSchema['~standard'] },
})

export const getApiSpacesSpaceMembersHandler = defineHandler({
  param: { '~standard': type({ space: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSpaceMembersResponseSchema['~standard'] },
})

export const getApiSpacesSpaceMembersMemberHandler = defineHandler({
  param: { '~standard': type({ space: 'string', member: 'string' })['~standard'] },
  response: { '~standard': SpaceMemberSchema['~standard'] },
})

export const deleteApiSpacesSpaceMembersMemberHandler = defineHandler({
  param: { '~standard': type({ space: 'string', member: 'string' })['~standard'] },
})

export const patchApiSpacesSpaceMembersMemberHandler = defineHandler({
  param: { '~standard': type({ space: 'string', member: 'string' })['~standard'] },
  query: { '~standard': type({ 'updateMask?': 'string' })['~standard'] },
  json: { '~standard': SpaceMemberSchema['~standard'] },
  response: { '~standard': SpaceMemberSchema['~standard'] },
})

export const getApiUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
      'filter?': 'string',
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListUsersResponseSchema['~standard'] },
})

export const postApiUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getApiUsersUserHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: { '~standard': type({ 'readMask?': 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteApiUsersUserHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const patchApiUsersUserHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'updateMask?': 'string',
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getApiUsersUserLinkedIdentitiesHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  response: { '~standard': ListLinkedIdentitiesResponseSchema['~standard'] },
})

export const postApiUsersUserLinkedIdentitiesHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  json: { '~standard': CreateLinkedIdentityRequestSchema['~standard'] },
  response: { '~standard': LinkedIdentitySchema['~standard'] },
})

export const getApiUsersUserLinkedIdentitiesLinkedIdentityHandler = defineHandler({
  param: { '~standard': type({ user: 'string', linkedIdentity: 'string' })['~standard'] },
  response: { '~standard': LinkedIdentitySchema['~standard'] },
})

export const deleteApiUsersUserLinkedIdentitiesLinkedIdentityHandler = defineHandler({
  param: { '~standard': type({ user: 'string', linkedIdentity: 'string' })['~standard'] },
})

export const getApiUsersUserNotificationsHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListUserNotificationsResponseSchema['~standard'] },
})

export const deleteApiUsersUserNotificationsNotificationHandler = defineHandler({
  param: { '~standard': type({ user: 'string', notification: 'string' })['~standard'] },
})

export const patchApiUsersUserNotificationsNotificationHandler = defineHandler({
  param: { '~standard': type({ user: 'string', notification: 'string' })['~standard'] },
  query: { '~standard': type({ 'updateMask?': 'string' })['~standard'] },
  json: { '~standard': UserNotificationSchema['~standard'] },
  response: { '~standard': UserNotificationSchema['~standard'] },
})

export const getApiUsersUserPersonalAccessTokensHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPersonalAccessTokensResponseSchema['~standard'] },
})

export const postApiUsersUserPersonalAccessTokensHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  json: { '~standard': CreatePersonalAccessTokenRequestSchema['~standard'] },
  response: { '~standard': CreatePersonalAccessTokenResponseSchema['~standard'] },
})

export const deleteApiUsersUserPersonalAccessTokensPersonalAccessTokenHandler = defineHandler({
  param: { '~standard': type({ user: 'string', personalAccessToken: 'string' })['~standard'] },
})

export const getApiUsersUserSettingsHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListUserSettingsResponseSchema['~standard'] },
})

export const getApiUsersUserSettingsSettingHandler = defineHandler({
  param: { '~standard': type({ user: 'string', setting: 'string' })['~standard'] },
  response: { '~standard': UserSettingSchema['~standard'] },
})

export const patchApiUsersUserSettingsSettingHandler = defineHandler({
  param: { '~standard': type({ user: 'string', setting: 'string' })['~standard'] },
  query: { '~standard': type({ 'updateMask?': 'string' })['~standard'] },
  json: { '~standard': UserSettingSchema['~standard'] },
  response: { '~standard': UserSettingSchema['~standard'] },
})

export const getApiUsersUserSpaceInvitationsHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListUserSpaceInvitationsResponseSchema['~standard'] },
})

export const getApiUsersUserStatsHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'state?': "'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'",
    })['~standard'],
  },
  response: { '~standard': ListUserStatsResponseSchema['~standard'] },
})

export const getApiUsersUserUsageHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  response: { '~standard': UserUsageSchema['~standard'] },
})

export const getApiUsersUserViewsHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  response: { '~standard': ListMemoViewsResponseSchema['~standard'] },
})

export const postApiUsersUserViewsHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': MemoViewSchema['~standard'] },
  response: { '~standard': MemoViewSchema['~standard'] },
})

export const getApiUsersUserViewsViewHandler = defineHandler({
  param: { '~standard': type({ user: 'string', view: 'string' })['~standard'] },
  response: { '~standard': MemoViewSchema['~standard'] },
})

export const deleteApiUsersUserViewsViewHandler = defineHandler({
  param: { '~standard': type({ user: 'string', view: 'string' })['~standard'] },
})

export const patchApiUsersUserViewsViewHandler = defineHandler({
  param: { '~standard': type({ user: 'string', view: 'string' })['~standard'] },
  query: { '~standard': type({ 'updateMask?': 'string' })['~standard'] },
  json: { '~standard': MemoViewSchema['~standard'] },
  response: { '~standard': MemoViewSchema['~standard'] },
})

export const postApiUsersUserViewsReorderHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  json: { '~standard': ReorderMemoViewsRequestSchema['~standard'] },
  response: { '~standard': ReorderMemoViewsResponseSchema['~standard'] },
})

export const getApiUsersUserWebhooksHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  response: { '~standard': ListUserWebhooksResponseSchema['~standard'] },
})

export const postApiUsersUserWebhooksHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  json: { '~standard': UserWebhookSchema['~standard'] },
  response: { '~standard': UserWebhookSchema['~standard'] },
})

export const deleteApiUsersUserWebhooksWebhookHandler = defineHandler({
  param: { '~standard': type({ user: 'string', webhook: 'string' })['~standard'] },
})

export const patchApiUsersUserWebhooksWebhookHandler = defineHandler({
  param: { '~standard': type({ user: 'string', webhook: 'string' })['~standard'] },
  query: { '~standard': type({ 'updateMask?': 'string' })['~standard'] },
  json: { '~standard': UserWebhookSchema['~standard'] },
  response: { '~standard': UserWebhookSchema['~standard'] },
})

export const getApiUsersUserWebhooksWebhookGetSigningSecretHandler = defineHandler({
  param: { '~standard': type({ user: 'string', webhook: 'string' })['~standard'] },
  response: { '~standard': GetUserWebhookSigningSecretResponseSchema['~standard'] },
})

export const getApiUsersUserGetStatsHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
  response: { '~standard': UserStatsSchema['~standard'] },
})

export const postApiUsersUserImportMemosHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  json: { '~standard': ImportMemosRequestSchema['~standard'] },
  response: { '~standard': ImportMemosResponseSchema['~standard'] },
})

export const postApiUsersBatchGetHandler = defineHandler({
  json: { '~standard': BatchGetUsersRequestSchema['~standard'] },
  response: { '~standard': BatchGetUsersResponseSchema['~standard'] },
})
