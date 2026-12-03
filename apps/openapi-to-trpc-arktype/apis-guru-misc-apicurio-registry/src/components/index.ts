import { type } from 'arktype'

export const ArtifactDescriptionSchema = type('string').describe('Description of the artifact.')

export type ArtifactDescriptionSchema = typeof ArtifactDescriptionSchema.infer

export const ArtifactIdSchema = type('string').describe('The ID of a single artifact.')

export type ArtifactIdSchema = typeof ArtifactIdSchema.infer

export const GroupIdSchema = type('string').describe('An ID of a single artifact group.')

export type GroupIdSchema = typeof GroupIdSchema.infer

export const PropertiesSchema = type({ '[string]': 'string' }).describe(
  'User-defined name-value pairs. Name and value must be strings.',
)

export type PropertiesSchema = typeof PropertiesSchema.infer

export const ArtifactReferenceSchema = type({
  artifactId: 'string',
  groupId: 'string',
  name: 'string',
  'version?': 'string',
}).describe(
  'A reference to a different artifact. Typically used with artifact types that can have dependencies like Protobuf.',
)

export type ArtifactReferenceSchema = typeof ArtifactReferenceSchema.infer

export const ArtifactStateSchema = type("'ENABLED' | 'DISABLED' | 'DEPRECATED'").describe(
  'Describes the state of an artifact or artifact version.  The following states\nare possible:\n\n* ENABLED\n* DISABLED\n* DEPRECATED\n',
)

export type ArtifactStateSchema = typeof ArtifactStateSchema.infer

export const ArtifactTypeSchema = type('string').describe('')

export type ArtifactTypeSchema = typeof ArtifactTypeSchema.infer

export const ArtifactMetaDataSchema = type({
  contentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  createdBy: 'string',
  createdOn: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  globalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'groupId?': GroupIdSchema.describe(''),
  id: ArtifactIdSchema.describe(''),
  'labels?': type('string[]').describe(''),
  modifiedBy: 'string',
  modifiedOn: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'name?': 'string',
  'properties?': PropertiesSchema.describe(''),
  'references?': type(ArtifactReferenceSchema).array().describe(''),
  state: ArtifactStateSchema.describe(''),
  type: ArtifactTypeSchema.describe(''),
  version: type('string').describe(''),
  group: 'unknown',
}).describe('')

export type ArtifactMetaDataSchema = typeof ArtifactMetaDataSchema.infer

export const ArtifactNameSchema = type('string').describe('Name of the artifact.')

export type ArtifactNameSchema = typeof ArtifactNameSchema.infer

export const ArtifactOwnerSchema = type({ 'owner?': 'string' }).describe(
  'Describes the ownership of an artifact.',
)

export type ArtifactOwnerSchema = typeof ArtifactOwnerSchema.infer

export const SearchedArtifactSchema = type({
  createdBy: type('string').describe(''),
  createdOn: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'description?': type('string').describe(''),
  'groupId?': GroupIdSchema.describe(''),
  id: ArtifactIdSchema.describe(''),
  'labels?': type('string[]').describe(''),
  'modifiedBy?': type('string').describe(''),
  'modifiedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'name?': type('string').describe(''),
  state: ArtifactStateSchema.describe(''),
  type: ArtifactTypeSchema.describe(''),
  group: 'unknown',
}).describe('Models a single artifact from the result set returned when searching for artifacts.')

export type SearchedArtifactSchema = typeof SearchedArtifactSchema.infer

export const ArtifactSearchResultsSchema = type({
  artifacts: type(SearchedArtifactSchema)
    .array()
    .describe('The artifacts returned in the result set.'),
  count: type('number.integer').describe(
    'The total number of artifacts that matched the query that produced the result set (may be \nmore than the number of artifacts in the result set).',
  ),
}).describe('Describes the response received when searching for artifacts.')

export type ArtifactSearchResultsSchema = typeof ArtifactSearchResultsSchema.infer

export const ArtifactTypeInfoSchema = type({ 'name?': 'string' }).describe('')

export type ArtifactTypeInfoSchema = typeof ArtifactTypeInfoSchema.infer

export const ConfigurationPropertySchema = type({
  description: type('string').describe(''),
  label: type('string').describe(''),
  name: 'string',
  type: type('string').describe(''),
  value: 'string',
}).describe('')

export type ConfigurationPropertySchema = typeof ConfigurationPropertySchema.infer

export const ContentCreateRequestSchema = type({
  content: type('string').describe(
    'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
  ),
  references: type(ArtifactReferenceSchema)
    .array()
    .describe('Collection of references to other artifacts.'),
}).describe('')

export type ContentCreateRequestSchema = typeof ContentCreateRequestSchema.infer

export const CreateGroupMetaDataSchema = type({
  'description?': 'string',
  id: type('string').describe(''),
  'properties?': PropertiesSchema.describe(''),
}).describe('')

export type CreateGroupMetaDataSchema = typeof CreateGroupMetaDataSchema.infer

export const DownloadRefSchema = type({ downloadId: 'string', 'href?': 'string' }).describe(
  'Models a download "link".  Useful for browser use-cases.',
)

export type DownloadRefSchema = typeof DownloadRefSchema.infer

export const EditableMetaDataSchema = type({
  'description?': 'string',
  'labels?': type('string[]').describe(''),
  'name?': 'string',
  'properties?': PropertiesSchema.describe(''),
}).describe('')

export type EditableMetaDataSchema = typeof EditableMetaDataSchema.infer

export const EncodedArtifactDescriptionSchema = type('string').describe(
  'Base64 encoded description of the artifact.',
)

export type EncodedArtifactDescriptionSchema = typeof EncodedArtifactDescriptionSchema.infer

export const EncodedArtifactNameSchema = type('string').describe(
  'Base64 encoded name of the artifact.',
)

export type EncodedArtifactNameSchema = typeof EncodedArtifactNameSchema.infer

export const ErrorSchema = type({
  'detail?': type('string').describe(
    'Full details about the error.  This might contain a server stack trace, for example.',
  ),
  'error_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The server-side error code.',
  ),
  'message?': type('string').describe('The short error message.'),
  'name?': type('string').describe(
    'The error name - typically the classname of the exception thrown by the server.',
  ),
}).describe(
  'All error responses, whether `4xx` or `5xx` will include one of these as the response\nbody.',
)

export type ErrorSchema = typeof ErrorSchema.infer

export const FileContentSchema = type('File')

export type FileContentSchema = typeof FileContentSchema.infer

export const GroupMetaDataSchema = type({
  createdBy: 'string',
  createdOn: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: 'string',
  id: GroupIdSchema.describe(''),
  modifiedBy: 'string',
  modifiedOn: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  properties: PropertiesSchema.describe(''),
}).describe('')

export type GroupMetaDataSchema = typeof GroupMetaDataSchema.infer

export const SearchedGroupSchema = type({
  createdBy: type('string').describe(''),
  createdOn: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  description: type('string').describe(''),
  id: GroupIdSchema.describe(''),
  modifiedBy: type('string').describe(''),
  modifiedOn: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
}).describe('Models a single group from the result set returned when searching for groups.')

export type SearchedGroupSchema = typeof SearchedGroupSchema.infer

export const GroupSearchResultsSchema = type({
  count: type('number.integer').describe(
    'The total number of groups that matched the query that produced the result set (may be \nmore than the number of groups in the result set).',
  ),
  groups: type(SearchedGroupSchema).array().describe('The groups returned in the result set.'),
}).describe('Describes the response received when searching for groups.')

export type GroupSearchResultsSchema = typeof GroupSearchResultsSchema.infer

export const IfExistsSchema = type("'FAIL' | 'UPDATE' | 'RETURN' | 'RETURN_OR_UPDATE'").describe('')

export type IfExistsSchema = typeof IfExistsSchema.infer

export const LimitsSchema = type({
  'maxArtifactDescriptionLengthChars?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxArtifactLabelsCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxArtifactNameLengthChars?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxArtifactPropertiesCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxArtifactsCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxLabelSizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxPropertyKeySizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxPropertyValueSizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxRequestsPerSecondCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxSchemaSizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxTotalSchemasCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxVersionsPerArtifactCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe(
  'List of limitations on used resources, that are applied on the current instance of Registry.\nKeys represent the resource type and are suffixed by the corresponding unit.\nValues are integers. Only non-negative values are allowed, with the exception of -1, which means that the limit is not applied.',
)

export type LimitsSchema = typeof LimitsSchema.infer

export const LogLevelSchema = type(
  "'DEBUG' | 'TRACE' | 'WARN' | 'ERROR' | 'SEVERE' | 'WARNING' | 'INFO' | 'CONFIG' | 'FINE' | 'FINER' | 'FINEST'",
).describe('')

export type LogLevelSchema = typeof LogLevelSchema.infer

export const LogConfigurationSchema = type({ level: LogLevelSchema.describe('') }).describe('')

export type LogConfigurationSchema = typeof LogConfigurationSchema.infer

export const NamedLogConfigurationSchema = type(type({ name: type('string').describe('') }))
  .and(LogConfigurationSchema)
  .describe('')

export type NamedLogConfigurationSchema = typeof NamedLogConfigurationSchema.infer

export const RoleTypeSchema = type("'READ_ONLY' | 'DEVELOPER' | 'ADMIN'").describe('')

export type RoleTypeSchema = typeof RoleTypeSchema.infer

export const RoleMappingSchema = type({
  principalId: type('string').describe(''),
  'principalName?': type('string').describe('A friendly name for the principal.'),
  role: RoleTypeSchema.describe(''),
}).describe('The mapping between a user/principal and their role.')

export type RoleMappingSchema = typeof RoleMappingSchema.infer

export const RuleTypeSchema = type("'VALIDITY' | 'COMPATIBILITY'").describe('')

export type RuleTypeSchema = typeof RuleTypeSchema.infer

export const RuleSchema = type({ config: 'string', 'type?': RuleTypeSchema }).describe('')

export type RuleSchema = typeof RuleSchema.infer

export const RuleViolationCauseSchema = type({
  'context?': 'string',
  'description?': 'string',
}).describe('')

export type RuleViolationCauseSchema = typeof RuleViolationCauseSchema.infer

export const RuleViolationErrorSchema = type(
  type({
    causes: type(RuleViolationCauseSchema).array().describe('List of rule violation causes.'),
  }),
)
  .and(ErrorSchema)
  .describe(
    'All error responses, whether `4xx` or `5xx` will include one of these as the response\nbody.',
  )

export type RuleViolationErrorSchema = typeof RuleViolationErrorSchema.infer

export const SearchedVersionSchema = type({
  contentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  createdBy: type('string').describe(''),
  createdOn: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'description?': type('string').describe(''),
  globalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'labels?': type('string[]').describe(''),
  'name?': type('string').describe(''),
  'properties?': PropertiesSchema.describe(''),
  references: type(ArtifactReferenceSchema).array().describe(''),
  state: ArtifactStateSchema.describe(''),
  type: ArtifactTypeSchema.describe(''),
  version: type('string').describe(''),
}).describe('Models a single artifact from the result set returned when searching for artifacts.')

export type SearchedVersionSchema = typeof SearchedVersionSchema.infer

export const SortBySchema = type("'name' | 'createdOn'").describe('')

export type SortBySchema = typeof SortBySchema.infer

export const SortOrderSchema = type("'asc' | 'desc'").describe('')

export type SortOrderSchema = typeof SortOrderSchema.infer

export const SystemInfoSchema = type({
  'builtOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'name?': 'string',
  'version?': 'string',
}).describe('')

export type SystemInfoSchema = typeof SystemInfoSchema.infer

export const UpdateConfigurationPropertySchema = type({ value: 'string' }).describe('')

export type UpdateConfigurationPropertySchema = typeof UpdateConfigurationPropertySchema.infer

export const UpdateRoleSchema = type({ role: RoleTypeSchema }).describe('')

export type UpdateRoleSchema = typeof UpdateRoleSchema.infer

export const UpdateStateSchema = type({ state: ArtifactStateSchema }).describe('')

export type UpdateStateSchema = typeof UpdateStateSchema.infer

export const UserInfoSchema = type({
  'admin?': 'boolean',
  'developer?': 'boolean',
  'displayName?': 'string',
  'username?': 'string',
  'viewer?': 'boolean',
}).describe('Information about a single user.')

export type UserInfoSchema = typeof UserInfoSchema.infer

export const VersionSchema = type('string').describe(
  'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
)

export type VersionSchema = typeof VersionSchema.infer

export const VersionMetaDataSchema = type({
  contentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  createdBy: 'string',
  createdOn: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  globalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'groupId?': GroupIdSchema.describe(''),
  id: ArtifactIdSchema.describe(''),
  'labels?': type('string[]').describe(''),
  'name?': 'string',
  'properties?': PropertiesSchema.describe(''),
  'state?': ArtifactStateSchema.describe(''),
  type: ArtifactTypeSchema.describe(''),
  version: 'string',
}).describe('')

export type VersionMetaDataSchema = typeof VersionMetaDataSchema.infer

export const VersionSearchResultsSchema = type({
  count: type('number.integer').describe(
    'The total number of versions that matched the query (may be more than the number of versions\nreturned in the result set).',
  ),
  versions: type(SearchedVersionSchema)
    .array()
    .describe('The collection of artifact versions returned in the result set.'),
}).describe('Describes the response received when searching for artifacts.')

export type VersionSearchResultsSchema = typeof VersionSearchResultsSchema.infer
