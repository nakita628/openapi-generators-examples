import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PaginationSchema = v.object({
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
})

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const RepositorySchema = v.object({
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
})

export type Repository = v.InferOutput<typeof RepositorySchema>

export const RepositoryMetadataSchema = v.record(v.string(), v.string())

export type RepositoryMetadata = v.InferOutput<typeof RepositoryMetadataSchema>

export const RepositoryMetadataSetSchema = v.object({ metadata: v.record(v.string(), v.string()) })

export type RepositoryMetadataSet = v.InferOutput<typeof RepositoryMetadataSetSchema>

export const RepositoryMetadataKeysSchema = v.object({
  keys: v.array(v.pipe(v.string(), v.description('metadata key'))),
})

export type RepositoryMetadataKeys = v.InferOutput<typeof RepositoryMetadataKeysSchema>

export const RepositoryListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(RepositorySchema),
})

export type RepositoryList = v.InferOutput<typeof RepositoryListSchema>

export const FindMergeBaseResultSchema = v.object({
  source_commit_id: v.pipe(v.string(), v.description('The commit ID of the merge source')),
  destination_commit_id: v.pipe(
    v.string(),
    v.description('The commit ID of the merge destination'),
  ),
  base_commit_id: v.pipe(v.string(), v.description('The commit ID of the merge base')),
})

export type FindMergeBaseResult = v.InferOutput<typeof FindMergeBaseResultSchema>

export const MergeResultSchema = v.object({ reference: v.string() })

export type MergeResult = v.InferOutput<typeof MergeResultSchema>

export const RepositoryCreationSchema = v.object({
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
})

export type RepositoryCreation = v.InferOutput<typeof RepositoryCreationSchema>

export const PathListSchema = v.object({
  paths: v.array(v.pipe(v.string(), v.description('Object path'))),
})

export type PathList = v.InferOutput<typeof PathListSchema>

export const ObjectUserMetadataSchema = v.record(v.string(), v.string())

export type ObjectUserMetadata = v.InferOutput<typeof ObjectUserMetadataSchema>

export const DiffObjectStatSchema = v.object({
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
})

export type DiffObjectStat = v.InferOutput<typeof DiffObjectStatSchema>

export const ObjectStatsSchema = v.object({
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
})

export type ObjectStats = v.InferOutput<typeof ObjectStatsSchema>

export const ObjectStatsListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(ObjectStatsSchema),
})

export type ObjectStatsList = v.InferOutput<typeof ObjectStatsListSchema>

export const UpdateObjectUserMetadataSchema = v.object({
  set: v.pipe(ObjectUserMetadataSchema, v.description('Set this object user metadata')),
})

export type UpdateObjectUserMetadata = v.InferOutput<typeof UpdateObjectUserMetadataSchema>

export const ObjectCopyCreationSchema = v.object({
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
})

export type ObjectCopyCreation = v.InferOutput<typeof ObjectCopyCreationSchema>

export const ObjectStageCreationSchema = v.object({
  physical_address: v.string(),
  checksum: v.string(),
  size_bytes: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type ObjectStageCreation = v.InferOutput<typeof ObjectStageCreationSchema>

export const UnderlyingObjectPropertiesSchema = v.partial(
  v.object({ storage_class: v.nullable(v.string()) }),
)

export type UnderlyingObjectProperties = v.InferOutput<typeof UnderlyingObjectPropertiesSchema>

export const RefSchema = v.object({ id: v.string(), commit_id: v.string() })

export type Ref = v.InferOutput<typeof RefSchema>

export const RefListSchema = v.object({ pagination: PaginationSchema, results: v.array(RefSchema) })

export type RefList = v.InferOutput<typeof RefListSchema>

export const DiffSchema = v.object({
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
})

export type Diff = v.InferOutput<typeof DiffSchema>

export const DiffListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(DiffSchema),
})

export type DiffList = v.InferOutput<typeof DiffListSchema>

export const ResetCreationSchema = v.object({
  type: v.pipe(
    v.picklist(['object', 'common_prefix', 'reset']),
    v.description('What to reset according to path.'),
  ),
  path: v.optional(v.string()),
  force: v.optional(v.boolean(), false),
})

export type ResetCreation = v.InferOutput<typeof ResetCreationSchema>

export const CommitOverridesSchema = v.partial(
  v.object({
    message: v.pipe(v.string(), v.description('replace the commit message')),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description('replace the metadata of the commit'),
    ),
  }),
)

export type CommitOverrides = v.InferOutput<typeof CommitOverridesSchema>

export const RevertCreationSchema = v.object({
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
})

export type RevertCreation = v.InferOutput<typeof RevertCreationSchema>

export const CherryPickCreationSchema = v.object({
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
})

export type CherryPickCreation = v.InferOutput<typeof CherryPickCreationSchema>

export const CommitSchema = v.object({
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
})

export type Commit = v.InferOutput<typeof CommitSchema>

export const CommitListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(CommitSchema),
})

export type CommitList = v.InferOutput<typeof CommitListSchema>

export const CommitCreationSchema = v.object({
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
})

export type CommitCreation = v.InferOutput<typeof CommitCreationSchema>

export const CommitRecordCreationSchema = v.object({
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
})

export type CommitRecordCreation = v.InferOutput<typeof CommitRecordCreationSchema>

export const MergeSchema = v.object({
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
})

export type Merge = v.InferOutput<typeof MergeSchema>

export const BranchCreationSchema = v.object({
  name: v.string(),
  source: v.string(),
  force: v.optional(v.boolean(), false),
  hidden: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
    ),
  ),
})

export type BranchCreation = v.InferOutput<typeof BranchCreationSchema>

export const TagCreationSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('ID of tag to create')),
    ref: v.pipe(v.string(), v.description('the commit to tag')),
    force: v.optional(v.boolean(), false),
  }),
  v.description('Make tag ID point at this REF.'),
)

export type TagCreation = v.InferOutput<typeof TagCreationSchema>

export const TaskInfoSchema = v.object({ id: v.pipe(v.string(), v.description('ID of the task')) })

export type TaskInfo = v.InferOutput<typeof TaskInfoSchema>

export const RefsDumpSchema = v.object({
  commits_meta_range_id: v.string(),
  tags_meta_range_id: v.string(),
  branches_meta_range_id: v.string(),
})

export type RefsDump = v.InferOutput<typeof RefsDumpSchema>

export const RepositoryDumpStatusSchema = v.object({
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
})

export type RepositoryDumpStatus = v.InferOutput<typeof RepositoryDumpStatusSchema>

export const RepositoryRestoreStatusSchema = v.object({
  id: v.pipe(v.string(), v.description('ID of the task')),
  done: v.boolean(),
  update_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  error: v.optional(v.string()),
})

export type RepositoryRestoreStatus = v.InferOutput<typeof RepositoryRestoreStatusSchema>

export const RefsRestoreSchema = v.object({
  commits_meta_range_id: v.string(),
  tags_meta_range_id: v.string(),
  branches_meta_range_id: v.string(),
  force: v.optional(v.boolean(), false),
})

export type RefsRestore = v.InferOutput<typeof RefsRestoreSchema>

export const StorageURISchema = v.pipe(
  v.object({ location: v.string() }),
  v.description('URI to a path in a storage provider (e.g. "s3://bucket1/path/to/object")'),
)

export type StorageURI = v.InferOutput<typeof StorageURISchema>

export const ErrorSchema = v.object({
  message: v.pipe(v.string(), v.description('short message explaining the error')),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ObjectErrorSchema = v.object({
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP status code associated for operation on path'),
  ),
  message: v.pipe(v.string(), v.description('short message explaining status_code')),
  path: v.optional(v.pipe(v.string(), v.description('affected path'))),
})

export type ObjectError = v.InferOutput<typeof ObjectErrorSchema>

export const ObjectErrorListSchema = v.object({ errors: v.array(ObjectErrorSchema) })

export type ObjectErrorList = v.InferOutput<typeof ObjectErrorListSchema>

export const UserSchema = v.object({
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
})

export type User = v.InferOutput<typeof UserSchema>

export const CurrentUserSchema = v.object({ user: UserSchema })

export type CurrentUser = v.InferOutput<typeof CurrentUserSchema>

export const UserCreationSchema = v.object({
  id: v.pipe(v.string(), v.description('a unique identifier for the user.')),
})

export type UserCreation = v.InferOutput<typeof UserCreationSchema>

export const LoginConfigSchema = v.partial(
  v.object({
    login_failed_message: v.pipe(
      v.string(),
      v.description(
        'Message to display to users who fail to login; a full sentence that is rendered\nin HTML and may contain a link to a secondary login method\n',
      ),
    ),
  }),
)

export type LoginConfig = v.InferOutput<typeof LoginConfigSchema>

export const SetupStateSchema = v.partial(
  v.object({
    state: v.picklist(['initialized', 'not_initialized']),
    comm_prefs_missing: v.pipe(v.boolean(), v.description('true if the comm prefs are missing.')),
    login_config: LoginConfigSchema,
  }),
)

export type SetupState = v.InferOutput<typeof SetupStateSchema>

export const AccessKeyCredentialsSchema = v.object({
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
})

export type AccessKeyCredentials = v.InferOutput<typeof AccessKeyCredentialsSchema>

export const SetupSchema = v.object({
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
})

export type Setup = v.InferOutput<typeof SetupSchema>

export const CommPrefsInputSchema = v.object({
  firstName: v.optional(v.pipe(v.string(), v.description('the provided first name'))),
  lastName: v.optional(v.pipe(v.string(), v.description('the provided last name'))),
  email: v.optional(v.pipe(v.string(), v.description('the provided email'))),
  companyName: v.optional(v.pipe(v.string(), v.description('the provided company name'))),
  country: v.optional(v.pipe(v.string(), v.description('the provided country'))),
  featureUpdates: v.pipe(v.boolean(), v.description('user preference to receive feature updates')),
  securityUpdates: v.pipe(
    v.boolean(),
    v.description('Deprecated: no longer used'),
    v.metadata({ deprecated: true }),
  ),
})

export type CommPrefsInput = v.InferOutput<typeof CommPrefsInputSchema>

export const CredentialsSchema = v.object({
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
})

export type Credentials = v.InferOutput<typeof CredentialsSchema>

export const CredentialsListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(CredentialsSchema),
})

export type CredentialsList = v.InferOutput<typeof CredentialsListSchema>

export const CredentialsWithSecretSchema = v.object({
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
})

export type CredentialsWithSecret = v.InferOutput<typeof CredentialsWithSecretSchema>

export const GroupSchema = v.object({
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
})

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(GroupSchema),
})

export type GroupList = v.InferOutput<typeof GroupListSchema>

export const UserListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(UserSchema),
})

export type UserList = v.InferOutput<typeof UserListSchema>

export const LoginInformationSchema = v.object({
  access_key_id: v.string(),
  secret_access_key: v.string(),
})

export type LoginInformation = v.InferOutput<typeof LoginInformationSchema>

export const ExternalLoginInformationSchema = v.object({
  token_expiration_duration: v.optional(v.pipe(v.number(), v.integer())),
  identityRequest: v.object({}),
})

export type ExternalLoginInformation = v.InferOutput<typeof ExternalLoginInformationSchema>

export const StsAuthRequestSchema = v.object({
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
})

export type StsAuthRequest = v.InferOutput<typeof StsAuthRequestSchema>

export const AuthenticationTokenSchema = v.object({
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
})

export type AuthenticationToken = v.InferOutput<typeof AuthenticationTokenSchema>

export const GroupCreationSchema = v.object({ id: v.string(), description: v.optional(v.string()) })

export type GroupCreation = v.InferOutput<typeof GroupCreationSchema>

export const PolicyConditionSchema = v.pipe(
  v.record(v.string(), v.array(v.string())),
  v.description('Condition operator (e.g., IpAddress)'),
  v.metadata({ examples: [{ IpAddress: ['192.168.0.1/32', '192.168.0.2/32'] }] }),
)

export type PolicyCondition = v.InferOutput<typeof PolicyConditionSchema>

export const StatementSchema = v.object({
  effect: v.picklist(['allow', 'deny']),
  resource: v.string(),
  action: v.pipe(v.array(v.string()), v.minLength(1)),
  condition: v.optional(
    v.pipe(
      v.record(v.string(), PolicyConditionSchema),
      v.description('Optional conditions for when this statement applies.'),
    ),
  ),
})

export type Statement = v.InferOutput<typeof StatementSchema>

export const PolicySchema = v.object({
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
})

export type Policy = v.InferOutput<typeof PolicySchema>

export const PolicyListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(PolicySchema),
})

export type PolicyList = v.InferOutput<typeof PolicyListSchema>

export const StorageConfigSchema = v.object({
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
})

export type StorageConfig = v.InferOutput<typeof StorageConfigSchema>

export const StorageConfigListSchema = v.array(StorageConfigSchema)

export type StorageConfigList = v.InferOutput<typeof StorageConfigListSchema>

export const VersionConfigSchema = v.partial(
  v.object({
    version: v.string(),
    version_context: v.string(),
    latest_version: v.string(),
    upgrade_recommended: v.boolean(),
    upgrade_url: v.string(),
  }),
)

export type VersionConfig = v.InferOutput<typeof VersionConfigSchema>

export const CustomViewerSchema = v.object({
  name: v.string(),
  url: v.string(),
  extensions: v.optional(v.array(v.string())),
  content_types: v.optional(v.array(v.string())),
})

export type CustomViewer = v.InferOutput<typeof CustomViewerSchema>

export const UIConfigSchema = v.partial(v.object({ custom_viewers: v.array(CustomViewerSchema) }))

export type UIConfig = v.InferOutput<typeof UIConfigSchema>

export const CapabilitiesConfigSchema = v.partial(v.object({}))

export type CapabilitiesConfig = v.InferOutput<typeof CapabilitiesConfigSchema>

export const ConfigSchema = v.partial(
  v.object({
    version_config: VersionConfigSchema,
    storage_config: StorageConfigSchema,
    storage_config_list: StorageConfigListSchema,
    ui_config: UIConfigSchema,
    capabilities_config: CapabilitiesConfigSchema,
  }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const GarbageCollectionConfigSchema = v.partial(
  v.object({
    grace_period: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Duration in seconds. Objects created in the recent grace_period will not be collected.',
      ),
    ),
  }),
)

export type GarbageCollectionConfig = v.InferOutput<typeof GarbageCollectionConfigSchema>

export const ActionRunSchema = v.object({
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
})

export type ActionRun = v.InferOutput<typeof ActionRunSchema>

export const ActionRunListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(ActionRunSchema),
})

export type ActionRunList = v.InferOutput<typeof ActionRunListSchema>

export const HookRunSchema = v.object({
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
})

export type HookRun = v.InferOutput<typeof HookRunSchema>

export const HookRunListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(HookRunSchema),
})

export type HookRunList = v.InferOutput<typeof HookRunListSchema>

export const StagingLocationSchema = v.pipe(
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
)

export type StagingLocation = v.InferOutput<typeof StagingLocationSchema>

export const StagingMetadataSchema = v.pipe(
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
)

export type StagingMetadata = v.InferOutput<typeof StagingMetadataSchema>

export const GarbageCollectionPrepareResponseSchema = v.object({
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
})

export type GarbageCollectionPrepareResponse = v.InferOutput<
  typeof GarbageCollectionPrepareResponseSchema
>

export const PrepareGarbageCollectionCommitsStatusSchema = v.object({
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
})

export type PrepareGarbageCollectionCommitsStatus = v.InferOutput<
  typeof PrepareGarbageCollectionCommitsStatusSchema
>

export const PrepareGCUncommittedRequestSchema = v.partial(
  v.object({ continuation_token: v.string() }),
)

export type PrepareGCUncommittedRequest = v.InferOutput<typeof PrepareGCUncommittedRequestSchema>

export const PrepareGCUncommittedResponseSchema = v.object({
  run_id: v.string(),
  gc_uncommitted_location: v.pipe(
    v.string(),
    v.description('location of uncommitted information data'),
  ),
  continuation_token: v.optional(v.string()),
})

export type PrepareGCUncommittedResponse = v.InferOutput<typeof PrepareGCUncommittedResponseSchema>

export const GarbageCollectionRuleSchema = v.object({
  branch_id: v.string(),
  retention_days: v.pipe(v.number(), v.integer()),
})

export type GarbageCollectionRule = v.InferOutput<typeof GarbageCollectionRuleSchema>

export const GarbageCollectionRulesSchema = v.object({
  default_retention_days: v.pipe(v.number(), v.integer()),
  branches: v.array(GarbageCollectionRuleSchema),
})

export type GarbageCollectionRules = v.InferOutput<typeof GarbageCollectionRulesSchema>

export const BranchProtectionRuleSchema = v.object({
  pattern: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('fnmatch pattern for the branch name, supporting * and ? wildcards'),
    v.metadata({ examples: ['stable_*'] }),
  ),
})

export type BranchProtectionRule = v.InferOutput<typeof BranchProtectionRuleSchema>

export const ImportLocationSchema = v.object({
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
})

export type ImportLocation = v.InferOutput<typeof ImportLocationSchema>

export const ImportCreationSchema = v.pipe(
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
)

export type ImportCreation = v.InferOutput<typeof ImportCreationSchema>

export const RangeMetadataSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('ID of the range.'),
    v.metadata({ examples: ['480e19972a6fbe98ab8e81ae5efdfd1a29037587e91244e87abd4adefffdb01c'] }),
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
  count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of records in the range.')),
  estimated_size: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Estimated size of the range in bytes'),
  ),
})

export type RangeMetadata = v.InferOutput<typeof RangeMetadataSchema>

export const ImportStatusSchema = v.object({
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
})

export type ImportStatus = v.InferOutput<typeof ImportStatusSchema>

export const ImportCreationResponseSchema = v.object({
  id: v.pipe(v.string(), v.description('The id of the import process')),
})

export type ImportCreationResponse = v.InferOutput<typeof ImportCreationResponseSchema>

export const TaskCreationSchema = v.object({
  id: v.pipe(v.string(), v.description('The id of the new task')),
})

export type TaskCreation = v.InferOutput<typeof TaskCreationSchema>

export const MetaRangeCreationSchema = v.object({
  ranges: v.pipe(v.array(RangeMetadataSchema), v.minLength(1)),
})

export type MetaRangeCreation = v.InferOutput<typeof MetaRangeCreationSchema>

export const MetaRangeCreationResponseSchema = v.partial(
  v.object({ id: v.pipe(v.string(), v.description('The id of the created metarange')) }),
)

export type MetaRangeCreationResponse = v.InferOutput<typeof MetaRangeCreationResponseSchema>

export const UpdateTokenSchema = v.object({ staging_token: v.string() })

export type UpdateToken = v.InferOutput<typeof UpdateTokenSchema>

export const StatsEventSchema = v.object({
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
})

export type StatsEvent = v.InferOutput<typeof StatsEventSchema>

export const StatsEventsListSchema = v.object({ events: v.array(StatsEventSchema) })

export type StatsEventsList = v.InferOutput<typeof StatsEventsListSchema>

export const PresignMultipartUploadSchema = v.object({
  upload_id: v.string(),
  physical_address: v.string(),
  presigned_urls: v.optional(v.array(v.string())),
})

export type PresignMultipartUpload = v.InferOutput<typeof PresignMultipartUploadSchema>

export const UploadPartSchema = v.object({
  part_number: v.pipe(v.number(), v.integer()),
  etag: v.string(),
})

export type UploadPart = v.InferOutput<typeof UploadPartSchema>

export const UploadPartFromSchema = v.object({
  physical_address: v.pipe(
    v.string(),
    v.description(
      'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
    ),
  ),
})

export type UploadPartFrom = v.InferOutput<typeof UploadPartFromSchema>

export const CopyPartSourceSchema = v.object({
  repository: v.string(),
  ref: v.string(),
  path: v.string(),
  range: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^bytes=((\d*-\d*,? ?)+)$/)),
      v.description('Range of bytes to copy'),
    ),
  ),
})

export type CopyPartSource = v.InferOutput<typeof CopyPartSourceSchema>

export const UploadPartCopyFromSchema = v.intersect([
  UploadPartFromSchema,
  v.object({ copy_source: v.pipe(CopyPartSourceSchema, v.description('Source of copy')) }),
])

export type UploadPartCopyFrom = v.InferOutput<typeof UploadPartCopyFromSchema>

export const UploadToSchema = v.object({ presigned_url: v.string() })

export type UploadTo = v.InferOutput<typeof UploadToSchema>

export const CompletePresignMultipartUploadSchema = v.object({
  physical_address: v.string(),
  parts: v.pipe(
    v.array(UploadPartSchema),
    v.description('List of uploaded parts, should be ordered by ascending part number'),
  ),
  user_metadata: v.optional(v.record(v.string(), v.string())),
  content_type: v.optional(v.pipe(v.string(), v.description('Object media type'))),
})

export type CompletePresignMultipartUpload = v.InferOutput<
  typeof CompletePresignMultipartUploadSchema
>

export const AbortPresignMultipartUploadSchema = v.object({ physical_address: v.string() })

export type AbortPresignMultipartUpload = v.InferOutput<typeof AbortPresignMultipartUploadSchema>

export const UsageReportSchema = v.object({
  year: v.pipe(v.number(), v.integer()),
  month: v.pipe(v.number(), v.integer()),
  count: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type UsageReport = v.InferOutput<typeof UsageReportSchema>

export const InstallationUsageReportSchema = v.object({
  installation_id: v.string(),
  reports: v.array(UsageReportSchema),
})

export type InstallationUsageReport = v.InferOutput<typeof InstallationUsageReportSchema>

export const ExternalPrincipalSettingsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description('Additional settings to be consumed by the remote authenticator'),
)

export type ExternalPrincipalSettings = v.InferOutput<typeof ExternalPrincipalSettingsSchema>

export const ExternalPrincipalSchema = v.object({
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
})

export type ExternalPrincipal = v.InferOutput<typeof ExternalPrincipalSchema>

export const ExternalPrincipalListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(ExternalPrincipalSchema),
})

export type ExternalPrincipalList = v.InferOutput<typeof ExternalPrincipalListSchema>

export const ExternalPrincipalCreationSchema = v.partial(v.object({ settings: v.object({}) }))

export type ExternalPrincipalCreation = v.InferOutput<typeof ExternalPrincipalCreationSchema>

export const PullRequestBasicSchema = v.partial(
  v.object({
    status: v.picklist(['open', 'closed', 'merged']),
    title: v.string(),
    description: v.pipe(v.string(), v.description('Absent when listing pull requests.')),
  }),
)

export type PullRequestBasic = v.InferOutput<typeof PullRequestBasicSchema>

export const PullRequestSchema = v.intersect([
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
    merged_commit_id: v.optional(v.pipe(v.string(), v.description('the commit id of merged PRs'))),
    closed_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
])

export type PullRequest = v.InferOutput<typeof PullRequestSchema>

export const PullRequestsListSchema = v.object({
  pagination: PaginationSchema,
  results: v.array(PullRequestSchema),
})

export type PullRequestsList = v.InferOutput<typeof PullRequestsListSchema>

export const PullRequestCreationSchema = v.object({
  title: v.string(),
  description: v.optional(v.string()),
  source_branch: v.string(),
  destination_branch: v.string(),
})

export type PullRequestCreation = v.InferOutput<typeof PullRequestCreationSchema>

export const PullRequestCreationResponseSchema = v.object({
  id: v.pipe(v.string(), v.description('ID of the pull request')),
})

export type PullRequestCreationResponse = v.InferOutput<typeof PullRequestCreationResponseSchema>

export const PaginationPrefixParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.string(),
)
export const PaginationAfterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.string(),
)
export const PaginationAmountParamsSchema = v.pipe(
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
)
export const PaginationDelimiterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.string(),
)
export const SearchStringParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.string(),
)
export const IfNoneMatchParamsSchema = v.string()
export const IfMatchParamsSchema = v.string()
export const NoTombstoneParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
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

export const postSetupCommPrefsHandler = defineHandler({ json: CommPrefsInputSchema })

export const getSetupLakefsHandler = defineHandler({ response: SetupStateSchema })

export const postSetupLakefsHandler = defineHandler({
  json: SetupSchema,
  response: CredentialsWithSecretSchema,
})

export const getUserHandler = defineHandler({ response: CurrentUserSchema })

export const postAuthLoginHandler = defineHandler({
  json: LoginInformationSchema,
  response: AuthenticationTokenSchema,
})

export const postAuthExternalPrincipalLoginHandler = defineHandler({
  json: ExternalLoginInformationSchema,
  response: AuthenticationTokenSchema,
})

export const getAuthUsersHandler = defineHandler({
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
  }),
  response: UserListSchema,
})

export const postAuthUsersHandler = defineHandler({
  json: UserCreationSchema,
  response: UserSchema,
})

export const getAuthUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: UserSchema,
})

export const deleteAuthUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const getAuthGroupsHandler = defineHandler({
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
  }),
  response: GroupListSchema,
})

export const postAuthGroupsHandler = defineHandler({
  json: GroupCreationSchema,
  response: GroupSchema,
})

export const getAuthGroupsGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  response: GroupSchema,
})

export const deleteAuthGroupsGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
})

export const getAuthPoliciesHandler = defineHandler({
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
  }),
  response: PolicyListSchema,
})

export const postAuthPoliciesHandler = defineHandler({ json: PolicySchema, response: PolicySchema })

export const getAuthPoliciesPolicyIdHandler = defineHandler({
  param: v.object({ policyId: v.string() }),
  response: PolicySchema,
})

export const putAuthPoliciesPolicyIdHandler = defineHandler({
  param: v.object({ policyId: v.string() }),
  json: PolicySchema,
  response: PolicySchema,
})

export const deleteAuthPoliciesPolicyIdHandler = defineHandler({
  param: v.object({ policyId: v.string() }),
})

export const getAuthGroupsGroupIdMembersHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
  }),
  response: UserListSchema,
})

export const putAuthGroupsGroupIdMembersUserIdHandler = defineHandler({
  param: v.object({ groupId: v.string(), userId: v.string() }),
})

export const deleteAuthGroupsGroupIdMembersUserIdHandler = defineHandler({
  param: v.object({ groupId: v.string(), userId: v.string() }),
})

export const getAuthUsersUserIdCredentialsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
  }),
  response: CredentialsListSchema,
})

export const postAuthUsersUserIdCredentialsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: CredentialsWithSecretSchema,
})

export const getAuthUsersUserIdCredentialsAccessKeyIdHandler = defineHandler({
  param: v.object({ userId: v.string(), accessKeyId: v.string() }),
  response: CredentialsSchema,
})

export const deleteAuthUsersUserIdCredentialsAccessKeyIdHandler = defineHandler({
  param: v.object({ userId: v.string(), accessKeyId: v.string() }),
})

export const getAuthUsersUserIdGroupsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
  }),
  response: GroupListSchema,
})

export const getAuthUsersUserIdPoliciesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
    effective: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: PolicyListSchema,
})

export const putAuthUsersUserIdPoliciesPolicyIdHandler = defineHandler({
  param: v.object({ userId: v.string(), policyId: v.string() }),
})

export const deleteAuthUsersUserIdPoliciesPolicyIdHandler = defineHandler({
  param: v.object({ userId: v.string(), policyId: v.string() }),
})

export const postAuthUsersUserIdExternalPrincipalsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({ principalId: v.string() }),
  json: ExternalPrincipalCreationSchema,
})

export const deleteAuthUsersUserIdExternalPrincipalsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({ principalId: v.string() }),
})

export const getAuthUsersUserIdExternalPrincipalsLsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
  }),
  response: ExternalPrincipalListSchema,
})

export const getAuthExternalPrincipalsHandler = defineHandler({
  query: v.object({ principalId: v.string() }),
  response: ExternalPrincipalSchema,
})

export const getAuthGroupsGroupIdPoliciesHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
  }),
  response: PolicyListSchema,
})

export const putAuthGroupsGroupIdPoliciesPolicyIdHandler = defineHandler({
  param: v.object({ groupId: v.string(), policyId: v.string() }),
})

export const deleteAuthGroupsGroupIdPoliciesPolicyIdHandler = defineHandler({
  param: v.object({ groupId: v.string(), policyId: v.string() }),
})

export const postStsLoginHandler = defineHandler({
  json: StsAuthRequestSchema,
  response: AuthenticationTokenSchema,
})

export const getRepositoriesHandler = defineHandler({
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
    search: v.optional(v.string()),
  }),
  response: RepositoryListSchema,
})

export const postRepositoriesHandler = defineHandler({
  query: v.object({
    bare: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: RepositoryCreationSchema,
  response: RepositorySchema,
})

export const getRepositoriesRepositoryHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  response: RepositorySchema,
})

export const deleteRepositoriesRepositoryHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  query: v.object({
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getRepositoriesRepositoryMetadataHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  response: RepositoryMetadataSchema,
})

export const postRepositoriesRepositoryMetadataHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: RepositoryMetadataSetSchema,
})

export const deleteRepositoriesRepositoryMetadataHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: RepositoryMetadataKeysSchema,
})

export const getRepositoriesRepositorySettingsGcRulesHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  response: GarbageCollectionRulesSchema,
})

export const putRepositoriesRepositorySettingsGcRulesHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: GarbageCollectionRulesSchema,
})

export const deleteRepositoriesRepositorySettingsGcRulesHandler = defineHandler({
  param: v.object({ repository: v.string() }),
})

export const getRepositoriesRepositorySettingsBranchProtectionHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  response: v.array(BranchProtectionRuleSchema),
})

export const putRepositoriesRepositorySettingsBranchProtectionHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
  json: v.array(BranchProtectionRuleSchema),
})

export const putRepositoriesRepositoryRefsDumpHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  response: RefsDumpSchema,
})

export const putRepositoriesRepositoryRefsRestoreHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: RefsRestoreSchema,
})

export const getRepositoriesRepositoryDumpHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  query: v.object({ task_id: v.string() }),
  response: RepositoryDumpStatusSchema,
})

export const postRepositoriesRepositoryDumpHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  response: TaskInfoSchema,
})

export const getRepositoriesRepositoryRestoreHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  query: v.object({ task_id: v.string() }),
  response: RepositoryRestoreStatusSchema,
})

export const postRepositoriesRepositoryRestoreHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: RefsRestoreSchema,
  response: TaskInfoSchema,
})

export const getRepositoriesRepositoryTagsHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
  }),
  response: RefListSchema,
})

export const postRepositoriesRepositoryTagsHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: TagCreationSchema,
  response: RefSchema,
})

export const getRepositoriesRepositoryTagsTagHandler = defineHandler({
  param: v.object({ repository: v.string(), tag: v.string() }),
  response: RefSchema,
})

export const deleteRepositoriesRepositoryTagsTagHandler = defineHandler({
  param: v.object({ repository: v.string(), tag: v.string() }),
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getRepositoriesRepositoryBranchesHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
    show_hidden: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('When set - list all branches including hidden branches. *EXPERIMENTAL*'),
    ),
  }),
  response: RefListSchema,
})

export const postRepositoriesRepositoryBranchesHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: BranchCreationSchema,
})

export const getRepositoriesRepositoryRefsRefCommitsHandler = defineHandler({
  param: v.object({ repository: v.string(), ref: v.string() }),
  query: v.object({
    after: v.optional(v.string()),
    amount: v.pipe(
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
    objects: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    prefixes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    first_parent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    stop_at: v.optional(v.string()),
  }),
  response: CommitListSchema,
})

export const postRepositoriesRepositoryBranchesBranchCommitsHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.partial(v.object({ source_metarange: v.string() })),
  json: CommitCreationSchema,
  response: CommitSchema,
})

export const postRepositoriesRepositoryCommitsHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: CommitRecordCreationSchema,
})

export const getRepositoriesRepositoryBranchesBranchHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  response: RefSchema,
})

export const putRepositoriesRepositoryBranchesBranchHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  json: ResetCreationSchema,
})

export const deleteRepositoriesRepositoryBranchesBranchHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const putRepositoriesRepositoryBranchesBranchHardResetHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({
    ref: v.string(),
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postRepositoriesRepositoryBranchesBranchRevertHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  json: RevertCreationSchema,
})

export const postRepositoriesRepositoryBranchesBranchCherryPickHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  json: CherryPickCreationSchema,
  response: CommitSchema,
})

export const getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchHandler = defineHandler({
  param: v.object({ repository: v.string(), sourceRef: v.string(), destinationBranch: v.string() }),
  response: FindMergeBaseResultSchema,
})

export const postRepositoriesRepositoryRefsSourceRefMergeDestinationBranchHandler = defineHandler({
  param: v.object({ repository: v.string(), sourceRef: v.string(), destinationBranch: v.string() }),
  json: MergeSchema,
  response: MergeResultSchema,
})

export const getRepositoriesRepositoryBranchesBranchDiffHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({
    after: v.optional(v.string()),
    amount: v.pipe(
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
    prefix: v.optional(v.string()),
    delimiter: v.optional(v.string()),
  }),
  response: DiffListSchema,
})

export const getRepositoriesRepositoryRefsLeftRefDiffRightRefHandler = defineHandler({
  param: v.object({ repository: v.string(), leftRef: v.string(), rightRef: v.string() }),
  query: v.object({
    after: v.optional(v.string()),
    amount: v.pipe(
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
    prefix: v.optional(v.string()),
    delimiter: v.optional(v.string()),
    type: v.optional(v.picklist(['two_dot', 'three_dot']), 'three_dot'),
    include_right_stats: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DiffListSchema,
})

export const getRepositoriesRepositoryCommitsCommitIdHandler = defineHandler({
  param: v.object({ repository: v.string(), commitId: v.string() }),
  response: CommitSchema,
})

export const getRepositoriesRepositoryRefsRefObjectsHandler = defineHandler({
  param: v.object({ repository: v.string(), ref: v.string() }),
  query: v.object({
    path: v.string(),
    presign: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      range: v.pipe(v.string(), v.regex(/^bytes=((\d*-\d*,? ?)+)$/)),
      'if-none-match': v.string(),
    }),
  ),
})

export const headRepositoriesRepositoryRefsRefObjectsHandler = defineHandler({
  param: v.object({ repository: v.string(), ref: v.string() }),
  query: v.object({ path: v.string() }),
  header: v.partial(v.object({ range: v.pipe(v.string(), v.regex(/^bytes=((\d*-\d*,? ?)+)$/)) })),
})

export const postRepositoriesRepositoryBranchesBranchStagingPmpuHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({
    path: v.string(),
    parts: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: PresignMultipartUploadSchema,
})

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string(), uploadId: v.string() }),
  query: v.object({ path: v.string() }),
  json: CompletePresignMultipartUploadSchema,
  response: ObjectStatsSchema,
})

export const deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string(), uploadId: v.string() }),
  query: v.object({ path: v.string() }),
  json: AbortPresignMultipartUploadSchema,
})

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberHandler =
  defineHandler({
    param: v.object({
      repository: v.string(),
      branch: v.string(),
      uploadId: v.string(),
      partNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(10000),
      ),
    }),
    query: v.object({ path: v.string() }),
    json: UploadPartFromSchema,
    response: UploadToSchema,
  })

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyHandler =
  defineHandler({
    param: v.object({
      repository: v.string(),
      branch: v.string(),
      uploadId: v.string(),
      partNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(10000),
      ),
    }),
    query: v.object({ path: v.string() }),
    json: UploadPartCopyFromSchema,
  })

export const getRepositoriesRepositoryBranchesBranchStagingBackingHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({
    path: v.string(),
    presign: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: StagingLocationSchema,
})

export const putRepositoriesRepositoryBranchesBranchStagingBackingHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({ path: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string(), 'if-match': v.string() })),
  json: StagingMetadataSchema,
  response: ObjectStatsSchema,
})

export const getRepositoriesRepositoryBranchesBranchImportHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({ id: v.string() }),
  response: ImportStatusSchema,
})

export const postRepositoriesRepositoryBranchesBranchImportHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  json: ImportCreationSchema,
  response: ImportCreationResponseSchema,
})

export const deleteRepositoriesRepositoryBranchesBranchImportHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({ id: v.string() }),
})

export const getRepositoriesRepositoryBranchesBranchObjectsStageAllowedHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({ path: v.string() }),
})

export const putRepositoriesRepositoryBranchesBranchObjectsHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({ path: v.string() }),
  json: ObjectStageCreationSchema,
  response: ObjectStatsSchema,
})

export const postRepositoriesRepositoryBranchesBranchObjectsHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({
    path: v.string(),
    storageClass: v.optional(v.string()),
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string(), 'if-match': v.string() })),
  form: v.partial(
    v.object({
      content: v.pipe(
        v.file(),
        v.description('Only a single file per upload which must be named "content".'),
      ),
    }),
  ),
  response: ObjectStatsSchema,
})

export const deleteRepositoriesRepositoryBranchesBranchObjectsHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({
    path: v.string(),
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    no_tombstone: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postRepositoriesRepositoryBranchesBranchObjectsDeleteHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    no_tombstone: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: PathListSchema,
  response: ObjectErrorListSchema,
})

export const postRepositoriesRepositoryBranchesBranchObjectsCopyHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({ dest_path: v.string() }),
  json: ObjectCopyCreationSchema,
  response: ObjectStatsSchema,
})

export const getRepositoriesRepositoryRefsRefObjectsStatHandler = defineHandler({
  param: v.object({ repository: v.string(), ref: v.string() }),
  query: v.object({
    path: v.string(),
    user_metadata: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    presign: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ObjectStatsSchema,
})

export const putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.object({ path: v.string() }),
  json: UpdateObjectUserMetadataSchema,
})

export const getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesHandler = defineHandler({
  param: v.object({ repository: v.string(), ref: v.string() }),
  query: v.object({ path: v.string() }),
  response: UnderlyingObjectPropertiesSchema,
})

export const getRepositoriesRepositoryRefsRefObjectsLsHandler = defineHandler({
  param: v.object({ repository: v.string(), ref: v.string() }),
  query: v.object({
    user_metadata: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    presign: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    after: v.optional(v.string()),
    amount: v.pipe(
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
    delimiter: v.optional(v.string()),
    prefix: v.optional(v.string()),
  }),
  response: ObjectStatsListSchema,
})

export const postRepositoriesRepositoryRefsBranchSymlinkHandler = defineHandler({
  param: v.object({ repository: v.string(), branch: v.string() }),
  query: v.partial(v.object({ location: v.string() })),
  response: StorageURISchema,
})

export const getRepositoriesRepositoryActionsRunsHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  query: v.object({
    after: v.optional(v.string()),
    amount: v.pipe(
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
    branch: v.optional(v.string()),
    commit: v.optional(v.string()),
  }),
  response: ActionRunListSchema,
})

export const getRepositoriesRepositoryActionsRunsRunIdHandler = defineHandler({
  param: v.object({ repository: v.string(), run_id: v.string() }),
  response: ActionRunSchema,
})

export const getRepositoriesRepositoryActionsRunsRunIdHooksHandler = defineHandler({
  param: v.object({ repository: v.string(), run_id: v.string() }),
  query: v.object({
    after: v.optional(v.string()),
    amount: v.pipe(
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
  }),
  response: HookRunListSchema,
})

export const getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputHandler = defineHandler({
  param: v.object({ repository: v.string(), run_id: v.string(), hook_run_id: v.string() }),
})

export const getRepositoriesRepositoryMetadataObjectTypeObjectIdHandler = defineHandler({
  param: v.object({
    repository: v.string(),
    object_id: v.string(),
    type: v.picklist(['range', 'meta_range']),
  }),
  query: v.partial(
    v.object({
      presign: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getRepositoriesRepositoryMetadataMetaRangeMetaRangeHandler = defineHandler({
  param: v.object({ repository: v.string(), meta_range: v.string() }),
  response: StorageURISchema,
})

export const getRepositoriesRepositoryMetadataRangeRangeHandler = defineHandler({
  param: v.object({ repository: v.string(), range: v.string() }),
  response: StorageURISchema,
})

export const getRepositoriesRepositoryGcRulesSetAllowedHandler = defineHandler({
  param: v.object({ repository: v.string() }),
})

export const getRepositoriesRepositoryGcRulesHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  response: GarbageCollectionRulesSchema,
})

export const postRepositoriesRepositoryGcRulesHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: GarbageCollectionRulesSchema,
})

export const deleteRepositoriesRepositoryGcRulesHandler = defineHandler({
  param: v.object({ repository: v.string() }),
})

export const postRepositoriesRepositoryGcPrepareCommitsHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  response: GarbageCollectionPrepareResponseSchema,
})

export const postRepositoriesRepositoryGcPrepareCommitsAsyncHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  response: TaskCreationSchema,
})

export const getRepositoriesRepositoryGcPrepareCommitsStatusHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  query: v.object({ id: v.string() }),
  response: PrepareGarbageCollectionCommitsStatusSchema,
})

export const postRepositoriesRepositoryGcPrepareUncommitedHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: PrepareGCUncommittedRequestSchema,
  response: PrepareGCUncommittedResponseSchema,
})

export const getRepositoriesRepositoryBranchProtectionSetAllowedHandler = defineHandler({
  param: v.object({ repository: v.string() }),
})

export const getRepositoriesRepositoryBranchProtectionHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  response: v.array(BranchProtectionRuleSchema),
})

export const postRepositoriesRepositoryBranchProtectionHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: BranchProtectionRuleSchema,
})

export const deleteRepositoriesRepositoryBranchProtectionHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: v.object({ pattern: v.string() }),
})

export const getRepositoriesRepositoryPullsHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  query: v.object({
    prefix: v.optional(v.string()),
    after: v.optional(v.string()),
    amount: v.pipe(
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
    status: v.pipe(
      v.optional(v.picklist(['open', 'closed', 'all']), 'all'),
      v.description('filter pull requests by status'),
    ),
  }),
  response: PullRequestsListSchema,
})

export const postRepositoriesRepositoryPullsHandler = defineHandler({
  param: v.object({ repository: v.string() }),
  json: PullRequestCreationSchema,
  response: PullRequestCreationResponseSchema,
})

export const getRepositoriesRepositoryPullsPullRequestHandler = defineHandler({
  param: v.object({ repository: v.string(), pull_request: v.string() }),
  response: PullRequestSchema,
})

export const patchRepositoriesRepositoryPullsPullRequestHandler = defineHandler({
  param: v.object({ repository: v.string(), pull_request: v.string() }),
  json: PullRequestBasicSchema,
})

export const putRepositoriesRepositoryPullsPullRequestMergeHandler = defineHandler({
  param: v.object({ repository: v.string(), pull_request: v.string() }),
  response: MergeResultSchema,
})

export const getHealthcheckHandler = defineHandler({})

export const getConfigHandler = defineHandler({ response: ConfigSchema })

export const getConfigVersionHandler = defineHandler({ response: VersionConfigSchema })

export const getConfigStorageHandler = defineHandler({ response: StorageConfigSchema })

export const getConfigGarbageCollectionHandler = defineHandler({
  response: GarbageCollectionConfigSchema,
})

export const postStatisticsHandler = defineHandler({ json: StatsEventsListSchema })

export const getUsageReportSummaryHandler = defineHandler({
  response: InstallationUsageReportSchema,
})
