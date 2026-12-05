import { t } from 'elysia'

export const PropertiesSchema = t.Record(t.String(), t.String(), {
  description: 'User-defined name-value pairs. Name and value must be strings.',
})

export const EditableMetaDataSchema = t.Object(
  {
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    labels: t.Optional(t.Array(t.String(), { description: '' })),
    properties: t.Optional(PropertiesSchema),
  },
  {
    example: {
      name: 'Artifact Name',
      description: 'The description of the artifact.',
      labels: ['regional', 'global'],
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
    },
    title: 'Root Type for EditableArtifactMetaData',
    description: '',
  },
)

export const RuleTypeSchema = t.UnionEnum(
  ['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE'],
  { example: 'VALIDITY', description: '', default: undefined },
)

export const RuleSchema = t.Object(
  { config: t.String(), type: t.Optional(RuleTypeSchema) },
  { example: { type: 'VALIDITY', config: 'FULL' }, title: 'Root Type for Rule', description: '' },
)

export const ErrorSchema = t.Object(
  {
    message: t.Optional(t.String({ description: 'The short error message.' })),
    error_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The server-side error code.',
      }),
    ),
    detail: t.Optional(
      t.String({
        description:
          'Full details about the error.  This might contain a server stack trace, for example.',
      }),
    ),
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

export const AuthErrorSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        example: 'UnauthorizedException: User is not authenticated.',
        description:
          'A human-readable explanation specific to this occurrence of the problem. Typically includes the exception class name and message.',
      }),
    ),
    title: t.String({
      example: 'User is not authenticated.',
      description: 'A short, human-readable summary of the problem type.',
    }),
    status: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The HTTP status code (401 for Unauthorized, 403 for Forbidden).',
    }),
    name: t.Optional(
      t.String({
        example: 'UnauthorizedException',
        description: 'The name of the error, typically the server exception class name.',
      }),
    ),
    type: t.Optional(
      t.String({
        description: 'A URI reference [RFC3986] that identifies the problem type (optional).',
      }),
    ),
    instance: t.Optional(
      t.String({
        description:
          'A URI reference that identifies the specific occurrence of the problem (optional).',
      }),
    ),
  },
  {
    example: {
      detail: 'UnauthorizedException: User is not authenticated.',
      title: 'User is not authenticated.',
      status: 401,
      name: 'UnauthorizedException',
    },
    title: 'Authentication/Authorization Error',
    description:
      'Error response returned when authentication fails (401) or authorization is denied (403).',
  },
)

export const ArtifactTypeSchema = t.String({ example: 'AVRO', description: '' })

export const ArtifactTypeInfoSchema = t.Object(
  { name: t.Optional(t.String()) },
  { example: { name: 'AVRO' }, description: '' },
)

export const ArtifactStateSchema = t.UnionEnum(['ENABLED', 'DISABLED', 'DEPRECATED'], {
  description:
    'Describes the state of an artifact or artifact version.  The following states\nare possible:\n\n* ENABLED\n* DISABLED\n* DEPRECATED\n',
  default: undefined,
})

export const UpdateStateSchema = t.Object(
  { state: ArtifactStateSchema },
  { example: { state: 'DISABLED' }, title: 'Root Type for UpdateState', description: '' },
)

export const ArtifactIdSchema = t.String({
  example: '"example-artifact"',
  description: 'The ID of a single artifact.',
})

export const GroupIdSchema = t.String({
  example: '"my-group"',
  description: 'An ID of a single artifact group.',
})

export const SearchedArtifactSchema = t.Object(
  {
    id: ArtifactIdSchema,
    name: t.Optional(t.String({ description: '' })),
    description: t.Optional(t.String({ description: '' })),
    createdOn: t.Date({ description: '' }),
    createdBy: t.String({ description: '' }),
    type: ArtifactTypeSchema,
    labels: t.Optional(t.Array(t.String(), { description: '' })),
    state: ArtifactStateSchema,
    modifiedOn: t.Optional(t.Date({ description: '' })),
    modifiedBy: t.Optional(t.String({ description: '' })),
    groupId: t.Optional(GroupIdSchema),
  },
  {
    example: {
      groupId: 'My-Group',
      id: 'Procurement-Invoice',
      name: 'Artifact Name',
      description: 'Description of the artifact',
      labels: ['current', 'internal'],
      type: 'AVRO',
      state: 'ENABLED',
      createdBy: 'user1',
      createdOn: '2019-03-22T12:51:19Z',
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

export const SortOrderSchema = t.UnionEnum(['asc', 'desc'], { description: '', default: undefined })

export const ArtifactReferenceSchema = t.Object(
  {
    groupId: t.String(),
    artifactId: t.String(),
    version: t.Optional(t.String()),
    name: t.String(),
  },
  {
    example: {
      groupId: 'mygroup',
      artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
      version: '2',
      name: 'foo.bar.Open',
    },
    title: 'Root Type for ArtifactReference',
    description:
      'A reference to a different artifact. Typically used with artifact types that can have dependencies like Protobuf.',
  },
)

export const SearchedVersionSchema = t.Object(
  {
    name: t.Optional(t.String({ description: '' })),
    description: t.Optional(t.String({ description: '' })),
    createdOn: t.Date({ description: '' }),
    createdBy: t.String({ description: '' }),
    type: ArtifactTypeSchema,
    labels: t.Optional(t.Array(t.String(), { description: '' })),
    state: ArtifactStateSchema,
    globalId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    version: t.String({ description: '' }),
    properties: t.Optional(PropertiesSchema),
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    references: t.Array(ArtifactReferenceSchema, { description: '' }),
  },
  {
    example: {
      name: 'Artifact Version Name',
      description: 'Description of the artifact version',
      labels: ['current', 'internal'],
      type: 'AVRO',
      state: 'ENABLED',
      createdOn: '2018-02-10T09:30Z',
      createdBy: 'some text',
      globalId: 37,
      version: 85,
      properties: {},
      contentId: 62,
      references: {},
    },
    description:
      'Models a single artifact from the result set returned when searching for artifacts.',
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

export const RuleViolationCauseSchema = t.Object(
  { description: t.Optional(t.String()), context: t.Optional(t.String()) },
  {
    example: {
      description: 'External documentation URL is not valid (it must be formatted as a URL).',
      context: '/info/externalDocs[url]',
    },
    title: 'Root Type for RuleViolationCause',
    description: '',
  },
)

export const VersionSchema = t.String({
  example: '"3.1.6"',
  description:
    'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
})

export const IfExistsSchema = t.UnionEnum(['FAIL', 'UPDATE', 'RETURN', 'RETURN_OR_UPDATE'], {
  description: '',
  default: undefined,
})

export const SortBySchema = t.UnionEnum(['name', 'createdOn'], {
  description: '',
  default: undefined,
})

export const SystemInfoSchema = t.Object(
  {
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    version: t.Optional(t.String()),
    builtOn: t.Optional(t.Date()),
  },
  {
    example: {
      name: 'Apicurio Registry (SQL)',
      description: 'The Apicurio Registry application.',
      version: '2.0.0.Final',
      builtOn: '2021-03-19T12:55:00Z',
    },
    title: 'Root Type for SystemInfo',
    description: '',
  },
)

export const FileContentSchema = t.File()

export const RoleTypeSchema = t.UnionEnum(['READ_ONLY', 'DEVELOPER', 'ADMIN'], {
  description: '',
  default: undefined,
})

export const RoleMappingSchema = t.Object(
  {
    principalId: t.String({ description: '' }),
    role: RoleTypeSchema,
    principalName: t.Optional(t.String({ description: 'A friendly name for the principal.' })),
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

export const UpdateRoleSchema = t.Object(
  { role: RoleTypeSchema },
  { example: { role: 'READ_ONLY' }, title: 'Root Type for UpdateRole', description: '' },
)

export const UserInfoSchema = t.Object(
  {
    username: t.Optional(t.String()),
    displayName: t.Optional(t.String()),
    admin: t.Optional(t.Boolean()),
    developer: t.Optional(t.Boolean()),
    viewer: t.Optional(t.Boolean()),
  },
  {
    example: {
      username: 'dprince',
      displayName: 'Diana Prince',
      admin: true,
      developer: false,
      viewer: false,
    },
    title: 'Root Type for UserInfo',
    description: 'Information about a single user.',
  },
)

export const EncodedArtifactNameSchema = t.String({
  example: '"QXJ0aWZhY3QgbmFtZQo="',
  description: 'Base64 encoded name of the artifact.',
})

export const EncodedArtifactDescriptionSchema = t.String({
  example: '"QXJ0aWZhY3QgZGVzY3JpcHRpb24K"',
  description: 'Base64 encoded description of the artifact.',
})

export const ArtifactNameSchema = t.String({
  example: '"Artifact name"',
  description: 'Name of the artifact.',
})

export const ArtifactDescriptionSchema = t.String({
  example: '"Artifact description"',
  description: 'Description of the artifact.',
})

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

export const ArtifactMetaDataSchema = t.Object(
  {
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    createdBy: t.String(),
    createdOn: t.Date(),
    modifiedBy: t.String(),
    modifiedOn: t.Date(),
    id: ArtifactIdSchema,
    version: t.String({ description: '' }),
    type: ArtifactTypeSchema,
    globalId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    state: ArtifactStateSchema,
    labels: t.Optional(t.Array(t.String(), { description: '' })),
    properties: t.Optional(PropertiesSchema),
    groupId: t.Optional(GroupIdSchema),
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    references: t.Optional(t.Array(ArtifactReferenceSchema, { description: '' })),
  },
  {
    example: {
      groupId: 'My-Group',
      id: 'Procurement-Invoice',
      name: 'Artifact Name',
      description: 'Description of the artifact',
      type: 'AVRO',
      version: 18,
      createdBy: 'user1',
      createdOn: '2019-03-22T12:51:19Z',
      modifiedBy: 'user2',
      modifiedOn: '2019-07-19T15:09:00Z',
      globalId: 12984719247,
      contentId: 82736,
      labels: ['label-1', 'label-2'],
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      references: [
        {
          groupId: 'mygroup',
          artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
          version: 2,
          name: 'foo.bar.Open',
        },
      ],
    },
    title: 'Root Type for ArtifactMetaData',
    description: '',
  },
)

export const VersionMetaDataSchema = t.Object(
  {
    version: t.String(),
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    createdBy: t.String(),
    createdOn: t.Date(),
    type: ArtifactTypeSchema,
    globalId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    state: t.Optional(ArtifactStateSchema),
    id: ArtifactIdSchema,
    labels: t.Optional(t.Array(t.String(), { description: '' })),
    properties: t.Optional(PropertiesSchema),
    groupId: t.Optional(GroupIdSchema),
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
  },
  {
    example: {
      groupId: 'My-Group',
      id: 'my-artifact-id',
      version: 1221432,
      type: 'PROTOBUF',
      name: 'Artifact Name',
      description: 'The description of the artifact',
      createdBy: 'user1',
      createdOn: '2019-05-17T12:00:00Z',
      globalId: 183282932983,
      contentId: 12347,
      labels: ['label-1', 'label-2'],
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      references: [
        {
          groupId: 'mygroup',
          artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
          version: 2,
          name: 'foo.bar.Open',
        },
      ],
    },
    title: 'Root Type for ArtifactVersionMetaData',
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
      error_code: 409,
      message: 'Artifact failed validation',
      causes: [
        { description: 'API is missing a title', context: '/info[title]' },
        {
          description: 'Operation IDs must be unique',
          context: '/paths[/invoices]/put[operationId]',
        },
      ],
    },
    title: 'Root Type for Error',
    description:
      'All error responses, whether `4xx` or `5xx` will include one of these as the response\nbody.',
  },
)

export const ConfigurationPropertySchema = t.Object(
  {
    name: t.String(),
    value: t.String(),
    type: t.String({ description: '' }),
    label: t.String({ description: '' }),
    description: t.String({ description: '' }),
  },
  {
    example: {
      name: 'apicurio.auth.owner-only-authorization',
      value: 'true',
      type: 'boolean',
      label: 'Owner Only Authorization',
      description:
        'When enabled, the registry will allow only the artifact owner (creator) to modify an artifact.',
    },
    title: 'Root Type for ConfigurationProperty',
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

export const LimitsSchema = t.Object(
  {
    maxTotalSchemasCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxSchemaSizeBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxArtifactsCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxVersionsPerArtifactCount: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    maxArtifactPropertiesCount: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    maxPropertyKeySizeBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxPropertyValueSizeBytes: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    maxArtifactLabelsCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxLabelSizeBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxArtifactNameLengthChars: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    maxArtifactDescriptionLengthChars: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    maxRequestsPerSecondCount: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
  },
  {
    example: {
      maxTotalSchemasCount: -1,
      maxSchemaSizeBytes: -1,
      maxArtifactsCount: -1,
      maxVersionsPerArtifactCount: -1,
      maxArtifactPropertiesCount: -1,
      maxPropertyKeySizeBytes: -1,
      maxPropertyValueSizeBytes: -1,
      maxArtifactLabelsCount: -1,
      maxLabelSizeBytes: -1,
      maxArtifactNameLengthChars: -1,
      maxArtifactDescriptionLengthChars: -1,
      maxRequestsPerSecondCount: -1,
    },
    title: 'Root Type for Limits',
    description:
      'List of limitations on used resources, that are applied on the current instance of Registry.\nKeys represent the resource type and are suffixed by the corresponding unit.\nValues are integers. Only non-negative values are allowed, with the exception of -1, which means that the limit is not applied.',
  },
)

export const ArtifactOwnerSchema = t.Object(
  { owner: t.Optional(t.String()) },
  {
    example: { owner: 'bwayne' },
    title: 'Root Type for ArtifactOwner',
    description: 'Describes the ownership of an artifact.',
  },
)

export const SearchedGroupSchema = t.Object(
  {
    id: GroupIdSchema,
    description: t.String({ description: '' }),
    createdOn: t.Date({ description: '' }),
    createdBy: t.String({ description: '' }),
    modifiedOn: t.Date({ description: '' }),
    modifiedBy: t.String({ description: '' }),
  },
  {
    example: {
      id: 'My-Group',
      name: 'Group Name',
      description: 'Description of the group',
      createdBy: 'user1',
      createdOn: '2019-03-22T12:51:19Z',
      modifiedBy: 'user1',
      modifiedOn: '2019-03-22T12:51:19Z',
    },
    description: 'Models a single group from the result set returned when searching for groups.',
  },
)

export const GroupMetaDataSchema = t.Object(
  {
    id: GroupIdSchema,
    description: t.String(),
    createdBy: t.String(),
    createdOn: t.Date(),
    modifiedBy: t.String(),
    modifiedOn: t.Date(),
    properties: PropertiesSchema,
  },
  {
    example: {
      id: 'group-identifier',
      description: 'Description of the group',
      artifactsType: 'AVRO',
      createdBy: 'user1',
      createdOn: '2019-03-22T12:51:19Z',
      modifiedBy: 'user2',
      modifiedOn: '2019-07-19T15:09:00Z',
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
    },
    title: 'Root Type for GroupMetaData',
    description: '',
  },
)

export const GroupSearchResultsSchema = t.Object(
  {
    groups: t.Array(SearchedGroupSchema, { description: 'The groups returned in the result set.' }),
    count: t.Integer({
      maximum: 9007199254740991,
      description:
        'The total number of groups that matched the query that produced the result set (may be \nmore than the number of groups in the result set).',
    }),
  },
  { description: 'Describes the response received when searching for groups.' },
)

export const CreateGroupMetaDataSchema = t.Object(
  {
    description: t.Optional(t.String()),
    properties: t.Optional(PropertiesSchema),
    id: t.String({ description: '' }),
  },
  {
    example: {
      id: 'group-identifier',
      description: 'The description of the artifact.',
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
    },
    title: 'Root Type for CreateGroupMetaData',
    description: '',
  },
)

export const ArtifactContentSchema = t.Object(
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

export const ReferenceTypeSchema = t.UnionEnum(['OUTBOUND', 'INBOUND'], {
  example: '"INBOUND"',
  description: '',
  default: undefined,
})

export const NewCommentSchema = t.Object(
  { value: t.String() },
  {
    example: { value: 'This is a new comment on an existing artifact version.' },
    title: 'Root Type for NewComment',
    description: '',
  },
)

export const CommentSchema = t.Object(
  {
    value: t.String({ maxLength: 1024 }),
    createdOn: t.Date(),
    createdBy: t.String({ description: '' }),
    commentId: t.String({ description: '' }),
  },
  {
    example: {
      commentId: '12345',
      value: 'This is a comment on an artifact version.',
      createdBy: 'bwayne',
      createdOn: '2023-07-01T15:22:01Z',
    },
    title: 'Root Type for NewComment',
    description: '',
  },
)
