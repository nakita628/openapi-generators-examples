import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PaginationSchema = Schema.Struct({
  has_more: Schema.Boolean.annotate({ description: 'Next page is available' }),
  next_offset: Schema.String.annotate({ description: 'Token used to retrieve the next page' }),
  results: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of values found in the results',
  }),
  max_per_page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Maximal number of entries per page',
  }),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const RepositorySchema = Schema.Struct({
  id: Schema.String,
  creation_date: Schema.Union([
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
    .annotate({ description: 'Unix Epoch in seconds' }),
  default_branch: Schema.String,
  storage_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*',
    }),
  ),
  storage_namespace: Schema.String.annotate({
    description:
      'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
  }),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the repository is a read-only repository- not relevant for bare repositories',
    }),
  ),
})

export type Repository = Schema.Schema.Type<typeof RepositorySchema>

export const RepositoryMetadataSchema = Schema.Record(Schema.String, Schema.String)

export type RepositoryMetadata = Schema.Schema.Type<typeof RepositoryMetadataSchema>

export const RepositoryMetadataSetSchema = Schema.Struct({
  metadata: Schema.Record(Schema.String, Schema.String),
})

export type RepositoryMetadataSet = Schema.Schema.Type<typeof RepositoryMetadataSetSchema>

export const RepositoryMetadataKeysSchema = Schema.Struct({
  keys: Schema.Array(Schema.String.annotate({ description: 'metadata key' })),
})

export type RepositoryMetadataKeys = Schema.Schema.Type<typeof RepositoryMetadataKeysSchema>

export const RepositoryListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(RepositorySchema),
})

export type RepositoryList = Schema.Schema.Type<typeof RepositoryListSchema>

export const FindMergeBaseResultSchema = Schema.Struct({
  source_commit_id: Schema.String.annotate({ description: 'The commit ID of the merge source' }),
  destination_commit_id: Schema.String.annotate({
    description: 'The commit ID of the merge destination',
  }),
  base_commit_id: Schema.String.annotate({ description: 'The commit ID of the merge base' }),
})

export type FindMergeBaseResult = Schema.Schema.Type<typeof FindMergeBaseResultSchema>

export const MergeResultSchema = Schema.Struct({ reference: Schema.String })

export type MergeResult = Schema.Schema.Type<typeof MergeResultSchema>

export const RepositoryCreationSchema = Schema.Struct({
  name: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{2,62}$/)),
  storage_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*',
    }),
  ),
  storage_namespace: Schema.String.check(
    Schema.isPattern(/^(s3|gs|https?|mem|local|transient):\/\/.*$/),
  ).annotate({
    description:
      'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
    jsonSchemaExamples: ['s3://example-bucket/'],
  }),
  default_branch: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['main'] })),
  sample_data: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [true],
  }),
  read_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [true],
  }),
})

export type RepositoryCreation = Schema.Schema.Type<typeof RepositoryCreationSchema>

export const PathListSchema = Schema.Struct({
  paths: Schema.Array(Schema.String.annotate({ description: 'Object path' })),
})

export type PathList = Schema.Schema.Type<typeof PathListSchema>

export const ObjectUserMetadataSchema = Schema.Record(Schema.String, Schema.String)

export type ObjectUserMetadata = Schema.Schema.Type<typeof ObjectUserMetadataSchema>

export const DiffObjectStatSchema = Schema.Struct({
  checksum: Schema.String,
  mtime: Schema.Union([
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
    .annotate({ description: 'Unix Epoch in seconds' }),
  content_type: Schema.String.annotate({ description: 'Object media type' }),
  metadata: Schema.optionalKey(ObjectUserMetadataSchema),
})

export type DiffObjectStat = Schema.Schema.Type<typeof DiffObjectStatSchema>

export const ObjectStatsSchema = Schema.Struct({
  path: Schema.String,
  path_type: Schema.Literals(['common_prefix', 'object']),
  physical_address: Schema.String.annotate({
    description:
      'The location of the object on the underlying object store.\nFormatted as a native URI with the object store type as scheme ("s3://...", "gs://...", etc.)\nOr, in the case of presign=true, will be an HTTP URL to be consumed via regular HTTP GET\n',
  }),
  physical_address_expiry: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
      }),
  ),
  checksum: Schema.String,
  size_bytes: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'The number of bytes in the object.  lakeFS always populates this\nfield when returning ObjectStats.  This field is optional _for\nthe client_ to supply, for instance on upload.\n',
      }),
  ),
  mtime: Schema.Union([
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
    .annotate({ description: 'Unix Epoch in seconds' }),
  metadata: Schema.optionalKey(ObjectUserMetadataSchema),
  content_type: Schema.optionalKey(Schema.String.annotate({ description: 'Object media type' })),
})

export type ObjectStats = Schema.Schema.Type<typeof ObjectStatsSchema>

export const ObjectStatsListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(ObjectStatsSchema),
})

export type ObjectStatsList = Schema.Schema.Type<typeof ObjectStatsListSchema>

export const UpdateObjectUserMetadataSchema = Schema.Struct({
  set: ObjectUserMetadataSchema.annotate({ description: 'Set this object user metadata' }),
})

export type UpdateObjectUserMetadata = Schema.Schema.Type<typeof UpdateObjectUserMetadataSchema>

export const ObjectCopyCreationSchema = Schema.Struct({
  src_path: Schema.String.annotate({
    description: 'path of the copied object relative to the ref',
  }),
  src_ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'a reference, if empty uses the provided branch as ref',
    }),
  ),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  shallow: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
  }),
})

export type ObjectCopyCreation = Schema.Schema.Type<typeof ObjectCopyCreationSchema>

export const ObjectStageCreationSchema = Schema.Struct({
  physical_address: Schema.String,
  checksum: Schema.String,
  size_bytes: Schema.Union([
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
  mtime: Schema.optionalKey(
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
      )
      .annotate({ description: 'Unix Epoch in seconds' }),
  ),
  metadata: Schema.optionalKey(ObjectUserMetadataSchema),
  content_type: Schema.optionalKey(Schema.String.annotate({ description: 'Object media type' })),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type ObjectStageCreation = Schema.Schema.Type<typeof ObjectStageCreationSchema>

export const UnderlyingObjectPropertiesSchema = Schema.Struct({
  storage_class: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type UnderlyingObjectProperties = Schema.Schema.Type<typeof UnderlyingObjectPropertiesSchema>

export const RefSchema = Schema.Struct({ id: Schema.String, commit_id: Schema.String })

export type Ref = Schema.Schema.Type<typeof RefSchema>

export const RefListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(RefSchema),
})

export type RefList = Schema.Schema.Type<typeof RefListSchema>

export const DiffSchema = Schema.Struct({
  type: Schema.Literals(['added', 'removed', 'changed', 'conflict', 'prefix_changed']),
  path: Schema.String,
  path_type: Schema.Literals(['common_prefix', 'object']),
  size_bytes: Schema.optionalKey(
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
      )
      .annotate({ description: 'represents the size of the added/changed/deleted entry' }),
  ),
  right: Schema.optionalKey(
    DiffObjectStatSchema.annotate({ description: 'ObjectStats of the right side of the diff.' }),
  ),
})

export type Diff = Schema.Schema.Type<typeof DiffSchema>

export const DiffListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(DiffSchema),
})

export type DiffList = Schema.Schema.Type<typeof DiffListSchema>

export const ResetCreationSchema = Schema.Struct({
  type: Schema.Literals(['object', 'common_prefix', 'reset']).annotate({
    description: 'What to reset according to path.',
  }),
  path: Schema.optionalKey(Schema.String),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type ResetCreation = Schema.Schema.Type<typeof ResetCreationSchema>

export const CommitOverridesSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'replace the commit message' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'replace the metadata of the commit',
    }),
  ),
})

export type CommitOverrides = Schema.Schema.Type<typeof CommitOverridesSchema>

export const RevertCreationSchema = Schema.Struct({
  ref: Schema.String.annotate({ description: 'the commit to revert, given by a ref' }),
  commit_overrides: Schema.optionalKey(CommitOverridesSchema),
  parent_number: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
  }),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  allow_empty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'allow empty commit (revert without changes)',
  }),
})

export type RevertCreation = Schema.Schema.Type<typeof RevertCreationSchema>

export const CherryPickCreationSchema = Schema.Struct({
  ref: Schema.String.annotate({ description: 'the commit to cherry-pick, given by a ref' }),
  parent_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
    }),
  ),
  commit_overrides: Schema.optionalKey(CommitOverridesSchema),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type CherryPickCreation = Schema.Schema.Type<typeof CherryPickCreationSchema>

export const CommitSchema = Schema.Struct({
  id: Schema.String,
  parents: Schema.Array(Schema.String),
  committer: Schema.String,
  message: Schema.String,
  creation_date: Schema.Union([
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
    .annotate({ description: 'Unix Epoch in seconds' }),
  meta_range_id: Schema.String,
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  generation: Schema.optionalKey(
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
  version: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
})

export type Commit = Schema.Schema.Type<typeof CommitSchema>

export const CommitListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(CommitSchema),
})

export type CommitList = Schema.Schema.Type<typeof CommitListSchema>

export const CommitCreationSchema = Schema.Struct({
  message: Schema.String,
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  date: Schema.optionalKey(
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
      )
      .annotate({
        description: 'set date to override creation date in the commit (Unix Epoch in seconds)',
      }),
  ),
  allow_empty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'sets whether a commit can contain no changes',
  }),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type CommitCreation = Schema.Schema.Type<typeof CommitCreationSchema>

export const CommitRecordCreationSchema = Schema.Struct({
  commit_id: Schema.String.annotate({ description: 'id of the commit record' }),
  version: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'version of the commit record' }),
  committer: Schema.String.annotate({ description: 'committer of the commit record' }),
  message: Schema.String.annotate({ description: 'message of the commit record' }),
  metarange_id: Schema.String.annotate({ description: 'metarange_id of the commit record' }),
  creation_date: Schema.Union([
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
    .annotate({ description: 'Unix Epoch in seconds' }),
  parents: Schema.Array(Schema.String).annotate({ description: 'parents of the commit record' }),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'metadata of the commit record',
    }),
  ),
  generation: Schema.Union([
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
    .annotate({ description: 'generation of the commit record' }),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type CommitRecordCreation = Schema.Schema.Type<typeof CommitRecordCreationSchema>

export const MergeSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  strategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
    }),
  ),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allow merge into a read-only branch or into a branch with the same content',
  }),
  allow_empty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allow merge when the branches have the same content',
  }),
  squash_merge: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
  }),
})

export type Merge = Schema.Schema.Type<typeof MergeSchema>

export const BranchCreationSchema = Schema.Struct({
  name: Schema.String,
  source: Schema.String,
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
  }),
})

export type BranchCreation = Schema.Schema.Type<typeof BranchCreationSchema>

export const TagCreationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of tag to create' }),
  ref: Schema.String.annotate({ description: 'the commit to tag' }),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ description: 'Make tag ID point at this REF.' })

export type TagCreation = Schema.Schema.Type<typeof TagCreationSchema>

export const TaskInfoSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the task' }),
})

export type TaskInfo = Schema.Schema.Type<typeof TaskInfoSchema>

export const RefsDumpSchema = Schema.Struct({
  commits_meta_range_id: Schema.String,
  tags_meta_range_id: Schema.String,
  branches_meta_range_id: Schema.String,
})

export type RefsDump = Schema.Schema.Type<typeof RefsDumpSchema>

export const RepositoryDumpStatusSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the task' }),
  done: Schema.Boolean,
  update_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  error: Schema.optionalKey(Schema.String),
  refs: Schema.optionalKey(RefsDumpSchema),
})

export type RepositoryDumpStatus = Schema.Schema.Type<typeof RepositoryDumpStatusSchema>

export const RepositoryRestoreStatusSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the task' }),
  done: Schema.Boolean,
  update_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  error: Schema.optionalKey(Schema.String),
})

export type RepositoryRestoreStatus = Schema.Schema.Type<typeof RepositoryRestoreStatusSchema>

export const RefsRestoreSchema = Schema.Struct({
  commits_meta_range_id: Schema.String,
  tags_meta_range_id: Schema.String,
  branches_meta_range_id: Schema.String,
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type RefsRestore = Schema.Schema.Type<typeof RefsRestoreSchema>

export const StorageURISchema = Schema.Struct({ location: Schema.String }).annotate({
  description: 'URI to a path in a storage provider (e.g. "s3://bucket1/path/to/object")',
})

export type StorageURI = Schema.Schema.Type<typeof StorageURISchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'short message explaining the error' }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ObjectErrorSchema = Schema.Struct({
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP status code associated for operation on path',
  }),
  message: Schema.String.annotate({ description: 'short message explaining status_code' }),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'affected path' })),
})

export type ObjectError = Schema.Schema.Type<typeof ObjectErrorSchema>

export const ObjectErrorListSchema = Schema.Struct({ errors: Schema.Array(ObjectErrorSchema) })

export type ObjectErrorList = Schema.Schema.Type<typeof ObjectErrorListSchema>

export const UserSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'A unique identifier for the user. Cannot be edited.',
  }),
  creation_date: Schema.Union([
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
    .annotate({ description: 'Unix Epoch in seconds' }),
  friendly_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A shorter name for the user than the id. Unlike id it does not identify the user (it\nmight not be unique). Used in some places in the UI.\n',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address of the user. If API authentication is enabled, this field is mandatory and will be invited to login.\nIf API authentication is disabled, this field will be ignored. All current APIAuthenticators require the email to be \nlowercase and unique, although custom authenticators may not enforce this.\n',
    }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const CurrentUserSchema = Schema.Struct({ user: UserSchema })

export type CurrentUser = Schema.Schema.Type<typeof CurrentUserSchema>

export const UserCreationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'a unique identifier for the user.' }),
})

export type UserCreation = Schema.Schema.Type<typeof UserCreationSchema>

export const LoginConfigSchema = Schema.Struct({
  login_failed_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Message to display to users who fail to login; a full sentence that is rendered\nin HTML and may contain a link to a secondary login method\n',
    }),
  ),
})

export type LoginConfig = Schema.Schema.Type<typeof LoginConfigSchema>

export const SetupStateSchema = Schema.Struct({
  state: Schema.optionalKey(Schema.Literals(['initialized', 'not_initialized'])),
  comm_prefs_missing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true if the comm prefs are missing.' }),
  ),
  login_config: Schema.optionalKey(LoginConfigSchema),
})

export type SetupState = Schema.Schema.Type<typeof SetupStateSchema>

export const AccessKeyCredentialsSchema = Schema.Struct({
  access_key_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'access key ID to set for user for use in integration testing.',
    jsonSchemaExamples: ['AKIAIOSFODNN7EXAMPLE'],
  }),
  secret_access_key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'secret access key to set for user for use in integration testing.',
    jsonSchemaExamples: ['wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY'],
  }),
})

export type AccessKeyCredentials = Schema.Schema.Type<typeof AccessKeyCredentialsSchema>

export const SetupSchema = Schema.Struct({
  username: Schema.String.annotate({ description: 'an identifier for the user (e.g. jane.doe)' }),
  key: Schema.optionalKey(AccessKeyCredentialsSchema),
  firstName: Schema.optionalKey(Schema.String.annotate({ description: 'the provided first name' })),
  lastName: Schema.optionalKey(Schema.String.annotate({ description: 'the provided last name' })),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'the provided email' })),
  companyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'the provided company name' }),
  ),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'the provided country' })),
  featureUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'user preference to receive feature updates' }),
  ),
  securityUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated: no longer used',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type Setup = Schema.Schema.Type<typeof SetupSchema>

export const CommPrefsInputSchema = Schema.Struct({
  firstName: Schema.optionalKey(Schema.String.annotate({ description: 'the provided first name' })),
  lastName: Schema.optionalKey(Schema.String.annotate({ description: 'the provided last name' })),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'the provided email' })),
  companyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'the provided company name' }),
  ),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'the provided country' })),
  featureUpdates: Schema.Boolean.annotate({
    description: 'user preference to receive feature updates',
  }),
  securityUpdates: Schema.Boolean.annotate({
    description: 'Deprecated: no longer used',
    jsonSchemaDeprecated: true,
  }),
})

export type CommPrefsInput = Schema.Schema.Type<typeof CommPrefsInputSchema>

export const CredentialsSchema = Schema.Struct({
  access_key_id: Schema.String,
  creation_date: Schema.Union([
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
    .annotate({ description: 'Unix Epoch in seconds' }),
})

export type Credentials = Schema.Schema.Type<typeof CredentialsSchema>

export const CredentialsListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(CredentialsSchema),
})

export type CredentialsList = Schema.Schema.Type<typeof CredentialsListSchema>

export const CredentialsWithSecretSchema = Schema.Struct({
  access_key_id: Schema.String,
  secret_access_key: Schema.String,
  creation_date: Schema.Union([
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
    .annotate({ description: 'Unix Epoch in seconds' }),
})

export type CredentialsWithSecret = Schema.Schema.Type<typeof CredentialsWithSecretSchema>

export const GroupSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  creation_date: Schema.Union([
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
    .annotate({ description: 'Unix Epoch in seconds' }),
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(GroupSchema),
})

export type GroupList = Schema.Schema.Type<typeof GroupListSchema>

export const UserListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(UserSchema),
})

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const LoginInformationSchema = Schema.Struct({
  access_key_id: Schema.String,
  secret_access_key: Schema.String,
})

export type LoginInformation = Schema.Schema.Type<typeof LoginInformationSchema>

export const ExternalLoginInformationSchema = Schema.Struct({
  token_expiration_duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  identityRequest: Schema.Struct({}),
})

export type ExternalLoginInformation = Schema.Schema.Type<typeof ExternalLoginInformationSchema>

export const StsAuthRequestSchema = Schema.Struct({
  code: Schema.String,
  state: Schema.String,
  redirect_uri: Schema.String,
  ttl_seconds: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'The time-to-live for the generated token in seconds.  The default\nvalue is 3600 seconds (1 hour) maximum time allowed is 12 hours.\n',
      }),
  ),
})

export type StsAuthRequest = Schema.Schema.Type<typeof StsAuthRequestSchema>

export const AuthenticationTokenSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: 'a JWT token that could be used to authenticate requests',
  }),
  token_expiration: Schema.optionalKey(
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
      )
      .annotate({ description: 'Unix Epoch in seconds' }),
  ),
})

export type AuthenticationToken = Schema.Schema.Type<typeof AuthenticationTokenSchema>

export const GroupCreationSchema = Schema.Struct({
  id: Schema.String,
  description: Schema.optionalKey(Schema.String),
})

export type GroupCreation = Schema.Schema.Type<typeof GroupCreationSchema>

export const PolicyConditionSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
).annotate({
  description: 'Condition operator (e.g., IpAddress)',
  jsonSchemaExamples: [{ IpAddress: ['192.168.0.1/32', '192.168.0.2/32'] }],
})

export type PolicyCondition = Schema.Schema.Type<typeof PolicyConditionSchema>

export const StatementSchema = Schema.Struct({
  effect: Schema.Literals(['allow', 'deny']),
  resource: Schema.String,
  action: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  condition: Schema.optionalKey(
    Schema.Record(Schema.String, PolicyConditionSchema).annotate({
      description: 'Optional conditions for when this statement applies.',
    }),
  ),
})

export type Statement = Schema.Schema.Type<typeof StatementSchema>

export const PolicySchema = Schema.Struct({
  id: Schema.String,
  creation_date: Schema.optionalKey(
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
      )
      .annotate({ description: 'Unix Epoch in seconds' }),
  ),
  statement: Schema.Array(StatementSchema).check(Schema.isMinLength(1)),
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const PolicyListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(PolicySchema),
})

export type PolicyList = Schema.Schema.Type<typeof PolicyListSchema>

export const StorageConfigSchema = Schema.Struct({
  blockstore_type: Schema.String,
  blockstore_namespace_example: Schema.String,
  blockstore_namespace_ValidityRegex: Schema.String,
  default_namespace_prefix: Schema.optionalKey(Schema.String),
  pre_sign_support: Schema.Boolean,
  pre_sign_support_ui: Schema.Boolean,
  import_support: Schema.Boolean,
  import_validity_regex: Schema.String,
  pre_sign_multipart_upload: Schema.optionalKey(Schema.Boolean),
  blockstore_id: Schema.optionalKey(Schema.String),
  blockstore_description: Schema.optionalKey(Schema.String),
})

export type StorageConfig = Schema.Schema.Type<typeof StorageConfigSchema>

export const StorageConfigListSchema = Schema.Array(StorageConfigSchema)

export type StorageConfigList = Schema.Schema.Type<typeof StorageConfigListSchema>

export const VersionConfigSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String),
  version_context: Schema.optionalKey(Schema.String),
  latest_version: Schema.optionalKey(Schema.String),
  upgrade_recommended: Schema.optionalKey(Schema.Boolean),
  upgrade_url: Schema.optionalKey(Schema.String),
})

export type VersionConfig = Schema.Schema.Type<typeof VersionConfigSchema>

export const CustomViewerSchema = Schema.Struct({
  name: Schema.String,
  url: Schema.String,
  extensions: Schema.optionalKey(Schema.Array(Schema.String)),
  content_types: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type CustomViewer = Schema.Schema.Type<typeof CustomViewerSchema>

export const UIConfigSchema = Schema.Struct({
  custom_viewers: Schema.optionalKey(Schema.Array(CustomViewerSchema)),
})

export type UIConfig = Schema.Schema.Type<typeof UIConfigSchema>

export const CapabilitiesConfigSchema = Schema.Struct({})

export type CapabilitiesConfig = Schema.Schema.Type<typeof CapabilitiesConfigSchema>

export const ConfigSchema = Schema.Struct({
  version_config: Schema.optionalKey(VersionConfigSchema),
  storage_config: Schema.optionalKey(StorageConfigSchema),
  storage_config_list: Schema.optionalKey(StorageConfigListSchema),
  ui_config: Schema.optionalKey(UIConfigSchema),
  capabilities_config: Schema.optionalKey(CapabilitiesConfigSchema),
})

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const GarbageCollectionConfigSchema = Schema.Struct({
  grace_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Duration in seconds. Objects created in the recent grace_period will not be collected.',
    }),
  ),
})

export type GarbageCollectionConfig = Schema.Schema.Type<typeof GarbageCollectionConfigSchema>

export const ActionRunSchema = Schema.Struct({
  run_id: Schema.String,
  branch: Schema.String,
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  event_type: Schema.String,
  status: Schema.Literals(['failed', 'completed']),
  commit_id: Schema.String,
})

export type ActionRun = Schema.Schema.Type<typeof ActionRunSchema>

export const ActionRunListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(ActionRunSchema),
})

export type ActionRunList = Schema.Schema.Type<typeof ActionRunListSchema>

export const HookRunSchema = Schema.Struct({
  hook_run_id: Schema.String,
  action: Schema.String,
  hook_id: Schema.String,
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.Literals(['failed', 'completed']),
})

export type HookRun = Schema.Schema.Type<typeof HookRunSchema>

export const HookRunListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(HookRunSchema),
})

export type HookRunList = Schema.Schema.Type<typeof HookRunListSchema>

export const StagingLocationSchema = Schema.Struct({
  physical_address: Schema.optionalKey(Schema.String),
  presigned_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'if presign=true is passed in the request, this field will contain a pre-signed URL to use when uploading',
    }),
  ),
  presigned_url_expiry: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
      }),
  ),
}).annotate({ description: 'location for placing an object when staging it' })

export type StagingLocation = Schema.Schema.Type<typeof StagingLocationSchema>

export const StagingMetadataSchema = Schema.Struct({
  staging: StagingLocationSchema,
  checksum: Schema.String.annotate({
    description: 'unique identifier of object content on backing store (typically ETag)',
  }),
  size_bytes: Schema.Union([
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
  user_metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  content_type: Schema.optionalKey(Schema.String.annotate({ description: 'Object media type' })),
  mtime: Schema.optionalKey(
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
      )
      .annotate({ description: 'Unix Epoch in seconds.  May be ignored by server.' }),
  ),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ description: 'information about uploaded object' })

export type StagingMetadata = Schema.Schema.Type<typeof StagingMetadataSchema>

export const GarbageCollectionPrepareResponseSchema = Schema.Struct({
  run_id: Schema.String.annotate({
    description: 'a unique identifier generated for this GC job',
    jsonSchemaExamples: ['64eaa103-d726-4a33-bcb8-7c0b4abfe09e'],
  }),
  gc_commits_location: Schema.String.annotate({
    description: 'location of the resulting commits csv table (partitioned by run_id)',
    jsonSchemaExamples: ['s3://my-storage-namespace/_lakefs/retention/commits'],
  }),
  gc_addresses_location: Schema.String.annotate({
    description: 'location to use for expired addresses parquet table (partitioned by run_id)',
    jsonSchemaExamples: ['s3://my-storage-namespace/_lakefs/retention/addresses'],
  }),
  gc_commits_presigned_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'a presigned url to download the commits csv' }),
  ),
})

export type GarbageCollectionPrepareResponse = Schema.Schema.Type<
  typeof GarbageCollectionPrepareResponseSchema
>

export const PrepareGarbageCollectionCommitsStatusSchema = Schema.Struct({
  task_id: Schema.String.annotate({ description: 'the id of the task preparing the GC commits' }),
  completed: Schema.Boolean.annotate({
    description: 'true if the task has completed (either successfully or with an error)',
  }),
  update_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'last time the task status was updated' }),
  result: Schema.optionalKey(GarbageCollectionPrepareResponseSchema),
  error: Schema.optionalKey(ErrorSchema),
})

export type PrepareGarbageCollectionCommitsStatus = Schema.Schema.Type<
  typeof PrepareGarbageCollectionCommitsStatusSchema
>

export const PrepareGCUncommittedRequestSchema = Schema.Struct({
  continuation_token: Schema.optionalKey(Schema.String),
})

export type PrepareGCUncommittedRequest = Schema.Schema.Type<
  typeof PrepareGCUncommittedRequestSchema
>

export const PrepareGCUncommittedResponseSchema = Schema.Struct({
  run_id: Schema.String,
  gc_uncommitted_location: Schema.String.annotate({
    description: 'location of uncommitted information data',
  }),
  continuation_token: Schema.optionalKey(Schema.String),
})

export type PrepareGCUncommittedResponse = Schema.Schema.Type<
  typeof PrepareGCUncommittedResponseSchema
>

export const GarbageCollectionRuleSchema = Schema.Struct({
  branch_id: Schema.String,
  retention_days: Schema.Number.check(Schema.isInt()),
})

export type GarbageCollectionRule = Schema.Schema.Type<typeof GarbageCollectionRuleSchema>

export const GarbageCollectionRulesSchema = Schema.Struct({
  default_retention_days: Schema.Number.check(Schema.isInt()),
  branches: Schema.Array(GarbageCollectionRuleSchema),
})

export type GarbageCollectionRules = Schema.Schema.Type<typeof GarbageCollectionRulesSchema>

export const BranchProtectionRuleSchema = Schema.Struct({
  pattern: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'fnmatch pattern for the branch name, supporting * and ? wildcards',
    jsonSchemaExamples: ['stable_*'],
  }),
})

export type BranchProtectionRule = Schema.Schema.Type<typeof BranchProtectionRuleSchema>

export const ImportLocationSchema = Schema.Struct({
  type: Schema.Literals(['common_prefix', 'object']).annotate({
    description: "Path type, can either be 'common_prefix' or 'object'",
  }),
  path: Schema.String.annotate({
    description:
      "A source location to a 'common_prefix' or to a single object. Must match the lakeFS installation blockstore type.",
    jsonSchemaExamples: ['s3://my-bucket/production/collections/'],
  }),
  destination: Schema.String.annotate({
    description:
      "Destination for the imported objects on the branch. Must be a relative path to the branch.\nIf the type is an 'object', the destination is the exact object name under the branch.\nIf the type is a 'common_prefix', the destination is the prefix under the branch.\n",
    jsonSchemaExamples: ['collections/'],
  }),
})

export type ImportLocation = Schema.Schema.Type<typeof ImportLocationSchema>

export const ImportCreationSchema = Schema.Struct({
  paths: Schema.Array(ImportLocationSchema),
  commit: CommitCreationSchema,
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({
  jsonSchemaExamples: [
    {
      commit: { message: 'Importing collections from S3' },
      paths: [
        {
          path: 's3://my-bucket/production/collections/',
          destination: 'collections/',
          type: 'common_prefix',
        },
        {
          path: 's3://my-bucket/production/collections/file1',
          destination: 'collections/file1',
          type: 'object',
        },
      ],
    },
  ],
})

export type ImportCreation = Schema.Schema.Type<typeof ImportCreationSchema>

export const RangeMetadataSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'ID of the range.',
    jsonSchemaExamples: ['480e19972a6fbe98ab8e81ae5efdfd1a29037587e91244e87abd4adefffdb01c'],
  }),
  min_key: Schema.String.annotate({
    description: 'First key in the range.',
    jsonSchemaExamples: ['production/collections/some/file_1.parquet'],
  }),
  max_key: Schema.String.annotate({
    description: 'Last key in the range.',
    jsonSchemaExamples: ['production/collections/some/file_8229.parquet'],
  }),
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of records in the range.',
  }),
  estimated_size: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Estimated size of the range in bytes',
  }),
})

export type RangeMetadata = Schema.Schema.Type<typeof RangeMetadataSchema>

export const ImportStatusSchema = Schema.Struct({
  completed: Schema.Boolean,
  update_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  ingested_objects: Schema.optionalKey(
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
      )
      .annotate({ description: 'Number of objects processed so far' }),
  ),
  metarange_id: Schema.optionalKey(Schema.String),
  commit: Schema.optionalKey(CommitSchema),
  error: Schema.optionalKey(ErrorSchema),
})

export type ImportStatus = Schema.Schema.Type<typeof ImportStatusSchema>

export const ImportCreationResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The id of the import process' }),
})

export type ImportCreationResponse = Schema.Schema.Type<typeof ImportCreationResponseSchema>

export const TaskCreationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The id of the new task' }),
})

export type TaskCreation = Schema.Schema.Type<typeof TaskCreationSchema>

export const MetaRangeCreationSchema = Schema.Struct({
  ranges: Schema.Array(RangeMetadataSchema).check(Schema.isMinLength(1)),
})

export type MetaRangeCreation = Schema.Schema.Type<typeof MetaRangeCreationSchema>

export const MetaRangeCreationResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the created metarange' }),
  ),
})

export type MetaRangeCreationResponse = Schema.Schema.Type<typeof MetaRangeCreationResponseSchema>

export const UpdateTokenSchema = Schema.Struct({ staging_token: Schema.String })

export type UpdateToken = Schema.Schema.Type<typeof UpdateTokenSchema>

export const StatsEventSchema = Schema.Struct({
  class: Schema.String.annotate({
    description:
      'stats event class (e.g. "s3_gateway", "openapi_request", "experimental-feature", "ui-event")',
  }),
  name: Schema.String.annotate({
    description:
      'stats event name (e.g. "put_object", "create_repository", "<experimental-feature-name>")',
  }),
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'number of events of the class and name',
  }),
})

export type StatsEvent = Schema.Schema.Type<typeof StatsEventSchema>

export const StatsEventsListSchema = Schema.Struct({ events: Schema.Array(StatsEventSchema) })

export type StatsEventsList = Schema.Schema.Type<typeof StatsEventsListSchema>

export const PresignMultipartUploadSchema = Schema.Struct({
  upload_id: Schema.String,
  physical_address: Schema.String,
  presigned_urls: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type PresignMultipartUpload = Schema.Schema.Type<typeof PresignMultipartUploadSchema>

export const UploadPartSchema = Schema.Struct({
  part_number: Schema.Number.check(Schema.isInt()),
  etag: Schema.String,
})

export type UploadPart = Schema.Schema.Type<typeof UploadPartSchema>

export const UploadPartFromSchema = Schema.Struct({
  physical_address: Schema.String.annotate({
    description:
      'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
  }),
})

export type UploadPartFrom = Schema.Schema.Type<typeof UploadPartFromSchema>

export const CopyPartSourceSchema = Schema.Struct({
  repository: Schema.String,
  ref: Schema.String,
  path: Schema.String,
  range: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^bytes=((\d*-\d*,? ?)+)$/)).annotate({
      description: 'Range of bytes to copy',
    }),
  ),
})

export type CopyPartSource = Schema.Schema.Type<typeof CopyPartSourceSchema>

export const UploadPartCopyFromSchema = (() => {
  const M0 = UploadPartFromSchema
  const M1 = Schema.Struct({
    copy_source: CopyPartSourceSchema.annotate({ description: 'Source of copy' }),
  })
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
})()

export type UploadPartCopyFrom = Schema.Schema.Type<typeof UploadPartCopyFromSchema>

export const UploadToSchema = Schema.Struct({ presigned_url: Schema.String })

export type UploadTo = Schema.Schema.Type<typeof UploadToSchema>

export const CompletePresignMultipartUploadSchema = Schema.Struct({
  physical_address: Schema.String,
  parts: Schema.Array(UploadPartSchema).annotate({
    description: 'List of uploaded parts, should be ordered by ascending part number',
  }),
  user_metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  content_type: Schema.optionalKey(Schema.String.annotate({ description: 'Object media type' })),
})

export type CompletePresignMultipartUpload = Schema.Schema.Type<
  typeof CompletePresignMultipartUploadSchema
>

export const AbortPresignMultipartUploadSchema = Schema.Struct({ physical_address: Schema.String })

export type AbortPresignMultipartUpload = Schema.Schema.Type<
  typeof AbortPresignMultipartUploadSchema
>

export const UsageReportSchema = Schema.Struct({
  year: Schema.Number.check(Schema.isInt()),
  month: Schema.Number.check(Schema.isInt()),
  count: Schema.Union([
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
})

export type UsageReport = Schema.Schema.Type<typeof UsageReportSchema>

export const InstallationUsageReportSchema = Schema.Struct({
  installation_id: Schema.String,
  reports: Schema.Array(UsageReportSchema),
})

export type InstallationUsageReport = Schema.Schema.Type<typeof InstallationUsageReportSchema>

export const ExternalPrincipalSettingsSchema = Schema.Record(Schema.String, Schema.String).annotate(
  { description: 'Additional settings to be consumed by the remote authenticator' },
)

export type ExternalPrincipalSettings = Schema.Schema.Type<typeof ExternalPrincipalSettingsSchema>

export const ExternalPrincipalSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'A unique identifier for the external principal i.e aws:sts::123:assumed-role/role-name',
  }),
  user_id: Schema.String.annotate({
    description: 'lakeFS user ID to associate with an external principal.\n',
  }),
  settings: Schema.optionalKey(Schema.Struct({})),
})

export type ExternalPrincipal = Schema.Schema.Type<typeof ExternalPrincipalSchema>

export const ExternalPrincipalListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(ExternalPrincipalSchema),
})

export type ExternalPrincipalList = Schema.Schema.Type<typeof ExternalPrincipalListSchema>

export const ExternalPrincipalCreationSchema = Schema.Struct({
  settings: Schema.optionalKey(Schema.Struct({})),
})

export type ExternalPrincipalCreation = Schema.Schema.Type<typeof ExternalPrincipalCreationSchema>

export const PullRequestBasicSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literals(['open', 'closed', 'merged'])),
  title: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Absent when listing pull requests.' }),
  ),
})

export type PullRequestBasic = Schema.Schema.Type<typeof PullRequestBasicSchema>

export const PullRequestSchema = (() => {
  const M0 = PullRequestBasicSchema
  const M1 = Schema.Unknown
  const M2 = Schema.Struct({
    id: Schema.String,
    creation_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    author: Schema.String,
    source_branch: Schema.String,
    destination_branch: Schema.String,
    merged_commit_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'the commit id of merged PRs' }),
    ),
    closed_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})()

export type PullRequest = Schema.Schema.Type<typeof PullRequestSchema>

export const PullRequestsListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(PullRequestSchema),
})

export type PullRequestsList = Schema.Schema.Type<typeof PullRequestsListSchema>

export const PullRequestCreationSchema = Schema.Struct({
  title: Schema.String,
  description: Schema.optionalKey(Schema.String),
  source_branch: Schema.String,
  destination_branch: Schema.String,
})

export type PullRequestCreation = Schema.Schema.Type<typeof PullRequestCreationSchema>

export const PullRequestCreationResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the pull request' }),
})

export type PullRequestCreationResponse = Schema.Schema.Type<
  typeof PullRequestCreationResponseSchema
>

export const PaginationPrefixParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.String),
)
export const PaginationAfterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.String),
)
export const PaginationAmountParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const PaginationDelimiterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.String),
)
export const SearchStringParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.String),
)
export const IfNoneMatchParamsSchema = Schema.String
export const IfMatchParamsSchema = Schema.String
export const NoTombstoneParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const JwtTokenSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
export const CookieAuthSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'internal_auth_session',
}

export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const ServerErrorResponse = {
  description: 'Internal Server Error',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const NotFoundResponse = {
  description: 'Resource Not Found',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const ConflictResponse = {
  description: 'Resource Conflicts With Target',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const PreconditionFailedResponse = {
  description: 'Precondition Failed',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const BadRequestResponse = {
  description: 'Bad Request',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const ValidationErrorResponse = {
  description: 'Validation Error',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const NotImplementedResponse = {
  description: 'Not Implemented',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const postSetupCommPrefsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CommPrefsInputSchema),
})

export const getSetupLakefsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SetupStateSchema),
})

export const postSetupLakefsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetupSchema),
  response: Schema.toStandardSchemaV1(CredentialsWithSecretSchema),
})

export const getUserHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CurrentUserSchema),
})

export const postAuthLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoginInformationSchema),
  response: Schema.toStandardSchemaV1(AuthenticationTokenSchema),
})

export const postAuthExternalPrincipalLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExternalLoginInformationSchema),
  response: Schema.toStandardSchemaV1(AuthenticationTokenSchema),
})

export const getAuthUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const postAuthUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserCreationSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getAuthUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteAuthUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const getAuthGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupListSchema),
})

export const postAuthGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupCreationSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getAuthGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const deleteAuthGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
})

export const getAuthPoliciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicyListSchema),
})

export const postAuthPoliciesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PolicySchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const getAuthPoliciesPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String })),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const putAuthPoliciesPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String })),
  json: Schema.toStandardSchemaV1(PolicySchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const deleteAuthPoliciesPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String })),
})

export const getAuthGroupsGroupIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const putAuthGroupsGroupIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, userId: Schema.String }),
  ),
})

export const deleteAuthGroupsGroupIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, userId: Schema.String }),
  ),
})

export const getAuthUsersUserIdCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CredentialsListSchema),
})

export const postAuthUsersUserIdCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(CredentialsWithSecretSchema),
})

export const getAuthUsersUserIdCredentialsAccessKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, accessKeyId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CredentialsSchema),
})

export const deleteAuthUsersUserIdCredentialsAccessKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, accessKeyId: Schema.String }),
  ),
})

export const getAuthUsersUserIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupListSchema),
})

export const getAuthUsersUserIdPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      effective: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicyListSchema),
})

export const putAuthUsersUserIdPoliciesPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, policyId: Schema.String }),
  ),
})

export const deleteAuthUsersUserIdPoliciesPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, policyId: Schema.String }),
  ),
})

export const postAuthUsersUserIdExternalPrincipalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ principalId: Schema.String })),
  json: Schema.toStandardSchemaV1(ExternalPrincipalCreationSchema),
})

export const deleteAuthUsersUserIdExternalPrincipalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ principalId: Schema.String })),
})

export const getAuthUsersUserIdExternalPrincipalsLsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalPrincipalListSchema),
})

export const getAuthExternalPrincipalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ principalId: Schema.String })),
  response: Schema.toStandardSchemaV1(ExternalPrincipalSchema),
})

export const getAuthGroupsGroupIdPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicyListSchema),
})

export const putAuthGroupsGroupIdPoliciesPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, policyId: Schema.String }),
  ),
})

export const deleteAuthGroupsGroupIdPoliciesPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, policyId: Schema.String }),
  ),
})

export const postStsLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StsAuthRequestSchema),
  response: Schema.toStandardSchemaV1(AuthenticationTokenSchema),
})

export const getRepositoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RepositoryListSchema),
})

export const postRepositoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bare: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(RepositoryCreationSchema),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const getRepositoriesRepositoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const deleteRepositoriesRepositoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getRepositoriesRepositoryMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  response: Schema.toStandardSchemaV1(RepositoryMetadataSchema),
})

export const postRepositoriesRepositoryMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(RepositoryMetadataSetSchema),
})

export const deleteRepositoriesRepositoryMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(RepositoryMetadataKeysSchema),
})

export const getRepositoriesRepositorySettingsGcRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  response: Schema.toStandardSchemaV1(GarbageCollectionRulesSchema),
})

export const putRepositoriesRepositorySettingsGcRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(GarbageCollectionRulesSchema),
})

export const deleteRepositoriesRepositorySettingsGcRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
})

export const getRepositoriesRepositorySettingsBranchProtectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(BranchProtectionRuleSchema)),
})

export const putRepositoriesRepositorySettingsBranchProtectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(BranchProtectionRuleSchema)),
})

export const putRepositoriesRepositoryRefsDumpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  response: Schema.toStandardSchemaV1(RefsDumpSchema),
})

export const putRepositoriesRepositoryRefsRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(RefsRestoreSchema),
})

export const getRepositoriesRepositoryDumpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String })),
  response: Schema.toStandardSchemaV1(RepositoryDumpStatusSchema),
})

export const postRepositoriesRepositoryDumpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  response: Schema.toStandardSchemaV1(TaskInfoSchema),
})

export const getRepositoriesRepositoryRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String })),
  response: Schema.toStandardSchemaV1(RepositoryRestoreStatusSchema),
})

export const postRepositoriesRepositoryRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(RefsRestoreSchema),
  response: Schema.toStandardSchemaV1(TaskInfoSchema),
})

export const getRepositoriesRepositoryTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RefListSchema),
})

export const postRepositoriesRepositoryTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(TagCreationSchema),
  response: Schema.toStandardSchemaV1(RefSchema),
})

export const getRepositoriesRepositoryTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, tag: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RefSchema),
})

export const deleteRepositoriesRepositoryTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, tag: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.optionalKey(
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
    }),
  ),
})

export const getRepositoriesRepositoryBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      show_hidden: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'When set - list all branches including hidden branches. *EXPERIMENTAL*',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(RefListSchema),
})

export const postRepositoriesRepositoryBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(BranchCreationSchema),
})

export const getRepositoriesRepositoryRefsRefCommitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, ref: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      objects: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      prefixes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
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
      first_parent: Schema.optionalKey(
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
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      stop_at: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitListSchema),
})

export const postRepositoriesRepositoryBranchesBranchCommitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ source_metarange: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CommitCreationSchema),
  response: Schema.toStandardSchemaV1(CommitSchema),
})

export const postRepositoriesRepositoryCommitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(CommitRecordCreationSchema),
})

export const getRepositoriesRepositoryBranchesBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RefSchema),
})

export const putRepositoriesRepositoryBranchesBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ResetCreationSchema),
})

export const deleteRepositoriesRepositoryBranchesBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const putRepositoriesRepositoryBranchesBranchHardResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ref: Schema.String,
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postRepositoriesRepositoryBranchesBranchRevertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RevertCreationSchema),
})

export const postRepositoriesRepositoryBranchesBranchCherryPickHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CherryPickCreationSchema),
  response: Schema.toStandardSchemaV1(CommitSchema),
})

export const getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      repository: Schema.String,
      sourceRef: Schema.String,
      destinationBranch: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(FindMergeBaseResultSchema),
})

export const postRepositoriesRepositoryRefsSourceRefMergeDestinationBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      repository: Schema.String,
      sourceRef: Schema.String,
      destinationBranch: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(MergeSchema),
  response: Schema.toStandardSchemaV1(MergeResultSchema),
})

export const getRepositoriesRepositoryBranchesBranchDiffHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      prefix: Schema.optionalKey(Schema.String),
      delimiter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DiffListSchema),
})

export const getRepositoriesRepositoryRefsLeftRefDiffRightRefHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, leftRef: Schema.String, rightRef: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      prefix: Schema.optionalKey(Schema.String),
      delimiter: Schema.optionalKey(Schema.String),
      type: Schema.Literals(['two_dot', 'three_dot']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('three_dot')),
      ),
      include_right_stats: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DiffListSchema),
})

export const getRepositoriesRepositoryCommitsCommitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, commitId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CommitSchema),
})

export const getRepositoriesRepositoryRefsRefObjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, ref: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      presign: Schema.optionalKey(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      range: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^bytes=((\d*-\d*,? ?)+)$/))),
      'if-none-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const headRepositoriesRepositoryRefsRefObjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, ref: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      range: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^bytes=((\d*-\d*,? ?)+)$/))),
    }),
  ),
})

export const postRepositoriesRepositoryBranchesBranchStagingPmpuHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      parts: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PresignMultipartUploadSchema),
})

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String, uploadId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  json: Schema.toStandardSchemaV1(CompletePresignMultipartUploadSchema),
  response: Schema.toStandardSchemaV1(ObjectStatsSchema),
})

export const deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String, uploadId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  json: Schema.toStandardSchemaV1(AbortPresignMultipartUploadSchema),
})

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        repository: Schema.String,
        branch: Schema.String,
        uploadId: Schema.String,
        partNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ),
      }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
    json: Schema.toStandardSchemaV1(UploadPartFromSchema),
    response: Schema.toStandardSchemaV1(UploadToSchema),
  })

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        repository: Schema.String,
        branch: Schema.String,
        uploadId: Schema.String,
        partNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ),
      }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
    json: Schema.toStandardSchemaV1(UploadPartCopyFromSchema),
  })

export const getRepositoriesRepositoryBranchesBranchStagingBackingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      presign: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(StagingLocationSchema),
})

export const putRepositoriesRepositoryBranchesBranchStagingBackingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-none-match': Schema.optionalKey(Schema.String),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StagingMetadataSchema),
  response: Schema.toStandardSchemaV1(ObjectStatsSchema),
})

export const getRepositoriesRepositoryBranchesBranchImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ImportStatusSchema),
})

export const postRepositoriesRepositoryBranchesBranchImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ImportCreationSchema),
  response: Schema.toStandardSchemaV1(ImportCreationResponseSchema),
})

export const deleteRepositoriesRepositoryBranchesBranchImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getRepositoriesRepositoryBranchesBranchObjectsStageAllowedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
})

export const putRepositoriesRepositoryBranchesBranchObjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  json: Schema.toStandardSchemaV1(ObjectStageCreationSchema),
  response: Schema.toStandardSchemaV1(ObjectStatsSchema),
})

export const postRepositoriesRepositoryBranchesBranchObjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      storageClass: Schema.optionalKey(Schema.String),
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-none-match': Schema.optionalKey(Schema.String),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      content: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'Only a single file per upload which must be named "content".',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectStatsSchema),
})

export const deleteRepositoriesRepositoryBranchesBranchObjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      no_tombstone: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postRepositoriesRepositoryBranchesBranchObjectsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      no_tombstone: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PathListSchema),
  response: Schema.toStandardSchemaV1(ObjectErrorListSchema),
})

export const postRepositoriesRepositoryBranchesBranchObjectsCopyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ dest_path: Schema.String })),
  json: Schema.toStandardSchemaV1(ObjectCopyCreationSchema),
  response: Schema.toStandardSchemaV1(ObjectStatsSchema),
})

export const getRepositoriesRepositoryRefsRefObjectsStatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, ref: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      user_metadata: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      presign: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectStatsSchema),
})

export const putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateObjectUserMetadataSchema),
})

export const getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, ref: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  response: Schema.toStandardSchemaV1(UnderlyingObjectPropertiesSchema),
})

export const getRepositoriesRepositoryRefsRefObjectsLsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, ref: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_metadata: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      presign: Schema.optionalKey(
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
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      delimiter: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectStatsListSchema),
})

export const postRepositoriesRepositoryRefsBranchSymlinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(StorageURISchema),
})

export const getRepositoriesRepositoryActionsRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      branch: Schema.optionalKey(Schema.String),
      commit: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionRunListSchema),
})

export const getRepositoriesRepositoryActionsRunsRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, run_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ActionRunSchema),
})

export const getRepositoriesRepositoryActionsRunsRunIdHooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, run_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HookRunListSchema),
})

export const getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, run_id: Schema.String, hook_run_id: Schema.String }),
  ),
})

export const getRepositoriesRepositoryMetadataObjectTypeObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      repository: Schema.String,
      object_id: Schema.String,
      type: Schema.Literals(['range', 'meta_range']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      presign: Schema.optionalKey(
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
    }),
  ),
})

export const getRepositoriesRepositoryMetadataMetaRangeMetaRangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, meta_range: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(StorageURISchema),
})

export const getRepositoriesRepositoryMetadataRangeRangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, range: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(StorageURISchema),
})

export const getRepositoriesRepositoryGcRulesSetAllowedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
})

export const getRepositoriesRepositoryGcRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  response: Schema.toStandardSchemaV1(GarbageCollectionRulesSchema),
})

export const postRepositoriesRepositoryGcRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(GarbageCollectionRulesSchema),
})

export const deleteRepositoriesRepositoryGcRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
})

export const postRepositoriesRepositoryGcPrepareCommitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  response: Schema.toStandardSchemaV1(GarbageCollectionPrepareResponseSchema),
})

export const postRepositoriesRepositoryGcPrepareCommitsAsyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  response: Schema.toStandardSchemaV1(TaskCreationSchema),
})

export const getRepositoriesRepositoryGcPrepareCommitsStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PrepareGarbageCollectionCommitsStatusSchema),
})

export const postRepositoriesRepositoryGcPrepareUncommitedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(PrepareGCUncommittedRequestSchema),
  response: Schema.toStandardSchemaV1(PrepareGCUncommittedResponseSchema),
})

export const getRepositoriesRepositoryBranchProtectionSetAllowedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
})

export const getRepositoriesRepositoryBranchProtectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(BranchProtectionRuleSchema)),
})

export const postRepositoriesRepositoryBranchProtectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(BranchProtectionRuleSchema),
})

export const deleteRepositoriesRepositoryBranchProtectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ pattern: Schema.String })),
})

export const getRepositoriesRepositoryPullsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefix: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      status: Schema.Literals(['open', 'closed', 'all'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('all')))
        .annotate({ description: 'filter pull requests by status' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PullRequestsListSchema),
})

export const postRepositoriesRepositoryPullsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })),
  json: Schema.toStandardSchemaV1(PullRequestCreationSchema),
  response: Schema.toStandardSchemaV1(PullRequestCreationResponseSchema),
})

export const getRepositoriesRepositoryPullsPullRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, pull_request: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PullRequestSchema),
})

export const patchRepositoriesRepositoryPullsPullRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, pull_request: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PullRequestBasicSchema),
})

export const putRepositoriesRepositoryPullsPullRequestMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ repository: Schema.String, pull_request: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MergeResultSchema),
})

export const getHealthcheckHandler = defineHandler({})

export const getConfigHandler = defineHandler({ response: Schema.toStandardSchemaV1(ConfigSchema) })

export const getConfigVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VersionConfigSchema),
})

export const getConfigStorageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StorageConfigSchema),
})

export const getConfigGarbageCollectionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GarbageCollectionConfigSchema),
})

export const postStatisticsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StatsEventsListSchema),
})

export const getUsageReportSummaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InstallationUsageReportSchema),
})
