import { type } from 'arktype'

export const GoogleCloudResourcesettingsV1ValueEnumValueSchema = type({
  'value?': type('string').describe('The value of this enum'),
}).describe(
  'A enum value that can hold any enum type setting values. Each enum type is represented by a number, this representation is stored in the definitions.',
)

export type GoogleCloudResourcesettingsV1ValueEnumValueSchema =
  typeof GoogleCloudResourcesettingsV1ValueEnumValueSchema.infer

export const GoogleCloudResourcesettingsV1ValueStringMapSchema = type({
  'mappings?': type({ '[string]': 'string' }).describe('The key-value pairs in the map'),
}).describe(
  'A string->string map value that can hold a map of string keys to string values. The maximum length of each string is 200 characters and there can be a maximum of 50 key-value pairs in the map.',
)

export type GoogleCloudResourcesettingsV1ValueStringMapSchema =
  typeof GoogleCloudResourcesettingsV1ValueStringMapSchema.infer

export const GoogleCloudResourcesettingsV1ValueStringSetSchema = type({
  'values?': type('string[]').describe('The strings in the set'),
}).describe(
  'A string set value that can hold a set of strings. The maximum length of each string is 200 characters and there can be a maximum of 50 strings in the string set.',
)

export type GoogleCloudResourcesettingsV1ValueStringSetSchema =
  typeof GoogleCloudResourcesettingsV1ValueStringSetSchema.infer

export const GoogleCloudResourcesettingsV1ValueSchema = type({
  'booleanValue?': type('boolean').describe('Defines this value as being a boolean value.'),
  'durationValue?': type('string').describe('Defines this value as being a Duration.'),
  'enumValue?': GoogleCloudResourcesettingsV1ValueEnumValueSchema.describe(
    'Defines this value as being a Enum.',
  ),
  'stringMapValue?': GoogleCloudResourcesettingsV1ValueStringMapSchema.describe(
    'Defines this value as being a StringMap.',
  ),
  'stringSetValue?': GoogleCloudResourcesettingsV1ValueStringSetSchema.describe(
    'Defines this value as being a StringSet.',
  ),
  'stringValue?': type('string').describe('Defines this value as being a string value.'),
}).describe('The data in a setting value.')

export type GoogleCloudResourcesettingsV1ValueSchema =
  typeof GoogleCloudResourcesettingsV1ValueSchema.infer

export const GoogleCloudResourcesettingsV1SettingMetadataSchema = type({
  'dataType?': type(
    "'DATA_TYPE_UNSPECIFIED' | 'BOOLEAN' | 'STRING' | 'STRING_SET' | 'ENUM_VALUE' | 'DURATION_VALUE' | 'STRING_MAP'",
  ).describe('The data type for this setting.'),
  'defaultValue?': GoogleCloudResourcesettingsV1ValueSchema.describe(
    'The value provided by Setting.effective_value if no setting value is explicitly set. Note: not all settings have a default value.',
  ),
  'description?': type('string').describe('A detailed description of what this setting does.'),
  'displayName?': type('string').describe('The human readable name for this setting.'),
  'readOnly?': type('boolean').describe(
    'A flag indicating that values of this setting cannot be modified. See documentation for the specific setting for updates and reasons.',
  ),
}).describe('Metadata about a setting which is not editable by the end user.')

export type GoogleCloudResourcesettingsV1SettingMetadataSchema =
  typeof GoogleCloudResourcesettingsV1SettingMetadataSchema.infer

export const GoogleCloudResourcesettingsV1SettingSchema = type({
  'effectiveValue?': GoogleCloudResourcesettingsV1ValueSchema.describe(
    "Output only. The effective value of the setting at the given parent resource, evaluated based on the resource hierarchy The effective value evaluates to one of the following options, in this order. If an option is not valid or doesn't exist, then the next option is used: 1. The local setting value on the given resource: Setting.local_value 2. If one of the given resource's ancestors in the resource hierarchy have a local setting value, the local value at the nearest such ancestor. 3. The setting's default value: SettingMetadata.default_value 4. An empty value, defined as a `Value` with all fields unset. The data type of Value must always be consistent with the data type defined in Setting.metadata.",
  ),
  'etag?': type('string').describe(
    'A fingerprint used for optimistic concurrency. See UpdateSetting for more details.',
  ),
  'localValue?': GoogleCloudResourcesettingsV1ValueSchema.describe(
    'The configured value of the setting at the given parent resource, ignoring the resource hierarchy. The data type of Value must always be consistent with the data type defined in Setting.metadata.',
  ),
  'metadata?': GoogleCloudResourcesettingsV1SettingMetadataSchema.describe(
    'Output only. Metadata about a setting which is not editable by the end user.',
  ),
  'name?': type('string').describe(
    'The resource name of the setting. Must be in one of the following forms: * `projects/{project_number}/settings/{setting_name}` * `folders/{folder_id}/settings/{setting_name}` * `organizations/{organization_id}/settings/{setting_name}` For example, "/projects/123/settings/gcp-enableMyFeature"',
  ),
}).describe('The schema for settings.')

export type GoogleCloudResourcesettingsV1SettingSchema =
  typeof GoogleCloudResourcesettingsV1SettingSchema.infer

export const GoogleCloudResourcesettingsV1ListSettingsResponseSchema = type({
  'nextPageToken?': type('string').describe('Unused. A page token used to retrieve the next page.'),
  'settings?': type(GoogleCloudResourcesettingsV1SettingSchema)
    .array()
    .describe('A list of settings that are available at the specified Cloud resource.'),
}).describe('The response from ListSettings.')

export type GoogleCloudResourcesettingsV1ListSettingsResponseSchema =
  typeof GoogleCloudResourcesettingsV1ListSettingsResponseSchema.infer
