import { t } from 'elysia'

export const AICapabilitySchema = t.Object(
  {
    kind: t.Optional(
      t.UnionEnum(
        ['AI_CAPABILITY_KIND_UNSPECIFIED', 'TEXT_GENERATION', 'TRANSCRIPTION', 'EMBEDDING'],
        { description: 'The capability.', default: undefined },
      ),
    ),
    suggestedModel: t.Optional(
      t.String({
        description:
          'A model that serves the capability well. Empty when there is no single good default.',
      }),
    ),
  },
  { description: 'AICapability is one capability an AI provider type can serve.' },
)

export const AIProviderTypeInfoSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        [
          'AI_PROVIDER_TYPE_UNSPECIFIED',
          'OPENAI',
          'GEMINI',
          'ANTHROPIC',
          'DEEPSEEK',
          'OPENROUTER',
          'OLLAMA',
          'OPENAI_COMPATIBLE',
          'ANTHROPIC_COMPATIBLE',
        ],
        { description: 'The type described.', default: undefined },
      ),
    ),
    defaultEndpoint: t.Optional(
      t.String({
        description:
          'The endpoint used when a provider leaves its endpoint empty. Empty when the type requires an endpoint.',
      }),
    ),
    apiKeyRequired: t.Optional(
      t.Boolean({ description: 'Whether a provider of this type needs an API key.' }),
    ),
    apiKeyUrl: t.Optional(
      t.String({
        description:
          'Where to create an API key for this type. Empty when there is no single place.',
      }),
    ),
    local: t.Optional(
      t.Boolean({
        description:
          "Whether the service usually runs on the administrator's own machine or network rather than in the cloud.",
      }),
    ),
    capabilities: t.Optional(
      t.Array(AICapabilitySchema, {
        description: 'The capabilities a provider of this type can serve.',
      }),
    ),
  },
  { description: 'AIProviderTypeInfo describes one AI provider type.' },
)

export const AcceptSpaceInvitationRequestSchema = t.Object(
  {
    name: t.String({
      description:
        'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
    }),
  },
  { description: 'Request message for SpaceService.AcceptSpaceInvitation.' },
)

export const MotionMediaSchema = t.Object(
  {
    family: t.Optional(
      t.UnionEnum(['MOTION_MEDIA_FAMILY_UNSPECIFIED', 'APPLE_LIVE_PHOTO', 'ANDROID_MOTION_PHOTO'], {
        description: 'The motion photo format.',
        default: undefined,
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['MOTION_MEDIA_ROLE_UNSPECIFIED', 'STILL', 'VIDEO', 'CONTAINER'], {
        description: 'The part this attachment plays in the motion photo.',
        default: undefined,
      }),
    ),
    groupId: t.Optional(
      t.String({
        description:
          "Groups the attachments that belong to one motion photo. Required for client-supplied Apple Live Photo metadata;\n for an Android motion photo it is the attachment's own ID.",
      }),
    ),
    presentationTimestampUs: t.Optional(
      t.String({
        description: 'Presentation timestamp of the still frame within the video, in microseconds.',
      }),
    ),
    hasEmbeddedVideo: t.Optional(
      t.Boolean({
        description:
          'Whether the file embeds the motion video, as in an Android motion photo container.',
      }),
    ),
  },
  { description: 'MotionMedia links the parts of a motion photo.' },
)

export const MediaCaptureTimeSchema = t.Object(
  {
    localDateTime: t.Optional(
      t.String({
        description:
          'Local date and time without a time zone, formatted as YYYY-MM-DDTHH:mm:ss[.fraction].',
      }),
    ),
    utcOffset: t.Optional(t.String({ description: 'UTC offset formatted as Z or +/-HH:MM.' })),
  },
  { description: 'MediaCaptureTime is the local time at which media was captured.' },
)

export const MediaLocationSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'WGS84 latitude in decimal degrees. Must be provided with longitude.',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'WGS84 longitude in decimal degrees. Must be provided with latitude.',
      }),
    ),
    altitudeMeters: t.Optional(
      t.Number({
        format: 'double',
        description: 'Signed altitude in meters relative to sea level.',
      }),
    ),
  },
  { description: 'MediaLocation is the geographic location at which media was captured.' },
)

export const PhotoMetadataSchema = t.Object(
  {
    captureTime: t.Optional(MediaCaptureTimeSchema),
    location: t.Optional(MediaLocationSchema),
    sourceExifOrientation: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'EXIF orientation value from 1 through 8 as recorded by the source file.\n This value is informational and must not be reapplied to the stored attachment;\n width and height already describe its display-oriented dimensions.',
      }),
    ),
    cameraMake: t.Optional(t.String({ description: 'The camera manufacturer.' })),
    cameraModel: t.Optional(t.String({ description: 'The camera model.' })),
    lensModel: t.Optional(t.String({ description: 'The lens model.' })),
    fNumber: t.Optional(t.Number({ format: 'double', description: 'The aperture f-number.' })),
    exposureTimeSeconds: t.Optional(
      t.Number({ format: 'double', description: 'The exposure time in seconds.' }),
    ),
    iso: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ISO sensitivity.',
      }),
    ),
    focalLengthMm: t.Optional(
      t.Number({ format: 'double', description: 'The focal length in millimeters.' }),
    ),
  },
  { description: 'PhotoMetadata is metadata recorded by the source of a photo.' },
)

export const VideoMetadataSchema = t.Object(
  {
    durationSeconds: t.Optional(
      t.Number({ format: 'double', description: 'The duration of the video in seconds.' }),
    ),
  },
  { description: 'VideoMetadata is metadata recorded by the source of a video.' },
)

export const MediaMetadataSchema = t.Object(
  {
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Display-oriented width in pixels. Must be provided with height.',
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Display-oriented height in pixels. Must be provided with width.',
      }),
    ),
    photo: t.Optional(PhotoMetadataSchema),
    video: t.Optional(VideoMetadataSchema),
  },
  {
    description:
      'MediaMetadata contains normalized metadata explicitly supplied by a client.\n The service validates and stores this data but does not extract it from the media file.',
  },
)

export const AttachmentSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
      }),
    ),
    creator: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
        readOnly: true,
      }),
    ),
    filename: t.String({ description: 'Required. The filename of the attachment.' }),
    type: t.String({
      description:
        'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
    }),
    content: t.Optional(
      t.String({ description: 'Input only. The content of the attachment.', writeOnly: true }),
    ),
    externalLink: t.Optional(
      t.String({
        description:
          'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
      }),
    ),
    motionMedia: t.Optional(MotionMediaSchema),
    mediaMetadata: t.Optional(MediaMetadataSchema),
    memo: t.Optional(
      t.String({
        description:
          'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
      }),
    ),
    size: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The size of the stored content in bytes.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. The creation time.', readOnly: true }),
    ),
  },
  { description: 'Attachment is a file uploaded by a user, optionally linked to a memo.' },
)

export const BatchDeleteAttachmentsRequestSchema = t.Object(
  {
    names: t.Array(t.String(), {
      description:
        'Required. The names of the attachments to delete, at most 100. Duplicate names are ignored.\n Format: attachments/{attachment}',
    }),
  },
  { description: 'Request message for AttachmentService.BatchDeleteAttachments.' },
)

export const BatchGetInstanceSettingsRequestSchema = t.Object(
  {
    names: t.Array(t.String(), {
      description:
        'Required. The resource names of the instance settings. At most 100.\n Format: instance/settings/{setting}',
    }),
  },
  { description: 'Request message for InstanceService.BatchGetInstanceSettings.' },
)

export const GeneralSettingCustomProfileSchema = t.Object(
  {
    title: t.Optional(t.String({ description: 'The instance title.' })),
    description: t.Optional(t.String({ description: 'The instance description.' })),
    logoUrl: t.Optional(t.String({ description: 'The URL of the instance logo.' })),
  },
  { description: 'CustomProfile is the instance branding.' },
)

export const InstanceSettingGeneralSettingSchema = t.Object(
  {
    customProfile: t.Optional(GeneralSettingCustomProfileSchema),
    disallowUserRegistration: t.Optional(
      t.Boolean({ description: 'Whether user self-registration is disabled.' }),
    ),
    disallowPasswordAuth: t.Optional(
      t.Boolean({ description: 'Whether password authentication is disabled.' }),
    ),
    disallowChangeUsername: t.Optional(
      t.Boolean({ description: 'Whether users are prevented from changing their username.' }),
    ),
    disallowChangeNickname: t.Optional(
      t.Boolean({ description: 'Whether users are prevented from changing their nickname.' }),
    ),
    weekStartDayOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The first day of the week as an offset from Sunday.\n 0: Sunday, 1: Monday, 2: Tuesday, 3: Wednesday, 4: Thursday, 5: Friday, 6: Saturday.\n Default is Sunday.',
      }),
    ),
    additionalStyle: t.Optional(t.String({ description: 'Custom CSS injected into the web app.' })),
    additionalScript: t.Optional(
      t.String({ description: 'Custom JavaScript injected into the web app.' }),
    ),
  },
  { description: 'GeneralSetting is the general instance configuration.' },
)

export const StorageS3ConfigSchema = t.Object(
  {
    endpoint: t.Optional(t.String({ description: 'The S3 endpoint URL.' })),
    region: t.Optional(t.String({ description: 'The S3 region.' })),
    bucket: t.Optional(t.String({ description: 'The S3 bucket.' })),
    accessKeyId: t.Optional(t.String({ description: 'The S3 access key ID.' })),
    accessKeySecret: t.Optional(
      t.String({
        description:
          'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
        writeOnly: true,
      }),
    ),
    usePathStyle: t.Optional(
      t.Boolean({
        description: 'Whether to use path-style addressing instead of virtual-hosted-style.',
      }),
    ),
    insecureSkipTlsVerify: t.Optional(
      t.Boolean({
        description:
          'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
      }),
    ),
  },
  {
    description:
      'S3Config is the configuration of an S3-compatible object store.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
  },
)

export const InstanceSettingStorageSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The stable identifier referenced by attachments.' })),
    name: t.Optional(t.String({ description: 'The human-readable storage name.' })),
    type: t.Optional(
      t.UnionEnum(['STORAGE_TYPE_UNSPECIFIED', 'DATABASE', 'LOCAL', 'S3'], {
        description: 'The storage backend.',
        default: undefined,
      }),
    ),
    s3Config: t.Optional(StorageS3ConfigSchema),
  },
  { description: 'Storage is a configured attachment storage instance.' },
)

export const StorageSettingS3ConfigSchema = t.Object(
  {
    endpoint: t.Optional(t.String({ description: 'The S3 endpoint URL.' })),
    region: t.Optional(t.String({ description: 'The S3 region.' })),
    bucket: t.Optional(t.String({ description: 'The S3 bucket.' })),
    accessKeyId: t.Optional(t.String({ description: 'The S3 access key ID.' })),
    accessKeySecret: t.Optional(
      t.String({
        description:
          'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
        writeOnly: true,
      }),
    ),
    usePathStyle: t.Optional(
      t.Boolean({
        description: 'Whether to use path-style addressing instead of virtual-hosted-style.',
      }),
    ),
    insecureSkipTlsVerify: t.Optional(
      t.Boolean({
        description:
          'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
      }),
    ),
  },
  {
    description:
      'S3Config is the legacy S3 configuration, retained for compatibility with existing clients.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
  },
)

export const InstanceSettingStorageSettingSchema = t.Object(
  {
    storages: t.Optional(
      t.Array(InstanceSettingStorageSchema, {
        description:
          'Configured storage instances, including inactive instances still referenced by attachments.',
      }),
    ),
    defaultStorageId: t.Optional(
      t.String({ description: 'The ID of the storage used for new attachments.' }),
    ),
    filepathTemplate: t.Optional(
      t.String({
        description:
          'The template of attachment file paths.\n Default is assets/{timestamp}_{uuid}_{filename}.',
      }),
    ),
    storageType: t.Optional(
      t.UnionEnum(['STORAGE_TYPE_UNSPECIFIED', 'DATABASE', 'LOCAL', 'S3'], {
        description: 'Legacy compatibility field. New clients use default_storage_id.',
        default: undefined,
      }),
    ),
    s3Config: t.Optional(StorageSettingS3ConfigSchema),
  },
  { description: 'StorageSetting is the attachment storage configuration.' },
)

export const ColorSchema = t.Object(
  {
    red: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
    green: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    blue: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    alpha: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The fraction of this color that should be applied to the pixel. That is,\n the final pixel color is defined by the equation:\n\n   `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)`\n\n This means that a value of 1.0 corresponds to a solid color, whereas\n a value of 0.0 corresponds to a completely transparent color. This\n uses a wrapper message rather than a simple float scalar so that it is\n possible to distinguish between a default value and the value being unset.\n If omitted, this color object is rendered as a solid color\n (as if the alpha value had been explicitly given a value of 1.0).',
      }),
    ),
  },
  {
    description:
      "Represents a color in the RGBA color space. This representation is designed\n for simplicity of conversion to/from color representations in various\n languages over compactness. For example, the fields of this representation\n can be trivially provided to the constructor of `java.awt.Color` in Java; it\n can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha`\n method in iOS; and, with just a little work, it can be easily formatted into\n a CSS `rgba()` string in JavaScript.\n\n This reference page doesn't carry information about the absolute color\n space\n that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB,\n DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color\n space.\n\n When color equality needs to be decided, implementations, unless\n documented otherwise, treat two colors as equal if all their red,\n green, blue, and alpha values each differ by at most 1e-5.\n\n Example (Java):\n\n      import com.google.type.Color;\n\n      // ...\n      public static java.awt.Color fromProto(Color protocolor) {\n        float alpha = protocolor.hasAlpha()\n            ? protocolor.getAlpha().getValue()\n            : 1.0;\n\n        return new java.awt.Color(\n            protocolor.getRed(),\n            protocolor.getGreen(),\n            protocolor.getBlue(),\n            alpha);\n      }\n\n      public static Color toProto(java.awt.Color color) {\n        float red = (float) color.getRed();\n        float green = (float) color.getGreen();\n        float blue = (float) color.getBlue();\n        float denominator = 255.0;\n        Color.Builder resultBuilder =\n            Color\n                .newBuilder()\n                .setRed(red / denominator)\n                .setGreen(green / denominator)\n                .setBlue(blue / denominator);\n        int alpha = color.getAlpha();\n        if (alpha != 255) {\n          result.setAlpha(\n              FloatValue\n                  .newBuilder()\n                  .setValue(((float) alpha) / denominator)\n                  .build());\n        }\n        return resultBuilder.build();\n      }\n      // ...\n\n Example (iOS / Obj-C):\n\n      // ...\n      static UIColor* fromProto(Color* protocolor) {\n         float red = [protocolor red];\n         float green = [protocolor green];\n         float blue = [protocolor blue];\n         FloatValue* alpha_wrapper = [protocolor alpha];\n         float alpha = 1.0;\n         if (alpha_wrapper != nil) {\n           alpha = [alpha_wrapper value];\n         }\n         return [UIColor colorWithRed:red green:green blue:blue alpha:alpha];\n      }\n\n      static Color* toProto(UIColor* color) {\n          CGFloat red, green, blue, alpha;\n          if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) {\n            return nil;\n          }\n          Color* result = [[Color alloc] init];\n          [result setRed:red];\n          [result setGreen:green];\n          [result setBlue:blue];\n          if (alpha <= 0.9999) {\n            [result setAlpha:floatWrapperWithValue(alpha)];\n          }\n          [result autorelease];\n          return result;\n     }\n     // ...\n\n  Example (JavaScript):\n\n     // ...\n\n     var protoToCssColor = function(rgb_color) {\n        var redFrac = rgb_color.red || 0.0;\n        var greenFrac = rgb_color.green || 0.0;\n        var blueFrac = rgb_color.blue || 0.0;\n        var red = Math.floor(redFrac * 255);\n        var green = Math.floor(greenFrac * 255);\n        var blue = Math.floor(blueFrac * 255);\n\n        if (!('alpha' in rgb_color)) {\n           return rgbToCssColor(red, green, blue);\n        }\n\n        var alphaFrac = rgb_color.alpha.value || 0.0;\n        var rgbParams = [red, green, blue].join(',');\n        return ['rgba(', rgbParams, ',', alphaFrac, ')'].join('');\n     };\n\n     var rgbToCssColor = function(red, green, blue) {\n       var rgbNumber = new Number((red << 16) | (green << 8) | blue);\n       var hexString = rgbNumber.toString(16);\n       var missingZeros = 6 - hexString.length;\n       var resultBuilder = ['#'];\n       for (var i = 0; i < missingZeros; i++) {\n          resultBuilder.push('0');\n       }\n       resultBuilder.push(hexString);\n       return resultBuilder.join('');\n     };\n\n     // ...",
  },
)

export const InstanceSettingTagMetadataSchema = t.Object(
  {
    backgroundColor: t.Optional(ColorSchema),
    blurContent: t.Optional(
      t.Boolean({ description: 'Whether memos with this tag have their content blurred.' }),
    ),
  },
  { description: 'TagMetadata is the display metadata for a tag.' },
)

export const InstanceSettingTagsSettingSchema = t.Object(
  {
    tags: t.Optional(
      t.Record(t.String(), InstanceSettingTagMetadataSchema, {
        description:
          'Map of tag name pattern to tag metadata.\n Each key is treated as an anchored regular expression (^pattern$), so a single entry like "project/.*" matches\n all tags under that prefix. Exact tag names are also valid.',
      }),
    ),
  },
  {
    description:
      'TagsSetting is the instance-wide tag metadata configuration.\n Active tag metadata is stored in per-user tag settings. This message remains for backward compatibility with\n existing clients and migrations.',
  },
)

export const NotificationSettingEmailSettingSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Whether email notifications are enabled.' })),
    smtpHost: t.Optional(t.String({ description: 'The SMTP server host.' })),
    smtpPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The SMTP server port.',
      }),
    ),
    smtpUsername: t.Optional(t.String({ description: 'The SMTP username.' })),
    smtpPassword: t.Optional(
      t.String({
        description:
          'Input only. The SMTP password. Never returned. An empty value keeps the stored password, unless the host,\n port, username or encryption settings change.',
        writeOnly: true,
      }),
    ),
    useTls: t.Optional(t.Boolean({ description: 'Whether to use STARTTLS.' })),
    useSsl: t.Optional(t.Boolean({ description: 'Whether to use implicit SSL/TLS.' })),
    fromEmail: t.Optional(t.String({ description: 'The sender email address.' })),
    fromName: t.Optional(t.String({ description: 'The sender display name.' })),
    replyTo: t.Optional(t.String({ description: 'The Reply-To email address.' })),
  },
  { description: 'EmailSetting is the SMTP configuration for notification emails.' },
)

export const InstanceSettingNotificationSettingSchema = t.Object(
  { email: t.Optional(NotificationSettingEmailSettingSchema) },
  { description: 'NotificationSetting is the notification transport configuration.' },
)

export const InstanceSettingAIProviderConfigSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description: 'The provider ID, unique within the setting. Generated when empty.',
      }),
    ),
    title: t.String({ description: 'Required. The display title.' }),
    type: t.UnionEnum(
      [
        'AI_PROVIDER_TYPE_UNSPECIFIED',
        'OPENAI',
        'GEMINI',
        'ANTHROPIC',
        'DEEPSEEK',
        'OPENROUTER',
        'OLLAMA',
        'OPENAI_COMPATIBLE',
        'ANTHROPIC_COMPATIBLE',
      ],
      { description: 'Required. The service the provider connects to.', default: undefined },
    ),
    endpoint: t.Optional(
      t.String({
        description:
          "The base URL of the provider API. Empty selects the type's default endpoint; a value equal to the default is\n stored as empty. Required for the *_COMPATIBLE types.\n\n An address without a path takes the path of the type's default endpoint, so http://host:11434 is stored as\n http://host:11434/v1 for OLLAMA. A trailing /v1 is dropped for the Anthropic types, whose API adds it.\n An endpoint with a query or fragment is refused.",
      }),
    ),
    apiKey: t.Optional(
      t.String({
        description:
          'Input only. The API key. Never returned. Required unless the type marks it optional. An empty value keeps the\n stored key while type and endpoint are unchanged; changing either requires the key again, so that it is never\n sent to a different service.',
        writeOnly: true,
      }),
    ),
    apiKeySet: t.ReadonlyOptional(
      t.Boolean({ description: 'Output only. Whether an API key is stored.', readOnly: true }),
    ),
    apiKeyHint: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A masked hint of the stored API key.',
        readOnly: true,
      }),
    ),
  },
  { description: 'AIProviderConfig is one connection to an AI provider.' },
)

export const InstanceSettingTranscriptionConfigSchema = t.Object(
  {
    providerId: t.String({ description: 'Required. The ID of an entry in AISetting.providers.' }),
    model: t.String({ description: "Required. The provider's model identifier." }),
    language: t.Optional(
      t.String({
        description:
          'The ISO 639-1 language hint sent to the provider. Empty lets the provider detect the language.',
      }),
    ),
    prompt: t.Optional(
      t.String({ description: 'A spelling and vocabulary hint sent to the provider.' }),
    ),
  },
  { description: 'TranscriptionConfig selects the provider and model for speech to text.' },
)

export const InstanceSettingTextGenerationConfigSchema = t.Object(
  {
    providerId: t.String({ description: 'Required. The ID of an entry in AISetting.providers.' }),
    model: t.String({ description: "Required. The provider's model identifier." }),
  },
  { description: 'TextGenerationConfig selects the provider and model for text generation.' },
)

export const InstanceSettingEmbeddingConfigSchema = t.Object(
  {
    providerId: t.String({ description: 'Required. The ID of an entry in AISetting.providers.' }),
    model: t.String({ description: "Required. The provider's model identifier." }),
  },
  { description: 'EmbeddingConfig selects the provider and model for text embedding.' },
)

export const InstanceSettingAISettingSchema = t.Object(
  {
    providers: t.Optional(
      t.Array(InstanceSettingAIProviderConfigSchema, {
        description: 'The provider connections the capabilities below can use.',
      }),
    ),
    transcription: t.Optional(InstanceSettingTranscriptionConfigSchema),
    textGeneration: t.Optional(InstanceSettingTextGenerationConfigSchema),
    embedding: t.Optional(InstanceSettingEmbeddingConfigSchema),
  },
  {
    description:
      "AISetting is the instance's AI configuration: the provider connections, and the provider and model that\n serve each capability. Admin only. The setting is read and replaced whole.",
  },
)

export const InstanceSettingAccessSettingSchema = t.Object(
  {
    accessMode: t.Optional(
      t.UnionEnum(
        [
          'INSTANCE_ACCESS_MODE_UNSPECIFIED',
          'INSTANCE_ACCESS_MODE_PRIVATE',
          'INSTANCE_ACCESS_MODE_PUBLIC',
        ],
        {
          description:
            'Whether unauthenticated users may access instance content. Must be PRIVATE or PUBLIC on update.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'AccessSetting is the instance access policy.' },
)

export const UsageLimitsSettingUsageLimitSchema = t.Object(
  {
    users: t.Optional(
      t.Array(t.String(), {
        description:
          'The users the entry applies to. Not repeated within an entry.\n Format: users/{user}',
      }),
    ),
    allUsers: t.Optional(
      t.Boolean({
        description:
          'Whether the entry applies to every user. Exactly one entry has it, and\n it is the last entry. An entry has users or all_users, never both.',
      }),
    ),
    memoCount: t.Optional(
      t.String({
        description:
          'The number of memos the user may have created, comments and archived\n memos included.',
      }),
    ),
    memoContentBytes: t.Optional(
      t.String({ description: "The UTF-8 size in bytes of one memo's content." }),
    ),
    storageBytes: t.Optional(
      t.String({
        description:
          "The total size in bytes of the user's uploads. External links do not\n count.",
      }),
    ),
    uploadBytes: t.Optional(t.String({ description: 'The size in bytes of one uploaded file.' })),
  },
  {
    description:
      'UsageLimit is one entry: who it applies to and the limit for each\n metric. An unset limit is unlimited, as is 0.',
  },
)

export const InstanceSettingUsageLimitsSettingSchema = t.Object(
  {
    limits: t.Optional(
      t.Array(UsageLimitsSettingUsageLimitSchema, {
        description:
          'The entries, in the order they are checked. At most 100, naming at most\n 1,000 users in all.',
      }),
    ),
  },
  {
    description:
      "UsageLimitsSetting is an ordered list of limit sets. The first entry that\n names a user is that user's limit set, whole. The last entry has all_users\n set and is the default. The setting is read and replaced whole. Admins\n are limited like everyone else.",
  },
)

export const InstanceSettingSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the instance setting. {setting} is a Key value, such as GENERAL.\n Format: instance/settings/{setting}',
      }),
    ),
    generalSetting: t.Optional(InstanceSettingGeneralSettingSchema),
    storageSetting: t.Optional(InstanceSettingStorageSettingSchema),
    tagsSetting: t.Optional(InstanceSettingTagsSettingSchema),
    notificationSetting: t.Optional(InstanceSettingNotificationSettingSchema),
    aiSetting: t.Optional(InstanceSettingAISettingSchema),
    accessSetting: t.Optional(InstanceSettingAccessSettingSchema),
    usageLimitsSetting: t.Optional(InstanceSettingUsageLimitsSettingSchema),
  },
  { description: 'InstanceSetting is one group of instance-wide settings, selected by its key.' },
)

export const BatchGetInstanceSettingsResponseSchema = t.Object(
  {
    instanceSettings: t.Optional(
      t.Array(InstanceSettingSchema, {
        description: 'The instance settings, in the same order as the requested names.',
      }),
    ),
  },
  { description: 'Response message for InstanceService.BatchGetInstanceSettings.' },
)

export const BatchGetLinkMetadataRequestSchema = t.Object(
  { urls: t.Array(t.String(), { description: 'Required. The link URLs. At most 10.' }) },
  { description: 'Request message for MemoService.BatchGetLinkMetadata.' },
)

export const LinkMetadataSchema = t.Object(
  {
    url: t.Optional(t.String({ description: 'The link URL as given in the request.' })),
    title: t.Optional(t.String({ description: 'The page title.' })),
    description: t.Optional(t.String({ description: 'The page description.' })),
    image: t.Optional(t.String({ description: 'The preview image URL.' })),
  },
  { description: 'LinkMetadata is the preview metadata of a web link.' },
)

export const BatchGetLinkMetadataResponseSchema = t.Object(
  {
    linkMetadata: t.Optional(
      t.Array(LinkMetadataSchema, {
        description: 'The link metadata, in the same order as the requested URLs.',
      }),
    ),
  },
  { description: 'Response message for MemoService.BatchGetLinkMetadata.' },
)

export const BatchGetUsersRequestSchema = t.Object(
  {
    names: t.Array(t.String(), {
      description:
        'Required. The resource names of the users to get. Empty and duplicate\n entries are ignored. At most 100 non-empty names are allowed.\n Format: users/{user}',
    }),
  },
  { description: 'Request message for UserService.BatchGetUsers.' },
)

export const UserSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
      }),
    ),
    username: t.String({ description: 'Required. The unique username, used to sign in.' }),
    displayName: t.Optional(t.String({ description: 'Optional. The display name of the user.' })),
    email: t.Optional(
      t.String({
        description:
          'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
      }),
    ),
    avatarUrl: t.Optional(
      t.String({
        description:
          'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Optional. The description of the user.' })),
    password: t.Optional(
      t.String({
        description: 'Input only. The password of the user. Never returned.',
        writeOnly: true,
      }),
    ),
    role: t.UnionEnum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'], {
      description: 'Required. The role of the user. Only admins can change it.',
      default: undefined,
    }),
    state: t.UnionEnum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'], {
      description: 'Required. The state of the user. Only admins can change it.',
      default: undefined,
    }),
    createTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. The creation timestamp.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. The last update timestamp.', readOnly: true }),
    ),
  },
  { description: 'User is an account on the instance.' },
)

export const BatchGetUsersResponseSchema = t.Object(
  {
    users: t.Optional(
      t.Array(UserSchema, { description: 'The active users that match the requested names.' }),
    ),
  },
  { description: 'Response message for UserService.BatchGetUsers.' },
)

export const ConfigurationStatusManagedResourceSchema = t.Object(
  {
    resource: t.Optional(
      t.String({
        description:
          'The resource name.\n Format: identity-providers/{idp}, instance/settings/{setting}, or users/{user}',
      }),
    ),
    source: t.Optional(
      t.String({ description: 'The configuration file that declares the resource.' }),
    ),
    managedFields: t.Optional(
      t.Array(t.String(), {
        description:
          'The field paths, in JSON names, the configuration manages; "*" means the whole resource.',
      }),
    ),
    ignoredFields: t.Optional(
      t.Array(t.String(), {
        description:
          'The managed field paths the configuration does not write after creation, so the API accepts edits to them.',
      }),
    ),
  },
  { description: 'ManagedResource is one resource the configuration manages.' },
)

export const ConfigurationStatusSchema = t.Object(
  {
    serial: t.Optional(
      t.String({
        description: 'The state record serial; zero before any apply has changed something.',
      }),
    ),
    configDigest: t.Optional(
      t.String({
        description:
          'Identifies the applied configuration, with sensitive values masked before hashing.',
      }),
    ),
    appliedBy: t.Optional(
      t.String({
        description: 'The apply path ("cli" or "startup") and the host of the last apply.',
      }),
    ),
    version: t.Optional(t.String({ description: 'The Memos version of the last apply.' })),
    managedResources: t.Optional(
      t.Array(ConfigurationStatusManagedResourceSchema, {
        description: 'The resources the configuration manages.',
      }),
    ),
    applyTime: t.Optional(
      t.Date({ description: 'When the last apply that changed something ran.' }),
    ),
  },
  { description: 'ConfigurationStatus is what declarative configuration manages on the instance.' },
)

export const CreateLinkedIdentityRequestSchema = t.Object(
  {
    parent: t.String({
      description:
        'Required. The user who owns the linked identity. Must be the caller.\n Format: users/{user}',
    }),
    identityProvider: t.String({
      description: 'Required. The identity provider to link.\n Format: identity-providers/{idp}',
    }),
    code: t.String({ description: 'Required. The authorization code from the identity provider.' }),
    redirectUri: t.String({
      description:
        "Required. The redirect URI used in the OAuth flow.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
    }),
    codeVerifier: t.Optional(
      t.String({ description: 'Optional. The PKCE code verifier used in the OAuth flow.' }),
    ),
  },
  { description: 'Request message for UserService.CreateLinkedIdentity.' },
)

export const CreatePersonalAccessTokenRequestSchema = t.Object(
  {
    parent: t.String({
      description:
        'Required. The user who owns the token. Must be the caller.\n Format: users/{user}',
    }),
    description: t.Optional(t.String({ description: 'Optional. The description of the token.' })),
    expiresInDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The lifetime of the token in days. 0 means the token never\n expires.',
      }),
    ),
  },
  { description: 'Request message for UserService.CreatePersonalAccessToken.' },
)

export const PersonalAccessTokenSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the personal access token.\n Format: users/{user}/personalAccessTokens/{personal_access_token}',
      }),
    ),
    description: t.Optional(t.String({ description: 'Optional. The description of the token.' })),
    createTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. The creation time.', readOnly: true }),
    ),
    expireTime: t.Optional(
      t.Date({
        description: 'Optional. The expiration time. Unset means the token never expires.',
      }),
    ),
    lastUseTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. The time the token was last used.', readOnly: true }),
    ),
  },
  {
    description:
      'PersonalAccessToken is a long-lived token for API and script access.\n PATs are distinct from short-lived JWT access tokens used for session\n authentication.',
  },
)

export const CreatePersonalAccessTokenResponseSchema = t.Object(
  {
    personalAccessToken: t.Optional(PersonalAccessTokenSchema),
    token: t.Optional(
      t.String({ description: 'The token value. This is the only time it is returned.' }),
    ),
  },
  { description: 'Response message for UserService.CreatePersonalAccessToken.' },
)

export const DeclineSpaceInvitationRequestSchema = t.Object(
  {
    name: t.String({
      description:
        'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
    }),
  },
  { description: 'Request message for SpaceService.DeclineSpaceInvitation.' },
)

export const EmbeddingIndexStatusSchema = t.Object(
  {
    memoCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of memos on the instance, comments and archived memos included.',
      }),
    ),
    indexedCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of memos indexed with the current embedding model and text. Zero when the embedding capability\n is off.',
      }),
    ),
    lastFailureReason: t.Optional(
      t.String({
        description:
          "The AI failure reason of the indexer's last failed provider call, as in the errors of AIService.SuggestTags.\n Empty when its last call succeeded or none has failed since the server started.",
      }),
    ),
    lastFailureTime: t.Optional(
      t.Date({
        description:
          'When the last failed provider call happened. Unset when last_failure_reason is empty.',
      }),
    ),
  },
  {
    description:
      'EmbeddingIndexStatus is the progress of the index that MemoService.SemanticSearchMemos reads.',
  },
)

export const FieldMappingSchema = t.Object(
  {
    identifier: t.Optional(
      t.String({
        description:
          'The claim that uniquely identifies the user. Sign-in fails when it is missing or empty.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'The claim used as the display name. Falls back to the identifier when unset.',
      }),
    ),
    email: t.Optional(t.String({ description: 'The claim used as the email address.' })),
    avatarUrl: t.Optional(t.String({ description: 'The claim used as the avatar URL.' })),
  },
  {
    description:
      'FieldMapping maps user info claims of an OAuth2 identity provider to user fields.\n Each field holds the name of a claim.',
  },
)

export const GetCurrentUserResponseSchema = t.Object(
  { user: t.Optional(UserSchema) },
  { description: 'Response message for AuthService.GetCurrentUser.' },
)

export const GetUserWebhookSigningSecretResponseSchema = t.Object(
  {
    signingSecret: t.Optional(
      t.String({
        description: 'The signing secret, in the Standard Webhooks "whsec_<base64>" form.',
      }),
    ),
  },
  { description: 'Response message for UserService.GetUserWebhookSigningSecret.' },
)

export const GoogleProtobufAnySchema = t.Object(
  { '@type': t.Optional(t.String({ description: 'The type of the serialized message.' })) },
  {
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  },
)

export const OAuth2ConfigSchema = t.Object(
  {
    clientId: t.Optional(t.String({ description: 'The OAuth2 client ID.' })),
    clientSecret: t.Optional(
      t.String({
        description: 'The OAuth2 client secret. Write-only: it is never returned in responses.',
      }),
    ),
    authUrl: t.Optional(t.String({ description: 'The authorization endpoint URL.' })),
    tokenUrl: t.Optional(
      t.String({
        description:
          'The token endpoint URL, used to exchange the authorization code for an access token.',
      }),
    ),
    userInfoUrl: t.Optional(
      t.String({
        description: 'The user info endpoint URL, used to fetch the claims of the signed-in user.',
      }),
    ),
    scopes: t.Optional(t.Array(t.String(), { description: 'The scopes to request.' })),
    fieldMapping: t.Optional(FieldMappingSchema),
  },
  { description: 'OAuth2Config is the configuration of an OAuth2 identity provider.' },
)

export const IdentityProviderConfigSchema = t.Object(
  { oauth2Config: t.Optional(OAuth2ConfigSchema) },
  {
    description:
      'IdentityProviderConfig is the type-specific configuration of an identity provider.',
  },
)

export const IdentityProviderSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
      }),
    ),
    type: t.UnionEnum(['TYPE_UNSPECIFIED', 'OAUTH2'], {
      description: 'Required. The type of the identity provider.',
      default: undefined,
    }),
    title: t.String({ description: 'Required. The display title of the identity provider.' }),
    identifierFilter: t.Optional(
      t.String({
        description:
          'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
      }),
    ),
    config: IdentityProviderConfigSchema,
  },
  { description: 'IdentityProvider is an external identity provider users can sign in with.' },
)

export const ImportMemosIssueSchema = t.Object(
  {
    memoUid: t.Optional(
      t.String({ description: 'The archive memo UID the issue concerns, if any.' }),
    ),
    message: t.Optional(t.String({ description: 'A description of the issue.' })),
  },
  {
    description:
      'ImportMemosIssue is one warning or failure of an import, tied to the memo\n UID from the archive when there is one.',
  },
)

export const ImportMemosPlanSchema = t.Object(
  {
    exportTime: t.Optional(t.Date({ description: 'When the archive was written.' })),
    exporter: t.Optional(
      t.String({ description: 'Username of the user who exported the archive.' }),
    ),
    generator: t.Optional(t.String({ description: 'The software that wrote the archive.' })),
    memoCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of memo records in the archive.',
      }),
    ),
    attachmentCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of attachment files in the archive.',
      }),
    ),
    new: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Memos whose UID nobody on the instance holds.',
      }),
    ),
    existing: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Memos the user already holds; the conflict policy applies to them.',
      }),
    ),
    renamed: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Memos whose UID another account holds; they are imported under fresh UIDs.',
      }),
    ),
    warnings: t.Optional(
      t.Array(ImportMemosIssueSchema, {
        description: 'Deviations the archive reader corrected while validating.',
      }),
    ),
  },
  { description: 'ImportMemosPlan describes what importing a staged archive would do.' },
)

export const ImportMemosReportSchema = t.Object(
  {
    created: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of memos created.',
      }),
    ),
    updated: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of existing memos replaced under the REPLACE policy.',
      }),
    ),
    skipped: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of existing memos left untouched under the SKIP policy.',
      }),
    ),
    failed: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of memos that could not be imported.',
      }),
    ),
    warnings: t.Optional(
      t.Array(ImportMemosIssueSchema, {
        description: 'Deviations the importer corrected or tolerated.',
      }),
    ),
    failures: t.Optional(
      t.Array(ImportMemosIssueSchema, {
        description: 'One entry per failed memo, with the reason.',
      }),
    ),
  },
  { description: 'ImportMemosReport is the outcome of an import.' },
)

export const ImportMemosSpecSchema = t.Object(
  {
    totalSize: t.Optional(
      t.String({ description: 'Optional. Total size of the archive in bytes.' }),
    ),
  },
  { description: 'ImportMemosSpec describes a new memo import upload.' },
)

export const ImportMemosRequestSchema = t.Object(
  {
    name: t.String({
      description:
        'Required. The user who receives the memos. Must be the caller.\n Format: users/{user}',
    }),
    spec: t.Optional(ImportMemosSpecSchema),
    uploadId: t.Optional(
      t.String({ description: 'Continues the upload identified by a previous response.' }),
    ),
    writeOffset: t.String({
      description:
        'Required. Zero-based byte offset at which data is written. Must equal the\n committed size, except when retrying the most recently accepted chunk\n with identical bytes and offset, which is accepted without writing again.',
    }),
    data: t.Optional(
      t.String({
        description:
          'Optional. Archive bytes, at most max_chunk_size long. With no data and\n finish_write false, the call reports progress without writing, and\n write_offset is ignored.',
      }),
    ),
    finishWrite: t.Optional(
      t.Boolean({
        description:
          'Optional. Finish the upload after writing data. The committed size must\n then equal total_size. The archive is validated and, unless\n validate_only is set, imported. Any later call for an imported upload\n returns the same report.',
      }),
    ),
    conflictPolicy: t.Optional(
      t.UnionEnum(['CONFLICT_POLICY_UNSPECIFIED', 'SKIP', 'REPLACE', 'DUPLICATE'], {
        description: 'Optional. Read on the finishing call that imports. Unspecified means SKIP.',
        default: undefined,
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'Optional. On a finishing call, validate the archive and return the plan\n without importing. The upload stays staged so a later finishing call can\n import it.',
      }),
    ),
  },
  { description: 'Request message for UserService.ImportMemos.' },
)

export const ImportMemosResponseSchema = t.Object(
  {
    uploadId: t.Optional(
      t.String({ description: 'Opaque ID for subsequent calls. This is not a resource name.' }),
    ),
    committedSize: t.Optional(
      t.String({ description: 'Number of archive bytes committed so far.' }),
    ),
    maxChunkSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of data bytes accepted in one call.',
      }),
    ),
    plan: t.Optional(ImportMemosPlanSchema),
    report: t.Optional(ImportMemosReportSchema),
  },
  { description: 'Response message for UserService.ImportMemos.' },
)

export const InstanceProfileChallengeSchema = t.Object(
  {
    provider: t.Optional(
      t.String({
        description: 'The challenge provider, which selects the widget the web app renders.',
      }),
    ),
    siteKey: t.Optional(
      t.String({ description: "The provider's public site key for the widget." }),
    ),
  },
  { description: 'Challenge describes a proof-of-humanity challenge widget.' },
)

export const InstanceProfileAIFeaturesSchema = t.Object(
  {
    transcription: t.Optional(
      t.Boolean({ description: 'Whether AIService.Transcribe is available.' }),
    ),
    tagSuggestions: t.Optional(
      t.Boolean({ description: 'Whether AIService.SuggestTags is available.' }),
    ),
    semanticSearch: t.Optional(
      t.Boolean({ description: 'Whether MemoService.SemanticSearchMemos is available.' }),
    ),
  },
  { description: 'AIFeatures says which AI features the instance can serve.' },
)

export const InstanceProfileSchema = t.Object(
  {
    version: t.Optional(t.String({ description: 'The version of the running server.' })),
    commit: t.Optional(t.String({ description: 'The build commit of the running server.' })),
    demo: t.Optional(t.Boolean({ description: 'Whether the instance runs in demo mode.' })),
    instanceUrl: t.Optional(t.String({ description: 'The configured URL of the instance.' })),
    accessMode: t.Optional(
      t.UnionEnum(
        [
          'INSTANCE_ACCESS_MODE_UNSPECIFIED',
          'INSTANCE_ACCESS_MODE_PRIVATE',
          'INSTANCE_ACCESS_MODE_PUBLIC',
        ],
        {
          description: 'Whether unauthenticated users may access instance content.',
          default: undefined,
        },
      ),
    ),
    needsSetup: t.Optional(
      t.Boolean({
        description:
          'Whether the instance has no users yet and requires initial setup (creating the first admin account).\n Unlike a null admin, this stays false once any user exists, so an instance that has lost its admins is not\n mistaken for a fresh install.',
      }),
    ),
    admin: t.Optional(UserSchema),
    challenge: t.Optional(InstanceProfileChallengeSchema),
    aiFeatures: t.Optional(InstanceProfileAIFeaturesSchema),
  },
  { description: 'InstanceProfile is the basic information about the instance.' },
)

export const InstanceStatsDatabaseStatsSchema = t.Object(
  {
    driver: t.Optional(
      t.String({ description: 'The database driver: "sqlite", "mysql" or "postgres".' }),
    ),
    sizeBytes: t.Optional(
      t.String({ description: 'The database size in bytes. -1 if unavailable.' }),
    ),
  },
  { description: 'DatabaseStats is the database size statistics.' },
)

export const InstanceStatsSchema = t.Object(
  {
    database: t.Optional(InstanceStatsDatabaseStatsSchema),
    localStorageBytes: t.Optional(
      t.String({
        description: 'The recursive size of the data directory in bytes. -1 if unavailable.',
      }),
    ),
    generatedTime: t.Optional(
      t.Date({ description: 'The time the snapshot was generated on the server.' }),
    ),
  },
  { description: "InstanceStats is a snapshot of the instance's resource usage." },
)

export const LinkedIdentitySchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the linked identity. {linked_identity} is\n the ID of the identity provider.\n Format: users/{user}/linkedIdentities/{linked_identity}',
      }),
    ),
    identityProvider: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the identity provider.\n Format: identity-providers/{idp}',
        readOnly: true,
      }),
    ),
    externalUid: t.Optional(
      t.String({
        description:
          'The external user identifier from the identity provider: the subject that\n signs in as this user. Set by signing in through the provider, or declared\n in a configuration file for a declared user.',
      }),
    ),
  },
  { description: 'LinkedIdentity is an SSO identity linked to a user account.' },
)

export const ListAIProviderModelsResponseSchema = t.Object(
  {
    models: t.Optional(
      t.Array(t.String(), {
        description:
          'The model identifiers the provider reports, sorted. Empty when the provider does not list its models.',
      }),
    ),
  },
  { description: 'Response message for AIService.ListAIProviderModels.' },
)

export const ListAIProviderTypesResponseSchema = t.Object(
  {
    providerTypes: t.Optional(
      t.Array(AIProviderTypeInfoSchema, {
        description: 'Every supported type, in the order a picker should offer them.',
      }),
    ),
  },
  { description: 'Response message for AIService.ListAIProviderTypes.' },
)

export const ListAttachmentsResponseSchema = t.Object(
  {
    attachments: t.Optional(t.Array(AttachmentSchema, { description: 'The attachments.' })),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for AttachmentService.ListAttachments.' },
)

export const ListIdentityProvidersResponseSchema = t.Object(
  {
    identityProviders: t.Optional(
      t.Array(IdentityProviderSchema, { description: 'The identity providers.' }),
    ),
  },
  { description: 'Response message for IdentityProviderService.ListIdentityProviders.' },
)

export const ListLinkedIdentitiesResponseSchema = t.Object(
  {
    linkedIdentities: t.Optional(
      t.Array(LinkedIdentitySchema, { description: 'The linked identities.' }),
    ),
  },
  { description: 'Response message for UserService.ListLinkedIdentities.' },
)

export const ListMemoAttachmentsResponseSchema = t.Object(
  {
    attachments: t.Optional(t.Array(AttachmentSchema, { description: 'The attachments.' })),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for MemoService.ListMemoAttachments.' },
)

export const ReactionSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Identifier. The resource name of the reaction.\n Format: memos/{memo}/reactions/{reaction}',
        readOnly: true,
      }),
    ),
    creator: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the creator.\n Format: users/{user}',
        readOnly: true,
      }),
    ),
    reactionType: t.String({
      description: 'Required. The reaction, such as an emoji ("👍", "❤️", "😄").',
    }),
    createTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. The creation time.', readOnly: true }),
    ),
  },
  { description: 'Reaction is a reaction a user leaves on a memo.' },
)

export const ListMemoReactionsResponseSchema = t.Object(
  {
    reactions: t.Optional(t.Array(ReactionSchema, { description: 'The reactions.' })),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for MemoService.ListMemoReactions.' },
)

export const MemoRelationMemoRefSchema = t.Object(
  {
    name: t.String({
      description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
    }),
    snippet: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A plain-text snippet of the memo content. Empty in\n ListMemos responses.',
        readOnly: true,
      }),
    ),
  },
  { description: 'MemoRef identifies a memo in a relation.' },
)

export const MemoRelationSchema = t.Object(
  {
    memo: MemoRelationMemoRefSchema,
    relatedMemo: MemoRelationMemoRefSchema,
    type: t.UnionEnum(['TYPE_UNSPECIFIED', 'REFERENCE'], {
      description: 'Required. The type of the relation.',
      default: undefined,
    }),
  },
  { description: 'MemoRelation is a directed link from one memo to another.' },
)

export const ListMemoRelationsResponseSchema = t.Object(
  {
    relations: t.Optional(t.Array(MemoRelationSchema, { description: 'The relations.' })),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for MemoService.ListMemoRelations.' },
)

export const MemoShareSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the share. The {share} segment is the\n opaque token used in the share URL.\n Format: memos/{memo}/shares/{share}',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. The creation time.', readOnly: true }),
    ),
    expireTime: t.Optional(
      t.Date({
        description:
          'Optional. The time after which the share link stops working. Must be in\n the future when set. If unset, the link never expires.',
      }),
    ),
  },
  {
    description:
      'MemoShare is an access grant that permits read-only access to a memo via an\n opaque bearer token.',
  },
)

export const ListMemoSharesResponseSchema = t.Object(
  { memoShares: t.Optional(t.Array(MemoShareSchema, { description: 'The share links.' })) },
  { description: 'Response message for MemoService.ListMemoShares.' },
)

export const MemoViewIconSchema = t.Object({
  emoji: t.Optional(t.String({ description: 'A Unicode emoji sequence.' })),
  lucide: t.Optional(t.String({ description: 'A canonical Lucide icon name, such as "leaf".' })),
})

export const MemoViewSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
      }),
    ),
    title: t.String({ description: 'Required. The title of the memo view.' }),
    filter: t.String({
      description:
        'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
    }),
    icon: t.Optional(MemoViewIconSchema),
  },
  { description: "MemoView is a user's saved memo filter." },
)

export const ListMemoViewsResponseSchema = t.Object(
  { memoViews: t.Optional(t.Array(MemoViewSchema, { description: 'The memo views.' })) },
  { description: 'Response message for UserService.ListMemoViews.' },
)

export const LocationSchema = t.Object(
  {
    placeholder: t.Optional(
      t.String({ description: 'Optional. A human-readable label for the location.' }),
    ),
    latitude: t.Optional(
      t.Number({ format: 'double', description: 'Optional. The latitude of the location.' }),
    ),
    longitude: t.Optional(
      t.Number({ format: 'double', description: 'Optional. The longitude of the location.' }),
    ),
  },
  { description: 'Location is a geographic location attached to a memo.' },
)

export const MemoPropertySchema = t.Object(
  {
    title: t.Optional(
      t.String({
        description: 'The text of the H1 heading when it is the first block of the content.',
      }),
    ),
    hasLink: t.Optional(t.Boolean({ description: 'Whether the content contains a link.' })),
    hasCode: t.Optional(
      t.Boolean({ description: 'Whether the content contains inline code or a code block.' }),
    ),
    hasTaskList: t.Optional(
      t.Boolean({ description: 'Whether the content contains a task list.' }),
    ),
    hasIncompleteTasks: t.Optional(
      t.Boolean({ description: 'Whether the content contains an unchecked task.' }),
    ),
    hasInlineImage: t.Optional(
      t.Boolean({ description: 'Whether the content contains a Markdown image.' }),
    ),
  },
  { description: 'Property holds properties computed from the memo content.' },
)

export const MemoSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
      }),
    ),
    creator: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the creator.\n Format: users/{user}',
        readOnly: true,
      }),
    ),
    space: t.Optional(
      t.String({
        description:
          'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
      }),
    ),
    content: t.String({
      description:
        "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
    }),
    location: t.Optional(LocationSchema),
    visibility: t.UnionEnum(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'PROTECTED', 'PUBLIC', 'SPACE'], {
      description:
        'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
      default: undefined,
    }),
    state: t.UnionEnum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'], {
      description:
        'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
      default: undefined,
    }),
    pinned: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
      }),
    ),
    attachments: t.Optional(
      t.Array(AttachmentSchema, {
        description: 'Optional. The attachments of the memo. Setting it replaces the full set.',
      }),
    ),
    relations: t.Optional(
      t.Array(MemoRelationSchema, {
        description: 'Optional. The relations of the memo in both directions.',
      }),
    ),
    reactions: t.ReadonlyOptional(
      t.Array(ReactionSchema, {
        description: 'Output only. The reactions to the memo.',
        readOnly: true,
      }),
    ),
    parent: t.Optional(
      t.String({
        description:
          'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
      }),
    ),
    tags: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. The tags extracted from the content.',
        readOnly: true,
      }),
    ),
    property: t.ReadonlyOptional(MemoPropertySchema),
    snippet: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A plain-text snippet of the content.',
        readOnly: true,
      }),
    ),
    createTime: t.Optional(
      t.Date({
        description:
          'Optional. The creation time. Defaults to the current time when unset on\n creation.',
      }),
    ),
    updateTime: t.Optional(
      t.Date({
        description:
          'Optional. The last update time. Defaults to the current time when unset on\n creation.',
      }),
    ),
    commentCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The number of comments directly on this memo that the caller\n can read.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Memo is a Markdown note written by a user.' },
)

export const ListMemosResponseSchema = t.Object(
  {
    memos: t.Optional(t.Array(MemoSchema, { description: 'The memos.' })),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for MemoService.ListMemos.' },
)

export const ListPersonalAccessTokensResponseSchema = t.Object(
  {
    personalAccessTokens: t.Optional(
      t.Array(PersonalAccessTokenSchema, {
        description: 'The personal access tokens, without their token values.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for UserService.ListPersonalAccessTokens.' },
)

export const SpaceIconSchema = t.Object(
  {
    emoji: t.Optional(t.String({ description: 'A Unicode emoji sequence.' })),
    lucide: t.Optional(t.String({ description: 'A canonical Lucide icon name, such as "leaf".' })),
  },
  { description: 'Icon is the display icon of a space.' },
)

export const SpaceSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description: 'Identifier. The resource name of the space.\n Format: spaces/{space}',
      }),
    ),
    title: t.String({ description: 'Required. The human-readable title.' }),
    description: t.Optional(t.String({ description: 'Optional. A description of the space.' })),
    icon: t.Optional(SpaceIconSchema),
    currentUserRole: t.ReadonlyOptional(
      t.UnionEnum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'], {
        description:
          "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
        readOnly: true,
        default: undefined,
      }),
    ),
    memberCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Space is a collaboration boundary for placed memos.' },
)

export const SpaceInvitationSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          "Identifier. The resource name of the invitation. The invitation segment\n is the invitee's username.\n Format: spaces/{space}/invitations/{invitation}",
      }),
    ),
    invitee: t.String({ description: 'Required. The invited user.\n Format: users/{user}' }),
    role: t.UnionEnum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'], {
      description: 'Required. The role the user receives after accepting the invitation.',
      default: undefined,
    }),
    space: t.ReadonlyOptional(SpaceSchema),
  },
  { description: 'SpaceInvitation is a pending invitation for an existing user to join a space.' },
)

export const ListSpaceInvitationsResponseSchema = t.Object(
  {
    spaceInvitations: t.Optional(
      t.Array(SpaceInvitationSchema, { description: 'The pending invitations for the space.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for SpaceService.ListSpaceInvitations.' },
)

export const SpaceMemberSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          "Identifier. The resource name of the membership. The member segment is\n the member's username.\n Format: spaces/{space}/members/{member}",
      }),
    ),
    user: t.String({ description: 'Required. The member user.\n Format: users/{user}' }),
    role: t.UnionEnum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'], {
      description: "Required. The member's role within this space.",
      default: undefined,
    }),
  },
  { description: "SpaceMember is a user's membership and governance role in a space." },
)

export const ListSpaceMembersResponseSchema = t.Object(
  {
    spaceMembers: t.Optional(
      t.Array(SpaceMemberSchema, { description: 'The members of the space.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for SpaceService.ListSpaceMembers.' },
)

export const ListSpacesResponseSchema = t.Object(
  {
    spaces: t.Optional(
      t.Array(SpaceSchema, { description: 'The spaces of which the caller is a member.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for SpaceService.ListSpaces.' },
)

export const UserNotificationMemoCommentPayloadSchema = t.Object(
  {
    memo: t.Optional(t.String({ description: 'The comment memo.\n Format: memos/{memo}' })),
    relatedMemo: t.Optional(
      t.String({ description: 'The memo that was commented on.\n Format: memos/{memo}' }),
    ),
    memoSnippet: t.Optional(t.String({ description: 'Preview text of the comment memo.' })),
    relatedMemoSnippet: t.Optional(t.String({ description: 'Preview text of the related memo.' })),
  },
  { description: 'MemoCommentPayload holds the details of a MEMO_COMMENT notification.' },
)

export const UserNotificationMemoMentionPayloadSchema = t.Object(
  {
    memo: t.Optional(
      t.String({ description: 'The memo that contains the mention.\n Format: memos/{memo}' }),
    ),
    relatedMemo: t.Optional(
      t.String({
        description:
          'The related parent memo when the mention was created in a comment.\n Format: memos/{memo}',
      }),
    ),
    memoSnippet: t.Optional(
      t.String({ description: 'Preview text of the memo that contains the mention.' }),
    ),
    relatedMemoSnippet: t.Optional(
      t.String({ description: 'Preview text of the related parent memo.' }),
    ),
  },
  { description: 'MemoMentionPayload holds the details of a MEMO_MENTION notification.' },
)

export const UserNotificationSpaceInvitationPayloadSchema = t.Object(
  {
    spaceInvitation: t.Optional(
      t.String({
        description: 'The invitation.\n Format: spaces/{space}/invitations/{invitation}',
      }),
    ),
    space: t.Optional(SpaceSchema),
    role: t.Optional(
      t.UnionEnum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'], {
        description: 'The role the invitation offers.',
        default: undefined,
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'ACCEPTED'], {
        description: 'The current state of the invitation for the receiver.',
        default: undefined,
      }),
    ),
  },
  { description: 'SpaceInvitationPayload holds the details of a SPACE_INVITATION\n notification.' },
)

export const UserNotificationSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Identifier. The resource name of the notification.\n Format: users/{user}/notifications/{notification}',
        readOnly: true,
      }),
    ),
    sender: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The user who caused the notification.\n Format: users/{user}',
        readOnly: true,
      }),
    ),
    senderUser: t.ReadonlyOptional(UserSchema),
    type: t.ReadonlyOptional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'MEMO_COMMENT', 'MEMO_MENTION', 'SPACE_INVITATION'], {
        description: 'Output only. The type of the notification.',
        readOnly: true,
        default: undefined,
      }),
    ),
    memoComment: t.ReadonlyOptional(UserNotificationMemoCommentPayloadSchema),
    memoMention: t.ReadonlyOptional(UserNotificationMemoMentionPayloadSchema),
    spaceInvitation: t.ReadonlyOptional(UserNotificationSpaceInvitationPayloadSchema),
    status: t.Optional(
      t.UnionEnum(['STATUS_UNSPECIFIED', 'UNREAD', 'ARCHIVED'], {
        description: 'Optional. The status of the notification.',
        default: undefined,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.Date({ description: 'Output only. The creation timestamp.', readOnly: true }),
    ),
  },
  { description: 'UserNotification is a notification delivered to a user.' },
)

export const ListUserNotificationsResponseSchema = t.Object(
  {
    notifications: t.Optional(
      t.Array(UserNotificationSchema, { description: 'The notifications.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for UserService.ListUserNotifications.' },
)

export const UserSettingGeneralSettingSchema = t.Object(
  {
    locale: t.Optional(t.String({ description: 'Optional. The preferred locale of the user.' })),
    memoVisibility: t.Optional(
      t.String({
        description:
          'Optional. The default visibility of new memos: PRIVATE, PROTECTED or\n PUBLIC.',
      }),
    ),
    theme: t.Optional(
      t.String({
        description:
          'Optional. The preferred theme of the user. This references a CSS file in\n the web/public/themes/ directory. If not set, the default theme is used.',
      }),
    ),
    saveMediaMetadata: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether the official client should save metadata from future\n media uploads.',
      }),
    ),
  },
  { description: 'GeneralSetting holds general user preferences.' },
)

export const UserWebhookSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'A human-readable name for the webhook.' })),
    url: t.Optional(
      t.String({ description: 'The URL the webhook request is sent to. Required on create.' }),
    ),
    signingSecret: t.Optional(
      t.String({
        description:
          'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
        writeOnly: true,
      }),
    ),
    signingSecretSet: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether a signing secret is configured for this webhook.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.Date({
        description: 'Output only. The creation timestamp. Currently never set.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.Date({
        description: 'Output only. The last update timestamp. Currently never set.',
        readOnly: true,
      }),
    ),
  },
  { description: 'UserWebhook is a webhook owned by a user.' },
)

export const UserSettingWebhooksSettingSchema = t.Object(
  { webhooks: t.Optional(t.Array(UserWebhookSchema, { description: "The user's webhooks." })) },
  { description: "WebhooksSetting holds a user's webhooks." },
)

export const UserSettingTagMetadataSchema = t.Object(
  {
    backgroundColor: t.Optional(ColorSchema),
    blurContent: t.Optional(
      t.Boolean({
        description: 'Optional. Whether memos with this tag have their content blurred.',
      }),
    ),
  },
  { description: 'TagMetadata holds user-specific display rules for a tag.' },
)

export const UserSettingTagsSettingSchema = t.Object(
  {
    tags: t.Optional(
      t.Record(t.String(), UserSettingTagMetadataSchema, {
        description:
          'Optional. Map of tag name pattern to tag metadata. Each key is treated as\n an anchored regular expression (^pattern$).',
      }),
    ),
  },
  { description: 'TagsSetting holds user-specific tag metadata.' },
)

export const UserSettingEditorSettingSchema = t.Object(
  {
    sourceMode: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether the official client\'s memo editor uses source mode,\n which shows and edits memos as Markdown text instead of formatted text.\n The official client calls this "Markdown mode".',
      }),
    ),
  },
  { description: "EditorSetting holds the user's memo editor preferences." },
)

export const UserSettingSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the user setting. {setting} is the\n setting key, such as GENERAL.\n Format: users/{user}/settings/{setting}',
      }),
    ),
    generalSetting: t.Optional(UserSettingGeneralSettingSchema),
    webhooksSetting: t.Optional(UserSettingWebhooksSettingSchema),
    tagsSetting: t.Optional(UserSettingTagsSettingSchema),
    editorSetting: t.Optional(UserSettingEditorSettingSchema),
  },
  { description: "UserSetting is one group of a user's preferences, identified by its key." },
)

export const ListUserSettingsResponseSchema = t.Object(
  {
    userSettings: t.Optional(t.Array(UserSettingSchema, { description: 'The user settings.' })),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for UserService.ListUserSettings.' },
)

export const ListUserSpaceInvitationsResponseSchema = t.Object(
  {
    spaceInvitations: t.Optional(
      t.Array(SpaceInvitationSchema, {
        description: 'The pending invitations received by the user.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for SpaceService.ListUserSpaceInvitations.' },
)

export const UserStatsMemoTypeStatsSchema = t.Object(
  {
    linkCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of memos that contain a link.',
      }),
    ),
    codeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of memos that contain code.',
      }),
    ),
    todoCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of memos that contain a task list.',
      }),
    ),
    undoCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of memos that contain incomplete tasks.',
      }),
    ),
  },
  { description: 'MemoTypeStats counts memos by the kind of content they contain.' },
)

export const UserStatsSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the user statistics singleton.\n Format: users/{user}/stats',
      }),
    ),
    totalMemoCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of counted memos.',
      }),
    ),
    memoTypeStats: t.Optional(UserStatsMemoTypeStatsSchema),
    tagCounts: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        { description: 'The number of counted memos per tag.' },
      ),
    ),
    pinnedMemos: t.Optional(
      t.Array(t.String(), {
        description: 'The pinned memos among the counted memos.\n Format: memos/{memo}',
      }),
    ),
    memoCreatedTimestamps: t.Optional(
      t.Array(t.Date(), {
        description: 'The creation timestamps of the counted memos, one per memo.',
      }),
    ),
    memoUpdatedTimestamps: t.Optional(
      t.Array(t.Date(), {
        description:
          "The latest update timestamps of the counted memos (one per memo, mirrors\n memo_created_timestamps). Used by the activity heatmap when the client's\n view is set to update_time basis.",
      }),
    ),
    attachmentStorageBytes: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Total persisted attachment size in bytes, including unlinked\n uploads and attachments in all spaces. Excludes temporary uploads and\n derived files. Returned only by GetUserStats for the authenticated user's\n own stats, independently of the request's memo filter.",
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "UserStats is a summary of a user's memos. Comments are counted unless the\n filter excludes them with `parent == null`.",
  },
)

export const ListUserStatsResponseSchema = t.Object(
  {
    userStats: t.Optional(
      t.Array(UserStatsSchema, { description: 'The statistics, one entry per user.' }),
    ),
  },
  { description: 'Response message for UserService.ListUserStats.' },
)

export const ListUserWebhooksResponseSchema = t.Object(
  { webhooks: t.Optional(t.Array(UserWebhookSchema, { description: 'The webhooks.' })) },
  { description: 'Response message for UserService.ListUserWebhooks.' },
)

export const ListUsersResponseSchema = t.Object(
  {
    users: t.Optional(t.Array(UserSchema, { description: 'The users.' })),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for UserService.ListUsers.' },
)

export const RefreshTokenRequestSchema = t.Object(
  {},
  {
    description:
      'Request message for AuthService.RefreshToken.\n It has no fields: the refresh token is read from the HttpOnly cookie.',
  },
)

export const RefreshTokenResponseSchema = t.Object(
  {
    accessToken: t.Optional(t.String({ description: 'The new short-lived access token.' })),
    accessTokenExpireTime: t.Optional(
      t.Date({ description: 'When the new access token expires.' }),
    ),
  },
  { description: 'Response message for AuthService.RefreshToken.' },
)

export const ReorderMemoViewsRequestSchema = t.Object(
  {
    parent: t.String({
      description: 'Required. The user whose memo views are reordered.\n Format: users/{user}',
    }),
    names: t.Array(t.String(), {
      description:
        "Required. The resource names of all the user's memo views, in the new\n order. The service rejects a list that omits a memo view, repeats one, or\n names one the user does not have.\n Format: users/{user}/views/{view}",
    }),
  },
  { description: 'Request message for UserService.ReorderMemoViews.' },
)

export const ReorderMemoViewsResponseSchema = t.Object(
  {
    memoViews: t.Optional(
      t.Array(MemoViewSchema, { description: 'The memo views in their new order.' }),
    ),
  },
  { description: 'Response message for UserService.ReorderMemoViews.' },
)

export const SemanticSearchMemosResponseSchema = t.Object(
  {
    memos: t.Optional(
      t.Array(MemoSchema, { description: 'The memos, closest to the query in meaning first.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      }),
    ),
  },
  { description: 'Response message for MemoService.SemanticSearchMemos.' },
)

export const SetMemoAttachmentsRequestSchema = t.Object(
  {
    name: t.String({
      description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
    }),
    attachments: t.Array(AttachmentSchema, {
      description: 'Required. The complete set of attachments for the memo.',
    }),
  },
  { description: 'Request message for MemoService.SetMemoAttachments.' },
)

export const SetMemoRelationsRequestSchema = t.Object(
  {
    name: t.String({
      description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
    }),
    relations: t.Array(MemoRelationSchema, {
      description: 'Required. The complete set of relations for the memo.',
    }),
  },
  { description: 'Request message for MemoService.SetMemoRelations.' },
)

export const SignInRequestPasswordCredentialsSchema = t.Object(
  {
    username: t.String({ description: 'Required. The username to sign in with.' }),
    password: t.String({ description: 'Required. The password to sign in with.' }),
  },
  {
    description:
      'PasswordCredentials are a username and password.\n Regular users cannot use them when the instance disallows password sign-in.',
  },
)

export const SignInRequestSsoCredentialsSchema = t.Object(
  {
    identityProvider: t.String({
      description:
        'Required. The resource name of the identity provider.\n Format: identity-providers/{idp}',
    }),
    code: t.String({
      description: 'Required. The authorization code returned by the identity provider.',
    }),
    redirectUri: t.String({
      description:
        "Required. The redirect URI used in the authorization request.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
    }),
    codeVerifier: t.Optional(
      t.String({
        description:
          'Optional. The PKCE code verifier (RFC 7636). Set it when the authorization request used a code challenge.',
      }),
    ),
  },
  {
    description:
      'SsoCredentials are the result of an OAuth2 authorization code flow with an identity provider.\n A first sign-in creates a local user unless the instance disallows user registration.',
  },
)

export const SignInRequestSchema = t.Object(
  {
    passwordCredentials: t.Optional(SignInRequestPasswordCredentialsSchema),
    ssoCredentials: t.Optional(SignInRequestSsoCredentialsSchema),
  },
  { description: 'Request message for AuthService.SignIn.' },
)

export const SignInResponseSchema = t.Object(
  {
    user: t.Optional(UserSchema),
    accessToken: t.Optional(
      t.String({
        description:
          'The short-lived access token for API requests.\n Keep it in memory only, not in localStorage.',
      }),
    ),
    accessTokenExpireTime: t.Optional(
      t.Date({
        description: 'When the access token expires.\n Call RefreshToken before this time.',
      }),
    ),
  },
  { description: 'Response message for AuthService.SignIn.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: t.Optional(
      t.Array(GoogleProtobufAnySchema, {
        description:
          'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const SuggestTagsRequestSchema = t.Object(
  {
    content: t.String({ description: 'The current Markdown draft, up to 64 KiB.' }),
    candidateTags: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional vocabulary to prefer. Supply up to 64 tag values without the leading hash, each at most 256 bytes.\n Values that are not valid tags are ignored.',
      }),
    ),
  },
  { description: 'Request message for AIService.SuggestTags.' },
)

export const SuggestTagsResponseSchema = t.Object(
  {
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Up to three matching candidates, most relevant first. If none fit, this may contain one new tag.\n Values omit the leading hash and exclude tags already in the draft. The list may be empty.',
      }),
    ),
  },
  { description: 'Response message for AIService.SuggestTags.' },
)

export const TestInstanceEmailSettingRequestSchema = t.Object(
  {
    email: t.Optional(NotificationSettingEmailSettingSchema),
    recipientEmail: t.Optional(
      t.String({
        description:
          "Optional. The recipient email address. If omitted, the current user's email address is used.",
      }),
    ),
  },
  { description: 'Request message for InstanceService.TestInstanceEmailSetting.' },
)

export const TranscriptionAudioSchema = t.Object(
  {
    content: t.Optional(
      t.String({ description: 'Input only. Inline audio bytes, at most 25 MiB.', writeOnly: true }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'URI of the audio content. Reserved for future use; the service rejects requests that set it.',
      }),
    ),
    filename: t.Optional(
      t.String({ description: 'Optional. The uploaded filename, at most 255 characters.' }),
    ),
    contentType: t.Optional(
      t.String({
        description:
          'Optional. The MIME type of the audio. If empty, the service detects it from the content.',
      }),
    ),
  },
  { description: 'TranscriptionAudio is the audio input for a transcription.' },
)

export const TranscribeRequestSchema = t.Object(
  { audio: TranscriptionAudioSchema },
  { description: 'Request message for AIService.Transcribe.' },
)

export const TranscribeResponseSchema = t.Object(
  { text: t.Optional(t.String({ description: 'The transcribed text.' })) },
  { description: 'Response message for AIService.Transcribe.' },
)

export const UploadAttachmentSpecSchema = t.Object(
  {
    attachment: AttachmentSchema,
    attachmentId: t.Optional(
      t.String({
        description:
          'Optional. The ID to use for the attachment. If empty, a unique ID is generated.\n Format: ^[a-zA-Z0-9]([a-zA-Z0-9-]{0,34}[a-zA-Z0-9])?$',
      }),
    ),
    totalSize: t.Optional(
      t.String({
        description:
          'Optional. Total size of the file in bytes before media processing. Zero represents an empty file.',
      }),
    ),
    replaceAttachment: t.Optional(
      t.String({
        description:
          'Optional. The name of an existing attachment whose content the finished upload replaces, instead of creating one.\n The attachment keeps its name, memo and creation time; its filename, type, size and media metadata come from this\n upload, and its cached thumbnail is dropped. attachment_id and attachment.memo must be empty. Only the uploader of\n the attachment or an admin may replace it. An external link or part of a motion photo cannot be replaced.\n Format: attachments/{attachment}',
      }),
    ),
  },
  {
    description:
      'UploadAttachmentSpec describes the attachment that a new upload creates, or whose content it replaces.',
  },
)

export const UploadAttachmentRequestSchema = t.Object(
  {
    spec: t.Optional(UploadAttachmentSpecSchema),
    uploadId: t.Optional(
      t.String({ description: 'Continues the upload identified by a previous response.' }),
    ),
    writeOffset: t.String({
      description:
        'Required. Zero-based byte offset at which data is written. Must equal the committed size, except when retrying\n the most recently accepted chunk with identical bytes and offset, which is accepted without writing again.',
    }),
    data: t.Optional(
      t.String({
        description:
          'Optional. File bytes, at most max_chunk_size long. With no data and finish_write false, the call reports\n progress without writing, and write_offset is ignored.',
      }),
    ),
    finishWrite: t.Optional(
      t.Boolean({
        description:
          'Optional. Finalize the upload after writing data. The committed size must then equal total_size. Any later call\n for the same upload_id returns the created attachment.',
      }),
    ),
  },
  { description: 'Request message for AttachmentService.UploadAttachment.' },
)

export const UploadAttachmentResponseSchema = t.Object(
  {
    uploadId: t.Optional(
      t.String({ description: 'Opaque ID for subsequent calls. This is not a resource name.' }),
    ),
    committedSize: t.Optional(t.String({ description: 'Number of file bytes committed so far.' })),
    maxChunkSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of data bytes accepted in one call.',
      }),
    ),
    attachment: t.Optional(AttachmentSchema),
  },
  { description: 'Response message for AttachmentService.UploadAttachment.' },
)

export const UpsertMemoReactionRequestSchema = t.Object(
  {
    parent: t.String({
      description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
    }),
    reaction: ReactionSchema,
  },
  { description: 'Request message for MemoService.UpsertMemoReaction.' },
)

export const UserUsageLimitsSchema = t.Object(
  {
    memoCount: t.Optional(
      t.String({ description: 'The number of memos the user may have created.' }),
    ),
    memoContentBytes: t.Optional(
      t.String({ description: "The UTF-8 size in bytes of one memo's content." }),
    ),
    storageBytes: t.Optional(
      t.String({ description: "The total size in bytes of the user's uploads." }),
    ),
    uploadBytes: t.Optional(t.String({ description: 'The size in bytes of one uploaded file.' })),
  },
  { description: 'Limits is the limit for each metric. An unset limit is unlimited, as is 0.' },
)

export const UserUsageSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Identifier. The resource name of the user usage singleton.\n Format: users/{user}/usage',
      }),
    ),
    memoCount: t.Optional(
      t.String({
        description:
          'The number of memos the user created, including comments, archived\n memos, and memos in Spaces.',
      }),
    ),
    storageBytes: t.Optional(
      t.String({
        description:
          "The total size in bytes of the user's uploads, including uploads not\n attached to a memo. External links do not count.",
      }),
    ),
    limits: t.Optional(UserUsageLimitsSchema),
    limitIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The position of the entry in effect in the USAGE_LIMITS setting, starting\n at 0. The default is the last entry.',
      }),
    ),
  },
  { description: "UserUsage is a user's usage and the limit set in effect for the user." },
)
