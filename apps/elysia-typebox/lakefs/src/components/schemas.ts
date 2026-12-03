import { t } from 'elysia'

export const PaginationSchema = t.Object({
  has_more: t.Boolean({ description: 'Next page is available' }),
  next_offset: t.String({ description: 'Token used to retrieve the next page' }),
  results: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of values found in the results',
  }),
  max_per_page: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Maximal number of entries per page',
  }),
})

export const RepositorySchema = t.Object({
  id: t.String(),
  creation_date: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix Epoch in seconds',
  }),
  default_branch: t.String(),
  storage_id: t.Optional(
    t.String({ description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*' }),
  ),
  storage_namespace: t.String({
    description:
      'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
  }),
  read_only: t.Optional(
    t.Boolean({
      description:
        'Whether the repository is a read-only repository- not relevant for bare repositories',
    }),
  ),
})

export const RepositoryMetadataSchema = t.Record(t.String(), t.String())

export const RepositoryMetadataSetSchema = t.Object({ metadata: t.Record(t.String(), t.String()) })

export const RepositoryMetadataKeysSchema = t.Object({
  keys: t.Array(t.String({ description: 'metadata key' })),
})

export const RepositoryListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RepositorySchema),
})

export const FindMergeBaseResultSchema = t.Object({
  source_commit_id: t.String({ description: 'The commit ID of the merge source' }),
  destination_commit_id: t.String({ description: 'The commit ID of the merge destination' }),
  base_commit_id: t.String({ description: 'The commit ID of the merge base' }),
})

export const MergeResultSchema = t.Object({ reference: t.String() })

export const RepositoryCreationSchema = t.Object({
  name: t.String({ pattern: '^[a-z0-9][a-z0-9-]{2,62}$' }),
  storage_id: t.Optional(
    t.String({ description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*' }),
  ),
  storage_namespace: t.String({
    pattern: '^(s3|gs|https?|mem|local|transient)://.*$',
    example: 's3://example-bucket/',
    description:
      'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
  }),
  default_branch: t.Optional(t.String({ example: 'main' })),
  sample_data: t.Optional(t.Boolean({ example: true, default: false })),
  read_only: t.Optional(t.Boolean({ example: true, default: false })),
})

export const PathListSchema = t.Object({ paths: t.Array(t.String({ description: 'Object path' })) })

export const ObjectUserMetadataSchema = t.Record(t.String(), t.String())

export const DiffObjectStatSchema = t.Object({
  checksum: t.String(),
  mtime: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix Epoch in seconds',
  }),
  content_type: t.String({ description: 'Object media type' }),
  metadata: t.Optional(ObjectUserMetadataSchema),
})

export const ObjectStatsSchema = t.Object({
  path: t.String(),
  path_type: t.UnionEnum(['common_prefix', 'object'], { default: undefined }),
  physical_address: t.String({
    description:
      'The location of the object on the underlying object store.\nFormatted as a native URI with the object store type as scheme ("s3://...", "gs://...", etc.)\nOr, in the case of presign=true, will be an HTTP URL to be consumed via regular HTTP GET\n',
  }),
  physical_address_expiry: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
    }),
  ),
  checksum: t.String(),
  size_bytes: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The number of bytes in the object.  lakeFS always populates this\nfield when returning ObjectStats.  This field is optional _for\nthe client_ to supply, for instance on upload.\n',
    }),
  ),
  mtime: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix Epoch in seconds',
  }),
  metadata: t.Optional(ObjectUserMetadataSchema),
  content_type: t.Optional(t.String({ description: 'Object media type' })),
})

export const ObjectStatsListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ObjectStatsSchema),
})

export const UpdateObjectUserMetadataSchema = t.Object({ set: ObjectUserMetadataSchema })

export const ObjectCopyCreationSchema = t.Object({
  src_path: t.String({ description: 'path of the copied object relative to the ref' }),
  src_ref: t.Optional(
    t.String({ description: 'a reference, if empty uses the provided branch as ref' }),
  ),
  force: t.Optional(t.Boolean({ default: false })),
  shallow: t.Optional(
    t.Boolean({
      description:
        'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
      default: false,
    }),
  ),
})

export const ObjectStageCreationSchema = t.Object({
  physical_address: t.String(),
  checksum: t.String(),
  size_bytes: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  mtime: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix Epoch in seconds' }),
  ),
  metadata: t.Optional(ObjectUserMetadataSchema),
  content_type: t.Optional(t.String({ description: 'Object media type' })),
  force: t.Optional(t.Boolean({ default: false })),
})

export const UnderlyingObjectPropertiesSchema = t.Object({
  storage_class: t.Optional(t.Union([t.String(), t.Null()])),
})

export const RefSchema = t.Object({ id: t.String(), commit_id: t.String() })

export const RefListSchema = t.Object({ pagination: PaginationSchema, results: t.Array(RefSchema) })

export const DiffSchema = t.Object({
  type: t.UnionEnum(['added', 'removed', 'changed', 'conflict', 'prefix_changed'], {
    default: undefined,
  }),
  path: t.String(),
  path_type: t.UnionEnum(['common_prefix', 'object'], { default: undefined }),
  size_bytes: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'represents the size of the added/changed/deleted entry',
    }),
  ),
  right: t.Optional(DiffObjectStatSchema),
})

export const DiffListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(DiffSchema),
})

export const ResetCreationSchema = t.Object({
  type: t.UnionEnum(['object', 'common_prefix', 'reset'], {
    description: 'What to reset according to path.',
    default: undefined,
  }),
  path: t.Optional(t.String()),
  force: t.Optional(t.Boolean({ default: false })),
})

export const CommitOverridesSchema = t.Object({
  message: t.Optional(t.String({ description: 'replace the commit message' })),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), { description: 'replace the metadata of the commit' }),
  ),
})

export const RevertCreationSchema = t.Object({
  ref: t.String({ description: 'the commit to revert, given by a ref' }),
  commit_overrides: t.Optional(CommitOverridesSchema),
  parent_number: t.Integer({
    maximum: 9007199254740991,
    description:
      'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
  }),
  force: t.Optional(t.Boolean({ default: false })),
  allow_empty: t.Optional(
    t.Boolean({ description: 'allow empty commit (revert without changes)', default: false }),
  ),
})

export const CherryPickCreationSchema = t.Object({
  ref: t.String({ description: 'the commit to cherry-pick, given by a ref' }),
  parent_number: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
    }),
  ),
  commit_overrides: t.Optional(CommitOverridesSchema),
  force: t.Optional(t.Boolean({ default: false })),
})

export const CommitSchema = t.Object({
  id: t.String(),
  parents: t.Array(t.String()),
  committer: t.String(),
  message: t.String(),
  creation_date: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix Epoch in seconds',
  }),
  meta_range_id: t.String(),
  metadata: t.Optional(t.Record(t.String(), t.String())),
  generation: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  version: t.Optional(t.Integer({ minimum: 0, maximum: 1 })),
})

export const CommitListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(CommitSchema),
})

export const CommitCreationSchema = t.Object({
  message: t.String(),
  metadata: t.Optional(t.Record(t.String(), t.String())),
  date: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'set date to override creation date in the commit (Unix Epoch in seconds)',
    }),
  ),
  allow_empty: t.Optional(
    t.Boolean({ description: 'sets whether a commit can contain no changes', default: false }),
  ),
  force: t.Optional(t.Boolean({ default: false })),
})

export const CommitRecordCreationSchema = t.Object({
  commit_id: t.String({ description: 'id of the commit record' }),
  version: t.Integer({ minimum: 0, maximum: 1, description: 'version of the commit record' }),
  committer: t.String({ description: 'committer of the commit record' }),
  message: t.String({ description: 'message of the commit record' }),
  metarange_id: t.String({ description: 'metarange_id of the commit record' }),
  creation_date: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix Epoch in seconds',
  }),
  parents: t.Array(t.String(), { description: 'parents of the commit record' }),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), { description: 'metadata of the commit record' }),
  ),
  generation: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'generation of the commit record',
  }),
  force: t.Optional(t.Boolean({ default: false })),
})

export const MergeSchema = t.Object({
  message: t.Optional(t.String()),
  metadata: t.Optional(t.Record(t.String(), t.String())),
  strategy: t.Optional(
    t.String({
      description:
        "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
    }),
  ),
  force: t.Optional(
    t.Boolean({
      description: 'Allow merge into a read-only branch or into a branch with the same content',
      default: false,
    }),
  ),
  allow_empty: t.Optional(
    t.Boolean({
      description: 'Allow merge when the branches have the same content',
      default: false,
    }),
  ),
  squash_merge: t.Optional(
    t.Boolean({
      description:
        "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
      default: false,
    }),
  ),
})

export const BranchCreationSchema = t.Object({
  name: t.String(),
  source: t.String(),
  force: t.Optional(t.Boolean({ default: false })),
  hidden: t.Optional(
    t.Boolean({
      description:
        'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
      default: false,
    }),
  ),
})

export const TagCreationSchema = t.Object(
  {
    id: t.String({ description: 'ID of tag to create' }),
    ref: t.String({ description: 'the commit to tag' }),
    force: t.Optional(t.Boolean({ default: false })),
  },
  { description: 'Make tag ID point at this REF.' },
)

export const TaskInfoSchema = t.Object({ id: t.String({ description: 'ID of the task' }) })

export const RefsDumpSchema = t.Object({
  commits_meta_range_id: t.String(),
  tags_meta_range_id: t.String(),
  branches_meta_range_id: t.String(),
})

export const RepositoryDumpStatusSchema = t.Object({
  id: t.String({ description: 'ID of the task' }),
  done: t.Boolean(),
  update_time: t.Date(),
  error: t.Optional(t.String()),
  refs: t.Optional(RefsDumpSchema),
})

export const RepositoryRestoreStatusSchema = t.Object({
  id: t.String({ description: 'ID of the task' }),
  done: t.Boolean(),
  update_time: t.Date(),
  error: t.Optional(t.String()),
})

export const RefsRestoreSchema = t.Object({
  commits_meta_range_id: t.String(),
  tags_meta_range_id: t.String(),
  branches_meta_range_id: t.String(),
  force: t.Optional(t.Boolean({ default: false })),
})

export const StorageURISchema = t.Object(
  { location: t.String() },
  { description: 'URI to a path in a storage provider (e.g. "s3://bucket1/path/to/object")' },
)

export const ErrorSchema = t.Object({
  message: t.String({ description: 'short message explaining the error' }),
})

export const ObjectErrorSchema = t.Object({
  status_code: t.Integer({
    maximum: 9007199254740991,
    description: 'HTTP status code associated for operation on path',
  }),
  message: t.String({ description: 'short message explaining status_code' }),
  path: t.Optional(t.String({ description: 'affected path' })),
})

export const ObjectErrorListSchema = t.Object({ errors: t.Array(ObjectErrorSchema) })

export const UserSchema = t.Object({
  id: t.String({ description: 'A unique identifier for the user. Cannot be edited.' }),
  creation_date: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix Epoch in seconds',
  }),
  friendly_name: t.Optional(
    t.String({
      description:
        'A shorter name for the user than the id. Unlike id it does not identify the user (it\nmight not be unique). Used in some places in the UI.\n',
    }),
  ),
  email: t.Optional(
    t.String({
      description:
        'The email address of the user. If API authentication is enabled, this field is mandatory and will be invited to login.\nIf API authentication is disabled, this field will be ignored. All current APIAuthenticators require the email to be \nlowercase and unique, although custom authenticators may not enforce this.\n',
    }),
  ),
})

export const CurrentUserSchema = t.Object({ user: UserSchema })

export const UserCreationSchema = t.Object({
  id: t.String({ description: 'a unique identifier for the user.' }),
})

export const LoginConfigSchema = t.Object({
  login_failed_message: t.Optional(
    t.String({
      description:
        'Message to display to users who fail to login; a full sentence that is rendered\nin HTML and may contain a link to a secondary login method\n',
    }),
  ),
})

export const SetupStateSchema = t.Object({
  state: t.Optional(t.UnionEnum(['initialized', 'not_initialized'], { default: undefined })),
  comm_prefs_missing: t.Optional(t.Boolean({ description: 'true if the comm prefs are missing.' })),
  login_config: t.Optional(LoginConfigSchema),
})

export const AccessKeyCredentialsSchema = t.Object({
  access_key_id: t.String({
    minLength: 1,
    example: 'AKIAIOSFODNN7EXAMPLE',
    description: 'access key ID to set for user for use in integration testing.',
  }),
  secret_access_key: t.String({
    minLength: 1,
    example: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
    description: 'secret access key to set for user for use in integration testing.',
  }),
})

export const SetupSchema = t.Object({
  username: t.String({ description: 'an identifier for the user (e.g. jane.doe)' }),
  key: t.Optional(AccessKeyCredentialsSchema),
  firstName: t.Optional(t.String({ description: 'the provided first name' })),
  lastName: t.Optional(t.String({ description: 'the provided last name' })),
  email: t.Optional(t.String({ description: 'the provided email' })),
  companyName: t.Optional(t.String({ description: 'the provided company name' })),
  country: t.Optional(t.String({ description: 'the provided country' })),
  featureUpdates: t.Optional(
    t.Boolean({ description: 'user preference to receive feature updates' }),
  ),
  securityUpdates: t.Optional(
    t.Boolean({ description: 'Deprecated: no longer used', deprecated: true }),
  ),
})

export const CommPrefsInputSchema = t.Object({
  firstName: t.Optional(t.String({ description: 'the provided first name' })),
  lastName: t.Optional(t.String({ description: 'the provided last name' })),
  email: t.Optional(t.String({ description: 'the provided email' })),
  companyName: t.Optional(t.String({ description: 'the provided company name' })),
  country: t.Optional(t.String({ description: 'the provided country' })),
  featureUpdates: t.Boolean({ description: 'user preference to receive feature updates' }),
  securityUpdates: t.Boolean({ description: 'Deprecated: no longer used', deprecated: true }),
})

export const CredentialsSchema = t.Object({
  access_key_id: t.String(),
  creation_date: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix Epoch in seconds',
  }),
})

export const CredentialsListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(CredentialsSchema),
})

export const CredentialsWithSecretSchema = t.Object({
  access_key_id: t.String(),
  secret_access_key: t.String(),
  creation_date: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix Epoch in seconds',
  }),
})

export const GroupSchema = t.Object({
  id: t.String(),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  creation_date: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unix Epoch in seconds',
  }),
})

export const GroupListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GroupSchema),
})

export const UserListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserSchema),
})

export const LoginInformationSchema = t.Object({
  access_key_id: t.String(),
  secret_access_key: t.String(),
})

export const ExternalLoginInformationSchema = t.Object({
  token_expiration_duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  identityRequest: t.Object({}),
})

export const StsAuthRequestSchema = t.Object({
  code: t.String(),
  state: t.String(),
  redirect_uri: t.String(),
  ttl_seconds: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The time-to-live for the generated token in seconds.  The default\nvalue is 3600 seconds (1 hour) maximum time allowed is 12 hours.\n',
    }),
  ),
})

export const AuthenticationTokenSchema = t.Object({
  token: t.String({ description: 'a JWT token that could be used to authenticate requests' }),
  token_expiration: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix Epoch in seconds' }),
  ),
})

export const GroupCreationSchema = t.Object({ id: t.String(), description: t.Optional(t.String()) })

export const PolicyConditionSchema = t.Record(t.String(), t.Array(t.String()), {
  example: { IpAddress: ['192.168.0.1/32', '192.168.0.2/32'] },
  description: 'Condition operator (e.g., IpAddress)',
})

export const StatementSchema = t.Object({
  effect: t.UnionEnum(['allow', 'deny'], { default: undefined }),
  resource: t.String(),
  action: t.Array(t.String(), { minItems: 1 }),
  condition: t.Optional(
    t.Record(t.String(), PolicyConditionSchema, {
      description: 'Optional conditions for when this statement applies.',
    }),
  ),
})

export const PolicySchema = t.Object({
  id: t.String(),
  creation_date: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix Epoch in seconds' }),
  ),
  statement: t.Array(StatementSchema, { minItems: 1 }),
})

export const PolicyListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PolicySchema),
})

export const StorageConfigSchema = t.Object({
  blockstore_type: t.String(),
  blockstore_namespace_example: t.String(),
  blockstore_namespace_ValidityRegex: t.String(),
  default_namespace_prefix: t.Optional(t.String()),
  pre_sign_support: t.Boolean(),
  pre_sign_support_ui: t.Boolean(),
  import_support: t.Boolean(),
  import_validity_regex: t.String(),
  pre_sign_multipart_upload: t.Optional(t.Boolean()),
  blockstore_id: t.Optional(t.String()),
  blockstore_description: t.Optional(t.String()),
})

export const StorageConfigListSchema = t.Array(StorageConfigSchema)

export const VersionConfigSchema = t.Object({
  version: t.Optional(t.String()),
  version_context: t.Optional(t.String()),
  latest_version: t.Optional(t.String()),
  upgrade_recommended: t.Optional(t.Boolean()),
  upgrade_url: t.Optional(t.String()),
})

export const CustomViewerSchema = t.Object({
  name: t.String(),
  url: t.String(),
  extensions: t.Optional(t.Array(t.String())),
  content_types: t.Optional(t.Array(t.String())),
})

export const UIConfigSchema = t.Object({ custom_viewers: t.Optional(t.Array(CustomViewerSchema)) })

export const CapabilitiesConfigSchema = t.Object({})

export const ConfigSchema = t.Object({
  version_config: t.Optional(VersionConfigSchema),
  storage_config: t.Optional(StorageConfigSchema),
  storage_config_list: t.Optional(StorageConfigListSchema),
  ui_config: t.Optional(UIConfigSchema),
  capabilities_config: t.Optional(CapabilitiesConfigSchema),
})

export const GarbageCollectionConfigSchema = t.Object({
  grace_period: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Duration in seconds. Objects created in the recent grace_period will not be collected.',
    }),
  ),
})

export const ActionRunSchema = t.Object({
  run_id: t.String(),
  branch: t.String(),
  start_time: t.Date(),
  end_time: t.Optional(t.Date()),
  event_type: t.String(),
  status: t.UnionEnum(['failed', 'completed'], { default: undefined }),
  commit_id: t.String(),
})

export const ActionRunListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ActionRunSchema),
})

export const HookRunSchema = t.Object({
  hook_run_id: t.String(),
  action: t.String(),
  hook_id: t.String(),
  start_time: t.Date(),
  end_time: t.Optional(t.Date()),
  status: t.UnionEnum(['failed', 'completed'], { default: undefined }),
})

export const HookRunListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(HookRunSchema),
})

export const StagingLocationSchema = t.Object(
  {
    physical_address: t.Optional(t.String()),
    presigned_url: t.Optional(
      t.Union([
        t.String({
          description:
            'if presign=true is passed in the request, this field will contain a pre-signed URL to use when uploading',
        }),
        t.Null(),
      ]),
    ),
    presigned_url_expiry: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'If present and nonzero, physical_address is a pre-signed URL and\nwill expire at this Unix Epoch time.  This will be shorter than\nthe pre-signed URL lifetime if an authentication token is about\nto expire.\n\nThis field is *optional*.\n',
      }),
    ),
  },
  { description: 'location for placing an object when staging it' },
)

export const StagingMetadataSchema = t.Object(
  {
    staging: StagingLocationSchema,
    checksum: t.String({
      description: 'unique identifier of object content on backing store (typically ETag)',
    }),
    size_bytes: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_metadata: t.Optional(t.Record(t.String(), t.String())),
    content_type: t.Optional(t.String({ description: 'Object media type' })),
    mtime: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix Epoch in seconds.  May be ignored by server.',
      }),
    ),
    force: t.Optional(t.Boolean({ default: false })),
  },
  { description: 'information about uploaded object' },
)

export const GarbageCollectionPrepareResponseSchema = t.Object({
  run_id: t.String({
    example: '64eaa103-d726-4a33-bcb8-7c0b4abfe09e',
    description: 'a unique identifier generated for this GC job',
  }),
  gc_commits_location: t.String({
    example: 's3://my-storage-namespace/_lakefs/retention/commits',
    description: 'location of the resulting commits csv table (partitioned by run_id)',
  }),
  gc_addresses_location: t.String({
    example: 's3://my-storage-namespace/_lakefs/retention/addresses',
    description: 'location to use for expired addresses parquet table (partitioned by run_id)',
  }),
  gc_commits_presigned_url: t.Optional(
    t.String({ description: 'a presigned url to download the commits csv' }),
  ),
})

export const PrepareGarbageCollectionCommitsStatusSchema = t.Object({
  task_id: t.String({ description: 'the id of the task preparing the GC commits' }),
  completed: t.Boolean({
    description: 'true if the task has completed (either successfully or with an error)',
  }),
  update_time: t.Date({ description: 'last time the task status was updated' }),
  result: t.Optional(GarbageCollectionPrepareResponseSchema),
  error: t.Optional(ErrorSchema),
})

export const PrepareGCUncommittedRequestSchema = t.Object({
  continuation_token: t.Optional(t.String()),
})

export const PrepareGCUncommittedResponseSchema = t.Object({
  run_id: t.String(),
  gc_uncommitted_location: t.String({ description: 'location of uncommitted information data' }),
  continuation_token: t.Optional(t.String()),
})

export const GarbageCollectionRuleSchema = t.Object({
  branch_id: t.String(),
  retention_days: t.Integer({ maximum: 9007199254740991 }),
})

export const GarbageCollectionRulesSchema = t.Object({
  default_retention_days: t.Integer({ maximum: 9007199254740991 }),
  branches: t.Array(GarbageCollectionRuleSchema),
})

export const BranchProtectionRuleSchema = t.Object({
  pattern: t.String({
    minLength: 1,
    example: 'stable_*',
    description: 'fnmatch pattern for the branch name, supporting * and ? wildcards',
  }),
})

export const ImportLocationSchema = t.Object({
  type: t.UnionEnum(['common_prefix', 'object'], {
    description: "Path type, can either be 'common_prefix' or 'object'",
    default: undefined,
  }),
  path: t.String({
    example: 's3://my-bucket/production/collections/',
    description:
      "A source location to a 'common_prefix' or to a single object. Must match the lakeFS installation blockstore type.",
  }),
  destination: t.String({
    example: 'collections/',
    description:
      "Destination for the imported objects on the branch. Must be a relative path to the branch.\nIf the type is an 'object', the destination is the exact object name under the branch.\nIf the type is a 'common_prefix', the destination is the prefix under the branch.\n",
  }),
})

export const ImportCreationSchema = t.Object(
  {
    paths: t.Array(ImportLocationSchema),
    commit: CommitCreationSchema,
    force: t.Optional(t.Boolean({ default: false })),
  },
  {
    example: {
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
  },
)

export const RangeMetadataSchema = t.Object({
  id: t.String({
    example: '480e19972a6fbe98ab8e81ae5efdfd1a29037587e91244e87abd4adefffdb01c',
    description: 'ID of the range.',
  }),
  min_key: t.String({
    example: 'production/collections/some/file_1.parquet',
    description: 'First key in the range.',
  }),
  max_key: t.String({
    example: 'production/collections/some/file_8229.parquet',
    description: 'Last key in the range.',
  }),
  count: t.Integer({ maximum: 9007199254740991, description: 'Number of records in the range.' }),
  estimated_size: t.Integer({
    maximum: 9007199254740991,
    description: 'Estimated size of the range in bytes',
  }),
})

export const ImportStatusSchema = t.Object({
  completed: t.Boolean(),
  update_time: t.Date(),
  ingested_objects: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of objects processed so far',
    }),
  ),
  metarange_id: t.Optional(t.String()),
  commit: t.Optional(CommitSchema),
  error: t.Optional(ErrorSchema),
})

export const ImportCreationResponseSchema = t.Object({
  id: t.String({ description: 'The id of the import process' }),
})

export const TaskCreationSchema = t.Object({
  id: t.String({ description: 'The id of the new task' }),
})

export const MetaRangeCreationSchema = t.Object({
  ranges: t.Array(RangeMetadataSchema, { minItems: 1 }),
})

export const MetaRangeCreationResponseSchema = t.Object({
  id: t.Optional(t.String({ description: 'The id of the created metarange' })),
})

export const UpdateTokenSchema = t.Object({ staging_token: t.String() })

export const StatsEventSchema = t.Object({
  class: t.String({
    description:
      'stats event class (e.g. "s3_gateway", "openapi_request", "experimental-feature", "ui-event")',
  }),
  name: t.String({
    description:
      'stats event name (e.g. "put_object", "create_repository", "<experimental-feature-name>")',
  }),
  count: t.Integer({
    maximum: 9007199254740991,
    description: 'number of events of the class and name',
  }),
})

export const StatsEventsListSchema = t.Object({ events: t.Array(StatsEventSchema) })

export const PresignMultipartUploadSchema = t.Object({
  upload_id: t.String(),
  physical_address: t.String(),
  presigned_urls: t.Optional(t.Array(t.String())),
})

export const UploadPartSchema = t.Object({
  part_number: t.Integer({ maximum: 9007199254740991 }),
  etag: t.String(),
})

export const UploadPartFromSchema = t.Object({
  physical_address: t.String({
    description:
      'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
  }),
})

export const CopyPartSourceSchema = t.Object({
  repository: t.String(),
  ref: t.String(),
  path: t.String(),
  range: t.Optional(
    t.String({ pattern: '^bytes=((\\d*-\\d*,? ?)+)$', description: 'Range of bytes to copy' }),
  ),
})

export const UploadPartCopyFromSchema = t.Intersect([
  UploadPartFromSchema,
  t.Object({ copy_source: CopyPartSourceSchema }),
])

export const UploadToSchema = t.Object({ presigned_url: t.String() })

export const CompletePresignMultipartUploadSchema = t.Object({
  physical_address: t.String(),
  parts: t.Array(UploadPartSchema, {
    description: 'List of uploaded parts, should be ordered by ascending part number',
  }),
  user_metadata: t.Optional(t.Record(t.String(), t.String())),
  content_type: t.Optional(t.String({ description: 'Object media type' })),
})

export const AbortPresignMultipartUploadSchema = t.Object({ physical_address: t.String() })

export const UsageReportSchema = t.Object({
  year: t.Integer({ maximum: 9007199254740991 }),
  month: t.Integer({ maximum: 9007199254740991 }),
  count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const InstallationUsageReportSchema = t.Object({
  installation_id: t.String(),
  reports: t.Array(UsageReportSchema),
})

export const ExternalPrincipalSettingsSchema = t.Record(t.String(), t.String(), {
  description: 'Additional settings to be consumed by the remote authenticator',
})

export const ExternalPrincipalSchema = t.Object({
  id: t.String({
    description:
      'A unique identifier for the external principal i.e aws:sts::123:assumed-role/role-name',
  }),
  user_id: t.String({ description: 'lakeFS user ID to associate with an external principal.\n' }),
  settings: t.Optional(t.Object({})),
})

export const ExternalPrincipalListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ExternalPrincipalSchema),
})

export const ExternalPrincipalCreationSchema = t.Object({ settings: t.Optional(t.Object({})) })

export const PullRequestBasicSchema = t.Object({
  status: t.Optional(t.UnionEnum(['open', 'closed', 'merged'], { default: undefined })),
  title: t.Optional(t.String()),
  description: t.Optional(t.String({ description: 'Absent when listing pull requests.' })),
})

export const PullRequestSchema = t.Intersect([
  PullRequestBasicSchema,
  t.Unknown(),
  t.Object({
    id: t.String(),
    creation_date: t.Date(),
    author: t.String(),
    source_branch: t.String(),
    destination_branch: t.String(),
    merged_commit_id: t.Optional(t.String({ description: 'the commit id of merged PRs' })),
    closed_date: t.Optional(t.Date()),
  }),
])

export const PullRequestsListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PullRequestSchema),
})

export const PullRequestCreationSchema = t.Object({
  title: t.String(),
  description: t.Optional(t.String()),
  source_branch: t.String(),
  destination_branch: t.String(),
})

export const PullRequestCreationResponseSchema = t.Object({
  id: t.String({ description: 'ID of the pull request' }),
})
