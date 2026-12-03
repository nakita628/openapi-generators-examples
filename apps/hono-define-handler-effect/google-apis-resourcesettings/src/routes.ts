import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudResourcesettingsV1ValueEnumValueSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of this enum' })),
}).annotate({
  description:
    'A enum value that can hold any enum type setting values. Each enum type is represented by a number, this representation is stored in the definitions.',
})

export type GoogleCloudResourcesettingsV1ValueEnumValue = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1ValueEnumValueSchema
>

export const GoogleCloudResourcesettingsV1ValueStringMapSchema = Schema.Struct({
  mappings: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The key-value pairs in the map',
    }),
  ),
}).annotate({
  description:
    'A string->string map value that can hold a map of string keys to string values. The maximum length of each string is 200 characters and there can be a maximum of 50 key-value pairs in the map.',
})

export type GoogleCloudResourcesettingsV1ValueStringMap = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1ValueStringMapSchema
>

export const GoogleCloudResourcesettingsV1ValueStringSetSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The strings in the set' }),
  ),
}).annotate({
  description:
    'A string set value that can hold a set of strings. The maximum length of each string is 200 characters and there can be a maximum of 50 strings in the string set.',
})

export type GoogleCloudResourcesettingsV1ValueStringSet = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1ValueStringSetSchema
>

export const GoogleCloudResourcesettingsV1ValueSchema = Schema.Struct({
  booleanValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines this value as being a boolean value.' }),
  ),
  durationValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines this value as being a Duration.' }),
  ),
  enumValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueEnumValueSchema.annotate({
      description: 'Defines this value as being a Enum.',
    }),
  ),
  stringMapValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueStringMapSchema.annotate({
      description: 'Defines this value as being a StringMap.',
    }),
  ),
  stringSetValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueStringSetSchema.annotate({
      description: 'Defines this value as being a StringSet.',
    }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines this value as being a string value.' }),
  ),
}).annotate({ description: 'The data in a setting value.' })

export type GoogleCloudResourcesettingsV1Value = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1ValueSchema
>

export const GoogleCloudResourcesettingsV1SettingMetadataSchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.Literals([
      'DATA_TYPE_UNSPECIFIED',
      'BOOLEAN',
      'STRING',
      'STRING_SET',
      'ENUM_VALUE',
      'DURATION_VALUE',
      'STRING_MAP',
    ]).annotate({ description: 'The data type for this setting.' }),
  ),
  defaultValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueSchema.annotate({
      description:
        'The value provided by Setting.effective_value if no setting value is explicitly set. Note: not all settings have a default value.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed description of what this setting does.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human readable name for this setting.' }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag indicating that values of this setting cannot be modified. See documentation for the specific setting for updates and reasons.',
    }),
  ),
}).annotate({ description: 'Metadata about a setting which is not editable by the end user.' })

export type GoogleCloudResourcesettingsV1SettingMetadata = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1SettingMetadataSchema
>

export const GoogleCloudResourcesettingsV1SettingSchema = Schema.Struct({
  effectiveValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueSchema.annotate({
      description:
        "Output only. The effective value of the setting at the given parent resource, evaluated based on the resource hierarchy The effective value evaluates to one of the following options, in this order. If an option is not valid or doesn't exist, then the next option is used: 1. The local setting value on the given resource: Setting.local_value 2. If one of the given resource's ancestors in the resource hierarchy have a local setting value, the local value at the nearest such ancestor. 3. The setting's default value: SettingMetadata.default_value 4. An empty value, defined as a `Value` with all fields unset. The data type of Value must always be consistent with the data type defined in Setting.metadata.",
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A fingerprint used for optimistic concurrency. See UpdateSetting for more details.',
    }),
  ),
  localValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueSchema.annotate({
      description:
        'The configured value of the setting at the given parent resource, ignoring the resource hierarchy. The data type of Value must always be consistent with the data type defined in Setting.metadata.',
    }),
  ),
  metadata: Schema.optionalKey(
    GoogleCloudResourcesettingsV1SettingMetadataSchema.annotate({
      description: 'Output only. Metadata about a setting which is not editable by the end user.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the setting. Must be in one of the following forms: * `projects/{project_number}/settings/{setting_name}` * `folders/{folder_id}/settings/{setting_name}` * `organizations/{organization_id}/settings/{setting_name}` For example, "/projects/123/settings/gcp-enableMyFeature"',
    }),
  ),
}).annotate({ description: 'The schema for settings.' })

export type GoogleCloudResourcesettingsV1Setting = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1SettingSchema
>

export const GoogleCloudResourcesettingsV1ListSettingsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unused. A page token used to retrieve the next page.' }),
  ),
  settings: Schema.optionalKey(
    Schema.Array(GoogleCloudResourcesettingsV1SettingSchema).annotate({
      description: 'A list of settings that are available at the specified Cloud resource.',
    }),
  ),
}).annotate({ description: 'The response from ListSettings.' })

export type GoogleCloudResourcesettingsV1ListSettingsResponse = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1ListSettingsResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals([
          'SETTING_VIEW_UNSPECIFIED',
          'SETTING_VIEW_BASIC',
          'SETTING_VIEW_EFFECTIVE_VALUE',
          'SETTING_VIEW_LOCAL_VALUE',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudResourcesettingsV1SettingSchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudResourcesettingsV1SettingSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudResourcesettingsV1SettingSchema),
})

export const getV1ParentSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals([
          'SETTING_VIEW_UNSPECIFIED',
          'SETTING_VIEW_BASIC',
          'SETTING_VIEW_EFFECTIVE_VALUE',
          'SETTING_VIEW_LOCAL_VALUE',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudResourcesettingsV1ListSettingsResponseSchema),
})
