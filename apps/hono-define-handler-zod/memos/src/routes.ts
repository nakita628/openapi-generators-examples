import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AICapabilitySchema = z
  .object({
    kind: z
      .enum(['AI_CAPABILITY_KIND_UNSPECIFIED', 'TEXT_GENERATION', 'TRANSCRIPTION', 'EMBEDDING'])
      .meta({ description: 'The capability.' })
      .exactOptional(),
    suggestedModel: z
      .string()
      .meta({
        description:
          'A model that serves the capability well. Empty when there is no single good default.',
      })
      .exactOptional(),
  })
  .meta({ description: 'AICapability is one capability an AI provider type can serve.' })

export type AICapability = z.infer<typeof AICapabilitySchema>

export const AIProviderTypeInfoSchema = z
  .object({
    type: z
      .enum([
        'AI_PROVIDER_TYPE_UNSPECIFIED',
        'OPENAI',
        'GEMINI',
        'ANTHROPIC',
        'DEEPSEEK',
        'OPENROUTER',
        'OLLAMA',
        'OPENAI_COMPATIBLE',
        'ANTHROPIC_COMPATIBLE',
      ])
      .meta({ description: 'The type described.' })
      .exactOptional(),
    defaultEndpoint: z
      .string()
      .meta({
        description:
          'The endpoint used when a provider leaves its endpoint empty. Empty when the type requires an endpoint.',
      })
      .exactOptional(),
    apiKeyRequired: z
      .boolean()
      .meta({ description: 'Whether a provider of this type needs an API key.' })
      .exactOptional(),
    apiKeyUrl: z
      .string()
      .meta({
        description:
          'Where to create an API key for this type. Empty when there is no single place.',
      })
      .exactOptional(),
    local: z
      .boolean()
      .meta({
        description:
          "Whether the service usually runs on the administrator's own machine or network rather than in the cloud.",
      })
      .exactOptional(),
    capabilities: z
      .array(AICapabilitySchema)
      .meta({ description: 'The capabilities a provider of this type can serve.' })
      .exactOptional(),
  })
  .meta({ description: 'AIProviderTypeInfo describes one AI provider type.' })

export type AIProviderTypeInfo = z.infer<typeof AIProviderTypeInfoSchema>

export const AcceptSpaceInvitationRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
      }),
  })
  .meta({ description: 'Request message for SpaceService.AcceptSpaceInvitation.' })

export type AcceptSpaceInvitationRequest = z.infer<typeof AcceptSpaceInvitationRequestSchema>

export const MotionMediaSchema = z
  .object({
    family: z
      .enum(['MOTION_MEDIA_FAMILY_UNSPECIFIED', 'APPLE_LIVE_PHOTO', 'ANDROID_MOTION_PHOTO'])
      .meta({ description: 'The motion photo format.' })
      .exactOptional(),
    role: z
      .enum(['MOTION_MEDIA_ROLE_UNSPECIFIED', 'STILL', 'VIDEO', 'CONTAINER'])
      .meta({ description: 'The part this attachment plays in the motion photo.' })
      .exactOptional(),
    groupId: z
      .string()
      .meta({
        description:
          "Groups the attachments that belong to one motion photo. Required for client-supplied Apple Live Photo metadata;\n for an Android motion photo it is the attachment's own ID.",
      })
      .exactOptional(),
    presentationTimestampUs: z
      .string()
      .meta({
        description: 'Presentation timestamp of the still frame within the video, in microseconds.',
      })
      .exactOptional(),
    hasEmbeddedVideo: z
      .boolean()
      .meta({
        description:
          'Whether the file embeds the motion video, as in an Android motion photo container.',
      })
      .exactOptional(),
  })
  .meta({ description: 'MotionMedia links the parts of a motion photo.' })

export type MotionMedia = z.infer<typeof MotionMediaSchema>

export const MediaCaptureTimeSchema = z
  .object({
    localDateTime: z
      .string()
      .meta({
        description:
          'Local date and time without a time zone, formatted as YYYY-MM-DDTHH:mm:ss[.fraction].',
      })
      .exactOptional(),
    utcOffset: z
      .string()
      .meta({ description: 'UTC offset formatted as Z or +/-HH:MM.' })
      .exactOptional(),
  })
  .meta({ description: 'MediaCaptureTime is the local time at which media was captured.' })

export type MediaCaptureTime = z.infer<typeof MediaCaptureTimeSchema>

export const MediaLocationSchema = z
  .object({
    latitude: z
      .number()
      .meta({ description: 'WGS84 latitude in decimal degrees. Must be provided with longitude.' })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'WGS84 longitude in decimal degrees. Must be provided with latitude.' })
      .exactOptional(),
    altitudeMeters: z
      .number()
      .meta({ description: 'Signed altitude in meters relative to sea level.' })
      .exactOptional(),
  })
  .meta({ description: 'MediaLocation is the geographic location at which media was captured.' })

export type MediaLocation = z.infer<typeof MediaLocationSchema>

export const PhotoMetadataSchema = z
  .object({
    captureTime: MediaCaptureTimeSchema.meta({
      description: 'Capture time as recorded by the source media.',
    }).exactOptional(),
    location: MediaLocationSchema.meta({
      description: 'Geographic location recorded by the source media.',
    }).exactOptional(),
    sourceExifOrientation: z
      .int32()
      .meta({
        description:
          'EXIF orientation value from 1 through 8 as recorded by the source file.\n This value is informational and must not be reapplied to the stored attachment;\n width and height already describe its display-oriented dimensions.',
      })
      .exactOptional(),
    cameraMake: z.string().meta({ description: 'The camera manufacturer.' }).exactOptional(),
    cameraModel: z.string().meta({ description: 'The camera model.' }).exactOptional(),
    lensModel: z.string().meta({ description: 'The lens model.' }).exactOptional(),
    fNumber: z.number().meta({ description: 'The aperture f-number.' }).exactOptional(),
    exposureTimeSeconds: z
      .number()
      .meta({ description: 'The exposure time in seconds.' })
      .exactOptional(),
    iso: z.int32().meta({ description: 'The ISO sensitivity.' }).exactOptional(),
    focalLengthMm: z
      .number()
      .meta({ description: 'The focal length in millimeters.' })
      .exactOptional(),
  })
  .meta({ description: 'PhotoMetadata is metadata recorded by the source of a photo.' })

export type PhotoMetadata = z.infer<typeof PhotoMetadataSchema>

export const VideoMetadataSchema = z
  .object({
    durationSeconds: z
      .number()
      .meta({ description: 'The duration of the video in seconds.' })
      .exactOptional(),
  })
  .meta({ description: 'VideoMetadata is metadata recorded by the source of a video.' })

export type VideoMetadata = z.infer<typeof VideoMetadataSchema>

export const MediaMetadataSchema = z
  .object({
    width: z
      .int32()
      .meta({ description: 'Display-oriented width in pixels. Must be provided with height.' })
      .exactOptional(),
    height: z
      .int32()
      .meta({ description: 'Display-oriented height in pixels. Must be provided with width.' })
      .exactOptional(),
    photo: PhotoMetadataSchema.meta({
      description: 'Photo metadata, for image attachments.',
    }).exactOptional(),
    video: VideoMetadataSchema.meta({
      description: 'Video metadata, for video attachments.',
    }).exactOptional(),
  })
  .meta({
    description:
      'MediaMetadata contains normalized metadata explicitly supplied by a client.\n The service validates and stores this data but does not extract it from the media file.',
  })

export type MediaMetadata = z.infer<typeof MediaMetadataSchema>

export const AttachmentSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
      })
      .exactOptional(),
    creator: z
      .string()
      .meta({
        description:
          'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
        readOnly: true,
      })
      .exactOptional(),
    filename: z.string().meta({ description: 'Required. The filename of the attachment.' }),
    type: z
      .string()
      .meta({
        description:
          'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
      }),
    content: z
      .string()
      .meta({ description: 'Input only. The content of the attachment.', writeOnly: true })
      .exactOptional(),
    externalLink: z
      .string()
      .meta({
        description:
          'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
      })
      .exactOptional(),
    motionMedia: MotionMediaSchema.meta({
      description:
        'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
    }).exactOptional(),
    mediaMetadata: MediaMetadataSchema.meta({
      description:
        'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
    }).exactOptional(),
    memo: z
      .string()
      .meta({
        description:
          'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
      })
      .exactOptional(),
    size: z
      .string()
      .meta({
        description: 'Output only. The size of the stored content in bytes.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. The creation time.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Attachment is a file uploaded by a user, optionally linked to a memo.' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const BatchDeleteAttachmentsRequestSchema = z
  .object({
    names: z
      .array(z.string())
      .meta({
        description:
          'Required. The names of the attachments to delete, at most 100. Duplicate names are ignored.\n Format: attachments/{attachment}',
      }),
  })
  .meta({ description: 'Request message for AttachmentService.BatchDeleteAttachments.' })

export type BatchDeleteAttachmentsRequest = z.infer<typeof BatchDeleteAttachmentsRequestSchema>

export const BatchGetInstanceSettingsRequestSchema = z
  .object({
    names: z
      .array(z.string())
      .meta({
        description:
          'Required. The resource names of the instance settings. At most 100.\n Format: instance/settings/{setting}',
      }),
  })
  .meta({ description: 'Request message for InstanceService.BatchGetInstanceSettings.' })

export type BatchGetInstanceSettingsRequest = z.infer<typeof BatchGetInstanceSettingsRequestSchema>

export const GeneralSettingCustomProfileSchema = z
  .object({
    title: z.string().meta({ description: 'The instance title.' }).exactOptional(),
    description: z.string().meta({ description: 'The instance description.' }).exactOptional(),
    logoUrl: z.string().meta({ description: 'The URL of the instance logo.' }).exactOptional(),
  })
  .meta({ description: 'CustomProfile is the instance branding.' })

export type GeneralSettingCustomProfile = z.infer<typeof GeneralSettingCustomProfileSchema>

export const InstanceSettingGeneralSettingSchema = z
  .object({
    customProfile: GeneralSettingCustomProfileSchema.meta({
      description: 'Branding shown in the web app.',
    }).exactOptional(),
    disallowUserRegistration: z
      .boolean()
      .meta({ description: 'Whether user self-registration is disabled.' })
      .exactOptional(),
    disallowPasswordAuth: z
      .boolean()
      .meta({ description: 'Whether password authentication is disabled.' })
      .exactOptional(),
    disallowChangeUsername: z
      .boolean()
      .meta({ description: 'Whether users are prevented from changing their username.' })
      .exactOptional(),
    disallowChangeNickname: z
      .boolean()
      .meta({ description: 'Whether users are prevented from changing their nickname.' })
      .exactOptional(),
    weekStartDayOffset: z
      .int32()
      .meta({
        description:
          'The first day of the week as an offset from Sunday.\n 0: Sunday, 1: Monday, 2: Tuesday, 3: Wednesday, 4: Thursday, 5: Friday, 6: Saturday.\n Default is Sunday.',
      })
      .exactOptional(),
    additionalStyle: z
      .string()
      .meta({ description: 'Custom CSS injected into the web app.' })
      .exactOptional(),
    additionalScript: z
      .string()
      .meta({ description: 'Custom JavaScript injected into the web app.' })
      .exactOptional(),
  })
  .meta({ description: 'GeneralSetting is the general instance configuration.' })

export type InstanceSettingGeneralSetting = z.infer<typeof InstanceSettingGeneralSettingSchema>

export const StorageS3ConfigSchema = z
  .object({
    endpoint: z.string().meta({ description: 'The S3 endpoint URL.' }).exactOptional(),
    region: z.string().meta({ description: 'The S3 region.' }).exactOptional(),
    bucket: z.string().meta({ description: 'The S3 bucket.' }).exactOptional(),
    accessKeyId: z.string().meta({ description: 'The S3 access key ID.' }).exactOptional(),
    accessKeySecret: z
      .string()
      .meta({
        description:
          'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
        writeOnly: true,
      })
      .exactOptional(),
    usePathStyle: z
      .boolean()
      .meta({
        description: 'Whether to use path-style addressing instead of virtual-hosted-style.',
      })
      .exactOptional(),
    insecureSkipTlsVerify: z
      .boolean()
      .meta({
        description:
          'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'S3Config is the configuration of an S3-compatible object store.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
  })

export type StorageS3Config = z.infer<typeof StorageS3ConfigSchema>

export const InstanceSettingStorageSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The stable identifier referenced by attachments.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The human-readable storage name.' }).exactOptional(),
    type: z
      .enum(['STORAGE_TYPE_UNSPECIFIED', 'DATABASE', 'LOCAL', 'S3'])
      .meta({ description: 'The storage backend.' })
      .exactOptional(),
    s3Config: StorageS3ConfigSchema.meta({
      description: 'The configuration of an S3 storage.',
    }).exactOptional(),
  })
  .meta({ description: 'Storage is a configured attachment storage instance.' })

export type InstanceSettingStorage = z.infer<typeof InstanceSettingStorageSchema>

export const StorageSettingS3ConfigSchema = z
  .object({
    endpoint: z.string().meta({ description: 'The S3 endpoint URL.' }).exactOptional(),
    region: z.string().meta({ description: 'The S3 region.' }).exactOptional(),
    bucket: z.string().meta({ description: 'The S3 bucket.' }).exactOptional(),
    accessKeyId: z.string().meta({ description: 'The S3 access key ID.' }).exactOptional(),
    accessKeySecret: z
      .string()
      .meta({
        description:
          'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
        writeOnly: true,
      })
      .exactOptional(),
    usePathStyle: z
      .boolean()
      .meta({
        description: 'Whether to use path-style addressing instead of virtual-hosted-style.',
      })
      .exactOptional(),
    insecureSkipTlsVerify: z
      .boolean()
      .meta({
        description:
          'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'S3Config is the legacy S3 configuration, retained for compatibility with existing clients.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
  })

export type StorageSettingS3Config = z.infer<typeof StorageSettingS3ConfigSchema>

export const InstanceSettingStorageSettingSchema = z
  .object({
    storages: z
      .array(InstanceSettingStorageSchema)
      .meta({
        description:
          'Configured storage instances, including inactive instances still referenced by attachments.',
      })
      .exactOptional(),
    defaultStorageId: z
      .string()
      .meta({ description: 'The ID of the storage used for new attachments.' })
      .exactOptional(),
    filepathTemplate: z
      .string()
      .meta({
        description:
          'The template of attachment file paths.\n Default is assets/{timestamp}_{uuid}_{filename}.',
      })
      .exactOptional(),
    storageType: z
      .enum(['STORAGE_TYPE_UNSPECIFIED', 'DATABASE', 'LOCAL', 'S3'])
      .meta({ description: 'Legacy compatibility field. New clients use default_storage_id.' })
      .exactOptional(),
    s3Config: StorageSettingS3ConfigSchema.meta({
      description: 'Legacy compatibility field. New clients use storages.',
    }).exactOptional(),
  })
  .meta({ description: 'StorageSetting is the attachment storage configuration.' })

export type InstanceSettingStorageSetting = z.infer<typeof InstanceSettingStorageSettingSchema>

export const ColorSchema = z
  .object({
    red: z
      .float32()
      .meta({ description: 'The amount of red in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    green: z
      .float32()
      .meta({ description: 'The amount of green in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    blue: z
      .float32()
      .meta({ description: 'The amount of blue in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    alpha: z
      .float32()
      .meta({
        description:
          'The fraction of this color that should be applied to the pixel. That is,\n the final pixel color is defined by the equation:\n\n   `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)`\n\n This means that a value of 1.0 corresponds to a solid color, whereas\n a value of 0.0 corresponds to a completely transparent color. This\n uses a wrapper message rather than a simple float scalar so that it is\n possible to distinguish between a default value and the value being unset.\n If omitted, this color object is rendered as a solid color\n (as if the alpha value had been explicitly given a value of 1.0).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a color in the RGBA color space. This representation is designed\n for simplicity of conversion to/from color representations in various\n languages over compactness. For example, the fields of this representation\n can be trivially provided to the constructor of `java.awt.Color` in Java; it\n can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha`\n method in iOS; and, with just a little work, it can be easily formatted into\n a CSS `rgba()` string in JavaScript.\n\n This reference page doesn't carry information about the absolute color\n space\n that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB,\n DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color\n space.\n\n When color equality needs to be decided, implementations, unless\n documented otherwise, treat two colors as equal if all their red,\n green, blue, and alpha values each differ by at most 1e-5.\n\n Example (Java):\n\n      import com.google.type.Color;\n\n      // ...\n      public static java.awt.Color fromProto(Color protocolor) {\n        float alpha = protocolor.hasAlpha()\n            ? protocolor.getAlpha().getValue()\n            : 1.0;\n\n        return new java.awt.Color(\n            protocolor.getRed(),\n            protocolor.getGreen(),\n            protocolor.getBlue(),\n            alpha);\n      }\n\n      public static Color toProto(java.awt.Color color) {\n        float red = (float) color.getRed();\n        float green = (float) color.getGreen();\n        float blue = (float) color.getBlue();\n        float denominator = 255.0;\n        Color.Builder resultBuilder =\n            Color\n                .newBuilder()\n                .setRed(red / denominator)\n                .setGreen(green / denominator)\n                .setBlue(blue / denominator);\n        int alpha = color.getAlpha();\n        if (alpha != 255) {\n          result.setAlpha(\n              FloatValue\n                  .newBuilder()\n                  .setValue(((float) alpha) / denominator)\n                  .build());\n        }\n        return resultBuilder.build();\n      }\n      // ...\n\n Example (iOS / Obj-C):\n\n      // ...\n      static UIColor* fromProto(Color* protocolor) {\n         float red = [protocolor red];\n         float green = [protocolor green];\n         float blue = [protocolor blue];\n         FloatValue* alpha_wrapper = [protocolor alpha];\n         float alpha = 1.0;\n         if (alpha_wrapper != nil) {\n           alpha = [alpha_wrapper value];\n         }\n         return [UIColor colorWithRed:red green:green blue:blue alpha:alpha];\n      }\n\n      static Color* toProto(UIColor* color) {\n          CGFloat red, green, blue, alpha;\n          if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) {\n            return nil;\n          }\n          Color* result = [[Color alloc] init];\n          [result setRed:red];\n          [result setGreen:green];\n          [result setBlue:blue];\n          if (alpha <= 0.9999) {\n            [result setAlpha:floatWrapperWithValue(alpha)];\n          }\n          [result autorelease];\n          return result;\n     }\n     // ...\n\n  Example (JavaScript):\n\n     // ...\n\n     var protoToCssColor = function(rgb_color) {\n        var redFrac = rgb_color.red || 0.0;\n        var greenFrac = rgb_color.green || 0.0;\n        var blueFrac = rgb_color.blue || 0.0;\n        var red = Math.floor(redFrac * 255);\n        var green = Math.floor(greenFrac * 255);\n        var blue = Math.floor(blueFrac * 255);\n\n        if (!('alpha' in rgb_color)) {\n           return rgbToCssColor(red, green, blue);\n        }\n\n        var alphaFrac = rgb_color.alpha.value || 0.0;\n        var rgbParams = [red, green, blue].join(',');\n        return ['rgba(', rgbParams, ',', alphaFrac, ')'].join('');\n     };\n\n     var rgbToCssColor = function(red, green, blue) {\n       var rgbNumber = new Number((red << 16) | (green << 8) | blue);\n       var hexString = rgbNumber.toString(16);\n       var missingZeros = 6 - hexString.length;\n       var resultBuilder = ['#'];\n       for (var i = 0; i < missingZeros; i++) {\n          resultBuilder.push('0');\n       }\n       resultBuilder.push(hexString);\n       return resultBuilder.join('');\n     };\n\n     // ...",
  })

export type Color = z.infer<typeof ColorSchema>

export const InstanceSettingTagMetadataSchema = z
  .object({
    backgroundColor: ColorSchema.meta({
      description:
        'The background color of the tag label. When unset, the default tag color is used.',
    }).exactOptional(),
    blurContent: z
      .boolean()
      .meta({ description: 'Whether memos with this tag have their content blurred.' })
      .exactOptional(),
  })
  .meta({ description: 'TagMetadata is the display metadata for a tag.' })

export type InstanceSettingTagMetadata = z.infer<typeof InstanceSettingTagMetadataSchema>

export const InstanceSettingTagsSettingSchema = z
  .object({
    tags: z
      .record(z.string(), InstanceSettingTagMetadataSchema)
      .meta({
        description:
          'Map of tag name pattern to tag metadata.\n Each key is treated as an anchored regular expression (^pattern$), so a single entry like "project/.*" matches\n all tags under that prefix. Exact tag names are also valid.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'TagsSetting is the instance-wide tag metadata configuration.\n Active tag metadata is stored in per-user tag settings. This message remains for backward compatibility with\n existing clients and migrations.',
  })

export type InstanceSettingTagsSetting = z.infer<typeof InstanceSettingTagsSettingSchema>

export const NotificationSettingEmailSettingSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether email notifications are enabled.' })
      .exactOptional(),
    smtpHost: z.string().meta({ description: 'The SMTP server host.' }).exactOptional(),
    smtpPort: z.int32().meta({ description: 'The SMTP server port.' }).exactOptional(),
    smtpUsername: z.string().meta({ description: 'The SMTP username.' }).exactOptional(),
    smtpPassword: z
      .string()
      .meta({
        description:
          'Input only. The SMTP password. Never returned. An empty value keeps the stored password, unless the host,\n port, username or encryption settings change.',
        writeOnly: true,
      })
      .exactOptional(),
    useTls: z.boolean().meta({ description: 'Whether to use STARTTLS.' }).exactOptional(),
    useSsl: z.boolean().meta({ description: 'Whether to use implicit SSL/TLS.' }).exactOptional(),
    fromEmail: z.string().meta({ description: 'The sender email address.' }).exactOptional(),
    fromName: z.string().meta({ description: 'The sender display name.' }).exactOptional(),
    replyTo: z.string().meta({ description: 'The Reply-To email address.' }).exactOptional(),
  })
  .meta({ description: 'EmailSetting is the SMTP configuration for notification emails.' })

export type NotificationSettingEmailSetting = z.infer<typeof NotificationSettingEmailSettingSchema>

export const InstanceSettingNotificationSettingSchema = z
  .object({
    email: NotificationSettingEmailSettingSchema.meta({
      description: 'The email delivery configuration.',
    }).exactOptional(),
  })
  .meta({ description: 'NotificationSetting is the notification transport configuration.' })

export type InstanceSettingNotificationSetting = z.infer<
  typeof InstanceSettingNotificationSettingSchema
>

export const InstanceSettingAIProviderConfigSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The provider ID, unique within the setting. Generated when empty.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Required. The display title.' }),
    type: z
      .enum([
        'AI_PROVIDER_TYPE_UNSPECIFIED',
        'OPENAI',
        'GEMINI',
        'ANTHROPIC',
        'DEEPSEEK',
        'OPENROUTER',
        'OLLAMA',
        'OPENAI_COMPATIBLE',
        'ANTHROPIC_COMPATIBLE',
      ])
      .meta({ description: 'Required. The service the provider connects to.' }),
    endpoint: z
      .string()
      .meta({
        description:
          "The base URL of the provider API. Empty selects the type's default endpoint; a value equal to the default is\n stored as empty. Required for the *_COMPATIBLE types.\n\n An address without a path takes the path of the type's default endpoint, so http://host:11434 is stored as\n http://host:11434/v1 for OLLAMA. A trailing /v1 is dropped for the Anthropic types, whose API adds it.\n An endpoint with a query or fragment is refused.",
      })
      .exactOptional(),
    apiKey: z
      .string()
      .meta({
        description:
          'Input only. The API key. Never returned. Required unless the type marks it optional. An empty value keeps the\n stored key while type and endpoint are unchanged; changing either requires the key again, so that it is never\n sent to a different service.',
        writeOnly: true,
      })
      .exactOptional(),
    apiKeySet: z
      .boolean()
      .meta({ description: 'Output only. Whether an API key is stored.', readOnly: true })
      .exactOptional(),
    apiKeyHint: z
      .string()
      .meta({ description: 'Output only. A masked hint of the stored API key.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'AIProviderConfig is one connection to an AI provider.' })

export type InstanceSettingAIProviderConfig = z.infer<typeof InstanceSettingAIProviderConfigSchema>

export const InstanceSettingTranscriptionConfigSchema = z
  .object({
    providerId: z
      .string()
      .meta({ description: 'Required. The ID of an entry in AISetting.providers.' }),
    model: z.string().meta({ description: "Required. The provider's model identifier." }),
    language: z
      .string()
      .meta({
        description:
          'The ISO 639-1 language hint sent to the provider. Empty lets the provider detect the language.',
      })
      .exactOptional(),
    prompt: z
      .string()
      .meta({ description: 'A spelling and vocabulary hint sent to the provider.' })
      .exactOptional(),
  })
  .meta({ description: 'TranscriptionConfig selects the provider and model for speech to text.' })

export type InstanceSettingTranscriptionConfig = z.infer<
  typeof InstanceSettingTranscriptionConfigSchema
>

export const InstanceSettingTextGenerationConfigSchema = z
  .object({
    providerId: z
      .string()
      .meta({ description: 'Required. The ID of an entry in AISetting.providers.' }),
    model: z.string().meta({ description: "Required. The provider's model identifier." }),
  })
  .meta({ description: 'TextGenerationConfig selects the provider and model for text generation.' })

export type InstanceSettingTextGenerationConfig = z.infer<
  typeof InstanceSettingTextGenerationConfigSchema
>

export const InstanceSettingEmbeddingConfigSchema = z
  .object({
    providerId: z
      .string()
      .meta({ description: 'Required. The ID of an entry in AISetting.providers.' }),
    model: z.string().meta({ description: "Required. The provider's model identifier." }),
  })
  .meta({ description: 'EmbeddingConfig selects the provider and model for text embedding.' })

export type InstanceSettingEmbeddingConfig = z.infer<typeof InstanceSettingEmbeddingConfigSchema>

export const InstanceSettingAISettingSchema = z
  .object({
    providers: z
      .array(InstanceSettingAIProviderConfigSchema)
      .meta({ description: 'The provider connections the capabilities below can use.' })
      .exactOptional(),
    transcription: InstanceSettingTranscriptionConfigSchema.meta({
      description:
        'The speech-to-text capability, used by AIService.Transcribe. Unset turns it off.',
    }).exactOptional(),
    textGeneration: InstanceSettingTextGenerationConfigSchema.meta({
      description:
        'The text generation capability, used by AIService.SuggestTags. Unset turns it off.',
    }).exactOptional(),
    embedding: InstanceSettingEmbeddingConfigSchema.meta({
      description:
        'The text embedding capability, used by MemoService.SemanticSearchMemos. Unset turns it off and deletes\n the stored embeddings; setting it indexes every memo in the background.',
    }).exactOptional(),
  })
  .meta({
    description:
      "AISetting is the instance's AI configuration: the provider connections, and the provider and model that\n serve each capability. Admin only. The setting is read and replaced whole.",
  })

export type InstanceSettingAISetting = z.infer<typeof InstanceSettingAISettingSchema>

export const InstanceSettingAccessSettingSchema = z
  .object({
    accessMode: z
      .enum([
        'INSTANCE_ACCESS_MODE_UNSPECIFIED',
        'INSTANCE_ACCESS_MODE_PRIVATE',
        'INSTANCE_ACCESS_MODE_PUBLIC',
      ])
      .meta({
        description:
          'Whether unauthenticated users may access instance content. Must be PRIVATE or PUBLIC on update.',
      })
      .exactOptional(),
  })
  .meta({ description: 'AccessSetting is the instance access policy.' })

export type InstanceSettingAccessSetting = z.infer<typeof InstanceSettingAccessSettingSchema>

export const UsageLimitsSettingUsageLimitSchema = z
  .object({
    users: z
      .array(z.string())
      .meta({
        description:
          'The users the entry applies to. Not repeated within an entry.\n Format: users/{user}',
      })
      .exactOptional(),
    allUsers: z
      .boolean()
      .meta({
        description:
          'Whether the entry applies to every user. Exactly one entry has it, and\n it is the last entry. An entry has users or all_users, never both.',
      })
      .exactOptional(),
    memoCount: z
      .string()
      .meta({
        description:
          'The number of memos the user may have created, comments and archived\n memos included.',
      })
      .exactOptional(),
    memoContentBytes: z
      .string()
      .meta({ description: "The UTF-8 size in bytes of one memo's content." })
      .exactOptional(),
    storageBytes: z
      .string()
      .meta({
        description:
          "The total size in bytes of the user's uploads. External links do not\n count.",
      })
      .exactOptional(),
    uploadBytes: z
      .string()
      .meta({ description: 'The size in bytes of one uploaded file.' })
      .exactOptional(),
  })
  .meta({
    description:
      'UsageLimit is one entry: who it applies to and the limit for each\n metric. An unset limit is unlimited, as is 0.',
  })

export type UsageLimitsSettingUsageLimit = z.infer<typeof UsageLimitsSettingUsageLimitSchema>

export const InstanceSettingUsageLimitsSettingSchema = z
  .object({
    limits: z
      .array(UsageLimitsSettingUsageLimitSchema)
      .meta({
        description:
          'The entries, in the order they are checked. At most 100, naming at most\n 1,000 users in all.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "UsageLimitsSetting is an ordered list of limit sets. The first entry that\n names a user is that user's limit set, whole. The last entry has all_users\n set and is the default. The setting is read and replaced whole. Admins\n are limited like everyone else.",
  })

export type InstanceSettingUsageLimitsSetting = z.infer<
  typeof InstanceSettingUsageLimitsSettingSchema
>

export const InstanceSettingSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the instance setting. {setting} is a Key value, such as GENERAL.\n Format: instance/settings/{setting}',
      })
      .exactOptional(),
    generalSetting: InstanceSettingGeneralSettingSchema.meta({
      description: 'The value of the GENERAL setting.',
    }).exactOptional(),
    storageSetting: InstanceSettingStorageSettingSchema.meta({
      description: 'The value of the STORAGE setting.',
    }).exactOptional(),
    tagsSetting: InstanceSettingTagsSettingSchema.meta({
      description: 'The value of the TAGS setting.',
    }).exactOptional(),
    notificationSetting: InstanceSettingNotificationSettingSchema.meta({
      description: 'The value of the NOTIFICATION setting.',
    }).exactOptional(),
    aiSetting: InstanceSettingAISettingSchema.meta({
      description: 'The value of the AI setting.',
    }).exactOptional(),
    accessSetting: InstanceSettingAccessSettingSchema.meta({
      description: 'The value of the ACCESS setting.',
    }).exactOptional(),
    usageLimitsSetting: InstanceSettingUsageLimitsSettingSchema.meta({
      description: 'The value of the USAGE_LIMITS setting.',
    }).exactOptional(),
  })
  .meta({
    description: 'InstanceSetting is one group of instance-wide settings, selected by its key.',
  })

export type InstanceSetting = z.infer<typeof InstanceSettingSchema>

export const BatchGetInstanceSettingsResponseSchema = z
  .object({
    instanceSettings: z
      .array(InstanceSettingSchema)
      .meta({ description: 'The instance settings, in the same order as the requested names.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for InstanceService.BatchGetInstanceSettings.' })

export type BatchGetInstanceSettingsResponse = z.infer<
  typeof BatchGetInstanceSettingsResponseSchema
>

export const BatchGetLinkMetadataRequestSchema = z
  .object({
    urls: z.array(z.string()).meta({ description: 'Required. The link URLs. At most 10.' }),
  })
  .meta({ description: 'Request message for MemoService.BatchGetLinkMetadata.' })

export type BatchGetLinkMetadataRequest = z.infer<typeof BatchGetLinkMetadataRequestSchema>

export const LinkMetadataSchema = z
  .object({
    url: z.string().meta({ description: 'The link URL as given in the request.' }).exactOptional(),
    title: z.string().meta({ description: 'The page title.' }).exactOptional(),
    description: z.string().meta({ description: 'The page description.' }).exactOptional(),
    image: z.string().meta({ description: 'The preview image URL.' }).exactOptional(),
  })
  .meta({ description: 'LinkMetadata is the preview metadata of a web link.' })

export type LinkMetadata = z.infer<typeof LinkMetadataSchema>

export const BatchGetLinkMetadataResponseSchema = z
  .object({
    linkMetadata: z
      .array(LinkMetadataSchema)
      .meta({ description: 'The link metadata, in the same order as the requested URLs.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for MemoService.BatchGetLinkMetadata.' })

export type BatchGetLinkMetadataResponse = z.infer<typeof BatchGetLinkMetadataResponseSchema>

export const BatchGetUsersRequestSchema = z
  .object({
    names: z
      .array(z.string())
      .meta({
        description:
          'Required. The resource names of the users to get. Empty and duplicate\n entries are ignored. At most 100 non-empty names are allowed.\n Format: users/{user}',
      }),
  })
  .meta({ description: 'Request message for UserService.BatchGetUsers.' })

export type BatchGetUsersRequest = z.infer<typeof BatchGetUsersRequestSchema>

export const UserSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
      })
      .exactOptional(),
    username: z.string().meta({ description: 'Required. The unique username, used to sign in.' }),
    displayName: z
      .string()
      .meta({ description: 'Optional. The display name of the user.' })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
      })
      .exactOptional(),
    avatarUrl: z
      .string()
      .meta({
        description:
          'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. The description of the user.' })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description: 'Input only. The password of the user. Never returned.',
        writeOnly: true,
      })
      .exactOptional(),
    role: z
      .enum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'])
      .meta({ description: 'Required. The role of the user. Only admins can change it.' }),
    state: z
      .enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])
      .meta({ description: 'Required. The state of the user. Only admins can change it.' }),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. The creation timestamp.', readOnly: true })
      .exactOptional(),
    updateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. The last update timestamp.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'User is an account on the instance.' })

export type User = z.infer<typeof UserSchema>

export const BatchGetUsersResponseSchema = z
  .object({
    users: z
      .array(UserSchema)
      .meta({ description: 'The active users that match the requested names.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UserService.BatchGetUsers.' })

export type BatchGetUsersResponse = z.infer<typeof BatchGetUsersResponseSchema>

export const ConfigurationStatusManagedResourceSchema = z
  .object({
    resource: z
      .string()
      .meta({
        description:
          'The resource name.\n Format: identity-providers/{idp}, instance/settings/{setting}, or users/{user}',
      })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'The configuration file that declares the resource.' })
      .exactOptional(),
    managedFields: z
      .array(z.string())
      .meta({
        description:
          'The field paths, in JSON names, the configuration manages; "*" means the whole resource.',
      })
      .exactOptional(),
    ignoredFields: z
      .array(z.string())
      .meta({
        description:
          'The managed field paths the configuration does not write after creation, so the API accepts edits to them.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ManagedResource is one resource the configuration manages.' })

export type ConfigurationStatusManagedResource = z.infer<
  typeof ConfigurationStatusManagedResourceSchema
>

export const ConfigurationStatusSchema = z
  .object({
    serial: z
      .string()
      .meta({
        description: 'The state record serial; zero before any apply has changed something.',
      })
      .exactOptional(),
    configDigest: z
      .string()
      .meta({
        description:
          'Identifies the applied configuration, with sensitive values masked before hashing.',
      })
      .exactOptional(),
    appliedBy: z
      .string()
      .meta({ description: 'The apply path ("cli" or "startup") and the host of the last apply.' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The Memos version of the last apply.' })
      .exactOptional(),
    managedResources: z
      .array(ConfigurationStatusManagedResourceSchema)
      .meta({ description: 'The resources the configuration manages.' })
      .exactOptional(),
    applyTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the last apply that changed something ran.' })
      .exactOptional(),
  })
  .meta({
    description: 'ConfigurationStatus is what declarative configuration manages on the instance.',
  })

export type ConfigurationStatus = z.infer<typeof ConfigurationStatusSchema>

export const CreateLinkedIdentityRequestSchema = z
  .object({
    parent: z
      .string()
      .meta({
        description:
          'Required. The user who owns the linked identity. Must be the caller.\n Format: users/{user}',
      }),
    identityProvider: z
      .string()
      .meta({
        description: 'Required. The identity provider to link.\n Format: identity-providers/{idp}',
      }),
    code: z
      .string()
      .meta({ description: 'Required. The authorization code from the identity provider.' }),
    redirectUri: z
      .string()
      .meta({
        description:
          "Required. The redirect URI used in the OAuth flow.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
      }),
    codeVerifier: z
      .string()
      .meta({ description: 'Optional. The PKCE code verifier used in the OAuth flow.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for UserService.CreateLinkedIdentity.' })

export type CreateLinkedIdentityRequest = z.infer<typeof CreateLinkedIdentityRequestSchema>

export const CreatePersonalAccessTokenRequestSchema = z
  .object({
    parent: z
      .string()
      .meta({
        description:
          'Required. The user who owns the token. Must be the caller.\n Format: users/{user}',
      }),
    description: z
      .string()
      .meta({ description: 'Optional. The description of the token.' })
      .exactOptional(),
    expiresInDays: z
      .int32()
      .meta({
        description:
          'Optional. The lifetime of the token in days. 0 means the token never\n expires.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for UserService.CreatePersonalAccessToken.' })

export type CreatePersonalAccessTokenRequest = z.infer<
  typeof CreatePersonalAccessTokenRequestSchema
>

export const PersonalAccessTokenSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the personal access token.\n Format: users/{user}/personalAccessTokens/{personal_access_token}',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. The description of the token.' })
      .exactOptional(),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. The creation time.', readOnly: true })
      .exactOptional(),
    expireTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Optional. The expiration time. Unset means the token never expires.' })
      .exactOptional(),
    lastUseTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. The time the token was last used.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'PersonalAccessToken is a long-lived token for API and script access.\n PATs are distinct from short-lived JWT access tokens used for session\n authentication.',
  })

export type PersonalAccessToken = z.infer<typeof PersonalAccessTokenSchema>

export const CreatePersonalAccessTokenResponseSchema = z
  .object({
    personalAccessToken: PersonalAccessTokenSchema.meta({
      description: 'The personal access token metadata.',
    }).exactOptional(),
    token: z
      .string()
      .meta({ description: 'The token value. This is the only time it is returned.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UserService.CreatePersonalAccessToken.' })

export type CreatePersonalAccessTokenResponse = z.infer<
  typeof CreatePersonalAccessTokenResponseSchema
>

export const DeclineSpaceInvitationRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
      }),
  })
  .meta({ description: 'Request message for SpaceService.DeclineSpaceInvitation.' })

export type DeclineSpaceInvitationRequest = z.infer<typeof DeclineSpaceInvitationRequestSchema>

export const EmbeddingIndexStatusSchema = z
  .object({
    memoCount: z
      .int32()
      .meta({
        description: 'The number of memos on the instance, comments and archived memos included.',
      })
      .exactOptional(),
    indexedCount: z
      .int32()
      .meta({
        description:
          'The number of memos indexed with the current embedding model and text. Zero when the embedding capability\n is off.',
      })
      .exactOptional(),
    lastFailureReason: z
      .string()
      .meta({
        description:
          "The AI failure reason of the indexer's last failed provider call, as in the errors of AIService.SuggestTags.\n Empty when its last call succeeded or none has failed since the server started.",
      })
      .exactOptional(),
    lastFailureTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the last failed provider call happened. Unset when last_failure_reason is empty.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'EmbeddingIndexStatus is the progress of the index that MemoService.SemanticSearchMemos reads.',
  })

export type EmbeddingIndexStatus = z.infer<typeof EmbeddingIndexStatusSchema>

export const FieldMappingSchema = z
  .object({
    identifier: z
      .string()
      .meta({
        description:
          'The claim that uniquely identifies the user. Sign-in fails when it is missing or empty.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'The claim used as the display name. Falls back to the identifier when unset.',
      })
      .exactOptional(),
    email: z.string().meta({ description: 'The claim used as the email address.' }).exactOptional(),
    avatarUrl: z
      .string()
      .meta({ description: 'The claim used as the avatar URL.' })
      .exactOptional(),
  })
  .meta({
    description:
      'FieldMapping maps user info claims of an OAuth2 identity provider to user fields.\n Each field holds the name of a claim.',
  })

export type FieldMapping = z.infer<typeof FieldMappingSchema>

export const GetCurrentUserResponseSchema = z
  .object({ user: UserSchema.meta({ description: 'The authenticated user.' }).exactOptional() })
  .meta({ description: 'Response message for AuthService.GetCurrentUser.' })

export type GetCurrentUserResponse = z.infer<typeof GetCurrentUserResponseSchema>

export const GetUserWebhookSigningSecretResponseSchema = z
  .object({
    signingSecret: z
      .string()
      .meta({ description: 'The signing secret, in the Standard Webhooks "whsec_<base64>" form.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UserService.GetUserWebhookSigningSecret.' })

export type GetUserWebhookSigningSecretResponse = z.infer<
  typeof GetUserWebhookSigningSecretResponseSchema
>

export const GoogleProtobufAnySchema = z
  .looseObject({
    '@type': z
      .string()
      .meta({ description: 'The type of the serialized message.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  })

export type GoogleProtobufAny = z.infer<typeof GoogleProtobufAnySchema>

export const OAuth2ConfigSchema = z
  .object({
    clientId: z.string().meta({ description: 'The OAuth2 client ID.' }).exactOptional(),
    clientSecret: z
      .string()
      .meta({
        description: 'The OAuth2 client secret. Write-only: it is never returned in responses.',
      })
      .exactOptional(),
    authUrl: z.string().meta({ description: 'The authorization endpoint URL.' }).exactOptional(),
    tokenUrl: z
      .string()
      .meta({
        description:
          'The token endpoint URL, used to exchange the authorization code for an access token.',
      })
      .exactOptional(),
    userInfoUrl: z
      .string()
      .meta({
        description: 'The user info endpoint URL, used to fetch the claims of the signed-in user.',
      })
      .exactOptional(),
    scopes: z.array(z.string()).meta({ description: 'The scopes to request.' }).exactOptional(),
    fieldMapping: FieldMappingSchema.meta({
      description: 'How user info claims map to user fields.',
    }).exactOptional(),
  })
  .meta({ description: 'OAuth2Config is the configuration of an OAuth2 identity provider.' })

export type OAuth2Config = z.infer<typeof OAuth2ConfigSchema>

export const IdentityProviderConfigSchema = z
  .object({
    oauth2Config: OAuth2ConfigSchema.meta({
      description: 'The configuration of an OAuth2 identity provider.',
    }).exactOptional(),
  })
  .meta({
    description:
      'IdentityProviderConfig is the type-specific configuration of an identity provider.',
  })

export type IdentityProviderConfig = z.infer<typeof IdentityProviderConfigSchema>

export const IdentityProviderSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'OAUTH2'])
      .meta({ description: 'Required. The type of the identity provider.' }),
    title: z
      .string()
      .meta({ description: 'Required. The display title of the identity provider.' }),
    identifierFilter: z
      .string()
      .meta({
        description:
          'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
      })
      .exactOptional(),
    config: IdentityProviderConfigSchema.meta({
      description: 'Required. The type-specific configuration of the identity provider.',
    }),
  })
  .meta({
    description: 'IdentityProvider is an external identity provider users can sign in with.',
  })

export type IdentityProvider = z.infer<typeof IdentityProviderSchema>

export const ImportMemosIssueSchema = z
  .object({
    memoUid: z
      .string()
      .meta({ description: 'The archive memo UID the issue concerns, if any.' })
      .exactOptional(),
    message: z.string().meta({ description: 'A description of the issue.' }).exactOptional(),
  })
  .meta({
    description:
      'ImportMemosIssue is one warning or failure of an import, tied to the memo\n UID from the archive when there is one.',
  })

export type ImportMemosIssue = z.infer<typeof ImportMemosIssueSchema>

export const ImportMemosPlanSchema = z
  .object({
    exportTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the archive was written.' })
      .exactOptional(),
    exporter: z
      .string()
      .meta({ description: 'Username of the user who exported the archive.' })
      .exactOptional(),
    generator: z
      .string()
      .meta({ description: 'The software that wrote the archive.' })
      .exactOptional(),
    memoCount: z
      .int32()
      .meta({ description: 'Number of memo records in the archive.' })
      .exactOptional(),
    attachmentCount: z
      .int32()
      .meta({ description: 'Number of attachment files in the archive.' })
      .exactOptional(),
    new: z
      .int32()
      .meta({ description: 'Memos whose UID nobody on the instance holds.' })
      .exactOptional(),
    existing: z
      .int32()
      .meta({ description: 'Memos the user already holds; the conflict policy applies to them.' })
      .exactOptional(),
    renamed: z
      .int32()
      .meta({
        description: 'Memos whose UID another account holds; they are imported under fresh UIDs.',
      })
      .exactOptional(),
    warnings: z
      .array(ImportMemosIssueSchema)
      .meta({ description: 'Deviations the archive reader corrected while validating.' })
      .exactOptional(),
  })
  .meta({ description: 'ImportMemosPlan describes what importing a staged archive would do.' })

export type ImportMemosPlan = z.infer<typeof ImportMemosPlanSchema>

export const ImportMemosReportSchema = z
  .object({
    created: z.int32().meta({ description: 'Number of memos created.' }).exactOptional(),
    updated: z
      .int32()
      .meta({ description: 'Number of existing memos replaced under the REPLACE policy.' })
      .exactOptional(),
    skipped: z
      .int32()
      .meta({ description: 'Number of existing memos left untouched under the SKIP policy.' })
      .exactOptional(),
    failed: z
      .int32()
      .meta({ description: 'Number of memos that could not be imported.' })
      .exactOptional(),
    warnings: z
      .array(ImportMemosIssueSchema)
      .meta({ description: 'Deviations the importer corrected or tolerated.' })
      .exactOptional(),
    failures: z
      .array(ImportMemosIssueSchema)
      .meta({ description: 'One entry per failed memo, with the reason.' })
      .exactOptional(),
  })
  .meta({ description: 'ImportMemosReport is the outcome of an import.' })

export type ImportMemosReport = z.infer<typeof ImportMemosReportSchema>

export const ImportMemosSpecSchema = z
  .object({
    totalSize: z
      .string()
      .meta({ description: 'Optional. Total size of the archive in bytes.' })
      .exactOptional(),
  })
  .meta({ description: 'ImportMemosSpec describes a new memo import upload.' })

export type ImportMemosSpec = z.infer<typeof ImportMemosSpecSchema>

export const ImportMemosRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The user who receives the memos. Must be the caller.\n Format: users/{user}',
      }),
    spec: ImportMemosSpecSchema.meta({
      description: 'Starts a new upload. The same call may also carry data and finish_write.',
    }).exactOptional(),
    uploadId: z
      .string()
      .meta({ description: 'Continues the upload identified by a previous response.' })
      .exactOptional(),
    writeOffset: z
      .string()
      .meta({
        description:
          'Required. Zero-based byte offset at which data is written. Must equal the\n committed size, except when retrying the most recently accepted chunk\n with identical bytes and offset, which is accepted without writing again.',
      }),
    data: z
      .string()
      .meta({
        description:
          'Optional. Archive bytes, at most max_chunk_size long. With no data and\n finish_write false, the call reports progress without writing, and\n write_offset is ignored.',
      })
      .exactOptional(),
    finishWrite: z
      .boolean()
      .meta({
        description:
          'Optional. Finish the upload after writing data. The committed size must\n then equal total_size. The archive is validated and, unless\n validate_only is set, imported. Any later call for an imported upload\n returns the same report.',
      })
      .exactOptional(),
    conflictPolicy: z
      .enum(['CONFLICT_POLICY_UNSPECIFIED', 'SKIP', 'REPLACE', 'DUPLICATE'])
      .meta({
        description: 'Optional. Read on the finishing call that imports. Unspecified means SKIP.',
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description:
          'Optional. On a finishing call, validate the archive and return the plan\n without importing. The upload stays staged so a later finishing call can\n import it.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for UserService.ImportMemos.' })

export type ImportMemosRequest = z.infer<typeof ImportMemosRequestSchema>

export const ImportMemosResponseSchema = z
  .object({
    uploadId: z
      .string()
      .meta({ description: 'Opaque ID for subsequent calls. This is not a resource name.' })
      .exactOptional(),
    committedSize: z
      .string()
      .meta({ description: 'Number of archive bytes committed so far.' })
      .exactOptional(),
    maxChunkSize: z
      .int32()
      .meta({ description: 'Maximum number of data bytes accepted in one call.' })
      .exactOptional(),
    plan: ImportMemosPlanSchema.meta({
      description: 'What the import would do. Set by a finishing call with validate_only.',
    }).exactOptional(),
    report: ImportMemosReportSchema.meta({
      description: 'What the import did. Set by a finishing call that imported.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for UserService.ImportMemos.' })

export type ImportMemosResponse = z.infer<typeof ImportMemosResponseSchema>

export const InstanceProfileChallengeSchema = z
  .object({
    provider: z
      .string()
      .meta({
        description: 'The challenge provider, which selects the widget the web app renders.',
      })
      .exactOptional(),
    siteKey: z
      .string()
      .meta({ description: "The provider's public site key for the widget." })
      .exactOptional(),
  })
  .meta({ description: 'Challenge describes a proof-of-humanity challenge widget.' })

export type InstanceProfileChallenge = z.infer<typeof InstanceProfileChallengeSchema>

export const InstanceProfileAIFeaturesSchema = z
  .object({
    transcription: z
      .boolean()
      .meta({ description: 'Whether AIService.Transcribe is available.' })
      .exactOptional(),
    tagSuggestions: z
      .boolean()
      .meta({ description: 'Whether AIService.SuggestTags is available.' })
      .exactOptional(),
    semanticSearch: z
      .boolean()
      .meta({ description: 'Whether MemoService.SemanticSearchMemos is available.' })
      .exactOptional(),
  })
  .meta({ description: 'AIFeatures says which AI features the instance can serve.' })

export type InstanceProfileAIFeatures = z.infer<typeof InstanceProfileAIFeaturesSchema>

export const InstanceProfileSchema = z
  .object({
    version: z.string().meta({ description: 'The version of the running server.' }).exactOptional(),
    commit: z
      .string()
      .meta({ description: 'The build commit of the running server.' })
      .exactOptional(),
    demo: z
      .boolean()
      .meta({ description: 'Whether the instance runs in demo mode.' })
      .exactOptional(),
    instanceUrl: z
      .string()
      .meta({ description: 'The configured URL of the instance.' })
      .exactOptional(),
    accessMode: z
      .enum([
        'INSTANCE_ACCESS_MODE_UNSPECIFIED',
        'INSTANCE_ACCESS_MODE_PRIVATE',
        'INSTANCE_ACCESS_MODE_PUBLIC',
      ])
      .meta({ description: 'Whether unauthenticated users may access instance content.' })
      .exactOptional(),
    needsSetup: z
      .boolean()
      .meta({
        description:
          'Whether the instance has no users yet and requires initial setup (creating the first admin account).\n Unlike a null admin, this stays false once any user exists, so an instance that has lost its admins is not\n mistaken for a fresh install.',
      })
      .exactOptional(),
    admin: UserSchema.meta({
      description:
        "The first administrator of the instance, for display purposes.\n Only set for signed-in callers; anonymous requests never receive it, so the admin's login identifier is not\n disclosed before authentication. May also be null on an instance that has lost all admins; use needs_setup to\n determine whether initial setup is required.",
    }).exactOptional(),
    challenge: InstanceProfileChallengeSchema.meta({
      description:
        'The proof-of-humanity challenge required on signup and password sign-in.\n Absent when none is configured, which is the case on every self-hosted instance.',
    }).exactOptional(),
    aiFeatures: InstanceProfileAIFeaturesSchema.meta({
      description:
        'The AI features that are ready to use, derived from the AI setting.\n Only set for signed-in callers.',
    }).exactOptional(),
  })
  .meta({ description: 'InstanceProfile is the basic information about the instance.' })

export type InstanceProfile = z.infer<typeof InstanceProfileSchema>

export const InstanceStatsDatabaseStatsSchema = z
  .object({
    driver: z
      .string()
      .meta({ description: 'The database driver: "sqlite", "mysql" or "postgres".' })
      .exactOptional(),
    sizeBytes: z
      .string()
      .meta({ description: 'The database size in bytes. -1 if unavailable.' })
      .exactOptional(),
  })
  .meta({ description: 'DatabaseStats is the database size statistics.' })

export type InstanceStatsDatabaseStats = z.infer<typeof InstanceStatsDatabaseStatsSchema>

export const InstanceStatsSchema = z
  .object({
    database: InstanceStatsDatabaseStatsSchema.meta({
      description: 'The database size statistics.',
    }).exactOptional(),
    localStorageBytes: z
      .string()
      .meta({
        description: 'The recursive size of the data directory in bytes. -1 if unavailable.',
      })
      .exactOptional(),
    generatedTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the snapshot was generated on the server.' })
      .exactOptional(),
  })
  .meta({ description: "InstanceStats is a snapshot of the instance's resource usage." })

export type InstanceStats = z.infer<typeof InstanceStatsSchema>

export const LinkedIdentitySchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the linked identity. {linked_identity} is\n the ID of the identity provider.\n Format: users/{user}/linkedIdentities/{linked_identity}',
      })
      .exactOptional(),
    identityProvider: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the identity provider.\n Format: identity-providers/{idp}',
        readOnly: true,
      })
      .exactOptional(),
    externalUid: z
      .string()
      .meta({
        description:
          'The external user identifier from the identity provider: the subject that\n signs in as this user. Set by signing in through the provider, or declared\n in a configuration file for a declared user.',
      })
      .exactOptional(),
  })
  .meta({ description: 'LinkedIdentity is an SSO identity linked to a user account.' })

export type LinkedIdentity = z.infer<typeof LinkedIdentitySchema>

export const ListAIProviderModelsResponseSchema = z
  .object({
    models: z
      .array(z.string())
      .meta({
        description:
          'The model identifiers the provider reports, sorted. Empty when the provider does not list its models.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AIService.ListAIProviderModels.' })

export type ListAIProviderModelsResponse = z.infer<typeof ListAIProviderModelsResponseSchema>

export const ListAIProviderTypesResponseSchema = z
  .object({
    providerTypes: z
      .array(AIProviderTypeInfoSchema)
      .meta({ description: 'Every supported type, in the order a picker should offer them.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AIService.ListAIProviderTypes.' })

export type ListAIProviderTypesResponse = z.infer<typeof ListAIProviderTypesResponseSchema>

export const ListAttachmentsResponseSchema = z
  .object({
    attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'The attachments.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AttachmentService.ListAttachments.' })

export type ListAttachmentsResponse = z.infer<typeof ListAttachmentsResponseSchema>

export const ListIdentityProvidersResponseSchema = z
  .object({
    identityProviders: z
      .array(IdentityProviderSchema)
      .meta({ description: 'The identity providers.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for IdentityProviderService.ListIdentityProviders.' })

export type ListIdentityProvidersResponse = z.infer<typeof ListIdentityProvidersResponseSchema>

export const ListLinkedIdentitiesResponseSchema = z
  .object({
    linkedIdentities: z
      .array(LinkedIdentitySchema)
      .meta({ description: 'The linked identities.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UserService.ListLinkedIdentities.' })

export type ListLinkedIdentitiesResponse = z.infer<typeof ListLinkedIdentitiesResponseSchema>

export const ListMemoAttachmentsResponseSchema = z
  .object({
    attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'The attachments.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for MemoService.ListMemoAttachments.' })

export type ListMemoAttachmentsResponse = z.infer<typeof ListMemoAttachmentsResponseSchema>

export const ReactionSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the reaction.\n Format: memos/{memo}/reactions/{reaction}',
        readOnly: true,
      })
      .exactOptional(),
    creator: z
      .string()
      .meta({
        description: 'Output only. The resource name of the creator.\n Format: users/{user}',
        readOnly: true,
      })
      .exactOptional(),
    reactionType: z
      .string()
      .meta({ description: 'Required. The reaction, such as an emoji ("👍", "❤️", "😄").' }),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. The creation time.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Reaction is a reaction a user leaves on a memo.' })

export type Reaction = z.infer<typeof ReactionSchema>

export const ListMemoReactionsResponseSchema = z
  .object({
    reactions: z.array(ReactionSchema).meta({ description: 'The reactions.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for MemoService.ListMemoReactions.' })

export type ListMemoReactionsResponse = z.infer<typeof ListMemoReactionsResponseSchema>

export const MemoRelationMemoRefSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. The resource name of the memo.\n Format: memos/{memo}' }),
    snippet: z
      .string()
      .meta({
        description:
          'Output only. A plain-text snippet of the memo content. Empty in\n ListMemos responses.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'MemoRef identifies a memo in a relation.' })

export type MemoRelationMemoRef = z.infer<typeof MemoRelationMemoRefSchema>

export const MemoRelationSchema = z
  .object({
    memo: MemoRelationMemoRefSchema.meta({
      description: 'Required. The source memo of the relation.',
    }),
    relatedMemo: MemoRelationMemoRefSchema.meta({
      description: 'Required. The target memo of the relation.',
    }),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'REFERENCE'])
      .meta({ description: 'Required. The type of the relation.' }),
  })
  .meta({ description: 'MemoRelation is a directed link from one memo to another.' })

export type MemoRelation = z.infer<typeof MemoRelationSchema>

export const ListMemoRelationsResponseSchema = z
  .object({
    relations: z.array(MemoRelationSchema).meta({ description: 'The relations.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for MemoService.ListMemoRelations.' })

export type ListMemoRelationsResponse = z.infer<typeof ListMemoRelationsResponseSchema>

export const MemoShareSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the share. The {share} segment is the\n opaque token used in the share URL.\n Format: memos/{memo}/shares/{share}',
      })
      .exactOptional(),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. The creation time.', readOnly: true })
      .exactOptional(),
    expireTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Optional. The time after which the share link stops working. Must be in\n the future when set. If unset, the link never expires.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'MemoShare is an access grant that permits read-only access to a memo via an\n opaque bearer token.',
  })

export type MemoShare = z.infer<typeof MemoShareSchema>

export const ListMemoSharesResponseSchema = z
  .object({
    memoShares: z.array(MemoShareSchema).meta({ description: 'The share links.' }).exactOptional(),
  })
  .meta({ description: 'Response message for MemoService.ListMemoShares.' })

export type ListMemoSharesResponse = z.infer<typeof ListMemoSharesResponseSchema>

export const MemoViewIconSchema = z.object({
  emoji: z.string().meta({ description: 'A Unicode emoji sequence.' }).exactOptional(),
  lucide: z
    .string()
    .meta({ description: 'A canonical Lucide icon name, such as "leaf".' })
    .exactOptional(),
})

export type MemoViewIcon = z.infer<typeof MemoViewIconSchema>

export const MemoViewSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'Required. The title of the memo view.' }),
    filter: z
      .string()
      .meta({
        description:
          'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
      }),
    icon: MemoViewIconSchema.meta({
      description:
        'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
    }).exactOptional(),
  })
  .meta({ description: "MemoView is a user's saved memo filter." })

export type MemoView = z.infer<typeof MemoViewSchema>

export const ListMemoViewsResponseSchema = z
  .object({
    memoViews: z.array(MemoViewSchema).meta({ description: 'The memo views.' }).exactOptional(),
  })
  .meta({ description: 'Response message for UserService.ListMemoViews.' })

export type ListMemoViewsResponse = z.infer<typeof ListMemoViewsResponseSchema>

export const LocationSchema = z
  .object({
    placeholder: z
      .string()
      .meta({ description: 'Optional. A human-readable label for the location.' })
      .exactOptional(),
    latitude: z
      .number()
      .meta({ description: 'Optional. The latitude of the location.' })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'Optional. The longitude of the location.' })
      .exactOptional(),
  })
  .meta({ description: 'Location is a geographic location attached to a memo.' })

export type Location = z.infer<typeof LocationSchema>

export const MemoPropertySchema = z
  .object({
    title: z
      .string()
      .meta({
        description: 'The text of the H1 heading when it is the first block of the content.',
      })
      .exactOptional(),
    hasLink: z
      .boolean()
      .meta({ description: 'Whether the content contains a link.' })
      .exactOptional(),
    hasCode: z
      .boolean()
      .meta({ description: 'Whether the content contains inline code or a code block.' })
      .exactOptional(),
    hasTaskList: z
      .boolean()
      .meta({ description: 'Whether the content contains a task list.' })
      .exactOptional(),
    hasIncompleteTasks: z
      .boolean()
      .meta({ description: 'Whether the content contains an unchecked task.' })
      .exactOptional(),
    hasInlineImage: z
      .boolean()
      .meta({ description: 'Whether the content contains a Markdown image.' })
      .exactOptional(),
  })
  .meta({ description: 'Property holds properties computed from the memo content.' })

export type MemoProperty = z.infer<typeof MemoPropertySchema>

export const MemoSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
      })
      .exactOptional(),
    creator: z
      .string()
      .meta({
        description: 'Output only. The resource name of the creator.\n Format: users/{user}',
        readOnly: true,
      })
      .exactOptional(),
    space: z
      .string()
      .meta({
        description:
          'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
      })
      .exactOptional(),
    content: z
      .string()
      .meta({
        description:
          "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
      }),
    location: LocationSchema.meta({
      description: 'Optional. The location of the memo.',
    }).exactOptional(),
    visibility: z
      .enum(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'PROTECTED', 'PUBLIC', 'SPACE'])
      .meta({
        description:
          'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
      }),
    state: z
      .enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])
      .meta({
        description:
          'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
      }),
    pinned: z
      .boolean()
      .meta({
        description:
          'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
      })
      .exactOptional(),
    attachments: z
      .array(AttachmentSchema)
      .meta({
        description: 'Optional. The attachments of the memo. Setting it replaces the full set.',
      })
      .exactOptional(),
    relations: z
      .array(MemoRelationSchema)
      .meta({ description: 'Optional. The relations of the memo in both directions.' })
      .exactOptional(),
    reactions: z
      .array(ReactionSchema)
      .meta({ description: 'Output only. The reactions to the memo.', readOnly: true })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Output only. The tags extracted from the content.', readOnly: true })
      .exactOptional(),
    property: MemoPropertySchema.meta({
      description: 'Output only. The properties computed from the content.',
      readOnly: true,
    }).exactOptional(),
    snippet: z
      .string()
      .meta({ description: 'Output only. A plain-text snippet of the content.', readOnly: true })
      .exactOptional(),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Optional. The creation time. Defaults to the current time when unset on\n creation.',
      })
      .exactOptional(),
    updateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Optional. The last update time. Defaults to the current time when unset on\n creation.',
      })
      .exactOptional(),
    commentCount: z
      .int32()
      .meta({
        description:
          'Output only. The number of comments directly on this memo that the caller\n can read.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Memo is a Markdown note written by a user.' })

export type Memo = z.infer<typeof MemoSchema>

export const ListMemosResponseSchema = z
  .object({
    memos: z.array(MemoSchema).meta({ description: 'The memos.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for MemoService.ListMemos.' })

export type ListMemosResponse = z.infer<typeof ListMemosResponseSchema>

export const ListPersonalAccessTokensResponseSchema = z
  .object({
    personalAccessTokens: z
      .array(PersonalAccessTokenSchema)
      .meta({ description: 'The personal access tokens, without their token values.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UserService.ListPersonalAccessTokens.' })

export type ListPersonalAccessTokensResponse = z.infer<
  typeof ListPersonalAccessTokensResponseSchema
>

export const SpaceIconSchema = z
  .object({
    emoji: z.string().meta({ description: 'A Unicode emoji sequence.' }).exactOptional(),
    lucide: z
      .string()
      .meta({ description: 'A canonical Lucide icon name, such as "leaf".' })
      .exactOptional(),
  })
  .meta({ description: 'Icon is the display icon of a space.' })

export type SpaceIcon = z.infer<typeof SpaceIconSchema>

export const SpaceSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Identifier. The resource name of the space.\n Format: spaces/{space}' })
      .exactOptional(),
    title: z.string().meta({ description: 'Required. The human-readable title.' }),
    description: z
      .string()
      .meta({ description: 'Optional. A description of the space.' })
      .exactOptional(),
    icon: SpaceIconSchema.meta({
      description:
        'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
    }).exactOptional(),
    currentUserRole: z
      .enum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'])
      .meta({
        description:
          "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
        readOnly: true,
      })
      .exactOptional(),
    memberCount: z
      .int32()
      .meta({
        description:
          'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Space is a collaboration boundary for placed memos.' })

export type Space = z.infer<typeof SpaceSchema>

export const SpaceInvitationSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "Identifier. The resource name of the invitation. The invitation segment\n is the invitee's username.\n Format: spaces/{space}/invitations/{invitation}",
      })
      .exactOptional(),
    invitee: z.string().meta({ description: 'Required. The invited user.\n Format: users/{user}' }),
    role: z
      .enum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'])
      .meta({
        description: 'Required. The role the user receives after accepting the invitation.',
      }),
    space: SpaceSchema.meta({
      description:
        'Output only. The space the user is invited to, as metadata only. This lets\n an invitee understand the invitation without membership-based GetSpace\n access.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description: 'SpaceInvitation is a pending invitation for an existing user to join a space.',
  })

export type SpaceInvitation = z.infer<typeof SpaceInvitationSchema>

export const ListSpaceInvitationsResponseSchema = z
  .object({
    spaceInvitations: z
      .array(SpaceInvitationSchema)
      .meta({ description: 'The pending invitations for the space.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SpaceService.ListSpaceInvitations.' })

export type ListSpaceInvitationsResponse = z.infer<typeof ListSpaceInvitationsResponseSchema>

export const SpaceMemberSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "Identifier. The resource name of the membership. The member segment is\n the member's username.\n Format: spaces/{space}/members/{member}",
      })
      .exactOptional(),
    user: z.string().meta({ description: 'Required. The member user.\n Format: users/{user}' }),
    role: z
      .enum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'])
      .meta({ description: "Required. The member's role within this space." }),
  })
  .meta({ description: "SpaceMember is a user's membership and governance role in a space." })

export type SpaceMember = z.infer<typeof SpaceMemberSchema>

export const ListSpaceMembersResponseSchema = z
  .object({
    spaceMembers: z
      .array(SpaceMemberSchema)
      .meta({ description: 'The members of the space.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SpaceService.ListSpaceMembers.' })

export type ListSpaceMembersResponse = z.infer<typeof ListSpaceMembersResponseSchema>

export const ListSpacesResponseSchema = z
  .object({
    spaces: z
      .array(SpaceSchema)
      .meta({ description: 'The spaces of which the caller is a member.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SpaceService.ListSpaces.' })

export type ListSpacesResponse = z.infer<typeof ListSpacesResponseSchema>

export const UserNotificationMemoCommentPayloadSchema = z
  .object({
    memo: z
      .string()
      .meta({ description: 'The comment memo.\n Format: memos/{memo}' })
      .exactOptional(),
    relatedMemo: z
      .string()
      .meta({ description: 'The memo that was commented on.\n Format: memos/{memo}' })
      .exactOptional(),
    memoSnippet: z
      .string()
      .meta({ description: 'Preview text of the comment memo.' })
      .exactOptional(),
    relatedMemoSnippet: z
      .string()
      .meta({ description: 'Preview text of the related memo.' })
      .exactOptional(),
  })
  .meta({ description: 'MemoCommentPayload holds the details of a MEMO_COMMENT notification.' })

export type UserNotificationMemoCommentPayload = z.infer<
  typeof UserNotificationMemoCommentPayloadSchema
>

export const UserNotificationMemoMentionPayloadSchema = z
  .object({
    memo: z
      .string()
      .meta({ description: 'The memo that contains the mention.\n Format: memos/{memo}' })
      .exactOptional(),
    relatedMemo: z
      .string()
      .meta({
        description:
          'The related parent memo when the mention was created in a comment.\n Format: memos/{memo}',
      })
      .exactOptional(),
    memoSnippet: z
      .string()
      .meta({ description: 'Preview text of the memo that contains the mention.' })
      .exactOptional(),
    relatedMemoSnippet: z
      .string()
      .meta({ description: 'Preview text of the related parent memo.' })
      .exactOptional(),
  })
  .meta({ description: 'MemoMentionPayload holds the details of a MEMO_MENTION notification.' })

export type UserNotificationMemoMentionPayload = z.infer<
  typeof UserNotificationMemoMentionPayloadSchema
>

export const UserNotificationSpaceInvitationPayloadSchema = z
  .object({
    spaceInvitation: z
      .string()
      .meta({ description: 'The invitation.\n Format: spaces/{space}/invitations/{invitation}' })
      .exactOptional(),
    space: SpaceSchema.meta({
      description: 'The read-only Space summary carried by the invitation.',
    }).exactOptional(),
    role: z
      .enum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'])
      .meta({ description: 'The role the invitation offers.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'ACCEPTED'])
      .meta({ description: 'The current state of the invitation for the receiver.' })
      .exactOptional(),
  })
  .meta({
    description: 'SpaceInvitationPayload holds the details of a SPACE_INVITATION\n notification.',
  })

export type UserNotificationSpaceInvitationPayload = z.infer<
  typeof UserNotificationSpaceInvitationPayloadSchema
>

export const UserNotificationSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the notification.\n Format: users/{user}/notifications/{notification}',
        readOnly: true,
      })
      .exactOptional(),
    sender: z
      .string()
      .meta({
        description: 'Output only. The user who caused the notification.\n Format: users/{user}',
        readOnly: true,
      })
      .exactOptional(),
    senderUser: UserSchema.meta({
      description: 'Output only. The sender user details.',
      readOnly: true,
    }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'MEMO_COMMENT', 'MEMO_MENTION', 'SPACE_INVITATION'])
      .meta({ description: 'Output only. The type of the notification.', readOnly: true })
      .exactOptional(),
    memoComment: UserNotificationMemoCommentPayloadSchema.meta({
      description: 'Output only. Details of a MEMO_COMMENT notification.',
      readOnly: true,
    }).exactOptional(),
    memoMention: UserNotificationMemoMentionPayloadSchema.meta({
      description: 'Output only. Details of a MEMO_MENTION notification.',
      readOnly: true,
    }).exactOptional(),
    spaceInvitation: UserNotificationSpaceInvitationPayloadSchema.meta({
      description: 'Output only. Details of a SPACE_INVITATION notification.',
      readOnly: true,
    }).exactOptional(),
    status: z
      .enum(['STATUS_UNSPECIFIED', 'UNREAD', 'ARCHIVED'])
      .meta({ description: 'Optional. The status of the notification.' })
      .exactOptional(),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Output only. The creation timestamp.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'UserNotification is a notification delivered to a user.' })

export type UserNotification = z.infer<typeof UserNotificationSchema>

export const ListUserNotificationsResponseSchema = z
  .object({
    notifications: z
      .array(UserNotificationSchema)
      .meta({ description: 'The notifications.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UserService.ListUserNotifications.' })

export type ListUserNotificationsResponse = z.infer<typeof ListUserNotificationsResponseSchema>

export const UserSettingGeneralSettingSchema = z
  .object({
    locale: z
      .string()
      .meta({ description: 'Optional. The preferred locale of the user.' })
      .exactOptional(),
    memoVisibility: z
      .string()
      .meta({
        description:
          'Optional. The default visibility of new memos: PRIVATE, PROTECTED or\n PUBLIC.',
      })
      .exactOptional(),
    theme: z
      .string()
      .meta({
        description:
          'Optional. The preferred theme of the user. This references a CSS file in\n the web/public/themes/ directory. If not set, the default theme is used.',
      })
      .exactOptional(),
    saveMediaMetadata: z
      .boolean()
      .meta({
        description:
          'Optional. Whether the official client should save metadata from future\n media uploads.',
      })
      .exactOptional(),
  })
  .meta({ description: 'GeneralSetting holds general user preferences.' })

export type UserSettingGeneralSetting = z.infer<typeof UserSettingGeneralSettingSchema>

export const UserWebhookSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'A human-readable name for the webhook.' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The URL the webhook request is sent to. Required on create.' })
      .exactOptional(),
    signingSecret: z
      .string()
      .meta({
        description:
          'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
        writeOnly: true,
      })
      .exactOptional(),
    signingSecretSet: z
      .boolean()
      .meta({
        description: 'Output only. Whether a signing secret is configured for this webhook.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Output only. The creation timestamp. Currently never set.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Output only. The last update timestamp. Currently never set.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'UserWebhook is a webhook owned by a user.' })

export type UserWebhook = z.infer<typeof UserWebhookSchema>

export const UserSettingWebhooksSettingSchema = z
  .object({
    webhooks: z
      .array(UserWebhookSchema)
      .meta({ description: "The user's webhooks." })
      .exactOptional(),
  })
  .meta({ description: "WebhooksSetting holds a user's webhooks." })

export type UserSettingWebhooksSetting = z.infer<typeof UserSettingWebhooksSettingSchema>

export const UserSettingTagMetadataSchema = z
  .object({
    backgroundColor: ColorSchema.meta({
      description:
        'Optional. The background color of the tag label. When unset, the default\n tag color is used.',
    }).exactOptional(),
    blurContent: z
      .boolean()
      .meta({ description: 'Optional. Whether memos with this tag have their content blurred.' })
      .exactOptional(),
  })
  .meta({ description: 'TagMetadata holds user-specific display rules for a tag.' })

export type UserSettingTagMetadata = z.infer<typeof UserSettingTagMetadataSchema>

export const UserSettingTagsSettingSchema = z
  .object({
    tags: z
      .record(z.string(), UserSettingTagMetadataSchema)
      .meta({
        description:
          'Optional. Map of tag name pattern to tag metadata. Each key is treated as\n an anchored regular expression (^pattern$).',
      })
      .exactOptional(),
  })
  .meta({ description: 'TagsSetting holds user-specific tag metadata.' })

export type UserSettingTagsSetting = z.infer<typeof UserSettingTagsSettingSchema>

export const UserSettingEditorSettingSchema = z
  .object({
    sourceMode: z
      .boolean()
      .meta({
        description:
          'Optional. Whether the official client\'s memo editor uses source mode,\n which shows and edits memos as Markdown text instead of formatted text.\n The official client calls this "Markdown mode".',
      })
      .exactOptional(),
  })
  .meta({ description: "EditorSetting holds the user's memo editor preferences." })

export type UserSettingEditorSetting = z.infer<typeof UserSettingEditorSettingSchema>

export const UserSettingSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the user setting. {setting} is the\n setting key, such as GENERAL.\n Format: users/{user}/settings/{setting}',
      })
      .exactOptional(),
    generalSetting: UserSettingGeneralSettingSchema.meta({
      description: 'The value of the GENERAL setting.',
    }).exactOptional(),
    webhooksSetting: UserSettingWebhooksSettingSchema.meta({
      description: 'The value of the WEBHOOKS setting.',
    }).exactOptional(),
    tagsSetting: UserSettingTagsSettingSchema.meta({
      description: 'The value of the TAGS setting.',
    }).exactOptional(),
    editorSetting: UserSettingEditorSettingSchema.meta({
      description: 'The value of the EDITOR setting.',
    }).exactOptional(),
  })
  .meta({ description: "UserSetting is one group of a user's preferences, identified by its key." })

export type UserSetting = z.infer<typeof UserSettingSchema>

export const ListUserSettingsResponseSchema = z
  .object({
    userSettings: z
      .array(UserSettingSchema)
      .meta({ description: 'The user settings.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UserService.ListUserSettings.' })

export type ListUserSettingsResponse = z.infer<typeof ListUserSettingsResponseSchema>

export const ListUserSpaceInvitationsResponseSchema = z
  .object({
    spaceInvitations: z
      .array(SpaceInvitationSchema)
      .meta({ description: 'The pending invitations received by the user.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SpaceService.ListUserSpaceInvitations.' })

export type ListUserSpaceInvitationsResponse = z.infer<
  typeof ListUserSpaceInvitationsResponseSchema
>

export const UserStatsMemoTypeStatsSchema = z
  .object({
    linkCount: z
      .int32()
      .meta({ description: 'The number of memos that contain a link.' })
      .exactOptional(),
    codeCount: z
      .int32()
      .meta({ description: 'The number of memos that contain code.' })
      .exactOptional(),
    todoCount: z
      .int32()
      .meta({ description: 'The number of memos that contain a task list.' })
      .exactOptional(),
    undoCount: z
      .int32()
      .meta({ description: 'The number of memos that contain incomplete tasks.' })
      .exactOptional(),
  })
  .meta({ description: 'MemoTypeStats counts memos by the kind of content they contain.' })

export type UserStatsMemoTypeStats = z.infer<typeof UserStatsMemoTypeStatsSchema>

export const UserStatsSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the user statistics singleton.\n Format: users/{user}/stats',
      })
      .exactOptional(),
    totalMemoCount: z.int32().meta({ description: 'The number of counted memos.' }).exactOptional(),
    memoTypeStats: UserStatsMemoTypeStatsSchema.meta({
      description: 'The number of counted memos by content type.',
    }).exactOptional(),
    tagCounts: z
      .record(z.string(), z.int32())
      .meta({ description: 'The number of counted memos per tag.' })
      .exactOptional(),
    pinnedMemos: z
      .array(z.string())
      .meta({ description: 'The pinned memos among the counted memos.\n Format: memos/{memo}' })
      .exactOptional(),
    memoCreatedTimestamps: z
      .array(z.iso.datetime({ offset: true }))
      .meta({ description: 'The creation timestamps of the counted memos, one per memo.' })
      .exactOptional(),
    memoUpdatedTimestamps: z
      .array(z.iso.datetime({ offset: true }))
      .meta({
        description:
          "The latest update timestamps of the counted memos (one per memo, mirrors\n memo_created_timestamps). Used by the activity heatmap when the client's\n view is set to update_time basis.",
      })
      .exactOptional(),
    attachmentStorageBytes: z
      .string()
      .meta({
        description:
          "Output only. Total persisted attachment size in bytes, including unlinked\n uploads and attachments in all spaces. Excludes temporary uploads and\n derived files. Returned only by GetUserStats for the authenticated user's\n own stats, independently of the request's memo filter.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "UserStats is a summary of a user's memos. Comments are counted unless the\n filter excludes them with `parent == null`.",
  })

export type UserStats = z.infer<typeof UserStatsSchema>

export const ListUserStatsResponseSchema = z
  .object({
    userStats: z
      .array(UserStatsSchema)
      .meta({ description: 'The statistics, one entry per user.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UserService.ListUserStats.' })

export type ListUserStatsResponse = z.infer<typeof ListUserStatsResponseSchema>

export const ListUserWebhooksResponseSchema = z
  .object({
    webhooks: z.array(UserWebhookSchema).meta({ description: 'The webhooks.' }).exactOptional(),
  })
  .meta({ description: 'Response message for UserService.ListUserWebhooks.' })

export type ListUserWebhooksResponse = z.infer<typeof ListUserWebhooksResponseSchema>

export const ListUsersResponseSchema = z
  .object({
    users: z.array(UserSchema).meta({ description: 'The users.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UserService.ListUsers.' })

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const RefreshTokenRequestSchema = z
  .object({})
  .meta({
    description:
      'Request message for AuthService.RefreshToken.\n It has no fields: the refresh token is read from the HttpOnly cookie.',
  })

export type RefreshTokenRequest = z.infer<typeof RefreshTokenRequestSchema>

export const RefreshTokenResponseSchema = z
  .object({
    accessToken: z
      .string()
      .meta({ description: 'The new short-lived access token.' })
      .exactOptional(),
    accessTokenExpireTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the new access token expires.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AuthService.RefreshToken.' })

export type RefreshTokenResponse = z.infer<typeof RefreshTokenResponseSchema>

export const ReorderMemoViewsRequestSchema = z
  .object({
    parent: z
      .string()
      .meta({
        description: 'Required. The user whose memo views are reordered.\n Format: users/{user}',
      }),
    names: z
      .array(z.string())
      .meta({
        description:
          "Required. The resource names of all the user's memo views, in the new\n order. The service rejects a list that omits a memo view, repeats one, or\n names one the user does not have.\n Format: users/{user}/views/{view}",
      }),
  })
  .meta({ description: 'Request message for UserService.ReorderMemoViews.' })

export type ReorderMemoViewsRequest = z.infer<typeof ReorderMemoViewsRequestSchema>

export const ReorderMemoViewsResponseSchema = z
  .object({
    memoViews: z
      .array(MemoViewSchema)
      .meta({ description: 'The memo views in their new order.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UserService.ReorderMemoViews.' })

export type ReorderMemoViewsResponse = z.infer<typeof ReorderMemoViewsResponseSchema>

export const SemanticSearchMemosResponseSchema = z
  .object({
    memos: z
      .array(MemoSchema)
      .meta({ description: 'The memos, closest to the query in meaning first.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A token to retrieve the next page. Empty when there are no more pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for MemoService.SemanticSearchMemos.' })

export type SemanticSearchMemosResponse = z.infer<typeof SemanticSearchMemosResponseSchema>

export const SetMemoAttachmentsRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. The resource name of the memo.\n Format: memos/{memo}' }),
    attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Required. The complete set of attachments for the memo.' }),
  })
  .meta({ description: 'Request message for MemoService.SetMemoAttachments.' })

export type SetMemoAttachmentsRequest = z.infer<typeof SetMemoAttachmentsRequestSchema>

export const SetMemoRelationsRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. The resource name of the memo.\n Format: memos/{memo}' }),
    relations: z
      .array(MemoRelationSchema)
      .meta({ description: 'Required. The complete set of relations for the memo.' }),
  })
  .meta({ description: 'Request message for MemoService.SetMemoRelations.' })

export type SetMemoRelationsRequest = z.infer<typeof SetMemoRelationsRequestSchema>

export const SignInRequestPasswordCredentialsSchema = z
  .object({
    username: z.string().meta({ description: 'Required. The username to sign in with.' }),
    password: z.string().meta({ description: 'Required. The password to sign in with.' }),
  })
  .meta({
    description:
      'PasswordCredentials are a username and password.\n Regular users cannot use them when the instance disallows password sign-in.',
  })

export type SignInRequestPasswordCredentials = z.infer<
  typeof SignInRequestPasswordCredentialsSchema
>

export const SignInRequestSsoCredentialsSchema = z
  .object({
    identityProvider: z
      .string()
      .meta({
        description:
          'Required. The resource name of the identity provider.\n Format: identity-providers/{idp}',
      }),
    code: z
      .string()
      .meta({ description: 'Required. The authorization code returned by the identity provider.' }),
    redirectUri: z
      .string()
      .meta({
        description:
          "Required. The redirect URI used in the authorization request.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
      }),
    codeVerifier: z
      .string()
      .meta({
        description:
          'Optional. The PKCE code verifier (RFC 7636). Set it when the authorization request used a code challenge.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'SsoCredentials are the result of an OAuth2 authorization code flow with an identity provider.\n A first sign-in creates a local user unless the instance disallows user registration.',
  })

export type SignInRequestSsoCredentials = z.infer<typeof SignInRequestSsoCredentialsSchema>

export const SignInRequestSchema = z
  .object({
    passwordCredentials: SignInRequestPasswordCredentialsSchema.meta({
      description: 'Username and password credentials.',
    }).exactOptional(),
    ssoCredentials: SignInRequestSsoCredentialsSchema.meta({
      description: 'SSO credentials from an OAuth2 authorization code flow.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for AuthService.SignIn.' })

export type SignInRequest = z.infer<typeof SignInRequestSchema>

export const SignInResponseSchema = z
  .object({
    user: UserSchema.meta({ description: 'The signed-in user.' }).exactOptional(),
    accessToken: z
      .string()
      .meta({
        description:
          'The short-lived access token for API requests.\n Keep it in memory only, not in localStorage.',
      })
      .exactOptional(),
    accessTokenExpireTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the access token expires.\n Call RefreshToken before this time.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AuthService.SignIn.' })

export type SignInResponse = z.infer<typeof SignInResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      })
      .exactOptional(),
    details: z
      .array(GoogleProtobufAnySchema)
      .meta({
        description:
          'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const SuggestTagsRequestSchema = z
  .object({
    content: z.string().meta({ description: 'The current Markdown draft, up to 64 KiB.' }),
    candidateTags: z
      .array(z.string())
      .meta({
        description:
          'Optional vocabulary to prefer. Supply up to 64 tag values without the leading hash, each at most 256 bytes.\n Values that are not valid tags are ignored.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for AIService.SuggestTags.' })

export type SuggestTagsRequest = z.infer<typeof SuggestTagsRequestSchema>

export const SuggestTagsResponseSchema = z
  .object({
    tags: z
      .array(z.string())
      .meta({
        description:
          'Up to three matching candidates, most relevant first. If none fit, this may contain one new tag.\n Values omit the leading hash and exclude tags already in the draft. The list may be empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AIService.SuggestTags.' })

export type SuggestTagsResponse = z.infer<typeof SuggestTagsResponseSchema>

export const TestInstanceEmailSettingRequestSchema = z
  .object({
    email: NotificationSettingEmailSettingSchema.meta({
      description:
        'Optional. The SMTP settings to test. If omitted, the stored notification email setting is used. An empty\n password reuses the stored password when the connection settings are unchanged.',
    }).exactOptional(),
    recipientEmail: z
      .string()
      .meta({
        description:
          "Optional. The recipient email address. If omitted, the current user's email address is used.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for InstanceService.TestInstanceEmailSetting.' })

export type TestInstanceEmailSettingRequest = z.infer<typeof TestInstanceEmailSettingRequestSchema>

export const TranscriptionAudioSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'Input only. Inline audio bytes, at most 25 MiB.', writeOnly: true })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'URI of the audio content. Reserved for future use; the service rejects requests that set it.',
      })
      .exactOptional(),
    filename: z
      .string()
      .meta({ description: 'Optional. The uploaded filename, at most 255 characters.' })
      .exactOptional(),
    contentType: z
      .string()
      .meta({
        description:
          'Optional. The MIME type of the audio. If empty, the service detects it from the content.',
      })
      .exactOptional(),
  })
  .meta({ description: 'TranscriptionAudio is the audio input for a transcription.' })

export type TranscriptionAudio = z.infer<typeof TranscriptionAudioSchema>

export const TranscribeRequestSchema = z
  .object({
    audio: TranscriptionAudioSchema.meta({ description: 'Required. The audio to transcribe.' }),
  })
  .meta({ description: 'Request message for AIService.Transcribe.' })

export type TranscribeRequest = z.infer<typeof TranscribeRequestSchema>

export const TranscribeResponseSchema = z
  .object({ text: z.string().meta({ description: 'The transcribed text.' }).exactOptional() })
  .meta({ description: 'Response message for AIService.Transcribe.' })

export type TranscribeResponse = z.infer<typeof TranscribeResponseSchema>

export const UploadAttachmentSpecSchema = z
  .object({
    attachment: AttachmentSchema.meta({
      description:
        'Required. Metadata for the attachment to create. content must be empty; file bytes are sent in data.',
    }),
    attachmentId: z
      .string()
      .meta({
        description:
          'Optional. The ID to use for the attachment. If empty, a unique ID is generated.\n Format: ^[a-zA-Z0-9]([a-zA-Z0-9-]{0,34}[a-zA-Z0-9])?$',
      })
      .exactOptional(),
    totalSize: z
      .string()
      .meta({
        description:
          'Optional. Total size of the file in bytes before media processing. Zero represents an empty file.',
      })
      .exactOptional(),
    replaceAttachment: z
      .string()
      .meta({
        description:
          'Optional. The name of an existing attachment whose content the finished upload replaces, instead of creating one.\n The attachment keeps its name, memo and creation time; its filename, type, size and media metadata come from this\n upload, and its cached thumbnail is dropped. attachment_id and attachment.memo must be empty. Only the uploader of\n the attachment or an admin may replace it. An external link or part of a motion photo cannot be replaced.\n Format: attachments/{attachment}',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'UploadAttachmentSpec describes the attachment that a new upload creates, or whose content it replaces.',
  })

export type UploadAttachmentSpec = z.infer<typeof UploadAttachmentSpecSchema>

export const UploadAttachmentRequestSchema = z
  .object({
    spec: UploadAttachmentSpecSchema.meta({
      description: 'Starts a new upload. The same call may also carry data and finish_write.',
    }).exactOptional(),
    uploadId: z
      .string()
      .meta({ description: 'Continues the upload identified by a previous response.' })
      .exactOptional(),
    writeOffset: z
      .string()
      .meta({
        description:
          'Required. Zero-based byte offset at which data is written. Must equal the committed size, except when retrying\n the most recently accepted chunk with identical bytes and offset, which is accepted without writing again.',
      }),
    data: z
      .string()
      .meta({
        description:
          'Optional. File bytes, at most max_chunk_size long. With no data and finish_write false, the call reports\n progress without writing, and write_offset is ignored.',
      })
      .exactOptional(),
    finishWrite: z
      .boolean()
      .meta({
        description:
          'Optional. Finalize the upload after writing data. The committed size must then equal total_size. Any later call\n for the same upload_id returns the created attachment.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for AttachmentService.UploadAttachment.' })

export type UploadAttachmentRequest = z.infer<typeof UploadAttachmentRequestSchema>

export const UploadAttachmentResponseSchema = z
  .object({
    uploadId: z
      .string()
      .meta({ description: 'Opaque ID for subsequent calls. This is not a resource name.' })
      .exactOptional(),
    committedSize: z
      .string()
      .meta({ description: 'Number of file bytes committed so far.' })
      .exactOptional(),
    maxChunkSize: z
      .int32()
      .meta({ description: 'Maximum number of data bytes accepted in one call.' })
      .exactOptional(),
    attachment: AttachmentSchema.meta({
      description: 'The created attachment. Set once the upload has been finalized.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for AttachmentService.UploadAttachment.' })

export type UploadAttachmentResponse = z.infer<typeof UploadAttachmentResponseSchema>

export const UpsertMemoReactionRequestSchema = z
  .object({
    parent: z
      .string()
      .meta({ description: 'Required. The resource name of the memo.\n Format: memos/{memo}' }),
    reaction: ReactionSchema.meta({
      description: 'Required. The reaction to upsert. Only reaction_type is used.',
    }),
  })
  .meta({ description: 'Request message for MemoService.UpsertMemoReaction.' })

export type UpsertMemoReactionRequest = z.infer<typeof UpsertMemoReactionRequestSchema>

export const UserUsageLimitsSchema = z
  .object({
    memoCount: z
      .string()
      .meta({ description: 'The number of memos the user may have created.' })
      .exactOptional(),
    memoContentBytes: z
      .string()
      .meta({ description: "The UTF-8 size in bytes of one memo's content." })
      .exactOptional(),
    storageBytes: z
      .string()
      .meta({ description: "The total size in bytes of the user's uploads." })
      .exactOptional(),
    uploadBytes: z
      .string()
      .meta({ description: 'The size in bytes of one uploaded file.' })
      .exactOptional(),
  })
  .meta({
    description: 'Limits is the limit for each metric. An unset limit is unlimited, as is 0.',
  })

export type UserUsageLimits = z.infer<typeof UserUsageLimitsSchema>

export const UserUsageSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Identifier. The resource name of the user usage singleton.\n Format: users/{user}/usage',
      })
      .exactOptional(),
    memoCount: z
      .string()
      .meta({
        description:
          'The number of memos the user created, including comments, archived\n memos, and memos in Spaces.',
      })
      .exactOptional(),
    storageBytes: z
      .string()
      .meta({
        description:
          "The total size in bytes of the user's uploads, including uploads not\n attached to a memo. External links do not count.",
      })
      .exactOptional(),
    limits: UserUsageLimitsSchema.meta({
      description:
        'The limit set in effect: the first USAGE_LIMITS entry that names the\n user, or the default. An unset limit is unlimited.',
    }).exactOptional(),
    limitIndex: z
      .int32()
      .meta({
        description:
          'The position of the entry in effect in the USAGE_LIMITS setting, starting\n at 0. The default is the last entry.',
      })
      .exactOptional(),
  })
  .meta({ description: "UserUsage is a user's usage and the limit set in effect for the user." })

export type UserUsage = z.infer<typeof UserUsageSchema>

export const getApiAiEmbeddingIndexStatusHandler = defineHandler({
  response: EmbeddingIndexStatusSchema,
})

export const getApiAiProviderTypesHandler = defineHandler({
  response: ListAIProviderTypesResponseSchema,
})

export const getApiAiProvidersProviderIdModelsHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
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
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
  }),
  response: ListAttachmentsResponseSchema,
})

export const postApiAttachmentsHandler = defineHandler({
  query: z.object({ attachmentId: z.string().exactOptional() }),
  json: AttachmentSchema,
  response: AttachmentSchema,
})

export const getApiAttachmentsAttachmentHandler = defineHandler({
  param: z.object({ attachment: z.string() }),
  response: AttachmentSchema,
})

export const deleteApiAttachmentsAttachmentHandler = defineHandler({
  param: z.object({ attachment: z.string() }),
})

export const patchApiAttachmentsAttachmentHandler = defineHandler({
  param: z.object({ attachment: z.string() }),
  query: z.object({ updateMask: z.string().exactOptional() }),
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
  query: z.object({ identityProviderId: z.string().exactOptional() }),
  json: IdentityProviderSchema,
  response: IdentityProviderSchema,
})

export const getApiIdentityProvidersIdentityProviderHandler = defineHandler({
  param: z.object({ 'identity-provider': z.string() }),
  response: IdentityProviderSchema,
})

export const deleteApiIdentityProvidersIdentityProviderHandler = defineHandler({
  param: z.object({ 'identity-provider': z.string() }),
})

export const patchApiIdentityProvidersIdentityProviderHandler = defineHandler({
  param: z.object({ 'identity-provider': z.string() }),
  query: z.object({ updateMask: z.string().exactOptional() }),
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
  param: z.object({ instance: z.string() }),
  response: InstanceSettingSchema,
})

export const patchApiInstanceInstanceHandler = defineHandler({
  param: z.object({ instance: z.string() }),
  query: z.object({ updateMask: z.string().exactOptional() }),
  json: InstanceSettingSchema,
  response: InstanceSettingSchema,
})

export const getApiMemosHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
    state: z.enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).exactOptional(),
  }),
  response: ListMemosResponseSchema,
})

export const postApiMemosHandler = defineHandler({
  query: z.object({ memoId: z.string().exactOptional() }),
  json: MemoSchema,
  response: MemoSchema,
})

export const getApiMemosLinkMetadataHandler = defineHandler({
  query: z.object({ url: z.string().exactOptional() }),
  response: LinkMetadataSchema,
})

export const postApiMemosLinkMetadataBatchGetHandler = defineHandler({
  json: BatchGetLinkMetadataRequestSchema,
  response: BatchGetLinkMetadataResponseSchema,
})

export const getApiMemosMemoHandler = defineHandler({
  param: z.object({ memo: z.string() }),
  response: MemoSchema,
})

export const deleteApiMemosMemoHandler = defineHandler({
  param: z.object({ memo: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
})

export const patchApiMemosMemoHandler = defineHandler({
  param: z.object({ memo: z.string() }),
  query: z.object({ updateMask: z.string().exactOptional() }),
  json: MemoSchema,
  response: MemoSchema,
})

export const getApiMemosMemoAttachmentsHandler = defineHandler({
  param: z.object({ memo: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListMemoAttachmentsResponseSchema,
})

export const patchApiMemosMemoAttachmentsHandler = defineHandler({
  param: z.object({ memo: z.string() }),
  json: SetMemoAttachmentsRequestSchema,
})

export const getApiMemosMemoReactionsHandler = defineHandler({
  param: z.object({ memo: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListMemoReactionsResponseSchema,
})

export const postApiMemosMemoReactionsHandler = defineHandler({
  param: z.object({ memo: z.string() }),
  json: UpsertMemoReactionRequestSchema,
  response: ReactionSchema,
})

export const deleteApiMemosMemoReactionsReactionHandler = defineHandler({
  param: z.object({ memo: z.string(), reaction: z.string() }),
})

export const getApiMemosMemoRelationsHandler = defineHandler({
  param: z.object({ memo: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListMemoRelationsResponseSchema,
})

export const patchApiMemosMemoRelationsHandler = defineHandler({
  param: z.object({ memo: z.string() }),
  json: SetMemoRelationsRequestSchema,
})

export const getApiMemosMemoSharesHandler = defineHandler({
  param: z.object({ memo: z.string() }),
  response: ListMemoSharesResponseSchema,
})

export const postApiMemosMemoSharesHandler = defineHandler({
  param: z.object({ memo: z.string() }),
  json: MemoShareSchema,
  response: MemoShareSchema,
})

export const deleteApiMemosMemoSharesShareHandler = defineHandler({
  param: z.object({ memo: z.string(), share: z.string() }),
})

export const getApiMemosSemanticSearchHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    state: z.enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).exactOptional(),
  }),
  response: SemanticSearchMemosResponseSchema,
})

export const getApiSharesShareTokenMemoHandler = defineHandler({
  param: z.object({ shareToken: z.string() }),
  response: MemoSchema,
})

export const getApiSpacesHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSpacesResponseSchema,
})

export const postApiSpacesHandler = defineHandler({
  query: z.object({ spaceId: z.string().exactOptional() }),
  json: SpaceSchema,
  response: SpaceSchema,
})

export const getApiSpacesSpaceHandler = defineHandler({
  param: z.object({ space: z.string() }),
  response: SpaceSchema,
})

export const deleteApiSpacesSpaceHandler = defineHandler({ param: z.object({ space: z.string() }) })

export const patchApiSpacesSpaceHandler = defineHandler({
  param: z.object({ space: z.string() }),
  query: z.object({ updateMask: z.string().exactOptional() }),
  json: SpaceSchema,
  response: SpaceSchema,
})

export const getApiSpacesSpaceInvitationsHandler = defineHandler({
  param: z.object({ space: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSpaceInvitationsResponseSchema,
})

export const postApiSpacesSpaceInvitationsHandler = defineHandler({
  param: z.object({ space: z.string() }),
  json: SpaceInvitationSchema,
  response: SpaceInvitationSchema,
})

export const getApiSpacesSpaceInvitationsInvitationHandler = defineHandler({
  param: z.object({ space: z.string(), invitation: z.string() }),
  response: SpaceInvitationSchema,
})

export const deleteApiSpacesSpaceInvitationsInvitationHandler = defineHandler({
  param: z.object({ space: z.string(), invitation: z.string() }),
})

export const postApiSpacesSpaceInvitationsInvitationAcceptHandler = defineHandler({
  param: z.object({ space: z.string(), invitation: z.string() }),
  json: AcceptSpaceInvitationRequestSchema,
  response: SpaceMemberSchema,
})

export const postApiSpacesSpaceInvitationsInvitationDeclineHandler = defineHandler({
  param: z.object({ space: z.string(), invitation: z.string() }),
  json: DeclineSpaceInvitationRequestSchema,
})

export const getApiSpacesSpaceMembersHandler = defineHandler({
  param: z.object({ space: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSpaceMembersResponseSchema,
})

export const getApiSpacesSpaceMembersMemberHandler = defineHandler({
  param: z.object({ space: z.string(), member: z.string() }),
  response: SpaceMemberSchema,
})

export const deleteApiSpacesSpaceMembersMemberHandler = defineHandler({
  param: z.object({ space: z.string(), member: z.string() }),
})

export const patchApiSpacesSpaceMembersMemberHandler = defineHandler({
  param: z.object({ space: z.string(), member: z.string() }),
  query: z.object({ updateMask: z.string().exactOptional() }),
  json: SpaceMemberSchema,
  response: SpaceMemberSchema,
})

export const getApiUsersHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: ListUsersResponseSchema,
})

export const postApiUsersHandler = defineHandler({
  query: z.object({
    userId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const getApiUsersUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({ readMask: z.string().exactOptional() }),
  response: UserSchema,
})

export const deleteApiUsersUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
})

export const patchApiUsersUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({
    updateMask: z.string().exactOptional(),
    allowMissing: z.stringbool().exactOptional(),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const getApiUsersUserLinkedIdentitiesHandler = defineHandler({
  param: z.object({ user: z.string() }),
  response: ListLinkedIdentitiesResponseSchema,
})

export const postApiUsersUserLinkedIdentitiesHandler = defineHandler({
  param: z.object({ user: z.string() }),
  json: CreateLinkedIdentityRequestSchema,
  response: LinkedIdentitySchema,
})

export const getApiUsersUserLinkedIdentitiesLinkedIdentityHandler = defineHandler({
  param: z.object({ user: z.string(), linkedIdentity: z.string() }),
  response: LinkedIdentitySchema,
})

export const deleteApiUsersUserLinkedIdentitiesLinkedIdentityHandler = defineHandler({
  param: z.object({ user: z.string(), linkedIdentity: z.string() }),
})

export const getApiUsersUserNotificationsHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: ListUserNotificationsResponseSchema,
})

export const deleteApiUsersUserNotificationsNotificationHandler = defineHandler({
  param: z.object({ user: z.string(), notification: z.string() }),
})

export const patchApiUsersUserNotificationsNotificationHandler = defineHandler({
  param: z.object({ user: z.string(), notification: z.string() }),
  query: z.object({ updateMask: z.string().exactOptional() }),
  json: UserNotificationSchema,
  response: UserNotificationSchema,
})

export const getApiUsersUserPersonalAccessTokensHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPersonalAccessTokensResponseSchema,
})

export const postApiUsersUserPersonalAccessTokensHandler = defineHandler({
  param: z.object({ user: z.string() }),
  json: CreatePersonalAccessTokenRequestSchema,
  response: CreatePersonalAccessTokenResponseSchema,
})

export const deleteApiUsersUserPersonalAccessTokensPersonalAccessTokenHandler = defineHandler({
  param: z.object({ user: z.string(), personalAccessToken: z.string() }),
})

export const getApiUsersUserSettingsHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListUserSettingsResponseSchema,
})

export const getApiUsersUserSettingsSettingHandler = defineHandler({
  param: z.object({ user: z.string(), setting: z.string() }),
  response: UserSettingSchema,
})

export const patchApiUsersUserSettingsSettingHandler = defineHandler({
  param: z.object({ user: z.string(), setting: z.string() }),
  query: z.object({ updateMask: z.string().exactOptional() }),
  json: UserSettingSchema,
  response: UserSettingSchema,
})

export const getApiUsersUserSpaceInvitationsHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListUserSpaceInvitationsResponseSchema,
})

export const getApiUsersUserStatsHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({
    filter: z.string().exactOptional(),
    state: z.enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).exactOptional(),
  }),
  response: ListUserStatsResponseSchema,
})

export const getApiUsersUserUsageHandler = defineHandler({
  param: z.object({ user: z.string() }),
  response: UserUsageSchema,
})

export const getApiUsersUserViewsHandler = defineHandler({
  param: z.object({ user: z.string() }),
  response: ListMemoViewsResponseSchema,
})

export const postApiUsersUserViewsHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({ validateOnly: z.stringbool().exactOptional() }),
  json: MemoViewSchema,
  response: MemoViewSchema,
})

export const getApiUsersUserViewsViewHandler = defineHandler({
  param: z.object({ user: z.string(), view: z.string() }),
  response: MemoViewSchema,
})

export const deleteApiUsersUserViewsViewHandler = defineHandler({
  param: z.object({ user: z.string(), view: z.string() }),
})

export const patchApiUsersUserViewsViewHandler = defineHandler({
  param: z.object({ user: z.string(), view: z.string() }),
  query: z.object({ updateMask: z.string().exactOptional() }),
  json: MemoViewSchema,
  response: MemoViewSchema,
})

export const postApiUsersUserViewsReorderHandler = defineHandler({
  param: z.object({ user: z.string() }),
  json: ReorderMemoViewsRequestSchema,
  response: ReorderMemoViewsResponseSchema,
})

export const getApiUsersUserWebhooksHandler = defineHandler({
  param: z.object({ user: z.string() }),
  response: ListUserWebhooksResponseSchema,
})

export const postApiUsersUserWebhooksHandler = defineHandler({
  param: z.object({ user: z.string() }),
  json: UserWebhookSchema,
  response: UserWebhookSchema,
})

export const deleteApiUsersUserWebhooksWebhookHandler = defineHandler({
  param: z.object({ user: z.string(), webhook: z.string() }),
})

export const patchApiUsersUserWebhooksWebhookHandler = defineHandler({
  param: z.object({ user: z.string(), webhook: z.string() }),
  query: z.object({ updateMask: z.string().exactOptional() }),
  json: UserWebhookSchema,
  response: UserWebhookSchema,
})

export const getApiUsersUserWebhooksWebhookGetSigningSecretHandler = defineHandler({
  param: z.object({ user: z.string(), webhook: z.string() }),
  response: GetUserWebhookSigningSecretResponseSchema,
})

export const getApiUsersUserGetStatsHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({ filter: z.string().exactOptional() }),
  response: UserStatsSchema,
})

export const postApiUsersUserImportMemosHandler = defineHandler({
  param: z.object({ user: z.string() }),
  json: ImportMemosRequestSchema,
  response: ImportMemosResponseSchema,
})

export const postApiUsersBatchGetHandler = defineHandler({
  json: BatchGetUsersRequestSchema,
  response: BatchGetUsersResponseSchema,
})
