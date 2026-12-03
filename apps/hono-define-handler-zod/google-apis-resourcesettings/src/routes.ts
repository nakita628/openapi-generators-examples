import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudResourcesettingsV1ValueEnumValueSchema = z
  .object({ value: z.string().meta({ description: 'The value of this enum' }).exactOptional() })
  .meta({
    description:
      'A enum value that can hold any enum type setting values. Each enum type is represented by a number, this representation is stored in the definitions.',
  })

export type GoogleCloudResourcesettingsV1ValueEnumValue = z.infer<
  typeof GoogleCloudResourcesettingsV1ValueEnumValueSchema
>

export const GoogleCloudResourcesettingsV1ValueStringMapSchema = z
  .object({
    mappings: z
      .record(z.string(), z.string())
      .meta({ description: 'The key-value pairs in the map' })
      .exactOptional(),
  })
  .meta({
    description:
      'A string->string map value that can hold a map of string keys to string values. The maximum length of each string is 200 characters and there can be a maximum of 50 key-value pairs in the map.',
  })

export type GoogleCloudResourcesettingsV1ValueStringMap = z.infer<
  typeof GoogleCloudResourcesettingsV1ValueStringMapSchema
>

export const GoogleCloudResourcesettingsV1ValueStringSetSchema = z
  .object({
    values: z.array(z.string()).meta({ description: 'The strings in the set' }).exactOptional(),
  })
  .meta({
    description:
      'A string set value that can hold a set of strings. The maximum length of each string is 200 characters and there can be a maximum of 50 strings in the string set.',
  })

export type GoogleCloudResourcesettingsV1ValueStringSet = z.infer<
  typeof GoogleCloudResourcesettingsV1ValueStringSetSchema
>

export const GoogleCloudResourcesettingsV1ValueSchema = z
  .object({
    booleanValue: z
      .boolean()
      .meta({ description: 'Defines this value as being a boolean value.' })
      .exactOptional(),
    durationValue: z
      .string()
      .meta({ description: 'Defines this value as being a Duration.' })
      .exactOptional(),
    enumValue: GoogleCloudResourcesettingsV1ValueEnumValueSchema.meta({
      description: 'Defines this value as being a Enum.',
    }).exactOptional(),
    stringMapValue: GoogleCloudResourcesettingsV1ValueStringMapSchema.meta({
      description: 'Defines this value as being a StringMap.',
    }).exactOptional(),
    stringSetValue: GoogleCloudResourcesettingsV1ValueStringSetSchema.meta({
      description: 'Defines this value as being a StringSet.',
    }).exactOptional(),
    stringValue: z
      .string()
      .meta({ description: 'Defines this value as being a string value.' })
      .exactOptional(),
  })
  .meta({ description: 'The data in a setting value.' })

export type GoogleCloudResourcesettingsV1Value = z.infer<
  typeof GoogleCloudResourcesettingsV1ValueSchema
>

export const GoogleCloudResourcesettingsV1SettingMetadataSchema = z
  .object({
    dataType: z
      .enum([
        'DATA_TYPE_UNSPECIFIED',
        'BOOLEAN',
        'STRING',
        'STRING_SET',
        'ENUM_VALUE',
        'DURATION_VALUE',
        'STRING_MAP',
      ])
      .meta({ description: 'The data type for this setting.' })
      .exactOptional(),
    defaultValue: GoogleCloudResourcesettingsV1ValueSchema.meta({
      description:
        'The value provided by Setting.effective_value if no setting value is explicitly set. Note: not all settings have a default value.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'A detailed description of what this setting does.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The human readable name for this setting.' })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'A flag indicating that values of this setting cannot be modified. See documentation for the specific setting for updates and reasons.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about a setting which is not editable by the end user.' })

export type GoogleCloudResourcesettingsV1SettingMetadata = z.infer<
  typeof GoogleCloudResourcesettingsV1SettingMetadataSchema
>

export const GoogleCloudResourcesettingsV1SettingSchema = z
  .object({
    effectiveValue: GoogleCloudResourcesettingsV1ValueSchema.meta({
      description:
        "Output only. The effective value of the setting at the given parent resource, evaluated based on the resource hierarchy The effective value evaluates to one of the following options, in this order. If an option is not valid or doesn't exist, then the next option is used: 1. The local setting value on the given resource: Setting.local_value 2. If one of the given resource's ancestors in the resource hierarchy have a local setting value, the local value at the nearest such ancestor. 3. The setting's default value: SettingMetadata.default_value 4. An empty value, defined as a `Value` with all fields unset. The data type of Value must always be consistent with the data type defined in Setting.metadata.",
      readOnly: true,
    }).exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'A fingerprint used for optimistic concurrency. See UpdateSetting for more details.',
      })
      .exactOptional(),
    localValue: GoogleCloudResourcesettingsV1ValueSchema.meta({
      description:
        'The configured value of the setting at the given parent resource, ignoring the resource hierarchy. The data type of Value must always be consistent with the data type defined in Setting.metadata.',
    }).exactOptional(),
    metadata: GoogleCloudResourcesettingsV1SettingMetadataSchema.meta({
      description: 'Output only. Metadata about a setting which is not editable by the end user.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the setting. Must be in one of the following forms: * `projects/{project_number}/settings/{setting_name}` * `folders/{folder_id}/settings/{setting_name}` * `organizations/{organization_id}/settings/{setting_name}` For example, "/projects/123/settings/gcp-enableMyFeature"',
      })
      .exactOptional(),
  })
  .meta({ description: 'The schema for settings.' })

export type GoogleCloudResourcesettingsV1Setting = z.infer<
  typeof GoogleCloudResourcesettingsV1SettingSchema
>

export const GoogleCloudResourcesettingsV1ListSettingsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Unused. A page token used to retrieve the next page.' })
      .exactOptional(),
    settings: z
      .array(GoogleCloudResourcesettingsV1SettingSchema)
      .meta({
        description: 'A list of settings that are available at the specified Cloud resource.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response from ListSettings.' })

export type GoogleCloudResourcesettingsV1ListSettingsResponse = z.infer<
  typeof GoogleCloudResourcesettingsV1ListSettingsResponseSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    view: z
      .enum([
        'SETTING_VIEW_UNSPECIFIED',
        'SETTING_VIEW_BASIC',
        'SETTING_VIEW_EFFECTIVE_VALUE',
        'SETTING_VIEW_LOCAL_VALUE',
      ])
      .exactOptional(),
  }),
  response: GoogleCloudResourcesettingsV1SettingSchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudResourcesettingsV1SettingSchema,
  response: GoogleCloudResourcesettingsV1SettingSchema,
})

export const getV1ParentSettingsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum([
        'SETTING_VIEW_UNSPECIFIED',
        'SETTING_VIEW_BASIC',
        'SETTING_VIEW_EFFECTIVE_VALUE',
        'SETTING_VIEW_LOCAL_VALUE',
      ])
      .exactOptional(),
  }),
  response: GoogleCloudResourcesettingsV1ListSettingsResponseSchema,
})
