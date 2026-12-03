import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleCloudResourcesettingsV1ValueEnumValueSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'The value of this enum' })) },
  {
    ref: 'GoogleCloudResourcesettingsV1ValueEnumValue',
    description:
      'A enum value that can hold any enum type setting values. Each enum type is represented by a number, this representation is stored in the definitions.',
  },
)

export type GoogleCloudResourcesettingsV1ValueEnumValue = Static<
  typeof GoogleCloudResourcesettingsV1ValueEnumValueSchema
>

export const GoogleCloudResourcesettingsV1ValueStringMapSchema = Type.Object(
  {
    mappings: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'The key-value pairs in the map' }),
    ),
  },
  {
    ref: 'GoogleCloudResourcesettingsV1ValueStringMap',
    description:
      'A string->string map value that can hold a map of string keys to string values. The maximum length of each string is 200 characters and there can be a maximum of 50 key-value pairs in the map.',
  },
)

export type GoogleCloudResourcesettingsV1ValueStringMap = Static<
  typeof GoogleCloudResourcesettingsV1ValueStringMapSchema
>

export const GoogleCloudResourcesettingsV1ValueStringSetSchema = Type.Object(
  { values: Type.Optional(Type.Array(Type.String(), { description: 'The strings in the set' })) },
  {
    ref: 'GoogleCloudResourcesettingsV1ValueStringSet',
    description:
      'A string set value that can hold a set of strings. The maximum length of each string is 200 characters and there can be a maximum of 50 strings in the string set.',
  },
)

export type GoogleCloudResourcesettingsV1ValueStringSet = Static<
  typeof GoogleCloudResourcesettingsV1ValueStringSetSchema
>

export const GoogleCloudResourcesettingsV1ValueSchema = Type.Object(
  {
    booleanValue: Type.Optional(
      Type.Boolean({ description: 'Defines this value as being a boolean value.' }),
    ),
    durationValue: Type.Optional(
      Type.String({ description: 'Defines this value as being a Duration.' }),
    ),
    enumValue: Type.Optional(GoogleCloudResourcesettingsV1ValueEnumValueSchema),
    stringMapValue: Type.Optional(GoogleCloudResourcesettingsV1ValueStringMapSchema),
    stringSetValue: Type.Optional(GoogleCloudResourcesettingsV1ValueStringSetSchema),
    stringValue: Type.Optional(
      Type.String({ description: 'Defines this value as being a string value.' }),
    ),
  },
  { ref: 'GoogleCloudResourcesettingsV1Value', description: 'The data in a setting value.' },
)

export type GoogleCloudResourcesettingsV1Value = Static<
  typeof GoogleCloudResourcesettingsV1ValueSchema
>

export const GoogleCloudResourcesettingsV1SettingMetadataSchema = Type.Object(
  {
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('BOOLEAN'),
          Type.Literal('STRING'),
          Type.Literal('STRING_SET'),
          Type.Literal('ENUM_VALUE'),
          Type.Literal('DURATION_VALUE'),
          Type.Literal('STRING_MAP'),
        ],
        { description: 'The data type for this setting.' },
      ),
    ),
    defaultValue: Type.Optional(GoogleCloudResourcesettingsV1ValueSchema),
    description: Type.Optional(
      Type.String({ description: 'A detailed description of what this setting does.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The human readable name for this setting.' }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'A flag indicating that values of this setting cannot be modified. See documentation for the specific setting for updates and reasons.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudResourcesettingsV1SettingMetadata',
    description: 'Metadata about a setting which is not editable by the end user.',
  },
)

export type GoogleCloudResourcesettingsV1SettingMetadata = Static<
  typeof GoogleCloudResourcesettingsV1SettingMetadataSchema
>

export const GoogleCloudResourcesettingsV1SettingSchema = Type.Object(
  {
    effectiveValue: Type.Optional(GoogleCloudResourcesettingsV1ValueSchema),
    etag: Type.Optional(
      Type.String({
        description:
          'A fingerprint used for optimistic concurrency. See UpdateSetting for more details.',
      }),
    ),
    localValue: Type.Optional(GoogleCloudResourcesettingsV1ValueSchema),
    metadata: Type.Optional(GoogleCloudResourcesettingsV1SettingMetadataSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the setting. Must be in one of the following forms: * `projects/{project_number}/settings/{setting_name}` * `folders/{folder_id}/settings/{setting_name}` * `organizations/{organization_id}/settings/{setting_name}` For example, "/projects/123/settings/gcp-enableMyFeature"',
      }),
    ),
  },
  { ref: 'GoogleCloudResourcesettingsV1Setting', description: 'The schema for settings.' },
)

export type GoogleCloudResourcesettingsV1Setting = Static<
  typeof GoogleCloudResourcesettingsV1SettingSchema
>

export const GoogleCloudResourcesettingsV1ListSettingsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Unused. A page token used to retrieve the next page.' }),
    ),
    settings: Type.Optional(
      Type.Array(GoogleCloudResourcesettingsV1SettingSchema, {
        description: 'A list of settings that are available at the specified Cloud resource.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudResourcesettingsV1ListSettingsResponse',
    description: 'The response from ListSettings.',
  },
)

export type GoogleCloudResourcesettingsV1ListSettingsResponse = Static<
  typeof GoogleCloudResourcesettingsV1ListSettingsResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
