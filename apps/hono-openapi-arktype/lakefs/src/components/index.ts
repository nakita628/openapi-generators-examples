import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PaginationSchema = type({
  has_more: type('boolean').describe('Next page is available'),
  next_offset: type('string').describe('Token used to retrieve the next page'),
  results: type('number.integer >= 0').describe('Number of values found in the results'),
  max_per_page: type('number.integer >= 0').describe('Maximal number of entries per page'),
}).configure({ ref: 'Pagination' })

export type Pagination = typeof PaginationSchema.infer

export const RepositorySchema = type({
  id: 'string',
  creation_date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
  default_branch: 'string',
  'storage_id?': type('string').describe(
    'Unique identifier of the underlying data store. *EXPERIMENTAL*',
  ),
  storage_namespace: type('string').describe(
    'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
  ),
  'read_only?': type('boolean').describe(
    'Whether the repository is a read-only repository- not relevant for bare repositories',
  ),
}).configure({ ref: 'Repository' })

export type Repository = typeof RepositorySchema.infer

export const RepositoryMetadataSchema = type({ '[string]': 'string' }).configure({
  ref: 'RepositoryMetadata',
})

export type RepositoryMetadata = typeof RepositoryMetadataSchema.infer

export const RepositoryMetadataSetSchema = type({
  metadata: type({ '[string]': 'string' }),
}).configure({ ref: 'RepositoryMetadataSet' })

export type RepositoryMetadataSet = typeof RepositoryMetadataSetSchema.infer

export const RepositoryMetadataKeysSchema = type({
  keys: type(type('string').describe('metadata key')).array(),
}).configure({ ref: 'RepositoryMetadataKeys' })

export type RepositoryMetadataKeys = typeof RepositoryMetadataKeysSchema.infer

export const RepositoryListSchema = type({
  pagination: PaginationSchema,
  results: type(RepositorySchema).array(),
}).configure({ ref: 'RepositoryList' })

export type RepositoryList = typeof RepositoryListSchema.infer

export const FindMergeBaseResultSchema = type({
  source_commit_id: type('string').describe('The commit ID of the merge source'),
  destination_commit_id: type('string').describe('The commit ID of the merge destination'),
  base_commit_id: type('string').describe('The commit ID of the merge base'),
}).configure({ ref: 'FindMergeBaseResult' })

export type FindMergeBaseResult = typeof FindMergeBaseResultSchema.infer

export const MergeResultSchema = type({ reference: 'string' }).configure({ ref: 'MergeResult' })

export type MergeResult = typeof MergeResultSchema.infer

export const RepositoryCreationSchema = type({
  name: type('string').and(/^[a-z0-9][a-z0-9-]{2,62}$/),
  'storage_id?': type('string').describe(
    'Unique identifier of the underlying data store. *EXPERIMENTAL*',
  ),
  storage_namespace: type('string')
    .and(/^(s3|gs|https?|mem|local|transient):\/\/.*$/)
    .describe('Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")'),
  'default_branch?': 'string',
  'sample_data?': 'boolean',
  'read_only?': 'boolean',
}).configure({ ref: 'RepositoryCreation' })

export type RepositoryCreation = typeof RepositoryCreationSchema.infer

export const PathListSchema = type({
  paths: type(type('string').describe('Object path')).array(),
}).configure({ ref: 'PathList' })

export type PathList = typeof PathListSchema.infer

export const ObjectUserMetadataSchema = type({ '[string]': 'string' }).configure({
  ref: 'ObjectUserMetadata',
})

export type ObjectUserMetadata = typeof ObjectUserMetadataSchema.infer

export const DiffObjectStatSchema = type({
  checksum: 'string',
  mtime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
  content_type: type('string').describe('Object media type'),
  'metadata?': ObjectUserMetadataSchema,
}).configure({ ref: 'DiffObjectStat' })

export type DiffObjectStat = typeof DiffObjectStatSchema.infer

export const ObjectStatsSchema = type({
  path: 'string',
  path_type: "'common_prefix' | 'object'",
  physical_address: type('string').describe(
    'The location of the object on the underlying object store.\nFormatted as a native URI with the object store type as scheme ("s3://...", "gs://...", etc.)\nOr, in the case of presign=true, will be an HTTP URL to be consumed via regular HTTP GET\n',
  ),
  'physical_address_expiry?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
    ),
  checksum: 'string',
  'size_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of bytes in the object.  lakeFS always populates this\nfield when returning ObjectStats.  This field is optional _for\nthe client_ to supply, for instance on upload.\n',
    ),
  mtime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
  'metadata?': ObjectUserMetadataSchema,
  'content_type?': type('string').describe('Object media type'),
}).configure({ ref: 'ObjectStats' })

export type ObjectStats = typeof ObjectStatsSchema.infer

export const ObjectStatsListSchema = type({
  pagination: PaginationSchema,
  results: type(ObjectStatsSchema).array(),
}).configure({ ref: 'ObjectStatsList' })

export type ObjectStatsList = typeof ObjectStatsListSchema.infer

export const UpdateObjectUserMetadataSchema = type({
  set: ObjectUserMetadataSchema.describe('Set this object user metadata'),
}).configure({ ref: 'UpdateObjectUserMetadata' })

export type UpdateObjectUserMetadata = typeof UpdateObjectUserMetadataSchema.infer

export const ObjectCopyCreationSchema = type({
  src_path: type('string').describe('path of the copied object relative to the ref'),
  'src_ref?': type('string').describe('a reference, if empty uses the provided branch as ref'),
  'force?': 'boolean',
  'shallow?': type('boolean').describe(
    'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
  ),
}).configure({ ref: 'ObjectCopyCreation' })

export type ObjectCopyCreation = typeof ObjectCopyCreationSchema.infer

export const ObjectStageCreationSchema = type({
  physical_address: 'string',
  checksum: 'string',
  size_bytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'mtime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
  'metadata?': ObjectUserMetadataSchema,
  'content_type?': type('string').describe('Object media type'),
  'force?': 'boolean',
}).configure({ ref: 'ObjectStageCreation' })

export type ObjectStageCreation = typeof ObjectStageCreationSchema.infer

export const UnderlyingObjectPropertiesSchema = type({
  'storage_class?': 'string | null',
}).configure({ ref: 'UnderlyingObjectProperties' })

export type UnderlyingObjectProperties = typeof UnderlyingObjectPropertiesSchema.infer

export const RefSchema = type({ id: 'string', commit_id: 'string' }).configure({ ref: 'Ref' })

export type Ref = typeof RefSchema.infer

export const RefListSchema = type({
  pagination: PaginationSchema,
  results: type(RefSchema).array(),
}).configure({ ref: 'RefList' })

export type RefList = typeof RefListSchema.infer

export const DiffSchema = type({
  type: "'added' | 'removed' | 'changed' | 'conflict' | 'prefix_changed'",
  path: 'string',
  path_type: "'common_prefix' | 'object'",
  'size_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('represents the size of the added/changed/deleted entry'),
  'right?': DiffObjectStatSchema.describe('ObjectStats of the right side of the diff.'),
}).configure({ ref: 'Diff' })

export type Diff = typeof DiffSchema.infer

export const DiffListSchema = type({
  pagination: PaginationSchema,
  results: type(DiffSchema).array(),
}).configure({ ref: 'DiffList' })

export type DiffList = typeof DiffListSchema.infer

export const ResetCreationSchema = type({
  type: type("'object' | 'common_prefix' | 'reset'").describe('What to reset according to path.'),
  'path?': 'string',
  'force?': 'boolean',
}).configure({ ref: 'ResetCreation' })

export type ResetCreation = typeof ResetCreationSchema.infer

export const CommitOverridesSchema = type({
  'message?': type('string').describe('replace the commit message'),
  'metadata?': type({ '[string]': 'string' }).describe('replace the metadata of the commit'),
}).configure({ ref: 'CommitOverrides' })

export type CommitOverrides = typeof CommitOverridesSchema.infer

export const RevertCreationSchema = type({
  ref: type('string').describe('the commit to revert, given by a ref'),
  'commit_overrides?': CommitOverridesSchema,
  parent_number: type('number.integer').describe(
    'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
  ),
  'force?': 'boolean',
  'allow_empty?': type('boolean').describe('allow empty commit (revert without changes)'),
}).configure({ ref: 'RevertCreation' })

export type RevertCreation = typeof RevertCreationSchema.infer

export const CherryPickCreationSchema = type({
  ref: type('string').describe('the commit to cherry-pick, given by a ref'),
  'parent_number?': type('number.integer').describe(
    'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
  ),
  'commit_overrides?': CommitOverridesSchema,
  'force?': 'boolean',
}).configure({ ref: 'CherryPickCreation' })

export type CherryPickCreation = typeof CherryPickCreationSchema.infer

export const CommitSchema = type({
  id: 'string',
  parents: 'string[]',
  committer: 'string',
  message: 'string',
  creation_date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
  meta_range_id: 'string',
  'metadata?': type({ '[string]': 'string' }),
  'generation?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'version?': 'number.integer >= 0 & number.integer <= 1',
}).configure({ ref: 'Commit' })

export type Commit = typeof CommitSchema.infer

export const CommitListSchema = type({
  pagination: PaginationSchema,
  results: type(CommitSchema).array(),
}).configure({ ref: 'CommitList' })

export type CommitList = typeof CommitListSchema.infer

export const CommitCreationSchema = type({
  message: 'string',
  'metadata?': type({ '[string]': 'string' }),
  'date?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('set date to override creation date in the commit (Unix Epoch in seconds)'),
  'allow_empty?': type('boolean').describe('sets whether a commit can contain no changes'),
  'force?': 'boolean',
}).configure({ ref: 'CommitCreation' })

export type CommitCreation = typeof CommitCreationSchema.infer

export const CommitRecordCreationSchema = type({
  commit_id: type('string').describe('id of the commit record'),
  version: type('number.integer >= 0 & number.integer <= 1').describe(
    'version of the commit record',
  ),
  committer: type('string').describe('committer of the commit record'),
  message: type('string').describe('message of the commit record'),
  metarange_id: type('string').describe('metarange_id of the commit record'),
  creation_date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
  parents: type('string[]').describe('parents of the commit record'),
  'metadata?': type({ '[string]': 'string' }).describe('metadata of the commit record'),
  generation: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('generation of the commit record'),
  'force?': 'boolean',
}).configure({ ref: 'CommitRecordCreation' })

export type CommitRecordCreation = typeof CommitRecordCreationSchema.infer

export const MergeSchema = type({
  'message?': 'string',
  'metadata?': type({ '[string]': 'string' }),
  'strategy?': type('string').describe(
    "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
  ),
  'force?': type('boolean').describe(
    'Allow merge into a read-only branch or into a branch with the same content',
  ),
  'allow_empty?': type('boolean').describe('Allow merge when the branches have the same content'),
  'squash_merge?': type('boolean').describe(
    "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
  ),
}).configure({ ref: 'Merge' })

export type Merge = typeof MergeSchema.infer

export const BranchCreationSchema = type({
  name: 'string',
  source: 'string',
  'force?': 'boolean',
  'hidden?': type('boolean').describe(
    'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
  ),
}).configure({ ref: 'BranchCreation' })

export type BranchCreation = typeof BranchCreationSchema.infer

export const TagCreationSchema = type({
  id: type('string').describe('ID of tag to create'),
  ref: type('string').describe('the commit to tag'),
  'force?': 'boolean',
})
  .describe('Make tag ID point at this REF.')
  .configure({ ref: 'TagCreation' })

export type TagCreation = typeof TagCreationSchema.infer

export const TaskInfoSchema = type({ id: type('string').describe('ID of the task') }).configure({
  ref: 'TaskInfo',
})

export type TaskInfo = typeof TaskInfoSchema.infer

export const RefsDumpSchema = type({
  commits_meta_range_id: 'string',
  tags_meta_range_id: 'string',
  branches_meta_range_id: 'string',
}).configure({ ref: 'RefsDump' })

export type RefsDump = typeof RefsDumpSchema.infer

export const RepositoryDumpStatusSchema = type({
  id: type('string').describe('ID of the task'),
  done: 'boolean',
  update_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error?': 'string',
  'refs?': RefsDumpSchema,
}).configure({ ref: 'RepositoryDumpStatus' })

export type RepositoryDumpStatus = typeof RepositoryDumpStatusSchema.infer

export const RepositoryRestoreStatusSchema = type({
  id: type('string').describe('ID of the task'),
  done: 'boolean',
  update_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error?': 'string',
}).configure({ ref: 'RepositoryRestoreStatus' })

export type RepositoryRestoreStatus = typeof RepositoryRestoreStatusSchema.infer

export const RefsRestoreSchema = type({
  commits_meta_range_id: 'string',
  tags_meta_range_id: 'string',
  branches_meta_range_id: 'string',
  'force?': 'boolean',
}).configure({ ref: 'RefsRestore' })

export type RefsRestore = typeof RefsRestoreSchema.infer

export const StorageURISchema = type({ location: 'string' })
  .describe('URI to a path in a storage provider (e.g. "s3://bucket1/path/to/object")')
  .configure({ ref: 'StorageURI' })

export type StorageURI = typeof StorageURISchema.infer

export const ErrorSchema = type({
  message: type('string').describe('short message explaining the error'),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const ObjectErrorSchema = type({
  status_code: type('number.integer').describe('HTTP status code associated for operation on path'),
  message: type('string').describe('short message explaining status_code'),
  'path?': type('string').describe('affected path'),
}).configure({ ref: 'ObjectError' })

export type ObjectError = typeof ObjectErrorSchema.infer

export const ObjectErrorListSchema = type({ errors: type(ObjectErrorSchema).array() }).configure({
  ref: 'ObjectErrorList',
})

export type ObjectErrorList = typeof ObjectErrorListSchema.infer

export const UserSchema = type({
  id: type('string').describe('A unique identifier for the user. Cannot be edited.'),
  creation_date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
  'friendly_name?': type('string').describe(
    'A shorter name for the user than the id. Unlike id it does not identify the user (it\nmight not be unique). Used in some places in the UI.\n',
  ),
  'email?': type('string').describe(
    'The email address of the user. If API authentication is enabled, this field is mandatory and will be invited to login.\nIf API authentication is disabled, this field will be ignored. All current APIAuthenticators require the email to be \nlowercase and unique, although custom authenticators may not enforce this.\n',
  ),
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const CurrentUserSchema = type({ user: UserSchema }).configure({ ref: 'CurrentUser' })

export type CurrentUser = typeof CurrentUserSchema.infer

export const UserCreationSchema = type({
  id: type('string').describe('a unique identifier for the user.'),
}).configure({ ref: 'UserCreation' })

export type UserCreation = typeof UserCreationSchema.infer

export const LoginConfigSchema = type({
  'login_failed_message?': type('string').describe(
    'Message to display to users who fail to login; a full sentence that is rendered\nin HTML and may contain a link to a secondary login method\n',
  ),
}).configure({ ref: 'LoginConfig' })

export type LoginConfig = typeof LoginConfigSchema.infer

export const SetupStateSchema = type({
  'state?': "'initialized' | 'not_initialized'",
  'comm_prefs_missing?': type('boolean').describe('true if the comm prefs are missing.'),
  'login_config?': LoginConfigSchema,
}).configure({ ref: 'SetupState' })

export type SetupState = typeof SetupStateSchema.infer

export const AccessKeyCredentialsSchema = type({
  access_key_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('access key ID to set for user for use in integration testing.'),
  secret_access_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('secret access key to set for user for use in integration testing.'),
}).configure({ ref: 'AccessKeyCredentials' })

export type AccessKeyCredentials = typeof AccessKeyCredentialsSchema.infer

export const SetupSchema = type({
  username: type('string').describe('an identifier for the user (e.g. jane.doe)'),
  'key?': AccessKeyCredentialsSchema,
  'firstName?': type('string').describe('the provided first name'),
  'lastName?': type('string').describe('the provided last name'),
  'email?': type('string').describe('the provided email'),
  'companyName?': type('string').describe('the provided company name'),
  'country?': type('string').describe('the provided country'),
  'featureUpdates?': type('boolean').describe('user preference to receive feature updates'),
  'securityUpdates?': type('boolean').describe('Deprecated: no longer used'),
}).configure({ ref: 'Setup' })

export type Setup = typeof SetupSchema.infer

export const CommPrefsInputSchema = type({
  'firstName?': type('string').describe('the provided first name'),
  'lastName?': type('string').describe('the provided last name'),
  'email?': type('string').describe('the provided email'),
  'companyName?': type('string').describe('the provided company name'),
  'country?': type('string').describe('the provided country'),
  featureUpdates: type('boolean').describe('user preference to receive feature updates'),
  securityUpdates: type('boolean').describe('Deprecated: no longer used'),
}).configure({ ref: 'CommPrefsInput' })

export type CommPrefsInput = typeof CommPrefsInputSchema.infer

export const CredentialsSchema = type({
  access_key_id: 'string',
  creation_date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
}).configure({ ref: 'Credentials' })

export type Credentials = typeof CredentialsSchema.infer

export const CredentialsListSchema = type({
  pagination: PaginationSchema,
  results: type(CredentialsSchema).array(),
}).configure({ ref: 'CredentialsList' })

export type CredentialsList = typeof CredentialsListSchema.infer

export const CredentialsWithSecretSchema = type({
  access_key_id: 'string',
  secret_access_key: 'string',
  creation_date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
}).configure({ ref: 'CredentialsWithSecret' })

export type CredentialsWithSecret = typeof CredentialsWithSecretSchema.infer

export const GroupSchema = type({
  id: 'string',
  'name?': 'string',
  'description?': 'string',
  creation_date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
}).configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const GroupListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupSchema).array(),
}).configure({ ref: 'GroupList' })

export type GroupList = typeof GroupListSchema.infer

export const UserListSchema = type({
  pagination: PaginationSchema,
  results: type(UserSchema).array(),
}).configure({ ref: 'UserList' })

export type UserList = typeof UserListSchema.infer

export const LoginInformationSchema = type({
  access_key_id: 'string',
  secret_access_key: 'string',
}).configure({ ref: 'LoginInformation' })

export type LoginInformation = typeof LoginInformationSchema.infer

export const ExternalLoginInformationSchema = type({
  'token_expiration_duration?': 'number.integer',
  identityRequest: type({}),
}).configure({ ref: 'ExternalLoginInformation' })

export type ExternalLoginInformation = typeof ExternalLoginInformationSchema.infer

export const StsAuthRequestSchema = type({
  code: 'string',
  state: 'string',
  redirect_uri: 'string',
  'ttl_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The time-to-live for the generated token in seconds.  The default\nvalue is 3600 seconds (1 hour) maximum time allowed is 12 hours.\n',
    ),
}).configure({ ref: 'StsAuthRequest' })

export type StsAuthRequest = typeof StsAuthRequestSchema.infer

export const AuthenticationTokenSchema = type({
  token: type('string').describe('a JWT token that could be used to authenticate requests'),
  'token_expiration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
}).configure({ ref: 'AuthenticationToken' })

export type AuthenticationToken = typeof AuthenticationTokenSchema.infer

export const GroupCreationSchema = type({ id: 'string', 'description?': 'string' }).configure({
  ref: 'GroupCreation',
})

export type GroupCreation = typeof GroupCreationSchema.infer

export const PolicyConditionSchema = type({ '[string]': 'string[]' })
  .describe('Condition operator (e.g., IpAddress)')
  .configure({ ref: 'PolicyCondition' })

export type PolicyCondition = typeof PolicyConditionSchema.infer

export const StatementSchema = type({
  effect: "'allow' | 'deny'",
  resource: 'string',
  action: type('string[]').and(type('unknown[] >= 1')),
  'condition?': type({ '[string]': PolicyConditionSchema }).describe(
    'Optional conditions for when this statement applies.',
  ),
}).configure({ ref: 'Statement' })

export type Statement = typeof StatementSchema.infer

export const PolicySchema = type({
  id: 'string',
  'creation_date?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds'),
  statement: type(type(StatementSchema).array()).and(type('unknown[] >= 1')),
}).configure({ ref: 'Policy' })

export type Policy = typeof PolicySchema.infer

export const PolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(PolicySchema).array(),
}).configure({ ref: 'PolicyList' })

export type PolicyList = typeof PolicyListSchema.infer

export const StorageConfigSchema = type({
  blockstore_type: 'string',
  blockstore_namespace_example: 'string',
  blockstore_namespace_ValidityRegex: 'string',
  'default_namespace_prefix?': 'string',
  pre_sign_support: 'boolean',
  pre_sign_support_ui: 'boolean',
  import_support: 'boolean',
  import_validity_regex: 'string',
  'pre_sign_multipart_upload?': 'boolean',
  'blockstore_id?': 'string',
  'blockstore_description?': 'string',
}).configure({ ref: 'StorageConfig' })

export type StorageConfig = typeof StorageConfigSchema.infer

export const StorageConfigListSchema = type(StorageConfigSchema)
  .array()
  .configure({ ref: 'StorageConfigList' })

export type StorageConfigList = typeof StorageConfigListSchema.infer

export const VersionConfigSchema = type({
  'version?': 'string',
  'version_context?': 'string',
  'latest_version?': 'string',
  'upgrade_recommended?': 'boolean',
  'upgrade_url?': 'string',
}).configure({ ref: 'VersionConfig' })

export type VersionConfig = typeof VersionConfigSchema.infer

export const CustomViewerSchema = type({
  name: 'string',
  url: 'string',
  'extensions?': 'string[]',
  'content_types?': 'string[]',
}).configure({ ref: 'CustomViewer' })

export type CustomViewer = typeof CustomViewerSchema.infer

export const UIConfigSchema = type({
  'custom_viewers?': type(CustomViewerSchema).array(),
}).configure({ ref: 'UIConfig' })

export type UIConfig = typeof UIConfigSchema.infer

export const CapabilitiesConfigSchema = type({}).configure({ ref: 'CapabilitiesConfig' })

export type CapabilitiesConfig = typeof CapabilitiesConfigSchema.infer

export const ConfigSchema = type({
  'version_config?': VersionConfigSchema,
  'storage_config?': StorageConfigSchema,
  'storage_config_list?': StorageConfigListSchema,
  'ui_config?': UIConfigSchema,
  'capabilities_config?': CapabilitiesConfigSchema,
}).configure({ ref: 'Config' })

export type Config = typeof ConfigSchema.infer

export const GarbageCollectionConfigSchema = type({
  'grace_period?': type('number.integer').describe(
    'Duration in seconds. Objects created in the recent grace_period will not be collected.',
  ),
}).configure({ ref: 'GarbageCollectionConfig' })

export type GarbageCollectionConfig = typeof GarbageCollectionConfigSchema.infer

export const ActionRunSchema = type({
  run_id: 'string',
  branch: 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  event_type: 'string',
  status: "'failed' | 'completed'",
  commit_id: 'string',
}).configure({ ref: 'ActionRun' })

export type ActionRun = typeof ActionRunSchema.infer

export const ActionRunListSchema = type({
  pagination: PaginationSchema,
  results: type(ActionRunSchema).array(),
}).configure({ ref: 'ActionRunList' })

export type ActionRunList = typeof ActionRunListSchema.infer

export const HookRunSchema = type({
  hook_run_id: 'string',
  action: 'string',
  hook_id: 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  status: "'failed' | 'completed'",
}).configure({ ref: 'HookRun' })

export type HookRun = typeof HookRunSchema.infer

export const HookRunListSchema = type({
  pagination: PaginationSchema,
  results: type(HookRunSchema).array(),
}).configure({ ref: 'HookRunList' })

export type HookRunList = typeof HookRunListSchema.infer

export const StagingLocationSchema = type({
  'physical_address?': 'string',
  'presigned_url?': type('string | null').describe(
    'if presign=true is passed in the request, this field will contain a pre-signed URL to use when uploading',
  ),
  'presigned_url_expiry?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
    ),
})
  .describe('location for placing an object when staging it')
  .configure({ ref: 'StagingLocation' })

export type StagingLocation = typeof StagingLocationSchema.infer

export const StagingMetadataSchema = type({
  staging: StagingLocationSchema,
  checksum: type('string').describe(
    'unique identifier of object content on backing store (typically ETag)',
  ),
  size_bytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user_metadata?': type({ '[string]': 'string' }),
  'content_type?': type('string').describe('Object media type'),
  'mtime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix Epoch in seconds.  May be ignored by server.'),
  'force?': 'boolean',
})
  .describe('information about uploaded object')
  .configure({ ref: 'StagingMetadata' })

export type StagingMetadata = typeof StagingMetadataSchema.infer

export const GarbageCollectionPrepareResponseSchema = type({
  run_id: type('string').describe('a unique identifier generated for this GC job'),
  gc_commits_location: type('string').describe(
    'location of the resulting commits csv table (partitioned by run_id)',
  ),
  gc_addresses_location: type('string').describe(
    'location to use for expired addresses parquet table (partitioned by run_id)',
  ),
  'gc_commits_presigned_url?': type('string').describe(
    'a presigned url to download the commits csv',
  ),
}).configure({ ref: 'GarbageCollectionPrepareResponse' })

export type GarbageCollectionPrepareResponse = typeof GarbageCollectionPrepareResponseSchema.infer

export const PrepareGarbageCollectionCommitsStatusSchema = type({
  task_id: type('string').describe('the id of the task preparing the GC commits'),
  completed: type('boolean').describe(
    'true if the task has completed (either successfully or with an error)',
  ),
  update_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('last time the task status was updated'),
  'result?': GarbageCollectionPrepareResponseSchema,
  'error?': ErrorSchema,
}).configure({ ref: 'PrepareGarbageCollectionCommitsStatus' })

export type PrepareGarbageCollectionCommitsStatus =
  typeof PrepareGarbageCollectionCommitsStatusSchema.infer

export const PrepareGCUncommittedRequestSchema = type({
  'continuation_token?': 'string',
}).configure({ ref: 'PrepareGCUncommittedRequest' })

export type PrepareGCUncommittedRequest = typeof PrepareGCUncommittedRequestSchema.infer

export const PrepareGCUncommittedResponseSchema = type({
  run_id: 'string',
  gc_uncommitted_location: type('string').describe('location of uncommitted information data'),
  'continuation_token?': 'string',
}).configure({ ref: 'PrepareGCUncommittedResponse' })

export type PrepareGCUncommittedResponse = typeof PrepareGCUncommittedResponseSchema.infer

export const GarbageCollectionRuleSchema = type({
  branch_id: 'string',
  retention_days: 'number.integer',
}).configure({ ref: 'GarbageCollectionRule' })

export type GarbageCollectionRule = typeof GarbageCollectionRuleSchema.infer

export const GarbageCollectionRulesSchema = type({
  default_retention_days: 'number.integer',
  branches: type(GarbageCollectionRuleSchema).array(),
}).configure({ ref: 'GarbageCollectionRules' })

export type GarbageCollectionRules = typeof GarbageCollectionRulesSchema.infer

export const BranchProtectionRuleSchema = type({
  pattern: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('fnmatch pattern for the branch name, supporting * and ? wildcards'),
}).configure({ ref: 'BranchProtectionRule' })

export type BranchProtectionRule = typeof BranchProtectionRuleSchema.infer

export const ImportLocationSchema = type({
  type: type("'common_prefix' | 'object'").describe(
    "Path type, can either be 'common_prefix' or 'object'",
  ),
  path: type('string').describe(
    "A source location to a 'common_prefix' or to a single object. Must match the lakeFS installation blockstore type.",
  ),
  destination: type('string').describe(
    "Destination for the imported objects on the branch. Must be a relative path to the branch.\nIf the type is an 'object', the destination is the exact object name under the branch.\nIf the type is a 'common_prefix', the destination is the prefix under the branch.\n",
  ),
}).configure({ ref: 'ImportLocation' })

export type ImportLocation = typeof ImportLocationSchema.infer

export const ImportCreationSchema = type({
  paths: type(ImportLocationSchema).array(),
  commit: CommitCreationSchema,
  'force?': 'boolean',
}).configure({ ref: 'ImportCreation' })

export type ImportCreation = typeof ImportCreationSchema.infer

export const RangeMetadataSchema = type({
  id: type('string').describe('ID of the range.'),
  min_key: type('string').describe('First key in the range.'),
  max_key: type('string').describe('Last key in the range.'),
  count: type('number.integer').describe('Number of records in the range.'),
  estimated_size: type('number.integer').describe('Estimated size of the range in bytes'),
}).configure({ ref: 'RangeMetadata' })

export type RangeMetadata = typeof RangeMetadataSchema.infer

export const ImportStatusSchema = type({
  completed: 'boolean',
  update_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ingested_objects?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of objects processed so far'),
  'metarange_id?': 'string',
  'commit?': CommitSchema,
  'error?': ErrorSchema,
}).configure({ ref: 'ImportStatus' })

export type ImportStatus = typeof ImportStatusSchema.infer

export const ImportCreationResponseSchema = type({
  id: type('string').describe('The id of the import process'),
}).configure({ ref: 'ImportCreationResponse' })

export type ImportCreationResponse = typeof ImportCreationResponseSchema.infer

export const TaskCreationSchema = type({
  id: type('string').describe('The id of the new task'),
}).configure({ ref: 'TaskCreation' })

export type TaskCreation = typeof TaskCreationSchema.infer

export const MetaRangeCreationSchema = type({
  ranges: type(type(RangeMetadataSchema).array()).and(type('unknown[] >= 1')),
}).configure({ ref: 'MetaRangeCreation' })

export type MetaRangeCreation = typeof MetaRangeCreationSchema.infer

export const MetaRangeCreationResponseSchema = type({
  'id?': type('string').describe('The id of the created metarange'),
}).configure({ ref: 'MetaRangeCreationResponse' })

export type MetaRangeCreationResponse = typeof MetaRangeCreationResponseSchema.infer

export const UpdateTokenSchema = type({ staging_token: 'string' }).configure({ ref: 'UpdateToken' })

export type UpdateToken = typeof UpdateTokenSchema.infer

export const StatsEventSchema = type({
  class: type('string').describe(
    'stats event class (e.g. "s3_gateway", "openapi_request", "experimental-feature", "ui-event")',
  ),
  name: type('string').describe(
    'stats event name (e.g. "put_object", "create_repository", "<experimental-feature-name>")',
  ),
  count: type('number.integer').describe('number of events of the class and name'),
}).configure({ ref: 'StatsEvent' })

export type StatsEvent = typeof StatsEventSchema.infer

export const StatsEventsListSchema = type({ events: type(StatsEventSchema).array() }).configure({
  ref: 'StatsEventsList',
})

export type StatsEventsList = typeof StatsEventsListSchema.infer

export const PresignMultipartUploadSchema = type({
  upload_id: 'string',
  physical_address: 'string',
  'presigned_urls?': 'string[]',
}).configure({ ref: 'PresignMultipartUpload' })

export type PresignMultipartUpload = typeof PresignMultipartUploadSchema.infer

export const UploadPartSchema = type({ part_number: 'number.integer', etag: 'string' }).configure({
  ref: 'UploadPart',
})

export type UploadPart = typeof UploadPartSchema.infer

export const UploadPartFromSchema = type({
  physical_address: type('string').describe(
    'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
  ),
}).configure({ ref: 'UploadPartFrom' })

export type UploadPartFrom = typeof UploadPartFromSchema.infer

export const CopyPartSourceSchema = type({
  repository: 'string',
  ref: 'string',
  path: 'string',
  'range?': type('string')
    .and(/^bytes=((\d*-\d*,? ?)+)$/)
    .describe('Range of bytes to copy'),
}).configure({ ref: 'CopyPartSource' })

export type CopyPartSource = typeof CopyPartSourceSchema.infer

export const UploadPartCopyFromSchema = type(UploadPartFromSchema)
  .and(type({ copy_source: CopyPartSourceSchema.describe('Source of copy') }))
  .configure({ ref: 'UploadPartCopyFrom' })

export type UploadPartCopyFrom = typeof UploadPartCopyFromSchema.infer

export const UploadToSchema = type({ presigned_url: 'string' }).configure({ ref: 'UploadTo' })

export type UploadTo = typeof UploadToSchema.infer

export const CompletePresignMultipartUploadSchema = type({
  physical_address: 'string',
  parts: type(UploadPartSchema)
    .array()
    .describe('List of uploaded parts, should be ordered by ascending part number'),
  'user_metadata?': type({ '[string]': 'string' }),
  'content_type?': type('string').describe('Object media type'),
}).configure({ ref: 'CompletePresignMultipartUpload' })

export type CompletePresignMultipartUpload = typeof CompletePresignMultipartUploadSchema.infer

export const AbortPresignMultipartUploadSchema = type({ physical_address: 'string' }).configure({
  ref: 'AbortPresignMultipartUpload',
})

export type AbortPresignMultipartUpload = typeof AbortPresignMultipartUploadSchema.infer

export const UsageReportSchema = type({
  year: 'number.integer',
  month: 'number.integer',
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'UsageReport' })

export type UsageReport = typeof UsageReportSchema.infer

export const InstallationUsageReportSchema = type({
  installation_id: 'string',
  reports: type(UsageReportSchema).array(),
}).configure({ ref: 'InstallationUsageReport' })

export type InstallationUsageReport = typeof InstallationUsageReportSchema.infer

export const ExternalPrincipalSettingsSchema = type({ '[string]': 'string' })
  .describe('Additional settings to be consumed by the remote authenticator')
  .configure({ ref: 'ExternalPrincipalSettings' })

export type ExternalPrincipalSettings = typeof ExternalPrincipalSettingsSchema.infer

export const ExternalPrincipalSchema = type({
  id: type('string').describe(
    'A unique identifier for the external principal i.e aws:sts::123:assumed-role/role-name',
  ),
  user_id: type('string').describe('lakeFS user ID to associate with an external principal.\n'),
  'settings?': type({}),
}).configure({ ref: 'ExternalPrincipal' })

export type ExternalPrincipal = typeof ExternalPrincipalSchema.infer

export const ExternalPrincipalListSchema = type({
  pagination: PaginationSchema,
  results: type(ExternalPrincipalSchema).array(),
}).configure({ ref: 'ExternalPrincipalList' })

export type ExternalPrincipalList = typeof ExternalPrincipalListSchema.infer

export const ExternalPrincipalCreationSchema = type({ 'settings?': type({}) }).configure({
  ref: 'ExternalPrincipalCreation',
})

export type ExternalPrincipalCreation = typeof ExternalPrincipalCreationSchema.infer

export const PullRequestBasicSchema = type({
  'status?': "'open' | 'closed' | 'merged'",
  'title?': 'string',
  'description?': type('string').describe('Absent when listing pull requests.'),
}).configure({ ref: 'PullRequestBasic' })

export type PullRequestBasic = typeof PullRequestBasicSchema.infer

export const PullRequestSchema = type(type(PullRequestBasicSchema).and('unknown'))
  .and(
    type({
      id: 'string',
      creation_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      author: 'string',
      source_branch: 'string',
      destination_branch: 'string',
      'merged_commit_id?': type('string').describe('the commit id of merged PRs'),
      'closed_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .configure({ ref: 'PullRequest' })

export type PullRequest = typeof PullRequestSchema.infer

export const PullRequestsListSchema = type({
  pagination: PaginationSchema,
  results: type(PullRequestSchema).array(),
}).configure({ ref: 'PullRequestsList' })

export type PullRequestsList = typeof PullRequestsListSchema.infer

export const PullRequestCreationSchema = type({
  title: 'string',
  'description?': 'string',
  source_branch: 'string',
  destination_branch: 'string',
}).configure({ ref: 'PullRequestCreation' })

export type PullRequestCreation = typeof PullRequestCreationSchema.infer

export const PullRequestCreationResponseSchema = type({
  id: type('string').describe('ID of the pull request'),
}).configure({ ref: 'PullRequestCreationResponse' })

export type PullRequestCreationResponse = typeof PullRequestCreationResponseSchema.infer

export const PaginationPrefixParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === '' ? undefined : data))
    .to('string'),
)
export const PaginationAfterParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === '' ? undefined : data))
    .to('string'),
)
export const PaginationAmountParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -1 & number.integer <= 1000'),
)
export const PaginationDelimiterParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === '' ? undefined : data))
    .to('string'),
)
export const SearchStringParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === '' ? undefined : data))
    .to('string'),
)
export const IfNoneMatchParamsSchema = resolver(type('string'))
export const IfMatchParamsSchema = resolver(type('string'))
export const NoTombstoneParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
