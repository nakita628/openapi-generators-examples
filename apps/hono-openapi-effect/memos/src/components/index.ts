import { Schema } from 'effect'

export const AICapabilitySchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.Literals([
      'AI_CAPABILITY_KIND_UNSPECIFIED',
      'TEXT_GENERATION',
      'TRANSCRIPTION',
      'EMBEDDING',
    ]).annotate({ description: 'The capability.' }),
  ),
  suggestedModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A model that serves the capability well. Empty when there is no single good default.',
    }),
  ),
})
  .annotate({ description: 'AICapability is one capability an AI provider type can serve.' })
  .annotate({ identifier: 'AICapability' })

export type AICapability = Schema.Schema.Type<typeof AICapabilitySchema>

export const AIProviderTypeInfoSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'AI_PROVIDER_TYPE_UNSPECIFIED',
      'OPENAI',
      'GEMINI',
      'ANTHROPIC',
      'DEEPSEEK',
      'OPENROUTER',
      'OLLAMA',
      'OPENAI_COMPATIBLE',
      'ANTHROPIC_COMPATIBLE',
    ]).annotate({ description: 'The type described.' }),
  ),
  defaultEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The endpoint used when a provider leaves its endpoint empty. Empty when the type requires an endpoint.',
    }),
  ),
  apiKeyRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether a provider of this type needs an API key.' }),
  ),
  apiKeyUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Where to create an API key for this type. Empty when there is no single place.',
    }),
  ),
  local: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the service usually runs on the administrator's own machine or network rather than in the cloud.",
    }),
  ),
  capabilities: Schema.optionalKey(
    Schema.Array(AICapabilitySchema).annotate({
      description: 'The capabilities a provider of this type can serve.',
    }),
  ),
})
  .annotate({ description: 'AIProviderTypeInfo describes one AI provider type.' })
  .annotate({ identifier: 'AIProviderTypeInfo' })

export type AIProviderTypeInfo = Schema.Schema.Type<typeof AIProviderTypeInfoSchema>

export const AcceptSpaceInvitationRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
  }),
})
  .annotate({ description: 'Request message for SpaceService.AcceptSpaceInvitation.' })
  .annotate({ identifier: 'AcceptSpaceInvitationRequest' })

export type AcceptSpaceInvitationRequest = Schema.Schema.Type<
  typeof AcceptSpaceInvitationRequestSchema
>

export const MotionMediaSchema = Schema.Struct({
  family: Schema.optionalKey(
    Schema.Literals([
      'MOTION_MEDIA_FAMILY_UNSPECIFIED',
      'APPLE_LIVE_PHOTO',
      'ANDROID_MOTION_PHOTO',
    ]).annotate({ description: 'The motion photo format.' }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['MOTION_MEDIA_ROLE_UNSPECIFIED', 'STILL', 'VIDEO', 'CONTAINER']).annotate({
      description: 'The part this attachment plays in the motion photo.',
    }),
  ),
  groupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Groups the attachments that belong to one motion photo. Required for client-supplied Apple Live Photo metadata;\n for an Android motion photo it is the attachment's own ID.",
    }),
  ),
  presentationTimestampUs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Presentation timestamp of the still frame within the video, in microseconds.',
    }),
  ),
  hasEmbeddedVideo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the file embeds the motion video, as in an Android motion photo container.',
    }),
  ),
})
  .annotate({ description: 'MotionMedia links the parts of a motion photo.' })
  .annotate({ identifier: 'MotionMedia' })

export type MotionMedia = Schema.Schema.Type<typeof MotionMediaSchema>

export const MediaCaptureTimeSchema = Schema.Struct({
  localDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Local date and time without a time zone, formatted as YYYY-MM-DDTHH:mm:ss[.fraction].',
    }),
  ),
  utcOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'UTC offset formatted as Z or +/-HH:MM.' }),
  ),
})
  .annotate({ description: 'MediaCaptureTime is the local time at which media was captured.' })
  .annotate({ identifier: 'MediaCaptureTime' })

export type MediaCaptureTime = Schema.Schema.Type<typeof MediaCaptureTimeSchema>

export const MediaLocationSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'WGS84 latitude in decimal degrees. Must be provided with longitude.',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'WGS84 longitude in decimal degrees. Must be provided with latitude.',
    }),
  ),
  altitudeMeters: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Signed altitude in meters relative to sea level.' }),
  ),
})
  .annotate({
    description: 'MediaLocation is the geographic location at which media was captured.',
  })
  .annotate({ identifier: 'MediaLocation' })

export type MediaLocation = Schema.Schema.Type<typeof MediaLocationSchema>

export const PhotoMetadataSchema = Schema.Struct({
  captureTime: Schema.optionalKey(
    MediaCaptureTimeSchema.annotate({
      description: 'Capture time as recorded by the source media.',
    }),
  ),
  location: Schema.optionalKey(
    MediaLocationSchema.annotate({
      description: 'Geographic location recorded by the source media.',
    }),
  ),
  sourceExifOrientation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'EXIF orientation value from 1 through 8 as recorded by the source file.\n This value is informational and must not be reapplied to the stored attachment;\n width and height already describe its display-oriented dimensions.',
    }),
  ),
  cameraMake: Schema.optionalKey(
    Schema.String.annotate({ description: 'The camera manufacturer.' }),
  ),
  cameraModel: Schema.optionalKey(Schema.String.annotate({ description: 'The camera model.' })),
  lensModel: Schema.optionalKey(Schema.String.annotate({ description: 'The lens model.' })),
  fNumber: Schema.optionalKey(Schema.Number.annotate({ description: 'The aperture f-number.' })),
  exposureTimeSeconds: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The exposure time in seconds.' }),
  ),
  iso: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ISO sensitivity.' }),
  ),
  focalLengthMm: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The focal length in millimeters.' }),
  ),
})
  .annotate({ description: 'PhotoMetadata is metadata recorded by the source of a photo.' })
  .annotate({ identifier: 'PhotoMetadata' })

export type PhotoMetadata = Schema.Schema.Type<typeof PhotoMetadataSchema>

export const VideoMetadataSchema = Schema.Struct({
  durationSeconds: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The duration of the video in seconds.' }),
  ),
})
  .annotate({ description: 'VideoMetadata is metadata recorded by the source of a video.' })
  .annotate({ identifier: 'VideoMetadata' })

export type VideoMetadata = Schema.Schema.Type<typeof VideoMetadataSchema>

export const MediaMetadataSchema = Schema.Struct({
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Display-oriented width in pixels. Must be provided with height.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Display-oriented height in pixels. Must be provided with width.',
    }),
  ),
  photo: Schema.optionalKey(
    PhotoMetadataSchema.annotate({ description: 'Photo metadata, for image attachments.' }),
  ),
  video: Schema.optionalKey(
    VideoMetadataSchema.annotate({ description: 'Video metadata, for video attachments.' }),
  ),
})
  .annotate({
    description:
      'MediaMetadata contains normalized metadata explicitly supplied by a client.\n The service validates and stores this data but does not extract it from the media file.',
  })
  .annotate({ identifier: 'MediaMetadata' })

export type MediaMetadata = Schema.Schema.Type<typeof MediaMetadataSchema>

export const AttachmentSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
    }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
      readOnly: true,
    }),
  ),
  filename: Schema.String.annotate({ description: 'Required. The filename of the attachment.' }),
  type: Schema.String.annotate({
    description:
      'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
  }),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Input only. The content of the attachment.',
      writeOnly: true,
    }),
  ),
  externalLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
    }),
  ),
  motionMedia: Schema.optionalKey(
    MotionMediaSchema.annotate({
      description:
        'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
    }),
  ),
  mediaMetadata: Schema.optionalKey(
    MediaMetadataSchema.annotate({
      description:
        'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
    }),
  ),
  memo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The size of the stored content in bytes.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. The creation time.', readOnly: true }),
  ),
})
  .annotate({
    description: 'Attachment is a file uploaded by a user, optionally linked to a memo.',
  })
  .annotate({ identifier: 'Attachment' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const BatchDeleteAttachmentsRequestSchema = Schema.Struct({
  names: Schema.Array(Schema.String).annotate({
    description:
      'Required. The names of the attachments to delete, at most 100. Duplicate names are ignored.\n Format: attachments/{attachment}',
  }),
})
  .annotate({ description: 'Request message for AttachmentService.BatchDeleteAttachments.' })
  .annotate({ identifier: 'BatchDeleteAttachmentsRequest' })

export type BatchDeleteAttachmentsRequest = Schema.Schema.Type<
  typeof BatchDeleteAttachmentsRequestSchema
>

export const BatchGetInstanceSettingsRequestSchema = Schema.Struct({
  names: Schema.Array(Schema.String).annotate({
    description:
      'Required. The resource names of the instance settings. At most 100.\n Format: instance/settings/{setting}',
  }),
})
  .annotate({ description: 'Request message for InstanceService.BatchGetInstanceSettings.' })
  .annotate({ identifier: 'BatchGetInstanceSettingsRequest' })

export type BatchGetInstanceSettingsRequest = Schema.Schema.Type<
  typeof BatchGetInstanceSettingsRequestSchema
>

export const GeneralSettingCustomProfileSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The instance title.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The instance description.' }),
  ),
  logoUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the instance logo.' }),
  ),
})
  .annotate({ description: 'CustomProfile is the instance branding.' })
  .annotate({ identifier: 'GeneralSetting_CustomProfile' })

export type GeneralSettingCustomProfile = Schema.Schema.Type<
  typeof GeneralSettingCustomProfileSchema
>

export const InstanceSettingGeneralSettingSchema = Schema.Struct({
  customProfile: Schema.optionalKey(
    GeneralSettingCustomProfileSchema.annotate({ description: 'Branding shown in the web app.' }),
  ),
  disallowUserRegistration: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user self-registration is disabled.' }),
  ),
  disallowPasswordAuth: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether password authentication is disabled.' }),
  ),
  disallowChangeUsername: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether users are prevented from changing their username.',
    }),
  ),
  disallowChangeNickname: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether users are prevented from changing their nickname.',
    }),
  ),
  weekStartDayOffset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The first day of the week as an offset from Sunday.\n 0: Sunday, 1: Monday, 2: Tuesday, 3: Wednesday, 4: Thursday, 5: Friday, 6: Saturday.\n Default is Sunday.',
    }),
  ),
  additionalStyle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom CSS injected into the web app.' }),
  ),
  additionalScript: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom JavaScript injected into the web app.' }),
  ),
})
  .annotate({ description: 'GeneralSetting is the general instance configuration.' })
  .annotate({ identifier: 'InstanceSetting_GeneralSetting' })

export type InstanceSettingGeneralSetting = Schema.Schema.Type<
  typeof InstanceSettingGeneralSettingSchema
>

export const StorageS3ConfigSchema = Schema.Struct({
  endpoint: Schema.optionalKey(Schema.String.annotate({ description: 'The S3 endpoint URL.' })),
  region: Schema.optionalKey(Schema.String.annotate({ description: 'The S3 region.' })),
  bucket: Schema.optionalKey(Schema.String.annotate({ description: 'The S3 bucket.' })),
  accessKeyId: Schema.optionalKey(Schema.String.annotate({ description: 'The S3 access key ID.' })),
  accessKeySecret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
      writeOnly: true,
    }),
  ),
  usePathStyle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to use path-style addressing instead of virtual-hosted-style.',
    }),
  ),
  insecureSkipTlsVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
    }),
  ),
})
  .annotate({
    description:
      'S3Config is the configuration of an S3-compatible object store.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
  })
  .annotate({ identifier: 'Storage_S3Config' })

export type StorageS3Config = Schema.Schema.Type<typeof StorageS3ConfigSchema>

export const InstanceSettingStorageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The stable identifier referenced by attachments.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable storage name.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['STORAGE_TYPE_UNSPECIFIED', 'DATABASE', 'LOCAL', 'S3']).annotate({
      description: 'The storage backend.',
    }),
  ),
  s3Config: Schema.optionalKey(
    StorageS3ConfigSchema.annotate({ description: 'The configuration of an S3 storage.' }),
  ),
})
  .annotate({ description: 'Storage is a configured attachment storage instance.' })
  .annotate({ identifier: 'InstanceSetting_Storage' })

export type InstanceSettingStorage = Schema.Schema.Type<typeof InstanceSettingStorageSchema>

export const StorageSettingS3ConfigSchema = Schema.Struct({
  endpoint: Schema.optionalKey(Schema.String.annotate({ description: 'The S3 endpoint URL.' })),
  region: Schema.optionalKey(Schema.String.annotate({ description: 'The S3 region.' })),
  bucket: Schema.optionalKey(Schema.String.annotate({ description: 'The S3 bucket.' })),
  accessKeyId: Schema.optionalKey(Schema.String.annotate({ description: 'The S3 access key ID.' })),
  accessKeySecret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The S3 access key secret. Never returned; an empty value keeps the stored secret.',
      writeOnly: true,
    }),
  ),
  usePathStyle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to use path-style addressing instead of virtual-hosted-style.',
    }),
  ),
  insecureSkipTlsVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to skip TLS certificate verification when connecting to the S3 endpoint.\n Only enable this for trusted endpoints that use a self-signed certificate; it removes protection against\n man-in-the-middle attacks.',
    }),
  ),
})
  .annotate({
    description:
      'S3Config is the legacy S3 configuration, retained for compatibility with existing clients.\n Reference: https://developers.cloudflare.com/r2/examples/aws/aws-sdk-go/',
  })
  .annotate({ identifier: 'StorageSetting_S3Config' })

export type StorageSettingS3Config = Schema.Schema.Type<typeof StorageSettingS3ConfigSchema>

export const InstanceSettingStorageSettingSchema = Schema.Struct({
  storages: Schema.optionalKey(
    Schema.Array(InstanceSettingStorageSchema).annotate({
      description:
        'Configured storage instances, including inactive instances still referenced by attachments.',
    }),
  ),
  defaultStorageId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the storage used for new attachments.' }),
  ),
  filepathTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The template of attachment file paths.\n Default is assets/{timestamp}_{uuid}_{filename}.',
    }),
  ),
  storageType: Schema.optionalKey(
    Schema.Literals(['STORAGE_TYPE_UNSPECIFIED', 'DATABASE', 'LOCAL', 'S3']).annotate({
      description: 'Legacy compatibility field. New clients use default_storage_id.',
    }),
  ),
  s3Config: Schema.optionalKey(
    StorageSettingS3ConfigSchema.annotate({
      description: 'Legacy compatibility field. New clients use storages.',
    }),
  ),
})
  .annotate({ description: 'StorageSetting is the attachment storage configuration.' })
  .annotate({ identifier: 'InstanceSetting_StorageSetting' })

export type InstanceSettingStorageSetting = Schema.Schema.Type<
  typeof InstanceSettingStorageSettingSchema
>

export const ColorSchema = Schema.Struct({
  red: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of red in the color as a value in the interval [0, 1].',
    }),
  ),
  green: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of green in the color as a value in the interval [0, 1].',
    }),
  ),
  blue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of blue in the color as a value in the interval [0, 1].',
    }),
  ),
  alpha: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The fraction of this color that should be applied to the pixel. That is,\n the final pixel color is defined by the equation:\n\n   `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)`\n\n This means that a value of 1.0 corresponds to a solid color, whereas\n a value of 0.0 corresponds to a completely transparent color. This\n uses a wrapper message rather than a simple float scalar so that it is\n possible to distinguish between a default value and the value being unset.\n If omitted, this color object is rendered as a solid color\n (as if the alpha value had been explicitly given a value of 1.0).',
    }),
  ),
})
  .annotate({
    description:
      "Represents a color in the RGBA color space. This representation is designed\n for simplicity of conversion to/from color representations in various\n languages over compactness. For example, the fields of this representation\n can be trivially provided to the constructor of `java.awt.Color` in Java; it\n can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha`\n method in iOS; and, with just a little work, it can be easily formatted into\n a CSS `rgba()` string in JavaScript.\n\n This reference page doesn't carry information about the absolute color\n space\n that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB,\n DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color\n space.\n\n When color equality needs to be decided, implementations, unless\n documented otherwise, treat two colors as equal if all their red,\n green, blue, and alpha values each differ by at most 1e-5.\n\n Example (Java):\n\n      import com.google.type.Color;\n\n      // ...\n      public static java.awt.Color fromProto(Color protocolor) {\n        float alpha = protocolor.hasAlpha()\n            ? protocolor.getAlpha().getValue()\n            : 1.0;\n\n        return new java.awt.Color(\n            protocolor.getRed(),\n            protocolor.getGreen(),\n            protocolor.getBlue(),\n            alpha);\n      }\n\n      public static Color toProto(java.awt.Color color) {\n        float red = (float) color.getRed();\n        float green = (float) color.getGreen();\n        float blue = (float) color.getBlue();\n        float denominator = 255.0;\n        Color.Builder resultBuilder =\n            Color\n                .newBuilder()\n                .setRed(red / denominator)\n                .setGreen(green / denominator)\n                .setBlue(blue / denominator);\n        int alpha = color.getAlpha();\n        if (alpha != 255) {\n          result.setAlpha(\n              FloatValue\n                  .newBuilder()\n                  .setValue(((float) alpha) / denominator)\n                  .build());\n        }\n        return resultBuilder.build();\n      }\n      // ...\n\n Example (iOS / Obj-C):\n\n      // ...\n      static UIColor* fromProto(Color* protocolor) {\n         float red = [protocolor red];\n         float green = [protocolor green];\n         float blue = [protocolor blue];\n         FloatValue* alpha_wrapper = [protocolor alpha];\n         float alpha = 1.0;\n         if (alpha_wrapper != nil) {\n           alpha = [alpha_wrapper value];\n         }\n         return [UIColor colorWithRed:red green:green blue:blue alpha:alpha];\n      }\n\n      static Color* toProto(UIColor* color) {\n          CGFloat red, green, blue, alpha;\n          if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) {\n            return nil;\n          }\n          Color* result = [[Color alloc] init];\n          [result setRed:red];\n          [result setGreen:green];\n          [result setBlue:blue];\n          if (alpha <= 0.9999) {\n            [result setAlpha:floatWrapperWithValue(alpha)];\n          }\n          [result autorelease];\n          return result;\n     }\n     // ...\n\n  Example (JavaScript):\n\n     // ...\n\n     var protoToCssColor = function(rgb_color) {\n        var redFrac = rgb_color.red || 0.0;\n        var greenFrac = rgb_color.green || 0.0;\n        var blueFrac = rgb_color.blue || 0.0;\n        var red = Math.floor(redFrac * 255);\n        var green = Math.floor(greenFrac * 255);\n        var blue = Math.floor(blueFrac * 255);\n\n        if (!('alpha' in rgb_color)) {\n           return rgbToCssColor(red, green, blue);\n        }\n\n        var alphaFrac = rgb_color.alpha.value || 0.0;\n        var rgbParams = [red, green, blue].join(',');\n        return ['rgba(', rgbParams, ',', alphaFrac, ')'].join('');\n     };\n\n     var rgbToCssColor = function(red, green, blue) {\n       var rgbNumber = new Number((red << 16) | (green << 8) | blue);\n       var hexString = rgbNumber.toString(16);\n       var missingZeros = 6 - hexString.length;\n       var resultBuilder = ['#'];\n       for (var i = 0; i < missingZeros; i++) {\n          resultBuilder.push('0');\n       }\n       resultBuilder.push(hexString);\n       return resultBuilder.join('');\n     };\n\n     // ...",
  })
  .annotate({ identifier: 'Color' })

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const InstanceSettingTagMetadataSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The background color of the tag label. When unset, the default tag color is used.',
    }),
  ),
  blurContent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether memos with this tag have their content blurred.',
    }),
  ),
})
  .annotate({ description: 'TagMetadata is the display metadata for a tag.' })
  .annotate({ identifier: 'InstanceSetting_TagMetadata' })

export type InstanceSettingTagMetadata = Schema.Schema.Type<typeof InstanceSettingTagMetadataSchema>

export const InstanceSettingTagsSettingSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Record(Schema.String, InstanceSettingTagMetadataSchema).annotate({
      description:
        'Map of tag name pattern to tag metadata.\n Each key is treated as an anchored regular expression (^pattern$), so a single entry like "project/.*" matches\n all tags under that prefix. Exact tag names are also valid.',
    }),
  ),
})
  .annotate({
    description:
      'TagsSetting is the instance-wide tag metadata configuration.\n Active tag metadata is stored in per-user tag settings. This message remains for backward compatibility with\n existing clients and migrations.',
  })
  .annotate({ identifier: 'InstanceSetting_TagsSetting' })

export type InstanceSettingTagsSetting = Schema.Schema.Type<typeof InstanceSettingTagsSettingSchema>

export const NotificationSettingEmailSettingSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether email notifications are enabled.' }),
  ),
  smtpHost: Schema.optionalKey(Schema.String.annotate({ description: 'The SMTP server host.' })),
  smtpPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The SMTP server port.' }),
  ),
  smtpUsername: Schema.optionalKey(Schema.String.annotate({ description: 'The SMTP username.' })),
  smtpPassword: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The SMTP password. Never returned. An empty value keeps the stored password, unless the host,\n port, username or encryption settings change.',
      writeOnly: true,
    }),
  ),
  useTls: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Whether to use STARTTLS.' })),
  useSsl: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to use implicit SSL/TLS.' }),
  ),
  fromEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The sender email address.' }),
  ),
  fromName: Schema.optionalKey(Schema.String.annotate({ description: 'The sender display name.' })),
  replyTo: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Reply-To email address.' }),
  ),
})
  .annotate({ description: 'EmailSetting is the SMTP configuration for notification emails.' })
  .annotate({ identifier: 'NotificationSetting_EmailSetting' })

export type NotificationSettingEmailSetting = Schema.Schema.Type<
  typeof NotificationSettingEmailSettingSchema
>

export const InstanceSettingNotificationSettingSchema = Schema.Struct({
  email: Schema.optionalKey(
    NotificationSettingEmailSettingSchema.annotate({
      description: 'The email delivery configuration.',
    }),
  ),
})
  .annotate({ description: 'NotificationSetting is the notification transport configuration.' })
  .annotate({ identifier: 'InstanceSetting_NotificationSetting' })

export type InstanceSettingNotificationSetting = Schema.Schema.Type<
  typeof InstanceSettingNotificationSettingSchema
>

export const InstanceSettingAIProviderConfigSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The provider ID, unique within the setting. Generated when empty.',
    }),
  ),
  title: Schema.String.annotate({ description: 'Required. The display title.' }),
  type: Schema.Literals([
    'AI_PROVIDER_TYPE_UNSPECIFIED',
    'OPENAI',
    'GEMINI',
    'ANTHROPIC',
    'DEEPSEEK',
    'OPENROUTER',
    'OLLAMA',
    'OPENAI_COMPATIBLE',
    'ANTHROPIC_COMPATIBLE',
  ]).annotate({ description: 'Required. The service the provider connects to.' }),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The base URL of the provider API. Empty selects the type's default endpoint; a value equal to the default is\n stored as empty. Required for the *_COMPATIBLE types.\n\n An address without a path takes the path of the type's default endpoint, so http://host:11434 is stored as\n http://host:11434/v1 for OLLAMA. A trailing /v1 is dropped for the Anthropic types, whose API adds it.\n An endpoint with a query or fragment is refused.",
    }),
  ),
  apiKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The API key. Never returned. Required unless the type marks it optional. An empty value keeps the\n stored key while type and endpoint are unchanged; changing either requires the key again, so that it is never\n sent to a different service.',
      writeOnly: true,
    }),
  ),
  apiKeySet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether an API key is stored.',
      readOnly: true,
    }),
  ),
  apiKeyHint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A masked hint of the stored API key.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'AIProviderConfig is one connection to an AI provider.' })
  .annotate({ identifier: 'InstanceSetting_AIProviderConfig' })

export type InstanceSettingAIProviderConfig = Schema.Schema.Type<
  typeof InstanceSettingAIProviderConfigSchema
>

export const InstanceSettingTranscriptionConfigSchema = Schema.Struct({
  providerId: Schema.String.annotate({
    description: 'Required. The ID of an entry in AISetting.providers.',
  }),
  model: Schema.String.annotate({ description: "Required. The provider's model identifier." }),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ISO 639-1 language hint sent to the provider. Empty lets the provider detect the language.',
    }),
  ),
  prompt: Schema.optionalKey(
    Schema.String.annotate({ description: 'A spelling and vocabulary hint sent to the provider.' }),
  ),
})
  .annotate({
    description: 'TranscriptionConfig selects the provider and model for speech to text.',
  })
  .annotate({ identifier: 'InstanceSetting_TranscriptionConfig' })

export type InstanceSettingTranscriptionConfig = Schema.Schema.Type<
  typeof InstanceSettingTranscriptionConfigSchema
>

export const InstanceSettingTextGenerationConfigSchema = Schema.Struct({
  providerId: Schema.String.annotate({
    description: 'Required. The ID of an entry in AISetting.providers.',
  }),
  model: Schema.String.annotate({ description: "Required. The provider's model identifier." }),
})
  .annotate({
    description: 'TextGenerationConfig selects the provider and model for text generation.',
  })
  .annotate({ identifier: 'InstanceSetting_TextGenerationConfig' })

export type InstanceSettingTextGenerationConfig = Schema.Schema.Type<
  typeof InstanceSettingTextGenerationConfigSchema
>

export const InstanceSettingEmbeddingConfigSchema = Schema.Struct({
  providerId: Schema.String.annotate({
    description: 'Required. The ID of an entry in AISetting.providers.',
  }),
  model: Schema.String.annotate({ description: "Required. The provider's model identifier." }),
})
  .annotate({ description: 'EmbeddingConfig selects the provider and model for text embedding.' })
  .annotate({ identifier: 'InstanceSetting_EmbeddingConfig' })

export type InstanceSettingEmbeddingConfig = Schema.Schema.Type<
  typeof InstanceSettingEmbeddingConfigSchema
>

export const InstanceSettingAISettingSchema = Schema.Struct({
  providers: Schema.optionalKey(
    Schema.Array(InstanceSettingAIProviderConfigSchema).annotate({
      description: 'The provider connections the capabilities below can use.',
    }),
  ),
  transcription: Schema.optionalKey(
    InstanceSettingTranscriptionConfigSchema.annotate({
      description:
        'The speech-to-text capability, used by AIService.Transcribe. Unset turns it off.',
    }),
  ),
  textGeneration: Schema.optionalKey(
    InstanceSettingTextGenerationConfigSchema.annotate({
      description:
        'The text generation capability, used by AIService.SuggestTags. Unset turns it off.',
    }),
  ),
  embedding: Schema.optionalKey(
    InstanceSettingEmbeddingConfigSchema.annotate({
      description:
        'The text embedding capability, used by MemoService.SemanticSearchMemos. Unset turns it off and deletes\n the stored embeddings; setting it indexes every memo in the background.',
    }),
  ),
})
  .annotate({
    description:
      "AISetting is the instance's AI configuration: the provider connections, and the provider and model that\n serve each capability. Admin only. The setting is read and replaced whole.",
  })
  .annotate({ identifier: 'InstanceSetting_AISetting' })

export type InstanceSettingAISetting = Schema.Schema.Type<typeof InstanceSettingAISettingSchema>

export const InstanceSettingAccessSettingSchema = Schema.Struct({
  accessMode: Schema.optionalKey(
    Schema.Literals([
      'INSTANCE_ACCESS_MODE_UNSPECIFIED',
      'INSTANCE_ACCESS_MODE_PRIVATE',
      'INSTANCE_ACCESS_MODE_PUBLIC',
    ]).annotate({
      description:
        'Whether unauthenticated users may access instance content. Must be PRIVATE or PUBLIC on update.',
    }),
  ),
})
  .annotate({ description: 'AccessSetting is the instance access policy.' })
  .annotate({ identifier: 'InstanceSetting_AccessSetting' })

export type InstanceSettingAccessSetting = Schema.Schema.Type<
  typeof InstanceSettingAccessSettingSchema
>

export const UsageLimitsSettingUsageLimitSchema = Schema.Struct({
  users: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The users the entry applies to. Not repeated within an entry.\n Format: users/{user}',
    }),
  ),
  allUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the entry applies to every user. Exactly one entry has it, and\n it is the last entry. An entry has users or all_users, never both.',
    }),
  ),
  memoCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of memos the user may have created, comments and archived\n memos included.',
    }),
  ),
  memoContentBytes: Schema.optionalKey(
    Schema.String.annotate({ description: "The UTF-8 size in bytes of one memo's content." }),
  ),
  storageBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: "The total size in bytes of the user's uploads. External links do not\n count.",
    }),
  ),
  uploadBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The size in bytes of one uploaded file.' }),
  ),
})
  .annotate({
    description:
      'UsageLimit is one entry: who it applies to and the limit for each\n metric. An unset limit is unlimited, as is 0.',
  })
  .annotate({ identifier: 'UsageLimitsSetting_UsageLimit' })

export type UsageLimitsSettingUsageLimit = Schema.Schema.Type<
  typeof UsageLimitsSettingUsageLimitSchema
>

export const InstanceSettingUsageLimitsSettingSchema = Schema.Struct({
  limits: Schema.optionalKey(
    Schema.Array(UsageLimitsSettingUsageLimitSchema).annotate({
      description:
        'The entries, in the order they are checked. At most 100, naming at most\n 1,000 users in all.',
    }),
  ),
})
  .annotate({
    description:
      "UsageLimitsSetting is an ordered list of limit sets. The first entry that\n names a user is that user's limit set, whole. The last entry has all_users\n set and is the default. The setting is read and replaced whole. Admins\n are limited like everyone else.",
  })
  .annotate({ identifier: 'InstanceSetting_UsageLimitsSetting' })

export type InstanceSettingUsageLimitsSetting = Schema.Schema.Type<
  typeof InstanceSettingUsageLimitsSettingSchema
>

export const InstanceSettingSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the instance setting. {setting} is a Key value, such as GENERAL.\n Format: instance/settings/{setting}',
    }),
  ),
  generalSetting: Schema.optionalKey(
    InstanceSettingGeneralSettingSchema.annotate({
      description: 'The value of the GENERAL setting.',
    }),
  ),
  storageSetting: Schema.optionalKey(
    InstanceSettingStorageSettingSchema.annotate({
      description: 'The value of the STORAGE setting.',
    }),
  ),
  tagsSetting: Schema.optionalKey(
    InstanceSettingTagsSettingSchema.annotate({ description: 'The value of the TAGS setting.' }),
  ),
  notificationSetting: Schema.optionalKey(
    InstanceSettingNotificationSettingSchema.annotate({
      description: 'The value of the NOTIFICATION setting.',
    }),
  ),
  aiSetting: Schema.optionalKey(
    InstanceSettingAISettingSchema.annotate({ description: 'The value of the AI setting.' }),
  ),
  accessSetting: Schema.optionalKey(
    InstanceSettingAccessSettingSchema.annotate({
      description: 'The value of the ACCESS setting.',
    }),
  ),
  usageLimitsSetting: Schema.optionalKey(
    InstanceSettingUsageLimitsSettingSchema.annotate({
      description: 'The value of the USAGE_LIMITS setting.',
    }),
  ),
})
  .annotate({
    description: 'InstanceSetting is one group of instance-wide settings, selected by its key.',
  })
  .annotate({ identifier: 'InstanceSetting' })

export type InstanceSetting = Schema.Schema.Type<typeof InstanceSettingSchema>

export const BatchGetInstanceSettingsResponseSchema = Schema.Struct({
  instanceSettings: Schema.optionalKey(
    Schema.Array(InstanceSettingSchema).annotate({
      description: 'The instance settings, in the same order as the requested names.',
    }),
  ),
})
  .annotate({ description: 'Response message for InstanceService.BatchGetInstanceSettings.' })
  .annotate({ identifier: 'BatchGetInstanceSettingsResponse' })

export type BatchGetInstanceSettingsResponse = Schema.Schema.Type<
  typeof BatchGetInstanceSettingsResponseSchema
>

export const BatchGetLinkMetadataRequestSchema = Schema.Struct({
  urls: Schema.Array(Schema.String).annotate({
    description: 'Required. The link URLs. At most 10.',
  }),
})
  .annotate({ description: 'Request message for MemoService.BatchGetLinkMetadata.' })
  .annotate({ identifier: 'BatchGetLinkMetadataRequest' })

export type BatchGetLinkMetadataRequest = Schema.Schema.Type<
  typeof BatchGetLinkMetadataRequestSchema
>

export const LinkMetadataSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The link URL as given in the request.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The page title.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'The page description.' })),
  image: Schema.optionalKey(Schema.String.annotate({ description: 'The preview image URL.' })),
})
  .annotate({ description: 'LinkMetadata is the preview metadata of a web link.' })
  .annotate({ identifier: 'LinkMetadata' })

export type LinkMetadata = Schema.Schema.Type<typeof LinkMetadataSchema>

export const BatchGetLinkMetadataResponseSchema = Schema.Struct({
  linkMetadata: Schema.optionalKey(
    Schema.Array(LinkMetadataSchema).annotate({
      description: 'The link metadata, in the same order as the requested URLs.',
    }),
  ),
})
  .annotate({ description: 'Response message for MemoService.BatchGetLinkMetadata.' })
  .annotate({ identifier: 'BatchGetLinkMetadataResponse' })

export type BatchGetLinkMetadataResponse = Schema.Schema.Type<
  typeof BatchGetLinkMetadataResponseSchema
>

export const BatchGetUsersRequestSchema = Schema.Struct({
  names: Schema.Array(Schema.String).annotate({
    description:
      'Required. The resource names of the users to get. Empty and duplicate\n entries are ignored. At most 100 non-empty names are allowed.\n Format: users/{user}',
  }),
})
  .annotate({ description: 'Request message for UserService.BatchGetUsers.' })
  .annotate({ identifier: 'BatchGetUsersRequest' })

export type BatchGetUsersRequest = Schema.Schema.Type<typeof BatchGetUsersRequestSchema>

export const UserSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
    }),
  ),
  username: Schema.String.annotate({
    description: 'Required. The unique username, used to sign in.',
  }),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The display name of the user.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
    }),
  ),
  avatarUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The description of the user.' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Input only. The password of the user. Never returned.',
      writeOnly: true,
    }),
  ),
  role: Schema.Literals(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']).annotate({
    description: 'Required. The role of the user. Only admins can change it.',
  }),
  state: Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).annotate({
    description: 'Required. The state of the user. Only admins can change it.',
  }),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. The creation timestamp.', readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. The last update timestamp.', readOnly: true }),
  ),
})
  .annotate({ description: 'User is an account on the instance.' })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const BatchGetUsersResponseSchema = Schema.Struct({
  users: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({
      description: 'The active users that match the requested names.',
    }),
  ),
})
  .annotate({ description: 'Response message for UserService.BatchGetUsers.' })
  .annotate({ identifier: 'BatchGetUsersResponse' })

export type BatchGetUsersResponse = Schema.Schema.Type<typeof BatchGetUsersResponseSchema>

export const ConfigurationStatusManagedResourceSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name.\n Format: identity-providers/{idp}, instance/settings/{setting}, or users/{user}',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'The configuration file that declares the resource.' }),
  ),
  managedFields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The field paths, in JSON names, the configuration manages; "*" means the whole resource.',
    }),
  ),
  ignoredFields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The managed field paths the configuration does not write after creation, so the API accepts edits to them.',
    }),
  ),
})
  .annotate({ description: 'ManagedResource is one resource the configuration manages.' })
  .annotate({ identifier: 'ConfigurationStatus_ManagedResource' })

export type ConfigurationStatusManagedResource = Schema.Schema.Type<
  typeof ConfigurationStatusManagedResourceSchema
>

export const ConfigurationStatusSchema = Schema.Struct({
  serial: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The state record serial; zero before any apply has changed something.',
    }),
  ),
  configDigest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies the applied configuration, with sensitive values masked before hashing.',
    }),
  ),
  appliedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The apply path ("cli" or "startup") and the host of the last apply.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Memos version of the last apply.' }),
  ),
  managedResources: Schema.optionalKey(
    Schema.Array(ConfigurationStatusManagedResourceSchema).annotate({
      description: 'The resources the configuration manages.',
    }),
  ),
  applyTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the last apply that changed something ran.' }),
  ),
})
  .annotate({
    description: 'ConfigurationStatus is what declarative configuration manages on the instance.',
  })
  .annotate({ identifier: 'ConfigurationStatus' })

export type ConfigurationStatus = Schema.Schema.Type<typeof ConfigurationStatusSchema>

export const CreateLinkedIdentityRequestSchema = Schema.Struct({
  parent: Schema.String.annotate({
    description:
      'Required. The user who owns the linked identity. Must be the caller.\n Format: users/{user}',
  }),
  identityProvider: Schema.String.annotate({
    description: 'Required. The identity provider to link.\n Format: identity-providers/{idp}',
  }),
  code: Schema.String.annotate({
    description: 'Required. The authorization code from the identity provider.',
  }),
  redirectUri: Schema.String.annotate({
    description:
      "Required. The redirect URI used in the OAuth flow.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
  }),
  codeVerifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The PKCE code verifier used in the OAuth flow.',
    }),
  ),
})
  .annotate({ description: 'Request message for UserService.CreateLinkedIdentity.' })
  .annotate({ identifier: 'CreateLinkedIdentityRequest' })

export type CreateLinkedIdentityRequest = Schema.Schema.Type<
  typeof CreateLinkedIdentityRequestSchema
>

export const CreatePersonalAccessTokenRequestSchema = Schema.Struct({
  parent: Schema.String.annotate({
    description:
      'Required. The user who owns the token. Must be the caller.\n Format: users/{user}',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The description of the token.' }),
  ),
  expiresInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The lifetime of the token in days. 0 means the token never\n expires.',
    }),
  ),
})
  .annotate({ description: 'Request message for UserService.CreatePersonalAccessToken.' })
  .annotate({ identifier: 'CreatePersonalAccessTokenRequest' })

export type CreatePersonalAccessTokenRequest = Schema.Schema.Type<
  typeof CreatePersonalAccessTokenRequestSchema
>

export const PersonalAccessTokenSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the personal access token.\n Format: users/{user}/personalAccessTokens/{personal_access_token}',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The description of the token.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. The creation time.', readOnly: true }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Optional. The expiration time. Unset means the token never expires.',
    }),
  ),
  lastUseTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. The time the token was last used.', readOnly: true }),
  ),
})
  .annotate({
    description:
      'PersonalAccessToken is a long-lived token for API and script access.\n PATs are distinct from short-lived JWT access tokens used for session\n authentication.',
  })
  .annotate({ identifier: 'PersonalAccessToken' })

export type PersonalAccessToken = Schema.Schema.Type<typeof PersonalAccessTokenSchema>

export const CreatePersonalAccessTokenResponseSchema = Schema.Struct({
  personalAccessToken: Schema.optionalKey(
    PersonalAccessTokenSchema.annotate({ description: 'The personal access token metadata.' }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token value. This is the only time it is returned.',
    }),
  ),
})
  .annotate({ description: 'Response message for UserService.CreatePersonalAccessToken.' })
  .annotate({ identifier: 'CreatePersonalAccessTokenResponse' })

export type CreatePersonalAccessTokenResponse = Schema.Schema.Type<
  typeof CreatePersonalAccessTokenResponseSchema
>

export const DeclineSpaceInvitationRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
  }),
})
  .annotate({ description: 'Request message for SpaceService.DeclineSpaceInvitation.' })
  .annotate({ identifier: 'DeclineSpaceInvitationRequest' })

export type DeclineSpaceInvitationRequest = Schema.Schema.Type<
  typeof DeclineSpaceInvitationRequestSchema
>

export const EmbeddingIndexStatusSchema = Schema.Struct({
  memoCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of memos on the instance, comments and archived memos included.',
    }),
  ),
  indexedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of memos indexed with the current embedding model and text. Zero when the embedding capability\n is off.',
    }),
  ),
  lastFailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AI failure reason of the indexer's last failed provider call, as in the errors of AIService.SuggestTags.\n Empty when its last call succeeded or none has failed since the server started.",
    }),
  ),
  lastFailureTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the last failed provider call happened. Unset when last_failure_reason is empty.',
    }),
  ),
})
  .annotate({
    description:
      'EmbeddingIndexStatus is the progress of the index that MemoService.SemanticSearchMemos reads.',
  })
  .annotate({ identifier: 'EmbeddingIndexStatus' })

export type EmbeddingIndexStatus = Schema.Schema.Type<typeof EmbeddingIndexStatusSchema>

export const FieldMappingSchema = Schema.Struct({
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The claim that uniquely identifies the user. Sign-in fails when it is missing or empty.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The claim used as the display name. Falls back to the identifier when unset.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The claim used as the email address.' }),
  ),
  avatarUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The claim used as the avatar URL.' }),
  ),
})
  .annotate({
    description:
      'FieldMapping maps user info claims of an OAuth2 identity provider to user fields.\n Each field holds the name of a claim.',
  })
  .annotate({ identifier: 'FieldMapping' })

export type FieldMapping = Schema.Schema.Type<typeof FieldMappingSchema>

export const GetCurrentUserResponseSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema.annotate({ description: 'The authenticated user.' })),
})
  .annotate({ description: 'Response message for AuthService.GetCurrentUser.' })
  .annotate({ identifier: 'GetCurrentUserResponse' })

export type GetCurrentUserResponse = Schema.Schema.Type<typeof GetCurrentUserResponseSchema>

export const GetUserWebhookSigningSecretResponseSchema = Schema.Struct({
  signingSecret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The signing secret, in the Standard Webhooks "whsec_<base64>" form.',
    }),
  ),
})
  .annotate({ description: 'Response message for UserService.GetUserWebhookSigningSecret.' })
  .annotate({ identifier: 'GetUserWebhookSigningSecretResponse' })

export type GetUserWebhookSigningSecretResponse = Schema.Schema.Type<
  typeof GetUserWebhookSigningSecretResponseSchema
>

export const GoogleProtobufAnySchema = Schema.Struct({
  '@type': Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the serialized message.' }),
  ),
})
  .annotate({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  })
  .annotate({ identifier: 'GoogleProtobufAny' })

export type GoogleProtobufAny = Schema.Schema.Type<typeof GoogleProtobufAnySchema>

export const OAuth2ConfigSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String.annotate({ description: 'The OAuth2 client ID.' })),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The OAuth2 client secret. Write-only: it is never returned in responses.',
    }),
  ),
  authUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The authorization endpoint URL.' }),
  ),
  tokenUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token endpoint URL, used to exchange the authorization code for an access token.',
    }),
  ),
  userInfoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user info endpoint URL, used to fetch the claims of the signed-in user.',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The scopes to request.' }),
  ),
  fieldMapping: Schema.optionalKey(
    FieldMappingSchema.annotate({ description: 'How user info claims map to user fields.' }),
  ),
})
  .annotate({ description: 'OAuth2Config is the configuration of an OAuth2 identity provider.' })
  .annotate({ identifier: 'OAuth2Config' })

export type OAuth2Config = Schema.Schema.Type<typeof OAuth2ConfigSchema>

export const IdentityProviderConfigSchema = Schema.Struct({
  oauth2Config: Schema.optionalKey(
    OAuth2ConfigSchema.annotate({
      description: 'The configuration of an OAuth2 identity provider.',
    }),
  ),
})
  .annotate({
    description:
      'IdentityProviderConfig is the type-specific configuration of an identity provider.',
  })
  .annotate({ identifier: 'IdentityProviderConfig' })

export type IdentityProviderConfig = Schema.Schema.Type<typeof IdentityProviderConfigSchema>

export const IdentityProviderSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
    }),
  ),
  type: Schema.Literals(['TYPE_UNSPECIFIED', 'OAUTH2']).annotate({
    description: 'Required. The type of the identity provider.',
  }),
  title: Schema.String.annotate({
    description: 'Required. The display title of the identity provider.',
  }),
  identifierFilter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
    }),
  ),
  config: IdentityProviderConfigSchema.annotate({
    description: 'Required. The type-specific configuration of the identity provider.',
  }),
})
  .annotate({
    description: 'IdentityProvider is an external identity provider users can sign in with.',
  })
  .annotate({ identifier: 'IdentityProvider' })

export type IdentityProvider = Schema.Schema.Type<typeof IdentityProviderSchema>

export const ImportMemosIssueSchema = Schema.Struct({
  memoUid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The archive memo UID the issue concerns, if any.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the issue.' }),
  ),
})
  .annotate({
    description:
      'ImportMemosIssue is one warning or failure of an import, tied to the memo\n UID from the archive when there is one.',
  })
  .annotate({ identifier: 'ImportMemosIssue' })

export type ImportMemosIssue = Schema.Schema.Type<typeof ImportMemosIssueSchema>

export const ImportMemosPlanSchema = Schema.Struct({
  exportTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the archive was written.' }),
  ),
  exporter: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of the user who exported the archive.' }),
  ),
  generator: Schema.optionalKey(
    Schema.String.annotate({ description: 'The software that wrote the archive.' }),
  ),
  memoCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of memo records in the archive.',
    }),
  ),
  attachmentCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of attachment files in the archive.',
    }),
  ),
  new: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Memos whose UID nobody on the instance holds.',
    }),
  ),
  existing: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Memos the user already holds; the conflict policy applies to them.',
    }),
  ),
  renamed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Memos whose UID another account holds; they are imported under fresh UIDs.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(ImportMemosIssueSchema).annotate({
      description: 'Deviations the archive reader corrected while validating.',
    }),
  ),
})
  .annotate({ description: 'ImportMemosPlan describes what importing a staged archive would do.' })
  .annotate({ identifier: 'ImportMemosPlan' })

export type ImportMemosPlan = Schema.Schema.Type<typeof ImportMemosPlanSchema>

export const ImportMemosReportSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of memos created.' }),
  ),
  updated: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of existing memos replaced under the REPLACE policy.',
    }),
  ),
  skipped: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of existing memos left untouched under the SKIP policy.',
    }),
  ),
  failed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of memos that could not be imported.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(ImportMemosIssueSchema).annotate({
      description: 'Deviations the importer corrected or tolerated.',
    }),
  ),
  failures: Schema.optionalKey(
    Schema.Array(ImportMemosIssueSchema).annotate({
      description: 'One entry per failed memo, with the reason.',
    }),
  ),
})
  .annotate({ description: 'ImportMemosReport is the outcome of an import.' })
  .annotate({ identifier: 'ImportMemosReport' })

export type ImportMemosReport = Schema.Schema.Type<typeof ImportMemosReportSchema>

export const ImportMemosSpecSchema = Schema.Struct({
  totalSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Total size of the archive in bytes.' }),
  ),
})
  .annotate({ description: 'ImportMemosSpec describes a new memo import upload.' })
  .annotate({ identifier: 'ImportMemosSpec' })

export type ImportMemosSpec = Schema.Schema.Type<typeof ImportMemosSpecSchema>

export const ImportMemosRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Required. The user who receives the memos. Must be the caller.\n Format: users/{user}',
  }),
  spec: Schema.optionalKey(
    ImportMemosSpecSchema.annotate({
      description: 'Starts a new upload. The same call may also carry data and finish_write.',
    }),
  ),
  uploadId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continues the upload identified by a previous response.',
    }),
  ),
  writeOffset: Schema.String.annotate({
    description:
      'Required. Zero-based byte offset at which data is written. Must equal the\n committed size, except when retrying the most recently accepted chunk\n with identical bytes and offset, which is accepted without writing again.',
  }),
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Archive bytes, at most max_chunk_size long. With no data and\n finish_write false, the call reports progress without writing, and\n write_offset is ignored.',
    }),
  ),
  finishWrite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Finish the upload after writing data. The committed size must\n then equal total_size. The archive is validated and, unless\n validate_only is set, imported. Any later call for an imported upload\n returns the same report.',
    }),
  ),
  conflictPolicy: Schema.optionalKey(
    Schema.Literals(['CONFLICT_POLICY_UNSPECIFIED', 'SKIP', 'REPLACE', 'DUPLICATE']).annotate({
      description: 'Optional. Read on the finishing call that imports. Unspecified means SKIP.',
    }),
  ),
  validateOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. On a finishing call, validate the archive and return the plan\n without importing. The upload stays staged so a later finishing call can\n import it.',
    }),
  ),
})
  .annotate({ description: 'Request message for UserService.ImportMemos.' })
  .annotate({ identifier: 'ImportMemosRequest' })

export type ImportMemosRequest = Schema.Schema.Type<typeof ImportMemosRequestSchema>

export const ImportMemosResponseSchema = Schema.Struct({
  uploadId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Opaque ID for subsequent calls. This is not a resource name.',
    }),
  ),
  committedSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of archive bytes committed so far.' }),
  ),
  maxChunkSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of data bytes accepted in one call.',
    }),
  ),
  plan: Schema.optionalKey(
    ImportMemosPlanSchema.annotate({
      description: 'What the import would do. Set by a finishing call with validate_only.',
    }),
  ),
  report: Schema.optionalKey(
    ImportMemosReportSchema.annotate({
      description: 'What the import did. Set by a finishing call that imported.',
    }),
  ),
})
  .annotate({ description: 'Response message for UserService.ImportMemos.' })
  .annotate({ identifier: 'ImportMemosResponse' })

export type ImportMemosResponse = Schema.Schema.Type<typeof ImportMemosResponseSchema>

export const InstanceProfileChallengeSchema = Schema.Struct({
  provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The challenge provider, which selects the widget the web app renders.',
    }),
  ),
  siteKey: Schema.optionalKey(
    Schema.String.annotate({ description: "The provider's public site key for the widget." }),
  ),
})
  .annotate({ description: 'Challenge describes a proof-of-humanity challenge widget.' })
  .annotate({ identifier: 'InstanceProfile_Challenge' })

export type InstanceProfileChallenge = Schema.Schema.Type<typeof InstanceProfileChallengeSchema>

export const InstanceProfileAIFeaturesSchema = Schema.Struct({
  transcription: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether AIService.Transcribe is available.' }),
  ),
  tagSuggestions: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether AIService.SuggestTags is available.' }),
  ),
  semanticSearch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether MemoService.SemanticSearchMemos is available.',
    }),
  ),
})
  .annotate({ description: 'AIFeatures says which AI features the instance can serve.' })
  .annotate({ identifier: 'InstanceProfile_AIFeatures' })

export type InstanceProfileAIFeatures = Schema.Schema.Type<typeof InstanceProfileAIFeaturesSchema>

export const InstanceProfileSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the running server.' }),
  ),
  commit: Schema.optionalKey(
    Schema.String.annotate({ description: 'The build commit of the running server.' }),
  ),
  demo: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the instance runs in demo mode.' }),
  ),
  instanceUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The configured URL of the instance.' }),
  ),
  accessMode: Schema.optionalKey(
    Schema.Literals([
      'INSTANCE_ACCESS_MODE_UNSPECIFIED',
      'INSTANCE_ACCESS_MODE_PRIVATE',
      'INSTANCE_ACCESS_MODE_PUBLIC',
    ]).annotate({ description: 'Whether unauthenticated users may access instance content.' }),
  ),
  needsSetup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the instance has no users yet and requires initial setup (creating the first admin account).\n Unlike a null admin, this stays false once any user exists, so an instance that has lost its admins is not\n mistaken for a fresh install.',
    }),
  ),
  admin: Schema.optionalKey(
    UserSchema.annotate({
      description:
        "The first administrator of the instance, for display purposes.\n Only set for signed-in callers; anonymous requests never receive it, so the admin's login identifier is not\n disclosed before authentication. May also be null on an instance that has lost all admins; use needs_setup to\n determine whether initial setup is required.",
    }),
  ),
  challenge: Schema.optionalKey(
    InstanceProfileChallengeSchema.annotate({
      description:
        'The proof-of-humanity challenge required on signup and password sign-in.\n Absent when none is configured, which is the case on every self-hosted instance.',
    }),
  ),
  aiFeatures: Schema.optionalKey(
    InstanceProfileAIFeaturesSchema.annotate({
      description:
        'The AI features that are ready to use, derived from the AI setting.\n Only set for signed-in callers.',
    }),
  ),
})
  .annotate({ description: 'InstanceProfile is the basic information about the instance.' })
  .annotate({ identifier: 'InstanceProfile' })

export type InstanceProfile = Schema.Schema.Type<typeof InstanceProfileSchema>

export const InstanceStatsDatabaseStatsSchema = Schema.Struct({
  driver: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The database driver: "sqlite", "mysql" or "postgres".',
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The database size in bytes. -1 if unavailable.' }),
  ),
})
  .annotate({ description: 'DatabaseStats is the database size statistics.' })
  .annotate({ identifier: 'InstanceStats_DatabaseStats' })

export type InstanceStatsDatabaseStats = Schema.Schema.Type<typeof InstanceStatsDatabaseStatsSchema>

export const InstanceStatsSchema = Schema.Struct({
  database: Schema.optionalKey(
    InstanceStatsDatabaseStatsSchema.annotate({ description: 'The database size statistics.' }),
  ),
  localStorageBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The recursive size of the data directory in bytes. -1 if unavailable.',
    }),
  ),
  generatedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time the snapshot was generated on the server.' }),
  ),
})
  .annotate({ description: "InstanceStats is a snapshot of the instance's resource usage." })
  .annotate({ identifier: 'InstanceStats' })

export type InstanceStats = Schema.Schema.Type<typeof InstanceStatsSchema>

export const LinkedIdentitySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the linked identity. {linked_identity} is\n the ID of the identity provider.\n Format: users/{user}/linkedIdentities/{linked_identity}',
    }),
  ),
  identityProvider: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the identity provider.\n Format: identity-providers/{idp}',
      readOnly: true,
    }),
  ),
  externalUid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The external user identifier from the identity provider: the subject that\n signs in as this user. Set by signing in through the provider, or declared\n in a configuration file for a declared user.',
    }),
  ),
})
  .annotate({ description: 'LinkedIdentity is an SSO identity linked to a user account.' })
  .annotate({ identifier: 'LinkedIdentity' })

export type LinkedIdentity = Schema.Schema.Type<typeof LinkedIdentitySchema>

export const ListAIProviderModelsResponseSchema = Schema.Struct({
  models: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The model identifiers the provider reports, sorted. Empty when the provider does not list its models.',
    }),
  ),
})
  .annotate({ description: 'Response message for AIService.ListAIProviderModels.' })
  .annotate({ identifier: 'ListAIProviderModelsResponse' })

export type ListAIProviderModelsResponse = Schema.Schema.Type<
  typeof ListAIProviderModelsResponseSchema
>

export const ListAIProviderTypesResponseSchema = Schema.Struct({
  providerTypes: Schema.optionalKey(
    Schema.Array(AIProviderTypeInfoSchema).annotate({
      description: 'Every supported type, in the order a picker should offer them.',
    }),
  ),
})
  .annotate({ description: 'Response message for AIService.ListAIProviderTypes.' })
  .annotate({ identifier: 'ListAIProviderTypesResponse' })

export type ListAIProviderTypesResponse = Schema.Schema.Type<
  typeof ListAIProviderTypesResponseSchema
>

export const ListAttachmentsResponseSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({ description: 'The attachments.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for AttachmentService.ListAttachments.' })
  .annotate({ identifier: 'ListAttachmentsResponse' })

export type ListAttachmentsResponse = Schema.Schema.Type<typeof ListAttachmentsResponseSchema>

export const ListIdentityProvidersResponseSchema = Schema.Struct({
  identityProviders: Schema.optionalKey(
    Schema.Array(IdentityProviderSchema).annotate({ description: 'The identity providers.' }),
  ),
})
  .annotate({ description: 'Response message for IdentityProviderService.ListIdentityProviders.' })
  .annotate({ identifier: 'ListIdentityProvidersResponse' })

export type ListIdentityProvidersResponse = Schema.Schema.Type<
  typeof ListIdentityProvidersResponseSchema
>

export const ListLinkedIdentitiesResponseSchema = Schema.Struct({
  linkedIdentities: Schema.optionalKey(
    Schema.Array(LinkedIdentitySchema).annotate({ description: 'The linked identities.' }),
  ),
})
  .annotate({ description: 'Response message for UserService.ListLinkedIdentities.' })
  .annotate({ identifier: 'ListLinkedIdentitiesResponse' })

export type ListLinkedIdentitiesResponse = Schema.Schema.Type<
  typeof ListLinkedIdentitiesResponseSchema
>

export const ListMemoAttachmentsResponseSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({ description: 'The attachments.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for MemoService.ListMemoAttachments.' })
  .annotate({ identifier: 'ListMemoAttachmentsResponse' })

export type ListMemoAttachmentsResponse = Schema.Schema.Type<
  typeof ListMemoAttachmentsResponseSchema
>

export const ReactionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the reaction.\n Format: memos/{memo}/reactions/{reaction}',
      readOnly: true,
    }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the creator.\n Format: users/{user}',
      readOnly: true,
    }),
  ),
  reactionType: Schema.String.annotate({
    description: 'Required. The reaction, such as an emoji ("👍", "❤️", "😄").',
  }),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. The creation time.', readOnly: true }),
  ),
})
  .annotate({ description: 'Reaction is a reaction a user leaves on a memo.' })
  .annotate({ identifier: 'Reaction' })

export type Reaction = Schema.Schema.Type<typeof ReactionSchema>

export const ListMemoReactionsResponseSchema = Schema.Struct({
  reactions: Schema.optionalKey(
    Schema.Array(ReactionSchema).annotate({ description: 'The reactions.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for MemoService.ListMemoReactions.' })
  .annotate({ identifier: 'ListMemoReactionsResponse' })

export type ListMemoReactionsResponse = Schema.Schema.Type<typeof ListMemoReactionsResponseSchema>

export const MemoRelationMemoRefSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
  }),
  snippet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A plain-text snippet of the memo content. Empty in\n ListMemos responses.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'MemoRef identifies a memo in a relation.' })
  .annotate({ identifier: 'MemoRelation_MemoRef' })

export type MemoRelationMemoRef = Schema.Schema.Type<typeof MemoRelationMemoRefSchema>

export const MemoRelationSchema = Schema.Struct({
  memo: MemoRelationMemoRefSchema.annotate({
    description: 'Required. The source memo of the relation.',
  }),
  relatedMemo: MemoRelationMemoRefSchema.annotate({
    description: 'Required. The target memo of the relation.',
  }),
  type: Schema.Literals(['TYPE_UNSPECIFIED', 'REFERENCE']).annotate({
    description: 'Required. The type of the relation.',
  }),
})
  .annotate({ description: 'MemoRelation is a directed link from one memo to another.' })
  .annotate({ identifier: 'MemoRelation' })

export type MemoRelation = Schema.Schema.Type<typeof MemoRelationSchema>

export const ListMemoRelationsResponseSchema = Schema.Struct({
  relations: Schema.optionalKey(
    Schema.Array(MemoRelationSchema).annotate({ description: 'The relations.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for MemoService.ListMemoRelations.' })
  .annotate({ identifier: 'ListMemoRelationsResponse' })

export type ListMemoRelationsResponse = Schema.Schema.Type<typeof ListMemoRelationsResponseSchema>

export const MemoShareSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the share. The {share} segment is the\n opaque token used in the share URL.\n Format: memos/{memo}/shares/{share}',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. The creation time.', readOnly: true }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Optional. The time after which the share link stops working. Must be in\n the future when set. If unset, the link never expires.',
    }),
  ),
})
  .annotate({
    description:
      'MemoShare is an access grant that permits read-only access to a memo via an\n opaque bearer token.',
  })
  .annotate({ identifier: 'MemoShare' })

export type MemoShare = Schema.Schema.Type<typeof MemoShareSchema>

export const ListMemoSharesResponseSchema = Schema.Struct({
  memoShares: Schema.optionalKey(
    Schema.Array(MemoShareSchema).annotate({ description: 'The share links.' }),
  ),
})
  .annotate({ description: 'Response message for MemoService.ListMemoShares.' })
  .annotate({ identifier: 'ListMemoSharesResponse' })

export type ListMemoSharesResponse = Schema.Schema.Type<typeof ListMemoSharesResponseSchema>

export const MemoViewIconSchema = Schema.Struct({
  emoji: Schema.optionalKey(Schema.String.annotate({ description: 'A Unicode emoji sequence.' })),
  lucide: Schema.optionalKey(
    Schema.String.annotate({ description: 'A canonical Lucide icon name, such as "leaf".' }),
  ),
}).annotate({ identifier: 'MemoView_Icon' })

export type MemoViewIcon = Schema.Schema.Type<typeof MemoViewIconSchema>

export const MemoViewSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
    }),
  ),
  title: Schema.String.annotate({ description: 'Required. The title of the memo view.' }),
  filter: Schema.String.annotate({
    description:
      'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
  }),
  icon: Schema.optionalKey(
    MemoViewIconSchema.annotate({
      description:
        'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
    }),
  ),
})
  .annotate({ description: "MemoView is a user's saved memo filter." })
  .annotate({ identifier: 'MemoView' })

export type MemoView = Schema.Schema.Type<typeof MemoViewSchema>

export const ListMemoViewsResponseSchema = Schema.Struct({
  memoViews: Schema.optionalKey(
    Schema.Array(MemoViewSchema).annotate({ description: 'The memo views.' }),
  ),
})
  .annotate({ description: 'Response message for UserService.ListMemoViews.' })
  .annotate({ identifier: 'ListMemoViewsResponse' })

export type ListMemoViewsResponse = Schema.Schema.Type<typeof ListMemoViewsResponseSchema>

export const LocationSchema = Schema.Struct({
  placeholder: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A human-readable label for the location.' }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Optional. The latitude of the location.' }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Optional. The longitude of the location.' }),
  ),
})
  .annotate({ description: 'Location is a geographic location attached to a memo.' })
  .annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const MemoPropertySchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text of the H1 heading when it is the first block of the content.',
    }),
  ),
  hasLink: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the content contains a link.' }),
  ),
  hasCode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the content contains inline code or a code block.',
    }),
  ),
  hasTaskList: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the content contains a task list.' }),
  ),
  hasIncompleteTasks: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the content contains an unchecked task.' }),
  ),
  hasInlineImage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the content contains a Markdown image.' }),
  ),
})
  .annotate({ description: 'Property holds properties computed from the memo content.' })
  .annotate({ identifier: 'Memo_Property' })

export type MemoProperty = Schema.Schema.Type<typeof MemoPropertySchema>

export const MemoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
    }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the creator.\n Format: users/{user}',
      readOnly: true,
    }),
  ),
  space: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
    }),
  ),
  content: Schema.String.annotate({
    description:
      "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
  }),
  location: Schema.optionalKey(
    LocationSchema.annotate({ description: 'Optional. The location of the memo.' }),
  ),
  visibility: Schema.Literals([
    'VISIBILITY_UNSPECIFIED',
    'PRIVATE',
    'PROTECTED',
    'PUBLIC',
    'SPACE',
  ]).annotate({
    description:
      'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
  }),
  state: Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).annotate({
    description:
      'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
  }),
  pinned: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
    }),
  ),
  attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'Optional. The attachments of the memo. Setting it replaces the full set.',
    }),
  ),
  relations: Schema.optionalKey(
    Schema.Array(MemoRelationSchema).annotate({
      description: 'Optional. The relations of the memo in both directions.',
    }),
  ),
  reactions: Schema.optionalKey(
    Schema.Array(ReactionSchema).annotate({
      description: 'Output only. The reactions to the memo.',
      readOnly: true,
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The tags extracted from the content.',
      readOnly: true,
    }),
  ),
  property: Schema.optionalKey(
    MemoPropertySchema.annotate({
      description: 'Output only. The properties computed from the content.',
      readOnly: true,
    }),
  ),
  snippet: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A plain-text snippet of the content.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Optional. The creation time. Defaults to the current time when unset on\n creation.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Optional. The last update time. Defaults to the current time when unset on\n creation.',
    }),
  ),
  commentCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The number of comments directly on this memo that the caller\n can read.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Memo is a Markdown note written by a user.' })
  .annotate({ identifier: 'Memo' })

export type Memo = Schema.Schema.Type<typeof MemoSchema>

export const ListMemosResponseSchema = Schema.Struct({
  memos: Schema.optionalKey(Schema.Array(MemoSchema).annotate({ description: 'The memos.' })),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for MemoService.ListMemos.' })
  .annotate({ identifier: 'ListMemosResponse' })

export type ListMemosResponse = Schema.Schema.Type<typeof ListMemosResponseSchema>

export const ListPersonalAccessTokensResponseSchema = Schema.Struct({
  personalAccessTokens: Schema.optionalKey(
    Schema.Array(PersonalAccessTokenSchema).annotate({
      description: 'The personal access tokens, without their token values.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for UserService.ListPersonalAccessTokens.' })
  .annotate({ identifier: 'ListPersonalAccessTokensResponse' })

export type ListPersonalAccessTokensResponse = Schema.Schema.Type<
  typeof ListPersonalAccessTokensResponseSchema
>

export const SpaceIconSchema = Schema.Struct({
  emoji: Schema.optionalKey(Schema.String.annotate({ description: 'A Unicode emoji sequence.' })),
  lucide: Schema.optionalKey(
    Schema.String.annotate({ description: 'A canonical Lucide icon name, such as "leaf".' }),
  ),
})
  .annotate({ description: 'Icon is the display icon of a space.' })
  .annotate({ identifier: 'Space_Icon' })

export type SpaceIcon = Schema.Schema.Type<typeof SpaceIconSchema>

export const SpaceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier. The resource name of the space.\n Format: spaces/{space}',
    }),
  ),
  title: Schema.String.annotate({ description: 'Required. The human-readable title.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A description of the space.' }),
  ),
  icon: Schema.optionalKey(
    SpaceIconSchema.annotate({
      description:
        'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
    }),
  ),
  currentUserRole: Schema.optionalKey(
    Schema.Literals(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']).annotate({
      description:
        "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
      readOnly: true,
    }),
  ),
  memberCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Space is a collaboration boundary for placed memos.' })
  .annotate({ identifier: 'Space' })

export type Space = Schema.Schema.Type<typeof SpaceSchema>

export const SpaceInvitationSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Identifier. The resource name of the invitation. The invitation segment\n is the invitee's username.\n Format: spaces/{space}/invitations/{invitation}",
    }),
  ),
  invitee: Schema.String.annotate({
    description: 'Required. The invited user.\n Format: users/{user}',
  }),
  role: Schema.Literals(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']).annotate({
    description: 'Required. The role the user receives after accepting the invitation.',
  }),
  space: Schema.optionalKey(
    SpaceSchema.annotate({
      description:
        'Output only. The space the user is invited to, as metadata only. This lets\n an invitee understand the invitation without membership-based GetSpace\n access.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'SpaceInvitation is a pending invitation for an existing user to join a space.',
  })
  .annotate({ identifier: 'SpaceInvitation' })

export type SpaceInvitation = Schema.Schema.Type<typeof SpaceInvitationSchema>

export const ListSpaceInvitationsResponseSchema = Schema.Struct({
  spaceInvitations: Schema.optionalKey(
    Schema.Array(SpaceInvitationSchema).annotate({
      description: 'The pending invitations for the space.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for SpaceService.ListSpaceInvitations.' })
  .annotate({ identifier: 'ListSpaceInvitationsResponse' })

export type ListSpaceInvitationsResponse = Schema.Schema.Type<
  typeof ListSpaceInvitationsResponseSchema
>

export const SpaceMemberSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Identifier. The resource name of the membership. The member segment is\n the member's username.\n Format: spaces/{space}/members/{member}",
    }),
  ),
  user: Schema.String.annotate({
    description: 'Required. The member user.\n Format: users/{user}',
  }),
  role: Schema.Literals(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']).annotate({
    description: "Required. The member's role within this space.",
  }),
})
  .annotate({ description: "SpaceMember is a user's membership and governance role in a space." })
  .annotate({ identifier: 'SpaceMember' })

export type SpaceMember = Schema.Schema.Type<typeof SpaceMemberSchema>

export const ListSpaceMembersResponseSchema = Schema.Struct({
  spaceMembers: Schema.optionalKey(
    Schema.Array(SpaceMemberSchema).annotate({ description: 'The members of the space.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for SpaceService.ListSpaceMembers.' })
  .annotate({ identifier: 'ListSpaceMembersResponse' })

export type ListSpaceMembersResponse = Schema.Schema.Type<typeof ListSpaceMembersResponseSchema>

export const ListSpacesResponseSchema = Schema.Struct({
  spaces: Schema.optionalKey(
    Schema.Array(SpaceSchema).annotate({
      description: 'The spaces of which the caller is a member.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for SpaceService.ListSpaces.' })
  .annotate({ identifier: 'ListSpacesResponse' })

export type ListSpacesResponse = Schema.Schema.Type<typeof ListSpacesResponseSchema>

export const UserNotificationMemoCommentPayloadSchema = Schema.Struct({
  memo: Schema.optionalKey(
    Schema.String.annotate({ description: 'The comment memo.\n Format: memos/{memo}' }),
  ),
  relatedMemo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The memo that was commented on.\n Format: memos/{memo}',
    }),
  ),
  memoSnippet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Preview text of the comment memo.' }),
  ),
  relatedMemoSnippet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Preview text of the related memo.' }),
  ),
})
  .annotate({ description: 'MemoCommentPayload holds the details of a MEMO_COMMENT notification.' })
  .annotate({ identifier: 'UserNotification_MemoCommentPayload' })

export type UserNotificationMemoCommentPayload = Schema.Schema.Type<
  typeof UserNotificationMemoCommentPayloadSchema
>

export const UserNotificationMemoMentionPayloadSchema = Schema.Struct({
  memo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The memo that contains the mention.\n Format: memos/{memo}',
    }),
  ),
  relatedMemo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The related parent memo when the mention was created in a comment.\n Format: memos/{memo}',
    }),
  ),
  memoSnippet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Preview text of the memo that contains the mention.' }),
  ),
  relatedMemoSnippet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Preview text of the related parent memo.' }),
  ),
})
  .annotate({ description: 'MemoMentionPayload holds the details of a MEMO_MENTION notification.' })
  .annotate({ identifier: 'UserNotification_MemoMentionPayload' })

export type UserNotificationMemoMentionPayload = Schema.Schema.Type<
  typeof UserNotificationMemoMentionPayloadSchema
>

export const UserNotificationSpaceInvitationPayloadSchema = Schema.Struct({
  spaceInvitation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation.\n Format: spaces/{space}/invitations/{invitation}',
    }),
  ),
  space: Schema.optionalKey(
    SpaceSchema.annotate({ description: 'The read-only Space summary carried by the invitation.' }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']).annotate({
      description: 'The role the invitation offers.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'ACCEPTED']).annotate({
      description: 'The current state of the invitation for the receiver.',
    }),
  ),
})
  .annotate({
    description: 'SpaceInvitationPayload holds the details of a SPACE_INVITATION\n notification.',
  })
  .annotate({ identifier: 'UserNotification_SpaceInvitationPayload' })

export type UserNotificationSpaceInvitationPayload = Schema.Schema.Type<
  typeof UserNotificationSpaceInvitationPayloadSchema
>

export const UserNotificationSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the notification.\n Format: users/{user}/notifications/{notification}',
      readOnly: true,
    }),
  ),
  sender: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The user who caused the notification.\n Format: users/{user}',
      readOnly: true,
    }),
  ),
  senderUser: Schema.optionalKey(
    UserSchema.annotate({ description: 'Output only. The sender user details.', readOnly: true }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'MEMO_COMMENT',
      'MEMO_MENTION',
      'SPACE_INVITATION',
    ]).annotate({ description: 'Output only. The type of the notification.', readOnly: true }),
  ),
  memoComment: Schema.optionalKey(
    UserNotificationMemoCommentPayloadSchema.annotate({
      description: 'Output only. Details of a MEMO_COMMENT notification.',
      readOnly: true,
    }),
  ),
  memoMention: Schema.optionalKey(
    UserNotificationMemoMentionPayloadSchema.annotate({
      description: 'Output only. Details of a MEMO_MENTION notification.',
      readOnly: true,
    }),
  ),
  spaceInvitation: Schema.optionalKey(
    UserNotificationSpaceInvitationPayloadSchema.annotate({
      description: 'Output only. Details of a SPACE_INVITATION notification.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['STATUS_UNSPECIFIED', 'UNREAD', 'ARCHIVED']).annotate({
      description: 'Optional. The status of the notification.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Output only. The creation timestamp.', readOnly: true }),
  ),
})
  .annotate({ description: 'UserNotification is a notification delivered to a user.' })
  .annotate({ identifier: 'UserNotification' })

export type UserNotification = Schema.Schema.Type<typeof UserNotificationSchema>

export const ListUserNotificationsResponseSchema = Schema.Struct({
  notifications: Schema.optionalKey(
    Schema.Array(UserNotificationSchema).annotate({ description: 'The notifications.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for UserService.ListUserNotifications.' })
  .annotate({ identifier: 'ListUserNotificationsResponse' })

export type ListUserNotificationsResponse = Schema.Schema.Type<
  typeof ListUserNotificationsResponseSchema
>

export const UserSettingGeneralSettingSchema = Schema.Struct({
  locale: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The preferred locale of the user.' }),
  ),
  memoVisibility: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The default visibility of new memos: PRIVATE, PROTECTED or\n PUBLIC.',
    }),
  ),
  theme: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The preferred theme of the user. This references a CSS file in\n the web/public/themes/ directory. If not set, the default theme is used.',
    }),
  ),
  saveMediaMetadata: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether the official client should save metadata from future\n media uploads.',
    }),
  ),
})
  .annotate({ description: 'GeneralSetting holds general user preferences.' })
  .annotate({ identifier: 'UserSetting_GeneralSetting' })

export type UserSettingGeneralSetting = Schema.Schema.Type<typeof UserSettingGeneralSettingSchema>

export const UserWebhookSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-readable name for the webhook.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL the webhook request is sent to. Required on create.',
    }),
  ),
  signingSecret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
      writeOnly: true,
    }),
  ),
  signingSecretSet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether a signing secret is configured for this webhook.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Output only. The creation timestamp. Currently never set.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Output only. The last update timestamp. Currently never set.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'UserWebhook is a webhook owned by a user.' })
  .annotate({ identifier: 'UserWebhook' })

export type UserWebhook = Schema.Schema.Type<typeof UserWebhookSchema>

export const UserSettingWebhooksSettingSchema = Schema.Struct({
  webhooks: Schema.optionalKey(
    Schema.Array(UserWebhookSchema).annotate({ description: "The user's webhooks." }),
  ),
})
  .annotate({ description: "WebhooksSetting holds a user's webhooks." })
  .annotate({ identifier: 'UserSetting_WebhooksSetting' })

export type UserSettingWebhooksSetting = Schema.Schema.Type<typeof UserSettingWebhooksSettingSchema>

export const UserSettingTagMetadataSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'Optional. The background color of the tag label. When unset, the default\n tag color is used.',
    }),
  ),
  blurContent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether memos with this tag have their content blurred.',
    }),
  ),
})
  .annotate({ description: 'TagMetadata holds user-specific display rules for a tag.' })
  .annotate({ identifier: 'UserSetting_TagMetadata' })

export type UserSettingTagMetadata = Schema.Schema.Type<typeof UserSettingTagMetadataSchema>

export const UserSettingTagsSettingSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Record(Schema.String, UserSettingTagMetadataSchema).annotate({
      description:
        'Optional. Map of tag name pattern to tag metadata. Each key is treated as\n an anchored regular expression (^pattern$).',
    }),
  ),
})
  .annotate({ description: 'TagsSetting holds user-specific tag metadata.' })
  .annotate({ identifier: 'UserSetting_TagsSetting' })

export type UserSettingTagsSetting = Schema.Schema.Type<typeof UserSettingTagsSettingSchema>

export const UserSettingEditorSettingSchema = Schema.Struct({
  sourceMode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether the official client\'s memo editor uses source mode,\n which shows and edits memos as Markdown text instead of formatted text.\n The official client calls this "Markdown mode".',
    }),
  ),
})
  .annotate({ description: "EditorSetting holds the user's memo editor preferences." })
  .annotate({ identifier: 'UserSetting_EditorSetting' })

export type UserSettingEditorSetting = Schema.Schema.Type<typeof UserSettingEditorSettingSchema>

export const UserSettingSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the user setting. {setting} is the\n setting key, such as GENERAL.\n Format: users/{user}/settings/{setting}',
    }),
  ),
  generalSetting: Schema.optionalKey(
    UserSettingGeneralSettingSchema.annotate({ description: 'The value of the GENERAL setting.' }),
  ),
  webhooksSetting: Schema.optionalKey(
    UserSettingWebhooksSettingSchema.annotate({
      description: 'The value of the WEBHOOKS setting.',
    }),
  ),
  tagsSetting: Schema.optionalKey(
    UserSettingTagsSettingSchema.annotate({ description: 'The value of the TAGS setting.' }),
  ),
  editorSetting: Schema.optionalKey(
    UserSettingEditorSettingSchema.annotate({ description: 'The value of the EDITOR setting.' }),
  ),
})
  .annotate({
    description: "UserSetting is one group of a user's preferences, identified by its key.",
  })
  .annotate({ identifier: 'UserSetting' })

export type UserSetting = Schema.Schema.Type<typeof UserSettingSchema>

export const ListUserSettingsResponseSchema = Schema.Struct({
  userSettings: Schema.optionalKey(
    Schema.Array(UserSettingSchema).annotate({ description: 'The user settings.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for UserService.ListUserSettings.' })
  .annotate({ identifier: 'ListUserSettingsResponse' })

export type ListUserSettingsResponse = Schema.Schema.Type<typeof ListUserSettingsResponseSchema>

export const ListUserSpaceInvitationsResponseSchema = Schema.Struct({
  spaceInvitations: Schema.optionalKey(
    Schema.Array(SpaceInvitationSchema).annotate({
      description: 'The pending invitations received by the user.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for SpaceService.ListUserSpaceInvitations.' })
  .annotate({ identifier: 'ListUserSpaceInvitationsResponse' })

export type ListUserSpaceInvitationsResponse = Schema.Schema.Type<
  typeof ListUserSpaceInvitationsResponseSchema
>

export const UserStatsMemoTypeStatsSchema = Schema.Struct({
  linkCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of memos that contain a link.',
    }),
  ),
  codeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of memos that contain code.',
    }),
  ),
  todoCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of memos that contain a task list.',
    }),
  ),
  undoCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of memos that contain incomplete tasks.',
    }),
  ),
})
  .annotate({ description: 'MemoTypeStats counts memos by the kind of content they contain.' })
  .annotate({ identifier: 'UserStats_MemoTypeStats' })

export type UserStatsMemoTypeStats = Schema.Schema.Type<typeof UserStatsMemoTypeStatsSchema>

export const UserStatsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the user statistics singleton.\n Format: users/{user}/stats',
    }),
  ),
  totalMemoCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The number of counted memos.' }),
  ),
  memoTypeStats: Schema.optionalKey(
    UserStatsMemoTypeStatsSchema.annotate({
      description: 'The number of counted memos by content type.',
    }),
  ),
  tagCounts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())).annotate({
      description: 'The number of counted memos per tag.',
    }),
  ),
  pinnedMemos: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The pinned memos among the counted memos.\n Format: memos/{memo}',
    }),
  ),
  memoCreatedTimestamps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The creation timestamps of the counted memos, one per memo.' }),
  ),
  memoUpdatedTimestamps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "The latest update timestamps of the counted memos (one per memo, mirrors\n memo_created_timestamps). Used by the activity heatmap when the client's\n view is set to update_time basis.",
    }),
  ),
  attachmentStorageBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Total persisted attachment size in bytes, including unlinked\n uploads and attachments in all spaces. Excludes temporary uploads and\n derived files. Returned only by GetUserStats for the authenticated user's\n own stats, independently of the request's memo filter.",
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      "UserStats is a summary of a user's memos. Comments are counted unless the\n filter excludes them with `parent == null`.",
  })
  .annotate({ identifier: 'UserStats' })

export type UserStats = Schema.Schema.Type<typeof UserStatsSchema>

export const ListUserStatsResponseSchema = Schema.Struct({
  userStats: Schema.optionalKey(
    Schema.Array(UserStatsSchema).annotate({ description: 'The statistics, one entry per user.' }),
  ),
})
  .annotate({ description: 'Response message for UserService.ListUserStats.' })
  .annotate({ identifier: 'ListUserStatsResponse' })

export type ListUserStatsResponse = Schema.Schema.Type<typeof ListUserStatsResponseSchema>

export const ListUserWebhooksResponseSchema = Schema.Struct({
  webhooks: Schema.optionalKey(
    Schema.Array(UserWebhookSchema).annotate({ description: 'The webhooks.' }),
  ),
})
  .annotate({ description: 'Response message for UserService.ListUserWebhooks.' })
  .annotate({ identifier: 'ListUserWebhooksResponse' })

export type ListUserWebhooksResponse = Schema.Schema.Type<typeof ListUserWebhooksResponseSchema>

export const ListUsersResponseSchema = Schema.Struct({
  users: Schema.optionalKey(Schema.Array(UserSchema).annotate({ description: 'The users.' })),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for UserService.ListUsers.' })
  .annotate({ identifier: 'ListUsersResponse' })

export type ListUsersResponse = Schema.Schema.Type<typeof ListUsersResponseSchema>

export const RefreshTokenRequestSchema = Schema.Struct({})
  .annotate({
    description:
      'Request message for AuthService.RefreshToken.\n It has no fields: the refresh token is read from the HttpOnly cookie.',
  })
  .annotate({ identifier: 'RefreshTokenRequest' })

export type RefreshTokenRequest = Schema.Schema.Type<typeof RefreshTokenRequestSchema>

export const RefreshTokenResponseSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new short-lived access token.' }),
  ),
  accessTokenExpireTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the new access token expires.' }),
  ),
})
  .annotate({ description: 'Response message for AuthService.RefreshToken.' })
  .annotate({ identifier: 'RefreshTokenResponse' })

export type RefreshTokenResponse = Schema.Schema.Type<typeof RefreshTokenResponseSchema>

export const ReorderMemoViewsRequestSchema = Schema.Struct({
  parent: Schema.String.annotate({
    description: 'Required. The user whose memo views are reordered.\n Format: users/{user}',
  }),
  names: Schema.Array(Schema.String).annotate({
    description:
      "Required. The resource names of all the user's memo views, in the new\n order. The service rejects a list that omits a memo view, repeats one, or\n names one the user does not have.\n Format: users/{user}/views/{view}",
  }),
})
  .annotate({ description: 'Request message for UserService.ReorderMemoViews.' })
  .annotate({ identifier: 'ReorderMemoViewsRequest' })

export type ReorderMemoViewsRequest = Schema.Schema.Type<typeof ReorderMemoViewsRequestSchema>

export const ReorderMemoViewsResponseSchema = Schema.Struct({
  memoViews: Schema.optionalKey(
    Schema.Array(MemoViewSchema).annotate({ description: 'The memo views in their new order.' }),
  ),
})
  .annotate({ description: 'Response message for UserService.ReorderMemoViews.' })
  .annotate({ identifier: 'ReorderMemoViewsResponse' })

export type ReorderMemoViewsResponse = Schema.Schema.Type<typeof ReorderMemoViewsResponseSchema>

export const SemanticSearchMemosResponseSchema = Schema.Struct({
  memos: Schema.optionalKey(
    Schema.Array(MemoSchema).annotate({
      description: 'The memos, closest to the query in meaning first.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token to retrieve the next page. Empty when there are no more pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for MemoService.SemanticSearchMemos.' })
  .annotate({ identifier: 'SemanticSearchMemosResponse' })

export type SemanticSearchMemosResponse = Schema.Schema.Type<
  typeof SemanticSearchMemosResponseSchema
>

export const SetMemoAttachmentsRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
  }),
  attachments: Schema.Array(AttachmentSchema).annotate({
    description: 'Required. The complete set of attachments for the memo.',
  }),
})
  .annotate({ description: 'Request message for MemoService.SetMemoAttachments.' })
  .annotate({ identifier: 'SetMemoAttachmentsRequest' })

export type SetMemoAttachmentsRequest = Schema.Schema.Type<typeof SetMemoAttachmentsRequestSchema>

export const SetMemoRelationsRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
  }),
  relations: Schema.Array(MemoRelationSchema).annotate({
    description: 'Required. The complete set of relations for the memo.',
  }),
})
  .annotate({ description: 'Request message for MemoService.SetMemoRelations.' })
  .annotate({ identifier: 'SetMemoRelationsRequest' })

export type SetMemoRelationsRequest = Schema.Schema.Type<typeof SetMemoRelationsRequestSchema>

export const SignInRequestPasswordCredentialsSchema = Schema.Struct({
  username: Schema.String.annotate({ description: 'Required. The username to sign in with.' }),
  password: Schema.String.annotate({ description: 'Required. The password to sign in with.' }),
})
  .annotate({
    description:
      'PasswordCredentials are a username and password.\n Regular users cannot use them when the instance disallows password sign-in.',
  })
  .annotate({ identifier: 'SignInRequest_PasswordCredentials' })

export type SignInRequestPasswordCredentials = Schema.Schema.Type<
  typeof SignInRequestPasswordCredentialsSchema
>

export const SignInRequestSsoCredentialsSchema = Schema.Struct({
  identityProvider: Schema.String.annotate({
    description:
      'Required. The resource name of the identity provider.\n Format: identity-providers/{idp}',
  }),
  code: Schema.String.annotate({
    description: 'Required. The authorization code returned by the identity provider.',
  }),
  redirectUri: Schema.String.annotate({
    description:
      "Required. The redirect URI used in the authorization request.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
  }),
  codeVerifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The PKCE code verifier (RFC 7636). Set it when the authorization request used a code challenge.',
    }),
  ),
})
  .annotate({
    description:
      'SsoCredentials are the result of an OAuth2 authorization code flow with an identity provider.\n A first sign-in creates a local user unless the instance disallows user registration.',
  })
  .annotate({ identifier: 'SignInRequest_SsoCredentials' })

export type SignInRequestSsoCredentials = Schema.Schema.Type<
  typeof SignInRequestSsoCredentialsSchema
>

export const SignInRequestSchema = Schema.Struct({
  passwordCredentials: Schema.optionalKey(
    SignInRequestPasswordCredentialsSchema.annotate({
      description: 'Username and password credentials.',
    }),
  ),
  ssoCredentials: Schema.optionalKey(
    SignInRequestSsoCredentialsSchema.annotate({
      description: 'SSO credentials from an OAuth2 authorization code flow.',
    }),
  ),
})
  .annotate({ description: 'Request message for AuthService.SignIn.' })
  .annotate({ identifier: 'SignInRequest' })

export type SignInRequest = Schema.Schema.Type<typeof SignInRequestSchema>

export const SignInResponseSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema.annotate({ description: 'The signed-in user.' })),
  accessToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The short-lived access token for API requests.\n Keep it in memory only, not in localStorage.',
    }),
  ),
  accessTokenExpireTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the access token expires.\n Call RefreshToken before this time.',
    }),
  ),
})
  .annotate({ description: 'Response message for AuthService.SignIn.' })
  .annotate({ identifier: 'SignInResponse' })

export type SignInResponse = Schema.Schema.Type<typeof SignInResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(GoogleProtobufAnySchema).annotate({
      description:
        'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
    }),
  ),
})
  .annotate({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const SuggestTagsRequestSchema = Schema.Struct({
  content: Schema.String.annotate({ description: 'The current Markdown draft, up to 64 KiB.' }),
  candidateTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional vocabulary to prefer. Supply up to 64 tag values without the leading hash, each at most 256 bytes.\n Values that are not valid tags are ignored.',
    }),
  ),
})
  .annotate({ description: 'Request message for AIService.SuggestTags.' })
  .annotate({ identifier: 'SuggestTagsRequest' })

export type SuggestTagsRequest = Schema.Schema.Type<typeof SuggestTagsRequestSchema>

export const SuggestTagsResponseSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Up to three matching candidates, most relevant first. If none fit, this may contain one new tag.\n Values omit the leading hash and exclude tags already in the draft. The list may be empty.',
    }),
  ),
})
  .annotate({ description: 'Response message for AIService.SuggestTags.' })
  .annotate({ identifier: 'SuggestTagsResponse' })

export type SuggestTagsResponse = Schema.Schema.Type<typeof SuggestTagsResponseSchema>

export const TestInstanceEmailSettingRequestSchema = Schema.Struct({
  email: Schema.optionalKey(
    NotificationSettingEmailSettingSchema.annotate({
      description:
        'Optional. The SMTP settings to test. If omitted, the stored notification email setting is used. An empty\n password reuses the stored password when the connection settings are unchanged.',
    }),
  ),
  recipientEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The recipient email address. If omitted, the current user's email address is used.",
    }),
  ),
})
  .annotate({ description: 'Request message for InstanceService.TestInstanceEmailSetting.' })
  .annotate({ identifier: 'TestInstanceEmailSettingRequest' })

export type TestInstanceEmailSettingRequest = Schema.Schema.Type<
  typeof TestInstanceEmailSettingRequestSchema
>

export const TranscriptionAudioSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Input only. Inline audio bytes, at most 25 MiB.',
      writeOnly: true,
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI of the audio content. Reserved for future use; the service rejects requests that set it.',
    }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The uploaded filename, at most 255 characters.',
    }),
  ),
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The MIME type of the audio. If empty, the service detects it from the content.',
    }),
  ),
})
  .annotate({ description: 'TranscriptionAudio is the audio input for a transcription.' })
  .annotate({ identifier: 'TranscriptionAudio' })

export type TranscriptionAudio = Schema.Schema.Type<typeof TranscriptionAudioSchema>

export const TranscribeRequestSchema = Schema.Struct({
  audio: TranscriptionAudioSchema.annotate({ description: 'Required. The audio to transcribe.' }),
})
  .annotate({ description: 'Request message for AIService.Transcribe.' })
  .annotate({ identifier: 'TranscribeRequest' })

export type TranscribeRequest = Schema.Schema.Type<typeof TranscribeRequestSchema>

export const TranscribeResponseSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The transcribed text.' })),
})
  .annotate({ description: 'Response message for AIService.Transcribe.' })
  .annotate({ identifier: 'TranscribeResponse' })

export type TranscribeResponse = Schema.Schema.Type<typeof TranscribeResponseSchema>

export const UploadAttachmentSpecSchema = Schema.Struct({
  attachment: AttachmentSchema.annotate({
    description:
      'Required. Metadata for the attachment to create. content must be empty; file bytes are sent in data.',
  }),
  attachmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ID to use for the attachment. If empty, a unique ID is generated.\n Format: ^[a-zA-Z0-9]([a-zA-Z0-9-]{0,34}[a-zA-Z0-9])?$',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Total size of the file in bytes before media processing. Zero represents an empty file.',
    }),
  ),
  replaceAttachment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of an existing attachment whose content the finished upload replaces, instead of creating one.\n The attachment keeps its name, memo and creation time; its filename, type, size and media metadata come from this\n upload, and its cached thumbnail is dropped. attachment_id and attachment.memo must be empty. Only the uploader of\n the attachment or an admin may replace it. An external link or part of a motion photo cannot be replaced.\n Format: attachments/{attachment}',
    }),
  ),
})
  .annotate({
    description:
      'UploadAttachmentSpec describes the attachment that a new upload creates, or whose content it replaces.',
  })
  .annotate({ identifier: 'UploadAttachmentSpec' })

export type UploadAttachmentSpec = Schema.Schema.Type<typeof UploadAttachmentSpecSchema>

export const UploadAttachmentRequestSchema = Schema.Struct({
  spec: Schema.optionalKey(
    UploadAttachmentSpecSchema.annotate({
      description: 'Starts a new upload. The same call may also carry data and finish_write.',
    }),
  ),
  uploadId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continues the upload identified by a previous response.',
    }),
  ),
  writeOffset: Schema.String.annotate({
    description:
      'Required. Zero-based byte offset at which data is written. Must equal the committed size, except when retrying\n the most recently accepted chunk with identical bytes and offset, which is accepted without writing again.',
  }),
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. File bytes, at most max_chunk_size long. With no data and finish_write false, the call reports\n progress without writing, and write_offset is ignored.',
    }),
  ),
  finishWrite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Finalize the upload after writing data. The committed size must then equal total_size. Any later call\n for the same upload_id returns the created attachment.',
    }),
  ),
})
  .annotate({ description: 'Request message for AttachmentService.UploadAttachment.' })
  .annotate({ identifier: 'UploadAttachmentRequest' })

export type UploadAttachmentRequest = Schema.Schema.Type<typeof UploadAttachmentRequestSchema>

export const UploadAttachmentResponseSchema = Schema.Struct({
  uploadId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Opaque ID for subsequent calls. This is not a resource name.',
    }),
  ),
  committedSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of file bytes committed so far.' }),
  ),
  maxChunkSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of data bytes accepted in one call.',
    }),
  ),
  attachment: Schema.optionalKey(
    AttachmentSchema.annotate({
      description: 'The created attachment. Set once the upload has been finalized.',
    }),
  ),
})
  .annotate({ description: 'Response message for AttachmentService.UploadAttachment.' })
  .annotate({ identifier: 'UploadAttachmentResponse' })

export type UploadAttachmentResponse = Schema.Schema.Type<typeof UploadAttachmentResponseSchema>

export const UpsertMemoReactionRequestSchema = Schema.Struct({
  parent: Schema.String.annotate({
    description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
  }),
  reaction: ReactionSchema.annotate({
    description: 'Required. The reaction to upsert. Only reaction_type is used.',
  }),
})
  .annotate({ description: 'Request message for MemoService.UpsertMemoReaction.' })
  .annotate({ identifier: 'UpsertMemoReactionRequest' })

export type UpsertMemoReactionRequest = Schema.Schema.Type<typeof UpsertMemoReactionRequestSchema>

export const UserUsageLimitsSchema = Schema.Struct({
  memoCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of memos the user may have created.' }),
  ),
  memoContentBytes: Schema.optionalKey(
    Schema.String.annotate({ description: "The UTF-8 size in bytes of one memo's content." }),
  ),
  storageBytes: Schema.optionalKey(
    Schema.String.annotate({ description: "The total size in bytes of the user's uploads." }),
  ),
  uploadBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The size in bytes of one uploaded file.' }),
  ),
})
  .annotate({
    description: 'Limits is the limit for each metric. An unset limit is unlimited, as is 0.',
  })
  .annotate({ identifier: 'UserUsage_Limits' })

export type UserUsageLimits = Schema.Schema.Type<typeof UserUsageLimitsSchema>

export const UserUsageSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier. The resource name of the user usage singleton.\n Format: users/{user}/usage',
    }),
  ),
  memoCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of memos the user created, including comments, archived\n memos, and memos in Spaces.',
    }),
  ),
  storageBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The total size in bytes of the user's uploads, including uploads not\n attached to a memo. External links do not count.",
    }),
  ),
  limits: Schema.optionalKey(
    UserUsageLimitsSchema.annotate({
      description:
        'The limit set in effect: the first USAGE_LIMITS entry that names the\n user, or the default. An unset limit is unlimited.',
    }),
  ),
  limitIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The position of the entry in effect in the USAGE_LIMITS setting, starting\n at 0. The default is the last entry.',
    }),
  ),
})
  .annotate({
    description: "UserUsage is a user's usage and the limit set in effect for the user.",
  })
  .annotate({ identifier: 'UserUsage' })

export type UserUsage = Schema.Schema.Type<typeof UserUsageSchema>
