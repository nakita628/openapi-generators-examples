import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PaginationSchema = Type.Object(
  {
    has_more: Type.Boolean({ description: 'Next page is available' }),
    next_offset: Type.String({ description: 'Token used to retrieve the next page' }),
    results: Type.Integer({ minimum: 0, description: 'Number of values found in the results' }),
    max_per_page: Type.Integer({ minimum: 0, description: 'Maximal number of entries per page' }),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const RepositorySchema = Type.Object(
  {
    id: Type.String(),
    creation_date: Type.Integer({ description: 'Unix Epoch in seconds' }),
    default_branch: Type.String(),
    storage_id: Type.Optional(
      Type.String({
        description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*',
      }),
    ),
    storage_namespace: Type.String({
      description:
        'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
    }),
    read_only: Type.Optional(
      Type.Boolean({
        description:
          'Whether the repository is a read-only repository- not relevant for bare repositories',
      }),
    ),
  },
  { ref: 'Repository' },
)

export type Repository = Static<typeof RepositorySchema>

export const RepositoryMetadataSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'RepositoryMetadata',
})

export type RepositoryMetadata = Static<typeof RepositoryMetadataSchema>

export const RepositoryMetadataSetSchema = Type.Object(
  { metadata: Type.Record(Type.String(), Type.String()) },
  { ref: 'RepositoryMetadataSet' },
)

export type RepositoryMetadataSet = Static<typeof RepositoryMetadataSetSchema>

export const RepositoryMetadataKeysSchema = Type.Object(
  { keys: Type.Array(Type.String({ description: 'metadata key' })) },
  { ref: 'RepositoryMetadataKeys' },
)

export type RepositoryMetadataKeys = Static<typeof RepositoryMetadataKeysSchema>

export const RepositoryListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(RepositorySchema) },
  { ref: 'RepositoryList' },
)

export type RepositoryList = Static<typeof RepositoryListSchema>

export const FindMergeBaseResultSchema = Type.Object(
  {
    source_commit_id: Type.String({ description: 'The commit ID of the merge source' }),
    destination_commit_id: Type.String({ description: 'The commit ID of the merge destination' }),
    base_commit_id: Type.String({ description: 'The commit ID of the merge base' }),
  },
  { ref: 'FindMergeBaseResult' },
)

export type FindMergeBaseResult = Static<typeof FindMergeBaseResultSchema>

export const MergeResultSchema = Type.Object({ reference: Type.String() }, { ref: 'MergeResult' })

export type MergeResult = Static<typeof MergeResultSchema>

export const RepositoryCreationSchema = Type.Object(
  {
    name: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{2,62}$' }),
    storage_id: Type.Optional(
      Type.String({
        description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*',
      }),
    ),
    storage_namespace: Type.String({
      pattern: '^(s3|gs|https?|mem|local|transient)://.*$',
      description:
        'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
      examples: ['s3://example-bucket/'],
    }),
    default_branch: Type.Optional(Type.String({ examples: ['main'] })),
    sample_data: Type.Optional(Type.Boolean({ examples: [true], default: false })),
    read_only: Type.Optional(Type.Boolean({ examples: [true], default: false })),
  },
  { ref: 'RepositoryCreation' },
)

export type RepositoryCreation = Static<typeof RepositoryCreationSchema>

export const PathListSchema = Type.Object(
  { paths: Type.Array(Type.String({ description: 'Object path' })) },
  { ref: 'PathList' },
)

export type PathList = Static<typeof PathListSchema>

export const ObjectUserMetadataSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'ObjectUserMetadata',
})

export type ObjectUserMetadata = Static<typeof ObjectUserMetadataSchema>

export const DiffObjectStatSchema = Type.Object(
  {
    checksum: Type.String(),
    mtime: Type.Integer({ description: 'Unix Epoch in seconds' }),
    content_type: Type.String({ description: 'Object media type' }),
    metadata: Type.Optional(ObjectUserMetadataSchema),
  },
  { ref: 'DiffObjectStat' },
)

export type DiffObjectStat = Static<typeof DiffObjectStatSchema>

export const ObjectStatsSchema = Type.Object(
  {
    path: Type.String(),
    path_type: Type.Union([Type.Literal('common_prefix'), Type.Literal('object')]),
    physical_address: Type.String({
      description:
        'The location of the object on the underlying object store.\nFormatted as a native URI with the object store type as scheme ("s3://...", "gs://...", etc.)\nOr, in the case of presign=true, will be an HTTP URL to be consumed via regular HTTP GET\n',
    }),
    physical_address_expiry: Type.Optional(
      Type.Integer({
        description:
          'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
      }),
    ),
    checksum: Type.String(),
    size_bytes: Type.Optional(
      Type.Integer({
        description:
          'The number of bytes in the object.  lakeFS always populates this\nfield when returning ObjectStats.  This field is optional _for\nthe client_ to supply, for instance on upload.\n',
      }),
    ),
    mtime: Type.Integer({ description: 'Unix Epoch in seconds' }),
    metadata: Type.Optional(ObjectUserMetadataSchema),
    content_type: Type.Optional(Type.String({ description: 'Object media type' })),
  },
  { ref: 'ObjectStats' },
)

export type ObjectStats = Static<typeof ObjectStatsSchema>

export const ObjectStatsListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(ObjectStatsSchema) },
  { ref: 'ObjectStatsList' },
)

export type ObjectStatsList = Static<typeof ObjectStatsListSchema>

export const UpdateObjectUserMetadataSchema = Type.Object(
  { set: ObjectUserMetadataSchema },
  { ref: 'UpdateObjectUserMetadata' },
)

export type UpdateObjectUserMetadata = Static<typeof UpdateObjectUserMetadataSchema>

export const ObjectCopyCreationSchema = Type.Object(
  {
    src_path: Type.String({ description: 'path of the copied object relative to the ref' }),
    src_ref: Type.Optional(
      Type.String({ description: 'a reference, if empty uses the provided branch as ref' }),
    ),
    force: Type.Optional(Type.Boolean({ default: false })),
    shallow: Type.Optional(
      Type.Boolean({
        description:
          'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
        default: false,
      }),
    ),
  },
  { ref: 'ObjectCopyCreation' },
)

export type ObjectCopyCreation = Static<typeof ObjectCopyCreationSchema>

export const ObjectStageCreationSchema = Type.Object(
  {
    physical_address: Type.String(),
    checksum: Type.String(),
    size_bytes: Type.Integer(),
    mtime: Type.Optional(Type.Integer({ description: 'Unix Epoch in seconds' })),
    metadata: Type.Optional(ObjectUserMetadataSchema),
    content_type: Type.Optional(Type.String({ description: 'Object media type' })),
    force: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'ObjectStageCreation' },
)

export type ObjectStageCreation = Static<typeof ObjectStageCreationSchema>

export const UnderlyingObjectPropertiesSchema = Type.Object(
  { storage_class: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'UnderlyingObjectProperties' },
)

export type UnderlyingObjectProperties = Static<typeof UnderlyingObjectPropertiesSchema>

export const RefSchema = Type.Object(
  { id: Type.String(), commit_id: Type.String() },
  { ref: 'Ref' },
)

export type Ref = Static<typeof RefSchema>

export const RefListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(RefSchema) },
  { ref: 'RefList' },
)

export type RefList = Static<typeof RefListSchema>

export const DiffSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('added'),
      Type.Literal('removed'),
      Type.Literal('changed'),
      Type.Literal('conflict'),
      Type.Literal('prefix_changed'),
    ]),
    path: Type.String(),
    path_type: Type.Union([Type.Literal('common_prefix'), Type.Literal('object')]),
    size_bytes: Type.Optional(
      Type.Integer({ description: 'represents the size of the added/changed/deleted entry' }),
    ),
    right: Type.Optional(DiffObjectStatSchema),
  },
  { ref: 'Diff' },
)

export type Diff = Static<typeof DiffSchema>

export const DiffListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(DiffSchema) },
  { ref: 'DiffList' },
)

export type DiffList = Static<typeof DiffListSchema>

export const ResetCreationSchema = Type.Object(
  {
    type: Type.Union(
      [Type.Literal('object'), Type.Literal('common_prefix'), Type.Literal('reset')],
      { description: 'What to reset according to path.' },
    ),
    path: Type.Optional(Type.String()),
    force: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'ResetCreation' },
)

export type ResetCreation = Static<typeof ResetCreationSchema>

export const CommitOverridesSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'replace the commit message' })),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'replace the metadata of the commit',
      }),
    ),
  },
  { ref: 'CommitOverrides' },
)

export type CommitOverrides = Static<typeof CommitOverridesSchema>

export const RevertCreationSchema = Type.Object(
  {
    ref: Type.String({ description: 'the commit to revert, given by a ref' }),
    commit_overrides: Type.Optional(CommitOverridesSchema),
    parent_number: Type.Integer({
      description:
        'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
    }),
    force: Type.Optional(Type.Boolean({ default: false })),
    allow_empty: Type.Optional(
      Type.Boolean({ description: 'allow empty commit (revert without changes)', default: false }),
    ),
  },
  { ref: 'RevertCreation' },
)

export type RevertCreation = Static<typeof RevertCreationSchema>

export const CherryPickCreationSchema = Type.Object(
  {
    ref: Type.String({ description: 'the commit to cherry-pick, given by a ref' }),
    parent_number: Type.Optional(
      Type.Integer({
        description:
          'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
      }),
    ),
    commit_overrides: Type.Optional(CommitOverridesSchema),
    force: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'CherryPickCreation' },
)

export type CherryPickCreation = Static<typeof CherryPickCreationSchema>

export const CommitSchema = Type.Object(
  {
    id: Type.String(),
    parents: Type.Array(Type.String()),
    committer: Type.String(),
    message: Type.String(),
    creation_date: Type.Integer({ description: 'Unix Epoch in seconds' }),
    meta_range_id: Type.String(),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    generation: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.Integer({ minimum: 0, maximum: 1 })),
  },
  { ref: 'Commit' },
)

export type Commit = Static<typeof CommitSchema>

export const CommitListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(CommitSchema) },
  { ref: 'CommitList' },
)

export type CommitList = Static<typeof CommitListSchema>

export const CommitCreationSchema = Type.Object(
  {
    message: Type.String(),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    date: Type.Optional(
      Type.Integer({
        description: 'set date to override creation date in the commit (Unix Epoch in seconds)',
      }),
    ),
    allow_empty: Type.Optional(
      Type.Boolean({ description: 'sets whether a commit can contain no changes', default: false }),
    ),
    force: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'CommitCreation' },
)

export type CommitCreation = Static<typeof CommitCreationSchema>

export const CommitRecordCreationSchema = Type.Object(
  {
    commit_id: Type.String({ description: 'id of the commit record' }),
    version: Type.Integer({ minimum: 0, maximum: 1, description: 'version of the commit record' }),
    committer: Type.String({ description: 'committer of the commit record' }),
    message: Type.String({ description: 'message of the commit record' }),
    metarange_id: Type.String({ description: 'metarange_id of the commit record' }),
    creation_date: Type.Integer({ description: 'Unix Epoch in seconds' }),
    parents: Type.Array(Type.String(), { description: 'parents of the commit record' }),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'metadata of the commit record' }),
    ),
    generation: Type.Integer({ description: 'generation of the commit record' }),
    force: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'CommitRecordCreation' },
)

export type CommitRecordCreation = Static<typeof CommitRecordCreationSchema>

export const MergeSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    strategy: Type.Optional(
      Type.String({
        description:
          "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
      }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description: 'Allow merge into a read-only branch or into a branch with the same content',
        default: false,
      }),
    ),
    allow_empty: Type.Optional(
      Type.Boolean({
        description: 'Allow merge when the branches have the same content',
        default: false,
      }),
    ),
    squash_merge: Type.Optional(
      Type.Boolean({
        description:
          "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
        default: false,
      }),
    ),
  },
  { ref: 'Merge' },
)

export type Merge = Static<typeof MergeSchema>

export const BranchCreationSchema = Type.Object(
  {
    name: Type.String(),
    source: Type.String(),
    force: Type.Optional(Type.Boolean({ default: false })),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
        default: false,
      }),
    ),
  },
  { ref: 'BranchCreation' },
)

export type BranchCreation = Static<typeof BranchCreationSchema>

export const TagCreationSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of tag to create' }),
    ref: Type.String({ description: 'the commit to tag' }),
    force: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'TagCreation', description: 'Make tag ID point at this REF.' },
)

export type TagCreation = Static<typeof TagCreationSchema>

export const TaskInfoSchema = Type.Object(
  { id: Type.String({ description: 'ID of the task' }) },
  { ref: 'TaskInfo' },
)

export type TaskInfo = Static<typeof TaskInfoSchema>

export const RefsDumpSchema = Type.Object(
  {
    commits_meta_range_id: Type.String(),
    tags_meta_range_id: Type.String(),
    branches_meta_range_id: Type.String(),
  },
  { ref: 'RefsDump' },
)

export type RefsDump = Static<typeof RefsDumpSchema>

export const RepositoryDumpStatusSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the task' }),
    done: Type.Boolean(),
    update_time: Type.String({ format: 'date-time' }),
    error: Type.Optional(Type.String()),
    refs: Type.Optional(RefsDumpSchema),
  },
  { ref: 'RepositoryDumpStatus' },
)

export type RepositoryDumpStatus = Static<typeof RepositoryDumpStatusSchema>

export const RepositoryRestoreStatusSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the task' }),
    done: Type.Boolean(),
    update_time: Type.String({ format: 'date-time' }),
    error: Type.Optional(Type.String()),
  },
  { ref: 'RepositoryRestoreStatus' },
)

export type RepositoryRestoreStatus = Static<typeof RepositoryRestoreStatusSchema>

export const RefsRestoreSchema = Type.Object(
  {
    commits_meta_range_id: Type.String(),
    tags_meta_range_id: Type.String(),
    branches_meta_range_id: Type.String(),
    force: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'RefsRestore' },
)

export type RefsRestore = Static<typeof RefsRestoreSchema>

export const StorageURISchema = Type.Object(
  { location: Type.String() },
  {
    ref: 'StorageURI',
    description: 'URI to a path in a storage provider (e.g. "s3://bucket1/path/to/object")',
  },
)

export type StorageURI = Static<typeof StorageURISchema>

export const ErrorSchema = Type.Object(
  { message: Type.String({ description: 'short message explaining the error' }) },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ObjectErrorSchema = Type.Object(
  {
    status_code: Type.Integer({ description: 'HTTP status code associated for operation on path' }),
    message: Type.String({ description: 'short message explaining status_code' }),
    path: Type.Optional(Type.String({ description: 'affected path' })),
  },
  { ref: 'ObjectError' },
)

export type ObjectError = Static<typeof ObjectErrorSchema>

export const ObjectErrorListSchema = Type.Object(
  { errors: Type.Array(ObjectErrorSchema) },
  { ref: 'ObjectErrorList' },
)

export type ObjectErrorList = Static<typeof ObjectErrorListSchema>

export const UserSchema = Type.Object(
  {
    id: Type.String({ description: 'A unique identifier for the user. Cannot be edited.' }),
    creation_date: Type.Integer({ description: 'Unix Epoch in seconds' }),
    friendly_name: Type.Optional(
      Type.String({
        description:
          'A shorter name for the user than the id. Unlike id it does not identify the user (it\nmight not be unique). Used in some places in the UI.\n',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'The email address of the user. If API authentication is enabled, this field is mandatory and will be invited to login.\nIf API authentication is disabled, this field will be ignored. All current APIAuthenticators require the email to be \nlowercase and unique, although custom authenticators may not enforce this.\n',
      }),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const CurrentUserSchema = Type.Object({ user: UserSchema }, { ref: 'CurrentUser' })

export type CurrentUser = Static<typeof CurrentUserSchema>

export const UserCreationSchema = Type.Object(
  { id: Type.String({ description: 'a unique identifier for the user.' }) },
  { ref: 'UserCreation' },
)

export type UserCreation = Static<typeof UserCreationSchema>

export const LoginConfigSchema = Type.Object(
  {
    login_failed_message: Type.Optional(
      Type.String({
        description:
          'Message to display to users who fail to login; a full sentence that is rendered\nin HTML and may contain a link to a secondary login method\n',
      }),
    ),
  },
  { ref: 'LoginConfig' },
)

export type LoginConfig = Static<typeof LoginConfigSchema>

export const SetupStateSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union([Type.Literal('initialized'), Type.Literal('not_initialized')]),
    ),
    comm_prefs_missing: Type.Optional(
      Type.Boolean({ description: 'true if the comm prefs are missing.' }),
    ),
    login_config: Type.Optional(LoginConfigSchema),
  },
  { ref: 'SetupState' },
)

export type SetupState = Static<typeof SetupStateSchema>

export const AccessKeyCredentialsSchema = Type.Object(
  {
    access_key_id: Type.String({
      minLength: 1,
      description: 'access key ID to set for user for use in integration testing.',
      examples: ['AKIAIOSFODNN7EXAMPLE'],
    }),
    secret_access_key: Type.String({
      minLength: 1,
      description: 'secret access key to set for user for use in integration testing.',
      examples: ['wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY'],
    }),
  },
  { ref: 'AccessKeyCredentials' },
)

export type AccessKeyCredentials = Static<typeof AccessKeyCredentialsSchema>

export const SetupSchema = Type.Object(
  {
    username: Type.String({ description: 'an identifier for the user (e.g. jane.doe)' }),
    key: Type.Optional(AccessKeyCredentialsSchema),
    firstName: Type.Optional(Type.String({ description: 'the provided first name' })),
    lastName: Type.Optional(Type.String({ description: 'the provided last name' })),
    email: Type.Optional(Type.String({ description: 'the provided email' })),
    companyName: Type.Optional(Type.String({ description: 'the provided company name' })),
    country: Type.Optional(Type.String({ description: 'the provided country' })),
    featureUpdates: Type.Optional(
      Type.Boolean({ description: 'user preference to receive feature updates' }),
    ),
    securityUpdates: Type.Optional(
      Type.Boolean({ description: 'Deprecated: no longer used', deprecated: true }),
    ),
  },
  { ref: 'Setup' },
)

export type Setup = Static<typeof SetupSchema>

export const CommPrefsInputSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String({ description: 'the provided first name' })),
    lastName: Type.Optional(Type.String({ description: 'the provided last name' })),
    email: Type.Optional(Type.String({ description: 'the provided email' })),
    companyName: Type.Optional(Type.String({ description: 'the provided company name' })),
    country: Type.Optional(Type.String({ description: 'the provided country' })),
    featureUpdates: Type.Boolean({ description: 'user preference to receive feature updates' }),
    securityUpdates: Type.Boolean({ description: 'Deprecated: no longer used', deprecated: true }),
  },
  { ref: 'CommPrefsInput' },
)

export type CommPrefsInput = Static<typeof CommPrefsInputSchema>

export const CredentialsSchema = Type.Object(
  {
    access_key_id: Type.String(),
    creation_date: Type.Integer({ description: 'Unix Epoch in seconds' }),
  },
  { ref: 'Credentials' },
)

export type Credentials = Static<typeof CredentialsSchema>

export const CredentialsListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(CredentialsSchema) },
  { ref: 'CredentialsList' },
)

export type CredentialsList = Static<typeof CredentialsListSchema>

export const CredentialsWithSecretSchema = Type.Object(
  {
    access_key_id: Type.String(),
    secret_access_key: Type.String(),
    creation_date: Type.Integer({ description: 'Unix Epoch in seconds' }),
  },
  { ref: 'CredentialsWithSecret' },
)

export type CredentialsWithSecret = Static<typeof CredentialsWithSecretSchema>

export const GroupSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    creation_date: Type.Integer({ description: 'Unix Epoch in seconds' }),
  },
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const GroupListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(GroupSchema) },
  { ref: 'GroupList' },
)

export type GroupList = Static<typeof GroupListSchema>

export const UserListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(UserSchema) },
  { ref: 'UserList' },
)

export type UserList = Static<typeof UserListSchema>

export const LoginInformationSchema = Type.Object(
  { access_key_id: Type.String(), secret_access_key: Type.String() },
  { ref: 'LoginInformation' },
)

export type LoginInformation = Static<typeof LoginInformationSchema>

export const ExternalLoginInformationSchema = Type.Object(
  { token_expiration_duration: Type.Optional(Type.Integer()), identityRequest: Type.Object({}) },
  { ref: 'ExternalLoginInformation' },
)

export type ExternalLoginInformation = Static<typeof ExternalLoginInformationSchema>

export const StsAuthRequestSchema = Type.Object(
  {
    code: Type.String(),
    state: Type.String(),
    redirect_uri: Type.String(),
    ttl_seconds: Type.Optional(
      Type.Integer({
        description:
          'The time-to-live for the generated token in seconds.  The default\nvalue is 3600 seconds (1 hour) maximum time allowed is 12 hours.\n',
      }),
    ),
  },
  { ref: 'StsAuthRequest' },
)

export type StsAuthRequest = Static<typeof StsAuthRequestSchema>

export const AuthenticationTokenSchema = Type.Object(
  {
    token: Type.String({ description: 'a JWT token that could be used to authenticate requests' }),
    token_expiration: Type.Optional(Type.Integer({ description: 'Unix Epoch in seconds' })),
  },
  { ref: 'AuthenticationToken' },
)

export type AuthenticationToken = Static<typeof AuthenticationTokenSchema>

export const GroupCreationSchema = Type.Object(
  { id: Type.String(), description: Type.Optional(Type.String()) },
  { ref: 'GroupCreation' },
)

export type GroupCreation = Static<typeof GroupCreationSchema>

export const PolicyConditionSchema = Type.Record(Type.String(), Type.Array(Type.String()), {
  ref: 'PolicyCondition',
  description: 'Condition operator (e.g., IpAddress)',
  examples: [{ IpAddress: ['192.168.0.1/32', '192.168.0.2/32'] }],
})

export type PolicyCondition = Static<typeof PolicyConditionSchema>

export const StatementSchema = Type.Object(
  {
    effect: Type.Union([Type.Literal('allow'), Type.Literal('deny')]),
    resource: Type.String(),
    action: Type.Array(Type.String(), { minItems: 1 }),
    condition: Type.Optional(
      Type.Record(Type.String(), PolicyConditionSchema, {
        description: 'Optional conditions for when this statement applies.',
      }),
    ),
  },
  { ref: 'Statement' },
)

export type Statement = Static<typeof StatementSchema>

export const PolicySchema = Type.Object(
  {
    id: Type.String(),
    creation_date: Type.Optional(Type.Integer({ description: 'Unix Epoch in seconds' })),
    statement: Type.Array(StatementSchema, { minItems: 1 }),
  },
  { ref: 'Policy' },
)

export type Policy = Static<typeof PolicySchema>

export const PolicyListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(PolicySchema) },
  { ref: 'PolicyList' },
)

export type PolicyList = Static<typeof PolicyListSchema>

export const StorageConfigSchema = Type.Object(
  {
    blockstore_type: Type.String(),
    blockstore_namespace_example: Type.String(),
    blockstore_namespace_ValidityRegex: Type.String(),
    default_namespace_prefix: Type.Optional(Type.String()),
    pre_sign_support: Type.Boolean(),
    pre_sign_support_ui: Type.Boolean(),
    import_support: Type.Boolean(),
    import_validity_regex: Type.String(),
    pre_sign_multipart_upload: Type.Optional(Type.Boolean()),
    blockstore_id: Type.Optional(Type.String()),
    blockstore_description: Type.Optional(Type.String()),
  },
  { ref: 'StorageConfig' },
)

export type StorageConfig = Static<typeof StorageConfigSchema>

export const StorageConfigListSchema = Type.Array(StorageConfigSchema, { ref: 'StorageConfigList' })

export type StorageConfigList = Static<typeof StorageConfigListSchema>

export const VersionConfigSchema = Type.Object(
  {
    version: Type.Optional(Type.String()),
    version_context: Type.Optional(Type.String()),
    latest_version: Type.Optional(Type.String()),
    upgrade_recommended: Type.Optional(Type.Boolean()),
    upgrade_url: Type.Optional(Type.String()),
  },
  { ref: 'VersionConfig' },
)

export type VersionConfig = Static<typeof VersionConfigSchema>

export const CustomViewerSchema = Type.Object(
  {
    name: Type.String(),
    url: Type.String(),
    extensions: Type.Optional(Type.Array(Type.String())),
    content_types: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'CustomViewer' },
)

export type CustomViewer = Static<typeof CustomViewerSchema>

export const UIConfigSchema = Type.Object(
  { custom_viewers: Type.Optional(Type.Array(CustomViewerSchema)) },
  { ref: 'UIConfig' },
)

export type UIConfig = Static<typeof UIConfigSchema>

export const CapabilitiesConfigSchema = Type.Object({}, { ref: 'CapabilitiesConfig' })

export type CapabilitiesConfig = Static<typeof CapabilitiesConfigSchema>

export const ConfigSchema = Type.Object(
  {
    version_config: Type.Optional(VersionConfigSchema),
    storage_config: Type.Optional(StorageConfigSchema),
    storage_config_list: Type.Optional(StorageConfigListSchema),
    ui_config: Type.Optional(UIConfigSchema),
    capabilities_config: Type.Optional(CapabilitiesConfigSchema),
  },
  { ref: 'Config' },
)

export type Config = Static<typeof ConfigSchema>

export const GarbageCollectionConfigSchema = Type.Object(
  {
    grace_period: Type.Optional(
      Type.Integer({
        description:
          'Duration in seconds. Objects created in the recent grace_period will not be collected.',
      }),
    ),
  },
  { ref: 'GarbageCollectionConfig' },
)

export type GarbageCollectionConfig = Static<typeof GarbageCollectionConfigSchema>

export const ActionRunSchema = Type.Object(
  {
    run_id: Type.String(),
    branch: Type.String(),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    event_type: Type.String(),
    status: Type.Union([Type.Literal('failed'), Type.Literal('completed')]),
    commit_id: Type.String(),
  },
  { ref: 'ActionRun' },
)

export type ActionRun = Static<typeof ActionRunSchema>

export const ActionRunListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(ActionRunSchema) },
  { ref: 'ActionRunList' },
)

export type ActionRunList = Static<typeof ActionRunListSchema>

export const HookRunSchema = Type.Object(
  {
    hook_run_id: Type.String(),
    action: Type.String(),
    hook_id: Type.String(),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Union([Type.Literal('failed'), Type.Literal('completed')]),
  },
  { ref: 'HookRun' },
)

export type HookRun = Static<typeof HookRunSchema>

export const HookRunListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(HookRunSchema) },
  { ref: 'HookRunList' },
)

export type HookRunList = Static<typeof HookRunListSchema>

export const StagingLocationSchema = Type.Object(
  {
    physical_address: Type.Optional(Type.String()),
    presigned_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'if presign=true is passed in the request, this field will contain a pre-signed URL to use when uploading',
        }),
        Type.Null(),
      ]),
    ),
    presigned_url_expiry: Type.Optional(
      Type.Integer({
        description:
          'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
      }),
    ),
  },
  { ref: 'StagingLocation', description: 'location for placing an object when staging it' },
)

export type StagingLocation = Static<typeof StagingLocationSchema>

export const StagingMetadataSchema = Type.Object(
  {
    staging: StagingLocationSchema,
    checksum: Type.String({
      description: 'unique identifier of object content on backing store (typically ETag)',
    }),
    size_bytes: Type.Integer(),
    user_metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    content_type: Type.Optional(Type.String({ description: 'Object media type' })),
    mtime: Type.Optional(
      Type.Integer({ description: 'Unix Epoch in seconds.  May be ignored by server.' }),
    ),
    force: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'StagingMetadata', description: 'information about uploaded object' },
)

export type StagingMetadata = Static<typeof StagingMetadataSchema>

export const GarbageCollectionPrepareResponseSchema = Type.Object(
  {
    run_id: Type.String({
      description: 'a unique identifier generated for this GC job',
      examples: ['64eaa103-d726-4a33-bcb8-7c0b4abfe09e'],
    }),
    gc_commits_location: Type.String({
      description: 'location of the resulting commits csv table (partitioned by run_id)',
      examples: ['s3://my-storage-namespace/_lakefs/retention/commits'],
    }),
    gc_addresses_location: Type.String({
      description: 'location to use for expired addresses parquet table (partitioned by run_id)',
      examples: ['s3://my-storage-namespace/_lakefs/retention/addresses'],
    }),
    gc_commits_presigned_url: Type.Optional(
      Type.String({ description: 'a presigned url to download the commits csv' }),
    ),
  },
  { ref: 'GarbageCollectionPrepareResponse' },
)

export type GarbageCollectionPrepareResponse = Static<typeof GarbageCollectionPrepareResponseSchema>

export const PrepareGarbageCollectionCommitsStatusSchema = Type.Object(
  {
    task_id: Type.String({ description: 'the id of the task preparing the GC commits' }),
    completed: Type.Boolean({
      description: 'true if the task has completed (either successfully or with an error)',
    }),
    update_time: Type.String({
      format: 'date-time',
      description: 'last time the task status was updated',
    }),
    result: Type.Optional(GarbageCollectionPrepareResponseSchema),
    error: Type.Optional(ErrorSchema),
  },
  { ref: 'PrepareGarbageCollectionCommitsStatus' },
)

export type PrepareGarbageCollectionCommitsStatus = Static<
  typeof PrepareGarbageCollectionCommitsStatusSchema
>

export const PrepareGCUncommittedRequestSchema = Type.Object(
  { continuation_token: Type.Optional(Type.String()) },
  { ref: 'PrepareGCUncommittedRequest' },
)

export type PrepareGCUncommittedRequest = Static<typeof PrepareGCUncommittedRequestSchema>

export const PrepareGCUncommittedResponseSchema = Type.Object(
  {
    run_id: Type.String(),
    gc_uncommitted_location: Type.String({
      description: 'location of uncommitted information data',
    }),
    continuation_token: Type.Optional(Type.String()),
  },
  { ref: 'PrepareGCUncommittedResponse' },
)

export type PrepareGCUncommittedResponse = Static<typeof PrepareGCUncommittedResponseSchema>

export const GarbageCollectionRuleSchema = Type.Object(
  { branch_id: Type.String(), retention_days: Type.Integer() },
  { ref: 'GarbageCollectionRule' },
)

export type GarbageCollectionRule = Static<typeof GarbageCollectionRuleSchema>

export const GarbageCollectionRulesSchema = Type.Object(
  { default_retention_days: Type.Integer(), branches: Type.Array(GarbageCollectionRuleSchema) },
  { ref: 'GarbageCollectionRules' },
)

export type GarbageCollectionRules = Static<typeof GarbageCollectionRulesSchema>

export const BranchProtectionRuleSchema = Type.Object(
  {
    pattern: Type.String({
      minLength: 1,
      description: 'fnmatch pattern for the branch name, supporting * and ? wildcards',
      examples: ['stable_*'],
    }),
  },
  { ref: 'BranchProtectionRule' },
)

export type BranchProtectionRule = Static<typeof BranchProtectionRuleSchema>

export const ImportLocationSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('common_prefix'), Type.Literal('object')], {
      description: "Path type, can either be 'common_prefix' or 'object'",
    }),
    path: Type.String({
      description:
        "A source location to a 'common_prefix' or to a single object. Must match the lakeFS installation blockstore type.",
      examples: ['s3://my-bucket/production/collections/'],
    }),
    destination: Type.String({
      description:
        "Destination for the imported objects on the branch. Must be a relative path to the branch.\nIf the type is an 'object', the destination is the exact object name under the branch.\nIf the type is a 'common_prefix', the destination is the prefix under the branch.\n",
      examples: ['collections/'],
    }),
  },
  { ref: 'ImportLocation' },
)

export type ImportLocation = Static<typeof ImportLocationSchema>

export const ImportCreationSchema = Type.Object(
  {
    paths: Type.Array(ImportLocationSchema),
    commit: CommitCreationSchema,
    force: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'ImportCreation',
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
  },
)

export type ImportCreation = Static<typeof ImportCreationSchema>

export const RangeMetadataSchema = Type.Object(
  {
    id: Type.String({
      description: 'ID of the range.',
      examples: ['480e19972a6fbe98ab8e81ae5efdfd1a29037587e91244e87abd4adefffdb01c'],
    }),
    min_key: Type.String({
      description: 'First key in the range.',
      examples: ['production/collections/some/file_1.parquet'],
    }),
    max_key: Type.String({
      description: 'Last key in the range.',
      examples: ['production/collections/some/file_8229.parquet'],
    }),
    count: Type.Integer({ description: 'Number of records in the range.' }),
    estimated_size: Type.Integer({ description: 'Estimated size of the range in bytes' }),
  },
  { ref: 'RangeMetadata' },
)

export type RangeMetadata = Static<typeof RangeMetadataSchema>

export const ImportStatusSchema = Type.Object(
  {
    completed: Type.Boolean(),
    update_time: Type.String({ format: 'date-time' }),
    ingested_objects: Type.Optional(
      Type.Integer({ description: 'Number of objects processed so far' }),
    ),
    metarange_id: Type.Optional(Type.String()),
    commit: Type.Optional(CommitSchema),
    error: Type.Optional(ErrorSchema),
  },
  { ref: 'ImportStatus' },
)

export type ImportStatus = Static<typeof ImportStatusSchema>

export const ImportCreationResponseSchema = Type.Object(
  { id: Type.String({ description: 'The id of the import process' }) },
  { ref: 'ImportCreationResponse' },
)

export type ImportCreationResponse = Static<typeof ImportCreationResponseSchema>

export const TaskCreationSchema = Type.Object(
  { id: Type.String({ description: 'The id of the new task' }) },
  { ref: 'TaskCreation' },
)

export type TaskCreation = Static<typeof TaskCreationSchema>

export const MetaRangeCreationSchema = Type.Object(
  { ranges: Type.Array(RangeMetadataSchema, { minItems: 1 }) },
  { ref: 'MetaRangeCreation' },
)

export type MetaRangeCreation = Static<typeof MetaRangeCreationSchema>

export const MetaRangeCreationResponseSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'The id of the created metarange' })) },
  { ref: 'MetaRangeCreationResponse' },
)

export type MetaRangeCreationResponse = Static<typeof MetaRangeCreationResponseSchema>

export const UpdateTokenSchema = Type.Object(
  { staging_token: Type.String() },
  { ref: 'UpdateToken' },
)

export type UpdateToken = Static<typeof UpdateTokenSchema>

export const StatsEventSchema = Type.Object(
  {
    class: Type.String({
      description:
        'stats event class (e.g. "s3_gateway", "openapi_request", "experimental-feature", "ui-event")',
    }),
    name: Type.String({
      description:
        'stats event name (e.g. "put_object", "create_repository", "<experimental-feature-name>")',
    }),
    count: Type.Integer({ description: 'number of events of the class and name' }),
  },
  { ref: 'StatsEvent' },
)

export type StatsEvent = Static<typeof StatsEventSchema>

export const StatsEventsListSchema = Type.Object(
  { events: Type.Array(StatsEventSchema) },
  { ref: 'StatsEventsList' },
)

export type StatsEventsList = Static<typeof StatsEventsListSchema>

export const PresignMultipartUploadSchema = Type.Object(
  {
    upload_id: Type.String(),
    physical_address: Type.String(),
    presigned_urls: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'PresignMultipartUpload' },
)

export type PresignMultipartUpload = Static<typeof PresignMultipartUploadSchema>

export const UploadPartSchema = Type.Object(
  { part_number: Type.Integer(), etag: Type.String() },
  { ref: 'UploadPart' },
)

export type UploadPart = Static<typeof UploadPartSchema>

export const UploadPartFromSchema = Type.Object(
  {
    physical_address: Type.String({
      description:
        'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
    }),
  },
  { ref: 'UploadPartFrom' },
)

export type UploadPartFrom = Static<typeof UploadPartFromSchema>

export const CopyPartSourceSchema = Type.Object(
  {
    repository: Type.String(),
    ref: Type.String(),
    path: Type.String(),
    range: Type.Optional(
      Type.String({ pattern: '^bytes=((\\d*-\\d*,? ?)+)$', description: 'Range of bytes to copy' }),
    ),
  },
  { ref: 'CopyPartSource' },
)

export type CopyPartSource = Static<typeof CopyPartSourceSchema>

export const UploadPartCopyFromSchema = Type.Intersect(
  [UploadPartFromSchema, Type.Object({ copy_source: CopyPartSourceSchema })],
  { ref: 'UploadPartCopyFrom' },
)

export type UploadPartCopyFrom = Static<typeof UploadPartCopyFromSchema>

export const UploadToSchema = Type.Object({ presigned_url: Type.String() }, { ref: 'UploadTo' })

export type UploadTo = Static<typeof UploadToSchema>

export const CompletePresignMultipartUploadSchema = Type.Object(
  {
    physical_address: Type.String(),
    parts: Type.Array(UploadPartSchema, {
      description: 'List of uploaded parts, should be ordered by ascending part number',
    }),
    user_metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    content_type: Type.Optional(Type.String({ description: 'Object media type' })),
  },
  { ref: 'CompletePresignMultipartUpload' },
)

export type CompletePresignMultipartUpload = Static<typeof CompletePresignMultipartUploadSchema>

export const AbortPresignMultipartUploadSchema = Type.Object(
  { physical_address: Type.String() },
  { ref: 'AbortPresignMultipartUpload' },
)

export type AbortPresignMultipartUpload = Static<typeof AbortPresignMultipartUploadSchema>

export const UsageReportSchema = Type.Object(
  { year: Type.Integer(), month: Type.Integer(), count: Type.Integer() },
  { ref: 'UsageReport' },
)

export type UsageReport = Static<typeof UsageReportSchema>

export const InstallationUsageReportSchema = Type.Object(
  { installation_id: Type.String(), reports: Type.Array(UsageReportSchema) },
  { ref: 'InstallationUsageReport' },
)

export type InstallationUsageReport = Static<typeof InstallationUsageReportSchema>

export const ExternalPrincipalSettingsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'ExternalPrincipalSettings',
  description: 'Additional settings to be consumed by the remote authenticator',
})

export type ExternalPrincipalSettings = Static<typeof ExternalPrincipalSettingsSchema>

export const ExternalPrincipalSchema = Type.Object(
  {
    id: Type.String({
      description:
        'A unique identifier for the external principal i.e aws:sts::123:assumed-role/role-name',
    }),
    user_id: Type.String({
      description: 'lakeFS user ID to associate with an external principal.\n',
    }),
    settings: Type.Optional(Type.Object({})),
  },
  { ref: 'ExternalPrincipal' },
)

export type ExternalPrincipal = Static<typeof ExternalPrincipalSchema>

export const ExternalPrincipalListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(ExternalPrincipalSchema) },
  { ref: 'ExternalPrincipalList' },
)

export type ExternalPrincipalList = Static<typeof ExternalPrincipalListSchema>

export const ExternalPrincipalCreationSchema = Type.Object(
  { settings: Type.Optional(Type.Object({})) },
  { ref: 'ExternalPrincipalCreation' },
)

export type ExternalPrincipalCreation = Static<typeof ExternalPrincipalCreationSchema>

export const PullRequestBasicSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('merged')]),
    ),
    title: Type.Optional(Type.String()),
    description: Type.Optional(Type.String({ description: 'Absent when listing pull requests.' })),
  },
  { ref: 'PullRequestBasic' },
)

export type PullRequestBasic = Static<typeof PullRequestBasicSchema>

export const PullRequestSchema = Type.Intersect(
  [
    PullRequestBasicSchema,
    Type.Any(),
    Type.Object({
      id: Type.String(),
      creation_date: Type.String({ format: 'date-time' }),
      author: Type.String(),
      source_branch: Type.String(),
      destination_branch: Type.String(),
      merged_commit_id: Type.Optional(Type.String({ description: 'the commit id of merged PRs' })),
      closed_date: Type.Optional(Type.String({ format: 'date-time' })),
    }),
  ],
  { ref: 'PullRequest' },
)

export type PullRequest = Static<typeof PullRequestSchema>

export const PullRequestsListSchema = Type.Object(
  { pagination: PaginationSchema, results: Type.Array(PullRequestSchema) },
  { ref: 'PullRequestsList' },
)

export type PullRequestsList = Static<typeof PullRequestsListSchema>

export const PullRequestCreationSchema = Type.Object(
  {
    title: Type.String(),
    description: Type.Optional(Type.String()),
    source_branch: Type.String(),
    destination_branch: Type.String(),
  },
  { ref: 'PullRequestCreation' },
)

export type PullRequestCreation = Static<typeof PullRequestCreationSchema>

export const PullRequestCreationResponseSchema = Type.Object(
  { id: Type.String({ description: 'ID of the pull request' }) },
  { ref: 'PullRequestCreationResponse' },
)

export type PullRequestCreationResponse = Static<typeof PullRequestCreationResponseSchema>

export const PaginationPrefixParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PaginationAfterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PaginationAmountParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= -1,
            () => 'must be >= -1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PaginationDelimiterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SearchStringParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IfNoneMatchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IfMatchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NoTombstoneParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const ServerErrorResponse = {
  description: 'Internal Server Error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const NotFoundResponse = {
  description: 'Resource Not Found',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const ConflictResponse = {
  description: 'Resource Conflicts With Target',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const PreconditionFailedResponse = {
  description: 'Precondition Failed',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const BadRequestResponse = {
  description: 'Bad Request',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const ValidationErrorResponse = {
  description: 'Validation Error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const NotImplementedResponse = {
  description: 'Not Implemented',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
