import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudResourcesettingsV1ValueEnumValueSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('The value of this enum')) })),
  v.description(
    'A enum value that can hold any enum type setting values. Each enum type is represented by a number, this representation is stored in the definitions.',
  ),
)

export type GoogleCloudResourcesettingsV1ValueEnumValue = v.InferOutput<
  typeof GoogleCloudResourcesettingsV1ValueEnumValueSchema
>

export const GoogleCloudResourcesettingsV1ValueStringMapSchema = v.pipe(
  v.partial(
    v.object({
      mappings: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The key-value pairs in the map'),
      ),
    }),
  ),
  v.description(
    'A string->string map value that can hold a map of string keys to string values. The maximum length of each string is 200 characters and there can be a maximum of 50 key-value pairs in the map.',
  ),
)

export type GoogleCloudResourcesettingsV1ValueStringMap = v.InferOutput<
  typeof GoogleCloudResourcesettingsV1ValueStringMapSchema
>

export const GoogleCloudResourcesettingsV1ValueStringSetSchema = v.pipe(
  v.partial(
    v.object({ values: v.pipe(v.array(v.string()), v.description('The strings in the set')) }),
  ),
  v.description(
    'A string set value that can hold a set of strings. The maximum length of each string is 200 characters and there can be a maximum of 50 strings in the string set.',
  ),
)

export type GoogleCloudResourcesettingsV1ValueStringSet = v.InferOutput<
  typeof GoogleCloudResourcesettingsV1ValueStringSetSchema
>

export const GoogleCloudResourcesettingsV1ValueSchema = v.pipe(
  v.partial(
    v.object({
      booleanValue: v.pipe(
        v.boolean(),
        v.description('Defines this value as being a boolean value.'),
      ),
      durationValue: v.pipe(v.string(), v.description('Defines this value as being a Duration.')),
      enumValue: v.pipe(
        GoogleCloudResourcesettingsV1ValueEnumValueSchema,
        v.description('Defines this value as being a Enum.'),
      ),
      stringMapValue: v.pipe(
        GoogleCloudResourcesettingsV1ValueStringMapSchema,
        v.description('Defines this value as being a StringMap.'),
      ),
      stringSetValue: v.pipe(
        GoogleCloudResourcesettingsV1ValueStringSetSchema,
        v.description('Defines this value as being a StringSet.'),
      ),
      stringValue: v.pipe(v.string(), v.description('Defines this value as being a string value.')),
    }),
  ),
  v.description('The data in a setting value.'),
)

export type GoogleCloudResourcesettingsV1Value = v.InferOutput<
  typeof GoogleCloudResourcesettingsV1ValueSchema
>

export const GoogleCloudResourcesettingsV1SettingMetadataSchema = v.pipe(
  v.partial(
    v.object({
      dataType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'BOOLEAN',
          'STRING',
          'STRING_SET',
          'ENUM_VALUE',
          'DURATION_VALUE',
          'STRING_MAP',
        ]),
        v.description('The data type for this setting.'),
      ),
      defaultValue: v.pipe(
        GoogleCloudResourcesettingsV1ValueSchema,
        v.description(
          'The value provided by Setting.effective_value if no setting value is explicitly set. Note: not all settings have a default value.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('A detailed description of what this setting does.'),
      ),
      displayName: v.pipe(v.string(), v.description('The human readable name for this setting.')),
      readOnly: v.pipe(
        v.boolean(),
        v.description(
          'A flag indicating that values of this setting cannot be modified. See documentation for the specific setting for updates and reasons.',
        ),
      ),
    }),
  ),
  v.description('Metadata about a setting which is not editable by the end user.'),
)

export type GoogleCloudResourcesettingsV1SettingMetadata = v.InferOutput<
  typeof GoogleCloudResourcesettingsV1SettingMetadataSchema
>

export const GoogleCloudResourcesettingsV1SettingSchema = v.pipe(
  v.partial(
    v.object({
      effectiveValue: v.pipe(
        GoogleCloudResourcesettingsV1ValueSchema,
        v.description(
          "Output only. The effective value of the setting at the given parent resource, evaluated based on the resource hierarchy The effective value evaluates to one of the following options, in this order. If an option is not valid or doesn't exist, then the next option is used: 1. The local setting value on the given resource: Setting.local_value 2. If one of the given resource's ancestors in the resource hierarchy have a local setting value, the local value at the nearest such ancestor. 3. The setting's default value: SettingMetadata.default_value 4. An empty value, defined as a `Value` with all fields unset. The data type of Value must always be consistent with the data type defined in Setting.metadata.",
        ),
        v.metadata({ readOnly: true }),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'A fingerprint used for optimistic concurrency. See UpdateSetting for more details.',
        ),
      ),
      localValue: v.pipe(
        GoogleCloudResourcesettingsV1ValueSchema,
        v.description(
          'The configured value of the setting at the given parent resource, ignoring the resource hierarchy. The data type of Value must always be consistent with the data type defined in Setting.metadata.',
        ),
      ),
      metadata: v.pipe(
        GoogleCloudResourcesettingsV1SettingMetadataSchema,
        v.description(
          'Output only. Metadata about a setting which is not editable by the end user.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the setting. Must be in one of the following forms: * `projects/{project_number}/settings/{setting_name}` * `folders/{folder_id}/settings/{setting_name}` * `organizations/{organization_id}/settings/{setting_name}` For example, "/projects/123/settings/gcp-enableMyFeature"',
        ),
      ),
    }),
  ),
  v.description('The schema for settings.'),
)

export type GoogleCloudResourcesettingsV1Setting = v.InferOutput<
  typeof GoogleCloudResourcesettingsV1SettingSchema
>

export const GoogleCloudResourcesettingsV1ListSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Unused. A page token used to retrieve the next page.'),
      ),
      settings: v.pipe(
        v.array(GoogleCloudResourcesettingsV1SettingSchema),
        v.description('A list of settings that are available at the specified Cloud resource.'),
      ),
    }),
  ),
  v.description('The response from ListSettings.'),
)

export type GoogleCloudResourcesettingsV1ListSettingsResponse = v.InferOutput<
  typeof GoogleCloudResourcesettingsV1ListSettingsResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      view: v.picklist([
        'SETTING_VIEW_UNSPECIFIED',
        'SETTING_VIEW_BASIC',
        'SETTING_VIEW_EFFECTIVE_VALUE',
        'SETTING_VIEW_LOCAL_VALUE',
      ]),
    }),
  ),
  response: GoogleCloudResourcesettingsV1SettingSchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudResourcesettingsV1SettingSchema,
  response: GoogleCloudResourcesettingsV1SettingSchema,
})

export const getV1ParentSettingsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist([
        'SETTING_VIEW_UNSPECIFIED',
        'SETTING_VIEW_BASIC',
        'SETTING_VIEW_EFFECTIVE_VALUE',
        'SETTING_VIEW_LOCAL_VALUE',
      ]),
    }),
  ),
  response: GoogleCloudResourcesettingsV1ListSettingsResponseSchema,
})
