import { type } from 'arktype'

export const PaginationSchema = type({
  has_more: type('boolean').describe('Next page is available'),
  next_offset: type('string').describe('Token used to retrieve the next page'),
  results: type('number.integer >= 0').describe('Number of values found in the results'),
  max_per_page: type('number.integer >= 0').describe('Maximal number of entries per page'),
})

export type PaginationSchema = typeof PaginationSchema.infer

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
})

export type RepositorySchema = typeof RepositorySchema.infer

export const RepositoryMetadataSchema = type({ '[string]': 'string' })

export type RepositoryMetadataSchema = typeof RepositoryMetadataSchema.infer

export const RepositoryMetadataSetSchema = type({ metadata: type({ '[string]': 'string' }) })

export type RepositoryMetadataSetSchema = typeof RepositoryMetadataSetSchema.infer

export const RepositoryMetadataKeysSchema = type({
  keys: type(type('string').describe('metadata key')).array(),
})

export type RepositoryMetadataKeysSchema = typeof RepositoryMetadataKeysSchema.infer

export const RepositoryListSchema = type({
  pagination: PaginationSchema,
  results: type(RepositorySchema).array(),
})

export type RepositoryListSchema = typeof RepositoryListSchema.infer

export const FindMergeBaseResultSchema = type({
  source_commit_id: type('string').describe('The commit ID of the merge source'),
  destination_commit_id: type('string').describe('The commit ID of the merge destination'),
  base_commit_id: type('string').describe('The commit ID of the merge base'),
})

export type FindMergeBaseResultSchema = typeof FindMergeBaseResultSchema.infer

export const MergeResultSchema = type({ reference: 'string' })

export type MergeResultSchema = typeof MergeResultSchema.infer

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
})

export type RepositoryCreationSchema = typeof RepositoryCreationSchema.infer

export const PathListSchema = type({ paths: type(type('string').describe('Object path')).array() })

export type PathListSchema = typeof PathListSchema.infer

export const ObjectUserMetadataSchema = type({ '[string]': 'string' })

export type ObjectUserMetadataSchema = typeof ObjectUserMetadataSchema.infer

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
})

export type DiffObjectStatSchema = typeof DiffObjectStatSchema.infer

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
})

export type ObjectStatsSchema = typeof ObjectStatsSchema.infer

export const ObjectStatsListSchema = type({
  pagination: PaginationSchema,
  results: type(ObjectStatsSchema).array(),
})

export type ObjectStatsListSchema = typeof ObjectStatsListSchema.infer

export const UpdateObjectUserMetadataSchema = type({
  set: ObjectUserMetadataSchema.describe('Set this object user metadata'),
})

export type UpdateObjectUserMetadataSchema = typeof UpdateObjectUserMetadataSchema.infer

export const ObjectCopyCreationSchema = type({
  src_path: type('string').describe('path of the copied object relative to the ref'),
  'src_ref?': type('string').describe('a reference, if empty uses the provided branch as ref'),
  'force?': 'boolean',
  'shallow?': type('boolean').describe(
    'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
  ),
})

export type ObjectCopyCreationSchema = typeof ObjectCopyCreationSchema.infer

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
})

export type ObjectStageCreationSchema = typeof ObjectStageCreationSchema.infer

export const UnderlyingObjectPropertiesSchema = type({ 'storage_class?': 'string | null' })

export type UnderlyingObjectPropertiesSchema = typeof UnderlyingObjectPropertiesSchema.infer

export const RefSchema = type({ id: 'string', commit_id: 'string' })

export type RefSchema = typeof RefSchema.infer

export const RefListSchema = type({
  pagination: PaginationSchema,
  results: type(RefSchema).array(),
})

export type RefListSchema = typeof RefListSchema.infer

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
})

export type DiffSchema = typeof DiffSchema.infer

export const DiffListSchema = type({
  pagination: PaginationSchema,
  results: type(DiffSchema).array(),
})

export type DiffListSchema = typeof DiffListSchema.infer

export const ResetCreationSchema = type({
  type: type("'object' | 'common_prefix' | 'reset'").describe('What to reset according to path.'),
  'path?': 'string',
  'force?': 'boolean',
})

export type ResetCreationSchema = typeof ResetCreationSchema.infer

export const CommitOverridesSchema = type({
  'message?': type('string').describe('replace the commit message'),
  'metadata?': type({ '[string]': 'string' }).describe('replace the metadata of the commit'),
})

export type CommitOverridesSchema = typeof CommitOverridesSchema.infer

export const RevertCreationSchema = type({
  ref: type('string').describe('the commit to revert, given by a ref'),
  'commit_overrides?': CommitOverridesSchema,
  parent_number: type('number.integer').describe(
    'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
  ),
  'force?': 'boolean',
  'allow_empty?': type('boolean').describe('allow empty commit (revert without changes)'),
})

export type RevertCreationSchema = typeof RevertCreationSchema.infer

export const CherryPickCreationSchema = type({
  ref: type('string').describe('the commit to cherry-pick, given by a ref'),
  'parent_number?': type('number.integer').describe(
    'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
  ),
  'commit_overrides?': CommitOverridesSchema,
  'force?': 'boolean',
})

export type CherryPickCreationSchema = typeof CherryPickCreationSchema.infer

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
})

export type CommitSchema = typeof CommitSchema.infer

export const CommitListSchema = type({
  pagination: PaginationSchema,
  results: type(CommitSchema).array(),
})

export type CommitListSchema = typeof CommitListSchema.infer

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
})

export type CommitCreationSchema = typeof CommitCreationSchema.infer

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
})

export type CommitRecordCreationSchema = typeof CommitRecordCreationSchema.infer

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
})

export type MergeSchema = typeof MergeSchema.infer

export const BranchCreationSchema = type({
  name: 'string',
  source: 'string',
  'force?': 'boolean',
  'hidden?': type('boolean').describe(
    'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
  ),
})

export type BranchCreationSchema = typeof BranchCreationSchema.infer

export const TagCreationSchema = type({
  id: type('string').describe('ID of tag to create'),
  ref: type('string').describe('the commit to tag'),
  'force?': 'boolean',
}).describe('Make tag ID point at this REF.')

export type TagCreationSchema = typeof TagCreationSchema.infer

export const TaskInfoSchema = type({ id: type('string').describe('ID of the task') })

export type TaskInfoSchema = typeof TaskInfoSchema.infer

export const RefsDumpSchema = type({
  commits_meta_range_id: 'string',
  tags_meta_range_id: 'string',
  branches_meta_range_id: 'string',
})

export type RefsDumpSchema = typeof RefsDumpSchema.infer

export const RepositoryDumpStatusSchema = type({
  id: type('string').describe('ID of the task'),
  done: 'boolean',
  update_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error?': 'string',
  'refs?': RefsDumpSchema,
})

export type RepositoryDumpStatusSchema = typeof RepositoryDumpStatusSchema.infer

export const RepositoryRestoreStatusSchema = type({
  id: type('string').describe('ID of the task'),
  done: 'boolean',
  update_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error?': 'string',
})

export type RepositoryRestoreStatusSchema = typeof RepositoryRestoreStatusSchema.infer

export const RefsRestoreSchema = type({
  commits_meta_range_id: 'string',
  tags_meta_range_id: 'string',
  branches_meta_range_id: 'string',
  'force?': 'boolean',
})

export type RefsRestoreSchema = typeof RefsRestoreSchema.infer

export const StorageURISchema = type({ location: 'string' }).describe(
  'URI to a path in a storage provider (e.g. "s3://bucket1/path/to/object")',
)

export type StorageURISchema = typeof StorageURISchema.infer

export const ErrorSchema = type({
  message: type('string').describe('short message explaining the error'),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const ObjectErrorSchema = type({
  status_code: type('number.integer').describe('HTTP status code associated for operation on path'),
  message: type('string').describe('short message explaining status_code'),
  'path?': type('string').describe('affected path'),
})

export type ObjectErrorSchema = typeof ObjectErrorSchema.infer

export const ObjectErrorListSchema = type({ errors: type(ObjectErrorSchema).array() })

export type ObjectErrorListSchema = typeof ObjectErrorListSchema.infer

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
})

export type UserSchema = typeof UserSchema.infer

export const CurrentUserSchema = type({ user: UserSchema })

export type CurrentUserSchema = typeof CurrentUserSchema.infer

export const UserCreationSchema = type({
  id: type('string').describe('a unique identifier for the user.'),
})

export type UserCreationSchema = typeof UserCreationSchema.infer

export const LoginConfigSchema = type({
  'login_failed_message?': type('string').describe(
    'Message to display to users who fail to login; a full sentence that is rendered\nin HTML and may contain a link to a secondary login method\n',
  ),
})

export type LoginConfigSchema = typeof LoginConfigSchema.infer

export const SetupStateSchema = type({
  'state?': "'initialized' | 'not_initialized'",
  'comm_prefs_missing?': type('boolean').describe('true if the comm prefs are missing.'),
  'login_config?': LoginConfigSchema,
})

export type SetupStateSchema = typeof SetupStateSchema.infer

export const AccessKeyCredentialsSchema = type({
  access_key_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('access key ID to set for user for use in integration testing.'),
  secret_access_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('secret access key to set for user for use in integration testing.'),
})

export type AccessKeyCredentialsSchema = typeof AccessKeyCredentialsSchema.infer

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
})

export type SetupSchema = typeof SetupSchema.infer

export const CommPrefsInputSchema = type({
  'firstName?': type('string').describe('the provided first name'),
  'lastName?': type('string').describe('the provided last name'),
  'email?': type('string').describe('the provided email'),
  'companyName?': type('string').describe('the provided company name'),
  'country?': type('string').describe('the provided country'),
  featureUpdates: type('boolean').describe('user preference to receive feature updates'),
  securityUpdates: type('boolean').describe('Deprecated: no longer used'),
})

export type CommPrefsInputSchema = typeof CommPrefsInputSchema.infer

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
})

export type CredentialsSchema = typeof CredentialsSchema.infer

export const CredentialsListSchema = type({
  pagination: PaginationSchema,
  results: type(CredentialsSchema).array(),
})

export type CredentialsListSchema = typeof CredentialsListSchema.infer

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
})

export type CredentialsWithSecretSchema = typeof CredentialsWithSecretSchema.infer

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
})

export type GroupSchema = typeof GroupSchema.infer

export const GroupListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupSchema).array(),
})

export type GroupListSchema = typeof GroupListSchema.infer

export const UserListSchema = type({
  pagination: PaginationSchema,
  results: type(UserSchema).array(),
})

export type UserListSchema = typeof UserListSchema.infer

export const LoginInformationSchema = type({ access_key_id: 'string', secret_access_key: 'string' })

export type LoginInformationSchema = typeof LoginInformationSchema.infer

export const ExternalLoginInformationSchema = type({
  'token_expiration_duration?': 'number.integer',
  identityRequest: type({}),
})

export type ExternalLoginInformationSchema = typeof ExternalLoginInformationSchema.infer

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
})

export type StsAuthRequestSchema = typeof StsAuthRequestSchema.infer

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
})

export type AuthenticationTokenSchema = typeof AuthenticationTokenSchema.infer

export const GroupCreationSchema = type({ id: 'string', 'description?': 'string' })

export type GroupCreationSchema = typeof GroupCreationSchema.infer

export const PolicyConditionSchema = type({ '[string]': 'string[]' }).describe(
  'Condition operator (e.g., IpAddress)',
)

export type PolicyConditionSchema = typeof PolicyConditionSchema.infer

export const StatementSchema = type({
  effect: "'allow' | 'deny'",
  resource: 'string',
  action: type('string[]').and(type('unknown[] >= 1')),
  'condition?': type({ '[string]': PolicyConditionSchema }).describe(
    'Optional conditions for when this statement applies.',
  ),
})

export type StatementSchema = typeof StatementSchema.infer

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
})

export type PolicySchema = typeof PolicySchema.infer

export const PolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(PolicySchema).array(),
})

export type PolicyListSchema = typeof PolicyListSchema.infer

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
})

export type StorageConfigSchema = typeof StorageConfigSchema.infer

export const StorageConfigListSchema = type(StorageConfigSchema).array()

export type StorageConfigListSchema = typeof StorageConfigListSchema.infer

export const VersionConfigSchema = type({
  'version?': 'string',
  'version_context?': 'string',
  'latest_version?': 'string',
  'upgrade_recommended?': 'boolean',
  'upgrade_url?': 'string',
})

export type VersionConfigSchema = typeof VersionConfigSchema.infer

export const CustomViewerSchema = type({
  name: 'string',
  url: 'string',
  'extensions?': 'string[]',
  'content_types?': 'string[]',
})

export type CustomViewerSchema = typeof CustomViewerSchema.infer

export const UIConfigSchema = type({ 'custom_viewers?': type(CustomViewerSchema).array() })

export type UIConfigSchema = typeof UIConfigSchema.infer

export const CapabilitiesConfigSchema = type({})

export type CapabilitiesConfigSchema = typeof CapabilitiesConfigSchema.infer

export const ConfigSchema = type({
  'version_config?': VersionConfigSchema,
  'storage_config?': StorageConfigSchema,
  'storage_config_list?': StorageConfigListSchema,
  'ui_config?': UIConfigSchema,
  'capabilities_config?': CapabilitiesConfigSchema,
})

export type ConfigSchema = typeof ConfigSchema.infer

export const GarbageCollectionConfigSchema = type({
  'grace_period?': type('number.integer').describe(
    'Duration in seconds. Objects created in the recent grace_period will not be collected.',
  ),
})

export type GarbageCollectionConfigSchema = typeof GarbageCollectionConfigSchema.infer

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
})

export type ActionRunSchema = typeof ActionRunSchema.infer

export const ActionRunListSchema = type({
  pagination: PaginationSchema,
  results: type(ActionRunSchema).array(),
})

export type ActionRunListSchema = typeof ActionRunListSchema.infer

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
})

export type HookRunSchema = typeof HookRunSchema.infer

export const HookRunListSchema = type({
  pagination: PaginationSchema,
  results: type(HookRunSchema).array(),
})

export type HookRunListSchema = typeof HookRunListSchema.infer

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
}).describe('location for placing an object when staging it')

export type StagingLocationSchema = typeof StagingLocationSchema.infer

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
}).describe('information about uploaded object')

export type StagingMetadataSchema = typeof StagingMetadataSchema.infer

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
})

export type GarbageCollectionPrepareResponseSchema =
  typeof GarbageCollectionPrepareResponseSchema.infer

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
})

export type PrepareGarbageCollectionCommitsStatusSchema =
  typeof PrepareGarbageCollectionCommitsStatusSchema.infer

export const PrepareGCUncommittedRequestSchema = type({ 'continuation_token?': 'string' })

export type PrepareGCUncommittedRequestSchema = typeof PrepareGCUncommittedRequestSchema.infer

export const PrepareGCUncommittedResponseSchema = type({
  run_id: 'string',
  gc_uncommitted_location: type('string').describe('location of uncommitted information data'),
  'continuation_token?': 'string',
})

export type PrepareGCUncommittedResponseSchema = typeof PrepareGCUncommittedResponseSchema.infer

export const GarbageCollectionRuleSchema = type({
  branch_id: 'string',
  retention_days: 'number.integer',
})

export type GarbageCollectionRuleSchema = typeof GarbageCollectionRuleSchema.infer

export const GarbageCollectionRulesSchema = type({
  default_retention_days: 'number.integer',
  branches: type(GarbageCollectionRuleSchema).array(),
})

export type GarbageCollectionRulesSchema = typeof GarbageCollectionRulesSchema.infer

export const BranchProtectionRuleSchema = type({
  pattern: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('fnmatch pattern for the branch name, supporting * and ? wildcards'),
})

export type BranchProtectionRuleSchema = typeof BranchProtectionRuleSchema.infer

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
})

export type ImportLocationSchema = typeof ImportLocationSchema.infer

export const ImportCreationSchema = type({
  paths: type(ImportLocationSchema).array(),
  commit: CommitCreationSchema,
  'force?': 'boolean',
})

export type ImportCreationSchema = typeof ImportCreationSchema.infer

export const RangeMetadataSchema = type({
  id: type('string').describe('ID of the range.'),
  min_key: type('string').describe('First key in the range.'),
  max_key: type('string').describe('Last key in the range.'),
  count: type('number.integer').describe('Number of records in the range.'),
  estimated_size: type('number.integer').describe('Estimated size of the range in bytes'),
})

export type RangeMetadataSchema = typeof RangeMetadataSchema.infer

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
})

export type ImportStatusSchema = typeof ImportStatusSchema.infer

export const ImportCreationResponseSchema = type({
  id: type('string').describe('The id of the import process'),
})

export type ImportCreationResponseSchema = typeof ImportCreationResponseSchema.infer

export const TaskCreationSchema = type({ id: type('string').describe('The id of the new task') })

export type TaskCreationSchema = typeof TaskCreationSchema.infer

export const MetaRangeCreationSchema = type({
  ranges: type(type(RangeMetadataSchema).array()).and(type('unknown[] >= 1')),
})

export type MetaRangeCreationSchema = typeof MetaRangeCreationSchema.infer

export const MetaRangeCreationResponseSchema = type({
  'id?': type('string').describe('The id of the created metarange'),
})

export type MetaRangeCreationResponseSchema = typeof MetaRangeCreationResponseSchema.infer

export const UpdateTokenSchema = type({ staging_token: 'string' })

export type UpdateTokenSchema = typeof UpdateTokenSchema.infer

export const StatsEventSchema = type({
  class: type('string').describe(
    'stats event class (e.g. "s3_gateway", "openapi_request", "experimental-feature", "ui-event")',
  ),
  name: type('string').describe(
    'stats event name (e.g. "put_object", "create_repository", "<experimental-feature-name>")',
  ),
  count: type('number.integer').describe('number of events of the class and name'),
})

export type StatsEventSchema = typeof StatsEventSchema.infer

export const StatsEventsListSchema = type({ events: type(StatsEventSchema).array() })

export type StatsEventsListSchema = typeof StatsEventsListSchema.infer

export const PresignMultipartUploadSchema = type({
  upload_id: 'string',
  physical_address: 'string',
  'presigned_urls?': 'string[]',
})

export type PresignMultipartUploadSchema = typeof PresignMultipartUploadSchema.infer

export const UploadPartSchema = type({ part_number: 'number.integer', etag: 'string' })

export type UploadPartSchema = typeof UploadPartSchema.infer

export const UploadPartFromSchema = type({
  physical_address: type('string').describe(
    'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
  ),
})

export type UploadPartFromSchema = typeof UploadPartFromSchema.infer

export const CopyPartSourceSchema = type({
  repository: 'string',
  ref: 'string',
  path: 'string',
  'range?': type('string')
    .and(/^bytes=((\d*-\d*,? ?)+)$/)
    .describe('Range of bytes to copy'),
})

export type CopyPartSourceSchema = typeof CopyPartSourceSchema.infer

export const UploadPartCopyFromSchema = type(UploadPartFromSchema).and(
  type({ copy_source: CopyPartSourceSchema.describe('Source of copy') }),
)

export type UploadPartCopyFromSchema = typeof UploadPartCopyFromSchema.infer

export const UploadToSchema = type({ presigned_url: 'string' })

export type UploadToSchema = typeof UploadToSchema.infer

export const CompletePresignMultipartUploadSchema = type({
  physical_address: 'string',
  parts: type(UploadPartSchema)
    .array()
    .describe('List of uploaded parts, should be ordered by ascending part number'),
  'user_metadata?': type({ '[string]': 'string' }),
  'content_type?': type('string').describe('Object media type'),
})

export type CompletePresignMultipartUploadSchema = typeof CompletePresignMultipartUploadSchema.infer

export const AbortPresignMultipartUploadSchema = type({ physical_address: 'string' })

export type AbortPresignMultipartUploadSchema = typeof AbortPresignMultipartUploadSchema.infer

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
})

export type UsageReportSchema = typeof UsageReportSchema.infer

export const InstallationUsageReportSchema = type({
  installation_id: 'string',
  reports: type(UsageReportSchema).array(),
})

export type InstallationUsageReportSchema = typeof InstallationUsageReportSchema.infer

export const ExternalPrincipalSettingsSchema = type({ '[string]': 'string' }).describe(
  'Additional settings to be consumed by the remote authenticator',
)

export type ExternalPrincipalSettingsSchema = typeof ExternalPrincipalSettingsSchema.infer

export const ExternalPrincipalSchema = type({
  id: type('string').describe(
    'A unique identifier for the external principal i.e aws:sts::123:assumed-role/role-name',
  ),
  user_id: type('string').describe('lakeFS user ID to associate with an external principal.\n'),
  'settings?': type({}),
})

export type ExternalPrincipalSchema = typeof ExternalPrincipalSchema.infer

export const ExternalPrincipalListSchema = type({
  pagination: PaginationSchema,
  results: type(ExternalPrincipalSchema).array(),
})

export type ExternalPrincipalListSchema = typeof ExternalPrincipalListSchema.infer

export const ExternalPrincipalCreationSchema = type({ 'settings?': type({}) })

export type ExternalPrincipalCreationSchema = typeof ExternalPrincipalCreationSchema.infer

export const PullRequestBasicSchema = type({
  'status?': "'open' | 'closed' | 'merged'",
  'title?': 'string',
  'description?': type('string').describe('Absent when listing pull requests.'),
})

export type PullRequestBasicSchema = typeof PullRequestBasicSchema.infer

export const PullRequestSchema = type(type(PullRequestBasicSchema).and('unknown')).and(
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

export type PullRequestSchema = typeof PullRequestSchema.infer

export const PullRequestsListSchema = type({
  pagination: PaginationSchema,
  results: type(PullRequestSchema).array(),
})

export type PullRequestsListSchema = typeof PullRequestsListSchema.infer

export const PullRequestCreationSchema = type({
  title: 'string',
  'description?': 'string',
  source_branch: 'string',
  destination_branch: 'string',
})

export type PullRequestCreationSchema = typeof PullRequestCreationSchema.infer

export const PullRequestCreationResponseSchema = type({
  id: type('string').describe('ID of the pull request'),
})

export type PullRequestCreationResponseSchema = typeof PullRequestCreationResponseSchema.infer
