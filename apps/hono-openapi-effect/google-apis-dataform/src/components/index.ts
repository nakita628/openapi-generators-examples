import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const TargetSchema = Schema.Struct({
  database: Schema.optionalKey(
    Schema.String.annotate({ description: "The action's database (Google Cloud project ID) ." }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "The action's name, within `database` and `schema`." }),
  ),
  schema: Schema.optionalKey(
    Schema.String.annotate({
      description: "The action's schema (BigQuery dataset ID), within `database`.",
    }),
  ),
})
  .annotate({
    description:
      'Represents an action identifier. If the action writes output, the output will be written to the referenced database object.',
  })
  .annotate({ identifier: 'Target' })

export type Target = Schema.Schema.Type<typeof TargetSchema>

export const ColumnDescriptorSchema = Schema.Struct({
  bigqueryPolicyTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of BigQuery policy tags that will be applied to the column.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A textual description of the column.' }),
  ),
  path: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The identifier for the column. Each entry in `path` represents one level of nesting.',
    }),
  ),
})
  .annotate({ description: 'Describes a column.' })
  .annotate({ identifier: 'ColumnDescriptor' })

export type ColumnDescriptor = Schema.Schema.Type<typeof ColumnDescriptorSchema>

export const RelationDescriptorSchema = Schema.Struct({
  bigqueryLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A set of BigQuery labels that should be applied to the relation.',
    }),
  ),
  columns: Schema.optionalKey(
    Schema.Array(ColumnDescriptorSchema).annotate({
      description: 'A list of descriptions of columns within the relation.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A text description of the relation.' }),
  ),
})
  .annotate({ description: 'Describes a relation and its columns.' })
  .annotate({ identifier: 'RelationDescriptor' })

export type RelationDescriptor = Schema.Schema.Type<typeof RelationDescriptorSchema>

export const AssertionSchema = Schema.Struct({
  dependencyTargets: Schema.optionalKey(
    Schema.Array(TargetSchema).annotate({
      description: 'A list of actions that this action depends on.',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this action is disabled (i.e. should not be run).',
    }),
  ),
  parentAction: Schema.optionalKey(
    TargetSchema.annotate({
      description:
        'The parent action of this assertion. Only set if this assertion was automatically generated.',
    }),
  ),
  relationDescriptor: Schema.optionalKey(
    RelationDescriptorSchema.annotate({
      description: "Descriptor for the assertion's automatically-generated view and its columns.",
    }),
  ),
  selectQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SELECT query which must return zero rows in order for this assertion to succeed.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Arbitrary, user-defined tags on this action.',
    }),
  ),
})
  .annotate({
    description: 'Represents an assertion upon a SQL query which is required return zero rows.',
  })
  .annotate({ identifier: 'Assertion' })

export type Assertion = Schema.Schema.Type<typeof AssertionSchema>

export const BigQueryActionSchema = Schema.Struct({
  sqlScript: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The generated BigQuery SQL script that will be executed.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Represents a workflow action that will run against BigQuery.' })
  .annotate({ identifier: 'BigQueryAction' })

export type BigQueryAction = Schema.Schema.Type<typeof BigQueryActionSchema>

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
})
  .annotate({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })
  .annotate({ identifier: 'Expr' })

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
})
  .annotate({ description: 'Associates `members`, or principals, with a `role`.' })
  .annotate({ identifier: 'Binding' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const CancelWorkflowInvocationRequestSchema = Schema.Struct({})
  .annotate({ description: '`CancelWorkflowInvocation` request message.' })
  .annotate({ identifier: 'CancelWorkflowInvocationRequest' })

export type CancelWorkflowInvocationRequest = Schema.Schema.Type<
  typeof CancelWorkflowInvocationRequestSchema
>

export const CodeCompilationConfigSchema = Schema.Struct({
  assertionSchema: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The default schema (BigQuery dataset ID) for assertions.',
    }),
  ),
  databaseSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The suffix that should be appended to all database (Google Cloud project ID) names.',
    }),
  ),
  defaultDatabase: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The default database (Google Cloud project ID).',
    }),
  ),
  defaultLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The default BigQuery location to use. Defaults to "US". See the BigQuery docs for a full list of locations: https://cloud.google.com/bigquery/docs/locations.',
    }),
  ),
  defaultSchema: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The default schema (BigQuery dataset ID).' }),
  ),
  schemaSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
    }),
  ),
  tablePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The prefix that should be prepended to all table names.',
    }),
  ),
  vars: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. User-defined variables that are made available to project code during compilation.',
    }),
  ),
})
  .annotate({ description: 'Configures various aspects of Dataform code compilation.' })
  .annotate({ identifier: 'CodeCompilationConfig' })

export type CodeCompilationConfig = Schema.Schema.Type<typeof CodeCompilationConfigSchema>

export const CommitAuthorSchema = Schema.Struct({
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. The commit author's email address." }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. The commit author's name." }),
  ),
})
  .annotate({ description: 'Represents the author of a Git commit.' })
  .annotate({ identifier: 'CommitAuthor' })

export type CommitAuthor = Schema.Schema.Type<typeof CommitAuthorSchema>

export const CommitWorkspaceChangesRequestSchema = Schema.Struct({
  author: Schema.optionalKey(
    CommitAuthorSchema.annotate({ description: "Required. The commit's author." }),
  ),
  commitMessage: Schema.optionalKey(
    Schema.String.annotate({ description: "Optional. The commit's message." }),
  ),
  paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Full file paths to commit including filename, rooted at workspace root. If left empty, all files will be committed.',
    }),
  ),
})
  .annotate({ description: '`CommitWorkspaceChanges` request message.' })
  .annotate({ identifier: 'CommitWorkspaceChangesRequest' })

export type CommitWorkspaceChangesRequest = Schema.Schema.Type<
  typeof CommitWorkspaceChangesRequestSchema
>

export const CompilationErrorSchema = Schema.Struct({
  actionTarget: Schema.optionalKey(
    TargetSchema.annotate({
      description:
        'Output only. The identifier of the action where this error occurred, if available.',
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The error's top level message.",
      readOnly: true,
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The path of the file where this error occurred, if available, relative to the project root.',
      readOnly: true,
    }),
  ),
  stack: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The error's full stack trace.",
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'An error encountered when attempting to compile a Dataform project.' })
  .annotate({ identifier: 'CompilationError' })

export type CompilationError = Schema.Schema.Type<typeof CompilationErrorSchema>

export const CompilationResultSchema = Schema.Struct({
  codeCompilationConfig: Schema.optionalKey(
    CodeCompilationConfigSchema.annotate({
      description:
        'Immutable. If set, fields of `code_compilation_config` override the default compilation settings that are specified in dataform.json.',
    }),
  ),
  compilationErrors: Schema.optionalKey(
    Schema.Array(CompilationErrorSchema).annotate({
      description: 'Output only. Errors encountered during project compilation.',
      readOnly: true,
    }),
  ),
  dataformCoreVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The version of `@dataform/core` that was used for compilation.',
      readOnly: true,
    }),
  ),
  gitCommitish: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The compilation result's name.",
      readOnly: true,
    }),
  ),
  releaseConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Immutable. The name of the release config to compile. The release config's 'current_compilation_result' field will be updated to this compilation result. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.",
    }),
  ),
  resolvedGitCommitSha: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The fully resolved Git commit SHA of the code that was compiled. Not set for compilation results whose source is a workspace.',
      readOnly: true,
    }),
  ),
  workspace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The name of the workspace to compile. Must be in the format `projects/*/locations/*/repositories/*/workspaces/*`.',
    }),
  ),
})
  .annotate({ description: 'Represents the result of compiling a Dataform project.' })
  .annotate({ identifier: 'CompilationResult' })

export type CompilationResult = Schema.Schema.Type<typeof CompilationResultSchema>

export const DeclarationSchema = Schema.Struct({
  relationDescriptor: Schema.optionalKey(
    RelationDescriptorSchema.annotate({
      description:
        "Descriptor for the relation and its columns. Used as documentation only, i.e. values here will result in no changes to the relation's metadata.",
    }),
  ),
})
  .annotate({
    description:
      'Represents a relation which is not managed by Dataform but which may be referenced by Dataform actions.',
  })
  .annotate({ identifier: 'Declaration' })

export type Declaration = Schema.Schema.Type<typeof DeclarationSchema>

export const OperationsSchema = Schema.Struct({
  dependencyTargets: Schema.optionalKey(
    Schema.Array(TargetSchema).annotate({
      description: 'A list of actions that this action depends on.',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this action is disabled (i.e. should not be run).',
    }),
  ),
  hasOutput: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether these operations produce an output relation.',
    }),
  ),
  queries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of arbitrary SQL statements that will be executed without alteration.',
    }),
  ),
  relationDescriptor: Schema.optionalKey(
    RelationDescriptorSchema.annotate({
      description:
        'Descriptor for any output relation and its columns. Only set if `has_output` is true.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Arbitrary, user-defined tags on this action.',
    }),
  ),
})
  .annotate({ description: 'Represents a list of arbitrary database operations.' })
  .annotate({ identifier: 'Operations' })

export type Operations = Schema.Schema.Type<typeof OperationsSchema>

export const IncrementalTableConfigSchema = Schema.Struct({
  incrementalPostOperations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'SQL statements to be executed after inserting new rows into the relation.',
    }),
  ),
  incrementalPreOperations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'SQL statements to be executed before inserting new rows into the relation.',
    }),
  ),
  incrementalSelectQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SELECT query which returns rows which should be inserted into the relation if it already exists and is not being refreshed.',
    }),
  ),
  refreshDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this table should be protected from being refreshed.',
    }),
  ),
  uniqueKeyParts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of columns or SQL expressions used to define row uniqueness. If any duplicates are discovered (as defined by `unique_key_parts`), only the newly selected rows (as defined by `incremental_select_query`) will be included in the relation.',
    }),
  ),
  updatePartitionFilter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A SQL expression conditional used to limit the set of existing rows considered for a merge operation (see `unique_key_parts` for more information).',
    }),
  ),
})
  .annotate({ description: 'Contains settings for relations of type `INCREMENTAL_TABLE`.' })
  .annotate({ identifier: 'IncrementalTableConfig' })

export type IncrementalTableConfig = Schema.Schema.Type<typeof IncrementalTableConfigSchema>

export const RelationSchema = Schema.Struct({
  additionalOptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional options that will be provided as key/value pairs into the options clause of a create table/view statement. See https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language for more information on which options are supported.',
    }),
  ),
  clusterExpressions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of columns or SQL expressions used to cluster the table.',
    }),
  ),
  dependencyTargets: Schema.optionalKey(
    Schema.Array(TargetSchema).annotate({
      description: 'A list of actions that this action depends on.',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this action is disabled (i.e. should not be run).',
    }),
  ),
  incrementalTableConfig: Schema.optionalKey(
    IncrementalTableConfigSchema.annotate({
      description:
        'Configures `INCREMENTAL_TABLE` settings for this relation. Only set if `relation_type` is `INCREMENTAL_TABLE`.',
    }),
  ),
  partitionExpirationDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Sets the partition expiration in days.',
    }),
  ),
  partitionExpression: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SQL expression used to partition the relation.' }),
  ),
  postOperations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'SQL statements to be executed after creating the relation.',
    }),
  ),
  preOperations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'SQL statements to be executed before creating the relation.',
    }),
  ),
  relationDescriptor: Schema.optionalKey(
    RelationDescriptorSchema.annotate({
      description: 'Descriptor for the relation and its columns.',
    }),
  ),
  relationType: Schema.optionalKey(
    Schema.Literals([
      'RELATION_TYPE_UNSPECIFIED',
      'TABLE',
      'VIEW',
      'INCREMENTAL_TABLE',
      'MATERIALIZED_VIEW',
    ]).annotate({ description: 'The type of this relation.' }),
  ),
  requirePartitionFilter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether queries on this table must include a predicate filter that filters on the partitioning column.',
    }),
  ),
  selectQuery: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The SELECT query which returns rows which this relation should contain.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Arbitrary, user-defined tags on this action.',
    }),
  ),
})
  .annotate({ description: 'Represents a database relation.' })
  .annotate({ identifier: 'Relation' })

export type Relation = Schema.Schema.Type<typeof RelationSchema>

export const CompilationResultActionSchema = Schema.Struct({
  assertion: Schema.optionalKey(
    AssertionSchema.annotate({ description: 'The assertion executed by this action.' }),
  ),
  canonicalTarget: Schema.optionalKey(
    TargetSchema.annotate({
      description:
        "The action's identifier if the project had been compiled without any overrides configured. Unique within the compilation result.",
    }),
  ),
  declaration: Schema.optionalKey(
    DeclarationSchema.annotate({ description: 'The declaration declared by this action.' }),
  ),
  filePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full path including filename in which this action is located, relative to the workspace root.',
    }),
  ),
  operations: Schema.optionalKey(
    OperationsSchema.annotate({ description: 'The database operations executed by this action.' }),
  ),
  relation: Schema.optionalKey(
    RelationSchema.annotate({
      description: 'The database relation created/updated by this action.',
    }),
  ),
  target: Schema.optionalKey(
    TargetSchema.annotate({
      description: "This action's identifier. Unique within the compilation result.",
    }),
  ),
})
  .annotate({ description: 'Represents a single Dataform action in a compilation result.' })
  .annotate({ identifier: 'CompilationResultAction' })

export type CompilationResultAction = Schema.Schema.Type<typeof CompilationResultActionSchema>

export const DirectoryEntrySchema = Schema.Struct({
  directory: Schema.optionalKey(
    Schema.String.annotate({ description: 'A child directory in the directory.' }),
  ),
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file in the directory.' })),
})
  .annotate({ description: 'Represents a single entry in a directory.' })
  .annotate({ identifier: 'DirectoryEntry' })

export type DirectoryEntry = Schema.Schema.Type<typeof DirectoryEntrySchema>

export const EmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const FetchFileDiffResponseSchema = Schema.Struct({
  formattedDiff: Schema.optionalKey(
    Schema.String.annotate({ description: 'The raw formatted Git diff for the file.' }),
  ),
})
  .annotate({ description: '`FetchFileDiff` response message.' })
  .annotate({ identifier: 'FetchFileDiffResponse' })

export type FetchFileDiffResponse = Schema.Schema.Type<typeof FetchFileDiffResponseSchema>

export const UncommittedFileChangeSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: "The file's full path including filename, relative to the workspace root.",
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ADDED',
      'DELETED',
      'MODIFIED',
      'HAS_CONFLICTS',
    ]).annotate({ description: 'Indicates the status of the file.' }),
  ),
})
  .annotate({ description: 'Represents the Git state of a file with uncommitted changes.' })
  .annotate({ identifier: 'UncommittedFileChange' })

export type UncommittedFileChange = Schema.Schema.Type<typeof UncommittedFileChangeSchema>

export const FetchFileGitStatusesResponseSchema = Schema.Struct({
  uncommittedFileChanges: Schema.optionalKey(
    Schema.Array(UncommittedFileChangeSchema).annotate({
      description:
        'A list of all files which have uncommitted Git changes. There will only be a single entry for any given file.',
    }),
  ),
})
  .annotate({ description: '`FetchFileGitStatuses` response message.' })
  .annotate({ identifier: 'FetchFileGitStatusesResponse' })

export type FetchFileGitStatusesResponse = Schema.Schema.Type<
  typeof FetchFileGitStatusesResponseSchema
>

export const FetchGitAheadBehindResponseSchema = Schema.Struct({
  commitsAhead: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of commits in the remote branch that are not in the workspace.',
    }),
  ),
  commitsBehind: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of commits in the workspace that are not in the remote branch.',
    }),
  ),
})
  .annotate({ description: '`FetchGitAheadBehind` response message.' })
  .annotate({ identifier: 'FetchGitAheadBehindResponse' })

export type FetchGitAheadBehindResponse = Schema.Schema.Type<
  typeof FetchGitAheadBehindResponseSchema
>

export const FetchRemoteBranchesResponseSchema = Schema.Struct({
  branches: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "The remote repository's branch names." }),
  ),
})
  .annotate({ description: '`FetchRemoteBranches` response message.' })
  .annotate({ identifier: 'FetchRemoteBranchesResponse' })

export type FetchRemoteBranchesResponse = Schema.Schema.Type<
  typeof FetchRemoteBranchesResponseSchema
>

export const GitRemoteSettingsSchema = Schema.Struct({
  authenticationTokenSecretVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the Secret Manager secret version to use as an authentication token for Git operations. Must be in the format `projects/*/secrets/*/versions/*`.',
    }),
  ),
  defaultBranch: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. The Git remote's default branch name." }),
  ),
  tokenStatus: Schema.optionalKey(
    Schema.Literals(['TOKEN_STATUS_UNSPECIFIED', 'NOT_FOUND', 'INVALID', 'VALID']).annotate({
      description: 'Output only. Indicates the status of the Git access token.',
      readOnly: true,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. The Git remote's URL." }),
  ),
})
  .annotate({ description: 'Controls Git remote configuration for a repository.' })
  .annotate({ identifier: 'GitRemoteSettings' })

export type GitRemoteSettings = Schema.Schema.Type<typeof GitRemoteSettingsSchema>

export const InstallNpmPackagesRequestSchema = Schema.Struct({})
  .annotate({ description: '`InstallNpmPackages` request message.' })
  .annotate({ identifier: 'InstallNpmPackagesRequest' })

export type InstallNpmPackagesRequest = Schema.Schema.Type<typeof InstallNpmPackagesRequestSchema>

export const InstallNpmPackagesResponseSchema = Schema.Struct({})
  .annotate({ description: '`InstallNpmPackages` response message.' })
  .annotate({ identifier: 'InstallNpmPackagesResponse' })

export type InstallNpmPackagesResponse = Schema.Schema.Type<typeof InstallNpmPackagesResponseSchema>

export const IntervalSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
    }),
  ),
})
  .annotate({
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  })
  .annotate({ identifier: 'Interval' })

export type Interval = Schema.Schema.Type<typeof IntervalSchema>

export const InvocationConfigSchema = Schema.Struct({
  fullyRefreshIncrementalTablesEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. When set to true, any incremental tables will be fully refreshed.',
    }),
  ),
  includedTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Optional. The set of tags to include.' }),
  ),
  includedTargets: Schema.optionalKey(
    Schema.Array(TargetSchema).annotate({
      description: 'Optional. The set of action identifiers to include.',
    }),
  ),
  transitiveDependenciesIncluded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. When set to true, transitive dependencies of included actions will be executed.',
    }),
  ),
  transitiveDependentsIncluded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. When set to true, transitive dependents of included actions will be executed.',
    }),
  ),
})
  .annotate({
    description:
      'Includes various configuration options for a workflow invocation. If both `included_targets` and `included_tags` are unset, all actions will be included.',
  })
  .annotate({ identifier: 'InvocationConfig' })

export type InvocationConfig = Schema.Schema.Type<typeof InvocationConfigSchema>

export const ListCompilationResultsResponseSchema = Schema.Struct({
  compilationResults: Schema.optionalKey(
    Schema.Array(CompilationResultSchema).annotate({ description: 'List of compilation results.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations which could not be reached.' }),
  ),
})
  .annotate({ description: '`ListCompilationResults` response message.' })
  .annotate({ identifier: 'ListCompilationResultsResponse' })

export type ListCompilationResultsResponse = Schema.Schema.Type<
  typeof ListCompilationResultsResponseSchema
>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
})
  .annotate({ description: 'A resource that represents Google Cloud Platform location.' })
  .annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
})
  .annotate({ description: 'The response message for Locations.ListLocations.' })
  .annotate({ identifier: 'ListLocationsResponse' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
})
  .annotate({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const ScheduledReleaseRecordSchema = Schema.Struct({
  compilationResult: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the created compilation result, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
    }),
  ),
  errorStatus: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'The error status encountered upon this attempt to create the compilation result, if the attempt was unsuccessful.',
    }),
  ),
  releaseTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of this release attempt.' }),
  ),
})
  .annotate({
    description: 'A record of an attempt to create a compilation result for this release config.',
  })
  .annotate({ identifier: 'ScheduledReleaseRecord' })

export type ScheduledReleaseRecord = Schema.Schema.Type<typeof ScheduledReleaseRecordSchema>

export const ReleaseConfigSchema = Schema.Struct({
  codeCompilationConfig: Schema.optionalKey(
    CodeCompilationConfigSchema.annotate({
      description:
        'Optional. If set, fields of `code_compilation_config` override the default compilation settings that are specified in dataform.json.',
    }),
  ),
  cronSchedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Optional schedule (in cron format) for automatic creation of compilation results.',
    }),
  ),
  gitCommitish: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The release config's name.",
      readOnly: true,
    }),
  ),
  recentScheduledReleaseRecords: Schema.optionalKey(
    Schema.Array(ScheduledReleaseRecordSchema).annotate({
      description:
        'Output only. Records of the 10 most recent scheduled release attempts, ordered in in descending order of `release_time`. Updated whenever automatic creation of a compilation result is triggered by cron_schedule.',
      readOnly: true,
    }),
  ),
  releaseCompilationResult: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of the currently released compilation result for this release config. This value is updated when a compilation result is created from this release config, or when this resource is updated by API call (perhaps to roll back to an earlier release). The compilation result must have been created using this release config. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
    }),
  ),
})
  .annotate({ description: 'Represents a Dataform release configuration.' })
  .annotate({ identifier: 'ReleaseConfig' })

export type ReleaseConfig = Schema.Schema.Type<typeof ReleaseConfigSchema>

export const ListReleaseConfigsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  releaseConfigs: Schema.optionalKey(
    Schema.Array(ReleaseConfigSchema).annotate({ description: 'List of release configs.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations which could not be reached.' }),
  ),
})
  .annotate({ description: '`ListReleaseConfigs` response message.' })
  .annotate({ identifier: 'ListReleaseConfigsResponse' })

export type ListReleaseConfigsResponse = Schema.Schema.Type<typeof ListReleaseConfigsResponseSchema>

export const WorkspaceCompilationOverridesSchema = Schema.Struct({
  defaultDatabase: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The default database (Google Cloud project ID).',
    }),
  ),
  schemaSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
    }),
  ),
  tablePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The prefix that should be prepended to all table names.',
    }),
  ),
})
  .annotate({
    description:
      'Configures workspace compilation overrides for a repository. Primarily used by the UI (`console.cloud.google.com`). `schema_suffix` and `table_prefix` can have a special expression - `${workspaceName}`, which refers to the workspace name from which the compilation results will be created. API callers are expected to resolve the expression in these overrides and provide them explicitly in `code_compilation_config` (https://cloud.google.com/dataform/reference/rest/v1beta1/projects.locations.repositories.compilationResults#codecompilationconfig) when creating workspace-scoped compilation results.',
  })
  .annotate({ identifier: 'WorkspaceCompilationOverrides' })

export type WorkspaceCompilationOverrides = Schema.Schema.Type<
  typeof WorkspaceCompilationOverridesSchema
>

export const RepositorySchema = Schema.Struct({
  gitRemoteSettings: Schema.optionalKey(
    GitRemoteSettingsSchema.annotate({
      description: 'Optional. If set, configures this repository to be linked to a Git remote.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. The repository's name.", readOnly: true }),
  ),
  npmrcEnvironmentVariablesSecretVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of the Secret Manager secret version to be used to interpolate variables into the .npmrc file for package installation operations. Must be in the format `projects/*/secrets/*/versions/*`. The file itself must be in a JSON format.',
    }),
  ),
  workspaceCompilationOverrides: Schema.optionalKey(
    WorkspaceCompilationOverridesSchema.annotate({
      description:
        'Optional. If set, fields of `workspace_compilation_overrides` override the default compilation settings that are specified in dataform.json when creating workspace-scoped compilation results. See documentation for `WorkspaceCompilationOverrides` for more information.',
    }),
  ),
})
  .annotate({ description: 'Represents a Dataform Git repository.' })
  .annotate({ identifier: 'Repository' })

export type Repository = Schema.Schema.Type<typeof RepositorySchema>

export const ListRepositoriesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  repositories: Schema.optionalKey(
    Schema.Array(RepositorySchema).annotate({ description: 'List of repositories.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations which could not be reached.' }),
  ),
})
  .annotate({ description: '`ListRepositories` response message.' })
  .annotate({ identifier: 'ListRepositoriesResponse' })

export type ListRepositoriesResponse = Schema.Schema.Type<typeof ListRepositoriesResponseSchema>

export const ScheduledExecutionRecordSchema = Schema.Struct({
  errorStatus: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'The error status encountered upon this attempt to create the workflow invocation, if the attempt was unsuccessful.',
    }),
  ),
  executionTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of this execution attempt.' }),
  ),
  workflowInvocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the created workflow invocation, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/workflowInvocations/*`.',
    }),
  ),
})
  .annotate({
    description: 'A record of an attempt to create a workflow invocation for this workflow config.',
  })
  .annotate({ identifier: 'ScheduledExecutionRecord' })

export type ScheduledExecutionRecord = Schema.Schema.Type<typeof ScheduledExecutionRecordSchema>

export const WorkflowConfigSchema = Schema.Struct({
  cronSchedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Optional schedule (in cron format) for automatic execution of this workflow config.',
    }),
  ),
  invocationConfig: Schema.optionalKey(
    InvocationConfigSchema.annotate({
      description: 'Optional. If left unset, a default InvocationConfig will be used.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The workflow config's name.",
      readOnly: true,
    }),
  ),
  recentScheduledExecutionRecords: Schema.optionalKey(
    Schema.Array(ScheduledExecutionRecordSchema).annotate({
      description:
        'Output only. Records of the 10 most recent scheduled execution attempts, ordered in in descending order of `execution_time`. Updated whenever automatic creation of a workflow invocation is triggered by cron_schedule.',
      readOnly: true,
    }),
  ),
  releaseConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the release config whose release_compilation_result should be executed. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
    }),
  ),
})
  .annotate({ description: 'Represents a Dataform workflow configuration.' })
  .annotate({ identifier: 'WorkflowConfig' })

export type WorkflowConfig = Schema.Schema.Type<typeof WorkflowConfigSchema>

export const ListWorkflowConfigsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations which could not be reached.' }),
  ),
  workflowConfigs: Schema.optionalKey(
    Schema.Array(WorkflowConfigSchema).annotate({ description: 'List of workflow configs.' }),
  ),
})
  .annotate({ description: '`ListWorkflowConfigs` response message.' })
  .annotate({ identifier: 'ListWorkflowConfigsResponse' })

export type ListWorkflowConfigsResponse = Schema.Schema.Type<
  typeof ListWorkflowConfigsResponseSchema
>

export const WorkflowInvocationSchema = Schema.Struct({
  compilationResult: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The name of the compilation result to compile. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
    }),
  ),
  invocationConfig: Schema.optionalKey(
    InvocationConfigSchema.annotate({
      description: 'Immutable. If left unset, a default InvocationConfig will be used.',
    }),
  ),
  invocationTiming: Schema.optionalKey(
    IntervalSchema.annotate({
      description: "Output only. This workflow invocation's timing details.",
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The workflow invocation's name.",
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'RUNNING',
      'SUCCEEDED',
      'CANCELLED',
      'FAILED',
      'CANCELING',
    ]).annotate({
      description: "Output only. This workflow invocation's current state.",
      readOnly: true,
    }),
  ),
  workflowConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The name of the workflow config to invoke. Must be in the format `projects/*/locations/*/repositories/*/workflowConfigs/*`.',
    }),
  ),
})
  .annotate({ description: 'Represents a single invocation of a compilation result.' })
  .annotate({ identifier: 'WorkflowInvocation' })

export type WorkflowInvocation = Schema.Schema.Type<typeof WorkflowInvocationSchema>

export const ListWorkflowInvocationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations which could not be reached.' }),
  ),
  workflowInvocations: Schema.optionalKey(
    Schema.Array(WorkflowInvocationSchema).annotate({
      description: 'List of workflow invocations.',
    }),
  ),
})
  .annotate({ description: '`ListWorkflowInvocations` response message.' })
  .annotate({ identifier: 'ListWorkflowInvocationsResponse' })

export type ListWorkflowInvocationsResponse = Schema.Schema.Type<
  typeof ListWorkflowInvocationsResponseSchema
>

export const WorkspaceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. The workspace's name.", readOnly: true }),
  ),
})
  .annotate({ description: 'Represents a Dataform Git workspace.' })
  .annotate({ identifier: 'Workspace' })

export type Workspace = Schema.Schema.Type<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations which could not be reached.' }),
  ),
  workspaces: Schema.optionalKey(
    Schema.Array(WorkspaceSchema).annotate({ description: 'List of workspaces.' }),
  ),
})
  .annotate({ description: '`ListWorkspaces` response message.' })
  .annotate({ identifier: 'ListWorkspacesResponse' })

export type ListWorkspacesResponse = Schema.Schema.Type<typeof ListWorkspacesResponseSchema>

export const MakeDirectoryRequestSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The directory's full path including directory name, relative to the workspace root.",
    }),
  ),
})
  .annotate({ description: '`MakeDirectory` request message.' })
  .annotate({ identifier: 'MakeDirectoryRequest' })

export type MakeDirectoryRequest = Schema.Schema.Type<typeof MakeDirectoryRequestSchema>

export const MakeDirectoryResponseSchema = Schema.Struct({})
  .annotate({ description: '`MakeDirectory` response message.' })
  .annotate({ identifier: 'MakeDirectoryResponse' })

export type MakeDirectoryResponse = Schema.Schema.Type<typeof MakeDirectoryResponseSchema>

export const MoveDirectoryRequestSchema = Schema.Struct({
  newPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The new path for the directory including directory name, rooted at workspace root.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The directory's full path including directory name, relative to the workspace root.",
    }),
  ),
})
  .annotate({ description: '`MoveDirectory` request message.' })
  .annotate({ identifier: 'MoveDirectoryRequest' })

export type MoveDirectoryRequest = Schema.Schema.Type<typeof MoveDirectoryRequestSchema>

export const MoveDirectoryResponseSchema = Schema.Struct({})
  .annotate({ description: '`MoveDirectory` response message.' })
  .annotate({ identifier: 'MoveDirectoryResponse' })

export type MoveDirectoryResponse = Schema.Schema.Type<typeof MoveDirectoryResponseSchema>

export const MoveFileRequestSchema = Schema.Struct({
  newPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The file's new path including filename, relative to the workspace root.",
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The file's full path including filename, relative to the workspace root.",
    }),
  ),
})
  .annotate({ description: '`MoveFile` request message.' })
  .annotate({ identifier: 'MoveFileRequest' })

export type MoveFileRequest = Schema.Schema.Type<typeof MoveFileRequestSchema>

export const MoveFileResponseSchema = Schema.Struct({})
  .annotate({ description: '`MoveFile` response message.' })
  .annotate({ identifier: 'MoveFileResponse' })

export type MoveFileResponse = Schema.Schema.Type<typeof MoveFileResponseSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  statusDetail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Represents the metadata of the long-running operation.' })
  .annotate({ identifier: 'OperationMetadata' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const PolicySchema = Schema.Struct({
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
})
  .annotate({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })
  .annotate({ identifier: 'Policy' })

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const PullGitCommitsRequestSchema = Schema.Struct({
  author: Schema.optionalKey(
    CommitAuthorSchema.annotate({
      description:
        'Required. The author of any merge commit which may be created as a result of merging fetched Git commits into this workspace.',
    }),
  ),
  remoteBranch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The name of the branch in the Git remote from which to pull commits. If left unset, the repository's default branch name will be used.",
    }),
  ),
})
  .annotate({ description: '`PullGitCommits` request message.' })
  .annotate({ identifier: 'PullGitCommitsRequest' })

export type PullGitCommitsRequest = Schema.Schema.Type<typeof PullGitCommitsRequestSchema>

export const PushGitCommitsRequestSchema = Schema.Struct({
  remoteBranch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The name of the branch in the Git remote to which commits should be pushed. If left unset, the repository's default branch name will be used.",
    }),
  ),
})
  .annotate({ description: '`PushGitCommits` request message.' })
  .annotate({ identifier: 'PushGitCommitsRequest' })

export type PushGitCommitsRequest = Schema.Schema.Type<typeof PushGitCommitsRequestSchema>

export const QueryCompilationResultActionsResponseSchema = Schema.Struct({
  compilationResultActions: Schema.optionalKey(
    Schema.Array(CompilationResultActionSchema).annotate({
      description: 'List of compilation result actions.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({ description: '`QueryCompilationResultActions` response message.' })
  .annotate({ identifier: 'QueryCompilationResultActionsResponse' })

export type QueryCompilationResultActionsResponse = Schema.Schema.Type<
  typeof QueryCompilationResultActionsResponseSchema
>

export const QueryDirectoryContentsResponseSchema = Schema.Struct({
  directoryEntries: Schema.optionalKey(
    Schema.Array(DirectoryEntrySchema).annotate({
      description: 'List of entries in the directory.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({ description: '`QueryDirectoryContents` response message.' })
  .annotate({ identifier: 'QueryDirectoryContentsResponse' })

export type QueryDirectoryContentsResponse = Schema.Schema.Type<
  typeof QueryDirectoryContentsResponseSchema
>

export const WorkflowInvocationActionSchema = Schema.Struct({
  bigqueryAction: Schema.optionalKey(
    BigQueryActionSchema.annotate({
      description: "Output only. The workflow action's bigquery action details.",
      readOnly: true,
    }),
  ),
  canonicalTarget: Schema.optionalKey(
    TargetSchema.annotate({
      description:
        "Output only. The action's identifier if the project had been compiled without any overrides configured. Unique within the compilation result.",
      readOnly: true,
    }),
  ),
  failureReason: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. If and only if action's state is FAILED a failure reason is set.",
      readOnly: true,
    }),
  ),
  invocationTiming: Schema.optionalKey(
    IntervalSchema.annotate({
      description:
        "Output only. This action's timing details. `start_time` will be set if the action is in [RUNNING, SUCCEEDED, CANCELLED, FAILED] state. `end_time` will be set if the action is in [SUCCEEDED, CANCELLED, FAILED] state.",
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'PENDING',
      'RUNNING',
      'SKIPPED',
      'DISABLED',
      'SUCCEEDED',
      'CANCELLED',
      'FAILED',
    ]).annotate({ description: "Output only. This action's current state.", readOnly: true }),
  ),
  target: Schema.optionalKey(
    TargetSchema.annotate({
      description: "Output only. This action's identifier. Unique within the workflow invocation.",
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Represents a single action in a workflow invocation.' })
  .annotate({ identifier: 'WorkflowInvocationAction' })

export type WorkflowInvocationAction = Schema.Schema.Type<typeof WorkflowInvocationActionSchema>

export const QueryWorkflowInvocationActionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  workflowInvocationActions: Schema.optionalKey(
    Schema.Array(WorkflowInvocationActionSchema).annotate({
      description: 'List of workflow invocation actions.',
    }),
  ),
})
  .annotate({ description: '`QueryWorkflowInvocationActions` response message.' })
  .annotate({ identifier: 'QueryWorkflowInvocationActionsResponse' })

export type QueryWorkflowInvocationActionsResponse = Schema.Schema.Type<
  typeof QueryWorkflowInvocationActionsResponseSchema
>

export const ReadFileResponseSchema = Schema.Struct({
  fileContents: Schema.optionalKey(Schema.String.annotate({ description: "The file's contents." })),
})
  .annotate({ description: '`ReadFile` response message.' })
  .annotate({ identifier: 'ReadFileResponse' })

export type ReadFileResponse = Schema.Schema.Type<typeof ReadFileResponseSchema>

export const RemoveDirectoryRequestSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The directory's full path including directory name, relative to the workspace root.",
    }),
  ),
})
  .annotate({ description: '`RemoveDirectory` request message.' })
  .annotate({ identifier: 'RemoveDirectoryRequest' })

export type RemoveDirectoryRequest = Schema.Schema.Type<typeof RemoveDirectoryRequestSchema>

export const RemoveFileRequestSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The file's full path including filename, relative to the workspace root.",
    }),
  ),
})
  .annotate({ description: '`RemoveFile` request message.' })
  .annotate({ identifier: 'RemoveFileRequest' })

export type RemoveFileRequest = Schema.Schema.Type<typeof RemoveFileRequestSchema>

export const ResetWorkspaceChangesRequestSchema = Schema.Struct({
  clean: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. If set to true, untracked files will be deleted.',
    }),
  ),
  paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Full file paths to reset back to their committed state including filename, rooted at workspace root. If left empty, all files will be reset.',
    }),
  ),
})
  .annotate({ description: '`ResetWorkspaceChanges` request message.' })
  .annotate({ identifier: 'ResetWorkspaceChangesRequest' })

export type ResetWorkspaceChangesRequest = Schema.Schema.Type<
  typeof ResetWorkspaceChangesRequestSchema
>

export const SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
})
  .annotate({ description: 'Request message for `SetIamPolicy` method.' })
  .annotate({ identifier: 'SetIamPolicyRequest' })

export type SetIamPolicyRequest = Schema.Schema.Type<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
})
  .annotate({ description: 'Request message for `TestIamPermissions` method.' })
  .annotate({ identifier: 'TestIamPermissionsRequest' })

export type TestIamPermissionsRequest = Schema.Schema.Type<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
})
  .annotate({ description: 'Response message for `TestIamPermissions` method.' })
  .annotate({ identifier: 'TestIamPermissionsResponse' })

export type TestIamPermissionsResponse = Schema.Schema.Type<typeof TestIamPermissionsResponseSchema>

export const WriteFileRequestSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. The file's contents." }),
  ),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The file.' })),
})
  .annotate({ description: '`WriteFile` request message.' })
  .annotate({ identifier: 'WriteFileRequest' })

export type WriteFileRequest = Schema.Schema.Type<typeof WriteFileRequestSchema>

export const WriteFileResponseSchema = Schema.Struct({})
  .annotate({ description: '`WriteFile` response message.' })
  .annotate({ identifier: 'WriteFileResponse' })

export type WriteFileResponse = Schema.Schema.Type<typeof WriteFileResponseSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
