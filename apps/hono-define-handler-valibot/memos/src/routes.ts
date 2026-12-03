import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AICapabilitySchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.picklist([
          'AI_CAPABILITY_KIND_UNSPECIFIED',
          'TEXT_GENERATION',
          'TRANSCRIPTION',
          'EMBEDDING',
        ]),
        v.description('The capability.'),
      ),
      suggestedModel: v.pipe(
        v.string(),
        v.description(
          'A model that serves the capability well. Empty when there is no single good default.',
        ),
      ),
    }),
  ),
  v.description('AICapability is one capability an AI provider type can serve.'),
)

export type AICapability = v.InferOutput<typeof AICapabilitySchema>

export const AIProviderTypeInfoSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist([
          'AI_PROVIDER_TYPE_UNSPECIFIED',
          'OPENAI',
          'GEMINI',
          'ANTHROPIC',
          'DEEPSEEK',
          'OPENROUTER',
          'OLLAMA',
          'OPENAI_COMPATIBLE',
          'ANTHROPIC_COMPATIBLE',
        ]),
        v.description('The type described.'),
      ),
      defaultEndpoint: v.pipe(
        v.string(),
        v.description(
          'The endpoint used when a provider leaves its endpoint empty. Empty when the type requires an endpoint.',
        ),
      ),
      apiKeyRequired: v.pipe(
        v.boolean(),
        v.description('Whether a provider of this type needs an API key.'),
      ),
      apiKeyUrl: v.pipe(
        v.string(),
        v.description(
          'Where to create an API key for this type. Empty when there is no single place.',
        ),
      ),
      local: v.pipe(
        v.boolean(),
        v.description(
          "Whether the service usually runs on the administrator's own machine or network rather than in the cloud.",
        ),
      ),
      capabilities: v.pipe(
        v.array(AICapabilitySchema),
        v.description('The capabilities a provider of this type can serve.'),
      ),
    }),
  ),
  v.description('AIProviderTypeInfo describes one AI provider type.'),
)

export type AIProviderTypeInfo = v.InferOutput<typeof AIProviderTypeInfoSchema>

export const AcceptSpaceInvitationRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
      ),
    ),
  }),
  v.description('Request message for SpaceService.AcceptSpaceInvitation.'),
)

export type AcceptSpaceInvitationRequest = v.InferOutput<typeof AcceptSpaceInvitationRequestSchema>

export const MotionMediaSchema = v.pipe(
  v.partial(
    v.object({
      family: v.pipe(
        v.picklist(['MOTION_MEDIA_FAMILY_UNSPECIFIED', 'APPLE_LIVE_PHOTO', 'ANDROID_MOTION_PHOTO']),
        v.description('The motion photo format.'),
      ),
      role: v.pipe(
        v.picklist(['MOTION_MEDIA_ROLE_UNSPECIFIED', 'STILL', 'VIDEO', 'CONTAINER']),
        v.description('The part this attachment plays in the motion photo.'),
      ),
      groupId: v.pipe(
        v.string(),
        v.description(
          "Groups the attachments that belong to one motion photo. Required for client-supplied Apple Live Photo metadata;\n for an Android motion photo it is the attachment's own ID.",
        ),
      ),
      presentationTimestampUs: v.pipe(
        v.string(),
        v.description(
          'Presentation timestamp of the still frame within the video, in microseconds.',
        ),
      ),
      hasEmbeddedVideo: v.pipe(
        v.boolean(),
        v.description(
          'Whether the file embeds the motion video, as in an Android motion photo container.',
        ),
      ),
    }),
  ),
  v.description('MotionMedia links the parts of a motion photo.'),
)

export type MotionMedia = v.InferOutput<typeof MotionMediaSchema>

export const MediaCaptureTimeSchema = v.pipe(
  v.partial(
    v.object({
      localDateTime: v.pipe(
        v.string(),
        v.description(
          'Local date and time without a time zone, formatted as YYYY-MM-DDTHH:mm:ss[.fraction].',
        ),
      ),
      utcOffset: v.pipe(v.string(), v.description('UTC offset formatted as Z or +/-HH:MM.')),
    }),
  ),
  v.description('MediaCaptureTime is the local time at which media was captured.'),
)

export type MediaCaptureTime = v.InferOutput<typeof MediaCaptureTimeSchema>

export const MediaLocationSchema = v.pipe(
  v.partial(
    v.object({
      latitude: v.pipe(
        v.number(),
        v.description('WGS84 latitude in decimal degrees. Must be provided with longitude.'),
      ),
      longitude: v.pipe(
        v.number(),
        v.description('WGS84 longitude in decimal degrees. Must be provided with latitude.'),
      ),
      altitudeMeters: v.pipe(
        v.number(),
        v.description('Signed altitude in meters relative to sea level.'),
      ),
    }),
  ),
  v.description('MediaLocation is the geographic location at which media was captured.'),
)

export type MediaLocation = v.InferOutput<typeof MediaLocationSchema>

export const PhotoMetadataSchema = v.pipe(
  v.partial(
    v.object({
      captureTime: v.pipe(
        MediaCaptureTimeSchema,
        v.description('Capture time as recorded by the source media.'),
      ),
      location: v.pipe(
        MediaLocationSchema,
        v.description('Geographic location recorded by the source media.'),
      ),
      sourceExifOrientation: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'EXIF orientation value from 1 through 8 as recorded by the source file.\n This value is informational and must not be reapplied to the stored attachment;\n width and height already describe its display-oriented dimensions.',
        ),
      ),
      cameraMake: v.pipe(v.string(), v.description('The camera manufacturer.')),
      cameraModel: v.pipe(v.string(), v.description('The camera model.')),
      lensModel: v.pipe(v.string(), v.description('The lens model.')),
      fNumber: v.pipe(v.number(), v.description('The aperture f-number.')),
      exposureTimeSeconds: v.pipe(v.number(), v.description('The exposure time in seconds.')),
      iso: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ISO sensitivity.'),
      ),
      focalLengthMm: v.pipe(v.number(), v.description('The focal length in millimeters.')),
    }),
  ),
  v.description('PhotoMetadata is metadata recorded by the source of a photo.'),
)

export type PhotoMetadata = v.InferOutput<typeof PhotoMetadataSchema>

export const VideoMetadataSchema = v.pipe(
  v.partial(
    v.object({
      durationSeconds: v.pipe(v.number(), v.description('The duration of the video in seconds.')),
    }),
  ),
  v.description('VideoMetadata is metadata recorded by the source of a video.'),
)

export type VideoMetadata = v.InferOutput<typeof VideoMetadataSchema>

export const MediaMetadataSchema = v.pipe(
  v.partial(
    v.object({
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Display-oriented width in pixels. Must be provided with height.'),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Display-oriented height in pixels. Must be provided with width.'),
      ),
      photo: v.pipe(PhotoMetadataSchema, v.description('Photo metadata, for image attachments.')),
      video: v.pipe(VideoMetadataSchema, v.description('Video metadata, for video attachments.')),
    }),
  ),
  v.description(
    'MediaMetadata contains normalized metadata explicitly supplied by a client.\n The service validates and stores this data but does not extract it from the media file.',
  ),
)

export type MediaMetadata = v.InferOutput<typeof MediaMetadataSchema>

export const AttachmentSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
        ),
      ),
    ),
    creator: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    filename: v.pipe(v.string(), v.description('Required. The filename of the attachment.')),
    type: v.pipe(
      v.string(),
      v.description(
        'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
      ),
    ),
    content: v.optional(
      v.pipe(
        v.string(),
        v.description('Input only. The content of the attachment.'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    externalLink: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
        ),
      ),
    ),
    motionMedia: v.optional(
      v.pipe(
        MotionMediaSchema,
        v.description(
          'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
        ),
      ),
    ),
    mediaMetadata: v.optional(
      v.pipe(
        MediaMetadataSchema,
        v.description(
          'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
        ),
      ),
    ),
    memo: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
        ),
      ),
    ),
    size: v.optional(
      v.pipe(
        v.string(),
        v.description('Output only. The size of the stored content in bytes.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    createTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. The creation time.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Attachment is a file uploaded by a user, optionally linked to a memo.'),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const BatchDeleteAttachmentsRequestSchema = v.pipe(
  v.object({
    names: v.pipe(
      v.array(v.string()),
      v.description(
        'Required. The names of the attachments to delete, at most 100. Duplicate names are ignored.\n Format: attachments/{attachment}',
      ),
    ),
  }),
  v.description('Request message for AttachmentService.BatchDeleteAttachments.'),
)

export type BatchDeleteAttachmentsRequest = v.InferOutput<
  typeof BatchDeleteAttachmentsRequestSchema
>

export const BatchGetInstanceSettingsRequestSchema = v.pipe(
  v.object({
    names: v.pipe(
      v.array(v.string()),
      v.description(
        'Required. The resource names of the instance settings. At most 100.\n Format: instance/settings/{setting}',
      ),
    ),
  }),
  v.description('Request message for InstanceService.BatchGetInstanceSettings.'),
)

export type BatchGetInstanceSettingsRequest = v.InferOutput<
  typeof BatchGetInstanceSettingsRequestSchema
>

export const GeneralSettingCustomProfileSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description('The instance title.')),
      description: v.pipe(v.string(), v.description('The instance description.')),
      logoUrl: v.pipe(v.string(), v.description('The URL of the instance logo.')),
    }),
  ),
  v.description('CustomProfile is the instance branding.'),
)

export type GeneralSettingCustomProfile = v.InferOutput<typeof GeneralSettingCustomProfileSchema>

export const InstanceSettingGeneralSettingSchema = v.pipe(
  v.partial(
    v.object({
      customProfile: v.pipe(
        GeneralSettingCustomProfileSchema,
        v.description('Branding shown in the web app.'),
      ),
      disallowUserRegistration: v.pipe(
        v.boolean(),
        v.description('Whether user self-registration is disabled.'),
      ),
      disallowPasswordAuth: v.pipe(
        v.boolean(),
        v.description('Whether password authentication is disabled.'),
      ),
      disallowChangeUsername: v.pipe(
        v.boolean(),
        v.description('Whether users are prevented from changing their username.'),
      ),
      disallowChangeNickname: v.pipe(
        v.boolean(),
        v.description('Whether users are prevented from changing their nickname.'),
      ),
      weekStartDayOffset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The first day of the week as an offset from Sunday.\n 0: Sunday, 1: Monday, 2: Tuesday, 3: Wednesday, 4: Thursday, 5: Friday, 6: Saturday.\n Default is Sunday.',
        ),
      ),
      additionalStyle: v.pipe(v.string(), v.description('Custom CSS injected into the web app.')),
      additionalScript: v.pipe(
        v.string(),
        v.description('Custom JavaScript injected into the web app.'),
      ),
    }),
  ),
  v.description('GeneralSetting is the general instance configuration.'),
)

export type InstanceSettingGeneralSetting = v.InferOutput<
  typeof InstanceSettingGeneralSettingSchema
>

export const StorageS3ConfigSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.pipe(v.string(), v.description('The S3 endpoint URL.')),
      region: v.pipe(v.string(), v.description('The S3 region.')),
      bucket: v.pipe(v.string(), v.description('The S3 bucket.')),
      accessKeyId: v.pipe(v.string(), v.description('The S3 access key ID.')),
      accessKeySecret: v.pipe(
        v.string(),
        v.description(
          'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      usePathStyle: v.pipe(
        v.boolean(),
        v.description('Whether to use path-style addressing instead of virtual-hosted-style.'),
      ),
      insecureSkipTlsVerify: v.pipe(
        v.boolean(),
        v.description(
          'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
        ),
      ),
    }),
  ),
  v.description(
    'S3Config is the configuration of an S3-compatible object store.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
  ),
)

export type StorageS3Config = v.InferOutput<typeof StorageS3ConfigSchema>

export const InstanceSettingStorageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The stable identifier referenced by attachments.')),
      name: v.pipe(v.string(), v.description('The human-readable storage name.')),
      type: v.pipe(
        v.picklist(['STORAGE_TYPE_UNSPECIFIED', 'DATABASE', 'LOCAL', 'S3']),
        v.description('The storage backend.'),
      ),
      s3Config: v.pipe(StorageS3ConfigSchema, v.description('The configuration of an S3 storage.')),
    }),
  ),
  v.description('Storage is a configured attachment storage instance.'),
)

export type InstanceSettingStorage = v.InferOutput<typeof InstanceSettingStorageSchema>

export const StorageSettingS3ConfigSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.pipe(v.string(), v.description('The S3 endpoint URL.')),
      region: v.pipe(v.string(), v.description('The S3 region.')),
      bucket: v.pipe(v.string(), v.description('The S3 bucket.')),
      accessKeyId: v.pipe(v.string(), v.description('The S3 access key ID.')),
      accessKeySecret: v.pipe(
        v.string(),
        v.description(
          'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      usePathStyle: v.pipe(
        v.boolean(),
        v.description('Whether to use path-style addressing instead of virtual-hosted-style.'),
      ),
      insecureSkipTlsVerify: v.pipe(
        v.boolean(),
        v.description(
          'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
        ),
      ),
    }),
  ),
  v.description(
    'S3Config is the legacy S3 configuration, retained for compatibility with existing clients.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
  ),
)

export type StorageSettingS3Config = v.InferOutput<typeof StorageSettingS3ConfigSchema>

export const InstanceSettingStorageSettingSchema = v.pipe(
  v.partial(
    v.object({
      storages: v.pipe(
        v.array(InstanceSettingStorageSchema),
        v.description(
          'Configured storage instances, including inactive instances still referenced by attachments.',
        ),
      ),
      defaultStorageId: v.pipe(
        v.string(),
        v.description('The ID of the storage used for new attachments.'),
      ),
      filepathTemplate: v.pipe(
        v.string(),
        v.description(
          'The template of attachment file paths.\n Default is assets/{timestamp}_{uuid}_{filename}.',
        ),
      ),
      storageType: v.pipe(
        v.picklist(['STORAGE_TYPE_UNSPECIFIED', 'DATABASE', 'LOCAL', 'S3']),
        v.description('Legacy compatibility field. New clients use default_storage_id.'),
      ),
      s3Config: v.pipe(
        StorageSettingS3ConfigSchema,
        v.description('Legacy compatibility field. New clients use storages.'),
      ),
    }),
  ),
  v.description('StorageSetting is the attachment storage configuration.'),
)

export type InstanceSettingStorageSetting = v.InferOutput<
  typeof InstanceSettingStorageSettingSchema
>

export const ColorSchema = v.pipe(
  v.partial(
    v.object({
      red: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The amount of red in the color as a value in the interval [0, 1].'),
      ),
      green: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The amount of green in the color as a value in the interval [0, 1].'),
      ),
      blue: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The amount of blue in the color as a value in the interval [0, 1].'),
      ),
      alpha: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The fraction of this color that should be applied to the pixel. That is,\n the final pixel color is defined by the equation:\n\n   `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)`\n\n This means that a value of 1.0 corresponds to a solid color, whereas\n a value of 0.0 corresponds to a completely transparent color. This\n uses a wrapper message rather than a simple float scalar so that it is\n possible to distinguish between a default value and the value being unset.\n If omitted, this color object is rendered as a solid color\n (as if the alpha value had been explicitly given a value of 1.0).',
        ),
      ),
    }),
  ),
  v.description(
    "Represents a color in the RGBA color space. This representation is designed\n for simplicity of conversion to/from color representations in various\n languages over compactness. For example, the fields of this representation\n can be trivially provided to the constructor of `java.awt.Color` in Java; it\n can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha`\n method in iOS; and, with just a little work, it can be easily formatted into\n a CSS `rgba()` string in JavaScript.\n\n This reference page doesn't carry information about the absolute color\n space\n that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB,\n DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color\n space.\n\n When color equality needs to be decided, implementations, unless\n documented otherwise, treat two colors as equal if all their red,\n green, blue, and alpha values each differ by at most 1e-5.\n\n Example (Java):\n\n      import com.google.type.Color;\n\n      // ...\n      public static java.awt.Color fromProto(Color protocolor) {\n        float alpha = protocolor.hasAlpha()\n            ? protocolor.getAlpha().getValue()\n            : 1.0;\n\n        return new java.awt.Color(\n            protocolor.getRed(),\n            protocolor.getGreen(),\n            protocolor.getBlue(),\n            alpha);\n      }\n\n      public static Color toProto(java.awt.Color color) {\n        float red = (float) color.getRed();\n        float green = (float) color.getGreen();\n        float blue = (float) color.getBlue();\n        float denominator = 255.0;\n        Color.Builder resultBuilder =\n            Color\n                .newBuilder()\n                .setRed(red / denominator)\n                .setGreen(green / denominator)\n                .setBlue(blue / denominator);\n        int alpha = color.getAlpha();\n        if (alpha != 255) {\n          result.setAlpha(\n              FloatValue\n                  .newBuilder()\n                  .setValue(((float) alpha) / denominator)\n                  .build());\n        }\n        return resultBuilder.build();\n      }\n      // ...\n\n Example (iOS / Obj-C):\n\n      // ...\n      static UIColor* fromProto(Color* protocolor) {\n         float red = [protocolor red];\n         float green = [protocolor green];\n         float blue = [protocolor blue];\n         FloatValue* alpha_wrapper = [protocolor alpha];\n         float alpha = 1.0;\n         if (alpha_wrapper != nil) {\n           alpha = [alpha_wrapper value];\n         }\n         return [UIColor colorWithRed:red green:green blue:blue alpha:alpha];\n      }\n\n      static Color* toProto(UIColor* color) {\n          CGFloat red, green, blue, alpha;\n          if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) {\n            return nil;\n          }\n          Color* result = [[Color alloc] init];\n          [result setRed:red];\n          [result setGreen:green];\n          [result setBlue:blue];\n          if (alpha <= 0.9999) {\n            [result setAlpha:floatWrapperWithValue(alpha)];\n          }\n          [result autorelease];\n          return result;\n     }\n     // ...\n\n  Example (JavaScript):\n\n     // ...\n\n     var protoToCssColor = function(rgb_color) {\n        var redFrac = rgb_color.red || 0.0;\n        var greenFrac = rgb_color.green || 0.0;\n        var blueFrac = rgb_color.blue || 0.0;\n        var red = Math.floor(redFrac * 255);\n        var green = Math.floor(greenFrac * 255);\n        var blue = Math.floor(blueFrac * 255);\n\n        if (!('alpha' in rgb_color)) {\n           return rgbToCssColor(red, green, blue);\n        }\n\n        var alphaFrac = rgb_color.alpha.value || 0.0;\n        var rgbParams = [red, green, blue].join(',');\n        return ['rgba(', rgbParams, ',', alphaFrac, ')'].join('');\n     };\n\n     var rgbToCssColor = function(red, green, blue) {\n       var rgbNumber = new Number((red << 16) | (green << 8) | blue);\n       var hexString = rgbNumber.toString(16);\n       var missingZeros = 6 - hexString.length;\n       var resultBuilder = ['#'];\n       for (var i = 0; i < missingZeros; i++) {\n          resultBuilder.push('0');\n       }\n       resultBuilder.push(hexString);\n       return resultBuilder.join('');\n     };\n\n     // ...",
  ),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const InstanceSettingTagMetadataSchema = v.pipe(
  v.partial(
    v.object({
      backgroundColor: v.pipe(
        ColorSchema,
        v.description(
          'The background color of the tag label. When unset, the default tag color is used.',
        ),
      ),
      blurContent: v.pipe(
        v.boolean(),
        v.description('Whether memos with this tag have their content blurred.'),
      ),
    }),
  ),
  v.description('TagMetadata is the display metadata for a tag.'),
)

export type InstanceSettingTagMetadata = v.InferOutput<typeof InstanceSettingTagMetadataSchema>

export const InstanceSettingTagsSettingSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.pipe(
        v.record(v.string(), InstanceSettingTagMetadataSchema),
        v.description(
          'Map of tag name pattern to tag metadata.\n Each key is treated as an anchored regular expression (^pattern$), so a single entry like "project/.*" matches\n all tags under that prefix. Exact tag names are also valid.',
        ),
      ),
    }),
  ),
  v.description(
    'TagsSetting is the instance-wide tag metadata configuration.\n Active tag metadata is stored in per-user tag settings. This message remains for backward compatibility with\n existing clients and migrations.',
  ),
)

export type InstanceSettingTagsSetting = v.InferOutput<typeof InstanceSettingTagsSettingSchema>

export const NotificationSettingEmailSettingSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Whether email notifications are enabled.')),
      smtpHost: v.pipe(v.string(), v.description('The SMTP server host.')),
      smtpPort: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The SMTP server port.'),
      ),
      smtpUsername: v.pipe(v.string(), v.description('The SMTP username.')),
      smtpPassword: v.pipe(
        v.string(),
        v.description(
          'Input only. The SMTP password. Never returned. An empty value keeps the stored password, unless the host,\n port, username or encryption settings change.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      useTls: v.pipe(v.boolean(), v.description('Whether to use STARTTLS.')),
      useSsl: v.pipe(v.boolean(), v.description('Whether to use implicit SSL/TLS.')),
      fromEmail: v.pipe(v.string(), v.description('The sender email address.')),
      fromName: v.pipe(v.string(), v.description('The sender display name.')),
      replyTo: v.pipe(v.string(), v.description('The Reply-To email address.')),
    }),
  ),
  v.description('EmailSetting is the SMTP configuration for notification emails.'),
)

export type NotificationSettingEmailSetting = v.InferOutput<
  typeof NotificationSettingEmailSettingSchema
>

export const InstanceSettingNotificationSettingSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        NotificationSettingEmailSettingSchema,
        v.description('The email delivery configuration.'),
      ),
    }),
  ),
  v.description('NotificationSetting is the notification transport configuration.'),
)

export type InstanceSettingNotificationSetting = v.InferOutput<
  typeof InstanceSettingNotificationSettingSchema
>

export const InstanceSettingAIProviderConfigSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The provider ID, unique within the setting. Generated when empty.'),
      ),
    ),
    title: v.pipe(v.string(), v.description('Required. The display title.')),
    type: v.pipe(
      v.picklist([
        'AI_PROVIDER_TYPE_UNSPECIFIED',
        'OPENAI',
        'GEMINI',
        'ANTHROPIC',
        'DEEPSEEK',
        'OPENROUTER',
        'OLLAMA',
        'OPENAI_COMPATIBLE',
        'ANTHROPIC_COMPATIBLE',
      ]),
      v.description('Required. The service the provider connects to.'),
    ),
    endpoint: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The base URL of the provider API. Empty selects the type's default endpoint; a value equal to the default is\n stored as empty. Required for the *_COMPATIBLE types.\n\n An address without a path takes the path of the type's default endpoint, so http://host:11434 is stored as\n http://host:11434/v1 for OLLAMA. A trailing /v1 is dropped for the Anthropic types, whose API adds it.\n An endpoint with a query or fragment is refused.",
        ),
      ),
    ),
    apiKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Input only. The API key. Never returned. Required unless the type marks it optional. An empty value keeps the\n stored key while type and endpoint are unchanged; changing either requires the key again, so that it is never\n sent to a different service.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    apiKeySet: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Output only. Whether an API key is stored.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    apiKeyHint: v.optional(
      v.pipe(
        v.string(),
        v.description('Output only. A masked hint of the stored API key.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('AIProviderConfig is one connection to an AI provider.'),
)

export type InstanceSettingAIProviderConfig = v.InferOutput<
  typeof InstanceSettingAIProviderConfigSchema
>

export const InstanceSettingTranscriptionConfigSchema = v.pipe(
  v.object({
    providerId: v.pipe(
      v.string(),
      v.description('Required. The ID of an entry in AISetting.providers.'),
    ),
    model: v.pipe(v.string(), v.description("Required. The provider's model identifier.")),
    language: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ISO 639-1 language hint sent to the provider. Empty lets the provider detect the language.',
        ),
      ),
    ),
    prompt: v.optional(
      v.pipe(v.string(), v.description('A spelling and vocabulary hint sent to the provider.')),
    ),
  }),
  v.description('TranscriptionConfig selects the provider and model for speech to text.'),
)

export type InstanceSettingTranscriptionConfig = v.InferOutput<
  typeof InstanceSettingTranscriptionConfigSchema
>

export const InstanceSettingTextGenerationConfigSchema = v.pipe(
  v.object({
    providerId: v.pipe(
      v.string(),
      v.description('Required. The ID of an entry in AISetting.providers.'),
    ),
    model: v.pipe(v.string(), v.description("Required. The provider's model identifier.")),
  }),
  v.description('TextGenerationConfig selects the provider and model for text generation.'),
)

export type InstanceSettingTextGenerationConfig = v.InferOutput<
  typeof InstanceSettingTextGenerationConfigSchema
>

export const InstanceSettingEmbeddingConfigSchema = v.pipe(
  v.object({
    providerId: v.pipe(
      v.string(),
      v.description('Required. The ID of an entry in AISetting.providers.'),
    ),
    model: v.pipe(v.string(), v.description("Required. The provider's model identifier.")),
  }),
  v.description('EmbeddingConfig selects the provider and model for text embedding.'),
)

export type InstanceSettingEmbeddingConfig = v.InferOutput<
  typeof InstanceSettingEmbeddingConfigSchema
>

export const InstanceSettingAISettingSchema = v.pipe(
  v.partial(
    v.object({
      providers: v.pipe(
        v.array(InstanceSettingAIProviderConfigSchema),
        v.description('The provider connections the capabilities below can use.'),
      ),
      transcription: v.pipe(
        InstanceSettingTranscriptionConfigSchema,
        v.description(
          'The speech-to-text capability, used by AIService.Transcribe. Unset turns it off.',
        ),
      ),
      textGeneration: v.pipe(
        InstanceSettingTextGenerationConfigSchema,
        v.description(
          'The text generation capability, used by AIService.SuggestTags. Unset turns it off.',
        ),
      ),
      embedding: v.pipe(
        InstanceSettingEmbeddingConfigSchema,
        v.description(
          'The text embedding capability, used by MemoService.SemanticSearchMemos. Unset turns it off and deletes\n the stored embeddings; setting it indexes every memo in the background.',
        ),
      ),
    }),
  ),
  v.description(
    "AISetting is the instance's AI configuration: the provider connections, and the provider and model that\n serve each capability. Admin only. The setting is read and replaced whole.",
  ),
)

export type InstanceSettingAISetting = v.InferOutput<typeof InstanceSettingAISettingSchema>

export const InstanceSettingAccessSettingSchema = v.pipe(
  v.partial(
    v.object({
      accessMode: v.pipe(
        v.picklist([
          'INSTANCE_ACCESS_MODE_UNSPECIFIED',
          'INSTANCE_ACCESS_MODE_PRIVATE',
          'INSTANCE_ACCESS_MODE_PUBLIC',
        ]),
        v.description(
          'Whether unauthenticated users may access instance content. Must be PRIVATE or PUBLIC on update.',
        ),
      ),
    }),
  ),
  v.description('AccessSetting is the instance access policy.'),
)

export type InstanceSettingAccessSetting = v.InferOutput<typeof InstanceSettingAccessSettingSchema>

export const UsageLimitsSettingUsageLimitSchema = v.pipe(
  v.partial(
    v.object({
      users: v.pipe(
        v.array(v.string()),
        v.description(
          'The users the entry applies to. Not repeated within an entry.\n Format: users/{user}',
        ),
      ),
      allUsers: v.pipe(
        v.boolean(),
        v.description(
          'Whether the entry applies to every user. Exactly one entry has it, and\n it is the last entry. An entry has users or all_users, never both.',
        ),
      ),
      memoCount: v.pipe(
        v.string(),
        v.description(
          'The number of memos the user may have created, comments and archived\n memos included.',
        ),
      ),
      memoContentBytes: v.pipe(
        v.string(),
        v.description("The UTF-8 size in bytes of one memo's content."),
      ),
      storageBytes: v.pipe(
        v.string(),
        v.description(
          "The total size in bytes of the user's uploads. External links do not\n count.",
        ),
      ),
      uploadBytes: v.pipe(v.string(), v.description('The size in bytes of one uploaded file.')),
    }),
  ),
  v.description(
    'UsageLimit is one entry: who it applies to and the limit for each\n metric. An unset limit is unlimited, as is 0.',
  ),
)

export type UsageLimitsSettingUsageLimit = v.InferOutput<typeof UsageLimitsSettingUsageLimitSchema>

export const InstanceSettingUsageLimitsSettingSchema = v.pipe(
  v.partial(
    v.object({
      limits: v.pipe(
        v.array(UsageLimitsSettingUsageLimitSchema),
        v.description(
          'The entries, in the order they are checked. At most 100, naming at most\n 1,000 users in all.',
        ),
      ),
    }),
  ),
  v.description(
    "UsageLimitsSetting is an ordered list of limit sets. The first entry that\n names a user is that user's limit set, whole. The last entry has all_users\n set and is the default. The setting is read and replaced whole. Admins\n are limited like everyone else.",
  ),
)

export type InstanceSettingUsageLimitsSetting = v.InferOutput<
  typeof InstanceSettingUsageLimitsSettingSchema
>

export const InstanceSettingSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the instance setting. {setting} is a Key value, such as GENERAL.\n Format: instance/settings/{setting}',
        ),
      ),
      generalSetting: v.pipe(
        InstanceSettingGeneralSettingSchema,
        v.description('The value of the GENERAL setting.'),
      ),
      storageSetting: v.pipe(
        InstanceSettingStorageSettingSchema,
        v.description('The value of the STORAGE setting.'),
      ),
      tagsSetting: v.pipe(
        InstanceSettingTagsSettingSchema,
        v.description('The value of the TAGS setting.'),
      ),
      notificationSetting: v.pipe(
        InstanceSettingNotificationSettingSchema,
        v.description('The value of the NOTIFICATION setting.'),
      ),
      aiSetting: v.pipe(
        InstanceSettingAISettingSchema,
        v.description('The value of the AI setting.'),
      ),
      accessSetting: v.pipe(
        InstanceSettingAccessSettingSchema,
        v.description('The value of the ACCESS setting.'),
      ),
      usageLimitsSetting: v.pipe(
        InstanceSettingUsageLimitsSettingSchema,
        v.description('The value of the USAGE_LIMITS setting.'),
      ),
    }),
  ),
  v.description('InstanceSetting is one group of instance-wide settings, selected by its key.'),
)

export type InstanceSetting = v.InferOutput<typeof InstanceSettingSchema>

export const BatchGetInstanceSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      instanceSettings: v.pipe(
        v.array(InstanceSettingSchema),
        v.description('The instance settings, in the same order as the requested names.'),
      ),
    }),
  ),
  v.description('Response message for InstanceService.BatchGetInstanceSettings.'),
)

export type BatchGetInstanceSettingsResponse = v.InferOutput<
  typeof BatchGetInstanceSettingsResponseSchema
>

export const BatchGetLinkMetadataRequestSchema = v.pipe(
  v.object({
    urls: v.pipe(v.array(v.string()), v.description('Required. The link URLs. At most 10.')),
  }),
  v.description('Request message for MemoService.BatchGetLinkMetadata.'),
)

export type BatchGetLinkMetadataRequest = v.InferOutput<typeof BatchGetLinkMetadataRequestSchema>

export const LinkMetadataSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(v.string(), v.description('The link URL as given in the request.')),
      title: v.pipe(v.string(), v.description('The page title.')),
      description: v.pipe(v.string(), v.description('The page description.')),
      image: v.pipe(v.string(), v.description('The preview image URL.')),
    }),
  ),
  v.description('LinkMetadata is the preview metadata of a web link.'),
)

export type LinkMetadata = v.InferOutput<typeof LinkMetadataSchema>

export const BatchGetLinkMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      linkMetadata: v.pipe(
        v.array(LinkMetadataSchema),
        v.description('The link metadata, in the same order as the requested URLs.'),
      ),
    }),
  ),
  v.description('Response message for MemoService.BatchGetLinkMetadata.'),
)

export type BatchGetLinkMetadataResponse = v.InferOutput<typeof BatchGetLinkMetadataResponseSchema>

export const BatchGetUsersRequestSchema = v.pipe(
  v.object({
    names: v.pipe(
      v.array(v.string()),
      v.description(
        'Required. The resource names of the users to get. Empty and duplicate\n entries are ignored. At most 100 non-empty names are allowed.\n Format: users/{user}',
      ),
    ),
  }),
  v.description('Request message for UserService.BatchGetUsers.'),
)

export type BatchGetUsersRequest = v.InferOutput<typeof BatchGetUsersRequestSchema>

export const UserSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
        ),
      ),
    ),
    username: v.pipe(v.string(), v.description('Required. The unique username, used to sign in.')),
    displayName: v.optional(
      v.pipe(v.string(), v.description('Optional. The display name of the user.')),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
        ),
      ),
    ),
    avatarUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Optional. The description of the user.')),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description('Input only. The password of the user. Never returned.'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    role: v.pipe(
      v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
      v.description('Required. The role of the user. Only admins can change it.'),
    ),
    state: v.pipe(
      v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
      v.description('Required. The state of the user. Only admins can change it.'),
    ),
    createTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. The creation timestamp.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    updateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. The last update timestamp.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('User is an account on the instance.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const BatchGetUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      users: v.pipe(
        v.array(UserSchema),
        v.description('The active users that match the requested names.'),
      ),
    }),
  ),
  v.description('Response message for UserService.BatchGetUsers.'),
)

export type BatchGetUsersResponse = v.InferOutput<typeof BatchGetUsersResponseSchema>

export const ConfigurationStatusManagedResourceSchema = v.pipe(
  v.partial(
    v.object({
      resource: v.pipe(
        v.string(),
        v.description(
          'The resource name.\n Format: identity-providers/{idp}, instance/settings/{setting}, or users/{user}',
        ),
      ),
      source: v.pipe(
        v.string(),
        v.description('The configuration file that declares the resource.'),
      ),
      managedFields: v.pipe(
        v.array(v.string()),
        v.description(
          'The field paths, in JSON names, the configuration manages; "*" means the whole resource.',
        ),
      ),
      ignoredFields: v.pipe(
        v.array(v.string()),
        v.description(
          'The managed field paths the configuration does not write after creation, so the API accepts edits to them.',
        ),
      ),
    }),
  ),
  v.description('ManagedResource is one resource the configuration manages.'),
)

export type ConfigurationStatusManagedResource = v.InferOutput<
  typeof ConfigurationStatusManagedResourceSchema
>

export const ConfigurationStatusSchema = v.pipe(
  v.partial(
    v.object({
      serial: v.pipe(
        v.string(),
        v.description('The state record serial; zero before any apply has changed something.'),
      ),
      configDigest: v.pipe(
        v.string(),
        v.description(
          'Identifies the applied configuration, with sensitive values masked before hashing.',
        ),
      ),
      appliedBy: v.pipe(
        v.string(),
        v.description('The apply path ("cli" or "startup") and the host of the last apply.'),
      ),
      version: v.pipe(v.string(), v.description('The Memos version of the last apply.')),
      managedResources: v.pipe(
        v.array(ConfigurationStatusManagedResourceSchema),
        v.description('The resources the configuration manages.'),
      ),
      applyTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the last apply that changed something ran.'),
      ),
    }),
  ),
  v.description('ConfigurationStatus is what declarative configuration manages on the instance.'),
)

export type ConfigurationStatus = v.InferOutput<typeof ConfigurationStatusSchema>

export const CreateLinkedIdentityRequestSchema = v.pipe(
  v.object({
    parent: v.pipe(
      v.string(),
      v.description(
        'Required. The user who owns the linked identity. Must be the caller.\n Format: users/{user}',
      ),
    ),
    identityProvider: v.pipe(
      v.string(),
      v.description('Required. The identity provider to link.\n Format: identity-providers/{idp}'),
    ),
    code: v.pipe(
      v.string(),
      v.description('Required. The authorization code from the identity provider.'),
    ),
    redirectUri: v.pipe(
      v.string(),
      v.description(
        "Required. The redirect URI used in the OAuth flow.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
      ),
    ),
    codeVerifier: v.optional(
      v.pipe(v.string(), v.description('Optional. The PKCE code verifier used in the OAuth flow.')),
    ),
  }),
  v.description('Request message for UserService.CreateLinkedIdentity.'),
)

export type CreateLinkedIdentityRequest = v.InferOutput<typeof CreateLinkedIdentityRequestSchema>

export const CreatePersonalAccessTokenRequestSchema = v.pipe(
  v.object({
    parent: v.pipe(
      v.string(),
      v.description(
        'Required. The user who owns the token. Must be the caller.\n Format: users/{user}',
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Optional. The description of the token.')),
    ),
    expiresInDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The lifetime of the token in days. 0 means the token never\n expires.',
        ),
      ),
    ),
  }),
  v.description('Request message for UserService.CreatePersonalAccessToken.'),
)

export type CreatePersonalAccessTokenRequest = v.InferOutput<
  typeof CreatePersonalAccessTokenRequestSchema
>

export const PersonalAccessTokenSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the personal access token.\n Format: users/{user}/personalAccessTokens/{personal_access_token}',
        ),
      ),
      description: v.pipe(v.string(), v.description('Optional. The description of the token.')),
      createTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. The creation time.'),
        v.metadata({ readOnly: true }),
      ),
      expireTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Optional. The expiration time. Unset means the token never expires.'),
      ),
      lastUseTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. The time the token was last used.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'PersonalAccessToken is a long-lived token for API and script access.\n PATs are distinct from short-lived JWT access tokens used for session\n authentication.',
  ),
)

export type PersonalAccessToken = v.InferOutput<typeof PersonalAccessTokenSchema>

export const CreatePersonalAccessTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      personalAccessToken: v.pipe(
        PersonalAccessTokenSchema,
        v.description('The personal access token metadata.'),
      ),
      token: v.pipe(
        v.string(),
        v.description('The token value. This is the only time it is returned.'),
      ),
    }),
  ),
  v.description('Response message for UserService.CreatePersonalAccessToken.'),
)

export type CreatePersonalAccessTokenResponse = v.InferOutput<
  typeof CreatePersonalAccessTokenResponseSchema
>

export const DeclineSpaceInvitationRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
      ),
    ),
  }),
  v.description('Request message for SpaceService.DeclineSpaceInvitation.'),
)

export type DeclineSpaceInvitationRequest = v.InferOutput<
  typeof DeclineSpaceInvitationRequestSchema
>

export const EmbeddingIndexStatusSchema = v.pipe(
  v.partial(
    v.object({
      memoCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of memos on the instance, comments and archived memos included.'),
      ),
      indexedCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of memos indexed with the current embedding model and text. Zero when the embedding capability\n is off.',
        ),
      ),
      lastFailureReason: v.pipe(
        v.string(),
        v.description(
          "The AI failure reason of the indexer's last failed provider call, as in the errors of AIService.SuggestTags.\n Empty when its last call succeeded or none has failed since the server started.",
        ),
      ),
      lastFailureTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the last failed provider call happened. Unset when last_failure_reason is empty.',
        ),
      ),
    }),
  ),
  v.description(
    'EmbeddingIndexStatus is the progress of the index that MemoService.SemanticSearchMemos reads.',
  ),
)

export type EmbeddingIndexStatus = v.InferOutput<typeof EmbeddingIndexStatusSchema>

export const FieldMappingSchema = v.pipe(
  v.partial(
    v.object({
      identifier: v.pipe(
        v.string(),
        v.description(
          'The claim that uniquely identifies the user. Sign-in fails when it is missing or empty.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The claim used as the display name. Falls back to the identifier when unset.',
        ),
      ),
      email: v.pipe(v.string(), v.description('The claim used as the email address.')),
      avatarUrl: v.pipe(v.string(), v.description('The claim used as the avatar URL.')),
    }),
  ),
  v.description(
    'FieldMapping maps user info claims of an OAuth2 identity provider to user fields.\n Each field holds the name of a claim.',
  ),
)

export type FieldMapping = v.InferOutput<typeof FieldMappingSchema>

export const GetCurrentUserResponseSchema = v.pipe(
  v.partial(v.object({ user: v.pipe(UserSchema, v.description('The authenticated user.')) })),
  v.description('Response message for AuthService.GetCurrentUser.'),
)

export type GetCurrentUserResponse = v.InferOutput<typeof GetCurrentUserResponseSchema>

export const GetUserWebhookSigningSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      signingSecret: v.pipe(
        v.string(),
        v.description('The signing secret, in the Standard Webhooks "whsec_<base64>" form.'),
      ),
    }),
  ),
  v.description('Response message for UserService.GetUserWebhookSigningSecret.'),
)

export type GetUserWebhookSigningSecretResponse = v.InferOutput<
  typeof GetUserWebhookSigningSecretResponseSchema
>

export const GoogleProtobufAnySchema = v.pipe(
  v.partial(
    v.looseObject({
      '@type': v.pipe(v.string(), v.description('The type of the serialized message.')),
    }),
  ),
  v.description(
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  ),
)

export type GoogleProtobufAny = v.InferOutput<typeof GoogleProtobufAnySchema>

export const OAuth2ConfigSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.pipe(v.string(), v.description('The OAuth2 client ID.')),
      clientSecret: v.pipe(
        v.string(),
        v.description('The OAuth2 client secret. Write-only: it is never returned in responses.'),
      ),
      authUrl: v.pipe(v.string(), v.description('The authorization endpoint URL.')),
      tokenUrl: v.pipe(
        v.string(),
        v.description(
          'The token endpoint URL, used to exchange the authorization code for an access token.',
        ),
      ),
      userInfoUrl: v.pipe(
        v.string(),
        v.description(
          'The user info endpoint URL, used to fetch the claims of the signed-in user.',
        ),
      ),
      scopes: v.pipe(v.array(v.string()), v.description('The scopes to request.')),
      fieldMapping: v.pipe(
        FieldMappingSchema,
        v.description('How user info claims map to user fields.'),
      ),
    }),
  ),
  v.description('OAuth2Config is the configuration of an OAuth2 identity provider.'),
)

export type OAuth2Config = v.InferOutput<typeof OAuth2ConfigSchema>

export const IdentityProviderConfigSchema = v.pipe(
  v.partial(
    v.object({
      oauth2Config: v.pipe(
        OAuth2ConfigSchema,
        v.description('The configuration of an OAuth2 identity provider.'),
      ),
    }),
  ),
  v.description(
    'IdentityProviderConfig is the type-specific configuration of an identity provider.',
  ),
)

export type IdentityProviderConfig = v.InferOutput<typeof IdentityProviderConfigSchema>

export const IdentityProviderSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist(['TYPE_UNSPECIFIED', 'OAUTH2']),
      v.description('Required. The type of the identity provider.'),
    ),
    title: v.pipe(
      v.string(),
      v.description('Required. The display title of the identity provider.'),
    ),
    identifierFilter: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
        ),
      ),
    ),
    config: v.pipe(
      IdentityProviderConfigSchema,
      v.description('Required. The type-specific configuration of the identity provider.'),
    ),
  }),
  v.description('IdentityProvider is an external identity provider users can sign in with.'),
)

export type IdentityProvider = v.InferOutput<typeof IdentityProviderSchema>

export const ImportMemosIssueSchema = v.pipe(
  v.partial(
    v.object({
      memoUid: v.pipe(
        v.string(),
        v.description('The archive memo UID the issue concerns, if any.'),
      ),
      message: v.pipe(v.string(), v.description('A description of the issue.')),
    }),
  ),
  v.description(
    'ImportMemosIssue is one warning or failure of an import, tied to the memo\n UID from the archive when there is one.',
  ),
)

export type ImportMemosIssue = v.InferOutput<typeof ImportMemosIssueSchema>

export const ImportMemosPlanSchema = v.pipe(
  v.partial(
    v.object({
      exportTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the archive was written.'),
      ),
      exporter: v.pipe(v.string(), v.description('Username of the user who exported the archive.')),
      generator: v.pipe(v.string(), v.description('The software that wrote the archive.')),
      memoCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of memo records in the archive.'),
      ),
      attachmentCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of attachment files in the archive.'),
      ),
      new: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Memos whose UID nobody on the instance holds.'),
      ),
      existing: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Memos the user already holds; the conflict policy applies to them.'),
      ),
      renamed: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Memos whose UID another account holds; they are imported under fresh UIDs.'),
      ),
      warnings: v.pipe(
        v.array(ImportMemosIssueSchema),
        v.description('Deviations the archive reader corrected while validating.'),
      ),
    }),
  ),
  v.description('ImportMemosPlan describes what importing a staged archive would do.'),
)

export type ImportMemosPlan = v.InferOutput<typeof ImportMemosPlanSchema>

export const ImportMemosReportSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of memos created.'),
      ),
      updated: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of existing memos replaced under the REPLACE policy.'),
      ),
      skipped: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of existing memos left untouched under the SKIP policy.'),
      ),
      failed: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of memos that could not be imported.'),
      ),
      warnings: v.pipe(
        v.array(ImportMemosIssueSchema),
        v.description('Deviations the importer corrected or tolerated.'),
      ),
      failures: v.pipe(
        v.array(ImportMemosIssueSchema),
        v.description('One entry per failed memo, with the reason.'),
      ),
    }),
  ),
  v.description('ImportMemosReport is the outcome of an import.'),
)

export type ImportMemosReport = v.InferOutput<typeof ImportMemosReportSchema>

export const ImportMemosSpecSchema = v.pipe(
  v.partial(
    v.object({
      totalSize: v.pipe(v.string(), v.description('Optional. Total size of the archive in bytes.')),
    }),
  ),
  v.description('ImportMemosSpec describes a new memo import upload.'),
)

export type ImportMemosSpec = v.InferOutput<typeof ImportMemosSpecSchema>

export const ImportMemosRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Required. The user who receives the memos. Must be the caller.\n Format: users/{user}',
      ),
    ),
    spec: v.optional(
      v.pipe(
        ImportMemosSpecSchema,
        v.description('Starts a new upload. The same call may also carry data and finish_write.'),
      ),
    ),
    uploadId: v.optional(
      v.pipe(v.string(), v.description('Continues the upload identified by a previous response.')),
    ),
    writeOffset: v.pipe(
      v.string(),
      v.description(
        'Required. Zero-based byte offset at which data is written. Must equal the\n committed size, except when retrying the most recently accepted chunk\n with identical bytes and offset, which is accepted without writing again.',
      ),
    ),
    data: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. Archive bytes, at most max_chunk_size long. With no data and\n finish_write false, the call reports progress without writing, and\n write_offset is ignored.',
        ),
      ),
    ),
    finishWrite: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. Finish the upload after writing data. The committed size must\n then equal total_size. The archive is validated and, unless\n validate_only is set, imported. Any later call for an imported upload\n returns the same report.',
        ),
      ),
    ),
    conflictPolicy: v.optional(
      v.pipe(
        v.picklist(['CONFLICT_POLICY_UNSPECIFIED', 'SKIP', 'REPLACE', 'DUPLICATE']),
        v.description('Optional. Read on the finishing call that imports. Unspecified means SKIP.'),
      ),
    ),
    validateOnly: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. On a finishing call, validate the archive and return the plan\n without importing. The upload stays staged so a later finishing call can\n import it.',
        ),
      ),
    ),
  }),
  v.description('Request message for UserService.ImportMemos.'),
)

export type ImportMemosRequest = v.InferOutput<typeof ImportMemosRequestSchema>

export const ImportMemosResponseSchema = v.pipe(
  v.partial(
    v.object({
      uploadId: v.pipe(
        v.string(),
        v.description('Opaque ID for subsequent calls. This is not a resource name.'),
      ),
      committedSize: v.pipe(v.string(), v.description('Number of archive bytes committed so far.')),
      maxChunkSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum number of data bytes accepted in one call.'),
      ),
      plan: v.pipe(
        ImportMemosPlanSchema,
        v.description('What the import would do. Set by a finishing call with validate_only.'),
      ),
      report: v.pipe(
        ImportMemosReportSchema,
        v.description('What the import did. Set by a finishing call that imported.'),
      ),
    }),
  ),
  v.description('Response message for UserService.ImportMemos.'),
)

export type ImportMemosResponse = v.InferOutput<typeof ImportMemosResponseSchema>

export const InstanceProfileChallengeSchema = v.pipe(
  v.partial(
    v.object({
      provider: v.pipe(
        v.string(),
        v.description('The challenge provider, which selects the widget the web app renders.'),
      ),
      siteKey: v.pipe(v.string(), v.description("The provider's public site key for the widget.")),
    }),
  ),
  v.description('Challenge describes a proof-of-humanity challenge widget.'),
)

export type InstanceProfileChallenge = v.InferOutput<typeof InstanceProfileChallengeSchema>

export const InstanceProfileAIFeaturesSchema = v.pipe(
  v.partial(
    v.object({
      transcription: v.pipe(
        v.boolean(),
        v.description('Whether AIService.Transcribe is available.'),
      ),
      tagSuggestions: v.pipe(
        v.boolean(),
        v.description('Whether AIService.SuggestTags is available.'),
      ),
      semanticSearch: v.pipe(
        v.boolean(),
        v.description('Whether MemoService.SemanticSearchMemos is available.'),
      ),
    }),
  ),
  v.description('AIFeatures says which AI features the instance can serve.'),
)

export type InstanceProfileAIFeatures = v.InferOutput<typeof InstanceProfileAIFeaturesSchema>

export const InstanceProfileSchema = v.pipe(
  v.partial(
    v.object({
      version: v.pipe(v.string(), v.description('The version of the running server.')),
      commit: v.pipe(v.string(), v.description('The build commit of the running server.')),
      demo: v.pipe(v.boolean(), v.description('Whether the instance runs in demo mode.')),
      instanceUrl: v.pipe(v.string(), v.description('The configured URL of the instance.')),
      accessMode: v.pipe(
        v.picklist([
          'INSTANCE_ACCESS_MODE_UNSPECIFIED',
          'INSTANCE_ACCESS_MODE_PRIVATE',
          'INSTANCE_ACCESS_MODE_PUBLIC',
        ]),
        v.description('Whether unauthenticated users may access instance content.'),
      ),
      needsSetup: v.pipe(
        v.boolean(),
        v.description(
          'Whether the instance has no users yet and requires initial setup (creating the first admin account).\n Unlike a null admin, this stays false once any user exists, so an instance that has lost its admins is not\n mistaken for a fresh install.',
        ),
      ),
      admin: v.pipe(
        UserSchema,
        v.description(
          "The first administrator of the instance, for display purposes.\n Only set for signed-in callers; anonymous requests never receive it, so the admin's login identifier is not\n disclosed before authentication. May also be null on an instance that has lost all admins; use needs_setup to\n determine whether initial setup is required.",
        ),
      ),
      challenge: v.pipe(
        InstanceProfileChallengeSchema,
        v.description(
          'The proof-of-humanity challenge required on signup and password sign-in.\n Absent when none is configured, which is the case on every self-hosted instance.',
        ),
      ),
      aiFeatures: v.pipe(
        InstanceProfileAIFeaturesSchema,
        v.description(
          'The AI features that are ready to use, derived from the AI setting.\n Only set for signed-in callers.',
        ),
      ),
    }),
  ),
  v.description('InstanceProfile is the basic information about the instance.'),
)

export type InstanceProfile = v.InferOutput<typeof InstanceProfileSchema>

export const InstanceStatsDatabaseStatsSchema = v.pipe(
  v.partial(
    v.object({
      driver: v.pipe(
        v.string(),
        v.description('The database driver: "sqlite", "mysql" or "postgres".'),
      ),
      sizeBytes: v.pipe(
        v.string(),
        v.description('The database size in bytes. -1 if unavailable.'),
      ),
    }),
  ),
  v.description('DatabaseStats is the database size statistics.'),
)

export type InstanceStatsDatabaseStats = v.InferOutput<typeof InstanceStatsDatabaseStatsSchema>

export const InstanceStatsSchema = v.pipe(
  v.partial(
    v.object({
      database: v.pipe(
        InstanceStatsDatabaseStatsSchema,
        v.description('The database size statistics.'),
      ),
      localStorageBytes: v.pipe(
        v.string(),
        v.description('The recursive size of the data directory in bytes. -1 if unavailable.'),
      ),
      generatedTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the snapshot was generated on the server.'),
      ),
    }),
  ),
  v.description("InstanceStats is a snapshot of the instance's resource usage."),
)

export type InstanceStats = v.InferOutput<typeof InstanceStatsSchema>

export const LinkedIdentitySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the linked identity. {linked_identity} is\n the ID of the identity provider.\n Format: users/{user}/linkedIdentities/{linked_identity}',
        ),
      ),
      identityProvider: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the identity provider.\n Format: identity-providers/{idp}',
        ),
        v.metadata({ readOnly: true }),
      ),
      externalUid: v.pipe(
        v.string(),
        v.description(
          'The external user identifier from the identity provider: the subject that\n signs in as this user. Set by signing in through the provider, or declared\n in a configuration file for a declared user.',
        ),
      ),
    }),
  ),
  v.description('LinkedIdentity is an SSO identity linked to a user account.'),
)

export type LinkedIdentity = v.InferOutput<typeof LinkedIdentitySchema>

export const ListAIProviderModelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      models: v.pipe(
        v.array(v.string()),
        v.description(
          'The model identifiers the provider reports, sorted. Empty when the provider does not list its models.',
        ),
      ),
    }),
  ),
  v.description('Response message for AIService.ListAIProviderModels.'),
)

export type ListAIProviderModelsResponse = v.InferOutput<typeof ListAIProviderModelsResponseSchema>

export const ListAIProviderTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      providerTypes: v.pipe(
        v.array(AIProviderTypeInfoSchema),
        v.description('Every supported type, in the order a picker should offer them.'),
      ),
    }),
  ),
  v.description('Response message for AIService.ListAIProviderTypes.'),
)

export type ListAIProviderTypesResponse = v.InferOutput<typeof ListAIProviderTypesResponseSchema>

export const ListAttachmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      attachments: v.pipe(v.array(AttachmentSchema), v.description('The attachments.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for AttachmentService.ListAttachments.'),
)

export type ListAttachmentsResponse = v.InferOutput<typeof ListAttachmentsResponseSchema>

export const ListIdentityProvidersResponseSchema = v.pipe(
  v.partial(
    v.object({
      identityProviders: v.pipe(
        v.array(IdentityProviderSchema),
        v.description('The identity providers.'),
      ),
    }),
  ),
  v.description('Response message for IdentityProviderService.ListIdentityProviders.'),
)

export type ListIdentityProvidersResponse = v.InferOutput<
  typeof ListIdentityProvidersResponseSchema
>

export const ListLinkedIdentitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      linkedIdentities: v.pipe(
        v.array(LinkedIdentitySchema),
        v.description('The linked identities.'),
      ),
    }),
  ),
  v.description('Response message for UserService.ListLinkedIdentities.'),
)

export type ListLinkedIdentitiesResponse = v.InferOutput<typeof ListLinkedIdentitiesResponseSchema>

export const ListMemoAttachmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      attachments: v.pipe(v.array(AttachmentSchema), v.description('The attachments.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for MemoService.ListMemoAttachments.'),
)

export type ListMemoAttachmentsResponse = v.InferOutput<typeof ListMemoAttachmentsResponseSchema>

export const ReactionSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the reaction.\n Format: memos/{memo}/reactions/{reaction}',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    creator: v.optional(
      v.pipe(
        v.string(),
        v.description('Output only. The resource name of the creator.\n Format: users/{user}'),
        v.metadata({ readOnly: true }),
      ),
    ),
    reactionType: v.pipe(
      v.string(),
      v.description('Required. The reaction, such as an emoji ("👍", "❤️", "😄").'),
    ),
    createTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. The creation time.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Reaction is a reaction a user leaves on a memo.'),
)

export type Reaction = v.InferOutput<typeof ReactionSchema>

export const ListMemoReactionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      reactions: v.pipe(v.array(ReactionSchema), v.description('The reactions.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for MemoService.ListMemoReactions.'),
)

export type ListMemoReactionsResponse = v.InferOutput<typeof ListMemoReactionsResponseSchema>

export const MemoRelationMemoRefSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Required. The resource name of the memo.\n Format: memos/{memo}'),
    ),
    snippet: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Output only. A plain-text snippet of the memo content. Empty in\n ListMemos responses.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('MemoRef identifies a memo in a relation.'),
)

export type MemoRelationMemoRef = v.InferOutput<typeof MemoRelationMemoRefSchema>

export const MemoRelationSchema = v.pipe(
  v.object({
    memo: v.pipe(
      MemoRelationMemoRefSchema,
      v.description('Required. The source memo of the relation.'),
    ),
    relatedMemo: v.pipe(
      MemoRelationMemoRefSchema,
      v.description('Required. The target memo of the relation.'),
    ),
    type: v.pipe(
      v.picklist(['TYPE_UNSPECIFIED', 'REFERENCE']),
      v.description('Required. The type of the relation.'),
    ),
  }),
  v.description('MemoRelation is a directed link from one memo to another.'),
)

export type MemoRelation = v.InferOutput<typeof MemoRelationSchema>

export const ListMemoRelationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      relations: v.pipe(v.array(MemoRelationSchema), v.description('The relations.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for MemoService.ListMemoRelations.'),
)

export type ListMemoRelationsResponse = v.InferOutput<typeof ListMemoRelationsResponseSchema>

export const MemoShareSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the share. The {share} segment is the\n opaque token used in the share URL.\n Format: memos/{memo}/shares/{share}',
        ),
      ),
      createTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. The creation time.'),
        v.metadata({ readOnly: true }),
      ),
      expireTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Optional. The time after which the share link stops working. Must be in\n the future when set. If unset, the link never expires.',
        ),
      ),
    }),
  ),
  v.description(
    'MemoShare is an access grant that permits read-only access to a memo via an\n opaque bearer token.',
  ),
)

export type MemoShare = v.InferOutput<typeof MemoShareSchema>

export const ListMemoSharesResponseSchema = v.pipe(
  v.partial(
    v.object({ memoShares: v.pipe(v.array(MemoShareSchema), v.description('The share links.')) }),
  ),
  v.description('Response message for MemoService.ListMemoShares.'),
)

export type ListMemoSharesResponse = v.InferOutput<typeof ListMemoSharesResponseSchema>

export const MemoViewIconSchema = v.partial(
  v.object({
    emoji: v.pipe(v.string(), v.description('A Unicode emoji sequence.')),
    lucide: v.pipe(v.string(), v.description('A canonical Lucide icon name, such as "leaf".')),
  }),
)

export type MemoViewIcon = v.InferOutput<typeof MemoViewIconSchema>

export const MemoViewSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
        ),
      ),
    ),
    title: v.pipe(v.string(), v.description('Required. The title of the memo view.')),
    filter: v.pipe(
      v.string(),
      v.description(
        'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
      ),
    ),
    icon: v.optional(
      v.pipe(
        MemoViewIconSchema,
        v.description(
          'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
        ),
      ),
    ),
  }),
  v.description("MemoView is a user's saved memo filter."),
)

export type MemoView = v.InferOutput<typeof MemoViewSchema>

export const ListMemoViewsResponseSchema = v.pipe(
  v.partial(
    v.object({ memoViews: v.pipe(v.array(MemoViewSchema), v.description('The memo views.')) }),
  ),
  v.description('Response message for UserService.ListMemoViews.'),
)

export type ListMemoViewsResponse = v.InferOutput<typeof ListMemoViewsResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      placeholder: v.pipe(
        v.string(),
        v.description('Optional. A human-readable label for the location.'),
      ),
      latitude: v.pipe(v.number(), v.description('Optional. The latitude of the location.')),
      longitude: v.pipe(v.number(), v.description('Optional. The longitude of the location.')),
    }),
  ),
  v.description('Location is a geographic location attached to a memo.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const MemoPropertySchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(
        v.string(),
        v.description('The text of the H1 heading when it is the first block of the content.'),
      ),
      hasLink: v.pipe(v.boolean(), v.description('Whether the content contains a link.')),
      hasCode: v.pipe(
        v.boolean(),
        v.description('Whether the content contains inline code or a code block.'),
      ),
      hasTaskList: v.pipe(v.boolean(), v.description('Whether the content contains a task list.')),
      hasIncompleteTasks: v.pipe(
        v.boolean(),
        v.description('Whether the content contains an unchecked task.'),
      ),
      hasInlineImage: v.pipe(
        v.boolean(),
        v.description('Whether the content contains a Markdown image.'),
      ),
    }),
  ),
  v.description('Property holds properties computed from the memo content.'),
)

export type MemoProperty = v.InferOutput<typeof MemoPropertySchema>

export const MemoSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
        ),
      ),
    ),
    creator: v.optional(
      v.pipe(
        v.string(),
        v.description('Output only. The resource name of the creator.\n Format: users/{user}'),
        v.metadata({ readOnly: true }),
      ),
    ),
    space: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
        ),
      ),
    ),
    content: v.pipe(
      v.string(),
      v.description(
        "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
      ),
    ),
    location: v.optional(
      v.pipe(LocationSchema, v.description('Optional. The location of the memo.')),
    ),
    visibility: v.pipe(
      v.picklist(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'PROTECTED', 'PUBLIC', 'SPACE']),
      v.description(
        'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
      ),
    ),
    state: v.pipe(
      v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
      v.description(
        'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
      ),
    ),
    pinned: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
        ),
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.array(AttachmentSchema),
        v.description('Optional. The attachments of the memo. Setting it replaces the full set.'),
      ),
    ),
    relations: v.optional(
      v.pipe(
        v.array(MemoRelationSchema),
        v.description('Optional. The relations of the memo in both directions.'),
      ),
    ),
    reactions: v.optional(
      v.pipe(
        v.array(ReactionSchema),
        v.description('Output only. The reactions to the memo.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    parent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Output only. The tags extracted from the content.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    property: v.optional(
      v.pipe(
        MemoPropertySchema,
        v.description('Output only. The properties computed from the content.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    snippet: v.optional(
      v.pipe(
        v.string(),
        v.description('Output only. A plain-text snippet of the content.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    createTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Optional. The creation time. Defaults to the current time when unset on\n creation.',
        ),
      ),
    ),
    updateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Optional. The last update time. Defaults to the current time when unset on\n creation.',
        ),
      ),
    ),
    commentCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. The number of comments directly on this memo that the caller\n can read.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Memo is a Markdown note written by a user.'),
)

export type Memo = v.InferOutput<typeof MemoSchema>

export const ListMemosResponseSchema = v.pipe(
  v.partial(
    v.object({
      memos: v.pipe(v.array(MemoSchema), v.description('The memos.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for MemoService.ListMemos.'),
)

export type ListMemosResponse = v.InferOutput<typeof ListMemosResponseSchema>

export const ListPersonalAccessTokensResponseSchema = v.pipe(
  v.partial(
    v.object({
      personalAccessTokens: v.pipe(
        v.array(PersonalAccessTokenSchema),
        v.description('The personal access tokens, without their token values.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for UserService.ListPersonalAccessTokens.'),
)

export type ListPersonalAccessTokensResponse = v.InferOutput<
  typeof ListPersonalAccessTokensResponseSchema
>

export const SpaceIconSchema = v.pipe(
  v.partial(
    v.object({
      emoji: v.pipe(v.string(), v.description('A Unicode emoji sequence.')),
      lucide: v.pipe(v.string(), v.description('A canonical Lucide icon name, such as "leaf".')),
    }),
  ),
  v.description('Icon is the display icon of a space.'),
)

export type SpaceIcon = v.InferOutput<typeof SpaceIconSchema>

export const SpaceSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifier. The resource name of the space.\n Format: spaces/{space}'),
      ),
    ),
    title: v.pipe(v.string(), v.description('Required. The human-readable title.')),
    description: v.optional(
      v.pipe(v.string(), v.description('Optional. A description of the space.')),
    ),
    icon: v.optional(
      v.pipe(
        SpaceIconSchema,
        v.description(
          'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
        ),
      ),
    ),
    currentUserRole: v.optional(
      v.pipe(
        v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
        v.description(
          "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    memberCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Space is a collaboration boundary for placed memos.'),
)

export type Space = v.InferOutput<typeof SpaceSchema>

export const SpaceInvitationSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Identifier. The resource name of the invitation. The invitation segment\n is the invitee's username.\n Format: spaces/{space}/invitations/{invitation}",
        ),
      ),
    ),
    invitee: v.pipe(
      v.string(),
      v.description('Required. The invited user.\n Format: users/{user}'),
    ),
    role: v.pipe(
      v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
      v.description('Required. The role the user receives after accepting the invitation.'),
    ),
    space: v.optional(
      v.pipe(
        SpaceSchema,
        v.description(
          'Output only. The space the user is invited to, as metadata only. This lets\n an invitee understand the invitation without membership-based GetSpace\n access.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('SpaceInvitation is a pending invitation for an existing user to join a space.'),
)

export type SpaceInvitation = v.InferOutput<typeof SpaceInvitationSchema>

export const ListSpaceInvitationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      spaceInvitations: v.pipe(
        v.array(SpaceInvitationSchema),
        v.description('The pending invitations for the space.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for SpaceService.ListSpaceInvitations.'),
)

export type ListSpaceInvitationsResponse = v.InferOutput<typeof ListSpaceInvitationsResponseSchema>

export const SpaceMemberSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Identifier. The resource name of the membership. The member segment is\n the member's username.\n Format: spaces/{space}/members/{member}",
        ),
      ),
    ),
    user: v.pipe(v.string(), v.description('Required. The member user.\n Format: users/{user}')),
    role: v.pipe(
      v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
      v.description("Required. The member's role within this space."),
    ),
  }),
  v.description("SpaceMember is a user's membership and governance role in a space."),
)

export type SpaceMember = v.InferOutput<typeof SpaceMemberSchema>

export const ListSpaceMembersResponseSchema = v.pipe(
  v.partial(
    v.object({
      spaceMembers: v.pipe(v.array(SpaceMemberSchema), v.description('The members of the space.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for SpaceService.ListSpaceMembers.'),
)

export type ListSpaceMembersResponse = v.InferOutput<typeof ListSpaceMembersResponseSchema>

export const ListSpacesResponseSchema = v.pipe(
  v.partial(
    v.object({
      spaces: v.pipe(
        v.array(SpaceSchema),
        v.description('The spaces of which the caller is a member.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for SpaceService.ListSpaces.'),
)

export type ListSpacesResponse = v.InferOutput<typeof ListSpacesResponseSchema>

export const UserNotificationMemoCommentPayloadSchema = v.pipe(
  v.partial(
    v.object({
      memo: v.pipe(v.string(), v.description('The comment memo.\n Format: memos/{memo}')),
      relatedMemo: v.pipe(
        v.string(),
        v.description('The memo that was commented on.\n Format: memos/{memo}'),
      ),
      memoSnippet: v.pipe(v.string(), v.description('Preview text of the comment memo.')),
      relatedMemoSnippet: v.pipe(v.string(), v.description('Preview text of the related memo.')),
    }),
  ),
  v.description('MemoCommentPayload holds the details of a MEMO_COMMENT notification.'),
)

export type UserNotificationMemoCommentPayload = v.InferOutput<
  typeof UserNotificationMemoCommentPayloadSchema
>

export const UserNotificationMemoMentionPayloadSchema = v.pipe(
  v.partial(
    v.object({
      memo: v.pipe(
        v.string(),
        v.description('The memo that contains the mention.\n Format: memos/{memo}'),
      ),
      relatedMemo: v.pipe(
        v.string(),
        v.description(
          'The related parent memo when the mention was created in a comment.\n Format: memos/{memo}',
        ),
      ),
      memoSnippet: v.pipe(
        v.string(),
        v.description('Preview text of the memo that contains the mention.'),
      ),
      relatedMemoSnippet: v.pipe(
        v.string(),
        v.description('Preview text of the related parent memo.'),
      ),
    }),
  ),
  v.description('MemoMentionPayload holds the details of a MEMO_MENTION notification.'),
)

export type UserNotificationMemoMentionPayload = v.InferOutput<
  typeof UserNotificationMemoMentionPayloadSchema
>

export const UserNotificationSpaceInvitationPayloadSchema = v.pipe(
  v.partial(
    v.object({
      spaceInvitation: v.pipe(
        v.string(),
        v.description('The invitation.\n Format: spaces/{space}/invitations/{invitation}'),
      ),
      space: v.pipe(
        SpaceSchema,
        v.description('The read-only Space summary carried by the invitation.'),
      ),
      role: v.pipe(
        v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
        v.description('The role the invitation offers.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'ACCEPTED']),
        v.description('The current state of the invitation for the receiver.'),
      ),
    }),
  ),
  v.description('SpaceInvitationPayload holds the details of a SPACE_INVITATION\n notification.'),
)

export type UserNotificationSpaceInvitationPayload = v.InferOutput<
  typeof UserNotificationSpaceInvitationPayloadSchema
>

export const UserNotificationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the notification.\n Format: users/{user}/notifications/{notification}',
        ),
        v.metadata({ readOnly: true }),
      ),
      sender: v.pipe(
        v.string(),
        v.description('Output only. The user who caused the notification.\n Format: users/{user}'),
        v.metadata({ readOnly: true }),
      ),
      senderUser: v.pipe(
        UserSchema,
        v.description('Output only. The sender user details.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'MEMO_COMMENT', 'MEMO_MENTION', 'SPACE_INVITATION']),
        v.description('Output only. The type of the notification.'),
        v.metadata({ readOnly: true }),
      ),
      memoComment: v.pipe(
        UserNotificationMemoCommentPayloadSchema,
        v.description('Output only. Details of a MEMO_COMMENT notification.'),
        v.metadata({ readOnly: true }),
      ),
      memoMention: v.pipe(
        UserNotificationMemoMentionPayloadSchema,
        v.description('Output only. Details of a MEMO_MENTION notification.'),
        v.metadata({ readOnly: true }),
      ),
      spaceInvitation: v.pipe(
        UserNotificationSpaceInvitationPayloadSchema,
        v.description('Output only. Details of a SPACE_INVITATION notification.'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['STATUS_UNSPECIFIED', 'UNREAD', 'ARCHIVED']),
        v.description('Optional. The status of the notification.'),
      ),
      createTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. The creation timestamp.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('UserNotification is a notification delivered to a user.'),
)

export type UserNotification = v.InferOutput<typeof UserNotificationSchema>

export const ListUserNotificationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      notifications: v.pipe(v.array(UserNotificationSchema), v.description('The notifications.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for UserService.ListUserNotifications.'),
)

export type ListUserNotificationsResponse = v.InferOutput<
  typeof ListUserNotificationsResponseSchema
>

export const UserSettingGeneralSettingSchema = v.pipe(
  v.partial(
    v.object({
      locale: v.pipe(v.string(), v.description('Optional. The preferred locale of the user.')),
      memoVisibility: v.pipe(
        v.string(),
        v.description(
          'Optional. The default visibility of new memos: PRIVATE, PROTECTED or\n PUBLIC.',
        ),
      ),
      theme: v.pipe(
        v.string(),
        v.description(
          'Optional. The preferred theme of the user. This references a CSS file in\n the web/public/themes/ directory. If not set, the default theme is used.',
        ),
      ),
      saveMediaMetadata: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Whether the official client should save metadata from future\n media uploads.',
        ),
      ),
    }),
  ),
  v.description('GeneralSetting holds general user preferences.'),
)

export type UserSettingGeneralSetting = v.InferOutput<typeof UserSettingGeneralSettingSchema>

export const UserWebhookSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('A human-readable name for the webhook.')),
      url: v.pipe(
        v.string(),
        v.description('The URL the webhook request is sent to. Required on create.'),
      ),
      signingSecret: v.pipe(
        v.string(),
        v.description(
          'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      signingSecretSet: v.pipe(
        v.boolean(),
        v.description('Output only. Whether a signing secret is configured for this webhook.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. The creation timestamp. Currently never set.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Output only. The last update timestamp. Currently never set.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('UserWebhook is a webhook owned by a user.'),
)

export type UserWebhook = v.InferOutput<typeof UserWebhookSchema>

export const UserSettingWebhooksSettingSchema = v.pipe(
  v.partial(
    v.object({
      webhooks: v.pipe(v.array(UserWebhookSchema), v.description("The user's webhooks.")),
    }),
  ),
  v.description("WebhooksSetting holds a user's webhooks."),
)

export type UserSettingWebhooksSetting = v.InferOutput<typeof UserSettingWebhooksSettingSchema>

export const UserSettingTagMetadataSchema = v.pipe(
  v.partial(
    v.object({
      backgroundColor: v.pipe(
        ColorSchema,
        v.description(
          'Optional. The background color of the tag label. When unset, the default\n tag color is used.',
        ),
      ),
      blurContent: v.pipe(
        v.boolean(),
        v.description('Optional. Whether memos with this tag have their content blurred.'),
      ),
    }),
  ),
  v.description('TagMetadata holds user-specific display rules for a tag.'),
)

export type UserSettingTagMetadata = v.InferOutput<typeof UserSettingTagMetadataSchema>

export const UserSettingTagsSettingSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.pipe(
        v.record(v.string(), UserSettingTagMetadataSchema),
        v.description(
          'Optional. Map of tag name pattern to tag metadata. Each key is treated as\n an anchored regular expression (^pattern$).',
        ),
      ),
    }),
  ),
  v.description('TagsSetting holds user-specific tag metadata.'),
)

export type UserSettingTagsSetting = v.InferOutput<typeof UserSettingTagsSettingSchema>

export const UserSettingEditorSettingSchema = v.pipe(
  v.partial(
    v.object({
      sourceMode: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Whether the official client\'s memo editor uses source mode,\n which shows and edits memos as Markdown text instead of formatted text.\n The official client calls this "Markdown mode".',
        ),
      ),
    }),
  ),
  v.description("EditorSetting holds the user's memo editor preferences."),
)

export type UserSettingEditorSetting = v.InferOutput<typeof UserSettingEditorSettingSchema>

export const UserSettingSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the user setting. {setting} is the\n setting key, such as GENERAL.\n Format: users/{user}/settings/{setting}',
        ),
      ),
      generalSetting: v.pipe(
        UserSettingGeneralSettingSchema,
        v.description('The value of the GENERAL setting.'),
      ),
      webhooksSetting: v.pipe(
        UserSettingWebhooksSettingSchema,
        v.description('The value of the WEBHOOKS setting.'),
      ),
      tagsSetting: v.pipe(
        UserSettingTagsSettingSchema,
        v.description('The value of the TAGS setting.'),
      ),
      editorSetting: v.pipe(
        UserSettingEditorSettingSchema,
        v.description('The value of the EDITOR setting.'),
      ),
    }),
  ),
  v.description("UserSetting is one group of a user's preferences, identified by its key."),
)

export type UserSetting = v.InferOutput<typeof UserSettingSchema>

export const ListUserSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      userSettings: v.pipe(v.array(UserSettingSchema), v.description('The user settings.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for UserService.ListUserSettings.'),
)

export type ListUserSettingsResponse = v.InferOutput<typeof ListUserSettingsResponseSchema>

export const ListUserSpaceInvitationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      spaceInvitations: v.pipe(
        v.array(SpaceInvitationSchema),
        v.description('The pending invitations received by the user.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for SpaceService.ListUserSpaceInvitations.'),
)

export type ListUserSpaceInvitationsResponse = v.InferOutput<
  typeof ListUserSpaceInvitationsResponseSchema
>

export const UserStatsMemoTypeStatsSchema = v.pipe(
  v.partial(
    v.object({
      linkCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of memos that contain a link.'),
      ),
      codeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of memos that contain code.'),
      ),
      todoCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of memos that contain a task list.'),
      ),
      undoCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of memos that contain incomplete tasks.'),
      ),
    }),
  ),
  v.description('MemoTypeStats counts memos by the kind of content they contain.'),
)

export type UserStatsMemoTypeStats = v.InferOutput<typeof UserStatsMemoTypeStatsSchema>

export const UserStatsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the user statistics singleton.\n Format: users/{user}/stats',
        ),
      ),
      totalMemoCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of counted memos.'),
      ),
      memoTypeStats: v.pipe(
        UserStatsMemoTypeStatsSchema,
        v.description('The number of counted memos by content type.'),
      ),
      tagCounts: v.pipe(
        v.record(
          v.string(),
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('The number of counted memos per tag.'),
      ),
      pinnedMemos: v.pipe(
        v.array(v.string()),
        v.description('The pinned memos among the counted memos.\n Format: memos/{memo}'),
      ),
      memoCreatedTimestamps: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The creation timestamps of the counted memos, one per memo.'),
      ),
      memoUpdatedTimestamps: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          "The latest update timestamps of the counted memos (one per memo, mirrors\n memo_created_timestamps). Used by the activity heatmap when the client's\n view is set to update_time basis.",
        ),
      ),
      attachmentStorageBytes: v.pipe(
        v.string(),
        v.description(
          "Output only. Total persisted attachment size in bytes, including unlinked\n uploads and attachments in all spaces. Excludes temporary uploads and\n derived files. Returned only by GetUserStats for the authenticated user's\n own stats, independently of the request's memo filter.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "UserStats is a summary of a user's memos. Comments are counted unless the\n filter excludes them with `parent == null`.",
  ),
)

export type UserStats = v.InferOutput<typeof UserStatsSchema>

export const ListUserStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      userStats: v.pipe(
        v.array(UserStatsSchema),
        v.description('The statistics, one entry per user.'),
      ),
    }),
  ),
  v.description('Response message for UserService.ListUserStats.'),
)

export type ListUserStatsResponse = v.InferOutput<typeof ListUserStatsResponseSchema>

export const ListUserWebhooksResponseSchema = v.pipe(
  v.partial(
    v.object({ webhooks: v.pipe(v.array(UserWebhookSchema), v.description('The webhooks.')) }),
  ),
  v.description('Response message for UserService.ListUserWebhooks.'),
)

export type ListUserWebhooksResponse = v.InferOutput<typeof ListUserWebhooksResponseSchema>

export const ListUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      users: v.pipe(v.array(UserSchema), v.description('The users.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for UserService.ListUsers.'),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const RefreshTokenRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Request message for AuthService.RefreshToken.\n It has no fields: the refresh token is read from the HttpOnly cookie.',
  ),
)

export type RefreshTokenRequest = v.InferOutput<typeof RefreshTokenRequestSchema>

export const RefreshTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(v.string(), v.description('The new short-lived access token.')),
      accessTokenExpireTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the new access token expires.'),
      ),
    }),
  ),
  v.description('Response message for AuthService.RefreshToken.'),
)

export type RefreshTokenResponse = v.InferOutput<typeof RefreshTokenResponseSchema>

export const ReorderMemoViewsRequestSchema = v.pipe(
  v.object({
    parent: v.pipe(
      v.string(),
      v.description('Required. The user whose memo views are reordered.\n Format: users/{user}'),
    ),
    names: v.pipe(
      v.array(v.string()),
      v.description(
        "Required. The resource names of all the user's memo views, in the new\n order. The service rejects a list that omits a memo view, repeats one, or\n names one the user does not have.\n Format: users/{user}/views/{view}",
      ),
    ),
  }),
  v.description('Request message for UserService.ReorderMemoViews.'),
)

export type ReorderMemoViewsRequest = v.InferOutput<typeof ReorderMemoViewsRequestSchema>

export const ReorderMemoViewsResponseSchema = v.pipe(
  v.partial(
    v.object({
      memoViews: v.pipe(
        v.array(MemoViewSchema),
        v.description('The memo views in their new order.'),
      ),
    }),
  ),
  v.description('Response message for UserService.ReorderMemoViews.'),
)

export type ReorderMemoViewsResponse = v.InferOutput<typeof ReorderMemoViewsResponseSchema>

export const SemanticSearchMemosResponseSchema = v.pipe(
  v.partial(
    v.object({
      memos: v.pipe(
        v.array(MemoSchema),
        v.description('The memos, closest to the query in meaning first.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page. Empty when there are no more pages.'),
      ),
    }),
  ),
  v.description('Response message for MemoService.SemanticSearchMemos.'),
)

export type SemanticSearchMemosResponse = v.InferOutput<typeof SemanticSearchMemosResponseSchema>

export const SetMemoAttachmentsRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Required. The resource name of the memo.\n Format: memos/{memo}'),
    ),
    attachments: v.pipe(
      v.array(AttachmentSchema),
      v.description('Required. The complete set of attachments for the memo.'),
    ),
  }),
  v.description('Request message for MemoService.SetMemoAttachments.'),
)

export type SetMemoAttachmentsRequest = v.InferOutput<typeof SetMemoAttachmentsRequestSchema>

export const SetMemoRelationsRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Required. The resource name of the memo.\n Format: memos/{memo}'),
    ),
    relations: v.pipe(
      v.array(MemoRelationSchema),
      v.description('Required. The complete set of relations for the memo.'),
    ),
  }),
  v.description('Request message for MemoService.SetMemoRelations.'),
)

export type SetMemoRelationsRequest = v.InferOutput<typeof SetMemoRelationsRequestSchema>

export const SignInRequestPasswordCredentialsSchema = v.pipe(
  v.object({
    username: v.pipe(v.string(), v.description('Required. The username to sign in with.')),
    password: v.pipe(v.string(), v.description('Required. The password to sign in with.')),
  }),
  v.description(
    'PasswordCredentials are a username and password.\n Regular users cannot use them when the instance disallows password sign-in.',
  ),
)

export type SignInRequestPasswordCredentials = v.InferOutput<
  typeof SignInRequestPasswordCredentialsSchema
>

export const SignInRequestSsoCredentialsSchema = v.pipe(
  v.object({
    identityProvider: v.pipe(
      v.string(),
      v.description(
        'Required. The resource name of the identity provider.\n Format: identity-providers/{idp}',
      ),
    ),
    code: v.pipe(
      v.string(),
      v.description('Required. The authorization code returned by the identity provider.'),
    ),
    redirectUri: v.pipe(
      v.string(),
      v.description(
        "Required. The redirect URI used in the authorization request.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
      ),
    ),
    codeVerifier: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The PKCE code verifier (RFC 7636). Set it when the authorization request used a code challenge.',
        ),
      ),
    ),
  }),
  v.description(
    'SsoCredentials are the result of an OAuth2 authorization code flow with an identity provider.\n A first sign-in creates a local user unless the instance disallows user registration.',
  ),
)

export type SignInRequestSsoCredentials = v.InferOutput<typeof SignInRequestSsoCredentialsSchema>

export const SignInRequestSchema = v.pipe(
  v.partial(
    v.object({
      passwordCredentials: v.pipe(
        SignInRequestPasswordCredentialsSchema,
        v.description('Username and password credentials.'),
      ),
      ssoCredentials: v.pipe(
        SignInRequestSsoCredentialsSchema,
        v.description('SSO credentials from an OAuth2 authorization code flow.'),
      ),
    }),
  ),
  v.description('Request message for AuthService.SignIn.'),
)

export type SignInRequest = v.InferOutput<typeof SignInRequestSchema>

export const SignInResponseSchema = v.pipe(
  v.partial(
    v.object({
      user: v.pipe(UserSchema, v.description('The signed-in user.')),
      accessToken: v.pipe(
        v.string(),
        v.description(
          'The short-lived access token for API requests.\n Keep it in memory only, not in localStorage.',
        ),
      ),
      accessTokenExpireTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the access token expires.\n Call RefreshToken before this time.'),
      ),
    }),
  ),
  v.description('Response message for AuthService.SignIn.'),
)

export type SignInResponse = v.InferOutput<typeof SignInResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
        ),
      ),
      details: v.pipe(
        v.array(GoogleProtobufAnySchema),
        v.description(
          'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const SuggestTagsRequestSchema = v.pipe(
  v.object({
    content: v.pipe(v.string(), v.description('The current Markdown draft, up to 64 KiB.')),
    candidateTags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Optional vocabulary to prefer. Supply up to 64 tag values without the leading hash, each at most 256 bytes.\n Values that are not valid tags are ignored.',
        ),
      ),
    ),
  }),
  v.description('Request message for AIService.SuggestTags.'),
)

export type SuggestTagsRequest = v.InferOutput<typeof SuggestTagsRequestSchema>

export const SuggestTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'Up to three matching candidates, most relevant first. If none fit, this may contain one new tag.\n Values omit the leading hash and exclude tags already in the draft. The list may be empty.',
        ),
      ),
    }),
  ),
  v.description('Response message for AIService.SuggestTags.'),
)

export type SuggestTagsResponse = v.InferOutput<typeof SuggestTagsResponseSchema>

export const TestInstanceEmailSettingRequestSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        NotificationSettingEmailSettingSchema,
        v.description(
          'Optional. The SMTP settings to test. If omitted, the stored notification email setting is used. An empty\n password reuses the stored password when the connection settings are unchanged.',
        ),
      ),
      recipientEmail: v.pipe(
        v.string(),
        v.description(
          "Optional. The recipient email address. If omitted, the current user's email address is used.",
        ),
      ),
    }),
  ),
  v.description('Request message for InstanceService.TestInstanceEmailSetting.'),
)

export type TestInstanceEmailSettingRequest = v.InferOutput<
  typeof TestInstanceEmailSettingRequestSchema
>

export const TranscriptionAudioSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('Input only. Inline audio bytes, at most 25 MiB.'),
        v.metadata({ writeOnly: true }),
      ),
      uri: v.pipe(
        v.string(),
        v.description(
          'URI of the audio content. Reserved for future use; the service rejects requests that set it.',
        ),
      ),
      filename: v.pipe(
        v.string(),
        v.description('Optional. The uploaded filename, at most 255 characters.'),
      ),
      contentType: v.pipe(
        v.string(),
        v.description(
          'Optional. The MIME type of the audio. If empty, the service detects it from the content.',
        ),
      ),
    }),
  ),
  v.description('TranscriptionAudio is the audio input for a transcription.'),
)

export type TranscriptionAudio = v.InferOutput<typeof TranscriptionAudioSchema>

export const TranscribeRequestSchema = v.pipe(
  v.object({
    audio: v.pipe(TranscriptionAudioSchema, v.description('Required. The audio to transcribe.')),
  }),
  v.description('Request message for AIService.Transcribe.'),
)

export type TranscribeRequest = v.InferOutput<typeof TranscribeRequestSchema>

export const TranscribeResponseSchema = v.pipe(
  v.partial(v.object({ text: v.pipe(v.string(), v.description('The transcribed text.')) })),
  v.description('Response message for AIService.Transcribe.'),
)

export type TranscribeResponse = v.InferOutput<typeof TranscribeResponseSchema>

export const UploadAttachmentSpecSchema = v.pipe(
  v.object({
    attachment: v.pipe(
      AttachmentSchema,
      v.description(
        'Required. Metadata for the attachment to create. content must be empty; file bytes are sent in data.',
      ),
    ),
    attachmentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The ID to use for the attachment. If empty, a unique ID is generated.\n Format: ^[a-zA-Z0-9]([a-zA-Z0-9-]{0,34}[a-zA-Z0-9])?$',
        ),
      ),
    ),
    totalSize: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. Total size of the file in bytes before media processing. Zero represents an empty file.',
        ),
      ),
    ),
    replaceAttachment: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. The name of an existing attachment whose content the finished upload replaces, instead of creating one.\n The attachment keeps its name, memo and creation time; its filename, type, size and media metadata come from this\n upload, and its cached thumbnail is dropped. attachment_id and attachment.memo must be empty. Only the uploader of\n the attachment or an admin may replace it. An external link or part of a motion photo cannot be replaced.\n Format: attachments/{attachment}',
        ),
      ),
    ),
  }),
  v.description(
    'UploadAttachmentSpec describes the attachment that a new upload creates, or whose content it replaces.',
  ),
)

export type UploadAttachmentSpec = v.InferOutput<typeof UploadAttachmentSpecSchema>

export const UploadAttachmentRequestSchema = v.pipe(
  v.object({
    spec: v.optional(
      v.pipe(
        UploadAttachmentSpecSchema,
        v.description('Starts a new upload. The same call may also carry data and finish_write.'),
      ),
    ),
    uploadId: v.optional(
      v.pipe(v.string(), v.description('Continues the upload identified by a previous response.')),
    ),
    writeOffset: v.pipe(
      v.string(),
      v.description(
        'Required. Zero-based byte offset at which data is written. Must equal the committed size, except when retrying\n the most recently accepted chunk with identical bytes and offset, which is accepted without writing again.',
      ),
    ),
    data: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. File bytes, at most max_chunk_size long. With no data and finish_write false, the call reports\n progress without writing, and write_offset is ignored.',
        ),
      ),
    ),
    finishWrite: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Optional. Finalize the upload after writing data. The committed size must then equal total_size. Any later call\n for the same upload_id returns the created attachment.',
        ),
      ),
    ),
  }),
  v.description('Request message for AttachmentService.UploadAttachment.'),
)

export type UploadAttachmentRequest = v.InferOutput<typeof UploadAttachmentRequestSchema>

export const UploadAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      uploadId: v.pipe(
        v.string(),
        v.description('Opaque ID for subsequent calls. This is not a resource name.'),
      ),
      committedSize: v.pipe(v.string(), v.description('Number of file bytes committed so far.')),
      maxChunkSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum number of data bytes accepted in one call.'),
      ),
      attachment: v.pipe(
        AttachmentSchema,
        v.description('The created attachment. Set once the upload has been finalized.'),
      ),
    }),
  ),
  v.description('Response message for AttachmentService.UploadAttachment.'),
)

export type UploadAttachmentResponse = v.InferOutput<typeof UploadAttachmentResponseSchema>

export const UpsertMemoReactionRequestSchema = v.pipe(
  v.object({
    parent: v.pipe(
      v.string(),
      v.description('Required. The resource name of the memo.\n Format: memos/{memo}'),
    ),
    reaction: v.pipe(
      ReactionSchema,
      v.description('Required. The reaction to upsert. Only reaction_type is used.'),
    ),
  }),
  v.description('Request message for MemoService.UpsertMemoReaction.'),
)

export type UpsertMemoReactionRequest = v.InferOutput<typeof UpsertMemoReactionRequestSchema>

export const UserUsageLimitsSchema = v.pipe(
  v.partial(
    v.object({
      memoCount: v.pipe(
        v.string(),
        v.description('The number of memos the user may have created.'),
      ),
      memoContentBytes: v.pipe(
        v.string(),
        v.description("The UTF-8 size in bytes of one memo's content."),
      ),
      storageBytes: v.pipe(
        v.string(),
        v.description("The total size in bytes of the user's uploads."),
      ),
      uploadBytes: v.pipe(v.string(), v.description('The size in bytes of one uploaded file.')),
    }),
  ),
  v.description('Limits is the limit for each metric. An unset limit is unlimited, as is 0.'),
)

export type UserUsageLimits = v.InferOutput<typeof UserUsageLimitsSchema>

export const UserUsageSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Identifier. The resource name of the user usage singleton.\n Format: users/{user}/usage',
        ),
      ),
      memoCount: v.pipe(
        v.string(),
        v.description(
          'The number of memos the user created, including comments, archived\n memos, and memos in Spaces.',
        ),
      ),
      storageBytes: v.pipe(
        v.string(),
        v.description(
          "The total size in bytes of the user's uploads, including uploads not\n attached to a memo. External links do not count.",
        ),
      ),
      limits: v.pipe(
        UserUsageLimitsSchema,
        v.description(
          'The limit set in effect: the first USAGE_LIMITS entry that names the\n user, or the default. An unset limit is unlimited.',
        ),
      ),
      limitIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The position of the entry in effect in the USAGE_LIMITS setting, starting\n at 0. The default is the last entry.',
        ),
      ),
    }),
  ),
  v.description("UserUsage is a user's usage and the limit set in effect for the user."),
)

export type UserUsage = v.InferOutput<typeof UserUsageSchema>

export const getApiAiEmbeddingIndexStatusHandler = defineHandler({
  response: EmbeddingIndexStatusSchema,
})

export const getApiAiProviderTypesHandler = defineHandler({
  response: ListAIProviderTypesResponseSchema,
})

export const getApiAiProvidersProviderIdModelsHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  response: ListAIProviderModelsResponseSchema,
})

export const postApiAiSuggestTagsHandler = defineHandler({
  json: SuggestTagsRequestSchema,
  response: SuggestTagsResponseSchema,
})

export const postApiAiTranscribeHandler = defineHandler({
  json: TranscribeRequestSchema,
  response: TranscribeResponseSchema,
})

export const getApiAttachmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
      filter: v.string(),
      orderBy: v.string(),
    }),
  ),
  response: ListAttachmentsResponseSchema,
})

export const postApiAttachmentsHandler = defineHandler({
  query: v.partial(v.object({ attachmentId: v.string() })),
  json: AttachmentSchema,
  response: AttachmentSchema,
})

export const getApiAttachmentsAttachmentHandler = defineHandler({
  param: v.object({ attachment: v.string() }),
  response: AttachmentSchema,
})

export const deleteApiAttachmentsAttachmentHandler = defineHandler({
  param: v.object({ attachment: v.string() }),
})

export const patchApiAttachmentsAttachmentHandler = defineHandler({
  param: v.object({ attachment: v.string() }),
  query: v.partial(v.object({ updateMask: v.string() })),
  json: AttachmentSchema,
  response: AttachmentSchema,
})

export const postApiAttachmentsBatchDeleteHandler = defineHandler({
  json: BatchDeleteAttachmentsRequestSchema,
})

export const postApiAttachmentsUploadHandler = defineHandler({
  json: UploadAttachmentRequestSchema,
  response: UploadAttachmentResponseSchema,
})

export const getApiAuthMeHandler = defineHandler({ response: GetCurrentUserResponseSchema })

export const postApiAuthRefreshHandler = defineHandler({
  json: RefreshTokenRequestSchema,
  response: RefreshTokenResponseSchema,
})

export const postApiAuthSigninHandler = defineHandler({
  json: SignInRequestSchema,
  response: SignInResponseSchema,
})

export const postApiAuthSignoutHandler = defineHandler({})

export const getApiIdentityProvidersHandler = defineHandler({
  response: ListIdentityProvidersResponseSchema,
})

export const postApiIdentityProvidersHandler = defineHandler({
  query: v.partial(v.object({ identityProviderId: v.string() })),
  json: IdentityProviderSchema,
  response: IdentityProviderSchema,
})

export const getApiIdentityProvidersIdentityProviderHandler = defineHandler({
  param: v.object({ 'identity-provider': v.string() }),
  response: IdentityProviderSchema,
})

export const deleteApiIdentityProvidersIdentityProviderHandler = defineHandler({
  param: v.object({ 'identity-provider': v.string() }),
})

export const patchApiIdentityProvidersIdentityProviderHandler = defineHandler({
  param: v.object({ 'identity-provider': v.string() }),
  query: v.partial(v.object({ updateMask: v.string() })),
  json: IdentityProviderSchema,
  response: IdentityProviderSchema,
})

export const getApiInstanceConfigurationHandler = defineHandler({
  response: ConfigurationStatusSchema,
})

export const getApiInstanceProfileHandler = defineHandler({ response: InstanceProfileSchema })

export const postApiInstanceSettingsNotificationTestEmailHandler = defineHandler({
  json: TestInstanceEmailSettingRequestSchema,
})

export const postApiInstanceSettingsBatchGetHandler = defineHandler({
  json: BatchGetInstanceSettingsRequestSchema,
  response: BatchGetInstanceSettingsResponseSchema,
})

export const getApiInstanceStatsHandler = defineHandler({ response: InstanceStatsSchema })

export const getApiInstanceInstanceHandler = defineHandler({
  param: v.object({ instance: v.string() }),
  response: InstanceSettingSchema,
})

export const patchApiInstanceInstanceHandler = defineHandler({
  param: v.object({ instance: v.string() }),
  query: v.partial(v.object({ updateMask: v.string() })),
  json: InstanceSettingSchema,
  response: InstanceSettingSchema,
})

export const getApiMemosHandler = defineHandler({
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      state: v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
    }),
  ),
  response: ListMemosResponseSchema,
})

export const postApiMemosHandler = defineHandler({
  query: v.partial(v.object({ memoId: v.string() })),
  json: MemoSchema,
  response: MemoSchema,
})

export const getApiMemosLinkMetadataHandler = defineHandler({
  query: v.partial(v.object({ url: v.string() })),
  response: LinkMetadataSchema,
})

export const postApiMemosLinkMetadataBatchGetHandler = defineHandler({
  json: BatchGetLinkMetadataRequestSchema,
  response: BatchGetLinkMetadataResponseSchema,
})

export const getApiMemosMemoHandler = defineHandler({
  param: v.object({ memo: v.string() }),
  response: MemoSchema,
})

export const deleteApiMemosMemoHandler = defineHandler({
  param: v.object({ memo: v.string() }),
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const patchApiMemosMemoHandler = defineHandler({
  param: v.object({ memo: v.string() }),
  query: v.partial(v.object({ updateMask: v.string() })),
  json: MemoSchema,
  response: MemoSchema,
})

export const getApiMemosMemoAttachmentsHandler = defineHandler({
  param: v.object({ memo: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListMemoAttachmentsResponseSchema,
})

export const patchApiMemosMemoAttachmentsHandler = defineHandler({
  param: v.object({ memo: v.string() }),
  json: SetMemoAttachmentsRequestSchema,
})

export const getApiMemosMemoReactionsHandler = defineHandler({
  param: v.object({ memo: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListMemoReactionsResponseSchema,
})

export const postApiMemosMemoReactionsHandler = defineHandler({
  param: v.object({ memo: v.string() }),
  json: UpsertMemoReactionRequestSchema,
  response: ReactionSchema,
})

export const deleteApiMemosMemoReactionsReactionHandler = defineHandler({
  param: v.object({ memo: v.string(), reaction: v.string() }),
})

export const getApiMemosMemoRelationsHandler = defineHandler({
  param: v.object({ memo: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListMemoRelationsResponseSchema,
})

export const patchApiMemosMemoRelationsHandler = defineHandler({
  param: v.object({ memo: v.string() }),
  json: SetMemoRelationsRequestSchema,
})

export const getApiMemosMemoSharesHandler = defineHandler({
  param: v.object({ memo: v.string() }),
  response: ListMemoSharesResponseSchema,
})

export const postApiMemosMemoSharesHandler = defineHandler({
  param: v.object({ memo: v.string() }),
  json: MemoShareSchema,
  response: MemoShareSchema,
})

export const deleteApiMemosMemoSharesShareHandler = defineHandler({
  param: v.object({ memo: v.string(), share: v.string() }),
})

export const getApiMemosSemanticSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
      filter: v.string(),
      state: v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
    }),
  ),
  response: SemanticSearchMemosResponseSchema,
})

export const getApiSharesShareTokenMemoHandler = defineHandler({
  param: v.object({ shareToken: v.string() }),
  response: MemoSchema,
})

export const getApiSpacesHandler = defineHandler({
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListSpacesResponseSchema,
})

export const postApiSpacesHandler = defineHandler({
  query: v.partial(v.object({ spaceId: v.string() })),
  json: SpaceSchema,
  response: SpaceSchema,
})

export const getApiSpacesSpaceHandler = defineHandler({
  param: v.object({ space: v.string() }),
  response: SpaceSchema,
})

export const deleteApiSpacesSpaceHandler = defineHandler({ param: v.object({ space: v.string() }) })

export const patchApiSpacesSpaceHandler = defineHandler({
  param: v.object({ space: v.string() }),
  query: v.partial(v.object({ updateMask: v.string() })),
  json: SpaceSchema,
  response: SpaceSchema,
})

export const getApiSpacesSpaceInvitationsHandler = defineHandler({
  param: v.object({ space: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListSpaceInvitationsResponseSchema,
})

export const postApiSpacesSpaceInvitationsHandler = defineHandler({
  param: v.object({ space: v.string() }),
  json: SpaceInvitationSchema,
  response: SpaceInvitationSchema,
})

export const getApiSpacesSpaceInvitationsInvitationHandler = defineHandler({
  param: v.object({ space: v.string(), invitation: v.string() }),
  response: SpaceInvitationSchema,
})

export const deleteApiSpacesSpaceInvitationsInvitationHandler = defineHandler({
  param: v.object({ space: v.string(), invitation: v.string() }),
})

export const postApiSpacesSpaceInvitationsInvitationAcceptHandler = defineHandler({
  param: v.object({ space: v.string(), invitation: v.string() }),
  json: AcceptSpaceInvitationRequestSchema,
  response: SpaceMemberSchema,
})

export const postApiSpacesSpaceInvitationsInvitationDeclineHandler = defineHandler({
  param: v.object({ space: v.string(), invitation: v.string() }),
  json: DeclineSpaceInvitationRequestSchema,
})

export const getApiSpacesSpaceMembersHandler = defineHandler({
  param: v.object({ space: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListSpaceMembersResponseSchema,
})

export const getApiSpacesSpaceMembersMemberHandler = defineHandler({
  param: v.object({ space: v.string(), member: v.string() }),
  response: SpaceMemberSchema,
})

export const deleteApiSpacesSpaceMembersMemberHandler = defineHandler({
  param: v.object({ space: v.string(), member: v.string() }),
})

export const patchApiSpacesSpaceMembersMemberHandler = defineHandler({
  param: v.object({ space: v.string(), member: v.string() }),
  query: v.partial(v.object({ updateMask: v.string() })),
  json: SpaceMemberSchema,
  response: SpaceMemberSchema,
})

export const getApiUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
      filter: v.string(),
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListUsersResponseSchema,
})

export const postApiUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestId: v.string(),
    }),
  ),
  json: UserSchema,
  response: UserSchema,
})

export const getApiUsersUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(v.object({ readMask: v.string() })),
  response: UserSchema,
})

export const deleteApiUsersUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const patchApiUsersUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({
      updateMask: v.string(),
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: UserSchema,
  response: UserSchema,
})

export const getApiUsersUserLinkedIdentitiesHandler = defineHandler({
  param: v.object({ user: v.string() }),
  response: ListLinkedIdentitiesResponseSchema,
})

export const postApiUsersUserLinkedIdentitiesHandler = defineHandler({
  param: v.object({ user: v.string() }),
  json: CreateLinkedIdentityRequestSchema,
  response: LinkedIdentitySchema,
})

export const getApiUsersUserLinkedIdentitiesLinkedIdentityHandler = defineHandler({
  param: v.object({ user: v.string(), linkedIdentity: v.string() }),
  response: LinkedIdentitySchema,
})

export const deleteApiUsersUserLinkedIdentitiesLinkedIdentityHandler = defineHandler({
  param: v.object({ user: v.string(), linkedIdentity: v.string() }),
})

export const getApiUsersUserNotificationsHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
      filter: v.string(),
    }),
  ),
  response: ListUserNotificationsResponseSchema,
})

export const deleteApiUsersUserNotificationsNotificationHandler = defineHandler({
  param: v.object({ user: v.string(), notification: v.string() }),
})

export const patchApiUsersUserNotificationsNotificationHandler = defineHandler({
  param: v.object({ user: v.string(), notification: v.string() }),
  query: v.partial(v.object({ updateMask: v.string() })),
  json: UserNotificationSchema,
  response: UserNotificationSchema,
})

export const getApiUsersUserPersonalAccessTokensHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListPersonalAccessTokensResponseSchema,
})

export const postApiUsersUserPersonalAccessTokensHandler = defineHandler({
  param: v.object({ user: v.string() }),
  json: CreatePersonalAccessTokenRequestSchema,
  response: CreatePersonalAccessTokenResponseSchema,
})

export const deleteApiUsersUserPersonalAccessTokensPersonalAccessTokenHandler = defineHandler({
  param: v.object({ user: v.string(), personalAccessToken: v.string() }),
})

export const getApiUsersUserSettingsHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListUserSettingsResponseSchema,
})

export const getApiUsersUserSettingsSettingHandler = defineHandler({
  param: v.object({ user: v.string(), setting: v.string() }),
  response: UserSettingSchema,
})

export const patchApiUsersUserSettingsSettingHandler = defineHandler({
  param: v.object({ user: v.string(), setting: v.string() }),
  query: v.partial(v.object({ updateMask: v.string() })),
  json: UserSettingSchema,
  response: UserSettingSchema,
})

export const getApiUsersUserSpaceInvitationsHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListUserSpaceInvitationsResponseSchema,
})

export const getApiUsersUserStatsHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({
      filter: v.string(),
      state: v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
    }),
  ),
  response: ListUserStatsResponseSchema,
})

export const getApiUsersUserUsageHandler = defineHandler({
  param: v.object({ user: v.string() }),
  response: UserUsageSchema,
})

export const getApiUsersUserViewsHandler = defineHandler({
  param: v.object({ user: v.string() }),
  response: ListMemoViewsResponseSchema,
})

export const postApiUsersUserViewsHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: MemoViewSchema,
  response: MemoViewSchema,
})

export const getApiUsersUserViewsViewHandler = defineHandler({
  param: v.object({ user: v.string(), view: v.string() }),
  response: MemoViewSchema,
})

export const deleteApiUsersUserViewsViewHandler = defineHandler({
  param: v.object({ user: v.string(), view: v.string() }),
})

export const patchApiUsersUserViewsViewHandler = defineHandler({
  param: v.object({ user: v.string(), view: v.string() }),
  query: v.partial(v.object({ updateMask: v.string() })),
  json: MemoViewSchema,
  response: MemoViewSchema,
})

export const postApiUsersUserViewsReorderHandler = defineHandler({
  param: v.object({ user: v.string() }),
  json: ReorderMemoViewsRequestSchema,
  response: ReorderMemoViewsResponseSchema,
})

export const getApiUsersUserWebhooksHandler = defineHandler({
  param: v.object({ user: v.string() }),
  response: ListUserWebhooksResponseSchema,
})

export const postApiUsersUserWebhooksHandler = defineHandler({
  param: v.object({ user: v.string() }),
  json: UserWebhookSchema,
  response: UserWebhookSchema,
})

export const deleteApiUsersUserWebhooksWebhookHandler = defineHandler({
  param: v.object({ user: v.string(), webhook: v.string() }),
})

export const patchApiUsersUserWebhooksWebhookHandler = defineHandler({
  param: v.object({ user: v.string(), webhook: v.string() }),
  query: v.partial(v.object({ updateMask: v.string() })),
  json: UserWebhookSchema,
  response: UserWebhookSchema,
})

export const getApiUsersUserWebhooksWebhookGetSigningSecretHandler = defineHandler({
  param: v.object({ user: v.string(), webhook: v.string() }),
  response: GetUserWebhookSigningSecretResponseSchema,
})

export const getApiUsersUserGetStatsHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(v.object({ filter: v.string() })),
  response: UserStatsSchema,
})

export const postApiUsersUserImportMemosHandler = defineHandler({
  param: v.object({ user: v.string() }),
  json: ImportMemosRequestSchema,
  response: ImportMemosResponseSchema,
})

export const postApiUsersBatchGetHandler = defineHandler({
  json: BatchGetUsersRequestSchema,
  response: BatchGetUsersResponseSchema,
})
