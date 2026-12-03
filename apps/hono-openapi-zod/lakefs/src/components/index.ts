import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const PaginationSchema = z
  .object({
    has_more: z.boolean().meta({ description: 'Next page is available' }),
    next_offset: z.string().meta({ description: 'Token used to retrieve the next page' }),
    results: z.int().min(0).meta({ description: 'Number of values found in the results' }),
    max_per_page: z.int().min(0).meta({ description: 'Maximal number of entries per page' }),
  })
  .meta({ ref: 'Pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const RepositorySchema = z
  .object({
    id: z.string(),
    creation_date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' }),
    default_branch: z.string(),
    storage_id: z
      .string()
      .meta({ description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*' })
      .exactOptional(),
    storage_namespace: z
      .string()
      .meta({
        description:
          'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
      }),
    read_only: z
      .boolean()
      .meta({
        description:
          'Whether the repository is a read-only repository- not relevant for bare repositories',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Repository' })

export type Repository = z.infer<typeof RepositorySchema>

export const RepositoryMetadataSchema = z
  .record(z.string(), z.string())
  .meta({ ref: 'RepositoryMetadata' })

export type RepositoryMetadata = z.infer<typeof RepositoryMetadataSchema>

export const RepositoryMetadataSetSchema = z
  .object({ metadata: z.record(z.string(), z.string()) })
  .meta({ ref: 'RepositoryMetadataSet' })

export type RepositoryMetadataSet = z.infer<typeof RepositoryMetadataSetSchema>

export const RepositoryMetadataKeysSchema = z
  .object({ keys: z.array(z.string().meta({ description: 'metadata key' })) })
  .meta({ ref: 'RepositoryMetadataKeys' })

export type RepositoryMetadataKeys = z.infer<typeof RepositoryMetadataKeysSchema>

export const RepositoryListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(RepositorySchema) })
  .meta({ ref: 'RepositoryList' })

export type RepositoryList = z.infer<typeof RepositoryListSchema>

export const FindMergeBaseResultSchema = z
  .object({
    source_commit_id: z.string().meta({ description: 'The commit ID of the merge source' }),
    destination_commit_id: z
      .string()
      .meta({ description: 'The commit ID of the merge destination' }),
    base_commit_id: z.string().meta({ description: 'The commit ID of the merge base' }),
  })
  .meta({ ref: 'FindMergeBaseResult' })

export type FindMergeBaseResult = z.infer<typeof FindMergeBaseResultSchema>

export const MergeResultSchema = z.object({ reference: z.string() }).meta({ ref: 'MergeResult' })

export type MergeResult = z.infer<typeof MergeResultSchema>

export const RepositoryCreationSchema = z
  .object({
    name: z.string().regex(/^[a-z0-9][a-z0-9-]{2,62}$/),
    storage_id: z
      .string()
      .meta({ description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*' })
      .exactOptional(),
    storage_namespace: z
      .string()
      .regex(/^(s3|gs|https?|mem|local|transient):\/\/.*$/)
      .meta({
        description:
          'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
        examples: ['s3://example-bucket/'],
      }),
    default_branch: z
      .string()
      .meta({ examples: ['main'] })
      .exactOptional(),
    sample_data: z
      .boolean()
      .default(false)
      .meta({ examples: [true] })
      .exactOptional(),
    read_only: z
      .boolean()
      .default(false)
      .meta({ examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'RepositoryCreation' })

export type RepositoryCreation = z.infer<typeof RepositoryCreationSchema>

export const PathListSchema = z
  .object({ paths: z.array(z.string().meta({ description: 'Object path' })) })
  .meta({ ref: 'PathList' })

export type PathList = z.infer<typeof PathListSchema>

export const ObjectUserMetadataSchema = z
  .record(z.string(), z.string())
  .meta({ ref: 'ObjectUserMetadata' })

export type ObjectUserMetadata = z.infer<typeof ObjectUserMetadataSchema>

export const DiffObjectStatSchema = z
  .object({
    checksum: z.string(),
    mtime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' }),
    content_type: z.string().meta({ description: 'Object media type' }),
    metadata: ObjectUserMetadataSchema.exactOptional(),
  })
  .meta({ ref: 'DiffObjectStat' })

export type DiffObjectStat = z.infer<typeof DiffObjectStatSchema>

export const ObjectStatsSchema = z
  .object({
    path: z.string(),
    path_type: z.enum(['common_prefix', 'object']),
    physical_address: z
      .string()
      .meta({
        description:
          'The location of the object on the underlying object store.\nFormatted as a native URI with the object store type as scheme ("s3://...", "gs://...", etc.)\nOr, in the case of presign=true, will be an HTTP URL to be consumed via regular HTTP GET\n',
      }),
    physical_address_expiry: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
      })
      .exactOptional(),
    checksum: z.string(),
    size_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of bytes in the object.  lakeFS always populates this\nfield when returning ObjectStats.  This field is optional _for\nthe client_ to supply, for instance on upload.\n',
      })
      .exactOptional(),
    mtime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' }),
    metadata: ObjectUserMetadataSchema.exactOptional(),
    content_type: z.string().meta({ description: 'Object media type' }).exactOptional(),
  })
  .meta({ ref: 'ObjectStats' })

export type ObjectStats = z.infer<typeof ObjectStatsSchema>

export const ObjectStatsListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(ObjectStatsSchema) })
  .meta({ ref: 'ObjectStatsList' })

export type ObjectStatsList = z.infer<typeof ObjectStatsListSchema>

export const UpdateObjectUserMetadataSchema = z
  .object({ set: ObjectUserMetadataSchema.meta({ description: 'Set this object user metadata' }) })
  .meta({ ref: 'UpdateObjectUserMetadata' })

export type UpdateObjectUserMetadata = z.infer<typeof UpdateObjectUserMetadataSchema>

export const ObjectCopyCreationSchema = z
  .object({
    src_path: z.string().meta({ description: 'path of the copied object relative to the ref' }),
    src_ref: z
      .string()
      .meta({ description: 'a reference, if empty uses the provided branch as ref' })
      .exactOptional(),
    force: z.boolean().default(false).exactOptional(),
    shallow: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ObjectCopyCreation' })

export type ObjectCopyCreation = z.infer<typeof ObjectCopyCreationSchema>

export const ObjectStageCreationSchema = z
  .object({
    physical_address: z.string(),
    checksum: z.string(),
    size_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    mtime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' })
      .exactOptional(),
    metadata: ObjectUserMetadataSchema.exactOptional(),
    content_type: z.string().meta({ description: 'Object media type' }).exactOptional(),
    force: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'ObjectStageCreation' })

export type ObjectStageCreation = z.infer<typeof ObjectStageCreationSchema>

export const UnderlyingObjectPropertiesSchema = z
  .object({ storage_class: z.string().nullable().exactOptional() })
  .meta({ ref: 'UnderlyingObjectProperties' })

export type UnderlyingObjectProperties = z.infer<typeof UnderlyingObjectPropertiesSchema>

export const RefSchema = z.object({ id: z.string(), commit_id: z.string() }).meta({ ref: 'Ref' })

export type Ref = z.infer<typeof RefSchema>

export const RefListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(RefSchema) })
  .meta({ ref: 'RefList' })

export type RefList = z.infer<typeof RefListSchema>

export const DiffSchema = z
  .object({
    type: z.enum(['added', 'removed', 'changed', 'conflict', 'prefix_changed']),
    path: z.string(),
    path_type: z.enum(['common_prefix', 'object']),
    size_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'represents the size of the added/changed/deleted entry' })
      .exactOptional(),
    right: DiffObjectStatSchema.meta({
      description: 'ObjectStats of the right side of the diff.',
    }).exactOptional(),
  })
  .meta({ ref: 'Diff' })

export type Diff = z.infer<typeof DiffSchema>

export const DiffListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(DiffSchema) })
  .meta({ ref: 'DiffList' })

export type DiffList = z.infer<typeof DiffListSchema>

export const ResetCreationSchema = z
  .object({
    type: z
      .enum(['object', 'common_prefix', 'reset'])
      .meta({ description: 'What to reset according to path.' }),
    path: z.string().exactOptional(),
    force: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'ResetCreation' })

export type ResetCreation = z.infer<typeof ResetCreationSchema>

export const CommitOverridesSchema = z
  .object({
    message: z.string().meta({ description: 'replace the commit message' }).exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'replace the metadata of the commit' })
      .exactOptional(),
  })
  .meta({ ref: 'CommitOverrides' })

export type CommitOverrides = z.infer<typeof CommitOverridesSchema>

export const RevertCreationSchema = z
  .object({
    ref: z.string().meta({ description: 'the commit to revert, given by a ref' }),
    commit_overrides: CommitOverridesSchema.exactOptional(),
    parent_number: z
      .int()
      .meta({
        description:
          'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
      }),
    force: z.boolean().default(false).exactOptional(),
    allow_empty: z
      .boolean()
      .default(false)
      .meta({ description: 'allow empty commit (revert without changes)' })
      .exactOptional(),
  })
  .meta({ ref: 'RevertCreation' })

export type RevertCreation = z.infer<typeof RevertCreationSchema>

export const CherryPickCreationSchema = z
  .object({
    ref: z.string().meta({ description: 'the commit to cherry-pick, given by a ref' }),
    parent_number: z
      .int()
      .meta({
        description:
          'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
      })
      .exactOptional(),
    commit_overrides: CommitOverridesSchema.exactOptional(),
    force: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'CherryPickCreation' })

export type CherryPickCreation = z.infer<typeof CherryPickCreationSchema>

export const CommitSchema = z
  .object({
    id: z.string(),
    parents: z.array(z.string()),
    committer: z.string(),
    message: z.string(),
    creation_date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' }),
    meta_range_id: z.string(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    generation: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    version: z.int().min(0).max(1).exactOptional(),
  })
  .meta({ ref: 'Commit' })

export type Commit = z.infer<typeof CommitSchema>

export const CommitListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(CommitSchema) })
  .meta({ ref: 'CommitList' })

export type CommitList = z.infer<typeof CommitListSchema>

export const CommitCreationSchema = z
  .object({
    message: z.string(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'set date to override creation date in the commit (Unix Epoch in seconds)',
      })
      .exactOptional(),
    allow_empty: z
      .boolean()
      .default(false)
      .meta({ description: 'sets whether a commit can contain no changes' })
      .exactOptional(),
    force: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'CommitCreation' })

export type CommitCreation = z.infer<typeof CommitCreationSchema>

export const CommitRecordCreationSchema = z
  .object({
    commit_id: z.string().meta({ description: 'id of the commit record' }),
    version: z.int().min(0).max(1).meta({ description: 'version of the commit record' }),
    committer: z.string().meta({ description: 'committer of the commit record' }),
    message: z.string().meta({ description: 'message of the commit record' }),
    metarange_id: z.string().meta({ description: 'metarange_id of the commit record' }),
    creation_date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' }),
    parents: z.array(z.string()).meta({ description: 'parents of the commit record' }),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'metadata of the commit record' })
      .exactOptional(),
    generation: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'generation of the commit record' }),
    force: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'CommitRecordCreation' })

export type CommitRecordCreation = z.infer<typeof CommitRecordCreationSchema>

export const MergeSchema = z
  .object({
    message: z.string().exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    strategy: z
      .string()
      .meta({
        description:
          "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
      })
      .exactOptional(),
    force: z
      .boolean()
      .default(false)
      .meta({
        description: 'Allow merge into a read-only branch or into a branch with the same content',
      })
      .exactOptional(),
    allow_empty: z
      .boolean()
      .default(false)
      .meta({ description: 'Allow merge when the branches have the same content' })
      .exactOptional(),
    squash_merge: z
      .boolean()
      .default(false)
      .meta({
        description:
          "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
      })
      .exactOptional(),
  })
  .meta({ ref: 'Merge' })

export type Merge = z.infer<typeof MergeSchema>

export const BranchCreationSchema = z
  .object({
    name: z.string(),
    source: z.string(),
    force: z.boolean().default(false).exactOptional(),
    hidden: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BranchCreation' })

export type BranchCreation = z.infer<typeof BranchCreationSchema>

export const TagCreationSchema = z
  .object({
    id: z.string().meta({ description: 'ID of tag to create' }),
    ref: z.string().meta({ description: 'the commit to tag' }),
    force: z.boolean().default(false).exactOptional(),
  })
  .meta({ description: 'Make tag ID point at this REF.' })
  .meta({ ref: 'TagCreation' })

export type TagCreation = z.infer<typeof TagCreationSchema>

export const TaskInfoSchema = z
  .object({ id: z.string().meta({ description: 'ID of the task' }) })
  .meta({ ref: 'TaskInfo' })

export type TaskInfo = z.infer<typeof TaskInfoSchema>

export const RefsDumpSchema = z
  .object({
    commits_meta_range_id: z.string(),
    tags_meta_range_id: z.string(),
    branches_meta_range_id: z.string(),
  })
  .meta({ ref: 'RefsDump' })

export type RefsDump = z.infer<typeof RefsDumpSchema>

export const RepositoryDumpStatusSchema = z
  .object({
    id: z.string().meta({ description: 'ID of the task' }),
    done: z.boolean(),
    update_time: z.iso.datetime({ offset: true }),
    error: z.string().exactOptional(),
    refs: RefsDumpSchema.exactOptional(),
  })
  .meta({ ref: 'RepositoryDumpStatus' })

export type RepositoryDumpStatus = z.infer<typeof RepositoryDumpStatusSchema>

export const RepositoryRestoreStatusSchema = z
  .object({
    id: z.string().meta({ description: 'ID of the task' }),
    done: z.boolean(),
    update_time: z.iso.datetime({ offset: true }),
    error: z.string().exactOptional(),
  })
  .meta({ ref: 'RepositoryRestoreStatus' })

export type RepositoryRestoreStatus = z.infer<typeof RepositoryRestoreStatusSchema>

export const RefsRestoreSchema = z
  .object({
    commits_meta_range_id: z.string(),
    tags_meta_range_id: z.string(),
    branches_meta_range_id: z.string(),
    force: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'RefsRestore' })

export type RefsRestore = z.infer<typeof RefsRestoreSchema>

export const StorageURISchema = z
  .object({ location: z.string() })
  .meta({ description: 'URI to a path in a storage provider (e.g. "s3://bucket1/path/to/object")' })
  .meta({ ref: 'StorageURI' })

export type StorageURI = z.infer<typeof StorageURISchema>

export const ErrorSchema = z
  .object({ message: z.string().meta({ description: 'short message explaining the error' }) })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ObjectErrorSchema = z
  .object({
    status_code: z.int().meta({ description: 'HTTP status code associated for operation on path' }),
    message: z.string().meta({ description: 'short message explaining status_code' }),
    path: z.string().meta({ description: 'affected path' }).exactOptional(),
  })
  .meta({ ref: 'ObjectError' })

export type ObjectError = z.infer<typeof ObjectErrorSchema>

export const ObjectErrorListSchema = z
  .object({ errors: z.array(ObjectErrorSchema) })
  .meta({ ref: 'ObjectErrorList' })

export type ObjectErrorList = z.infer<typeof ObjectErrorListSchema>

export const UserSchema = z
  .object({
    id: z.string().meta({ description: 'A unique identifier for the user. Cannot be edited.' }),
    creation_date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' }),
    friendly_name: z
      .string()
      .meta({
        description:
          'A shorter name for the user than the id. Unlike id it does not identify the user (it\nmight not be unique). Used in some places in the UI.\n',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The email address of the user. If API authentication is enabled, this field is mandatory and will be invited to login.\nIf API authentication is disabled, this field will be ignored. All current APIAuthenticators require the email to be \nlowercase and unique, although custom authenticators may not enforce this.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const CurrentUserSchema = z.object({ user: UserSchema }).meta({ ref: 'CurrentUser' })

export type CurrentUser = z.infer<typeof CurrentUserSchema>

export const UserCreationSchema = z
  .object({ id: z.string().meta({ description: 'a unique identifier for the user.' }) })
  .meta({ ref: 'UserCreation' })

export type UserCreation = z.infer<typeof UserCreationSchema>

export const LoginConfigSchema = z
  .object({
    login_failed_message: z
      .string()
      .meta({
        description:
          'Message to display to users who fail to login; a full sentence that is rendered\nin HTML and may contain a link to a secondary login method\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'LoginConfig' })

export type LoginConfig = z.infer<typeof LoginConfigSchema>

export const SetupStateSchema = z
  .object({
    state: z.enum(['initialized', 'not_initialized']).exactOptional(),
    comm_prefs_missing: z
      .boolean()
      .meta({ description: 'true if the comm prefs are missing.' })
      .exactOptional(),
    login_config: LoginConfigSchema.exactOptional(),
  })
  .meta({ ref: 'SetupState' })

export type SetupState = z.infer<typeof SetupStateSchema>

export const AccessKeyCredentialsSchema = z
  .object({
    access_key_id: z
      .string()
      .min(1)
      .meta({
        description: 'access key ID to set for user for use in integration testing.',
        examples: ['AKIAIOSFODNN7EXAMPLE'],
      }),
    secret_access_key: z
      .string()
      .min(1)
      .meta({
        description: 'secret access key to set for user for use in integration testing.',
        examples: ['wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY'],
      }),
  })
  .meta({ ref: 'AccessKeyCredentials' })

export type AccessKeyCredentials = z.infer<typeof AccessKeyCredentialsSchema>

export const SetupSchema = z
  .object({
    username: z.string().meta({ description: 'an identifier for the user (e.g. jane.doe)' }),
    key: AccessKeyCredentialsSchema.exactOptional(),
    firstName: z.string().meta({ description: 'the provided first name' }).exactOptional(),
    lastName: z.string().meta({ description: 'the provided last name' }).exactOptional(),
    email: z.string().meta({ description: 'the provided email' }).exactOptional(),
    companyName: z.string().meta({ description: 'the provided company name' }).exactOptional(),
    country: z.string().meta({ description: 'the provided country' }).exactOptional(),
    featureUpdates: z
      .boolean()
      .meta({ description: 'user preference to receive feature updates' })
      .exactOptional(),
    securityUpdates: z
      .boolean()
      .meta({ description: 'Deprecated: no longer used', deprecated: true })
      .exactOptional(),
  })
  .meta({ ref: 'Setup' })

export type Setup = z.infer<typeof SetupSchema>

export const CommPrefsInputSchema = z
  .object({
    firstName: z.string().meta({ description: 'the provided first name' }).exactOptional(),
    lastName: z.string().meta({ description: 'the provided last name' }).exactOptional(),
    email: z.string().meta({ description: 'the provided email' }).exactOptional(),
    companyName: z.string().meta({ description: 'the provided company name' }).exactOptional(),
    country: z.string().meta({ description: 'the provided country' }).exactOptional(),
    featureUpdates: z.boolean().meta({ description: 'user preference to receive feature updates' }),
    securityUpdates: z
      .boolean()
      .meta({ description: 'Deprecated: no longer used', deprecated: true }),
  })
  .meta({ ref: 'CommPrefsInput' })

export type CommPrefsInput = z.infer<typeof CommPrefsInputSchema>

export const CredentialsSchema = z
  .object({
    access_key_id: z.string(),
    creation_date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' }),
  })
  .meta({ ref: 'Credentials' })

export type Credentials = z.infer<typeof CredentialsSchema>

export const CredentialsListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(CredentialsSchema) })
  .meta({ ref: 'CredentialsList' })

export type CredentialsList = z.infer<typeof CredentialsListSchema>

export const CredentialsWithSecretSchema = z
  .object({
    access_key_id: z.string(),
    secret_access_key: z.string(),
    creation_date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' }),
  })
  .meta({ ref: 'CredentialsWithSecret' })

export type CredentialsWithSecret = z.infer<typeof CredentialsWithSecretSchema>

export const GroupSchema = z
  .object({
    id: z.string(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    creation_date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' }),
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const GroupListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(GroupSchema) })
  .meta({ ref: 'GroupList' })

export type GroupList = z.infer<typeof GroupListSchema>

export const UserListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(UserSchema) })
  .meta({ ref: 'UserList' })

export type UserList = z.infer<typeof UserListSchema>

export const LoginInformationSchema = z
  .object({ access_key_id: z.string(), secret_access_key: z.string() })
  .meta({ ref: 'LoginInformation' })

export type LoginInformation = z.infer<typeof LoginInformationSchema>

export const ExternalLoginInformationSchema = z
  .object({ token_expiration_duration: z.int().exactOptional(), identityRequest: z.object({}) })
  .meta({ ref: 'ExternalLoginInformation' })

export type ExternalLoginInformation = z.infer<typeof ExternalLoginInformationSchema>

export const StsAuthRequestSchema = z
  .object({
    code: z.string(),
    state: z.string(),
    redirect_uri: z.string(),
    ttl_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The time-to-live for the generated token in seconds.  The default\nvalue is 3600 seconds (1 hour) maximum time allowed is 12 hours.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'StsAuthRequest' })

export type StsAuthRequest = z.infer<typeof StsAuthRequestSchema>

export const AuthenticationTokenSchema = z
  .object({
    token: z
      .string()
      .meta({ description: 'a JWT token that could be used to authenticate requests' }),
    token_expiration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' })
      .exactOptional(),
  })
  .meta({ ref: 'AuthenticationToken' })

export type AuthenticationToken = z.infer<typeof AuthenticationTokenSchema>

export const GroupCreationSchema = z
  .object({ id: z.string(), description: z.string().exactOptional() })
  .meta({ ref: 'GroupCreation' })

export type GroupCreation = z.infer<typeof GroupCreationSchema>

export const PolicyConditionSchema = z
  .record(z.string(), z.array(z.string()))
  .meta({
    description: 'Condition operator (e.g., IpAddress)',
    examples: [{ IpAddress: ['192.168.0.1/32', '192.168.0.2/32'] }],
  })
  .meta({ ref: 'PolicyCondition' })

export type PolicyCondition = z.infer<typeof PolicyConditionSchema>

export const StatementSchema = z
  .object({
    effect: z.enum(['allow', 'deny']),
    resource: z.string(),
    action: z.array(z.string()).min(1),
    condition: z
      .record(z.string(), PolicyConditionSchema)
      .meta({ description: 'Optional conditions for when this statement applies.' })
      .exactOptional(),
  })
  .meta({ ref: 'Statement' })

export type Statement = z.infer<typeof StatementSchema>

export const PolicySchema = z
  .object({
    id: z.string(),
    creation_date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds' })
      .exactOptional(),
    statement: z.array(StatementSchema).min(1),
  })
  .meta({ ref: 'Policy' })

export type Policy = z.infer<typeof PolicySchema>

export const PolicyListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(PolicySchema) })
  .meta({ ref: 'PolicyList' })

export type PolicyList = z.infer<typeof PolicyListSchema>

export const StorageConfigSchema = z
  .object({
    blockstore_type: z.string(),
    blockstore_namespace_example: z.string(),
    blockstore_namespace_ValidityRegex: z.string(),
    default_namespace_prefix: z.string().exactOptional(),
    pre_sign_support: z.boolean(),
    pre_sign_support_ui: z.boolean(),
    import_support: z.boolean(),
    import_validity_regex: z.string(),
    pre_sign_multipart_upload: z.boolean().exactOptional(),
    blockstore_id: z.string().exactOptional(),
    blockstore_description: z.string().exactOptional(),
  })
  .meta({ ref: 'StorageConfig' })

export type StorageConfig = z.infer<typeof StorageConfigSchema>

export const StorageConfigListSchema = z
  .array(StorageConfigSchema)
  .meta({ ref: 'StorageConfigList' })

export type StorageConfigList = z.infer<typeof StorageConfigListSchema>

export const VersionConfigSchema = z
  .object({
    version: z.string().exactOptional(),
    version_context: z.string().exactOptional(),
    latest_version: z.string().exactOptional(),
    upgrade_recommended: z.boolean().exactOptional(),
    upgrade_url: z.string().exactOptional(),
  })
  .meta({ ref: 'VersionConfig' })

export type VersionConfig = z.infer<typeof VersionConfigSchema>

export const CustomViewerSchema = z
  .object({
    name: z.string(),
    url: z.string(),
    extensions: z.array(z.string()).exactOptional(),
    content_types: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'CustomViewer' })

export type CustomViewer = z.infer<typeof CustomViewerSchema>

export const UIConfigSchema = z
  .object({ custom_viewers: z.array(CustomViewerSchema).exactOptional() })
  .meta({ ref: 'UIConfig' })

export type UIConfig = z.infer<typeof UIConfigSchema>

export const CapabilitiesConfigSchema = z.object({}).meta({ ref: 'CapabilitiesConfig' })

export type CapabilitiesConfig = z.infer<typeof CapabilitiesConfigSchema>

export const ConfigSchema = z
  .object({
    version_config: VersionConfigSchema.exactOptional(),
    storage_config: StorageConfigSchema.exactOptional(),
    storage_config_list: StorageConfigListSchema.exactOptional(),
    ui_config: UIConfigSchema.exactOptional(),
    capabilities_config: CapabilitiesConfigSchema.exactOptional(),
  })
  .meta({ ref: 'Config' })

export type Config = z.infer<typeof ConfigSchema>

export const GarbageCollectionConfigSchema = z
  .object({
    grace_period: z
      .int()
      .meta({
        description:
          'Duration in seconds. Objects created in the recent grace_period will not be collected.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GarbageCollectionConfig' })

export type GarbageCollectionConfig = z.infer<typeof GarbageCollectionConfigSchema>

export const ActionRunSchema = z
  .object({
    run_id: z.string(),
    branch: z.string(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    event_type: z.string(),
    status: z.enum(['failed', 'completed']),
    commit_id: z.string(),
  })
  .meta({ ref: 'ActionRun' })

export type ActionRun = z.infer<typeof ActionRunSchema>

export const ActionRunListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(ActionRunSchema) })
  .meta({ ref: 'ActionRunList' })

export type ActionRunList = z.infer<typeof ActionRunListSchema>

export const HookRunSchema = z
  .object({
    hook_run_id: z.string(),
    action: z.string(),
    hook_id: z.string(),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.enum(['failed', 'completed']),
  })
  .meta({ ref: 'HookRun' })

export type HookRun = z.infer<typeof HookRunSchema>

export const HookRunListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(HookRunSchema) })
  .meta({ ref: 'HookRunList' })

export type HookRunList = z.infer<typeof HookRunListSchema>

export const StagingLocationSchema = z
  .object({
    physical_address: z.string().exactOptional(),
    presigned_url: z
      .string()
      .nullable()
      .meta({
        description:
          'if presign=true is passed in the request, this field will contain a pre-signed URL to use when uploading',
      })
      .exactOptional(),
    presigned_url_expiry: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'location for placing an object when staging it' })
  .meta({ ref: 'StagingLocation' })

export type StagingLocation = z.infer<typeof StagingLocationSchema>

export const StagingMetadataSchema = z
  .object({
    staging: StagingLocationSchema,
    checksum: z
      .string()
      .meta({
        description: 'unique identifier of object content on backing store (typically ETag)',
      }),
    size_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    user_metadata: z.record(z.string(), z.string()).exactOptional(),
    content_type: z.string().meta({ description: 'Object media type' }).exactOptional(),
    mtime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix Epoch in seconds.  May be ignored by server.' })
      .exactOptional(),
    force: z.boolean().default(false).exactOptional(),
  })
  .meta({ description: 'information about uploaded object' })
  .meta({ ref: 'StagingMetadata' })

export type StagingMetadata = z.infer<typeof StagingMetadataSchema>

export const GarbageCollectionPrepareResponseSchema = z
  .object({
    run_id: z
      .string()
      .meta({
        description: 'a unique identifier generated for this GC job',
        examples: ['64eaa103-d726-4a33-bcb8-7c0b4abfe09e'],
      }),
    gc_commits_location: z
      .string()
      .meta({
        description: 'location of the resulting commits csv table (partitioned by run_id)',
        examples: ['s3://my-storage-namespace/_lakefs/retention/commits'],
      }),
    gc_addresses_location: z
      .string()
      .meta({
        description: 'location to use for expired addresses parquet table (partitioned by run_id)',
        examples: ['s3://my-storage-namespace/_lakefs/retention/addresses'],
      }),
    gc_commits_presigned_url: z
      .string()
      .meta({ description: 'a presigned url to download the commits csv' })
      .exactOptional(),
  })
  .meta({ ref: 'GarbageCollectionPrepareResponse' })

export type GarbageCollectionPrepareResponse = z.infer<
  typeof GarbageCollectionPrepareResponseSchema
>

export const PrepareGarbageCollectionCommitsStatusSchema = z
  .object({
    task_id: z.string().meta({ description: 'the id of the task preparing the GC commits' }),
    completed: z
      .boolean()
      .meta({
        description: 'true if the task has completed (either successfully or with an error)',
      }),
    update_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'last time the task status was updated' }),
    result: GarbageCollectionPrepareResponseSchema.exactOptional(),
    error: ErrorSchema.exactOptional(),
  })
  .meta({ ref: 'PrepareGarbageCollectionCommitsStatus' })

export type PrepareGarbageCollectionCommitsStatus = z.infer<
  typeof PrepareGarbageCollectionCommitsStatusSchema
>

export const PrepareGCUncommittedRequestSchema = z
  .object({ continuation_token: z.string().exactOptional() })
  .meta({ ref: 'PrepareGCUncommittedRequest' })

export type PrepareGCUncommittedRequest = z.infer<typeof PrepareGCUncommittedRequestSchema>

export const PrepareGCUncommittedResponseSchema = z
  .object({
    run_id: z.string(),
    gc_uncommitted_location: z
      .string()
      .meta({ description: 'location of uncommitted information data' }),
    continuation_token: z.string().exactOptional(),
  })
  .meta({ ref: 'PrepareGCUncommittedResponse' })

export type PrepareGCUncommittedResponse = z.infer<typeof PrepareGCUncommittedResponseSchema>

export const GarbageCollectionRuleSchema = z
  .object({ branch_id: z.string(), retention_days: z.int() })
  .meta({ ref: 'GarbageCollectionRule' })

export type GarbageCollectionRule = z.infer<typeof GarbageCollectionRuleSchema>

export const GarbageCollectionRulesSchema = z
  .object({ default_retention_days: z.int(), branches: z.array(GarbageCollectionRuleSchema) })
  .meta({ ref: 'GarbageCollectionRules' })

export type GarbageCollectionRules = z.infer<typeof GarbageCollectionRulesSchema>

export const BranchProtectionRuleSchema = z
  .object({
    pattern: z
      .string()
      .min(1)
      .meta({
        description: 'fnmatch pattern for the branch name, supporting * and ? wildcards',
        examples: ['stable_*'],
      }),
  })
  .meta({ ref: 'BranchProtectionRule' })

export type BranchProtectionRule = z.infer<typeof BranchProtectionRuleSchema>

export const ImportLocationSchema = z
  .object({
    type: z
      .enum(['common_prefix', 'object'])
      .meta({ description: "Path type, can either be 'common_prefix' or 'object'" }),
    path: z
      .string()
      .meta({
        description:
          "A source location to a 'common_prefix' or to a single object. Must match the lakeFS installation blockstore type.",
        examples: ['s3://my-bucket/production/collections/'],
      }),
    destination: z
      .string()
      .meta({
        description:
          "Destination for the imported objects on the branch. Must be a relative path to the branch.\nIf the type is an 'object', the destination is the exact object name under the branch.\nIf the type is a 'common_prefix', the destination is the prefix under the branch.\n",
        examples: ['collections/'],
      }),
  })
  .meta({ ref: 'ImportLocation' })

export type ImportLocation = z.infer<typeof ImportLocationSchema>

export const ImportCreationSchema = z
  .object({
    paths: z.array(ImportLocationSchema),
    commit: CommitCreationSchema,
    force: z.boolean().default(false).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ImportCreation' })

export type ImportCreation = z.infer<typeof ImportCreationSchema>

export const RangeMetadataSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'ID of the range.',
        examples: ['480e19972a6fbe98ab8e81ae5efdfd1a29037587e91244e87abd4adefffdb01c'],
      }),
    min_key: z
      .string()
      .meta({
        description: 'First key in the range.',
        examples: ['production/collections/some/file_1.parquet'],
      }),
    max_key: z
      .string()
      .meta({
        description: 'Last key in the range.',
        examples: ['production/collections/some/file_8229.parquet'],
      }),
    count: z.int().meta({ description: 'Number of records in the range.' }),
    estimated_size: z.int().meta({ description: 'Estimated size of the range in bytes' }),
  })
  .meta({ ref: 'RangeMetadata' })

export type RangeMetadata = z.infer<typeof RangeMetadataSchema>

export const ImportStatusSchema = z
  .object({
    completed: z.boolean(),
    update_time: z.iso.datetime({ offset: true }),
    ingested_objects: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of objects processed so far' })
      .exactOptional(),
    metarange_id: z.string().exactOptional(),
    commit: CommitSchema.exactOptional(),
    error: ErrorSchema.exactOptional(),
  })
  .meta({ ref: 'ImportStatus' })

export type ImportStatus = z.infer<typeof ImportStatusSchema>

export const ImportCreationResponseSchema = z
  .object({ id: z.string().meta({ description: 'The id of the import process' }) })
  .meta({ ref: 'ImportCreationResponse' })

export type ImportCreationResponse = z.infer<typeof ImportCreationResponseSchema>

export const TaskCreationSchema = z
  .object({ id: z.string().meta({ description: 'The id of the new task' }) })
  .meta({ ref: 'TaskCreation' })

export type TaskCreation = z.infer<typeof TaskCreationSchema>

export const MetaRangeCreationSchema = z
  .object({ ranges: z.array(RangeMetadataSchema).min(1) })
  .meta({ ref: 'MetaRangeCreation' })

export type MetaRangeCreation = z.infer<typeof MetaRangeCreationSchema>

export const MetaRangeCreationResponseSchema = z
  .object({
    id: z.string().meta({ description: 'The id of the created metarange' }).exactOptional(),
  })
  .meta({ ref: 'MetaRangeCreationResponse' })

export type MetaRangeCreationResponse = z.infer<typeof MetaRangeCreationResponseSchema>

export const UpdateTokenSchema = z
  .object({ staging_token: z.string() })
  .meta({ ref: 'UpdateToken' })

export type UpdateToken = z.infer<typeof UpdateTokenSchema>

export const StatsEventSchema = z
  .object({
    class: z
      .string()
      .meta({
        description:
          'stats event class (e.g. "s3_gateway", "openapi_request", "experimental-feature", "ui-event")',
      }),
    name: z
      .string()
      .meta({
        description:
          'stats event name (e.g. "put_object", "create_repository", "<experimental-feature-name>")',
      }),
    count: z.int().meta({ description: 'number of events of the class and name' }),
  })
  .meta({ ref: 'StatsEvent' })

export type StatsEvent = z.infer<typeof StatsEventSchema>

export const StatsEventsListSchema = z
  .object({ events: z.array(StatsEventSchema) })
  .meta({ ref: 'StatsEventsList' })

export type StatsEventsList = z.infer<typeof StatsEventsListSchema>

export const PresignMultipartUploadSchema = z
  .object({
    upload_id: z.string(),
    physical_address: z.string(),
    presigned_urls: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'PresignMultipartUpload' })

export type PresignMultipartUpload = z.infer<typeof PresignMultipartUploadSchema>

export const UploadPartSchema = z
  .object({ part_number: z.int(), etag: z.string() })
  .meta({ ref: 'UploadPart' })

export type UploadPart = z.infer<typeof UploadPartSchema>

export const UploadPartFromSchema = z
  .object({
    physical_address: z
      .string()
      .meta({
        description:
          'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
      }),
  })
  .meta({ ref: 'UploadPartFrom' })

export type UploadPartFrom = z.infer<typeof UploadPartFromSchema>

export const CopyPartSourceSchema = z
  .object({
    repository: z.string(),
    ref: z.string(),
    path: z.string(),
    range: z
      .string()
      .regex(/^bytes=((\d*-\d*,? ?)+)$/)
      .meta({ description: 'Range of bytes to copy' })
      .exactOptional(),
  })
  .meta({ ref: 'CopyPartSource' })

export type CopyPartSource = z.infer<typeof CopyPartSourceSchema>

export const UploadPartCopyFromSchema = z
  .intersection(
    UploadPartFromSchema,
    z.object({ copy_source: CopyPartSourceSchema.meta({ description: 'Source of copy' }) }),
  )
  .meta({ ref: 'UploadPartCopyFrom' })

export type UploadPartCopyFrom = z.infer<typeof UploadPartCopyFromSchema>

export const UploadToSchema = z.object({ presigned_url: z.string() }).meta({ ref: 'UploadTo' })

export type UploadTo = z.infer<typeof UploadToSchema>

export const CompletePresignMultipartUploadSchema = z
  .object({
    physical_address: z.string(),
    parts: z
      .array(UploadPartSchema)
      .meta({ description: 'List of uploaded parts, should be ordered by ascending part number' }),
    user_metadata: z.record(z.string(), z.string()).exactOptional(),
    content_type: z.string().meta({ description: 'Object media type' }).exactOptional(),
  })
  .meta({ ref: 'CompletePresignMultipartUpload' })

export type CompletePresignMultipartUpload = z.infer<typeof CompletePresignMultipartUploadSchema>

export const AbortPresignMultipartUploadSchema = z
  .object({ physical_address: z.string() })
  .meta({ ref: 'AbortPresignMultipartUpload' })

export type AbortPresignMultipartUpload = z.infer<typeof AbortPresignMultipartUploadSchema>

export const UsageReportSchema = z
  .object({
    year: z.int(),
    month: z.int(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ ref: 'UsageReport' })

export type UsageReport = z.infer<typeof UsageReportSchema>

export const InstallationUsageReportSchema = z
  .object({ installation_id: z.string(), reports: z.array(UsageReportSchema) })
  .meta({ ref: 'InstallationUsageReport' })

export type InstallationUsageReport = z.infer<typeof InstallationUsageReportSchema>

export const ExternalPrincipalSettingsSchema = z
  .record(z.string(), z.string())
  .meta({ description: 'Additional settings to be consumed by the remote authenticator' })
  .meta({ ref: 'ExternalPrincipalSettings' })

export type ExternalPrincipalSettings = z.infer<typeof ExternalPrincipalSettingsSchema>

export const ExternalPrincipalSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'A unique identifier for the external principal i.e aws:sts::123:assumed-role/role-name',
      }),
    user_id: z
      .string()
      .meta({ description: 'lakeFS user ID to associate with an external principal.\n' }),
    settings: z.object({}).exactOptional(),
  })
  .meta({ ref: 'ExternalPrincipal' })

export type ExternalPrincipal = z.infer<typeof ExternalPrincipalSchema>

export const ExternalPrincipalListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(ExternalPrincipalSchema) })
  .meta({ ref: 'ExternalPrincipalList' })

export type ExternalPrincipalList = z.infer<typeof ExternalPrincipalListSchema>

export const ExternalPrincipalCreationSchema = z
  .object({ settings: z.object({}).exactOptional() })
  .meta({ ref: 'ExternalPrincipalCreation' })

export type ExternalPrincipalCreation = z.infer<typeof ExternalPrincipalCreationSchema>

export const PullRequestBasicSchema = z
  .object({
    status: z.enum(['open', 'closed', 'merged']).exactOptional(),
    title: z.string().exactOptional(),
    description: z
      .string()
      .meta({ description: 'Absent when listing pull requests.' })
      .exactOptional(),
  })
  .meta({ ref: 'PullRequestBasic' })

export type PullRequestBasic = z.infer<typeof PullRequestBasicSchema>

export const PullRequestSchema = z
  .intersection(
    z.intersection(PullRequestBasicSchema, z.any()),
    z.object({
      id: z.string(),
      creation_date: z.iso.datetime({ offset: true }),
      author: z.string(),
      source_branch: z.string(),
      destination_branch: z.string(),
      merged_commit_id: z
        .string()
        .meta({ description: 'the commit id of merged PRs' })
        .exactOptional(),
      closed_date: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .meta({ ref: 'PullRequest' })

export type PullRequest = z.infer<typeof PullRequestSchema>

export const PullRequestsListSchema = z
  .object({ pagination: PaginationSchema, results: z.array(PullRequestSchema) })
  .meta({ ref: 'PullRequestsList' })

export type PullRequestsList = z.infer<typeof PullRequestsListSchema>

export const PullRequestCreationSchema = z
  .object({
    title: z.string(),
    description: z.string().exactOptional(),
    source_branch: z.string(),
    destination_branch: z.string(),
  })
  .meta({ ref: 'PullRequestCreation' })

export type PullRequestCreation = z.infer<typeof PullRequestCreationSchema>

export const PullRequestCreationResponseSchema = z
  .object({ id: z.string().meta({ description: 'ID of the pull request' }) })
  .meta({ ref: 'PullRequestCreationResponse' })

export type PullRequestCreationResponse = z.infer<typeof PullRequestCreationResponseSchema>

export const PaginationPrefixParamsSchema = resolver(
  z.preprocess((val) => (val === '' ? undefined : val), z.string()),
)
export const PaginationAfterParamsSchema = resolver(
  z.preprocess((val) => (val === '' ? undefined : val), z.string()),
)
export const PaginationAmountParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(-1).max(1000),
    )
    .default(100),
)
export const PaginationDelimiterParamsSchema = resolver(
  z.preprocess((val) => (val === '' ? undefined : val), z.string()),
)
export const SearchStringParamsSchema = resolver(
  z.preprocess((val) => (val === '' ? undefined : val), z.string()),
)
export const IfNoneMatchParamsSchema = resolver(z.string())
export const IfMatchParamsSchema = resolver(z.string())
export const NoTombstoneParamsSchema = resolver(z.stringbool().default(false))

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
