import { Type, type Static } from 'typebox'

export const AICapabilitySchema = Type.Object(
  {
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('AI_CAPABILITY_KIND_UNSPECIFIED'),
          Type.Literal('TEXT_GENERATION'),
          Type.Literal('TRANSCRIPTION'),
          Type.Literal('EMBEDDING'),
        ],
        { description: 'The capability.' },
      ),
    ),
    suggestedModel: Type.Optional(
      Type.String({
        description:
          'A model that serves the capability well. Empty when there is no single good default.',
      }),
    ),
  },
  {
    ref: 'AICapability',
    description: 'AICapability is one capability an AI provider type can serve.',
  },
)

export type AICapability = Static<typeof AICapabilitySchema>

export const AIProviderTypeInfoSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('AI_PROVIDER_TYPE_UNSPECIFIED'),
          Type.Literal('OPENAI'),
          Type.Literal('GEMINI'),
          Type.Literal('ANTHROPIC'),
          Type.Literal('DEEPSEEK'),
          Type.Literal('OPENROUTER'),
          Type.Literal('OLLAMA'),
          Type.Literal('OPENAI_COMPATIBLE'),
          Type.Literal('ANTHROPIC_COMPATIBLE'),
        ],
        { description: 'The type described.' },
      ),
    ),
    defaultEndpoint: Type.Optional(
      Type.String({
        description:
          'The endpoint used when a provider leaves its endpoint empty. Empty when the type requires an endpoint.',
      }),
    ),
    apiKeyRequired: Type.Optional(
      Type.Boolean({ description: 'Whether a provider of this type needs an API key.' }),
    ),
    apiKeyUrl: Type.Optional(
      Type.String({
        description:
          'Where to create an API key for this type. Empty when there is no single place.',
      }),
    ),
    local: Type.Optional(
      Type.Boolean({
        description:
          "Whether the service usually runs on the administrator's own machine or network rather than in the cloud.",
      }),
    ),
    capabilities: Type.Optional(
      Type.Array(AICapabilitySchema, {
        description: 'The capabilities a provider of this type can serve.',
      }),
    ),
  },
  { ref: 'AIProviderTypeInfo', description: 'AIProviderTypeInfo describes one AI provider type.' },
)

export type AIProviderTypeInfo = Static<typeof AIProviderTypeInfoSchema>

export const AcceptSpaceInvitationRequestSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
    }),
  },
  {
    ref: 'AcceptSpaceInvitationRequest',
    description: 'Request message for SpaceService.AcceptSpaceInvitation.',
  },
)

export type AcceptSpaceInvitationRequest = Static<typeof AcceptSpaceInvitationRequestSchema>

export const MotionMediaSchema = Type.Object(
  {
    family: Type.Optional(
      Type.Union(
        [
          Type.Literal('MOTION_MEDIA_FAMILY_UNSPECIFIED'),
          Type.Literal('APPLE_LIVE_PHOTO'),
          Type.Literal('ANDROID_MOTION_PHOTO'),
        ],
        { description: 'The motion photo format.' },
      ),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('MOTION_MEDIA_ROLE_UNSPECIFIED'),
          Type.Literal('STILL'),
          Type.Literal('VIDEO'),
          Type.Literal('CONTAINER'),
        ],
        { description: 'The part this attachment plays in the motion photo.' },
      ),
    ),
    groupId: Type.Optional(
      Type.String({
        description:
          "Groups the attachments that belong to one motion photo. Required for client-supplied Apple Live Photo metadata;\n for an Android motion photo it is the attachment's own ID.",
      }),
    ),
    presentationTimestampUs: Type.Optional(
      Type.String({
        description: 'Presentation timestamp of the still frame within the video, in microseconds.',
      }),
    ),
    hasEmbeddedVideo: Type.Optional(
      Type.Boolean({
        description:
          'Whether the file embeds the motion video, as in an Android motion photo container.',
      }),
    ),
  },
  { ref: 'MotionMedia', description: 'MotionMedia links the parts of a motion photo.' },
)

export type MotionMedia = Static<typeof MotionMediaSchema>

export const MediaCaptureTimeSchema = Type.Object(
  {
    localDateTime: Type.Optional(
      Type.String({
        description:
          'Local date and time without a time zone, formatted as YYYY-MM-DDTHH:mm:ss[.fraction].',
      }),
    ),
    utcOffset: Type.Optional(
      Type.String({ description: 'UTC offset formatted as Z or +/-HH:MM.' }),
    ),
  },
  {
    ref: 'MediaCaptureTime',
    description: 'MediaCaptureTime is the local time at which media was captured.',
  },
)

export type MediaCaptureTime = Static<typeof MediaCaptureTimeSchema>

export const MediaLocationSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({
        description: 'WGS84 latitude in decimal degrees. Must be provided with longitude.',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description: 'WGS84 longitude in decimal degrees. Must be provided with latitude.',
      }),
    ),
    altitudeMeters: Type.Optional(
      Type.Number({ description: 'Signed altitude in meters relative to sea level.' }),
    ),
  },
  {
    ref: 'MediaLocation',
    description: 'MediaLocation is the geographic location at which media was captured.',
  },
)

export type MediaLocation = Static<typeof MediaLocationSchema>

export const PhotoMetadataSchema = Type.Object(
  {
    captureTime: Type.Optional(MediaCaptureTimeSchema),
    location: Type.Optional(MediaLocationSchema),
    sourceExifOrientation: Type.Optional(
      Type.Integer({
        description:
          'EXIF orientation value from 1 through 8 as recorded by the source file.\n This value is informational and must not be reapplied to the stored attachment;\n width and height already describe its display-oriented dimensions.',
      }),
    ),
    cameraMake: Type.Optional(Type.String({ description: 'The camera manufacturer.' })),
    cameraModel: Type.Optional(Type.String({ description: 'The camera model.' })),
    lensModel: Type.Optional(Type.String({ description: 'The lens model.' })),
    fNumber: Type.Optional(Type.Number({ description: 'The aperture f-number.' })),
    exposureTimeSeconds: Type.Optional(
      Type.Number({ description: 'The exposure time in seconds.' }),
    ),
    iso: Type.Optional(Type.Integer({ description: 'The ISO sensitivity.' })),
    focalLengthMm: Type.Optional(Type.Number({ description: 'The focal length in millimeters.' })),
  },
  {
    ref: 'PhotoMetadata',
    description: 'PhotoMetadata is metadata recorded by the source of a photo.',
  },
)

export type PhotoMetadata = Static<typeof PhotoMetadataSchema>

export const VideoMetadataSchema = Type.Object(
  {
    durationSeconds: Type.Optional(
      Type.Number({ description: 'The duration of the video in seconds.' }),
    ),
  },
  {
    ref: 'VideoMetadata',
    description: 'VideoMetadata is metadata recorded by the source of a video.',
  },
)

export type VideoMetadata = Static<typeof VideoMetadataSchema>

export const MediaMetadataSchema = Type.Object(
  {
    width: Type.Optional(
      Type.Integer({
        description: 'Display-oriented width in pixels. Must be provided with height.',
      }),
    ),
    height: Type.Optional(
      Type.Integer({
        description: 'Display-oriented height in pixels. Must be provided with width.',
      }),
    ),
    photo: Type.Optional(PhotoMetadataSchema),
    video: Type.Optional(VideoMetadataSchema),
  },
  {
    ref: 'MediaMetadata',
    description:
      'MediaMetadata contains normalized metadata explicitly supplied by a client.\n The service validates and stores this data but does not extract it from the media file.',
  },
)

export type MediaMetadata = Static<typeof MediaMetadataSchema>

export const AttachmentSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
      }),
    ),
    creator: Type.Optional(
      Type.String({
        description:
          'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
        readOnly: true,
      }),
    ),
    filename: Type.String({ description: 'Required. The filename of the attachment.' }),
    type: Type.String({
      description:
        'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
    }),
    content: Type.Optional(
      Type.String({ description: 'Input only. The content of the attachment.', writeOnly: true }),
    ),
    externalLink: Type.Optional(
      Type.String({
        description:
          'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
      }),
    ),
    motionMedia: Type.Optional(MotionMediaSchema),
    mediaMetadata: Type.Optional(MediaMetadataSchema),
    memo: Type.Optional(
      Type.String({
        description:
          'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
      }),
    ),
    size: Type.Optional(
      Type.String({
        description: 'Output only. The size of the stored content in bytes.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Output only. The creation time.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Attachment',
    description: 'Attachment is a file uploaded by a user, optionally linked to a memo.',
  },
)

export type Attachment = Static<typeof AttachmentSchema>

export const BatchDeleteAttachmentsRequestSchema = Type.Object(
  {
    names: Type.Array(Type.String(), {
      description:
        'Required. The names of the attachments to delete, at most 100. Duplicate names are ignored.\n Format: attachments/{attachment}',
    }),
  },
  {
    ref: 'BatchDeleteAttachmentsRequest',
    description: 'Request message for AttachmentService.BatchDeleteAttachments.',
  },
)

export type BatchDeleteAttachmentsRequest = Static<typeof BatchDeleteAttachmentsRequestSchema>

export const BatchGetInstanceSettingsRequestSchema = Type.Object(
  {
    names: Type.Array(Type.String(), {
      description:
        'Required. The resource names of the instance settings. At most 100.\n Format: instance/settings/{setting}',
    }),
  },
  {
    ref: 'BatchGetInstanceSettingsRequest',
    description: 'Request message for InstanceService.BatchGetInstanceSettings.',
  },
)

export type BatchGetInstanceSettingsRequest = Static<typeof BatchGetInstanceSettingsRequestSchema>

export const GeneralSettingCustomProfileSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'The instance title.' })),
    description: Type.Optional(Type.String({ description: 'The instance description.' })),
    logoUrl: Type.Optional(Type.String({ description: 'The URL of the instance logo.' })),
  },
  { ref: 'GeneralSetting_CustomProfile', description: 'CustomProfile is the instance branding.' },
)

export type GeneralSettingCustomProfile = Static<typeof GeneralSettingCustomProfileSchema>

export const InstanceSettingGeneralSettingSchema = Type.Object(
  {
    customProfile: Type.Optional(GeneralSettingCustomProfileSchema),
    disallowUserRegistration: Type.Optional(
      Type.Boolean({ description: 'Whether user self-registration is disabled.' }),
    ),
    disallowPasswordAuth: Type.Optional(
      Type.Boolean({ description: 'Whether password authentication is disabled.' }),
    ),
    disallowChangeUsername: Type.Optional(
      Type.Boolean({ description: 'Whether users are prevented from changing their username.' }),
    ),
    disallowChangeNickname: Type.Optional(
      Type.Boolean({ description: 'Whether users are prevented from changing their nickname.' }),
    ),
    weekStartDayOffset: Type.Optional(
      Type.Integer({
        description:
          'The first day of the week as an offset from Sunday.\n 0: Sunday, 1: Monday, 2: Tuesday, 3: Wednesday, 4: Thursday, 5: Friday, 6: Saturday.\n Default is Sunday.',
      }),
    ),
    additionalStyle: Type.Optional(
      Type.String({ description: 'Custom CSS injected into the web app.' }),
    ),
    additionalScript: Type.Optional(
      Type.String({ description: 'Custom JavaScript injected into the web app.' }),
    ),
  },
  {
    ref: 'InstanceSetting_GeneralSetting',
    description: 'GeneralSetting is the general instance configuration.',
  },
)

export type InstanceSettingGeneralSetting = Static<typeof InstanceSettingGeneralSettingSchema>

export const StorageS3ConfigSchema = Type.Object(
  {
    endpoint: Type.Optional(Type.String({ description: 'The S3 endpoint URL.' })),
    region: Type.Optional(Type.String({ description: 'The S3 region.' })),
    bucket: Type.Optional(Type.String({ description: 'The S3 bucket.' })),
    accessKeyId: Type.Optional(Type.String({ description: 'The S3 access key ID.' })),
    accessKeySecret: Type.Optional(
      Type.String({
        description:
          'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
        writeOnly: true,
      }),
    ),
    usePathStyle: Type.Optional(
      Type.Boolean({
        description: 'Whether to use path-style addressing instead of virtual-hosted-style.',
      }),
    ),
    insecureSkipTlsVerify: Type.Optional(
      Type.Boolean({
        description:
          'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
      }),
    ),
  },
  {
    ref: 'Storage_S3Config',
    description:
      'S3Config is the configuration of an S3-compatible object store.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
  },
)

export type StorageS3Config = Static<typeof StorageS3ConfigSchema>

export const InstanceSettingStorageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The stable identifier referenced by attachments.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The human-readable storage name.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('STORAGE_TYPE_UNSPECIFIED'),
          Type.Literal('DATABASE'),
          Type.Literal('LOCAL'),
          Type.Literal('S3'),
        ],
        { description: 'The storage backend.' },
      ),
    ),
    s3Config: Type.Optional(StorageS3ConfigSchema),
  },
  {
    ref: 'InstanceSetting_Storage',
    description: 'Storage is a configured attachment storage instance.',
  },
)

export type InstanceSettingStorage = Static<typeof InstanceSettingStorageSchema>

export const StorageSettingS3ConfigSchema = Type.Object(
  {
    endpoint: Type.Optional(Type.String({ description: 'The S3 endpoint URL.' })),
    region: Type.Optional(Type.String({ description: 'The S3 region.' })),
    bucket: Type.Optional(Type.String({ description: 'The S3 bucket.' })),
    accessKeyId: Type.Optional(Type.String({ description: 'The S3 access key ID.' })),
    accessKeySecret: Type.Optional(
      Type.String({
        description:
          'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
        writeOnly: true,
      }),
    ),
    usePathStyle: Type.Optional(
      Type.Boolean({
        description: 'Whether to use path-style addressing instead of virtual-hosted-style.',
      }),
    ),
    insecureSkipTlsVerify: Type.Optional(
      Type.Boolean({
        description:
          'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
      }),
    ),
  },
  {
    ref: 'StorageSetting_S3Config',
    description:
      'S3Config is the legacy S3 configuration, retained for compatibility with existing clients.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
  },
)

export type StorageSettingS3Config = Static<typeof StorageSettingS3ConfigSchema>

export const InstanceSettingStorageSettingSchema = Type.Object(
  {
    storages: Type.Optional(
      Type.Array(InstanceSettingStorageSchema, {
        description:
          'Configured storage instances, including inactive instances still referenced by attachments.',
      }),
    ),
    defaultStorageId: Type.Optional(
      Type.String({ description: 'The ID of the storage used for new attachments.' }),
    ),
    filepathTemplate: Type.Optional(
      Type.String({
        description:
          'The template of attachment file paths.\n Default is assets/{timestamp}_{uuid}_{filename}.',
      }),
    ),
    storageType: Type.Optional(
      Type.Union(
        [
          Type.Literal('STORAGE_TYPE_UNSPECIFIED'),
          Type.Literal('DATABASE'),
          Type.Literal('LOCAL'),
          Type.Literal('S3'),
        ],
        { description: 'Legacy compatibility field. New clients use default_storage_id.' },
      ),
    ),
    s3Config: Type.Optional(StorageSettingS3ConfigSchema),
  },
  {
    ref: 'InstanceSetting_StorageSetting',
    description: 'StorageSetting is the attachment storage configuration.',
  },
)

export type InstanceSettingStorageSetting = Static<typeof InstanceSettingStorageSettingSchema>

export const ColorSchema = Type.Object(
  {
    red: Type.Optional(
      Type.Number({
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
    green: Type.Optional(
      Type.Number({
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    blue: Type.Optional(
      Type.Number({
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    alpha: Type.Optional(
      Type.Number({
        description:
          'The fraction of this color that should be applied to the pixel. That is,\n the final pixel color is defined by the equation:\n\n   `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)`\n\n This means that a value of 1.0 corresponds to a solid color, whereas\n a value of 0.0 corresponds to a completely transparent color. This\n uses a wrapper message rather than a simple float scalar so that it is\n possible to distinguish between a default value and the value being unset.\n If omitted, this color object is rendered as a solid color\n (as if the alpha value had been explicitly given a value of 1.0).',
      }),
    ),
  },
  {
    ref: 'Color',
    description:
      "Represents a color in the RGBA color space. This representation is designed\n for simplicity of conversion to/from color representations in various\n languages over compactness. For example, the fields of this representation\n can be trivially provided to the constructor of `java.awt.Color` in Java; it\n can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha`\n method in iOS; and, with just a little work, it can be easily formatted into\n a CSS `rgba()` string in JavaScript.\n\n This reference page doesn't carry information about the absolute color\n space\n that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB,\n DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color\n space.\n\n When color equality needs to be decided, implementations, unless\n documented otherwise, treat two colors as equal if all their red,\n green, blue, and alpha values each differ by at most 1e-5.\n\n Example (Java):\n\n      import com.google.type.Color;\n\n      // ...\n      public static java.awt.Color fromProto(Color protocolor) {\n        float alpha = protocolor.hasAlpha()\n            ? protocolor.getAlpha().getValue()\n            : 1.0;\n\n        return new java.awt.Color(\n            protocolor.getRed(),\n            protocolor.getGreen(),\n            protocolor.getBlue(),\n            alpha);\n      }\n\n      public static Color toProto(java.awt.Color color) {\n        float red = (float) color.getRed();\n        float green = (float) color.getGreen();\n        float blue = (float) color.getBlue();\n        float denominator = 255.0;\n        Color.Builder resultBuilder =\n            Color\n                .newBuilder()\n                .setRed(red / denominator)\n                .setGreen(green / denominator)\n                .setBlue(blue / denominator);\n        int alpha = color.getAlpha();\n        if (alpha != 255) {\n          result.setAlpha(\n              FloatValue\n                  .newBuilder()\n                  .setValue(((float) alpha) / denominator)\n                  .build());\n        }\n        return resultBuilder.build();\n      }\n      // ...\n\n Example (iOS / Obj-C):\n\n      // ...\n      static UIColor* fromProto(Color* protocolor) {\n         float red = [protocolor red];\n         float green = [protocolor green];\n         float blue = [protocolor blue];\n         FloatValue* alpha_wrapper = [protocolor alpha];\n         float alpha = 1.0;\n         if (alpha_wrapper != nil) {\n           alpha = [alpha_wrapper value];\n         }\n         return [UIColor colorWithRed:red green:green blue:blue alpha:alpha];\n      }\n\n      static Color* toProto(UIColor* color) {\n          CGFloat red, green, blue, alpha;\n          if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) {\n            return nil;\n          }\n          Color* result = [[Color alloc] init];\n          [result setRed:red];\n          [result setGreen:green];\n          [result setBlue:blue];\n          if (alpha <= 0.9999) {\n            [result setAlpha:floatWrapperWithValue(alpha)];\n          }\n          [result autorelease];\n          return result;\n     }\n     // ...\n\n  Example (JavaScript):\n\n     // ...\n\n     var protoToCssColor = function(rgb_color) {\n        var redFrac = rgb_color.red || 0.0;\n        var greenFrac = rgb_color.green || 0.0;\n        var blueFrac = rgb_color.blue || 0.0;\n        var red = Math.floor(redFrac * 255);\n        var green = Math.floor(greenFrac * 255);\n        var blue = Math.floor(blueFrac * 255);\n\n        if (!('alpha' in rgb_color)) {\n           return rgbToCssColor(red, green, blue);\n        }\n\n        var alphaFrac = rgb_color.alpha.value || 0.0;\n        var rgbParams = [red, green, blue].join(',');\n        return ['rgba(', rgbParams, ',', alphaFrac, ')'].join('');\n     };\n\n     var rgbToCssColor = function(red, green, blue) {\n       var rgbNumber = new Number((red << 16) | (green << 8) | blue);\n       var hexString = rgbNumber.toString(16);\n       var missingZeros = 6 - hexString.length;\n       var resultBuilder = ['#'];\n       for (var i = 0; i < missingZeros; i++) {\n          resultBuilder.push('0');\n       }\n       resultBuilder.push(hexString);\n       return resultBuilder.join('');\n     };\n\n     // ...",
  },
)

export type Color = Static<typeof ColorSchema>

export const InstanceSettingTagMetadataSchema = Type.Object(
  {
    backgroundColor: Type.Optional(ColorSchema),
    blurContent: Type.Optional(
      Type.Boolean({ description: 'Whether memos with this tag have their content blurred.' }),
    ),
  },
  {
    ref: 'InstanceSetting_TagMetadata',
    description: 'TagMetadata is the display metadata for a tag.',
  },
)

export type InstanceSettingTagMetadata = Static<typeof InstanceSettingTagMetadataSchema>

export const InstanceSettingTagsSettingSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Record(Type.String(), InstanceSettingTagMetadataSchema, {
        description:
          'Map of tag name pattern to tag metadata.\n Each key is treated as an anchored regular expression (^pattern$), so a single entry like "project/.*" matches\n all tags under that prefix. Exact tag names are also valid.',
      }),
    ),
  },
  {
    ref: 'InstanceSetting_TagsSetting',
    description:
      'TagsSetting is the instance-wide tag metadata configuration.\n Active tag metadata is stored in per-user tag settings. This message remains for backward compatibility with\n existing clients and migrations.',
  },
)

export type InstanceSettingTagsSetting = Static<typeof InstanceSettingTagsSettingSchema>

export const NotificationSettingEmailSettingSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether email notifications are enabled.' }),
    ),
    smtpHost: Type.Optional(Type.String({ description: 'The SMTP server host.' })),
    smtpPort: Type.Optional(Type.Integer({ description: 'The SMTP server port.' })),
    smtpUsername: Type.Optional(Type.String({ description: 'The SMTP username.' })),
    smtpPassword: Type.Optional(
      Type.String({
        description:
          'Input only. The SMTP password. Never returned. An empty value keeps the stored password, unless the host,\n port, username or encryption settings change.',
        writeOnly: true,
      }),
    ),
    useTls: Type.Optional(Type.Boolean({ description: 'Whether to use STARTTLS.' })),
    useSsl: Type.Optional(Type.Boolean({ description: 'Whether to use implicit SSL/TLS.' })),
    fromEmail: Type.Optional(Type.String({ description: 'The sender email address.' })),
    fromName: Type.Optional(Type.String({ description: 'The sender display name.' })),
    replyTo: Type.Optional(Type.String({ description: 'The Reply-To email address.' })),
  },
  {
    ref: 'NotificationSetting_EmailSetting',
    description: 'EmailSetting is the SMTP configuration for notification emails.',
  },
)

export type NotificationSettingEmailSetting = Static<typeof NotificationSettingEmailSettingSchema>

export const InstanceSettingNotificationSettingSchema = Type.Object(
  { email: Type.Optional(NotificationSettingEmailSettingSchema) },
  {
    ref: 'InstanceSetting_NotificationSetting',
    description: 'NotificationSetting is the notification transport configuration.',
  },
)

export type InstanceSettingNotificationSetting = Static<
  typeof InstanceSettingNotificationSettingSchema
>

export const InstanceSettingAIProviderConfigSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The provider ID, unique within the setting. Generated when empty.',
      }),
    ),
    title: Type.String({ description: 'Required. The display title.' }),
    type: Type.Union(
      [
        Type.Literal('AI_PROVIDER_TYPE_UNSPECIFIED'),
        Type.Literal('OPENAI'),
        Type.Literal('GEMINI'),
        Type.Literal('ANTHROPIC'),
        Type.Literal('DEEPSEEK'),
        Type.Literal('OPENROUTER'),
        Type.Literal('OLLAMA'),
        Type.Literal('OPENAI_COMPATIBLE'),
        Type.Literal('ANTHROPIC_COMPATIBLE'),
      ],
      { description: 'Required. The service the provider connects to.' },
    ),
    endpoint: Type.Optional(
      Type.String({
        description:
          "The base URL of the provider API. Empty selects the type's default endpoint; a value equal to the default is\n stored as empty. Required for the *_COMPATIBLE types.\n\n An address without a path takes the path of the type's default endpoint, so http://host:11434 is stored as\n http://host:11434/v1 for OLLAMA. A trailing /v1 is dropped for the Anthropic types, whose API adds it.\n An endpoint with a query or fragment is refused.",
      }),
    ),
    apiKey: Type.Optional(
      Type.String({
        description:
          'Input only. The API key. Never returned. Required unless the type marks it optional. An empty value keeps the\n stored key while type and endpoint are unchanged; changing either requires the key again, so that it is never\n sent to a different service.',
        writeOnly: true,
      }),
    ),
    apiKeySet: Type.Optional(
      Type.Boolean({ description: 'Output only. Whether an API key is stored.', readOnly: true }),
    ),
    apiKeyHint: Type.Optional(
      Type.String({
        description: 'Output only. A masked hint of the stored API key.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'InstanceSetting_AIProviderConfig',
    description: 'AIProviderConfig is one connection to an AI provider.',
  },
)

export type InstanceSettingAIProviderConfig = Static<typeof InstanceSettingAIProviderConfigSchema>

export const InstanceSettingTranscriptionConfigSchema = Type.Object(
  {
    providerId: Type.String({
      description: 'Required. The ID of an entry in AISetting.providers.',
    }),
    model: Type.String({ description: "Required. The provider's model identifier." }),
    language: Type.Optional(
      Type.String({
        description:
          'The ISO 639-1 language hint sent to the provider. Empty lets the provider detect the language.',
      }),
    ),
    prompt: Type.Optional(
      Type.String({ description: 'A spelling and vocabulary hint sent to the provider.' }),
    ),
  },
  {
    ref: 'InstanceSetting_TranscriptionConfig',
    description: 'TranscriptionConfig selects the provider and model for speech to text.',
  },
)

export type InstanceSettingTranscriptionConfig = Static<
  typeof InstanceSettingTranscriptionConfigSchema
>

export const InstanceSettingTextGenerationConfigSchema = Type.Object(
  {
    providerId: Type.String({
      description: 'Required. The ID of an entry in AISetting.providers.',
    }),
    model: Type.String({ description: "Required. The provider's model identifier." }),
  },
  {
    ref: 'InstanceSetting_TextGenerationConfig',
    description: 'TextGenerationConfig selects the provider and model for text generation.',
  },
)

export type InstanceSettingTextGenerationConfig = Static<
  typeof InstanceSettingTextGenerationConfigSchema
>

export const InstanceSettingEmbeddingConfigSchema = Type.Object(
  {
    providerId: Type.String({
      description: 'Required. The ID of an entry in AISetting.providers.',
    }),
    model: Type.String({ description: "Required. The provider's model identifier." }),
  },
  {
    ref: 'InstanceSetting_EmbeddingConfig',
    description: 'EmbeddingConfig selects the provider and model for text embedding.',
  },
)

export type InstanceSettingEmbeddingConfig = Static<typeof InstanceSettingEmbeddingConfigSchema>

export const InstanceSettingAISettingSchema = Type.Object(
  {
    providers: Type.Optional(
      Type.Array(InstanceSettingAIProviderConfigSchema, {
        description: 'The provider connections the capabilities below can use.',
      }),
    ),
    transcription: Type.Optional(InstanceSettingTranscriptionConfigSchema),
    textGeneration: Type.Optional(InstanceSettingTextGenerationConfigSchema),
    embedding: Type.Optional(InstanceSettingEmbeddingConfigSchema),
  },
  {
    ref: 'InstanceSetting_AISetting',
    description:
      "AISetting is the instance's AI configuration: the provider connections, and the provider and model that\n serve each capability. Admin only. The setting is read and replaced whole.",
  },
)

export type InstanceSettingAISetting = Static<typeof InstanceSettingAISettingSchema>

export const InstanceSettingAccessSettingSchema = Type.Object(
  {
    accessMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSTANCE_ACCESS_MODE_UNSPECIFIED'),
          Type.Literal('INSTANCE_ACCESS_MODE_PRIVATE'),
          Type.Literal('INSTANCE_ACCESS_MODE_PUBLIC'),
        ],
        {
          description:
            'Whether unauthenticated users may access instance content. Must be PRIVATE or PUBLIC on update.',
        },
      ),
    ),
  },
  {
    ref: 'InstanceSetting_AccessSetting',
    description: 'AccessSetting is the instance access policy.',
  },
)

export type InstanceSettingAccessSetting = Static<typeof InstanceSettingAccessSettingSchema>

export const UsageLimitsSettingUsageLimitSchema = Type.Object(
  {
    users: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The users the entry applies to. Not repeated within an entry.\n Format: users/{user}',
      }),
    ),
    allUsers: Type.Optional(
      Type.Boolean({
        description:
          'Whether the entry applies to every user. Exactly one entry has it, and\n it is the last entry. An entry has users or all_users, never both.',
      }),
    ),
    memoCount: Type.Optional(
      Type.String({
        description:
          'The number of memos the user may have created, comments and archived\n memos included.',
      }),
    ),
    memoContentBytes: Type.Optional(
      Type.String({ description: "The UTF-8 size in bytes of one memo's content." }),
    ),
    storageBytes: Type.Optional(
      Type.String({
        description:
          "The total size in bytes of the user's uploads. External links do not\n count.",
      }),
    ),
    uploadBytes: Type.Optional(
      Type.String({ description: 'The size in bytes of one uploaded file.' }),
    ),
  },
  {
    ref: 'UsageLimitsSetting_UsageLimit',
    description:
      'UsageLimit is one entry: who it applies to and the limit for each\n metric. An unset limit is unlimited, as is 0.',
  },
)

export type UsageLimitsSettingUsageLimit = Static<typeof UsageLimitsSettingUsageLimitSchema>

export const InstanceSettingUsageLimitsSettingSchema = Type.Object(
  {
    limits: Type.Optional(
      Type.Array(UsageLimitsSettingUsageLimitSchema, {
        description:
          'The entries, in the order they are checked. At most 100, naming at most\n 1,000 users in all.',
      }),
    ),
  },
  {
    ref: 'InstanceSetting_UsageLimitsSetting',
    description:
      "UsageLimitsSetting is an ordered list of limit sets. The first entry that\n names a user is that user's limit set, whole. The last entry has all_users\n set and is the default. The setting is read and replaced whole. Admins\n are limited like everyone else.",
  },
)

export type InstanceSettingUsageLimitsSetting = Static<
  typeof InstanceSettingUsageLimitsSettingSchema
>

export const InstanceSettingSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the instance setting. {setting} is a Key value, such as GENERAL.\n Format: instance/settings/{setting}',
      }),
    ),
    generalSetting: Type.Optional(InstanceSettingGeneralSettingSchema),
    storageSetting: Type.Optional(InstanceSettingStorageSettingSchema),
    tagsSetting: Type.Optional(InstanceSettingTagsSettingSchema),
    notificationSetting: Type.Optional(InstanceSettingNotificationSettingSchema),
    aiSetting: Type.Optional(InstanceSettingAISettingSchema),
    accessSetting: Type.Optional(InstanceSettingAccessSettingSchema),
    usageLimitsSetting: Type.Optional(InstanceSettingUsageLimitsSettingSchema),
  },
  {
    ref: 'InstanceSetting',
    description: 'InstanceSetting is one group of instance-wide settings, selected by its key.',
  },
)

export type InstanceSetting = Static<typeof InstanceSettingSchema>

export const BatchGetInstanceSettingsResponseSchema = Type.Object(
  {
    instanceSettings: Type.Optional(
      Type.Array(InstanceSettingSchema, {
        description: 'The instance settings, in the same order as the requested names.',
      }),
    ),
  },
  {
    ref: 'BatchGetInstanceSettingsResponse',
    description: 'Response message for InstanceService.BatchGetInstanceSettings.',
  },
)

export type BatchGetInstanceSettingsResponse = Static<typeof BatchGetInstanceSettingsResponseSchema>

export const BatchGetLinkMetadataRequestSchema = Type.Object(
  { urls: Type.Array(Type.String(), { description: 'Required. The link URLs. At most 10.' }) },
  {
    ref: 'BatchGetLinkMetadataRequest',
    description: 'Request message for MemoService.BatchGetLinkMetadata.',
  },
)

export type BatchGetLinkMetadataRequest = Static<typeof BatchGetLinkMetadataRequestSchema>

export const LinkMetadataSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ description: 'The link URL as given in the request.' })),
    title: Type.Optional(Type.String({ description: 'The page title.' })),
    description: Type.Optional(Type.String({ description: 'The page description.' })),
    image: Type.Optional(Type.String({ description: 'The preview image URL.' })),
  },
  { ref: 'LinkMetadata', description: 'LinkMetadata is the preview metadata of a web link.' },
)

export type LinkMetadata = Static<typeof LinkMetadataSchema>

export const BatchGetLinkMetadataResponseSchema = Type.Object(
  {
    linkMetadata: Type.Optional(
      Type.Array(LinkMetadataSchema, {
        description: 'The link metadata, in the same order as the requested URLs.',
      }),
    ),
  },
  {
    ref: 'BatchGetLinkMetadataResponse',
    description: 'Response message for MemoService.BatchGetLinkMetadata.',
  },
)

export type BatchGetLinkMetadataResponse = Static<typeof BatchGetLinkMetadataResponseSchema>

export const BatchGetUsersRequestSchema = Type.Object(
  {
    names: Type.Array(Type.String(), {
      description:
        'Required. The resource names of the users to get. Empty and duplicate\n entries are ignored. At most 100 non-empty names are allowed.\n Format: users/{user}',
    }),
  },
  { ref: 'BatchGetUsersRequest', description: 'Request message for UserService.BatchGetUsers.' },
)

export type BatchGetUsersRequest = Static<typeof BatchGetUsersRequestSchema>

export const UserSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
      }),
    ),
    username: Type.String({ description: 'Required. The unique username, used to sign in.' }),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. The display name of the user.' }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
      }),
    ),
    avatarUrl: Type.Optional(
      Type.String({
        description:
          'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. The description of the user.' }),
    ),
    password: Type.Optional(
      Type.String({
        description: 'Input only. The password of the user. Never returned.',
        writeOnly: true,
      }),
    ),
    role: Type.Union(
      [Type.Literal('ROLE_UNSPECIFIED'), Type.Literal('ADMIN'), Type.Literal('USER')],
      { description: 'Required. The role of the user. Only admins can change it.' },
    ),
    state: Type.Union(
      [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('NORMAL'), Type.Literal('ARCHIVED')],
      { description: 'Required. The state of the user. Only admins can change it.' },
    ),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Output only. The creation timestamp.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Output only. The last update timestamp.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'User', description: 'User is an account on the instance.' },
)

export type User = Static<typeof UserSchema>

export const BatchGetUsersResponseSchema = Type.Object(
  {
    users: Type.Optional(
      Type.Array(UserSchema, { description: 'The active users that match the requested names.' }),
    ),
  },
  { ref: 'BatchGetUsersResponse', description: 'Response message for UserService.BatchGetUsers.' },
)

export type BatchGetUsersResponse = Static<typeof BatchGetUsersResponseSchema>

export const ConfigurationStatusManagedResourceSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'The resource name.\n Format: identity-providers/{idp}, instance/settings/{setting}, or users/{user}',
      }),
    ),
    source: Type.Optional(
      Type.String({ description: 'The configuration file that declares the resource.' }),
    ),
    managedFields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The field paths, in JSON names, the configuration manages; "*" means the whole resource.',
      }),
    ),
    ignoredFields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The managed field paths the configuration does not write after creation, so the API accepts edits to them.',
      }),
    ),
  },
  {
    ref: 'ConfigurationStatus_ManagedResource',
    description: 'ManagedResource is one resource the configuration manages.',
  },
)

export type ConfigurationStatusManagedResource = Static<
  typeof ConfigurationStatusManagedResourceSchema
>

export const ConfigurationStatusSchema = Type.Object(
  {
    serial: Type.Optional(
      Type.String({
        description: 'The state record serial; zero before any apply has changed something.',
      }),
    ),
    configDigest: Type.Optional(
      Type.String({
        description:
          'Identifies the applied configuration, with sensitive values masked before hashing.',
      }),
    ),
    appliedBy: Type.Optional(
      Type.String({
        description: 'The apply path ("cli" or "startup") and the host of the last apply.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'The Memos version of the last apply.' })),
    managedResources: Type.Optional(
      Type.Array(ConfigurationStatusManagedResourceSchema, {
        description: 'The resources the configuration manages.',
      }),
    ),
    applyTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the last apply that changed something ran.',
      }),
    ),
  },
  {
    ref: 'ConfigurationStatus',
    description: 'ConfigurationStatus is what declarative configuration manages on the instance.',
  },
)

export type ConfigurationStatus = Static<typeof ConfigurationStatusSchema>

export const CreateLinkedIdentityRequestSchema = Type.Object(
  {
    parent: Type.String({
      description:
        'Required. The user who owns the linked identity. Must be the caller.\n Format: users/{user}',
    }),
    identityProvider: Type.String({
      description: 'Required. The identity provider to link.\n Format: identity-providers/{idp}',
    }),
    code: Type.String({
      description: 'Required. The authorization code from the identity provider.',
    }),
    redirectUri: Type.String({
      description:
        "Required. The redirect URI used in the OAuth flow.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
    }),
    codeVerifier: Type.Optional(
      Type.String({ description: 'Optional. The PKCE code verifier used in the OAuth flow.' }),
    ),
  },
  {
    ref: 'CreateLinkedIdentityRequest',
    description: 'Request message for UserService.CreateLinkedIdentity.',
  },
)

export type CreateLinkedIdentityRequest = Static<typeof CreateLinkedIdentityRequestSchema>

export const CreatePersonalAccessTokenRequestSchema = Type.Object(
  {
    parent: Type.String({
      description:
        'Required. The user who owns the token. Must be the caller.\n Format: users/{user}',
    }),
    description: Type.Optional(
      Type.String({ description: 'Optional. The description of the token.' }),
    ),
    expiresInDays: Type.Optional(
      Type.Integer({
        description:
          'Optional. The lifetime of the token in days. 0 means the token never\n expires.',
      }),
    ),
  },
  {
    ref: 'CreatePersonalAccessTokenRequest',
    description: 'Request message for UserService.CreatePersonalAccessToken.',
  },
)

export type CreatePersonalAccessTokenRequest = Static<typeof CreatePersonalAccessTokenRequestSchema>

export const PersonalAccessTokenSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the personal access token.\n Format: users/{user}/personalAccessTokens/{personal_access_token}',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. The description of the token.' }),
    ),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Output only. The creation time.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Optional. The expiration time. Unset means the token never expires.',
      }),
    ),
    lastUseTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Output only. The time the token was last used.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PersonalAccessToken',
    description:
      'PersonalAccessToken is a long-lived token for API and script access.\n PATs are distinct from short-lived JWT access tokens used for session\n authentication.',
  },
)

export type PersonalAccessToken = Static<typeof PersonalAccessTokenSchema>

export const CreatePersonalAccessTokenResponseSchema = Type.Object(
  {
    personalAccessToken: Type.Optional(PersonalAccessTokenSchema),
    token: Type.Optional(
      Type.String({ description: 'The token value. This is the only time it is returned.' }),
    ),
  },
  {
    ref: 'CreatePersonalAccessTokenResponse',
    description: 'Response message for UserService.CreatePersonalAccessToken.',
  },
)

export type CreatePersonalAccessTokenResponse = Static<
  typeof CreatePersonalAccessTokenResponseSchema
>

export const DeclineSpaceInvitationRequestSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
    }),
  },
  {
    ref: 'DeclineSpaceInvitationRequest',
    description: 'Request message for SpaceService.DeclineSpaceInvitation.',
  },
)

export type DeclineSpaceInvitationRequest = Static<typeof DeclineSpaceInvitationRequestSchema>

export const EmbeddingIndexStatusSchema = Type.Object(
  {
    memoCount: Type.Optional(
      Type.Integer({
        description: 'The number of memos on the instance, comments and archived memos included.',
      }),
    ),
    indexedCount: Type.Optional(
      Type.Integer({
        description:
          'The number of memos indexed with the current embedding model and text. Zero when the embedding capability\n is off.',
      }),
    ),
    lastFailureReason: Type.Optional(
      Type.String({
        description:
          "The AI failure reason of the indexer's last failed provider call, as in the errors of AIService.SuggestTags.\n Empty when its last call succeeded or none has failed since the server started.",
      }),
    ),
    lastFailureTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the last failed provider call happened. Unset when last_failure_reason is empty.',
      }),
    ),
  },
  {
    ref: 'EmbeddingIndexStatus',
    description:
      'EmbeddingIndexStatus is the progress of the index that MemoService.SemanticSearchMemos reads.',
  },
)

export type EmbeddingIndexStatus = Static<typeof EmbeddingIndexStatusSchema>

export const FieldMappingSchema = Type.Object(
  {
    identifier: Type.Optional(
      Type.String({
        description:
          'The claim that uniquely identifies the user. Sign-in fails when it is missing or empty.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'The claim used as the display name. Falls back to the identifier when unset.',
      }),
    ),
    email: Type.Optional(Type.String({ description: 'The claim used as the email address.' })),
    avatarUrl: Type.Optional(Type.String({ description: 'The claim used as the avatar URL.' })),
  },
  {
    ref: 'FieldMapping',
    description:
      'FieldMapping maps user info claims of an OAuth2 identity provider to user fields.\n Each field holds the name of a claim.',
  },
)

export type FieldMapping = Static<typeof FieldMappingSchema>

export const GetCurrentUserResponseSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  {
    ref: 'GetCurrentUserResponse',
    description: 'Response message for AuthService.GetCurrentUser.',
  },
)

export type GetCurrentUserResponse = Static<typeof GetCurrentUserResponseSchema>

export const GetUserWebhookSigningSecretResponseSchema = Type.Object(
  {
    signingSecret: Type.Optional(
      Type.String({
        description: 'The signing secret, in the Standard Webhooks "whsec_<base64>" form.',
      }),
    ),
  },
  {
    ref: 'GetUserWebhookSigningSecretResponse',
    description: 'Response message for UserService.GetUserWebhookSigningSecret.',
  },
)

export type GetUserWebhookSigningSecretResponse = Static<
  typeof GetUserWebhookSigningSecretResponseSchema
>

export const GoogleProtobufAnySchema = Type.Object(
  { '@type': Type.Optional(Type.String({ description: 'The type of the serialized message.' })) },
  {
    ref: 'GoogleProtobufAny',
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  },
)

export type GoogleProtobufAny = Static<typeof GoogleProtobufAnySchema>

export const OAuth2ConfigSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String({ description: 'The OAuth2 client ID.' })),
    clientSecret: Type.Optional(
      Type.String({
        description: 'The OAuth2 client secret. Write-only: it is never returned in responses.',
      }),
    ),
    authUrl: Type.Optional(Type.String({ description: 'The authorization endpoint URL.' })),
    tokenUrl: Type.Optional(
      Type.String({
        description:
          'The token endpoint URL, used to exchange the authorization code for an access token.',
      }),
    ),
    userInfoUrl: Type.Optional(
      Type.String({
        description: 'The user info endpoint URL, used to fetch the claims of the signed-in user.',
      }),
    ),
    scopes: Type.Optional(Type.Array(Type.String(), { description: 'The scopes to request.' })),
    fieldMapping: Type.Optional(FieldMappingSchema),
  },
  {
    ref: 'OAuth2Config',
    description: 'OAuth2Config is the configuration of an OAuth2 identity provider.',
  },
)

export type OAuth2Config = Static<typeof OAuth2ConfigSchema>

export const IdentityProviderConfigSchema = Type.Object(
  { oauth2Config: Type.Optional(OAuth2ConfigSchema) },
  {
    ref: 'IdentityProviderConfig',
    description:
      'IdentityProviderConfig is the type-specific configuration of an identity provider.',
  },
)

export type IdentityProviderConfig = Static<typeof IdentityProviderConfigSchema>

export const IdentityProviderSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
      }),
    ),
    type: Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('OAUTH2')], {
      description: 'Required. The type of the identity provider.',
    }),
    title: Type.String({ description: 'Required. The display title of the identity provider.' }),
    identifierFilter: Type.Optional(
      Type.String({
        description:
          'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
      }),
    ),
    config: IdentityProviderConfigSchema,
  },
  {
    ref: 'IdentityProvider',
    description: 'IdentityProvider is an external identity provider users can sign in with.',
  },
)

export type IdentityProvider = Static<typeof IdentityProviderSchema>

export const ImportMemosIssueSchema = Type.Object(
  {
    memoUid: Type.Optional(
      Type.String({ description: 'The archive memo UID the issue concerns, if any.' }),
    ),
    message: Type.Optional(Type.String({ description: 'A description of the issue.' })),
  },
  {
    ref: 'ImportMemosIssue',
    description:
      'ImportMemosIssue is one warning or failure of an import, tied to the memo\n UID from the archive when there is one.',
  },
)

export type ImportMemosIssue = Static<typeof ImportMemosIssueSchema>

export const ImportMemosPlanSchema = Type.Object(
  {
    exportTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the archive was written.' }),
    ),
    exporter: Type.Optional(
      Type.String({ description: 'Username of the user who exported the archive.' }),
    ),
    generator: Type.Optional(Type.String({ description: 'The software that wrote the archive.' })),
    memoCount: Type.Optional(
      Type.Integer({ description: 'Number of memo records in the archive.' }),
    ),
    attachmentCount: Type.Optional(
      Type.Integer({ description: 'Number of attachment files in the archive.' }),
    ),
    new: Type.Optional(
      Type.Integer({ description: 'Memos whose UID nobody on the instance holds.' }),
    ),
    existing: Type.Optional(
      Type.Integer({
        description: 'Memos the user already holds; the conflict policy applies to them.',
      }),
    ),
    renamed: Type.Optional(
      Type.Integer({
        description: 'Memos whose UID another account holds; they are imported under fresh UIDs.',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(ImportMemosIssueSchema, {
        description: 'Deviations the archive reader corrected while validating.',
      }),
    ),
  },
  {
    ref: 'ImportMemosPlan',
    description: 'ImportMemosPlan describes what importing a staged archive would do.',
  },
)

export type ImportMemosPlan = Static<typeof ImportMemosPlanSchema>

export const ImportMemosReportSchema = Type.Object(
  {
    created: Type.Optional(Type.Integer({ description: 'Number of memos created.' })),
    updated: Type.Optional(
      Type.Integer({ description: 'Number of existing memos replaced under the REPLACE policy.' }),
    ),
    skipped: Type.Optional(
      Type.Integer({
        description: 'Number of existing memos left untouched under the SKIP policy.',
      }),
    ),
    failed: Type.Optional(
      Type.Integer({ description: 'Number of memos that could not be imported.' }),
    ),
    warnings: Type.Optional(
      Type.Array(ImportMemosIssueSchema, {
        description: 'Deviations the importer corrected or tolerated.',
      }),
    ),
    failures: Type.Optional(
      Type.Array(ImportMemosIssueSchema, {
        description: 'One entry per failed memo, with the reason.',
      }),
    ),
  },
  { ref: 'ImportMemosReport', description: 'ImportMemosReport is the outcome of an import.' },
)

export type ImportMemosReport = Static<typeof ImportMemosReportSchema>

export const ImportMemosSpecSchema = Type.Object(
  {
    totalSize: Type.Optional(
      Type.String({ description: 'Optional. Total size of the archive in bytes.' }),
    ),
  },
  { ref: 'ImportMemosSpec', description: 'ImportMemosSpec describes a new memo import upload.' },
)

export type ImportMemosSpec = Static<typeof ImportMemosSpecSchema>

export const ImportMemosRequestSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Required. The user who receives the memos. Must be the caller.\n Format: users/{user}',
    }),
    spec: Type.Optional(ImportMemosSpecSchema),
    uploadId: Type.Optional(
      Type.String({ description: 'Continues the upload identified by a previous response.' }),
    ),
    writeOffset: Type.String({
      description:
        'Required. Zero-based byte offset at which data is written. Must equal the\n committed size, except when retrying the most recently accepted chunk\n with identical bytes and offset, which is accepted without writing again.',
    }),
    data: Type.Optional(
      Type.String({
        description:
          'Optional. Archive bytes, at most max_chunk_size long. With no data and\n finish_write false, the call reports progress without writing, and\n write_offset is ignored.',
      }),
    ),
    finishWrite: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Finish the upload after writing data. The committed size must\n then equal total_size. The archive is validated and, unless\n validate_only is set, imported. Any later call for an imported upload\n returns the same report.',
      }),
    ),
    conflictPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONFLICT_POLICY_UNSPECIFIED'),
          Type.Literal('SKIP'),
          Type.Literal('REPLACE'),
          Type.Literal('DUPLICATE'),
        ],
        {
          description: 'Optional. Read on the finishing call that imports. Unspecified means SKIP.',
        },
      ),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'Optional. On a finishing call, validate the archive and return the plan\n without importing. The upload stays staged so a later finishing call can\n import it.',
      }),
    ),
  },
  { ref: 'ImportMemosRequest', description: 'Request message for UserService.ImportMemos.' },
)

export type ImportMemosRequest = Static<typeof ImportMemosRequestSchema>

export const ImportMemosResponseSchema = Type.Object(
  {
    uploadId: Type.Optional(
      Type.String({ description: 'Opaque ID for subsequent calls. This is not a resource name.' }),
    ),
    committedSize: Type.Optional(
      Type.String({ description: 'Number of archive bytes committed so far.' }),
    ),
    maxChunkSize: Type.Optional(
      Type.Integer({ description: 'Maximum number of data bytes accepted in one call.' }),
    ),
    plan: Type.Optional(ImportMemosPlanSchema),
    report: Type.Optional(ImportMemosReportSchema),
  },
  { ref: 'ImportMemosResponse', description: 'Response message for UserService.ImportMemos.' },
)

export type ImportMemosResponse = Static<typeof ImportMemosResponseSchema>

export const InstanceProfileChallengeSchema = Type.Object(
  {
    provider: Type.Optional(
      Type.String({
        description: 'The challenge provider, which selects the widget the web app renders.',
      }),
    ),
    siteKey: Type.Optional(
      Type.String({ description: "The provider's public site key for the widget." }),
    ),
  },
  {
    ref: 'InstanceProfile_Challenge',
    description: 'Challenge describes a proof-of-humanity challenge widget.',
  },
)

export type InstanceProfileChallenge = Static<typeof InstanceProfileChallengeSchema>

export const InstanceProfileAIFeaturesSchema = Type.Object(
  {
    transcription: Type.Optional(
      Type.Boolean({ description: 'Whether AIService.Transcribe is available.' }),
    ),
    tagSuggestions: Type.Optional(
      Type.Boolean({ description: 'Whether AIService.SuggestTags is available.' }),
    ),
    semanticSearch: Type.Optional(
      Type.Boolean({ description: 'Whether MemoService.SemanticSearchMemos is available.' }),
    ),
  },
  {
    ref: 'InstanceProfile_AIFeatures',
    description: 'AIFeatures says which AI features the instance can serve.',
  },
)

export type InstanceProfileAIFeatures = Static<typeof InstanceProfileAIFeaturesSchema>

export const InstanceProfileSchema = Type.Object(
  {
    version: Type.Optional(Type.String({ description: 'The version of the running server.' })),
    commit: Type.Optional(Type.String({ description: 'The build commit of the running server.' })),
    demo: Type.Optional(Type.Boolean({ description: 'Whether the instance runs in demo mode.' })),
    instanceUrl: Type.Optional(Type.String({ description: 'The configured URL of the instance.' })),
    accessMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSTANCE_ACCESS_MODE_UNSPECIFIED'),
          Type.Literal('INSTANCE_ACCESS_MODE_PRIVATE'),
          Type.Literal('INSTANCE_ACCESS_MODE_PUBLIC'),
        ],
        { description: 'Whether unauthenticated users may access instance content.' },
      ),
    ),
    needsSetup: Type.Optional(
      Type.Boolean({
        description:
          'Whether the instance has no users yet and requires initial setup (creating the first admin account).\n Unlike a null admin, this stays false once any user exists, so an instance that has lost its admins is not\n mistaken for a fresh install.',
      }),
    ),
    admin: Type.Optional(UserSchema),
    challenge: Type.Optional(InstanceProfileChallengeSchema),
    aiFeatures: Type.Optional(InstanceProfileAIFeaturesSchema),
  },
  {
    ref: 'InstanceProfile',
    description: 'InstanceProfile is the basic information about the instance.',
  },
)

export type InstanceProfile = Static<typeof InstanceProfileSchema>

export const InstanceStatsDatabaseStatsSchema = Type.Object(
  {
    driver: Type.Optional(
      Type.String({ description: 'The database driver: "sqlite", "mysql" or "postgres".' }),
    ),
    sizeBytes: Type.Optional(
      Type.String({ description: 'The database size in bytes. -1 if unavailable.' }),
    ),
  },
  {
    ref: 'InstanceStats_DatabaseStats',
    description: 'DatabaseStats is the database size statistics.',
  },
)

export type InstanceStatsDatabaseStats = Static<typeof InstanceStatsDatabaseStatsSchema>

export const InstanceStatsSchema = Type.Object(
  {
    database: Type.Optional(InstanceStatsDatabaseStatsSchema),
    localStorageBytes: Type.Optional(
      Type.String({
        description: 'The recursive size of the data directory in bytes. -1 if unavailable.',
      }),
    ),
    generatedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the snapshot was generated on the server.',
      }),
    ),
  },
  {
    ref: 'InstanceStats',
    description: "InstanceStats is a snapshot of the instance's resource usage.",
  },
)

export type InstanceStats = Static<typeof InstanceStatsSchema>

export const LinkedIdentitySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the linked identity. {linked_identity} is\n the ID of the identity provider.\n Format: users/{user}/linkedIdentities/{linked_identity}',
      }),
    ),
    identityProvider: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the identity provider.\n Format: identity-providers/{idp}',
        readOnly: true,
      }),
    ),
    externalUid: Type.Optional(
      Type.String({
        description:
          'The external user identifier from the identity provider: the subject that\n signs in as this user. Set by signing in through the provider, or declared\n in a configuration file for a declared user.',
      }),
    ),
  },
  {
    ref: 'LinkedIdentity',
    description: 'LinkedIdentity is an SSO identity linked to a user account.',
  },
)

export type LinkedIdentity = Static<typeof LinkedIdentitySchema>

export const ListAIProviderModelsResponseSchema = Type.Object(
  {
    models: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The model identifiers the provider reports, sorted. Empty when the provider does not list its models.',
      }),
    ),
  },
  {
    ref: 'ListAIProviderModelsResponse',
    description: 'Response message for AIService.ListAIProviderModels.',
  },
)

export type ListAIProviderModelsResponse = Static<typeof ListAIProviderModelsResponseSchema>

export const ListAIProviderTypesResponseSchema = Type.Object(
  {
    providerTypes: Type.Optional(
      Type.Array(AIProviderTypeInfoSchema, {
        description: 'Every supported type, in the order a picker should offer them.',
      }),
    ),
  },
  {
    ref: 'ListAIProviderTypesResponse',
    description: 'Response message for AIService.ListAIProviderTypes.',
  },
)

export type ListAIProviderTypesResponse = Static<typeof ListAIProviderTypesResponseSchema>

export const ListAttachmentsResponseSchema = Type.Object(
  {
    attachments: Type.Optional(Type.Array(AttachmentSchema, { description: 'The attachments.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  {
    ref: 'ListAttachmentsResponse',
    description: 'Response message for AttachmentService.ListAttachments.',
  },
)

export type ListAttachmentsResponse = Static<typeof ListAttachmentsResponseSchema>

export const ListIdentityProvidersResponseSchema = Type.Object(
  {
    identityProviders: Type.Optional(
      Type.Array(IdentityProviderSchema, { description: 'The identity providers.' }),
    ),
  },
  {
    ref: 'ListIdentityProvidersResponse',
    description: 'Response message for IdentityProviderService.ListIdentityProviders.',
  },
)

export type ListIdentityProvidersResponse = Static<typeof ListIdentityProvidersResponseSchema>

export const ListLinkedIdentitiesResponseSchema = Type.Object(
  {
    linkedIdentities: Type.Optional(
      Type.Array(LinkedIdentitySchema, { description: 'The linked identities.' }),
    ),
  },
  {
    ref: 'ListLinkedIdentitiesResponse',
    description: 'Response message for UserService.ListLinkedIdentities.',
  },
)

export type ListLinkedIdentitiesResponse = Static<typeof ListLinkedIdentitiesResponseSchema>

export const ListMemoAttachmentsResponseSchema = Type.Object(
  {
    attachments: Type.Optional(Type.Array(AttachmentSchema, { description: 'The attachments.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  {
    ref: 'ListMemoAttachmentsResponse',
    description: 'Response message for MemoService.ListMemoAttachments.',
  },
)

export type ListMemoAttachmentsResponse = Static<typeof ListMemoAttachmentsResponseSchema>

export const ReactionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the reaction.\n Format: memos/{memo}/reactions/{reaction}',
        readOnly: true,
      }),
    ),
    creator: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the creator.\n Format: users/{user}',
        readOnly: true,
      }),
    ),
    reactionType: Type.String({
      description: 'Required. The reaction, such as an emoji ("👍", "❤️", "😄").',
    }),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Output only. The creation time.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Reaction', description: 'Reaction is a reaction a user leaves on a memo.' },
)

export type Reaction = Static<typeof ReactionSchema>

export const ListMemoReactionsResponseSchema = Type.Object(
  {
    reactions: Type.Optional(Type.Array(ReactionSchema, { description: 'The reactions.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  {
    ref: 'ListMemoReactionsResponse',
    description: 'Response message for MemoService.ListMemoReactions.',
  },
)

export type ListMemoReactionsResponse = Static<typeof ListMemoReactionsResponseSchema>

export const MemoRelationMemoRefSchema = Type.Object(
  {
    name: Type.String({
      description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
    }),
    snippet: Type.Optional(
      Type.String({
        description:
          'Output only. A plain-text snippet of the memo content. Empty in\n ListMemos responses.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'MemoRelation_MemoRef', description: 'MemoRef identifies a memo in a relation.' },
)

export type MemoRelationMemoRef = Static<typeof MemoRelationMemoRefSchema>

export const MemoRelationSchema = Type.Object(
  {
    memo: MemoRelationMemoRefSchema,
    relatedMemo: MemoRelationMemoRefSchema,
    type: Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('REFERENCE')], {
      description: 'Required. The type of the relation.',
    }),
  },
  { ref: 'MemoRelation', description: 'MemoRelation is a directed link from one memo to another.' },
)

export type MemoRelation = Static<typeof MemoRelationSchema>

export const ListMemoRelationsResponseSchema = Type.Object(
  {
    relations: Type.Optional(Type.Array(MemoRelationSchema, { description: 'The relations.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  {
    ref: 'ListMemoRelationsResponse',
    description: 'Response message for MemoService.ListMemoRelations.',
  },
)

export type ListMemoRelationsResponse = Static<typeof ListMemoRelationsResponseSchema>

export const MemoShareSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the share. The {share} segment is the\n opaque token used in the share URL.\n Format: memos/{memo}/shares/{share}',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Output only. The creation time.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Optional. The time after which the share link stops working. Must be in\n the future when set. If unset, the link never expires.',
      }),
    ),
  },
  {
    ref: 'MemoShare',
    description:
      'MemoShare is an access grant that permits read-only access to a memo via an\n opaque bearer token.',
  },
)

export type MemoShare = Static<typeof MemoShareSchema>

export const ListMemoSharesResponseSchema = Type.Object(
  { memoShares: Type.Optional(Type.Array(MemoShareSchema, { description: 'The share links.' })) },
  {
    ref: 'ListMemoSharesResponse',
    description: 'Response message for MemoService.ListMemoShares.',
  },
)

export type ListMemoSharesResponse = Static<typeof ListMemoSharesResponseSchema>

export const MemoViewIconSchema = Type.Object(
  {
    emoji: Type.Optional(Type.String({ description: 'A Unicode emoji sequence.' })),
    lucide: Type.Optional(
      Type.String({ description: 'A canonical Lucide icon name, such as "leaf".' }),
    ),
  },
  { ref: 'MemoView_Icon' },
)

export type MemoViewIcon = Static<typeof MemoViewIconSchema>

export const MemoViewSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
      }),
    ),
    title: Type.String({ description: 'Required. The title of the memo view.' }),
    filter: Type.String({
      description:
        'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
    }),
    icon: Type.Optional(MemoViewIconSchema),
  },
  { ref: 'MemoView', description: "MemoView is a user's saved memo filter." },
)

export type MemoView = Static<typeof MemoViewSchema>

export const ListMemoViewsResponseSchema = Type.Object(
  { memoViews: Type.Optional(Type.Array(MemoViewSchema, { description: 'The memo views.' })) },
  { ref: 'ListMemoViewsResponse', description: 'Response message for UserService.ListMemoViews.' },
)

export type ListMemoViewsResponse = Static<typeof ListMemoViewsResponseSchema>

export const LocationSchema = Type.Object(
  {
    placeholder: Type.Optional(
      Type.String({ description: 'Optional. A human-readable label for the location.' }),
    ),
    latitude: Type.Optional(
      Type.Number({ description: 'Optional. The latitude of the location.' }),
    ),
    longitude: Type.Optional(
      Type.Number({ description: 'Optional. The longitude of the location.' }),
    ),
  },
  { ref: 'Location', description: 'Location is a geographic location attached to a memo.' },
)

export type Location = Static<typeof LocationSchema>

export const MemoPropertySchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        description: 'The text of the H1 heading when it is the first block of the content.',
      }),
    ),
    hasLink: Type.Optional(Type.Boolean({ description: 'Whether the content contains a link.' })),
    hasCode: Type.Optional(
      Type.Boolean({ description: 'Whether the content contains inline code or a code block.' }),
    ),
    hasTaskList: Type.Optional(
      Type.Boolean({ description: 'Whether the content contains a task list.' }),
    ),
    hasIncompleteTasks: Type.Optional(
      Type.Boolean({ description: 'Whether the content contains an unchecked task.' }),
    ),
    hasInlineImage: Type.Optional(
      Type.Boolean({ description: 'Whether the content contains a Markdown image.' }),
    ),
  },
  {
    ref: 'Memo_Property',
    description: 'Property holds properties computed from the memo content.',
  },
)

export type MemoProperty = Static<typeof MemoPropertySchema>

export const MemoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
      }),
    ),
    creator: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the creator.\n Format: users/{user}',
        readOnly: true,
      }),
    ),
    space: Type.Optional(
      Type.String({
        description:
          'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
      }),
    ),
    content: Type.String({
      description:
        "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
    }),
    location: Type.Optional(LocationSchema),
    visibility: Type.Union(
      [
        Type.Literal('VISIBILITY_UNSPECIFIED'),
        Type.Literal('PRIVATE'),
        Type.Literal('PROTECTED'),
        Type.Literal('PUBLIC'),
        Type.Literal('SPACE'),
      ],
      {
        description:
          'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
      },
    ),
    state: Type.Union(
      [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('NORMAL'), Type.Literal('ARCHIVED')],
      {
        description:
          'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
      },
    ),
    pinned: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
      }),
    ),
    attachments: Type.Optional(
      Type.Array(AttachmentSchema, {
        description: 'Optional. The attachments of the memo. Setting it replaces the full set.',
      }),
    ),
    relations: Type.Optional(
      Type.Array(MemoRelationSchema, {
        description: 'Optional. The relations of the memo in both directions.',
      }),
    ),
    reactions: Type.Optional(
      Type.Array(ReactionSchema, {
        description: 'Output only. The reactions to the memo.',
        readOnly: true,
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The tags extracted from the content.',
        readOnly: true,
      }),
    ),
    property: Type.Optional(MemoPropertySchema),
    snippet: Type.Optional(
      Type.String({
        description: 'Output only. A plain-text snippet of the content.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Optional. The creation time. Defaults to the current time when unset on\n creation.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Optional. The last update time. Defaults to the current time when unset on\n creation.',
      }),
    ),
    commentCount: Type.Optional(
      Type.Integer({
        description:
          'Output only. The number of comments directly on this memo that the caller\n can read.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Memo', description: 'Memo is a Markdown note written by a user.' },
)

export type Memo = Static<typeof MemoSchema>

export const ListMemosResponseSchema = Type.Object(
  {
    memos: Type.Optional(Type.Array(MemoSchema, { description: 'The memos.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { ref: 'ListMemosResponse', description: 'Response message for MemoService.ListMemos.' },
)

export type ListMemosResponse = Static<typeof ListMemosResponseSchema>

export const ListPersonalAccessTokensResponseSchema = Type.Object(
  {
    personalAccessTokens: Type.Optional(
      Type.Array(PersonalAccessTokenSchema, {
        description: 'The personal access tokens, without their token values.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  {
    ref: 'ListPersonalAccessTokensResponse',
    description: 'Response message for UserService.ListPersonalAccessTokens.',
  },
)

export type ListPersonalAccessTokensResponse = Static<typeof ListPersonalAccessTokensResponseSchema>

export const SpaceIconSchema = Type.Object(
  {
    emoji: Type.Optional(Type.String({ description: 'A Unicode emoji sequence.' })),
    lucide: Type.Optional(
      Type.String({ description: 'A canonical Lucide icon name, such as "leaf".' }),
    ),
  },
  { ref: 'Space_Icon', description: 'Icon is the display icon of a space.' },
)

export type SpaceIcon = Static<typeof SpaceIconSchema>

export const SpaceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Identifier. The resource name of the space.\n Format: spaces/{space}',
      }),
    ),
    title: Type.String({ description: 'Required. The human-readable title.' }),
    description: Type.Optional(
      Type.String({ description: 'Optional. A description of the space.' }),
    ),
    icon: Type.Optional(SpaceIconSchema),
    currentUserRole: Type.Optional(
      Type.Union([Type.Literal('ROLE_UNSPECIFIED'), Type.Literal('ADMIN'), Type.Literal('USER')], {
        description:
          "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
        readOnly: true,
      }),
    ),
    memberCount: Type.Optional(
      Type.Integer({
        description:
          'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Space', description: 'Space is a collaboration boundary for placed memos.' },
)

export type Space = Static<typeof SpaceSchema>

export const SpaceInvitationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "Identifier. The resource name of the invitation. The invitation segment\n is the invitee's username.\n Format: spaces/{space}/invitations/{invitation}",
      }),
    ),
    invitee: Type.String({ description: 'Required. The invited user.\n Format: users/{user}' }),
    role: Type.Union(
      [Type.Literal('ROLE_UNSPECIFIED'), Type.Literal('ADMIN'), Type.Literal('USER')],
      { description: 'Required. The role the user receives after accepting the invitation.' },
    ),
    space: Type.Optional(SpaceSchema),
  },
  {
    ref: 'SpaceInvitation',
    description: 'SpaceInvitation is a pending invitation for an existing user to join a space.',
  },
)

export type SpaceInvitation = Static<typeof SpaceInvitationSchema>

export const ListSpaceInvitationsResponseSchema = Type.Object(
  {
    spaceInvitations: Type.Optional(
      Type.Array(SpaceInvitationSchema, { description: 'The pending invitations for the space.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  {
    ref: 'ListSpaceInvitationsResponse',
    description: 'Response message for SpaceService.ListSpaceInvitations.',
  },
)

export type ListSpaceInvitationsResponse = Static<typeof ListSpaceInvitationsResponseSchema>

export const SpaceMemberSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "Identifier. The resource name of the membership. The member segment is\n the member's username.\n Format: spaces/{space}/members/{member}",
      }),
    ),
    user: Type.String({ description: 'Required. The member user.\n Format: users/{user}' }),
    role: Type.Union(
      [Type.Literal('ROLE_UNSPECIFIED'), Type.Literal('ADMIN'), Type.Literal('USER')],
      { description: "Required. The member's role within this space." },
    ),
  },
  {
    ref: 'SpaceMember',
    description: "SpaceMember is a user's membership and governance role in a space.",
  },
)

export type SpaceMember = Static<typeof SpaceMemberSchema>

export const ListSpaceMembersResponseSchema = Type.Object(
  {
    spaceMembers: Type.Optional(
      Type.Array(SpaceMemberSchema, { description: 'The members of the space.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  {
    ref: 'ListSpaceMembersResponse',
    description: 'Response message for SpaceService.ListSpaceMembers.',
  },
)

export type ListSpaceMembersResponse = Static<typeof ListSpaceMembersResponseSchema>

export const ListSpacesResponseSchema = Type.Object(
  {
    spaces: Type.Optional(
      Type.Array(SpaceSchema, { description: 'The spaces of which the caller is a member.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { ref: 'ListSpacesResponse', description: 'Response message for SpaceService.ListSpaces.' },
)

export type ListSpacesResponse = Static<typeof ListSpacesResponseSchema>

export const UserNotificationMemoCommentPayloadSchema = Type.Object(
  {
    memo: Type.Optional(Type.String({ description: 'The comment memo.\n Format: memos/{memo}' })),
    relatedMemo: Type.Optional(
      Type.String({ description: 'The memo that was commented on.\n Format: memos/{memo}' }),
    ),
    memoSnippet: Type.Optional(Type.String({ description: 'Preview text of the comment memo.' })),
    relatedMemoSnippet: Type.Optional(
      Type.String({ description: 'Preview text of the related memo.' }),
    ),
  },
  {
    ref: 'UserNotification_MemoCommentPayload',
    description: 'MemoCommentPayload holds the details of a MEMO_COMMENT notification.',
  },
)

export type UserNotificationMemoCommentPayload = Static<
  typeof UserNotificationMemoCommentPayloadSchema
>

export const UserNotificationMemoMentionPayloadSchema = Type.Object(
  {
    memo: Type.Optional(
      Type.String({ description: 'The memo that contains the mention.\n Format: memos/{memo}' }),
    ),
    relatedMemo: Type.Optional(
      Type.String({
        description:
          'The related parent memo when the mention was created in a comment.\n Format: memos/{memo}',
      }),
    ),
    memoSnippet: Type.Optional(
      Type.String({ description: 'Preview text of the memo that contains the mention.' }),
    ),
    relatedMemoSnippet: Type.Optional(
      Type.String({ description: 'Preview text of the related parent memo.' }),
    ),
  },
  {
    ref: 'UserNotification_MemoMentionPayload',
    description: 'MemoMentionPayload holds the details of a MEMO_MENTION notification.',
  },
)

export type UserNotificationMemoMentionPayload = Static<
  typeof UserNotificationMemoMentionPayloadSchema
>

export const UserNotificationSpaceInvitationPayloadSchema = Type.Object(
  {
    spaceInvitation: Type.Optional(
      Type.String({
        description: 'The invitation.\n Format: spaces/{space}/invitations/{invitation}',
      }),
    ),
    space: Type.Optional(SpaceSchema),
    role: Type.Optional(
      Type.Union([Type.Literal('ROLE_UNSPECIFIED'), Type.Literal('ADMIN'), Type.Literal('USER')], {
        description: 'The role the invitation offers.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('PENDING'), Type.Literal('ACCEPTED')],
        { description: 'The current state of the invitation for the receiver.' },
      ),
    ),
  },
  {
    ref: 'UserNotification_SpaceInvitationPayload',
    description: 'SpaceInvitationPayload holds the details of a SPACE_INVITATION\n notification.',
  },
)

export type UserNotificationSpaceInvitationPayload = Static<
  typeof UserNotificationSpaceInvitationPayloadSchema
>

export const UserNotificationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the notification.\n Format: users/{user}/notifications/{notification}',
        readOnly: true,
      }),
    ),
    sender: Type.Optional(
      Type.String({
        description: 'Output only. The user who caused the notification.\n Format: users/{user}',
        readOnly: true,
      }),
    ),
    senderUser: Type.Optional(UserSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('MEMO_COMMENT'),
          Type.Literal('MEMO_MENTION'),
          Type.Literal('SPACE_INVITATION'),
        ],
        { description: 'Output only. The type of the notification.', readOnly: true },
      ),
    ),
    memoComment: Type.Optional(UserNotificationMemoCommentPayloadSchema),
    memoMention: Type.Optional(UserNotificationMemoMentionPayloadSchema),
    spaceInvitation: Type.Optional(UserNotificationSpaceInvitationPayloadSchema),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('STATUS_UNSPECIFIED'), Type.Literal('UNREAD'), Type.Literal('ARCHIVED')],
        { description: 'Optional. The status of the notification.' },
      ),
    ),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Output only. The creation timestamp.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UserNotification',
    description: 'UserNotification is a notification delivered to a user.',
  },
)

export type UserNotification = Static<typeof UserNotificationSchema>

export const ListUserNotificationsResponseSchema = Type.Object(
  {
    notifications: Type.Optional(
      Type.Array(UserNotificationSchema, { description: 'The notifications.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  {
    ref: 'ListUserNotificationsResponse',
    description: 'Response message for UserService.ListUserNotifications.',
  },
)

export type ListUserNotificationsResponse = Static<typeof ListUserNotificationsResponseSchema>

export const UserSettingGeneralSettingSchema = Type.Object(
  {
    locale: Type.Optional(
      Type.String({ description: 'Optional. The preferred locale of the user.' }),
    ),
    memoVisibility: Type.Optional(
      Type.String({
        description:
          'Optional. The default visibility of new memos: PRIVATE, PROTECTED or\n PUBLIC.',
      }),
    ),
    theme: Type.Optional(
      Type.String({
        description:
          'Optional. The preferred theme of the user. This references a CSS file in\n the web/public/themes/ directory. If not set, the default theme is used.',
      }),
    ),
    saveMediaMetadata: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether the official client should save metadata from future\n media uploads.',
      }),
    ),
  },
  {
    ref: 'UserSetting_GeneralSetting',
    description: 'GeneralSetting holds general user preferences.',
  },
)

export type UserSettingGeneralSetting = Static<typeof UserSettingGeneralSettingSchema>

export const UserWebhookSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'A human-readable name for the webhook.' }),
    ),
    url: Type.Optional(
      Type.String({ description: 'The URL the webhook request is sent to. Required on create.' }),
    ),
    signingSecret: Type.Optional(
      Type.String({
        description:
          'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
        writeOnly: true,
      }),
    ),
    signingSecretSet: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether a signing secret is configured for this webhook.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Output only. The creation timestamp. Currently never set.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Output only. The last update timestamp. Currently never set.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'UserWebhook', description: 'UserWebhook is a webhook owned by a user.' },
)

export type UserWebhook = Static<typeof UserWebhookSchema>

export const UserSettingWebhooksSettingSchema = Type.Object(
  {
    webhooks: Type.Optional(Type.Array(UserWebhookSchema, { description: "The user's webhooks." })),
  },
  { ref: 'UserSetting_WebhooksSetting', description: "WebhooksSetting holds a user's webhooks." },
)

export type UserSettingWebhooksSetting = Static<typeof UserSettingWebhooksSettingSchema>

export const UserSettingTagMetadataSchema = Type.Object(
  {
    backgroundColor: Type.Optional(ColorSchema),
    blurContent: Type.Optional(
      Type.Boolean({
        description: 'Optional. Whether memos with this tag have their content blurred.',
      }),
    ),
  },
  {
    ref: 'UserSetting_TagMetadata',
    description: 'TagMetadata holds user-specific display rules for a tag.',
  },
)

export type UserSettingTagMetadata = Static<typeof UserSettingTagMetadataSchema>

export const UserSettingTagsSettingSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Record(Type.String(), UserSettingTagMetadataSchema, {
        description:
          'Optional. Map of tag name pattern to tag metadata. Each key is treated as\n an anchored regular expression (^pattern$).',
      }),
    ),
  },
  { ref: 'UserSetting_TagsSetting', description: 'TagsSetting holds user-specific tag metadata.' },
)

export type UserSettingTagsSetting = Static<typeof UserSettingTagsSettingSchema>

export const UserSettingEditorSettingSchema = Type.Object(
  {
    sourceMode: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether the official client\'s memo editor uses source mode,\n which shows and edits memos as Markdown text instead of formatted text.\n The official client calls this "Markdown mode".',
      }),
    ),
  },
  {
    ref: 'UserSetting_EditorSetting',
    description: "EditorSetting holds the user's memo editor preferences.",
  },
)

export type UserSettingEditorSetting = Static<typeof UserSettingEditorSettingSchema>

export const UserSettingSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the user setting. {setting} is the\n setting key, such as GENERAL.\n Format: users/{user}/settings/{setting}',
      }),
    ),
    generalSetting: Type.Optional(UserSettingGeneralSettingSchema),
    webhooksSetting: Type.Optional(UserSettingWebhooksSettingSchema),
    tagsSetting: Type.Optional(UserSettingTagsSettingSchema),
    editorSetting: Type.Optional(UserSettingEditorSettingSchema),
  },
  {
    ref: 'UserSetting',
    description: "UserSetting is one group of a user's preferences, identified by its key.",
  },
)

export type UserSetting = Static<typeof UserSettingSchema>

export const ListUserSettingsResponseSchema = Type.Object(
  {
    userSettings: Type.Optional(
      Type.Array(UserSettingSchema, { description: 'The user settings.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  {
    ref: 'ListUserSettingsResponse',
    description: 'Response message for UserService.ListUserSettings.',
  },
)

export type ListUserSettingsResponse = Static<typeof ListUserSettingsResponseSchema>

export const ListUserSpaceInvitationsResponseSchema = Type.Object(
  {
    spaceInvitations: Type.Optional(
      Type.Array(SpaceInvitationSchema, {
        description: 'The pending invitations received by the user.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  {
    ref: 'ListUserSpaceInvitationsResponse',
    description: 'Response message for SpaceService.ListUserSpaceInvitations.',
  },
)

export type ListUserSpaceInvitationsResponse = Static<typeof ListUserSpaceInvitationsResponseSchema>

export const UserStatsMemoTypeStatsSchema = Type.Object(
  {
    linkCount: Type.Optional(
      Type.Integer({ description: 'The number of memos that contain a link.' }),
    ),
    codeCount: Type.Optional(
      Type.Integer({ description: 'The number of memos that contain code.' }),
    ),
    todoCount: Type.Optional(
      Type.Integer({ description: 'The number of memos that contain a task list.' }),
    ),
    undoCount: Type.Optional(
      Type.Integer({ description: 'The number of memos that contain incomplete tasks.' }),
    ),
  },
  {
    ref: 'UserStats_MemoTypeStats',
    description: 'MemoTypeStats counts memos by the kind of content they contain.',
  },
)

export type UserStatsMemoTypeStats = Static<typeof UserStatsMemoTypeStatsSchema>

export const UserStatsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the user statistics singleton.\n Format: users/{user}/stats',
      }),
    ),
    totalMemoCount: Type.Optional(Type.Integer({ description: 'The number of counted memos.' })),
    memoTypeStats: Type.Optional(UserStatsMemoTypeStatsSchema),
    tagCounts: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description: 'The number of counted memos per tag.',
      }),
    ),
    pinnedMemos: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The pinned memos among the counted memos.\n Format: memos/{memo}',
      }),
    ),
    memoCreatedTimestamps: Type.Optional(
      Type.Array(Type.String({ format: 'date-time' }), {
        description: 'The creation timestamps of the counted memos, one per memo.',
      }),
    ),
    memoUpdatedTimestamps: Type.Optional(
      Type.Array(Type.String({ format: 'date-time' }), {
        description:
          "The latest update timestamps of the counted memos (one per memo, mirrors\n memo_created_timestamps). Used by the activity heatmap when the client's\n view is set to update_time basis.",
      }),
    ),
    attachmentStorageBytes: Type.Optional(
      Type.String({
        description:
          "Output only. Total persisted attachment size in bytes, including unlinked\n uploads and attachments in all spaces. Excludes temporary uploads and\n derived files. Returned only by GetUserStats for the authenticated user's\n own stats, independently of the request's memo filter.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UserStats',
    description:
      "UserStats is a summary of a user's memos. Comments are counted unless the\n filter excludes them with `parent == null`.",
  },
)

export type UserStats = Static<typeof UserStatsSchema>

export const ListUserStatsResponseSchema = Type.Object(
  {
    userStats: Type.Optional(
      Type.Array(UserStatsSchema, { description: 'The statistics, one entry per user.' }),
    ),
  },
  { ref: 'ListUserStatsResponse', description: 'Response message for UserService.ListUserStats.' },
)

export type ListUserStatsResponse = Static<typeof ListUserStatsResponseSchema>

export const ListUserWebhooksResponseSchema = Type.Object(
  { webhooks: Type.Optional(Type.Array(UserWebhookSchema, { description: 'The webhooks.' })) },
  {
    ref: 'ListUserWebhooksResponse',
    description: 'Response message for UserService.ListUserWebhooks.',
  },
)

export type ListUserWebhooksResponse = Static<typeof ListUserWebhooksResponseSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    users: Type.Optional(Type.Array(UserSchema, { description: 'The users.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { ref: 'ListUsersResponse', description: 'Response message for UserService.ListUsers.' },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const RefreshTokenRequestSchema = Type.Object(
  {},
  {
    ref: 'RefreshTokenRequest',
    description:
      'Request message for AuthService.RefreshToken.\n It has no fields: the refresh token is read from the HttpOnly cookie.',
  },
)

export type RefreshTokenRequest = Static<typeof RefreshTokenRequestSchema>

export const RefreshTokenResponseSchema = Type.Object(
  {
    accessToken: Type.Optional(Type.String({ description: 'The new short-lived access token.' })),
    accessTokenExpireTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the new access token expires.' }),
    ),
  },
  { ref: 'RefreshTokenResponse', description: 'Response message for AuthService.RefreshToken.' },
)

export type RefreshTokenResponse = Static<typeof RefreshTokenResponseSchema>

export const ReorderMemoViewsRequestSchema = Type.Object(
  {
    parent: Type.String({
      description: 'Required. The user whose memo views are reordered.\n Format: users/{user}',
    }),
    names: Type.Array(Type.String(), {
      description:
        "Required. The resource names of all the user's memo views, in the new\n order. The service rejects a list that omits a memo view, repeats one, or\n names one the user does not have.\n Format: users/{user}/views/{view}",
    }),
  },
  {
    ref: 'ReorderMemoViewsRequest',
    description: 'Request message for UserService.ReorderMemoViews.',
  },
)

export type ReorderMemoViewsRequest = Static<typeof ReorderMemoViewsRequestSchema>

export const ReorderMemoViewsResponseSchema = Type.Object(
  {
    memoViews: Type.Optional(
      Type.Array(MemoViewSchema, { description: 'The memo views in their new order.' }),
    ),
  },
  {
    ref: 'ReorderMemoViewsResponse',
    description: 'Response message for UserService.ReorderMemoViews.',
  },
)

export type ReorderMemoViewsResponse = Static<typeof ReorderMemoViewsResponseSchema>

export const SemanticSearchMemosResponseSchema = Type.Object(
  {
    memos: Type.Optional(
      Type.Array(MemoSchema, { description: 'The memos, closest to the query in meaning first.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  {
    ref: 'SemanticSearchMemosResponse',
    description: 'Response message for MemoService.SemanticSearchMemos.',
  },
)

export type SemanticSearchMemosResponse = Static<typeof SemanticSearchMemosResponseSchema>

export const SetMemoAttachmentsRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
    }),
    attachments: Type.Array(AttachmentSchema, {
      description: 'Required. The complete set of attachments for the memo.',
    }),
  },
  {
    ref: 'SetMemoAttachmentsRequest',
    description: 'Request message for MemoService.SetMemoAttachments.',
  },
)

export type SetMemoAttachmentsRequest = Static<typeof SetMemoAttachmentsRequestSchema>

export const SetMemoRelationsRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
    }),
    relations: Type.Array(MemoRelationSchema, {
      description: 'Required. The complete set of relations for the memo.',
    }),
  },
  {
    ref: 'SetMemoRelationsRequest',
    description: 'Request message for MemoService.SetMemoRelations.',
  },
)

export type SetMemoRelationsRequest = Static<typeof SetMemoRelationsRequestSchema>

export const SignInRequestPasswordCredentialsSchema = Type.Object(
  {
    username: Type.String({ description: 'Required. The username to sign in with.' }),
    password: Type.String({ description: 'Required. The password to sign in with.' }),
  },
  {
    ref: 'SignInRequest_PasswordCredentials',
    description:
      'PasswordCredentials are a username and password.\n Regular users cannot use them when the instance disallows password sign-in.',
  },
)

export type SignInRequestPasswordCredentials = Static<typeof SignInRequestPasswordCredentialsSchema>

export const SignInRequestSsoCredentialsSchema = Type.Object(
  {
    identityProvider: Type.String({
      description:
        'Required. The resource name of the identity provider.\n Format: identity-providers/{idp}',
    }),
    code: Type.String({
      description: 'Required. The authorization code returned by the identity provider.',
    }),
    redirectUri: Type.String({
      description:
        "Required. The redirect URI used in the authorization request.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
    }),
    codeVerifier: Type.Optional(
      Type.String({
        description:
          'Optional. The PKCE code verifier (RFC 7636). Set it when the authorization request used a code challenge.',
      }),
    ),
  },
  {
    ref: 'SignInRequest_SsoCredentials',
    description:
      'SsoCredentials are the result of an OAuth2 authorization code flow with an identity provider.\n A first sign-in creates a local user unless the instance disallows user registration.',
  },
)

export type SignInRequestSsoCredentials = Static<typeof SignInRequestSsoCredentialsSchema>

export const SignInRequestSchema = Type.Object(
  {
    passwordCredentials: Type.Optional(SignInRequestPasswordCredentialsSchema),
    ssoCredentials: Type.Optional(SignInRequestSsoCredentialsSchema),
  },
  { ref: 'SignInRequest', description: 'Request message for AuthService.SignIn.' },
)

export type SignInRequest = Static<typeof SignInRequestSchema>

export const SignInResponseSchema = Type.Object(
  {
    user: Type.Optional(UserSchema),
    accessToken: Type.Optional(
      Type.String({
        description:
          'The short-lived access token for API requests.\n Keep it in memory only, not in localStorage.',
      }),
    ),
    accessTokenExpireTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the access token expires.\n Call RefreshToken before this time.',
      }),
    ),
  },
  { ref: 'SignInResponse', description: 'Response message for AuthService.SignIn.' },
)

export type SignInResponse = Static<typeof SignInResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: Type.Optional(
      Type.Array(GoogleProtobufAnySchema, {
        description:
          'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const SuggestTagsRequestSchema = Type.Object(
  {
    content: Type.String({ description: 'The current Markdown draft, up to 64 KiB.' }),
    candidateTags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional vocabulary to prefer. Supply up to 64 tag values without the leading hash, each at most 256 bytes.\n Values that are not valid tags are ignored.',
      }),
    ),
  },
  { ref: 'SuggestTagsRequest', description: 'Request message for AIService.SuggestTags.' },
)

export type SuggestTagsRequest = Static<typeof SuggestTagsRequestSchema>

export const SuggestTagsResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Up to three matching candidates, most relevant first. If none fit, this may contain one new tag.\n Values omit the leading hash and exclude tags already in the draft. The list may be empty.',
      }),
    ),
  },
  { ref: 'SuggestTagsResponse', description: 'Response message for AIService.SuggestTags.' },
)

export type SuggestTagsResponse = Static<typeof SuggestTagsResponseSchema>

export const TestInstanceEmailSettingRequestSchema = Type.Object(
  {
    email: Type.Optional(NotificationSettingEmailSettingSchema),
    recipientEmail: Type.Optional(
      Type.String({
        description:
          "Optional. The recipient email address. If omitted, the current user's email address is used.",
      }),
    ),
  },
  {
    ref: 'TestInstanceEmailSettingRequest',
    description: 'Request message for InstanceService.TestInstanceEmailSetting.',
  },
)

export type TestInstanceEmailSettingRequest = Static<typeof TestInstanceEmailSettingRequestSchema>

export const TranscriptionAudioSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description: 'Input only. Inline audio bytes, at most 25 MiB.',
        writeOnly: true,
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'URI of the audio content. Reserved for future use; the service rejects requests that set it.',
      }),
    ),
    filename: Type.Optional(
      Type.String({ description: 'Optional. The uploaded filename, at most 255 characters.' }),
    ),
    contentType: Type.Optional(
      Type.String({
        description:
          'Optional. The MIME type of the audio. If empty, the service detects it from the content.',
      }),
    ),
  },
  {
    ref: 'TranscriptionAudio',
    description: 'TranscriptionAudio is the audio input for a transcription.',
  },
)

export type TranscriptionAudio = Static<typeof TranscriptionAudioSchema>

export const TranscribeRequestSchema = Type.Object(
  { audio: TranscriptionAudioSchema },
  { ref: 'TranscribeRequest', description: 'Request message for AIService.Transcribe.' },
)

export type TranscribeRequest = Static<typeof TranscribeRequestSchema>

export const TranscribeResponseSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'The transcribed text.' })) },
  { ref: 'TranscribeResponse', description: 'Response message for AIService.Transcribe.' },
)

export type TranscribeResponse = Static<typeof TranscribeResponseSchema>

export const UploadAttachmentSpecSchema = Type.Object(
  {
    attachment: AttachmentSchema,
    attachmentId: Type.Optional(
      Type.String({
        description:
          'Optional. The ID to use for the attachment. If empty, a unique ID is generated.\n Format: ^[a-zA-Z0-9]([a-zA-Z0-9-]{0,34}[a-zA-Z0-9])?$',
      }),
    ),
    totalSize: Type.Optional(
      Type.String({
        description:
          'Optional. Total size of the file in bytes before media processing. Zero represents an empty file.',
      }),
    ),
    replaceAttachment: Type.Optional(
      Type.String({
        description:
          'Optional. The name of an existing attachment whose content the finished upload replaces, instead of creating one.\n The attachment keeps its name, memo and creation time; its filename, type, size and media metadata come from this\n upload, and its cached thumbnail is dropped. attachment_id and attachment.memo must be empty. Only the uploader of\n the attachment or an admin may replace it. An external link or part of a motion photo cannot be replaced.\n Format: attachments/{attachment}',
      }),
    ),
  },
  {
    ref: 'UploadAttachmentSpec',
    description:
      'UploadAttachmentSpec describes the attachment that a new upload creates, or whose content it replaces.',
  },
)

export type UploadAttachmentSpec = Static<typeof UploadAttachmentSpecSchema>

export const UploadAttachmentRequestSchema = Type.Object(
  {
    spec: Type.Optional(UploadAttachmentSpecSchema),
    uploadId: Type.Optional(
      Type.String({ description: 'Continues the upload identified by a previous response.' }),
    ),
    writeOffset: Type.String({
      description:
        'Required. Zero-based byte offset at which data is written. Must equal the committed size, except when retrying\n the most recently accepted chunk with identical bytes and offset, which is accepted without writing again.',
    }),
    data: Type.Optional(
      Type.String({
        description:
          'Optional. File bytes, at most max_chunk_size long. With no data and finish_write false, the call reports\n progress without writing, and write_offset is ignored.',
      }),
    ),
    finishWrite: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Finalize the upload after writing data. The committed size must then equal total_size. Any later call\n for the same upload_id returns the created attachment.',
      }),
    ),
  },
  {
    ref: 'UploadAttachmentRequest',
    description: 'Request message for AttachmentService.UploadAttachment.',
  },
)

export type UploadAttachmentRequest = Static<typeof UploadAttachmentRequestSchema>

export const UploadAttachmentResponseSchema = Type.Object(
  {
    uploadId: Type.Optional(
      Type.String({ description: 'Opaque ID for subsequent calls. This is not a resource name.' }),
    ),
    committedSize: Type.Optional(
      Type.String({ description: 'Number of file bytes committed so far.' }),
    ),
    maxChunkSize: Type.Optional(
      Type.Integer({ description: 'Maximum number of data bytes accepted in one call.' }),
    ),
    attachment: Type.Optional(AttachmentSchema),
  },
  {
    ref: 'UploadAttachmentResponse',
    description: 'Response message for AttachmentService.UploadAttachment.',
  },
)

export type UploadAttachmentResponse = Static<typeof UploadAttachmentResponseSchema>

export const UpsertMemoReactionRequestSchema = Type.Object(
  {
    parent: Type.String({
      description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
    }),
    reaction: ReactionSchema,
  },
  {
    ref: 'UpsertMemoReactionRequest',
    description: 'Request message for MemoService.UpsertMemoReaction.',
  },
)

export type UpsertMemoReactionRequest = Static<typeof UpsertMemoReactionRequestSchema>

export const UserUsageLimitsSchema = Type.Object(
  {
    memoCount: Type.Optional(
      Type.String({ description: 'The number of memos the user may have created.' }),
    ),
    memoContentBytes: Type.Optional(
      Type.String({ description: "The UTF-8 size in bytes of one memo's content." }),
    ),
    storageBytes: Type.Optional(
      Type.String({ description: "The total size in bytes of the user's uploads." }),
    ),
    uploadBytes: Type.Optional(
      Type.String({ description: 'The size in bytes of one uploaded file.' }),
    ),
  },
  {
    ref: 'UserUsage_Limits',
    description: 'Limits is the limit for each metric. An unset limit is unlimited, as is 0.',
  },
)

export type UserUsageLimits = Static<typeof UserUsageLimitsSchema>

export const UserUsageSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Identifier. The resource name of the user usage singleton.\n Format: users/{user}/usage',
      }),
    ),
    memoCount: Type.Optional(
      Type.String({
        description:
          'The number of memos the user created, including comments, archived\n memos, and memos in Spaces.',
      }),
    ),
    storageBytes: Type.Optional(
      Type.String({
        description:
          "The total size in bytes of the user's uploads, including uploads not\n attached to a memo. External links do not count.",
      }),
    ),
    limits: Type.Optional(UserUsageLimitsSchema),
    limitIndex: Type.Optional(
      Type.Integer({
        description:
          'The position of the entry in effect in the USAGE_LIMITS setting, starting\n at 0. The default is the last entry.',
      }),
    ),
  },
  {
    ref: 'UserUsage',
    description: "UserUsage is a user's usage and the limit set in effect for the user.",
  },
)

export type UserUsage = Static<typeof UserUsageSchema>
