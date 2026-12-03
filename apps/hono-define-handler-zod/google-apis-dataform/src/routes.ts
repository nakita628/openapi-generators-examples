import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TargetSchema = z
  .object({
    database: z
      .string()
      .meta({ description: "The action's database (Google Cloud project ID) ." })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The action's name, within `database` and `schema`." })
      .exactOptional(),
    schema: z
      .string()
      .meta({ description: "The action's schema (BigQuery dataset ID), within `database`." })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an action identifier. If the action writes output, the output will be written to the referenced database object.',
  })

export type Target = z.infer<typeof TargetSchema>

export const ColumnDescriptorSchema = z
  .object({
    bigqueryPolicyTags: z
      .array(z.string())
      .meta({ description: 'A list of BigQuery policy tags that will be applied to the column.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A textual description of the column.' })
      .exactOptional(),
    path: z
      .array(z.string())
      .meta({
        description:
          'The identifier for the column. Each entry in `path` represents one level of nesting.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a column.' })

export type ColumnDescriptor = z.infer<typeof ColumnDescriptorSchema>

export const RelationDescriptorSchema = z
  .object({
    bigqueryLabels: z
      .record(z.string(), z.string())
      .meta({ description: 'A set of BigQuery labels that should be applied to the relation.' })
      .exactOptional(),
    columns: z
      .array(ColumnDescriptorSchema)
      .meta({ description: 'A list of descriptions of columns within the relation.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A text description of the relation.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes a relation and its columns.' })

export type RelationDescriptor = z.infer<typeof RelationDescriptorSchema>

export const AssertionSchema = z
  .object({
    dependencyTargets: z
      .array(TargetSchema)
      .meta({ description: 'A list of actions that this action depends on.' })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'Whether this action is disabled (i.e. should not be run).' })
      .exactOptional(),
    parentAction: TargetSchema.meta({
      description:
        'The parent action of this assertion. Only set if this assertion was automatically generated.',
    }).exactOptional(),
    relationDescriptor: RelationDescriptorSchema.meta({
      description: "Descriptor for the assertion's automatically-generated view and its columns.",
    }).exactOptional(),
    selectQuery: z
      .string()
      .meta({
        description:
          'The SELECT query which must return zero rows in order for this assertion to succeed.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Arbitrary, user-defined tags on this action.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents an assertion upon a SQL query which is required return zero rows.',
  })

export type Assertion = z.infer<typeof AssertionSchema>

export const BigQueryActionSchema = z
  .object({
    sqlScript: z
      .string()
      .meta({
        description: 'Output only. The generated BigQuery SQL script that will be executed.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a workflow action that will run against BigQuery.' })

export type BigQueryAction = z.infer<typeof BigQueryActionSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const CancelWorkflowInvocationRequestSchema = z
  .object({})
  .meta({ description: '`CancelWorkflowInvocation` request message.' })

export type CancelWorkflowInvocationRequest = z.infer<typeof CancelWorkflowInvocationRequestSchema>

export const CodeCompilationConfigSchema = z
  .object({
    assertionSchema: z
      .string()
      .meta({ description: 'Optional. The default schema (BigQuery dataset ID) for assertions.' })
      .exactOptional(),
    databaseSuffix: z
      .string()
      .meta({
        description:
          'Optional. The suffix that should be appended to all database (Google Cloud project ID) names.',
      })
      .exactOptional(),
    defaultDatabase: z
      .string()
      .meta({ description: 'Optional. The default database (Google Cloud project ID).' })
      .exactOptional(),
    defaultLocation: z
      .string()
      .meta({
        description:
          'Optional. The default BigQuery location to use. Defaults to "US". See the BigQuery docs for a full list of locations: https://cloud.google.com/bigquery/docs/locations.',
      })
      .exactOptional(),
    defaultSchema: z
      .string()
      .meta({ description: 'Optional. The default schema (BigQuery dataset ID).' })
      .exactOptional(),
    schemaSuffix: z
      .string()
      .meta({
        description:
          'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
      })
      .exactOptional(),
    tablePrefix: z
      .string()
      .meta({ description: 'Optional. The prefix that should be prepended to all table names.' })
      .exactOptional(),
    vars: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. User-defined variables that are made available to project code during compilation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configures various aspects of Dataform code compilation.' })

export type CodeCompilationConfig = z.infer<typeof CodeCompilationConfigSchema>

export const CommitAuthorSchema = z
  .object({
    emailAddress: z
      .string()
      .meta({ description: "Required. The commit author's email address." })
      .exactOptional(),
    name: z.string().meta({ description: "Required. The commit author's name." }).exactOptional(),
  })
  .meta({ description: 'Represents the author of a Git commit.' })

export type CommitAuthor = z.infer<typeof CommitAuthorSchema>

export const CommitWorkspaceChangesRequestSchema = z
  .object({
    author: CommitAuthorSchema.meta({
      description: "Required. The commit's author.",
    }).exactOptional(),
    commitMessage: z
      .string()
      .meta({ description: "Optional. The commit's message." })
      .exactOptional(),
    paths: z
      .array(z.string())
      .meta({
        description:
          'Optional. Full file paths to commit including filename, rooted at workspace root. If left empty, all files will be committed.',
      })
      .exactOptional(),
  })
  .meta({ description: '`CommitWorkspaceChanges` request message.' })

export type CommitWorkspaceChangesRequest = z.infer<typeof CommitWorkspaceChangesRequestSchema>

export const CompilationErrorSchema = z
  .object({
    actionTarget: TargetSchema.meta({
      description:
        'Output only. The identifier of the action where this error occurred, if available.',
      readOnly: true,
    }).exactOptional(),
    message: z
      .string()
      .meta({ description: "Output only. The error's top level message.", readOnly: true })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'Output only. The path of the file where this error occurred, if available, relative to the project root.',
        readOnly: true,
      })
      .exactOptional(),
    stack: z
      .string()
      .meta({ description: "Output only. The error's full stack trace.", readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'An error encountered when attempting to compile a Dataform project.' })

export type CompilationError = z.infer<typeof CompilationErrorSchema>

export const CompilationResultSchema = z
  .object({
    codeCompilationConfig: CodeCompilationConfigSchema.meta({
      description:
        'Immutable. If set, fields of `code_compilation_config` override the default compilation settings that are specified in dataform.json.',
    }).exactOptional(),
    compilationErrors: z
      .array(CompilationErrorSchema)
      .meta({
        description: 'Output only. Errors encountered during project compilation.',
        readOnly: true,
      })
      .exactOptional(),
    dataformCoreVersion: z
      .string()
      .meta({
        description: 'Output only. The version of `@dataform/core` that was used for compilation.',
        readOnly: true,
      })
      .exactOptional(),
    gitCommitish: z
      .string()
      .meta({
        description:
          'Immutable. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. The compilation result's name.", readOnly: true })
      .exactOptional(),
    releaseConfig: z
      .string()
      .meta({
        description:
          "Immutable. The name of the release config to compile. The release config's 'current_compilation_result' field will be updated to this compilation result. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.",
      })
      .exactOptional(),
    resolvedGitCommitSha: z
      .string()
      .meta({
        description:
          'Output only. The fully resolved Git commit SHA of the code that was compiled. Not set for compilation results whose source is a workspace.',
        readOnly: true,
      })
      .exactOptional(),
    workspace: z
      .string()
      .meta({
        description:
          'Immutable. The name of the workspace to compile. Must be in the format `projects/*/locations/*/repositories/*/workspaces/*`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of compiling a Dataform project.' })

export type CompilationResult = z.infer<typeof CompilationResultSchema>

export const DeclarationSchema = z
  .object({
    relationDescriptor: RelationDescriptorSchema.meta({
      description:
        "Descriptor for the relation and its columns. Used as documentation only, i.e. values here will result in no changes to the relation's metadata.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents a relation which is not managed by Dataform but which may be referenced by Dataform actions.',
  })

export type Declaration = z.infer<typeof DeclarationSchema>

export const OperationsSchema = z
  .object({
    dependencyTargets: z
      .array(TargetSchema)
      .meta({ description: 'A list of actions that this action depends on.' })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'Whether this action is disabled (i.e. should not be run).' })
      .exactOptional(),
    hasOutput: z
      .boolean()
      .meta({ description: 'Whether these operations produce an output relation.' })
      .exactOptional(),
    queries: z
      .array(z.string())
      .meta({
        description: 'A list of arbitrary SQL statements that will be executed without alteration.',
      })
      .exactOptional(),
    relationDescriptor: RelationDescriptorSchema.meta({
      description:
        'Descriptor for any output relation and its columns. Only set if `has_output` is true.',
    }).exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Arbitrary, user-defined tags on this action.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a list of arbitrary database operations.' })

export type Operations = z.infer<typeof OperationsSchema>

export const IncrementalTableConfigSchema = z
  .object({
    incrementalPostOperations: z
      .array(z.string())
      .meta({
        description: 'SQL statements to be executed after inserting new rows into the relation.',
      })
      .exactOptional(),
    incrementalPreOperations: z
      .array(z.string())
      .meta({
        description: 'SQL statements to be executed before inserting new rows into the relation.',
      })
      .exactOptional(),
    incrementalSelectQuery: z
      .string()
      .meta({
        description:
          'The SELECT query which returns rows which should be inserted into the relation if it already exists and is not being refreshed.',
      })
      .exactOptional(),
    refreshDisabled: z
      .boolean()
      .meta({ description: 'Whether this table should be protected from being refreshed.' })
      .exactOptional(),
    uniqueKeyParts: z
      .array(z.string())
      .meta({
        description:
          'A set of columns or SQL expressions used to define row uniqueness. If any duplicates are discovered (as defined by `unique_key_parts`), only the newly selected rows (as defined by `incremental_select_query`) will be included in the relation.',
      })
      .exactOptional(),
    updatePartitionFilter: z
      .string()
      .meta({
        description:
          'A SQL expression conditional used to limit the set of existing rows considered for a merge operation (see `unique_key_parts` for more information).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains settings for relations of type `INCREMENTAL_TABLE`.' })

export type IncrementalTableConfig = z.infer<typeof IncrementalTableConfigSchema>

export const RelationSchema = z
  .object({
    additionalOptions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional options that will be provided as key/value pairs into the options clause of a create table/view statement. See https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language for more information on which options are supported.',
      })
      .exactOptional(),
    clusterExpressions: z
      .array(z.string())
      .meta({ description: 'A list of columns or SQL expressions used to cluster the table.' })
      .exactOptional(),
    dependencyTargets: z
      .array(TargetSchema)
      .meta({ description: 'A list of actions that this action depends on.' })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'Whether this action is disabled (i.e. should not be run).' })
      .exactOptional(),
    incrementalTableConfig: IncrementalTableConfigSchema.meta({
      description:
        'Configures `INCREMENTAL_TABLE` settings for this relation. Only set if `relation_type` is `INCREMENTAL_TABLE`.',
    }).exactOptional(),
    partitionExpirationDays: z
      .int32()
      .meta({ description: 'Sets the partition expiration in days.' })
      .exactOptional(),
    partitionExpression: z
      .string()
      .meta({ description: 'The SQL expression used to partition the relation.' })
      .exactOptional(),
    postOperations: z
      .array(z.string())
      .meta({ description: 'SQL statements to be executed after creating the relation.' })
      .exactOptional(),
    preOperations: z
      .array(z.string())
      .meta({ description: 'SQL statements to be executed before creating the relation.' })
      .exactOptional(),
    relationDescriptor: RelationDescriptorSchema.meta({
      description: 'Descriptor for the relation and its columns.',
    }).exactOptional(),
    relationType: z
      .enum([
        'RELATION_TYPE_UNSPECIFIED',
        'TABLE',
        'VIEW',
        'INCREMENTAL_TABLE',
        'MATERIALIZED_VIEW',
      ])
      .meta({ description: 'The type of this relation.' })
      .exactOptional(),
    requirePartitionFilter: z
      .boolean()
      .meta({
        description:
          'Specifies whether queries on this table must include a predicate filter that filters on the partitioning column.',
      })
      .exactOptional(),
    selectQuery: z
      .string()
      .meta({
        description: 'The SELECT query which returns rows which this relation should contain.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Arbitrary, user-defined tags on this action.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a database relation.' })

export type Relation = z.infer<typeof RelationSchema>

export const CompilationResultActionSchema = z
  .object({
    assertion: AssertionSchema.meta({
      description: 'The assertion executed by this action.',
    }).exactOptional(),
    canonicalTarget: TargetSchema.meta({
      description:
        "The action's identifier if the project had been compiled without any overrides configured. Unique within the compilation result.",
    }).exactOptional(),
    declaration: DeclarationSchema.meta({
      description: 'The declaration declared by this action.',
    }).exactOptional(),
    filePath: z
      .string()
      .meta({
        description:
          'The full path including filename in which this action is located, relative to the workspace root.',
      })
      .exactOptional(),
    operations: OperationsSchema.meta({
      description: 'The database operations executed by this action.',
    }).exactOptional(),
    relation: RelationSchema.meta({
      description: 'The database relation created/updated by this action.',
    }).exactOptional(),
    target: TargetSchema.meta({
      description: "This action's identifier. Unique within the compilation result.",
    }).exactOptional(),
  })
  .meta({ description: 'Represents a single Dataform action in a compilation result.' })

export type CompilationResultAction = z.infer<typeof CompilationResultActionSchema>

export const DirectoryEntrySchema = z
  .object({
    directory: z
      .string()
      .meta({ description: 'A child directory in the directory.' })
      .exactOptional(),
    file: z.string().meta({ description: 'A file in the directory.' }).exactOptional(),
  })
  .meta({ description: 'Represents a single entry in a directory.' })

export type DirectoryEntry = z.infer<typeof DirectoryEntrySchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FetchFileDiffResponseSchema = z
  .object({
    formattedDiff: z
      .string()
      .meta({ description: 'The raw formatted Git diff for the file.' })
      .exactOptional(),
  })
  .meta({ description: '`FetchFileDiff` response message.' })

export type FetchFileDiffResponse = z.infer<typeof FetchFileDiffResponseSchema>

export const UncommittedFileChangeSchema = z
  .object({
    path: z
      .string()
      .meta({
        description: "The file's full path including filename, relative to the workspace root.",
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ADDED', 'DELETED', 'MODIFIED', 'HAS_CONFLICTS'])
      .meta({ description: 'Indicates the status of the file.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the Git state of a file with uncommitted changes.' })

export type UncommittedFileChange = z.infer<typeof UncommittedFileChangeSchema>

export const FetchFileGitStatusesResponseSchema = z
  .object({
    uncommittedFileChanges: z
      .array(UncommittedFileChangeSchema)
      .meta({
        description:
          'A list of all files which have uncommitted Git changes. There will only be a single entry for any given file.',
      })
      .exactOptional(),
  })
  .meta({ description: '`FetchFileGitStatuses` response message.' })

export type FetchFileGitStatusesResponse = z.infer<typeof FetchFileGitStatusesResponseSchema>

export const FetchGitAheadBehindResponseSchema = z
  .object({
    commitsAhead: z
      .int32()
      .meta({
        description: 'The number of commits in the remote branch that are not in the workspace.',
      })
      .exactOptional(),
    commitsBehind: z
      .int32()
      .meta({
        description: 'The number of commits in the workspace that are not in the remote branch.',
      })
      .exactOptional(),
  })
  .meta({ description: '`FetchGitAheadBehind` response message.' })

export type FetchGitAheadBehindResponse = z.infer<typeof FetchGitAheadBehindResponseSchema>

export const FetchRemoteBranchesResponseSchema = z
  .object({
    branches: z
      .array(z.string())
      .meta({ description: "The remote repository's branch names." })
      .exactOptional(),
  })
  .meta({ description: '`FetchRemoteBranches` response message.' })

export type FetchRemoteBranchesResponse = z.infer<typeof FetchRemoteBranchesResponseSchema>

export const GitRemoteSettingsSchema = z
  .object({
    authenticationTokenSecretVersion: z
      .string()
      .meta({
        description:
          'Required. The name of the Secret Manager secret version to use as an authentication token for Git operations. Must be in the format `projects/*/secrets/*/versions/*`.',
      })
      .exactOptional(),
    defaultBranch: z
      .string()
      .meta({ description: "Required. The Git remote's default branch name." })
      .exactOptional(),
    tokenStatus: z
      .enum(['TOKEN_STATUS_UNSPECIFIED', 'NOT_FOUND', 'INVALID', 'VALID'])
      .meta({
        description: 'Output only. Indicates the status of the Git access token.',
        readOnly: true,
      })
      .exactOptional(),
    url: z.string().meta({ description: "Required. The Git remote's URL." }).exactOptional(),
  })
  .meta({ description: 'Controls Git remote configuration for a repository.' })

export type GitRemoteSettings = z.infer<typeof GitRemoteSettingsSchema>

export const InstallNpmPackagesRequestSchema = z
  .object({})
  .meta({ description: '`InstallNpmPackages` request message.' })

export type InstallNpmPackagesRequest = z.infer<typeof InstallNpmPackagesRequestSchema>

export const InstallNpmPackagesResponseSchema = z
  .object({})
  .meta({ description: '`InstallNpmPackages` response message.' })

export type InstallNpmPackagesResponse = z.infer<typeof InstallNpmPackagesResponseSchema>

export const IntervalSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  })

export type Interval = z.infer<typeof IntervalSchema>

export const InvocationConfigSchema = z
  .object({
    fullyRefreshIncrementalTablesEnabled: z
      .boolean()
      .meta({
        description: 'Optional. When set to true, any incremental tables will be fully refreshed.',
      })
      .exactOptional(),
    includedTags: z
      .array(z.string())
      .meta({ description: 'Optional. The set of tags to include.' })
      .exactOptional(),
    includedTargets: z
      .array(TargetSchema)
      .meta({ description: 'Optional. The set of action identifiers to include.' })
      .exactOptional(),
    transitiveDependenciesIncluded: z
      .boolean()
      .meta({
        description:
          'Optional. When set to true, transitive dependencies of included actions will be executed.',
      })
      .exactOptional(),
    transitiveDependentsIncluded: z
      .boolean()
      .meta({
        description:
          'Optional. When set to true, transitive dependents of included actions will be executed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Includes various configuration options for a workflow invocation. If both `included_targets` and `included_tags` are unset, all actions will be included.',
  })

export type InvocationConfig = z.infer<typeof InvocationConfigSchema>

export const ListCompilationResultsResponseSchema = z
  .object({
    compilationResults: z
      .array(CompilationResultSchema)
      .meta({ description: 'List of compilation results.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations which could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: '`ListCompilationResults` response message.' })

export type ListCompilationResultsResponse = z.infer<typeof ListCompilationResultsResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const ScheduledReleaseRecordSchema = z
  .object({
    compilationResult: z
      .string()
      .meta({
        description:
          'The name of the created compilation result, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
      })
      .exactOptional(),
    errorStatus: StatusSchema.meta({
      description:
        'The error status encountered upon this attempt to create the compilation result, if the attempt was unsuccessful.',
    }).exactOptional(),
    releaseTime: z
      .string()
      .meta({ description: 'The timestamp of this release attempt.' })
      .exactOptional(),
  })
  .meta({
    description: 'A record of an attempt to create a compilation result for this release config.',
  })

export type ScheduledReleaseRecord = z.infer<typeof ScheduledReleaseRecordSchema>

export const ReleaseConfigSchema = z
  .object({
    codeCompilationConfig: CodeCompilationConfigSchema.meta({
      description:
        'Optional. If set, fields of `code_compilation_config` override the default compilation settings that are specified in dataform.json.',
    }).exactOptional(),
    cronSchedule: z
      .string()
      .meta({
        description:
          'Optional. Optional schedule (in cron format) for automatic creation of compilation results.',
      })
      .exactOptional(),
    gitCommitish: z
      .string()
      .meta({
        description:
          'Required. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. The release config's name.", readOnly: true })
      .exactOptional(),
    recentScheduledReleaseRecords: z
      .array(ScheduledReleaseRecordSchema)
      .meta({
        description:
          'Output only. Records of the 10 most recent scheduled release attempts, ordered in in descending order of `release_time`. Updated whenever automatic creation of a compilation result is triggered by cron_schedule.',
        readOnly: true,
      })
      .exactOptional(),
    releaseCompilationResult: z
      .string()
      .meta({
        description:
          'Optional. The name of the currently released compilation result for this release config. This value is updated when a compilation result is created from this release config, or when this resource is updated by API call (perhaps to roll back to an earlier release). The compilation result must have been created using this release config. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Dataform release configuration.' })

export type ReleaseConfig = z.infer<typeof ReleaseConfigSchema>

export const ListReleaseConfigsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    releaseConfigs: z
      .array(ReleaseConfigSchema)
      .meta({ description: 'List of release configs.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations which could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: '`ListReleaseConfigs` response message.' })

export type ListReleaseConfigsResponse = z.infer<typeof ListReleaseConfigsResponseSchema>

export const WorkspaceCompilationOverridesSchema = z
  .object({
    defaultDatabase: z
      .string()
      .meta({ description: 'Optional. The default database (Google Cloud project ID).' })
      .exactOptional(),
    schemaSuffix: z
      .string()
      .meta({
        description:
          'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
      })
      .exactOptional(),
    tablePrefix: z
      .string()
      .meta({ description: 'Optional. The prefix that should be prepended to all table names.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Configures workspace compilation overrides for a repository. Primarily used by the UI (`console.cloud.google.com`). `schema_suffix` and `table_prefix` can have a special expression - `${workspaceName}`, which refers to the workspace name from which the compilation results will be created. API callers are expected to resolve the expression in these overrides and provide them explicitly in `code_compilation_config` (https://cloud.google.com/dataform/reference/rest/v1beta1/projects.locations.repositories.compilationResults#codecompilationconfig) when creating workspace-scoped compilation results.',
  })

export type WorkspaceCompilationOverrides = z.infer<typeof WorkspaceCompilationOverridesSchema>

export const RepositorySchema = z
  .object({
    gitRemoteSettings: GitRemoteSettingsSchema.meta({
      description: 'Optional. If set, configures this repository to be linked to a Git remote.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. The repository's name.", readOnly: true })
      .exactOptional(),
    npmrcEnvironmentVariablesSecretVersion: z
      .string()
      .meta({
        description:
          'Optional. The name of the Secret Manager secret version to be used to interpolate variables into the .npmrc file for package installation operations. Must be in the format `projects/*/secrets/*/versions/*`. The file itself must be in a JSON format.',
      })
      .exactOptional(),
    workspaceCompilationOverrides: WorkspaceCompilationOverridesSchema.meta({
      description:
        'Optional. If set, fields of `workspace_compilation_overrides` override the default compilation settings that are specified in dataform.json when creating workspace-scoped compilation results. See documentation for `WorkspaceCompilationOverrides` for more information.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a Dataform Git repository.' })

export type Repository = z.infer<typeof RepositorySchema>

export const ListRepositoriesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    repositories: z
      .array(RepositorySchema)
      .meta({ description: 'List of repositories.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations which could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: '`ListRepositories` response message.' })

export type ListRepositoriesResponse = z.infer<typeof ListRepositoriesResponseSchema>

export const ScheduledExecutionRecordSchema = z
  .object({
    errorStatus: StatusSchema.meta({
      description:
        'The error status encountered upon this attempt to create the workflow invocation, if the attempt was unsuccessful.',
    }).exactOptional(),
    executionTime: z
      .string()
      .meta({ description: 'The timestamp of this execution attempt.' })
      .exactOptional(),
    workflowInvocation: z
      .string()
      .meta({
        description:
          'The name of the created workflow invocation, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/workflowInvocations/*`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A record of an attempt to create a workflow invocation for this workflow config.',
  })

export type ScheduledExecutionRecord = z.infer<typeof ScheduledExecutionRecordSchema>

export const WorkflowConfigSchema = z
  .object({
    cronSchedule: z
      .string()
      .meta({
        description:
          'Optional. Optional schedule (in cron format) for automatic execution of this workflow config.',
      })
      .exactOptional(),
    invocationConfig: InvocationConfigSchema.meta({
      description: 'Optional. If left unset, a default InvocationConfig will be used.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. The workflow config's name.", readOnly: true })
      .exactOptional(),
    recentScheduledExecutionRecords: z
      .array(ScheduledExecutionRecordSchema)
      .meta({
        description:
          'Output only. Records of the 10 most recent scheduled execution attempts, ordered in in descending order of `execution_time`. Updated whenever automatic creation of a workflow invocation is triggered by cron_schedule.',
        readOnly: true,
      })
      .exactOptional(),
    releaseConfig: z
      .string()
      .meta({
        description:
          'Required. The name of the release config whose release_compilation_result should be executed. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Dataform workflow configuration.' })

export type WorkflowConfig = z.infer<typeof WorkflowConfigSchema>

export const ListWorkflowConfigsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations which could not be reached.' })
      .exactOptional(),
    workflowConfigs: z
      .array(WorkflowConfigSchema)
      .meta({ description: 'List of workflow configs.' })
      .exactOptional(),
  })
  .meta({ description: '`ListWorkflowConfigs` response message.' })

export type ListWorkflowConfigsResponse = z.infer<typeof ListWorkflowConfigsResponseSchema>

export const WorkflowInvocationSchema = z
  .object({
    compilationResult: z
      .string()
      .meta({
        description:
          'Immutable. The name of the compilation result to compile. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
      })
      .exactOptional(),
    invocationConfig: InvocationConfigSchema.meta({
      description: 'Immutable. If left unset, a default InvocationConfig will be used.',
    }).exactOptional(),
    invocationTiming: IntervalSchema.meta({
      description: "Output only. This workflow invocation's timing details.",
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. The workflow invocation's name.", readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'CANCELLED', 'FAILED', 'CANCELING'])
      .meta({
        description: "Output only. This workflow invocation's current state.",
        readOnly: true,
      })
      .exactOptional(),
    workflowConfig: z
      .string()
      .meta({
        description:
          'Immutable. The name of the workflow config to invoke. Must be in the format `projects/*/locations/*/repositories/*/workflowConfigs/*`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a single invocation of a compilation result.' })

export type WorkflowInvocation = z.infer<typeof WorkflowInvocationSchema>

export const ListWorkflowInvocationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations which could not be reached.' })
      .exactOptional(),
    workflowInvocations: z
      .array(WorkflowInvocationSchema)
      .meta({ description: 'List of workflow invocations.' })
      .exactOptional(),
  })
  .meta({ description: '`ListWorkflowInvocations` response message.' })

export type ListWorkflowInvocationsResponse = z.infer<typeof ListWorkflowInvocationsResponseSchema>

export const WorkspaceSchema = z
  .object({
    name: z
      .string()
      .meta({ description: "Output only. The workspace's name.", readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Dataform Git workspace.' })

export type Workspace = z.infer<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations which could not be reached.' })
      .exactOptional(),
    workspaces: z
      .array(WorkspaceSchema)
      .meta({ description: 'List of workspaces.' })
      .exactOptional(),
  })
  .meta({ description: '`ListWorkspaces` response message.' })

export type ListWorkspacesResponse = z.infer<typeof ListWorkspacesResponseSchema>

export const MakeDirectoryRequestSchema = z
  .object({
    path: z
      .string()
      .meta({
        description:
          "Required. The directory's full path including directory name, relative to the workspace root.",
      })
      .exactOptional(),
  })
  .meta({ description: '`MakeDirectory` request message.' })

export type MakeDirectoryRequest = z.infer<typeof MakeDirectoryRequestSchema>

export const MakeDirectoryResponseSchema = z
  .object({})
  .meta({ description: '`MakeDirectory` response message.' })

export type MakeDirectoryResponse = z.infer<typeof MakeDirectoryResponseSchema>

export const MoveDirectoryRequestSchema = z
  .object({
    newPath: z
      .string()
      .meta({
        description:
          'Required. The new path for the directory including directory name, rooted at workspace root.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          "Required. The directory's full path including directory name, relative to the workspace root.",
      })
      .exactOptional(),
  })
  .meta({ description: '`MoveDirectory` request message.' })

export type MoveDirectoryRequest = z.infer<typeof MoveDirectoryRequestSchema>

export const MoveDirectoryResponseSchema = z
  .object({})
  .meta({ description: '`MoveDirectory` response message.' })

export type MoveDirectoryResponse = z.infer<typeof MoveDirectoryResponseSchema>

export const MoveFileRequestSchema = z
  .object({
    newPath: z
      .string()
      .meta({
        description:
          "Required. The file's new path including filename, relative to the workspace root.",
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          "Required. The file's full path including filename, relative to the workspace root.",
      })
      .exactOptional(),
  })
  .meta({ description: '`MoveFile` request message.' })

export type MoveFileRequest = z.infer<typeof MoveFileRequestSchema>

export const MoveFileResponseSchema = z
  .object({})
  .meta({ description: '`MoveFile` response message.' })

export type MoveFileResponse = z.infer<typeof MoveFileResponseSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const PolicySchema = z
  .object({
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const PullGitCommitsRequestSchema = z
  .object({
    author: CommitAuthorSchema.meta({
      description:
        'Required. The author of any merge commit which may be created as a result of merging fetched Git commits into this workspace.',
    }).exactOptional(),
    remoteBranch: z
      .string()
      .meta({
        description:
          "Optional. The name of the branch in the Git remote from which to pull commits. If left unset, the repository's default branch name will be used.",
      })
      .exactOptional(),
  })
  .meta({ description: '`PullGitCommits` request message.' })

export type PullGitCommitsRequest = z.infer<typeof PullGitCommitsRequestSchema>

export const PushGitCommitsRequestSchema = z
  .object({
    remoteBranch: z
      .string()
      .meta({
        description:
          "Optional. The name of the branch in the Git remote to which commits should be pushed. If left unset, the repository's default branch name will be used.",
      })
      .exactOptional(),
  })
  .meta({ description: '`PushGitCommits` request message.' })

export type PushGitCommitsRequest = z.infer<typeof PushGitCommitsRequestSchema>

export const QueryCompilationResultActionsResponseSchema = z
  .object({
    compilationResultActions: z
      .array(CompilationResultActionSchema)
      .meta({ description: 'List of compilation result actions.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: '`QueryCompilationResultActions` response message.' })

export type QueryCompilationResultActionsResponse = z.infer<
  typeof QueryCompilationResultActionsResponseSchema
>

export const QueryDirectoryContentsResponseSchema = z
  .object({
    directoryEntries: z
      .array(DirectoryEntrySchema)
      .meta({ description: 'List of entries in the directory.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: '`QueryDirectoryContents` response message.' })

export type QueryDirectoryContentsResponse = z.infer<typeof QueryDirectoryContentsResponseSchema>

export const WorkflowInvocationActionSchema = z
  .object({
    bigqueryAction: BigQueryActionSchema.meta({
      description: "Output only. The workflow action's bigquery action details.",
      readOnly: true,
    }).exactOptional(),
    canonicalTarget: TargetSchema.meta({
      description:
        "Output only. The action's identifier if the project had been compiled without any overrides configured. Unique within the compilation result.",
      readOnly: true,
    }).exactOptional(),
    failureReason: z
      .string()
      .meta({
        description:
          "Output only. If and only if action's state is FAILED a failure reason is set.",
        readOnly: true,
      })
      .exactOptional(),
    invocationTiming: IntervalSchema.meta({
      description:
        "Output only. This action's timing details. `start_time` will be set if the action is in [RUNNING, SUCCEEDED, CANCELLED, FAILED] state. `end_time` will be set if the action is in [SUCCEEDED, CANCELLED, FAILED] state.",
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['PENDING', 'RUNNING', 'SKIPPED', 'DISABLED', 'SUCCEEDED', 'CANCELLED', 'FAILED'])
      .meta({ description: "Output only. This action's current state.", readOnly: true })
      .exactOptional(),
    target: TargetSchema.meta({
      description: "Output only. This action's identifier. Unique within the workflow invocation.",
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Represents a single action in a workflow invocation.' })

export type WorkflowInvocationAction = z.infer<typeof WorkflowInvocationActionSchema>

export const QueryWorkflowInvocationActionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    workflowInvocationActions: z
      .array(WorkflowInvocationActionSchema)
      .meta({ description: 'List of workflow invocation actions.' })
      .exactOptional(),
  })
  .meta({ description: '`QueryWorkflowInvocationActions` response message.' })

export type QueryWorkflowInvocationActionsResponse = z.infer<
  typeof QueryWorkflowInvocationActionsResponseSchema
>

export const ReadFileResponseSchema = z
  .object({
    fileContents: z.string().meta({ description: "The file's contents." }).exactOptional(),
  })
  .meta({ description: '`ReadFile` response message.' })

export type ReadFileResponse = z.infer<typeof ReadFileResponseSchema>

export const RemoveDirectoryRequestSchema = z
  .object({
    path: z
      .string()
      .meta({
        description:
          "Required. The directory's full path including directory name, relative to the workspace root.",
      })
      .exactOptional(),
  })
  .meta({ description: '`RemoveDirectory` request message.' })

export type RemoveDirectoryRequest = z.infer<typeof RemoveDirectoryRequestSchema>

export const RemoveFileRequestSchema = z
  .object({
    path: z
      .string()
      .meta({
        description:
          "Required. The file's full path including filename, relative to the workspace root.",
      })
      .exactOptional(),
  })
  .meta({ description: '`RemoveFile` request message.' })

export type RemoveFileRequest = z.infer<typeof RemoveFileRequestSchema>

export const ResetWorkspaceChangesRequestSchema = z
  .object({
    clean: z
      .boolean()
      .meta({ description: 'Optional. If set to true, untracked files will be deleted.' })
      .exactOptional(),
    paths: z
      .array(z.string())
      .meta({
        description:
          'Optional. Full file paths to reset back to their committed state including filename, rooted at workspace root. If left empty, all files will be reset.',
      })
      .exactOptional(),
  })
  .meta({ description: '`ResetWorkspaceChanges` request message.' })

export type ResetWorkspaceChangesRequest = z.infer<typeof ResetWorkspaceChangesRequestSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

export const WriteFileRequestSchema = z
  .object({
    contents: z.string().meta({ description: "Required. The file's contents." }).exactOptional(),
    path: z.string().meta({ description: 'Required. The file.' }).exactOptional(),
  })
  .meta({ description: '`WriteFile` request message.' })

export type WriteFileRequest = z.infer<typeof WriteFileRequestSchema>

export const WriteFileResponseSchema = z
  .object({})
  .meta({ description: '`WriteFile` response message.' })

export type WriteFileResponse = z.infer<typeof WriteFileResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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

export const getV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: WorkspaceSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: WorkflowConfigSchema,
  response: WorkflowConfigSchema,
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelWorkflowInvocationRequestSchema,
  response: EmptySchema,
})

export const postV1beta1NameCommitHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CommitWorkspaceChangesRequestSchema,
  response: EmptySchema,
})

export const getV1beta1NameFetchFileGitStatusesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FetchFileGitStatusesResponseSchema,
})

export const getV1beta1NameFetchGitAheadBehindHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    remoteBranch: z.string().exactOptional(),
  }),
  response: FetchGitAheadBehindResponseSchema,
})

export const getV1beta1NameFetchRemoteBranchesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FetchRemoteBranchesResponseSchema,
})

export const postV1beta1NamePullHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PullGitCommitsRequestSchema,
  response: EmptySchema,
})

export const postV1beta1NamePushHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PushGitCommitsRequestSchema,
  response: EmptySchema,
})

export const getV1beta1NameQueryHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: QueryWorkflowInvocationActionsResponseSchema,
})

export const postV1beta1NameResetHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ResetWorkspaceChangesRequestSchema,
  response: EmptySchema,
})

export const getV1beta1ParentCompilationResultsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCompilationResultsResponseSchema,
})

export const postV1beta1ParentCompilationResultsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CompilationResultSchema,
  response: CompilationResultSchema,
})

export const getV1beta1ParentReleaseConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListReleaseConfigsResponseSchema,
})

export const postV1beta1ParentReleaseConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    releaseConfigId: z.string().exactOptional(),
  }),
  json: ReleaseConfigSchema,
  response: ReleaseConfigSchema,
})

export const getV1beta1ParentRepositoriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListRepositoriesResponseSchema,
})

export const postV1beta1ParentRepositoriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    repositoryId: z.string().exactOptional(),
  }),
  json: RepositorySchema,
  response: RepositorySchema,
})

export const getV1beta1ParentWorkflowConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListWorkflowConfigsResponseSchema,
})

export const postV1beta1ParentWorkflowConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    workflowConfigId: z.string().exactOptional(),
  }),
  json: WorkflowConfigSchema,
  response: WorkflowConfigSchema,
})

export const getV1beta1ParentWorkflowInvocationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListWorkflowInvocationsResponseSchema,
})

export const postV1beta1ParentWorkflowInvocationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: WorkflowInvocationSchema,
  response: WorkflowInvocationSchema,
})

export const getV1beta1ParentWorkspacesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListWorkspacesResponseSchema,
})

export const postV1beta1ParentWorkspacesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    workspaceId: z.string().exactOptional(),
  }),
  json: WorkspaceSchema,
  response: WorkspaceSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'options.requestedPolicyVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PolicySchema,
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})

export const getV1beta1WorkspaceFetchFileDiffHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    path: z.string().exactOptional(),
  }),
  response: FetchFileDiffResponseSchema,
})

export const postV1beta1WorkspaceInstallNpmPackagesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstallNpmPackagesRequestSchema,
  response: InstallNpmPackagesResponseSchema,
})

export const postV1beta1WorkspaceMakeDirectoryHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: MakeDirectoryRequestSchema,
  response: MakeDirectoryResponseSchema,
})

export const postV1beta1WorkspaceMoveDirectoryHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: MoveDirectoryRequestSchema,
  response: MoveDirectoryResponseSchema,
})

export const postV1beta1WorkspaceMoveFileHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: MoveFileRequestSchema,
  response: MoveFileResponseSchema,
})

export const getV1beta1WorkspaceQueryDirectoryContentsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    path: z.string().exactOptional(),
  }),
  response: QueryDirectoryContentsResponseSchema,
})

export const getV1beta1WorkspaceReadFileHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    path: z.string().exactOptional(),
  }),
  response: ReadFileResponseSchema,
})

export const postV1beta1WorkspaceRemoveDirectoryHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RemoveDirectoryRequestSchema,
  response: EmptySchema,
})

export const postV1beta1WorkspaceRemoveFileHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RemoveFileRequestSchema,
  response: EmptySchema,
})

export const postV1beta1WorkspaceWriteFileHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: WriteFileRequestSchema,
  response: WriteFileResponseSchema,
})
