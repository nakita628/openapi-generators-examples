import { resolver } from 'hono-openapi'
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
}).annotate({ identifier: 'Pagination' })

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
}).annotate({ identifier: 'Repository' })

export type Repository = Schema.Schema.Type<typeof RepositorySchema>

export const RepositoryMetadataSchema = Schema.Record(Schema.String, Schema.String).annotate({
  identifier: 'RepositoryMetadata',
})

export type RepositoryMetadata = Schema.Schema.Type<typeof RepositoryMetadataSchema>

export const RepositoryMetadataSetSchema = Schema.Struct({
  metadata: Schema.Record(Schema.String, Schema.String),
}).annotate({ identifier: 'RepositoryMetadataSet' })

export type RepositoryMetadataSet = Schema.Schema.Type<typeof RepositoryMetadataSetSchema>

export const RepositoryMetadataKeysSchema = Schema.Struct({
  keys: Schema.Array(Schema.String.annotate({ description: 'metadata key' })),
}).annotate({ identifier: 'RepositoryMetadataKeys' })

export type RepositoryMetadataKeys = Schema.Schema.Type<typeof RepositoryMetadataKeysSchema>

export const RepositoryListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(RepositorySchema),
}).annotate({ identifier: 'RepositoryList' })

export type RepositoryList = Schema.Schema.Type<typeof RepositoryListSchema>

export const FindMergeBaseResultSchema = Schema.Struct({
  source_commit_id: Schema.String.annotate({ description: 'The commit ID of the merge source' }),
  destination_commit_id: Schema.String.annotate({
    description: 'The commit ID of the merge destination',
  }),
  base_commit_id: Schema.String.annotate({ description: 'The commit ID of the merge base' }),
}).annotate({ identifier: 'FindMergeBaseResult' })

export type FindMergeBaseResult = Schema.Schema.Type<typeof FindMergeBaseResultSchema>

export const MergeResultSchema = Schema.Struct({ reference: Schema.String }).annotate({
  identifier: 'MergeResult',
})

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
}).annotate({ identifier: 'RepositoryCreation' })

export type RepositoryCreation = Schema.Schema.Type<typeof RepositoryCreationSchema>

export const PathListSchema = Schema.Struct({
  paths: Schema.Array(Schema.String.annotate({ description: 'Object path' })),
}).annotate({ identifier: 'PathList' })

export type PathList = Schema.Schema.Type<typeof PathListSchema>

export const ObjectUserMetadataSchema = Schema.Record(Schema.String, Schema.String).annotate({
  identifier: 'ObjectUserMetadata',
})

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
}).annotate({ identifier: 'DiffObjectStat' })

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
}).annotate({ identifier: 'ObjectStats' })

export type ObjectStats = Schema.Schema.Type<typeof ObjectStatsSchema>

export const ObjectStatsListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(ObjectStatsSchema),
}).annotate({ identifier: 'ObjectStatsList' })

export type ObjectStatsList = Schema.Schema.Type<typeof ObjectStatsListSchema>

export const UpdateObjectUserMetadataSchema = Schema.Struct({
  set: ObjectUserMetadataSchema.annotate({ description: 'Set this object user metadata' }),
}).annotate({ identifier: 'UpdateObjectUserMetadata' })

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
}).annotate({ identifier: 'ObjectCopyCreation' })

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
}).annotate({ identifier: 'ObjectStageCreation' })

export type ObjectStageCreation = Schema.Schema.Type<typeof ObjectStageCreationSchema>

export const UnderlyingObjectPropertiesSchema = Schema.Struct({
  storage_class: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'UnderlyingObjectProperties' })

export type UnderlyingObjectProperties = Schema.Schema.Type<typeof UnderlyingObjectPropertiesSchema>

export const RefSchema = Schema.Struct({ id: Schema.String, commit_id: Schema.String }).annotate({
  identifier: 'Ref',
})

export type Ref = Schema.Schema.Type<typeof RefSchema>

export const RefListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(RefSchema),
}).annotate({ identifier: 'RefList' })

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
}).annotate({ identifier: 'Diff' })

export type Diff = Schema.Schema.Type<typeof DiffSchema>

export const DiffListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(DiffSchema),
}).annotate({ identifier: 'DiffList' })

export type DiffList = Schema.Schema.Type<typeof DiffListSchema>

export const ResetCreationSchema = Schema.Struct({
  type: Schema.Literals(['object', 'common_prefix', 'reset']).annotate({
    description: 'What to reset according to path.',
  }),
  path: Schema.optionalKey(Schema.String),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'ResetCreation' })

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
}).annotate({ identifier: 'CommitOverrides' })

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
}).annotate({ identifier: 'RevertCreation' })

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
}).annotate({ identifier: 'CherryPickCreation' })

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
}).annotate({ identifier: 'Commit' })

export type Commit = Schema.Schema.Type<typeof CommitSchema>

export const CommitListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(CommitSchema),
}).annotate({ identifier: 'CommitList' })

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
}).annotate({ identifier: 'CommitCreation' })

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
}).annotate({ identifier: 'CommitRecordCreation' })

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
}).annotate({ identifier: 'Merge' })

export type Merge = Schema.Schema.Type<typeof MergeSchema>

export const BranchCreationSchema = Schema.Struct({
  name: Schema.String,
  source: Schema.String,
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
  }),
}).annotate({ identifier: 'BranchCreation' })

export type BranchCreation = Schema.Schema.Type<typeof BranchCreationSchema>

export const TagCreationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of tag to create' }),
  ref: Schema.String.annotate({ description: 'the commit to tag' }),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})
  .annotate({ description: 'Make tag ID point at this REF.' })
  .annotate({ identifier: 'TagCreation' })

export type TagCreation = Schema.Schema.Type<typeof TagCreationSchema>

export const TaskInfoSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the task' }),
}).annotate({ identifier: 'TaskInfo' })

export type TaskInfo = Schema.Schema.Type<typeof TaskInfoSchema>

export const RefsDumpSchema = Schema.Struct({
  commits_meta_range_id: Schema.String,
  tags_meta_range_id: Schema.String,
  branches_meta_range_id: Schema.String,
}).annotate({ identifier: 'RefsDump' })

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
}).annotate({ identifier: 'RepositoryDumpStatus' })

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
}).annotate({ identifier: 'RepositoryRestoreStatus' })

export type RepositoryRestoreStatus = Schema.Schema.Type<typeof RepositoryRestoreStatusSchema>

export const RefsRestoreSchema = Schema.Struct({
  commits_meta_range_id: Schema.String,
  tags_meta_range_id: Schema.String,
  branches_meta_range_id: Schema.String,
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'RefsRestore' })

export type RefsRestore = Schema.Schema.Type<typeof RefsRestoreSchema>

export const StorageURISchema = Schema.Struct({ location: Schema.String })
  .annotate({
    description: 'URI to a path in a storage provider (e.g. "s3://bucket1/path/to/object")',
  })
  .annotate({ identifier: 'StorageURI' })

export type StorageURI = Schema.Schema.Type<typeof StorageURISchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'short message explaining the error' }),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ObjectErrorSchema = Schema.Struct({
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP status code associated for operation on path',
  }),
  message: Schema.String.annotate({ description: 'short message explaining status_code' }),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'affected path' })),
}).annotate({ identifier: 'ObjectError' })

export type ObjectError = Schema.Schema.Type<typeof ObjectErrorSchema>

export const ObjectErrorListSchema = Schema.Struct({
  errors: Schema.Array(ObjectErrorSchema),
}).annotate({ identifier: 'ObjectErrorList' })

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
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const CurrentUserSchema = Schema.Struct({ user: UserSchema }).annotate({
  identifier: 'CurrentUser',
})

export type CurrentUser = Schema.Schema.Type<typeof CurrentUserSchema>

export const UserCreationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'a unique identifier for the user.' }),
}).annotate({ identifier: 'UserCreation' })

export type UserCreation = Schema.Schema.Type<typeof UserCreationSchema>

export const LoginConfigSchema = Schema.Struct({
  login_failed_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Message to display to users who fail to login; a full sentence that is rendered\nin HTML and may contain a link to a secondary login method\n',
    }),
  ),
}).annotate({ identifier: 'LoginConfig' })

export type LoginConfig = Schema.Schema.Type<typeof LoginConfigSchema>

export const SetupStateSchema = Schema.Struct({
  state: Schema.optionalKey(Schema.Literals(['initialized', 'not_initialized'])),
  comm_prefs_missing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true if the comm prefs are missing.' }),
  ),
  login_config: Schema.optionalKey(LoginConfigSchema),
}).annotate({ identifier: 'SetupState' })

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
}).annotate({ identifier: 'AccessKeyCredentials' })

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
}).annotate({ identifier: 'Setup' })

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
}).annotate({ identifier: 'CommPrefsInput' })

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
}).annotate({ identifier: 'Credentials' })

export type Credentials = Schema.Schema.Type<typeof CredentialsSchema>

export const CredentialsListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(CredentialsSchema),
}).annotate({ identifier: 'CredentialsList' })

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
}).annotate({ identifier: 'CredentialsWithSecret' })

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
}).annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(GroupSchema),
}).annotate({ identifier: 'GroupList' })

export type GroupList = Schema.Schema.Type<typeof GroupListSchema>

export const UserListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(UserSchema),
}).annotate({ identifier: 'UserList' })

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const LoginInformationSchema = Schema.Struct({
  access_key_id: Schema.String,
  secret_access_key: Schema.String,
}).annotate({ identifier: 'LoginInformation' })

export type LoginInformation = Schema.Schema.Type<typeof LoginInformationSchema>

export const ExternalLoginInformationSchema = Schema.Struct({
  token_expiration_duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  identityRequest: Schema.Struct({}),
}).annotate({ identifier: 'ExternalLoginInformation' })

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
}).annotate({ identifier: 'StsAuthRequest' })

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
}).annotate({ identifier: 'AuthenticationToken' })

export type AuthenticationToken = Schema.Schema.Type<typeof AuthenticationTokenSchema>

export const GroupCreationSchema = Schema.Struct({
  id: Schema.String,
  description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'GroupCreation' })

export type GroupCreation = Schema.Schema.Type<typeof GroupCreationSchema>

export const PolicyConditionSchema = Schema.Record(Schema.String, Schema.Array(Schema.String))
  .annotate({
    description: 'Condition operator (e.g., IpAddress)',
    jsonSchemaExamples: [{ IpAddress: ['192.168.0.1/32', '192.168.0.2/32'] }],
  })
  .annotate({ identifier: 'PolicyCondition' })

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
}).annotate({ identifier: 'Statement' })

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
}).annotate({ identifier: 'Policy' })

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const PolicyListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(PolicySchema),
}).annotate({ identifier: 'PolicyList' })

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
}).annotate({ identifier: 'StorageConfig' })

export type StorageConfig = Schema.Schema.Type<typeof StorageConfigSchema>

export const StorageConfigListSchema = Schema.Array(StorageConfigSchema).annotate({
  identifier: 'StorageConfigList',
})

export type StorageConfigList = Schema.Schema.Type<typeof StorageConfigListSchema>

export const VersionConfigSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String),
  version_context: Schema.optionalKey(Schema.String),
  latest_version: Schema.optionalKey(Schema.String),
  upgrade_recommended: Schema.optionalKey(Schema.Boolean),
  upgrade_url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'VersionConfig' })

export type VersionConfig = Schema.Schema.Type<typeof VersionConfigSchema>

export const CustomViewerSchema = Schema.Struct({
  name: Schema.String,
  url: Schema.String,
  extensions: Schema.optionalKey(Schema.Array(Schema.String)),
  content_types: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'CustomViewer' })

export type CustomViewer = Schema.Schema.Type<typeof CustomViewerSchema>

export const UIConfigSchema = Schema.Struct({
  custom_viewers: Schema.optionalKey(Schema.Array(CustomViewerSchema)),
}).annotate({ identifier: 'UIConfig' })

export type UIConfig = Schema.Schema.Type<typeof UIConfigSchema>

export const CapabilitiesConfigSchema = Schema.Struct({}).annotate({
  identifier: 'CapabilitiesConfig',
})

export type CapabilitiesConfig = Schema.Schema.Type<typeof CapabilitiesConfigSchema>

export const ConfigSchema = Schema.Struct({
  version_config: Schema.optionalKey(VersionConfigSchema),
  storage_config: Schema.optionalKey(StorageConfigSchema),
  storage_config_list: Schema.optionalKey(StorageConfigListSchema),
  ui_config: Schema.optionalKey(UIConfigSchema),
  capabilities_config: Schema.optionalKey(CapabilitiesConfigSchema),
}).annotate({ identifier: 'Config' })

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const GarbageCollectionConfigSchema = Schema.Struct({
  grace_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Duration in seconds. Objects created in the recent grace_period will not be collected.',
    }),
  ),
}).annotate({ identifier: 'GarbageCollectionConfig' })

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
}).annotate({ identifier: 'ActionRun' })

export type ActionRun = Schema.Schema.Type<typeof ActionRunSchema>

export const ActionRunListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(ActionRunSchema),
}).annotate({ identifier: 'ActionRunList' })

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
}).annotate({ identifier: 'HookRun' })

export type HookRun = Schema.Schema.Type<typeof HookRunSchema>

export const HookRunListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(HookRunSchema),
}).annotate({ identifier: 'HookRunList' })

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
})
  .annotate({ description: 'location for placing an object when staging it' })
  .annotate({ identifier: 'StagingLocation' })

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
})
  .annotate({ description: 'information about uploaded object' })
  .annotate({ identifier: 'StagingMetadata' })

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
}).annotate({ identifier: 'GarbageCollectionPrepareResponse' })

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
}).annotate({ identifier: 'PrepareGarbageCollectionCommitsStatus' })

export type PrepareGarbageCollectionCommitsStatus = Schema.Schema.Type<
  typeof PrepareGarbageCollectionCommitsStatusSchema
>

export const PrepareGCUncommittedRequestSchema = Schema.Struct({
  continuation_token: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PrepareGCUncommittedRequest' })

export type PrepareGCUncommittedRequest = Schema.Schema.Type<
  typeof PrepareGCUncommittedRequestSchema
>

export const PrepareGCUncommittedResponseSchema = Schema.Struct({
  run_id: Schema.String,
  gc_uncommitted_location: Schema.String.annotate({
    description: 'location of uncommitted information data',
  }),
  continuation_token: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PrepareGCUncommittedResponse' })

export type PrepareGCUncommittedResponse = Schema.Schema.Type<
  typeof PrepareGCUncommittedResponseSchema
>

export const GarbageCollectionRuleSchema = Schema.Struct({
  branch_id: Schema.String,
  retention_days: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'GarbageCollectionRule' })

export type GarbageCollectionRule = Schema.Schema.Type<typeof GarbageCollectionRuleSchema>

export const GarbageCollectionRulesSchema = Schema.Struct({
  default_retention_days: Schema.Number.check(Schema.isInt()),
  branches: Schema.Array(GarbageCollectionRuleSchema),
}).annotate({ identifier: 'GarbageCollectionRules' })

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
}).annotate({ identifier: 'BranchProtectionRule' })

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
}).annotate({ identifier: 'ImportLocation' })

export type ImportLocation = Schema.Schema.Type<typeof ImportLocationSchema>

export const ImportCreationSchema = Schema.Struct({
  paths: Schema.Array(ImportLocationSchema),
  commit: CommitCreationSchema,
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})
  .annotate({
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
  .annotate({ identifier: 'ImportCreation' })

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
}).annotate({ identifier: 'RangeMetadata' })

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
}).annotate({ identifier: 'ImportStatus' })

export type ImportStatus = Schema.Schema.Type<typeof ImportStatusSchema>

export const ImportCreationResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The id of the import process' }),
}).annotate({ identifier: 'ImportCreationResponse' })

export type ImportCreationResponse = Schema.Schema.Type<typeof ImportCreationResponseSchema>

export const TaskCreationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The id of the new task' }),
}).annotate({ identifier: 'TaskCreation' })

export type TaskCreation = Schema.Schema.Type<typeof TaskCreationSchema>

export const MetaRangeCreationSchema = Schema.Struct({
  ranges: Schema.Array(RangeMetadataSchema).check(Schema.isMinLength(1)),
}).annotate({ identifier: 'MetaRangeCreation' })

export type MetaRangeCreation = Schema.Schema.Type<typeof MetaRangeCreationSchema>

export const MetaRangeCreationResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the created metarange' }),
  ),
}).annotate({ identifier: 'MetaRangeCreationResponse' })

export type MetaRangeCreationResponse = Schema.Schema.Type<typeof MetaRangeCreationResponseSchema>

export const UpdateTokenSchema = Schema.Struct({ staging_token: Schema.String }).annotate({
  identifier: 'UpdateToken',
})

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
}).annotate({ identifier: 'StatsEvent' })

export type StatsEvent = Schema.Schema.Type<typeof StatsEventSchema>

export const StatsEventsListSchema = Schema.Struct({
  events: Schema.Array(StatsEventSchema),
}).annotate({ identifier: 'StatsEventsList' })

export type StatsEventsList = Schema.Schema.Type<typeof StatsEventsListSchema>

export const PresignMultipartUploadSchema = Schema.Struct({
  upload_id: Schema.String,
  physical_address: Schema.String,
  presigned_urls: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'PresignMultipartUpload' })

export type PresignMultipartUpload = Schema.Schema.Type<typeof PresignMultipartUploadSchema>

export const UploadPartSchema = Schema.Struct({
  part_number: Schema.Number.check(Schema.isInt()),
  etag: Schema.String,
}).annotate({ identifier: 'UploadPart' })

export type UploadPart = Schema.Schema.Type<typeof UploadPartSchema>

export const UploadPartFromSchema = Schema.Struct({
  physical_address: Schema.String.annotate({
    description:
      'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
  }),
}).annotate({ identifier: 'UploadPartFrom' })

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
}).annotate({ identifier: 'CopyPartSource' })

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
})().annotate({ identifier: 'UploadPartCopyFrom' })

export type UploadPartCopyFrom = Schema.Schema.Type<typeof UploadPartCopyFromSchema>

export const UploadToSchema = Schema.Struct({ presigned_url: Schema.String }).annotate({
  identifier: 'UploadTo',
})

export type UploadTo = Schema.Schema.Type<typeof UploadToSchema>

export const CompletePresignMultipartUploadSchema = Schema.Struct({
  physical_address: Schema.String,
  parts: Schema.Array(UploadPartSchema).annotate({
    description: 'List of uploaded parts, should be ordered by ascending part number',
  }),
  user_metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  content_type: Schema.optionalKey(Schema.String.annotate({ description: 'Object media type' })),
}).annotate({ identifier: 'CompletePresignMultipartUpload' })

export type CompletePresignMultipartUpload = Schema.Schema.Type<
  typeof CompletePresignMultipartUploadSchema
>

export const AbortPresignMultipartUploadSchema = Schema.Struct({
  physical_address: Schema.String,
}).annotate({ identifier: 'AbortPresignMultipartUpload' })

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
}).annotate({ identifier: 'UsageReport' })

export type UsageReport = Schema.Schema.Type<typeof UsageReportSchema>

export const InstallationUsageReportSchema = Schema.Struct({
  installation_id: Schema.String,
  reports: Schema.Array(UsageReportSchema),
}).annotate({ identifier: 'InstallationUsageReport' })

export type InstallationUsageReport = Schema.Schema.Type<typeof InstallationUsageReportSchema>

export const ExternalPrincipalSettingsSchema = Schema.Record(Schema.String, Schema.String)
  .annotate({ description: 'Additional settings to be consumed by the remote authenticator' })
  .annotate({ identifier: 'ExternalPrincipalSettings' })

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
}).annotate({ identifier: 'ExternalPrincipal' })

export type ExternalPrincipal = Schema.Schema.Type<typeof ExternalPrincipalSchema>

export const ExternalPrincipalListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(ExternalPrincipalSchema),
}).annotate({ identifier: 'ExternalPrincipalList' })

export type ExternalPrincipalList = Schema.Schema.Type<typeof ExternalPrincipalListSchema>

export const ExternalPrincipalCreationSchema = Schema.Struct({
  settings: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'ExternalPrincipalCreation' })

export type ExternalPrincipalCreation = Schema.Schema.Type<typeof ExternalPrincipalCreationSchema>

export const PullRequestBasicSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literals(['open', 'closed', 'merged'])),
  title: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Absent when listing pull requests.' }),
  ),
}).annotate({ identifier: 'PullRequestBasic' })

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
})().annotate({ identifier: 'PullRequest' })

export type PullRequest = Schema.Schema.Type<typeof PullRequestSchema>

export const PullRequestsListSchema = Schema.Struct({
  pagination: PaginationSchema,
  results: Schema.Array(PullRequestSchema),
}).annotate({ identifier: 'PullRequestsList' })

export type PullRequestsList = Schema.Schema.Type<typeof PullRequestsListSchema>

export const PullRequestCreationSchema = Schema.Struct({
  title: Schema.String,
  description: Schema.optionalKey(Schema.String),
  source_branch: Schema.String,
  destination_branch: Schema.String,
}).annotate({ identifier: 'PullRequestCreation' })

export type PullRequestCreation = Schema.Schema.Type<typeof PullRequestCreationSchema>

export const PullRequestCreationResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the pull request' }),
}).annotate({ identifier: 'PullRequestCreationResponse' })

export type PullRequestCreationResponse = Schema.Schema.Type<
  typeof PullRequestCreationResponseSchema
>

export const PaginationPrefixParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === '' ? undefined : input),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.String),
    ),
  ),
)
export const PaginationAfterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === '' ? undefined : input),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.String),
    ),
  ),
)
export const PaginationAmountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1000))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
  ),
)
export const PaginationDelimiterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === '' ? undefined : input),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.String),
    ),
  ),
)
export const SearchStringParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === '' ? undefined : input),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.String),
    ),
  ),
)
export const IfNoneMatchParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IfMatchParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NoTombstoneParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
  ),
)

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const JwtTokenSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
export const CookieAuthSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'internal_auth_session',
}

export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const ServerErrorResponse = {
  description: 'Internal Server Error',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const NotFoundResponse = {
  description: 'Resource Not Found',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const ConflictResponse = {
  description: 'Resource Conflicts With Target',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const PreconditionFailedResponse = {
  description: 'Precondition Failed',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const BadRequestResponse = {
  description: 'Bad Request',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const ValidationErrorResponse = {
  description: 'Validation Error',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const NotImplementedResponse = {
  description: 'Not Implemented',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
