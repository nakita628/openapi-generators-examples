import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PaginationSchema = v.pipe(
  v.object({
    has_more: v.pipe(v.boolean(), v.description('Next page is available')),
    next_offset: v.pipe(v.string(), v.description('Token used to retrieve the next page')),
    results: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of values found in the results'),
    ),
    max_per_page: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Maximal number of entries per page'),
    ),
  }),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const RepositorySchema = v.pipe(
  v.object({
    id: v.string(),
    creation_date: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix Epoch in seconds'),
    ),
    default_branch: v.string(),
    storage_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier of the underlying data store. *EXPERIMENTAL*'),
      ),
    ),
    storage_namespace: v.pipe(
      v.string(),
      v.description(
        'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
      ),
    ),
    read_only: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the repository is a read-only repository- not relevant for bare repositories',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Repository' }),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const RepositoryMetadataSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({ ref: 'RepositoryMetadata' }),
)

export type RepositoryMetadata = v.InferOutput<typeof RepositoryMetadataSchema>

export const RepositoryMetadataSetSchema = v.pipe(
  v.object({ metadata: v.record(v.string(), v.string()) }),
  v.metadata({ ref: 'RepositoryMetadataSet' }),
)

export type RepositoryMetadataSet = v.InferOutput<typeof RepositoryMetadataSetSchema>

export const RepositoryMetadataKeysSchema = v.pipe(
  v.object({ keys: v.array(v.pipe(v.string(), v.description('metadata key'))) }),
  v.metadata({ ref: 'RepositoryMetadataKeys' }),
)

export type RepositoryMetadataKeys = v.InferOutput<typeof RepositoryMetadataKeysSchema>

export const RepositoryListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(RepositorySchema) }),
  v.metadata({ ref: 'RepositoryList' }),
)

export type RepositoryList = v.InferOutput<typeof RepositoryListSchema>

export const FindMergeBaseResultSchema = v.pipe(
  v.object({
    source_commit_id: v.pipe(v.string(), v.description('The commit ID of the merge source')),
    destination_commit_id: v.pipe(
      v.string(),
      v.description('The commit ID of the merge destination'),
    ),
    base_commit_id: v.pipe(v.string(), v.description('The commit ID of the merge base')),
  }),
  v.metadata({ ref: 'FindMergeBaseResult' }),
)

export type FindMergeBaseResult = v.InferOutput<typeof FindMergeBaseResultSchema>

export const MergeResultSchema = v.pipe(
  v.object({ reference: v.string() }),
  v.metadata({ ref: 'MergeResult' }),
)

export type MergeResult = v.InferOutput<typeof MergeResultSchema>

export const RepositoryCreationSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{2,62}$/)),
    storage_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier of the underlying data store. *EXPERIMENTAL*'),
      ),
    ),
    storage_namespace: v.pipe(
      v.pipe(v.string(), v.regex(/^(s3|gs|https?|mem|local|transient):\/\/.*$/)),
      v.description(
        'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
      ),
      v.metadata({ examples: ['s3://example-bucket/'] }),
    ),
    default_branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['main'] }))),
    sample_data: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
    read_only: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
  }),
  v.metadata({ ref: 'RepositoryCreation' }),
)

export type RepositoryCreation = v.InferOutput<typeof RepositoryCreationSchema>

export const PathListSchema = v.pipe(
  v.object({ paths: v.array(v.pipe(v.string(), v.description('Object path'))) }),
  v.metadata({ ref: 'PathList' }),
)

export type PathList = v.InferOutput<typeof PathListSchema>

export const ObjectUserMetadataSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({ ref: 'ObjectUserMetadata' }),
)

export type ObjectUserMetadata = v.InferOutput<typeof ObjectUserMetadataSchema>

export const DiffObjectStatSchema = v.pipe(
  v.object({
    checksum: v.string(),
    mtime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix Epoch in seconds'),
    ),
    content_type: v.pipe(v.string(), v.description('Object media type')),
    metadata: v.optional(ObjectUserMetadataSchema),
  }),
  v.metadata({ ref: 'DiffObjectStat' }),
)

export type DiffObjectStat = v.InferOutput<typeof DiffObjectStatSchema>

export const ObjectStatsSchema = v.pipe(
  v.object({
    path: v.string(),
    path_type: v.picklist(['common_prefix', 'object']),
    physical_address: v.pipe(
      v.string(),
      v.description(
        'The location of the object on the underlying object store.\nFormatted as a native URI with the object store type as scheme ("s3://...", "gs://...", etc.)\nOr, in the case of presign=true, will be an HTTP URL to be consumed via regular HTTP GET\n',
      ),
    ),
    physical_address_expiry: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
        ),
      ),
    ),
    checksum: v.string(),
    size_bytes: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of bytes in the object.  lakeFS always populates this\nfield when returning ObjectStats.  This field is optional _for\nthe client_ to supply, for instance on upload.\n',
        ),
      ),
    ),
    mtime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix Epoch in seconds'),
    ),
    metadata: v.optional(ObjectUserMetadataSchema),
    content_type: v.optional(v.pipe(v.string(), v.description('Object media type'))),
  }),
  v.metadata({ ref: 'ObjectStats' }),
)

export type ObjectStats = v.InferOutput<typeof ObjectStatsSchema>

export const ObjectStatsListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(ObjectStatsSchema) }),
  v.metadata({ ref: 'ObjectStatsList' }),
)

export type ObjectStatsList = v.InferOutput<typeof ObjectStatsListSchema>

export const UpdateObjectUserMetadataSchema = v.pipe(
  v.object({
    set: v.pipe(ObjectUserMetadataSchema, v.description('Set this object user metadata')),
  }),
  v.metadata({ ref: 'UpdateObjectUserMetadata' }),
)

export type UpdateObjectUserMetadata = v.InferOutput<typeof UpdateObjectUserMetadataSchema>

export const ObjectCopyCreationSchema = v.pipe(
  v.object({
    src_path: v.pipe(v.string(), v.description('path of the copied object relative to the ref')),
    src_ref: v.optional(
      v.pipe(v.string(), v.description('a reference, if empty uses the provided branch as ref')),
    ),
    force: v.optional(v.boolean(), false),
    shallow: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'ObjectCopyCreation' }),
)

export type ObjectCopyCreation = v.InferOutput<typeof ObjectCopyCreationSchema>

export const ObjectStageCreationSchema = v.pipe(
  v.object({
    physical_address: v.string(),
    checksum: v.string(),
    size_bytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mtime: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix Epoch in seconds'),
      ),
    ),
    metadata: v.optional(ObjectUserMetadataSchema),
    content_type: v.optional(v.pipe(v.string(), v.description('Object media type'))),
    force: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'ObjectStageCreation' }),
)

export type ObjectStageCreation = v.InferOutput<typeof ObjectStageCreationSchema>

export const UnderlyingObjectPropertiesSchema = v.pipe(
  v.partial(v.object({ storage_class: v.nullable(v.string()) })),
  v.metadata({ ref: 'UnderlyingObjectProperties' }),
)

export type UnderlyingObjectProperties = v.InferOutput<typeof UnderlyingObjectPropertiesSchema>

export const RefSchema = v.pipe(
  v.object({ id: v.string(), commit_id: v.string() }),
  v.metadata({ ref: 'Ref' }),
)

export type Ref = v.InferOutput<typeof RefSchema>

export const RefListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(RefSchema) }),
  v.metadata({ ref: 'RefList' }),
)

export type RefList = v.InferOutput<typeof RefListSchema>

export const DiffSchema = v.pipe(
  v.object({
    type: v.picklist(['added', 'removed', 'changed', 'conflict', 'prefix_changed']),
    path: v.string(),
    path_type: v.picklist(['common_prefix', 'object']),
    size_bytes: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('represents the size of the added/changed/deleted entry'),
      ),
    ),
    right: v.optional(
      v.pipe(DiffObjectStatSchema, v.description('ObjectStats of the right side of the diff.')),
    ),
  }),
  v.metadata({ ref: 'Diff' }),
)

export type Diff = v.InferOutput<typeof DiffSchema>

export const DiffListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(DiffSchema) }),
  v.metadata({ ref: 'DiffList' }),
)

export type DiffList = v.InferOutput<typeof DiffListSchema>

export const ResetCreationSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['object', 'common_prefix', 'reset']),
      v.description('What to reset according to path.'),
    ),
    path: v.optional(v.string()),
    force: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'ResetCreation' }),
)

export type ResetCreation = v.InferOutput<typeof ResetCreationSchema>

export const CommitOverridesSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('replace the commit message')),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('replace the metadata of the commit'),
      ),
    }),
  ),
  v.metadata({ ref: 'CommitOverrides' }),
)

export type CommitOverrides = v.InferOutput<typeof CommitOverridesSchema>

export const RevertCreationSchema = v.pipe(
  v.object({
    ref: v.pipe(v.string(), v.description('the commit to revert, given by a ref')),
    commit_overrides: v.optional(CommitOverridesSchema),
    parent_number: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
      ),
    ),
    force: v.optional(v.boolean(), false),
    allow_empty: v.pipe(
      v.optional(v.boolean(), false),
      v.description('allow empty commit (revert without changes)'),
    ),
  }),
  v.metadata({ ref: 'RevertCreation' }),
)

export type RevertCreation = v.InferOutput<typeof RevertCreationSchema>

export const CherryPickCreationSchema = v.pipe(
  v.object({
    ref: v.pipe(v.string(), v.description('the commit to cherry-pick, given by a ref')),
    parent_number: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
        ),
      ),
    ),
    commit_overrides: v.optional(CommitOverridesSchema),
    force: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'CherryPickCreation' }),
)

export type CherryPickCreation = v.InferOutput<typeof CherryPickCreationSchema>

export const CommitSchema = v.pipe(
  v.object({
    id: v.string(),
    parents: v.array(v.string()),
    committer: v.string(),
    message: v.string(),
    creation_date: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix Epoch in seconds'),
    ),
    meta_range_id: v.string(),
    metadata: v.optional(v.record(v.string(), v.string())),
    generation: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    version: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1))),
  }),
  v.metadata({ ref: 'Commit' }),
)

export type Commit = v.InferOutput<typeof CommitSchema>

export const CommitListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(CommitSchema) }),
  v.metadata({ ref: 'CommitList' }),
)

export type CommitList = v.InferOutput<typeof CommitListSchema>

export const CommitCreationSchema = v.pipe(
  v.object({
    message: v.string(),
    metadata: v.optional(v.record(v.string(), v.string())),
    date: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('set date to override creation date in the commit (Unix Epoch in seconds)'),
      ),
    ),
    allow_empty: v.pipe(
      v.optional(v.boolean(), false),
      v.description('sets whether a commit can contain no changes'),
    ),
    force: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'CommitCreation' }),
)

export type CommitCreation = v.InferOutput<typeof CommitCreationSchema>

export const CommitRecordCreationSchema = v.pipe(
  v.object({
    commit_id: v.pipe(v.string(), v.description('id of the commit record')),
    version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
      v.description('version of the commit record'),
    ),
    committer: v.pipe(v.string(), v.description('committer of the commit record')),
    message: v.pipe(v.string(), v.description('message of the commit record')),
    metarange_id: v.pipe(v.string(), v.description('metarange_id of the commit record')),
    creation_date: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix Epoch in seconds'),
    ),
    parents: v.pipe(v.array(v.string()), v.description('parents of the commit record')),
    metadata: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('metadata of the commit record')),
    ),
    generation: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('generation of the commit record'),
    ),
    force: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'CommitRecordCreation' }),
)

export type CommitRecordCreation = v.InferOutput<typeof CommitRecordCreationSchema>

export const MergeSchema = v.pipe(
  v.object({
    message: v.optional(v.string()),
    metadata: v.optional(v.record(v.string(), v.string())),
    strategy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
        ),
      ),
    ),
    force: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allow merge into a read-only branch or into a branch with the same content'),
    ),
    allow_empty: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allow merge when the branches have the same content'),
    ),
    squash_merge: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
      ),
    ),
  }),
  v.metadata({ ref: 'Merge' }),
)

export type Merge = v.InferOutput<typeof MergeSchema>

export const BranchCreationSchema = v.pipe(
  v.object({
    name: v.string(),
    source: v.string(),
    force: v.optional(v.boolean(), false),
    hidden: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
      ),
    ),
  }),
  v.metadata({ ref: 'BranchCreation' }),
)

export type BranchCreation = v.InferOutput<typeof BranchCreationSchema>

export const TagCreationSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('ID of tag to create')),
      ref: v.pipe(v.string(), v.description('the commit to tag')),
      force: v.optional(v.boolean(), false),
    }),
    v.description('Make tag ID point at this REF.'),
  ),
  v.metadata({ ref: 'TagCreation' }),
)

export type TagCreation = v.InferOutput<typeof TagCreationSchema>

export const TaskInfoSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description('ID of the task')) }),
  v.metadata({ ref: 'TaskInfo' }),
)

export type TaskInfo = v.InferOutput<typeof TaskInfoSchema>

export const RefsDumpSchema = v.pipe(
  v.object({
    commits_meta_range_id: v.string(),
    tags_meta_range_id: v.string(),
    branches_meta_range_id: v.string(),
  }),
  v.metadata({ ref: 'RefsDump' }),
)

export type RefsDump = v.InferOutput<typeof RefsDumpSchema>

export const RepositoryDumpStatusSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('ID of the task')),
    done: v.boolean(),
    update_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    error: v.optional(v.string()),
    refs: v.optional(RefsDumpSchema),
  }),
  v.metadata({ ref: 'RepositoryDumpStatus' }),
)

export type RepositoryDumpStatus = v.InferOutput<typeof RepositoryDumpStatusSchema>

export const RepositoryRestoreStatusSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('ID of the task')),
    done: v.boolean(),
    update_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    error: v.optional(v.string()),
  }),
  v.metadata({ ref: 'RepositoryRestoreStatus' }),
)

export type RepositoryRestoreStatus = v.InferOutput<typeof RepositoryRestoreStatusSchema>

export const RefsRestoreSchema = v.pipe(
  v.object({
    commits_meta_range_id: v.string(),
    tags_meta_range_id: v.string(),
    branches_meta_range_id: v.string(),
    force: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'RefsRestore' }),
)

export type RefsRestore = v.InferOutput<typeof RefsRestoreSchema>

export const StorageURISchema = v.pipe(
  v.pipe(
    v.object({ location: v.string() }),
    v.description('URI to a path in a storage provider (e.g. "s3://bucket1/path/to/object")'),
  ),
  v.metadata({ ref: 'StorageURI' }),
)

export type StorageURI = v.InferOutput<typeof StorageURISchema>

export const ErrorSchema = v.pipe(
  v.object({ message: v.pipe(v.string(), v.description('short message explaining the error')) }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ObjectErrorSchema = v.pipe(
  v.object({
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code associated for operation on path'),
    ),
    message: v.pipe(v.string(), v.description('short message explaining status_code')),
    path: v.optional(v.pipe(v.string(), v.description('affected path'))),
  }),
  v.metadata({ ref: 'ObjectError' }),
)

export type ObjectError = v.InferOutput<typeof ObjectErrorSchema>

export const ObjectErrorListSchema = v.pipe(
  v.object({ errors: v.array(ObjectErrorSchema) }),
  v.metadata({ ref: 'ObjectErrorList' }),
)

export type ObjectErrorList = v.InferOutput<typeof ObjectErrorListSchema>

export const UserSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('A unique identifier for the user. Cannot be edited.')),
    creation_date: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix Epoch in seconds'),
    ),
    friendly_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A shorter name for the user than the id. Unlike id it does not identify the user (it\nmight not be unique). Used in some places in the UI.\n',
        ),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the user. If API authentication is enabled, this field is mandatory and will be invited to login.\nIf API authentication is disabled, this field will be ignored. All current APIAuthenticators require the email to be \nlowercase and unique, although custom authenticators may not enforce this.\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const CurrentUserSchema = v.pipe(
  v.object({ user: UserSchema }),
  v.metadata({ ref: 'CurrentUser' }),
)

export type CurrentUser = v.InferOutput<typeof CurrentUserSchema>

export const UserCreationSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description('a unique identifier for the user.')) }),
  v.metadata({ ref: 'UserCreation' }),
)

export type UserCreation = v.InferOutput<typeof UserCreationSchema>

export const LoginConfigSchema = v.pipe(
  v.partial(
    v.object({
      login_failed_message: v.pipe(
        v.string(),
        v.description(
          'Message to display to users who fail to login; a full sentence that is rendered\nin HTML and may contain a link to a secondary login method\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'LoginConfig' }),
)

export type LoginConfig = v.InferOutput<typeof LoginConfigSchema>

export const SetupStateSchema = v.pipe(
  v.partial(
    v.object({
      state: v.picklist(['initialized', 'not_initialized']),
      comm_prefs_missing: v.pipe(v.boolean(), v.description('true if the comm prefs are missing.')),
      login_config: LoginConfigSchema,
    }),
  ),
  v.metadata({ ref: 'SetupState' }),
)

export type SetupState = v.InferOutput<typeof SetupStateSchema>

export const AccessKeyCredentialsSchema = v.pipe(
  v.object({
    access_key_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('access key ID to set for user for use in integration testing.'),
      v.metadata({ examples: ['AKIAIOSFODNN7EXAMPLE'] }),
    ),
    secret_access_key: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('secret access key to set for user for use in integration testing.'),
      v.metadata({ examples: ['wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY'] }),
    ),
  }),
  v.metadata({ ref: 'AccessKeyCredentials' }),
)

export type AccessKeyCredentials = v.InferOutput<typeof AccessKeyCredentialsSchema>

export const SetupSchema = v.pipe(
  v.object({
    username: v.pipe(v.string(), v.description('an identifier for the user (e.g. jane.doe)')),
    key: v.optional(AccessKeyCredentialsSchema),
    firstName: v.optional(v.pipe(v.string(), v.description('the provided first name'))),
    lastName: v.optional(v.pipe(v.string(), v.description('the provided last name'))),
    email: v.optional(v.pipe(v.string(), v.description('the provided email'))),
    companyName: v.optional(v.pipe(v.string(), v.description('the provided company name'))),
    country: v.optional(v.pipe(v.string(), v.description('the provided country'))),
    featureUpdates: v.optional(
      v.pipe(v.boolean(), v.description('user preference to receive feature updates')),
    ),
    securityUpdates: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Deprecated: no longer used'),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'Setup' }),
)

export type Setup = v.InferOutput<typeof SetupSchema>

export const CommPrefsInputSchema = v.pipe(
  v.object({
    firstName: v.optional(v.pipe(v.string(), v.description('the provided first name'))),
    lastName: v.optional(v.pipe(v.string(), v.description('the provided last name'))),
    email: v.optional(v.pipe(v.string(), v.description('the provided email'))),
    companyName: v.optional(v.pipe(v.string(), v.description('the provided company name'))),
    country: v.optional(v.pipe(v.string(), v.description('the provided country'))),
    featureUpdates: v.pipe(
      v.boolean(),
      v.description('user preference to receive feature updates'),
    ),
    securityUpdates: v.pipe(
      v.boolean(),
      v.description('Deprecated: no longer used'),
      v.metadata({ deprecated: true }),
    ),
  }),
  v.metadata({ ref: 'CommPrefsInput' }),
)

export type CommPrefsInput = v.InferOutput<typeof CommPrefsInputSchema>

export const CredentialsSchema = v.pipe(
  v.object({
    access_key_id: v.string(),
    creation_date: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix Epoch in seconds'),
    ),
  }),
  v.metadata({ ref: 'Credentials' }),
)

export type Credentials = v.InferOutput<typeof CredentialsSchema>

export const CredentialsListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(CredentialsSchema) }),
  v.metadata({ ref: 'CredentialsList' }),
)

export type CredentialsList = v.InferOutput<typeof CredentialsListSchema>

export const CredentialsWithSecretSchema = v.pipe(
  v.object({
    access_key_id: v.string(),
    secret_access_key: v.string(),
    creation_date: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix Epoch in seconds'),
    ),
  }),
  v.metadata({ ref: 'CredentialsWithSecret' }),
)

export type CredentialsWithSecret = v.InferOutput<typeof CredentialsWithSecretSchema>

export const GroupSchema = v.pipe(
  v.object({
    id: v.string(),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    creation_date: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix Epoch in seconds'),
    ),
  }),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(GroupSchema) }),
  v.metadata({ ref: 'GroupList' }),
)

export type GroupList = v.InferOutput<typeof GroupListSchema>

export const UserListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(UserSchema) }),
  v.metadata({ ref: 'UserList' }),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const LoginInformationSchema = v.pipe(
  v.object({ access_key_id: v.string(), secret_access_key: v.string() }),
  v.metadata({ ref: 'LoginInformation' }),
)

export type LoginInformation = v.InferOutput<typeof LoginInformationSchema>

export const ExternalLoginInformationSchema = v.pipe(
  v.object({
    token_expiration_duration: v.optional(v.pipe(v.number(), v.integer())),
    identityRequest: v.object({}),
  }),
  v.metadata({ ref: 'ExternalLoginInformation' }),
)

export type ExternalLoginInformation = v.InferOutput<typeof ExternalLoginInformationSchema>

export const StsAuthRequestSchema = v.pipe(
  v.object({
    code: v.string(),
    state: v.string(),
    redirect_uri: v.string(),
    ttl_seconds: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The time-to-live for the generated token in seconds.  The default\nvalue is 3600 seconds (1 hour) maximum time allowed is 12 hours.\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'StsAuthRequest' }),
)

export type StsAuthRequest = v.InferOutput<typeof StsAuthRequestSchema>

export const AuthenticationTokenSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.string(),
      v.description('a JWT token that could be used to authenticate requests'),
    ),
    token_expiration: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix Epoch in seconds'),
      ),
    ),
  }),
  v.metadata({ ref: 'AuthenticationToken' }),
)

export type AuthenticationToken = v.InferOutput<typeof AuthenticationTokenSchema>

export const GroupCreationSchema = v.pipe(
  v.object({ id: v.string(), description: v.optional(v.string()) }),
  v.metadata({ ref: 'GroupCreation' }),
)

export type GroupCreation = v.InferOutput<typeof GroupCreationSchema>

export const PolicyConditionSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.array(v.string())),
    v.description('Condition operator (e.g., IpAddress)'),
    v.metadata({ examples: [{ IpAddress: ['192.168.0.1/32', '192.168.0.2/32'] }] }),
  ),
  v.metadata({ ref: 'PolicyCondition' }),
)

export type PolicyCondition = v.InferOutput<typeof PolicyConditionSchema>

export const StatementSchema = v.pipe(
  v.object({
    effect: v.picklist(['allow', 'deny']),
    resource: v.string(),
    action: v.pipe(v.array(v.string()), v.minLength(1)),
    condition: v.optional(
      v.pipe(
        v.record(v.string(), PolicyConditionSchema),
        v.description('Optional conditions for when this statement applies.'),
      ),
    ),
  }),
  v.metadata({ ref: 'Statement' }),
)

export type Statement = v.InferOutput<typeof StatementSchema>

export const PolicySchema = v.pipe(
  v.object({
    id: v.string(),
    creation_date: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix Epoch in seconds'),
      ),
    ),
    statement: v.pipe(v.array(StatementSchema), v.minLength(1)),
  }),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const PolicyListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(PolicySchema) }),
  v.metadata({ ref: 'PolicyList' }),
)

export type PolicyList = v.InferOutput<typeof PolicyListSchema>

export const StorageConfigSchema = v.pipe(
  v.object({
    blockstore_type: v.string(),
    blockstore_namespace_example: v.string(),
    blockstore_namespace_ValidityRegex: v.string(),
    default_namespace_prefix: v.optional(v.string()),
    pre_sign_support: v.boolean(),
    pre_sign_support_ui: v.boolean(),
    import_support: v.boolean(),
    import_validity_regex: v.string(),
    pre_sign_multipart_upload: v.optional(v.boolean()),
    blockstore_id: v.optional(v.string()),
    blockstore_description: v.optional(v.string()),
  }),
  v.metadata({ ref: 'StorageConfig' }),
)

export type StorageConfig = v.InferOutput<typeof StorageConfigSchema>

export const StorageConfigListSchema = v.pipe(
  v.array(StorageConfigSchema),
  v.metadata({ ref: 'StorageConfigList' }),
)

export type StorageConfigList = v.InferOutput<typeof StorageConfigListSchema>

export const VersionConfigSchema = v.pipe(
  v.partial(
    v.object({
      version: v.string(),
      version_context: v.string(),
      latest_version: v.string(),
      upgrade_recommended: v.boolean(),
      upgrade_url: v.string(),
    }),
  ),
  v.metadata({ ref: 'VersionConfig' }),
)

export type VersionConfig = v.InferOutput<typeof VersionConfigSchema>

export const CustomViewerSchema = v.pipe(
  v.object({
    name: v.string(),
    url: v.string(),
    extensions: v.optional(v.array(v.string())),
    content_types: v.optional(v.array(v.string())),
  }),
  v.metadata({ ref: 'CustomViewer' }),
)

export type CustomViewer = v.InferOutput<typeof CustomViewerSchema>

export const UIConfigSchema = v.pipe(
  v.partial(v.object({ custom_viewers: v.array(CustomViewerSchema) })),
  v.metadata({ ref: 'UIConfig' }),
)

export type UIConfig = v.InferOutput<typeof UIConfigSchema>

export const CapabilitiesConfigSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CapabilitiesConfig' }),
)

export type CapabilitiesConfig = v.InferOutput<typeof CapabilitiesConfigSchema>

export const ConfigSchema = v.pipe(
  v.partial(
    v.object({
      version_config: VersionConfigSchema,
      storage_config: StorageConfigSchema,
      storage_config_list: StorageConfigListSchema,
      ui_config: UIConfigSchema,
      capabilities_config: CapabilitiesConfigSchema,
    }),
  ),
  v.metadata({ ref: 'Config' }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const GarbageCollectionConfigSchema = v.pipe(
  v.partial(
    v.object({
      grace_period: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Duration in seconds. Objects created in the recent grace_period will not be collected.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GarbageCollectionConfig' }),
)

export type GarbageCollectionConfig = v.InferOutput<typeof GarbageCollectionConfigSchema>

export const ActionRunSchema = v.pipe(
  v.object({
    run_id: v.string(),
    branch: v.string(),
    start_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    event_type: v.string(),
    status: v.picklist(['failed', 'completed']),
    commit_id: v.string(),
  }),
  v.metadata({ ref: 'ActionRun' }),
)

export type ActionRun = v.InferOutput<typeof ActionRunSchema>

export const ActionRunListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(ActionRunSchema) }),
  v.metadata({ ref: 'ActionRunList' }),
)

export type ActionRunList = v.InferOutput<typeof ActionRunListSchema>

export const HookRunSchema = v.pipe(
  v.object({
    hook_run_id: v.string(),
    action: v.string(),
    hook_id: v.string(),
    start_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    status: v.picklist(['failed', 'completed']),
  }),
  v.metadata({ ref: 'HookRun' }),
)

export type HookRun = v.InferOutput<typeof HookRunSchema>

export const HookRunListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(HookRunSchema) }),
  v.metadata({ ref: 'HookRunList' }),
)

export type HookRunList = v.InferOutput<typeof HookRunListSchema>

export const StagingLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        physical_address: v.string(),
        presigned_url: v.pipe(
          v.nullable(v.string()),
          v.description(
            'if presign=true is passed in the request, this field will contain a pre-signed URL to use when uploading',
          ),
        ),
        presigned_url_expiry: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
          ),
        ),
      }),
    ),
    v.description('location for placing an object when staging it'),
  ),
  v.metadata({ ref: 'StagingLocation' }),
)

export type StagingLocation = v.InferOutput<typeof StagingLocationSchema>

export const StagingMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      staging: StagingLocationSchema,
      checksum: v.pipe(
        v.string(),
        v.description('unique identifier of object content on backing store (typically ETag)'),
      ),
      size_bytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_metadata: v.optional(v.record(v.string(), v.string())),
      content_type: v.optional(v.pipe(v.string(), v.description('Object media type'))),
      mtime: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix Epoch in seconds.  May be ignored by server.'),
        ),
      ),
      force: v.optional(v.boolean(), false),
    }),
    v.description('information about uploaded object'),
  ),
  v.metadata({ ref: 'StagingMetadata' }),
)

export type StagingMetadata = v.InferOutput<typeof StagingMetadataSchema>

export const GarbageCollectionPrepareResponseSchema = v.pipe(
  v.object({
    run_id: v.pipe(
      v.string(),
      v.description('a unique identifier generated for this GC job'),
      v.metadata({ examples: ['64eaa103-d726-4a33-bcb8-7c0b4abfe09e'] }),
    ),
    gc_commits_location: v.pipe(
      v.string(),
      v.description('location of the resulting commits csv table (partitioned by run_id)'),
      v.metadata({ examples: ['s3://my-storage-namespace/_lakefs/retention/commits'] }),
    ),
    gc_addresses_location: v.pipe(
      v.string(),
      v.description('location to use for expired addresses parquet table (partitioned by run_id)'),
      v.metadata({ examples: ['s3://my-storage-namespace/_lakefs/retention/addresses'] }),
    ),
    gc_commits_presigned_url: v.optional(
      v.pipe(v.string(), v.description('a presigned url to download the commits csv')),
    ),
  }),
  v.metadata({ ref: 'GarbageCollectionPrepareResponse' }),
)

export type GarbageCollectionPrepareResponse = v.InferOutput<
  typeof GarbageCollectionPrepareResponseSchema
>

export const PrepareGarbageCollectionCommitsStatusSchema = v.pipe(
  v.object({
    task_id: v.pipe(v.string(), v.description('the id of the task preparing the GC commits')),
    completed: v.pipe(
      v.boolean(),
      v.description('true if the task has completed (either successfully or with an error)'),
    ),
    update_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('last time the task status was updated'),
    ),
    result: v.optional(GarbageCollectionPrepareResponseSchema),
    error: v.optional(ErrorSchema),
  }),
  v.metadata({ ref: 'PrepareGarbageCollectionCommitsStatus' }),
)

export type PrepareGarbageCollectionCommitsStatus = v.InferOutput<
  typeof PrepareGarbageCollectionCommitsStatusSchema
>

export const PrepareGCUncommittedRequestSchema = v.pipe(
  v.partial(v.object({ continuation_token: v.string() })),
  v.metadata({ ref: 'PrepareGCUncommittedRequest' }),
)

export type PrepareGCUncommittedRequest = v.InferOutput<typeof PrepareGCUncommittedRequestSchema>

export const PrepareGCUncommittedResponseSchema = v.pipe(
  v.object({
    run_id: v.string(),
    gc_uncommitted_location: v.pipe(
      v.string(),
      v.description('location of uncommitted information data'),
    ),
    continuation_token: v.optional(v.string()),
  }),
  v.metadata({ ref: 'PrepareGCUncommittedResponse' }),
)

export type PrepareGCUncommittedResponse = v.InferOutput<typeof PrepareGCUncommittedResponseSchema>

export const GarbageCollectionRuleSchema = v.pipe(
  v.object({ branch_id: v.string(), retention_days: v.pipe(v.number(), v.integer()) }),
  v.metadata({ ref: 'GarbageCollectionRule' }),
)

export type GarbageCollectionRule = v.InferOutput<typeof GarbageCollectionRuleSchema>

export const GarbageCollectionRulesSchema = v.pipe(
  v.object({
    default_retention_days: v.pipe(v.number(), v.integer()),
    branches: v.array(GarbageCollectionRuleSchema),
  }),
  v.metadata({ ref: 'GarbageCollectionRules' }),
)

export type GarbageCollectionRules = v.InferOutput<typeof GarbageCollectionRulesSchema>

export const BranchProtectionRuleSchema = v.pipe(
  v.object({
    pattern: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('fnmatch pattern for the branch name, supporting * and ? wildcards'),
      v.metadata({ examples: ['stable_*'] }),
    ),
  }),
  v.metadata({ ref: 'BranchProtectionRule' }),
)

export type BranchProtectionRule = v.InferOutput<typeof BranchProtectionRuleSchema>

export const ImportLocationSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['common_prefix', 'object']),
      v.description("Path type, can either be 'common_prefix' or 'object'"),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        "A source location to a 'common_prefix' or to a single object. Must match the lakeFS installation blockstore type.",
      ),
      v.metadata({ examples: ['s3://my-bucket/production/collections/'] }),
    ),
    destination: v.pipe(
      v.string(),
      v.description(
        "Destination for the imported objects on the branch. Must be a relative path to the branch.\nIf the type is an 'object', the destination is the exact object name under the branch.\nIf the type is a 'common_prefix', the destination is the prefix under the branch.\n",
      ),
      v.metadata({ examples: ['collections/'] }),
    ),
  }),
  v.metadata({ ref: 'ImportLocation' }),
)

export type ImportLocation = v.InferOutput<typeof ImportLocationSchema>

export const ImportCreationSchema = v.pipe(
  v.pipe(
    v.object({
      paths: v.array(ImportLocationSchema),
      commit: CommitCreationSchema,
      force: v.optional(v.boolean(), false),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ImportCreation' }),
)

export type ImportCreation = v.InferOutput<typeof ImportCreationSchema>

export const RangeMetadataSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('ID of the range.'),
      v.metadata({
        examples: ['480e19972a6fbe98ab8e81ae5efdfd1a29037587e91244e87abd4adefffdb01c'],
      }),
    ),
    min_key: v.pipe(
      v.string(),
      v.description('First key in the range.'),
      v.metadata({ examples: ['production/collections/some/file_1.parquet'] }),
    ),
    max_key: v.pipe(
      v.string(),
      v.description('Last key in the range.'),
      v.metadata({ examples: ['production/collections/some/file_8229.parquet'] }),
    ),
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of records in the range.'),
    ),
    estimated_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Estimated size of the range in bytes'),
    ),
  }),
  v.metadata({ ref: 'RangeMetadata' }),
)

export type RangeMetadata = v.InferOutput<typeof RangeMetadataSchema>

export const ImportStatusSchema = v.pipe(
  v.object({
    completed: v.boolean(),
    update_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ingested_objects: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of objects processed so far'),
      ),
    ),
    metarange_id: v.optional(v.string()),
    commit: v.optional(CommitSchema),
    error: v.optional(ErrorSchema),
  }),
  v.metadata({ ref: 'ImportStatus' }),
)

export type ImportStatus = v.InferOutput<typeof ImportStatusSchema>

export const ImportCreationResponseSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description('The id of the import process')) }),
  v.metadata({ ref: 'ImportCreationResponse' }),
)

export type ImportCreationResponse = v.InferOutput<typeof ImportCreationResponseSchema>

export const TaskCreationSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description('The id of the new task')) }),
  v.metadata({ ref: 'TaskCreation' }),
)

export type TaskCreation = v.InferOutput<typeof TaskCreationSchema>

export const MetaRangeCreationSchema = v.pipe(
  v.object({ ranges: v.pipe(v.array(RangeMetadataSchema), v.minLength(1)) }),
  v.metadata({ ref: 'MetaRangeCreation' }),
)

export type MetaRangeCreation = v.InferOutput<typeof MetaRangeCreationSchema>

export const MetaRangeCreationResponseSchema = v.pipe(
  v.partial(v.object({ id: v.pipe(v.string(), v.description('The id of the created metarange')) })),
  v.metadata({ ref: 'MetaRangeCreationResponse' }),
)

export type MetaRangeCreationResponse = v.InferOutput<typeof MetaRangeCreationResponseSchema>

export const UpdateTokenSchema = v.pipe(
  v.object({ staging_token: v.string() }),
  v.metadata({ ref: 'UpdateToken' }),
)

export type UpdateToken = v.InferOutput<typeof UpdateTokenSchema>

export const StatsEventSchema = v.pipe(
  v.object({
    class: v.pipe(
      v.string(),
      v.description(
        'stats event class (e.g. "s3_gateway", "openapi_request", "experimental-feature", "ui-event")',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'stats event name (e.g. "put_object", "create_repository", "<experimental-feature-name>")',
      ),
    ),
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('number of events of the class and name'),
    ),
  }),
  v.metadata({ ref: 'StatsEvent' }),
)

export type StatsEvent = v.InferOutput<typeof StatsEventSchema>

export const StatsEventsListSchema = v.pipe(
  v.object({ events: v.array(StatsEventSchema) }),
  v.metadata({ ref: 'StatsEventsList' }),
)

export type StatsEventsList = v.InferOutput<typeof StatsEventsListSchema>

export const PresignMultipartUploadSchema = v.pipe(
  v.object({
    upload_id: v.string(),
    physical_address: v.string(),
    presigned_urls: v.optional(v.array(v.string())),
  }),
  v.metadata({ ref: 'PresignMultipartUpload' }),
)

export type PresignMultipartUpload = v.InferOutput<typeof PresignMultipartUploadSchema>

export const UploadPartSchema = v.pipe(
  v.object({ part_number: v.pipe(v.number(), v.integer()), etag: v.string() }),
  v.metadata({ ref: 'UploadPart' }),
)

export type UploadPart = v.InferOutput<typeof UploadPartSchema>

export const UploadPartFromSchema = v.pipe(
  v.object({
    physical_address: v.pipe(
      v.string(),
      v.description(
        'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'UploadPartFrom' }),
)

export type UploadPartFrom = v.InferOutput<typeof UploadPartFromSchema>

export const CopyPartSourceSchema = v.pipe(
  v.object({
    repository: v.string(),
    ref: v.string(),
    path: v.string(),
    range: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^bytes=((\d*-\d*,? ?)+)$/)),
        v.description('Range of bytes to copy'),
      ),
    ),
  }),
  v.metadata({ ref: 'CopyPartSource' }),
)

export type CopyPartSource = v.InferOutput<typeof CopyPartSourceSchema>

export const UploadPartCopyFromSchema = v.pipe(
  v.intersect([
    UploadPartFromSchema,
    v.object({ copy_source: v.pipe(CopyPartSourceSchema, v.description('Source of copy')) }),
  ]),
  v.metadata({ ref: 'UploadPartCopyFrom' }),
)

export type UploadPartCopyFrom = v.InferOutput<typeof UploadPartCopyFromSchema>

export const UploadToSchema = v.pipe(
  v.object({ presigned_url: v.string() }),
  v.metadata({ ref: 'UploadTo' }),
)

export type UploadTo = v.InferOutput<typeof UploadToSchema>

export const CompletePresignMultipartUploadSchema = v.pipe(
  v.object({
    physical_address: v.string(),
    parts: v.pipe(
      v.array(UploadPartSchema),
      v.description('List of uploaded parts, should be ordered by ascending part number'),
    ),
    user_metadata: v.optional(v.record(v.string(), v.string())),
    content_type: v.optional(v.pipe(v.string(), v.description('Object media type'))),
  }),
  v.metadata({ ref: 'CompletePresignMultipartUpload' }),
)

export type CompletePresignMultipartUpload = v.InferOutput<
  typeof CompletePresignMultipartUploadSchema
>

export const AbortPresignMultipartUploadSchema = v.pipe(
  v.object({ physical_address: v.string() }),
  v.metadata({ ref: 'AbortPresignMultipartUpload' }),
)

export type AbortPresignMultipartUpload = v.InferOutput<typeof AbortPresignMultipartUploadSchema>

export const UsageReportSchema = v.pipe(
  v.object({
    year: v.pipe(v.number(), v.integer()),
    month: v.pipe(v.number(), v.integer()),
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'UsageReport' }),
)

export type UsageReport = v.InferOutput<typeof UsageReportSchema>

export const InstallationUsageReportSchema = v.pipe(
  v.object({ installation_id: v.string(), reports: v.array(UsageReportSchema) }),
  v.metadata({ ref: 'InstallationUsageReport' }),
)

export type InstallationUsageReport = v.InferOutput<typeof InstallationUsageReportSchema>

export const ExternalPrincipalSettingsSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.string()),
    v.description('Additional settings to be consumed by the remote authenticator'),
  ),
  v.metadata({ ref: 'ExternalPrincipalSettings' }),
)

export type ExternalPrincipalSettings = v.InferOutput<typeof ExternalPrincipalSettingsSchema>

export const ExternalPrincipalSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'A unique identifier for the external principal i.e aws:sts::123:assumed-role/role-name',
      ),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('lakeFS user ID to associate with an external principal.\n'),
    ),
    settings: v.optional(v.object({})),
  }),
  v.metadata({ ref: 'ExternalPrincipal' }),
)

export type ExternalPrincipal = v.InferOutput<typeof ExternalPrincipalSchema>

export const ExternalPrincipalListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(ExternalPrincipalSchema) }),
  v.metadata({ ref: 'ExternalPrincipalList' }),
)

export type ExternalPrincipalList = v.InferOutput<typeof ExternalPrincipalListSchema>

export const ExternalPrincipalCreationSchema = v.pipe(
  v.partial(v.object({ settings: v.object({}) })),
  v.metadata({ ref: 'ExternalPrincipalCreation' }),
)

export type ExternalPrincipalCreation = v.InferOutput<typeof ExternalPrincipalCreationSchema>

export const PullRequestBasicSchema = v.pipe(
  v.partial(
    v.object({
      status: v.picklist(['open', 'closed', 'merged']),
      title: v.string(),
      description: v.pipe(v.string(), v.description('Absent when listing pull requests.')),
    }),
  ),
  v.metadata({ ref: 'PullRequestBasic' }),
)

export type PullRequestBasic = v.InferOutput<typeof PullRequestBasicSchema>

export const PullRequestSchema = v.pipe(
  v.intersect([
    PullRequestBasicSchema,
    v.any(),
    v.object({
      id: v.string(),
      creation_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      author: v.string(),
      source_branch: v.string(),
      destination_branch: v.string(),
      merged_commit_id: v.optional(
        v.pipe(v.string(), v.description('the commit id of merged PRs')),
      ),
      closed_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'PullRequest' }),
)

export type PullRequest = v.InferOutput<typeof PullRequestSchema>

export const PullRequestsListSchema = v.pipe(
  v.object({ pagination: PaginationSchema, results: v.array(PullRequestSchema) }),
  v.metadata({ ref: 'PullRequestsList' }),
)

export type PullRequestsList = v.InferOutput<typeof PullRequestsListSchema>

export const PullRequestCreationSchema = v.pipe(
  v.object({
    title: v.string(),
    description: v.optional(v.string()),
    source_branch: v.string(),
    destination_branch: v.string(),
  }),
  v.metadata({ ref: 'PullRequestCreation' }),
)

export type PullRequestCreation = v.InferOutput<typeof PullRequestCreationSchema>

export const PullRequestCreationResponseSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description('ID of the pull request')) }),
  v.metadata({ ref: 'PullRequestCreationResponse' }),
)

export type PullRequestCreationResponse = v.InferOutput<typeof PullRequestCreationResponseSchema>

export const PaginationPrefixParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === '' ? undefined : input)),
    v.string(),
  ),
)
export const PaginationAfterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === '' ? undefined : input)),
    v.string(),
  ),
)
export const PaginationAmountParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-1),
        v.maxValue(1000),
      ),
      '100',
    ),
    v.metadata({ default: 100 }),
  ),
)
export const PaginationDelimiterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === '' ? undefined : input)),
    v.string(),
  ),
)
export const SearchStringParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === '' ? undefined : input)),
    v.string(),
  ),
)
export const IfNoneMatchParamsSchema = resolver(v.string())
export const IfMatchParamsSchema = resolver(v.string())
export const NoTombstoneParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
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
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const ServerErrorResponse = {
  description: 'Internal Server Error',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const NotFoundResponse = {
  description: 'Resource Not Found',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const ConflictResponse = {
  description: 'Resource Conflicts With Target',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const PreconditionFailedResponse = {
  description: 'Precondition Failed',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const BadRequestResponse = {
  description: 'Bad Request',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const ValidationErrorResponse = {
  description: 'Validation Error',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const NotImplementedResponse = {
  description: 'Not Implemented',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
