import { t } from 'elysia'

export const ArtifactDescriptionSchema = t.String({
  example: '"Artifact description"',
  description: 'Description of the artifact.',
})

export const ArtifactIdSchema = t.String({
  example: '"example-artifact"',
  description: 'The ID of a single artifact.',
})

export const GroupIdSchema = t.String({
  example: '"my-group"',
  description: 'An ID of a single artifact group.',
})

export const PropertiesSchema = t.Record(t.String(), t.String(), {
  description: 'User-defined name-value pairs. Name and value must be strings.',
})

export const ArtifactReferenceSchema = t.Object(
  {
    artifactId: t.String(),
    groupId: t.String(),
    name: t.String(),
    version: t.Optional(t.String()),
  },
  {
    example: {
      artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
      groupId: 'mygroup',
      name: 'foo.bar.Open',
      version: '2',
    },
    title: 'Root Type for ArtifactReference',
    description:
      'A reference to a different artifact. Typically used with artifact types that can have dependencies like Protobuf.',
  },
)

export const ArtifactStateSchema = t.UnionEnum(['ENABLED', 'DISABLED', 'DEPRECATED'], {
  description:
    'Describes the state of an artifact or artifact version.  The following states\nare possible:\n\n* ENABLED\n* DISABLED\n* DEPRECATED\n',
  default: undefined,
})

export const ArtifactTypeSchema = t.String({ example: 'AVRO', description: '' })

export const ArtifactMetaDataSchema = t.Object(
  {
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    createdBy: t.String(),
    createdOn: t.Date(),
    description: t.Optional(t.String()),
    globalId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    groupId: t.Optional(GroupIdSchema),
    id: ArtifactIdSchema,
    labels: t.Optional(t.Array(t.String(), { description: '' })),
    modifiedBy: t.String(),
    modifiedOn: t.Date(),
    name: t.Optional(t.String()),
    properties: t.Optional(PropertiesSchema),
    references: t.Optional(t.Array(ArtifactReferenceSchema, { description: '' })),
    state: ArtifactStateSchema,
    type: ArtifactTypeSchema,
    version: t.String({ description: '' }),
  },
  {
    example: {
      contentId: 82736,
      createdBy: 'user1',
      createdOn: '2019-03-22T12:51:19Z',
      description: 'Description of the artifact',
      globalId: 12984719247,
      groupId: 'My-Group',
      id: 'Procurement-Invoice',
      labels: ['label-1', 'label-2'],
      modifiedBy: 'user2',
      modifiedOn: '2019-07-19T15:09:00Z',
      name: 'Artifact Name',
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      references: [
        {
          artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
          groupId: 'mygroup',
          name: 'foo.bar.Open',
          version: 2,
        },
      ],
      type: 'AVRO',
      version: 18,
    },
    title: 'Root Type for ArtifactMetaData',
    description: '',
  },
)

export const ArtifactNameSchema = t.String({
  example: '"Artifact name"',
  description: 'Name of the artifact.',
})

export const ArtifactOwnerSchema = t.Object(
  { owner: t.Optional(t.String()) },
  {
    example: { owner: 'bwayne' },
    title: 'Root Type for ArtifactOwner',
    description: 'Describes the ownership of an artifact.',
  },
)

export const SearchedArtifactSchema = t.Object(
  {
    createdBy: t.String({ description: '' }),
    createdOn: t.Date({ description: '' }),
    description: t.Optional(t.String({ description: '' })),
    groupId: t.Optional(GroupIdSchema),
    id: ArtifactIdSchema,
    labels: t.Optional(t.Array(t.String(), { description: '' })),
    modifiedBy: t.Optional(t.String({ description: '' })),
    modifiedOn: t.Optional(t.Date({ description: '' })),
    name: t.Optional(t.String({ description: '' })),
    state: ArtifactStateSchema,
    type: ArtifactTypeSchema,
  },
  {
    example: {
      createdBy: 'user1',
      createdOn: '2019-03-22T12:51:19Z',
      description: 'Description of the artifact',
      groupId: 'My-Group',
      id: 'Procurement-Invoice',
      labels: ['current', 'internal'],
      name: 'Artifact Name',
      state: 'ENABLED',
      type: 'AVRO',
    },
    description:
      'Models a single artifact from the result set returned when searching for artifacts.',
  },
)

export const ArtifactSearchResultsSchema = t.Object(
  {
    artifacts: t.Array(SearchedArtifactSchema, {
      description: 'The artifacts returned in the result set.',
    }),
    count: t.Integer({
      maximum: 9007199254740991,
      description:
        'The total number of artifacts that matched the query that produced the result set (may be \nmore than the number of artifacts in the result set).',
    }),
  },
  { description: 'Describes the response received when searching for artifacts.' },
)

export const ArtifactTypeInfoSchema = t.Object(
  { name: t.Optional(t.String()) },
  { example: { name: 'AVRO' }, description: '' },
)

export const ConfigurationPropertySchema = t.Object(
  {
    description: t.String({ description: '' }),
    label: t.String({ description: '' }),
    name: t.String(),
    type: t.String({ description: '' }),
    value: t.String(),
  },
  {
    example: {
      description:
        'When enabled, the registry will allow only the artifact owner (creator) to modify an artifact.',
      label: 'Owner Only Authorization',
      name: 'registry.auth.owner-only-authorization',
      type: 'boolean',
      value: 'true',
    },
    title: 'Root Type for ConfigurationProperty',
    description: '',
  },
)

export const ContentCreateRequestSchema = t.Object(
  {
    content: t.String({
      example: '',
      description:
        'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
    }),
    references: t.Array(ArtifactReferenceSchema, {
      description: 'Collection of references to other artifacts.',
    }),
  },
  { description: '' },
)

export const CreateGroupMetaDataSchema = t.Object(
  {
    description: t.Optional(t.String()),
    id: t.String({ description: '' }),
    properties: t.Optional(PropertiesSchema),
  },
  {
    example: {
      description: 'The description of the artifact.',
      id: 'group-identifier',
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
    },
    title: 'Root Type for CreateGroupMetaData',
    description: '',
  },
)

export const DownloadRefSchema = t.Object(
  { downloadId: t.String(), href: t.Optional(t.String()) },
  {
    example: {
      downloadId: '247-4987490-297845',
      href: 'https://54321.registry.examples.org/apis/registry/v2/downloads/247-4987490-297845',
    },
    title: 'Root Type for Download',
    description: 'Models a download "link".  Useful for browser use-cases.',
  },
)

export const EditableMetaDataSchema = t.Object(
  {
    description: t.Optional(t.String()),
    labels: t.Optional(t.Array(t.String(), { description: '' })),
    name: t.Optional(t.String()),
    properties: t.Optional(PropertiesSchema),
  },
  {
    example: {
      description: 'The description of the artifact.',
      labels: ['regional', 'global'],
      name: 'Artifact Name',
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
    },
    title: 'Root Type for EditableArtifactMetaData',
    description: '',
  },
)

export const EncodedArtifactDescriptionSchema = t.String({
  example: '"QXJ0aWZhY3QgZGVzY3JpcHRpb24K"',
  description: 'Base64 encoded description of the artifact.',
})

export const EncodedArtifactNameSchema = t.String({
  example: '"QXJ0aWZhY3QgbmFtZQo="',
  description: 'Base64 encoded name of the artifact.',
})

export const ErrorSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        description:
          'Full details about the error.  This might contain a server stack trace, for example.',
      }),
    ),
    error_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The server-side error code.',
      }),
    ),
    message: t.Optional(t.String({ description: 'The short error message.' })),
    name: t.Optional(
      t.String({
        description:
          'The error name - typically the classname of the exception thrown by the server.',
      }),
    ),
  },
  {
    example: { error_code: 500, message: 'An error occurred somewhere.' },
    title: 'Root Type for Error',
    description:
      'All error responses, whether `4xx` or `5xx` will include one of these as the response\nbody.',
  },
)

export const FileContentSchema = t.File()

export const GroupMetaDataSchema = t.Object(
  {
    createdBy: t.String(),
    createdOn: t.Date(),
    description: t.String(),
    id: GroupIdSchema,
    modifiedBy: t.String(),
    modifiedOn: t.Date(),
    properties: PropertiesSchema,
  },
  {
    example: {
      artifactsType: 'AVRO',
      createdBy: 'user1',
      createdOn: '2019-03-22T12:51:19Z',
      description: 'Description of the group',
      id: 'group-identifier',
      modifiedBy: 'user2',
      modifiedOn: '2019-07-19T15:09:00Z',
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
    },
    title: 'Root Type for GroupMetaData',
    description: '',
  },
)

export const SearchedGroupSchema = t.Object(
  {
    createdBy: t.String({ description: '' }),
    createdOn: t.Date({ description: '' }),
    description: t.String({ description: '' }),
    id: GroupIdSchema,
    modifiedBy: t.String({ description: '' }),
    modifiedOn: t.Date({ description: '' }),
  },
  {
    example: {
      createdBy: 'user1',
      createdOn: '2019-03-22T12:51:19Z',
      description: 'Description of the group',
      id: 'My-Group',
      modifiedBy: 'user1',
      modifiedOn: '2019-03-22T12:51:19Z',
      name: 'Group Name',
    },
    description: 'Models a single group from the result set returned when searching for groups.',
  },
)

export const GroupSearchResultsSchema = t.Object(
  {
    count: t.Integer({
      maximum: 9007199254740991,
      description:
        'The total number of groups that matched the query that produced the result set (may be \nmore than the number of groups in the result set).',
    }),
    groups: t.Array(SearchedGroupSchema, { description: 'The groups returned in the result set.' }),
  },
  { description: 'Describes the response received when searching for groups.' },
)

export const IfExistsSchema = t.UnionEnum(['FAIL', 'UPDATE', 'RETURN', 'RETURN_OR_UPDATE'], {
  description: '',
  default: undefined,
})

export const LimitsSchema = t.Object(
  {
    maxArtifactDescriptionLengthChars: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    maxArtifactLabelsCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxArtifactNameLengthChars: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    maxArtifactPropertiesCount: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    maxArtifactsCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxLabelSizeBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxPropertyKeySizeBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxPropertyValueSizeBytes: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    maxRequestsPerSecondCount: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    maxSchemaSizeBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxTotalSchemasCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxVersionsPerArtifactCount: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
  },
  {
    example: {
      maxArtifactDescriptionLengthChars: -1,
      maxArtifactLabelsCount: -1,
      maxArtifactNameLengthChars: -1,
      maxArtifactPropertiesCount: -1,
      maxArtifactsCount: -1,
      maxLabelSizeBytes: -1,
      maxPropertyKeySizeBytes: -1,
      maxPropertyValueSizeBytes: -1,
      maxRequestsPerSecondCount: -1,
      maxSchemaSizeBytes: -1,
      maxTotalSchemasCount: -1,
      maxVersionsPerArtifactCount: -1,
    },
    title: 'Root Type for Limits',
    description:
      'List of limitations on used resources, that are applied on the current instance of Registry.\nKeys represent the resource type and are suffixed by the corresponding unit.\nValues are integers. Only non-negative values are allowed, with the exception of -1, which means that the limit is not applied.',
  },
)

export const LogLevelSchema = t.UnionEnum(
  [
    'DEBUG',
    'TRACE',
    'WARN',
    'ERROR',
    'SEVERE',
    'WARNING',
    'INFO',
    'CONFIG',
    'FINE',
    'FINER',
    'FINEST',
  ],
  { description: '', default: undefined },
)

export const LogConfigurationSchema = t.Object({ level: LogLevelSchema }, { description: '' })

export const NamedLogConfigurationSchema = t.Intersect(
  [t.Object({ name: t.String({ description: '' }) }), LogConfigurationSchema],
  { description: '' },
)

export const RoleTypeSchema = t.UnionEnum(['READ_ONLY', 'DEVELOPER', 'ADMIN'], {
  description: '',
  default: undefined,
})

export const RoleMappingSchema = t.Object(
  {
    principalId: t.String({ description: '' }),
    principalName: t.Optional(t.String({ description: 'A friendly name for the principal.' })),
    role: RoleTypeSchema,
  },
  {
    example: {
      principalId: 'svc_account_84874587_123484',
      principalName: 'famartin-svc-account',
      role: 'READ_ONLY',
    },
    description: 'The mapping between a user/principal and their role.',
  },
)

export const RuleTypeSchema = t.UnionEnum(['VALIDITY', 'COMPATIBILITY'], {
  example: 'VALIDITY',
  description: '',
  default: undefined,
})

export const RuleSchema = t.Object(
  { config: t.String(), type: t.Optional(RuleTypeSchema) },
  { example: { config: 'FULL', type: 'VALIDITY' }, title: 'Root Type for Rule', description: '' },
)

export const RuleViolationCauseSchema = t.Object(
  { context: t.Optional(t.String()), description: t.Optional(t.String()) },
  {
    example: {
      context: '/info/externalDocs[url]',
      description: 'External documentation URL is not valid (it must be formatted as a URL).',
    },
    title: 'Root Type for RuleViolationCause',
    description: '',
  },
)

export const RuleViolationErrorSchema = t.Intersect(
  [
    t.Object({
      causes: t.Array(RuleViolationCauseSchema, { description: 'List of rule violation causes.' }),
    }),
    ErrorSchema,
  ],
  {
    example: {
      causes: [
        { context: '/info[title]', description: 'API is missing a title' },
        {
          context: '/paths[/invoices]/put[operationId]',
          description: 'Operation IDs must be unique',
        },
      ],
      error_code: 409,
      message: 'Artifact failed validation',
    },
    title: 'Root Type for Error',
    description:
      'All error responses, whether `4xx` or `5xx` will include one of these as the response\nbody.',
  },
)

export const SearchedVersionSchema = t.Object(
  {
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    createdBy: t.String({ description: '' }),
    createdOn: t.Date({ description: '' }),
    description: t.Optional(t.String({ description: '' })),
    globalId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    labels: t.Optional(t.Array(t.String(), { description: '' })),
    name: t.Optional(t.String({ description: '' })),
    properties: t.Optional(PropertiesSchema),
    references: t.Array(ArtifactReferenceSchema, { description: '' }),
    state: ArtifactStateSchema,
    type: ArtifactTypeSchema,
    version: t.String({ description: '' }),
  },
  {
    example: {
      contentId: 62,
      createdBy: 'some text',
      createdOn: '2018-02-10T09:30Z',
      description: 'Description of the artifact version',
      globalId: 37,
      labels: ['current', 'internal'],
      name: 'Artifact Version Name',
      properties: {},
      references: {},
      state: 'ENABLED',
      type: 'AVRO',
      version: 85,
    },
    description:
      'Models a single artifact from the result set returned when searching for artifacts.',
  },
)

export const SortBySchema = t.UnionEnum(['name', 'createdOn'], {
  description: '',
  default: undefined,
})

export const SortOrderSchema = t.UnionEnum(['asc', 'desc'], { description: '', default: undefined })

export const SystemInfoSchema = t.Object(
  {
    builtOn: t.Optional(t.Date()),
    description: t.Optional(t.String()),
    name: t.Optional(t.String()),
    version: t.Optional(t.String()),
  },
  {
    example: {
      builtOn: '2021-03-19T12:55:00Z',
      description: 'The Apicurio Registry application.',
      name: 'Apicurio Registry (SQL)',
      version: '2.0.0.Final',
    },
    title: 'Root Type for SystemInfo',
    description: '',
  },
)

export const UpdateConfigurationPropertySchema = t.Object(
  { value: t.String() },
  {
    example: { value: 'true' },
    title: 'Root Type for UpdateConfigurationProperty',
    description: '',
  },
)

export const UpdateRoleSchema = t.Object(
  { role: RoleTypeSchema },
  { example: { role: 'READ_ONLY' }, title: 'Root Type for UpdateRole', description: '' },
)

export const UpdateStateSchema = t.Object(
  { state: ArtifactStateSchema },
  { example: { state: 'DISABLED' }, title: 'Root Type for UpdateState', description: '' },
)

export const UserInfoSchema = t.Object(
  {
    admin: t.Optional(t.Boolean()),
    developer: t.Optional(t.Boolean()),
    displayName: t.Optional(t.String()),
    username: t.Optional(t.String()),
    viewer: t.Optional(t.Boolean()),
  },
  {
    example: {
      admin: true,
      developer: false,
      displayName: 'Diana Prince',
      username: 'dprince',
      viewer: false,
    },
    title: 'Root Type for UserInfo',
    description: 'Information about a single user.',
  },
)

export const VersionSchema = t.String({
  example: '"3.1.6"',
  description:
    'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
})

export const VersionMetaDataSchema = t.Object(
  {
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    createdBy: t.String(),
    createdOn: t.Date(),
    description: t.Optional(t.String()),
    globalId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    groupId: t.Optional(GroupIdSchema),
    id: ArtifactIdSchema,
    labels: t.Optional(t.Array(t.String(), { description: '' })),
    name: t.Optional(t.String()),
    properties: t.Optional(PropertiesSchema),
    state: t.Optional(ArtifactStateSchema),
    type: ArtifactTypeSchema,
    version: t.String(),
  },
  {
    example: {
      contentId: 12347,
      createdBy: 'user1',
      createdOn: '2019-05-17T12:00:00Z',
      description: 'The description of the artifact',
      globalId: 183282932983,
      groupId: 'My-Group',
      id: 'my-artifact-id',
      labels: ['label-1', 'label-2'],
      name: 'Artifact Name',
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      references: [
        {
          artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
          groupId: 'mygroup',
          name: 'foo.bar.Open',
          version: 2,
        },
      ],
      type: 'PROTOBUF',
      version: 1221432,
    },
    title: 'Root Type for ArtifactVersionMetaData',
    description: '',
  },
)

export const VersionSearchResultsSchema = t.Object(
  {
    count: t.Integer({
      maximum: 9007199254740991,
      description:
        'The total number of versions that matched the query (may be more than the number of versions\nreturned in the result set).',
    }),
    versions: t.Array(SearchedVersionSchema, {
      description: 'The collection of artifact versions returned in the result set.',
    }),
  },
  { description: 'Describes the response received when searching for artifacts.' },
)
