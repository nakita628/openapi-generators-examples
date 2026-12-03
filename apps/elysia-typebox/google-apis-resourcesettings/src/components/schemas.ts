import { t } from 'elysia'

export const GoogleCloudResourcesettingsV1ValueEnumValueSchema = t.Object(
  { value: t.Optional(t.String({ description: 'The value of this enum' })) },
  {
    description:
      'A enum value that can hold any enum type setting values. Each enum type is represented by a number, this representation is stored in the definitions.',
  },
)

export const GoogleCloudResourcesettingsV1ValueStringMapSchema = t.Object(
  {
    mappings: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The key-value pairs in the map' }),
    ),
  },
  {
    description:
      'A string->string map value that can hold a map of string keys to string values. The maximum length of each string is 200 characters and there can be a maximum of 50 key-value pairs in the map.',
  },
)

export const GoogleCloudResourcesettingsV1ValueStringSetSchema = t.Object(
  { values: t.Optional(t.Array(t.String(), { description: 'The strings in the set' })) },
  {
    description:
      'A string set value that can hold a set of strings. The maximum length of each string is 200 characters and there can be a maximum of 50 strings in the string set.',
  },
)

export const GoogleCloudResourcesettingsV1ValueSchema = t.Object(
  {
    booleanValue: t.Optional(
      t.Boolean({ description: 'Defines this value as being a boolean value.' }),
    ),
    durationValue: t.Optional(t.String({ description: 'Defines this value as being a Duration.' })),
    enumValue: t.Optional(GoogleCloudResourcesettingsV1ValueEnumValueSchema),
    stringMapValue: t.Optional(GoogleCloudResourcesettingsV1ValueStringMapSchema),
    stringSetValue: t.Optional(GoogleCloudResourcesettingsV1ValueStringSetSchema),
    stringValue: t.Optional(
      t.String({ description: 'Defines this value as being a string value.' }),
    ),
  },
  { description: 'The data in a setting value.' },
)

export const GoogleCloudResourcesettingsV1SettingMetadataSchema = t.Object(
  {
    dataType: t.Optional(
      t.UnionEnum(
        [
          'DATA_TYPE_UNSPECIFIED',
          'BOOLEAN',
          'STRING',
          'STRING_SET',
          'ENUM_VALUE',
          'DURATION_VALUE',
          'STRING_MAP',
        ],
        { description: 'The data type for this setting.', default: undefined },
      ),
    ),
    defaultValue: t.Optional(GoogleCloudResourcesettingsV1ValueSchema),
    description: t.Optional(
      t.String({ description: 'A detailed description of what this setting does.' }),
    ),
    displayName: t.Optional(t.String({ description: 'The human readable name for this setting.' })),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'A flag indicating that values of this setting cannot be modified. See documentation for the specific setting for updates and reasons.',
      }),
    ),
  },
  { description: 'Metadata about a setting which is not editable by the end user.' },
)

export const GoogleCloudResourcesettingsV1SettingSchema = t.Object(
  {
    effectiveValue: t.ReadonlyOptional(GoogleCloudResourcesettingsV1ValueSchema),
    etag: t.Optional(
      t.String({
        description:
          'A fingerprint used for optimistic concurrency. See UpdateSetting for more details.',
      }),
    ),
    localValue: t.Optional(GoogleCloudResourcesettingsV1ValueSchema),
    metadata: t.ReadonlyOptional(GoogleCloudResourcesettingsV1SettingMetadataSchema),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the setting. Must be in one of the following forms: * `projects/{project_number}/settings/{setting_name}` * `folders/{folder_id}/settings/{setting_name}` * `organizations/{organization_id}/settings/{setting_name}` For example, "/projects/123/settings/gcp-enableMyFeature"',
      }),
    ),
  },
  { description: 'The schema for settings.' },
)

export const GoogleCloudResourcesettingsV1ListSettingsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Unused. A page token used to retrieve the next page.' }),
    ),
    settings: t.Optional(
      t.Array(GoogleCloudResourcesettingsV1SettingSchema, {
        description: 'A list of settings that are available at the specified Cloud resource.',
      }),
    ),
  },
  { description: 'The response from ListSettings.' },
)
