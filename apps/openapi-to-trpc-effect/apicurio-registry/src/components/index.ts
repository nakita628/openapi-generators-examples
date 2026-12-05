import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const PropertiesSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description: 'User-defined name-value pairs. Name and value must be strings.',
})

export type PropertiesSchema = Schema.Schema.Type<typeof PropertiesSchema>

export const EditableMetaDataSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  labels: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
  properties: Schema.optionalKey(PropertiesSchema.annotate({ description: '' })),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      name: 'Artifact Name',
      description: 'The description of the artifact.',
      labels: ['regional', 'global'],
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
    },
  ],
})

export type EditableMetaDataSchema = Schema.Schema.Type<typeof EditableMetaDataSchema>

export const RuleTypeSchema = Schema.Literals([
  'VALIDITY',
  'COMPATIBILITY',
  'INTEGRITY',
  'GOVERNANCE',
]).annotate({ description: '', jsonSchemaExamples: ['VALIDITY'] })

export type RuleTypeSchema = Schema.Schema.Type<typeof RuleTypeSchema>

export const RuleSchema = Schema.Struct({
  config: Schema.String,
  type: Schema.optionalKey(RuleTypeSchema),
}).annotate({ description: '', jsonSchemaExamples: [{ type: 'VALIDITY', config: 'FULL' }] })

export type RuleSchema = Schema.Schema.Type<typeof RuleSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'The short error message.' })),
  error_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The server-side error code.' }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full details about the error.  This might contain a server stack trace, for example.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The error name - typically the classname of the exception thrown by the server.',
    }),
  ),
}).annotate({
  description:
    'All error responses, whether `4xx` or `5xx` will include one of these as the response\nbody.',
  jsonSchemaExamples: [{ error_code: 500, message: 'An error occurred somewhere.' }],
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const AuthErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human-readable explanation specific to this occurrence of the problem. Typically includes the exception class name and message.',
      jsonSchemaExamples: ['UnauthorizedException: User is not authenticated.'],
    }),
  ),
  title: Schema.String.annotate({
    description: 'A short, human-readable summary of the problem type.',
    jsonSchemaExamples: ['User is not authenticated.'],
  }),
  status: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The HTTP status code (401 for Unauthorized, 403 for Forbidden).',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the error, typically the server exception class name.',
      jsonSchemaExamples: ['UnauthorizedException'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI reference [RFC3986] that identifies the problem type (optional).',
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI reference that identifies the specific occurrence of the problem (optional).',
    }),
  ),
}).annotate({
  description:
    'Error response returned when authentication fails (401) or authorization is denied (403).',
  jsonSchemaExamples: [
    {
      detail: 'UnauthorizedException: User is not authenticated.',
      title: 'User is not authenticated.',
      status: 401,
      name: 'UnauthorizedException',
    },
  ],
})

export type AuthErrorSchema = Schema.Schema.Type<typeof AuthErrorSchema>

export const ArtifactTypeSchema = Schema.String.annotate({
  description: '',
  jsonSchemaExamples: ['AVRO'],
})

export type ArtifactTypeSchema = Schema.Schema.Type<typeof ArtifactTypeSchema>

export const ArtifactTypeInfoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({ description: '', jsonSchemaExamples: [{ name: 'AVRO' }] })

export type ArtifactTypeInfoSchema = Schema.Schema.Type<typeof ArtifactTypeInfoSchema>

export const ArtifactStateSchema = Schema.Literals(['ENABLED', 'DISABLED', 'DEPRECATED']).annotate({
  description:
    'Describes the state of an artifact or artifact version.  The following states\nare possible:\n\n* ENABLED\n* DISABLED\n* DEPRECATED\n',
})

export type ArtifactStateSchema = Schema.Schema.Type<typeof ArtifactStateSchema>

export const UpdateStateSchema = Schema.Struct({ state: ArtifactStateSchema }).annotate({
  description: '',
  jsonSchemaExamples: [{ state: 'DISABLED' }],
})

export type UpdateStateSchema = Schema.Schema.Type<typeof UpdateStateSchema>

export const ArtifactIdSchema = Schema.String.annotate({
  description: 'The ID of a single artifact.',
  jsonSchemaExamples: ['"example-artifact"'],
})

export type ArtifactIdSchema = Schema.Schema.Type<typeof ArtifactIdSchema>

export const GroupIdSchema = Schema.String.annotate({
  description: 'An ID of a single artifact group.',
  jsonSchemaExamples: ['"my-group"'],
})

export type GroupIdSchema = Schema.Schema.Type<typeof GroupIdSchema>

export const SearchedArtifactSchema = Schema.StructWithRest(
  Schema.Struct({
    id: ArtifactIdSchema.annotate({ description: '' }),
    name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    description: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    createdOn: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '' }),
    createdBy: Schema.String.annotate({ description: '' }),
    type: ArtifactTypeSchema.annotate({ description: '' }),
    labels: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
    state: ArtifactStateSchema.annotate({ description: '' }),
    modifiedOn: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: '' }),
    ),
    modifiedBy: Schema.optionalKey(Schema.String.annotate({ description: '' })),
    groupId: Schema.optionalKey(GroupIdSchema.annotate({ description: '' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['group'].every((key) => Object.hasOwn(input, key))))
  .annotate({
    description:
      'Models a single artifact from the result set returned when searching for artifacts.',
    jsonSchemaExamples: [
      {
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
    ],
  })

export type SearchedArtifactSchema = Schema.Schema.Type<typeof SearchedArtifactSchema>

export const ArtifactSearchResultsSchema = Schema.Struct({
  artifacts: Schema.Array(SearchedArtifactSchema).annotate({
    description: 'The artifacts returned in the result set.',
  }),
  count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The total number of artifacts that matched the query that produced the result set (may be \nmore than the number of artifacts in the result set).',
  }),
}).annotate({ description: 'Describes the response received when searching for artifacts.' })

export type ArtifactSearchResultsSchema = Schema.Schema.Type<typeof ArtifactSearchResultsSchema>

export const SortOrderSchema = Schema.Literals(['asc', 'desc']).annotate({ description: '' })

export type SortOrderSchema = Schema.Schema.Type<typeof SortOrderSchema>

export const ArtifactReferenceSchema = Schema.Struct({
  groupId: Schema.String,
  artifactId: Schema.String,
  version: Schema.optionalKey(Schema.String),
  name: Schema.String,
}).annotate({
  description:
    'A reference to a different artifact. Typically used with artifact types that can have dependencies like Protobuf.',
  jsonSchemaExamples: [
    {
      groupId: 'mygroup',
      artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
      version: '2',
      name: 'foo.bar.Open',
    },
  ],
})

export type ArtifactReferenceSchema = Schema.Schema.Type<typeof ArtifactReferenceSchema>

export const SearchedVersionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  createdOn: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: '' }),
  createdBy: Schema.String.annotate({ description: '' }),
  type: ArtifactTypeSchema.annotate({ description: '' }),
  labels: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
  state: ArtifactStateSchema.annotate({ description: '' }),
  globalId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: '' }),
  version: Schema.String.annotate({ description: '' }),
  properties: Schema.optionalKey(PropertiesSchema.annotate({ description: '' })),
  contentId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: '' }),
  references: Schema.Array(ArtifactReferenceSchema).annotate({ description: '' }),
}).annotate({
  description:
    'Models a single artifact from the result set returned when searching for artifacts.',
  jsonSchemaExamples: [
    {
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
  ],
})

export type SearchedVersionSchema = Schema.Schema.Type<typeof SearchedVersionSchema>

export const VersionSearchResultsSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The total number of versions that matched the query (may be more than the number of versions\nreturned in the result set).',
  }),
  versions: Schema.Array(SearchedVersionSchema).annotate({
    description: 'The collection of artifact versions returned in the result set.',
  }),
}).annotate({ description: 'Describes the response received when searching for artifacts.' })

export type VersionSearchResultsSchema = Schema.Schema.Type<typeof VersionSearchResultsSchema>

export const RuleViolationCauseSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  context: Schema.optionalKey(Schema.String),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      description: 'External documentation URL is not valid (it must be formatted as a URL).',
      context: '/info/externalDocs[url]',
    },
  ],
})

export type RuleViolationCauseSchema = Schema.Schema.Type<typeof RuleViolationCauseSchema>

export const VersionSchema = Schema.String.annotate({
  description:
    'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
  jsonSchemaExamples: ['"3.1.6"'],
})

export type VersionSchema = Schema.Schema.Type<typeof VersionSchema>

export const IfExistsSchema = Schema.Literals([
  'FAIL',
  'UPDATE',
  'RETURN',
  'RETURN_OR_UPDATE',
]).annotate({ description: '' })

export type IfExistsSchema = Schema.Schema.Type<typeof IfExistsSchema>

export const SortBySchema = Schema.Literals(['name', 'createdOn']).annotate({ description: '' })

export type SortBySchema = Schema.Schema.Type<typeof SortBySchema>

export const SystemInfoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
  builtOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      name: 'Apicurio Registry (SQL)',
      description: 'The Apicurio Registry application.',
      version: '2.0.0.Final',
      builtOn: '2021-03-19T12:55:00Z',
    },
  ],
})

export type SystemInfoSchema = Schema.Schema.Type<typeof SystemInfoSchema>

export const FileContentSchema = Schema.instanceOf(File)

export type FileContentSchema = Schema.Schema.Type<typeof FileContentSchema>

export const RoleTypeSchema = Schema.Literals(['READ_ONLY', 'DEVELOPER', 'ADMIN']).annotate({
  description: '',
})

export type RoleTypeSchema = Schema.Schema.Type<typeof RoleTypeSchema>

export const RoleMappingSchema = Schema.Struct({
  principalId: Schema.String.annotate({ description: '' }),
  role: RoleTypeSchema.annotate({ description: '' }),
  principalName: Schema.optionalKey(
    Schema.String.annotate({ description: 'A friendly name for the principal.' }),
  ),
}).annotate({
  description: 'The mapping between a user/principal and their role.',
  jsonSchemaExamples: [
    {
      principalId: 'svc_account_84874587_123484',
      principalName: 'famartin-svc-account',
      role: 'READ_ONLY',
    },
  ],
})

export type RoleMappingSchema = Schema.Schema.Type<typeof RoleMappingSchema>

export const UpdateRoleSchema = Schema.Struct({ role: RoleTypeSchema }).annotate({
  description: '',
  jsonSchemaExamples: [{ role: 'READ_ONLY' }],
})

export type UpdateRoleSchema = Schema.Schema.Type<typeof UpdateRoleSchema>

export const UserInfoSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  admin: Schema.optionalKey(Schema.Boolean),
  developer: Schema.optionalKey(Schema.Boolean),
  viewer: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: 'Information about a single user.',
  jsonSchemaExamples: [
    {
      username: 'dprince',
      displayName: 'Diana Prince',
      admin: true,
      developer: false,
      viewer: false,
    },
  ],
})

export type UserInfoSchema = Schema.Schema.Type<typeof UserInfoSchema>

export const EncodedArtifactNameSchema = Schema.String.annotate({
  description: 'Base64 encoded name of the artifact.',
  jsonSchemaExamples: ['"QXJ0aWZhY3QgbmFtZQo="'],
})

export type EncodedArtifactNameSchema = Schema.Schema.Type<typeof EncodedArtifactNameSchema>

export const EncodedArtifactDescriptionSchema = Schema.String.annotate({
  description: 'Base64 encoded description of the artifact.',
  jsonSchemaExamples: ['"QXJ0aWZhY3QgZGVzY3JpcHRpb24K"'],
})

export type EncodedArtifactDescriptionSchema = Schema.Schema.Type<
  typeof EncodedArtifactDescriptionSchema
>

export const ArtifactNameSchema = Schema.String.annotate({
  description: 'Name of the artifact.',
  jsonSchemaExamples: ['"Artifact name"'],
})

export type ArtifactNameSchema = Schema.Schema.Type<typeof ArtifactNameSchema>

export const ArtifactDescriptionSchema = Schema.String.annotate({
  description: 'Description of the artifact.',
  jsonSchemaExamples: ['"Artifact description"'],
})

export type ArtifactDescriptionSchema = Schema.Schema.Type<typeof ArtifactDescriptionSchema>

export const DownloadRefSchema = Schema.Struct({
  downloadId: Schema.String,
  href: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Models a download "link".  Useful for browser use-cases.',
  jsonSchemaExamples: [
    {
      downloadId: '247-4987490-297845',
      href: 'https://54321.registry.examples.org/apis/registry/v2/downloads/247-4987490-297845',
    },
  ],
})

export type DownloadRefSchema = Schema.Schema.Type<typeof DownloadRefSchema>

export const ArtifactMetaDataSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(Schema.String),
    createdBy: Schema.String,
    createdOn: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    modifiedBy: Schema.String,
    modifiedOn: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: ArtifactIdSchema.annotate({ description: '' }),
    version: Schema.String.annotate({ description: '' }),
    type: ArtifactTypeSchema.annotate({ description: '' }),
    globalId: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '' }),
    state: ArtifactStateSchema.annotate({ description: '' }),
    labels: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
    properties: Schema.optionalKey(PropertiesSchema.annotate({ description: '' })),
    groupId: Schema.optionalKey(GroupIdSchema.annotate({ description: '' })),
    contentId: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '' }),
    references: Schema.optionalKey(
      Schema.Array(ArtifactReferenceSchema).annotate({ description: '' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['group'].every((key) => Object.hasOwn(input, key))))
  .annotate({
    description: '',
    jsonSchemaExamples: [
      {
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
    ],
  })

export type ArtifactMetaDataSchema = Schema.Schema.Type<typeof ArtifactMetaDataSchema>

export const VersionMetaDataSchema = Schema.Struct({
  version: Schema.String,
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  createdBy: Schema.String,
  createdOn: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  type: ArtifactTypeSchema.annotate({ description: '' }),
  globalId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: '' }),
  state: Schema.optionalKey(ArtifactStateSchema.annotate({ description: '' })),
  id: ArtifactIdSchema.annotate({ description: '' }),
  labels: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
  properties: Schema.optionalKey(PropertiesSchema.annotate({ description: '' })),
  groupId: Schema.optionalKey(GroupIdSchema.annotate({ description: '' })),
  contentId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: '' }),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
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
  ],
})

export type VersionMetaDataSchema = Schema.Schema.Type<typeof VersionMetaDataSchema>

export const RuleViolationErrorSchema = (() => {
  const M0 = Schema.Struct({
    causes: Schema.Array(RuleViolationCauseSchema).annotate({
      description: 'List of rule violation causes.',
    }),
  })
  const M1 = ErrorSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'All error responses, whether `4xx` or `5xx` will include one of these as the response\nbody.',
  jsonSchemaExamples: [
    {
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
  ],
})

export type RuleViolationErrorSchema = Schema.Schema.Type<typeof RuleViolationErrorSchema>

export const ConfigurationPropertySchema = Schema.Struct({
  name: Schema.String,
  value: Schema.String,
  type: Schema.String.annotate({ description: '' }),
  label: Schema.String.annotate({ description: '' }),
  description: Schema.String.annotate({ description: '' }),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      name: 'apicurio.auth.owner-only-authorization',
      value: 'true',
      type: 'boolean',
      label: 'Owner Only Authorization',
      description:
        'When enabled, the registry will allow only the artifact owner (creator) to modify an artifact.',
    },
  ],
})

export type ConfigurationPropertySchema = Schema.Schema.Type<typeof ConfigurationPropertySchema>

export const UpdateConfigurationPropertySchema = Schema.Struct({ value: Schema.String }).annotate({
  description: '',
  jsonSchemaExamples: [{ value: 'true' }],
})

export type UpdateConfigurationPropertySchema = Schema.Schema.Type<
  typeof UpdateConfigurationPropertySchema
>

export const LimitsSchema = Schema.Struct({
  maxTotalSchemasCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxSchemaSizeBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxArtifactsCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxVersionsPerArtifactCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxArtifactPropertiesCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxPropertyKeySizeBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxPropertyValueSizeBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxArtifactLabelsCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxLabelSizeBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxArtifactNameLengthChars: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxArtifactDescriptionLengthChars: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxRequestsPerSecondCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  description:
    'List of limitations on used resources, that are applied on the current instance of Registry.\nKeys represent the resource type and are suffixed by the corresponding unit.\nValues are integers. Only non-negative values are allowed, with the exception of -1, which means that the limit is not applied.',
  jsonSchemaExamples: [
    {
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
  ],
})

export type LimitsSchema = Schema.Schema.Type<typeof LimitsSchema>

export const ArtifactOwnerSchema = Schema.Struct({
  owner: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Describes the ownership of an artifact.',
  jsonSchemaExamples: [{ owner: 'bwayne' }],
})

export type ArtifactOwnerSchema = Schema.Schema.Type<typeof ArtifactOwnerSchema>

export const SearchedGroupSchema = Schema.Struct({
  id: GroupIdSchema.annotate({ description: '' }),
  description: Schema.String.annotate({ description: '' }),
  createdOn: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: '' }),
  createdBy: Schema.String.annotate({ description: '' }),
  modifiedOn: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: '' }),
  modifiedBy: Schema.String.annotate({ description: '' }),
}).annotate({
  description: 'Models a single group from the result set returned when searching for groups.',
  jsonSchemaExamples: [
    {
      id: 'My-Group',
      name: 'Group Name',
      description: 'Description of the group',
      createdBy: 'user1',
      createdOn: '2019-03-22T12:51:19Z',
      modifiedBy: 'user1',
      modifiedOn: '2019-03-22T12:51:19Z',
    },
  ],
})

export type SearchedGroupSchema = Schema.Schema.Type<typeof SearchedGroupSchema>

export const GroupMetaDataSchema = Schema.Struct({
  id: GroupIdSchema.annotate({ description: '' }),
  description: Schema.String,
  createdBy: Schema.String,
  createdOn: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  modifiedBy: Schema.String,
  modifiedOn: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  properties: PropertiesSchema.annotate({ description: '' }),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      id: 'group-identifier',
      description: 'Description of the group',
      artifactsType: 'AVRO',
      createdBy: 'user1',
      createdOn: '2019-03-22T12:51:19Z',
      modifiedBy: 'user2',
      modifiedOn: '2019-07-19T15:09:00Z',
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
    },
  ],
})

export type GroupMetaDataSchema = Schema.Schema.Type<typeof GroupMetaDataSchema>

export const GroupSearchResultsSchema = Schema.Struct({
  groups: Schema.Array(SearchedGroupSchema).annotate({
    description: 'The groups returned in the result set.',
  }),
  count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The total number of groups that matched the query that produced the result set (may be \nmore than the number of groups in the result set).',
  }),
}).annotate({ description: 'Describes the response received when searching for groups.' })

export type GroupSearchResultsSchema = Schema.Schema.Type<typeof GroupSearchResultsSchema>

export const CreateGroupMetaDataSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  properties: Schema.optionalKey(PropertiesSchema.annotate({ description: '' })),
  id: Schema.String.annotate({ description: '' }),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      id: 'group-identifier',
      description: 'The description of the artifact.',
      properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
    },
  ],
})

export type CreateGroupMetaDataSchema = Schema.Schema.Type<typeof CreateGroupMetaDataSchema>

export const ArtifactContentSchema = Schema.Struct({
  content: Schema.String.annotate({
    description:
      'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
    jsonSchemaExamples: [''],
  }),
  references: Schema.Array(ArtifactReferenceSchema).annotate({
    description: 'Collection of references to other artifacts.',
  }),
}).annotate({ description: '' })

export type ArtifactContentSchema = Schema.Schema.Type<typeof ArtifactContentSchema>

export const ReferenceTypeSchema = Schema.Literals(['OUTBOUND', 'INBOUND']).annotate({
  description: '',
  jsonSchemaExamples: ['"INBOUND"'],
})

export type ReferenceTypeSchema = Schema.Schema.Type<typeof ReferenceTypeSchema>

export const NewCommentSchema = Schema.Struct({ value: Schema.String }).annotate({
  description: '',
  jsonSchemaExamples: [{ value: 'This is a new comment on an existing artifact version.' }],
})

export type NewCommentSchema = Schema.Schema.Type<typeof NewCommentSchema>

export const CommentSchema = Schema.Struct({
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
  createdOn: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: Schema.String.annotate({ description: '' }),
  commentId: Schema.String.annotate({ description: '' }),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      commentId: '12345',
      value: 'This is a comment on an artifact version.',
      createdBy: 'bwayne',
      createdOn: '2023-07-01T15:22:01Z',
    },
  ],
})

export type CommentSchema = Schema.Schema.Type<typeof CommentSchema>
