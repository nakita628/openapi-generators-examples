import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TargetSchema = v.pipe(
  v.partial(
    v.object({
      database: v.pipe(
        v.string(),
        v.description("The action's database (Google Cloud project ID) ."),
      ),
      name: v.pipe(v.string(), v.description("The action's name, within `database` and `schema`.")),
      schema: v.pipe(
        v.string(),
        v.description("The action's schema (BigQuery dataset ID), within `database`."),
      ),
    }),
  ),
  v.description(
    'Represents an action identifier. If the action writes output, the output will be written to the referenced database object.',
  ),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const ColumnDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryPolicyTags: v.pipe(
        v.array(v.string()),
        v.description('A list of BigQuery policy tags that will be applied to the column.'),
      ),
      description: v.pipe(v.string(), v.description('A textual description of the column.')),
      path: v.pipe(
        v.array(v.string()),
        v.description(
          'The identifier for the column. Each entry in `path` represents one level of nesting.',
        ),
      ),
    }),
  ),
  v.description('Describes a column.'),
)

export type ColumnDescriptor = v.InferOutput<typeof ColumnDescriptorSchema>

export const RelationDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('A set of BigQuery labels that should be applied to the relation.'),
      ),
      columns: v.pipe(
        v.array(ColumnDescriptorSchema),
        v.description('A list of descriptions of columns within the relation.'),
      ),
      description: v.pipe(v.string(), v.description('A text description of the relation.')),
    }),
  ),
  v.description('Describes a relation and its columns.'),
)

export type RelationDescriptor = v.InferOutput<typeof RelationDescriptorSchema>

export const AssertionSchema = v.pipe(
  v.partial(
    v.object({
      dependencyTargets: v.pipe(
        v.array(TargetSchema),
        v.description('A list of actions that this action depends on.'),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description('Whether this action is disabled (i.e. should not be run).'),
      ),
      parentAction: v.pipe(
        TargetSchema,
        v.description(
          'The parent action of this assertion. Only set if this assertion was automatically generated.',
        ),
      ),
      relationDescriptor: v.pipe(
        RelationDescriptorSchema,
        v.description(
          "Descriptor for the assertion's automatically-generated view and its columns.",
        ),
      ),
      selectQuery: v.pipe(
        v.string(),
        v.description(
          'The SELECT query which must return zero rows in order for this assertion to succeed.',
        ),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description('Arbitrary, user-defined tags on this action.'),
      ),
    }),
  ),
  v.description('Represents an assertion upon a SQL query which is required return zero rows.'),
)

export type Assertion = v.InferOutput<typeof AssertionSchema>

export const BigQueryActionSchema = v.pipe(
  v.partial(
    v.object({
      sqlScript: v.pipe(
        v.string(),
        v.description('Output only. The generated BigQuery SQL script that will be executed.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents a workflow action that will run against BigQuery.'),
)

export type BigQueryAction = v.InferOutput<typeof BigQueryActionSchema>

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const CancelWorkflowInvocationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('`CancelWorkflowInvocation` request message.'),
)

export type CancelWorkflowInvocationRequest = v.InferOutput<
  typeof CancelWorkflowInvocationRequestSchema
>

export const CodeCompilationConfigSchema = v.pipe(
  v.partial(
    v.object({
      assertionSchema: v.pipe(
        v.string(),
        v.description('Optional. The default schema (BigQuery dataset ID) for assertions.'),
      ),
      databaseSuffix: v.pipe(
        v.string(),
        v.description(
          'Optional. The suffix that should be appended to all database (Google Cloud project ID) names.',
        ),
      ),
      defaultDatabase: v.pipe(
        v.string(),
        v.description('Optional. The default database (Google Cloud project ID).'),
      ),
      defaultLocation: v.pipe(
        v.string(),
        v.description(
          'Optional. The default BigQuery location to use. Defaults to "US". See the BigQuery docs for a full list of locations: https://cloud.google.com/bigquery/docs/locations.',
        ),
      ),
      defaultSchema: v.pipe(
        v.string(),
        v.description('Optional. The default schema (BigQuery dataset ID).'),
      ),
      schemaSuffix: v.pipe(
        v.string(),
        v.description(
          'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
        ),
      ),
      tablePrefix: v.pipe(
        v.string(),
        v.description('Optional. The prefix that should be prepended to all table names.'),
      ),
      vars: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. User-defined variables that are made available to project code during compilation.',
        ),
      ),
    }),
  ),
  v.description('Configures various aspects of Dataform code compilation.'),
)

export type CodeCompilationConfig = v.InferOutput<typeof CodeCompilationConfigSchema>

export const CommitAuthorSchema = v.pipe(
  v.partial(
    v.object({
      emailAddress: v.pipe(
        v.string(),
        v.description("Required. The commit author's email address."),
      ),
      name: v.pipe(v.string(), v.description("Required. The commit author's name.")),
    }),
  ),
  v.description('Represents the author of a Git commit.'),
)

export type CommitAuthor = v.InferOutput<typeof CommitAuthorSchema>

export const CommitWorkspaceChangesRequestSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(CommitAuthorSchema, v.description("Required. The commit's author.")),
      commitMessage: v.pipe(v.string(), v.description("Optional. The commit's message.")),
      paths: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Full file paths to commit including filename, rooted at workspace root. If left empty, all files will be committed.',
        ),
      ),
    }),
  ),
  v.description('`CommitWorkspaceChanges` request message.'),
)

export type CommitWorkspaceChangesRequest = v.InferOutput<
  typeof CommitWorkspaceChangesRequestSchema
>

export const CompilationErrorSchema = v.pipe(
  v.partial(
    v.object({
      actionTarget: v.pipe(
        TargetSchema,
        v.description(
          'Output only. The identifier of the action where this error occurred, if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      message: v.pipe(
        v.string(),
        v.description("Output only. The error's top level message."),
        v.metadata({ readOnly: true }),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          'Output only. The path of the file where this error occurred, if available, relative to the project root.',
        ),
        v.metadata({ readOnly: true }),
      ),
      stack: v.pipe(
        v.string(),
        v.description("Output only. The error's full stack trace."),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An error encountered when attempting to compile a Dataform project.'),
)

export type CompilationError = v.InferOutput<typeof CompilationErrorSchema>

export const CompilationResultSchema = v.pipe(
  v.partial(
    v.object({
      codeCompilationConfig: v.pipe(
        CodeCompilationConfigSchema,
        v.description(
          'Immutable. If set, fields of `code_compilation_config` override the default compilation settings that are specified in dataform.json.',
        ),
      ),
      compilationErrors: v.pipe(
        v.array(CompilationErrorSchema),
        v.description('Output only. Errors encountered during project compilation.'),
        v.metadata({ readOnly: true }),
      ),
      dataformCoreVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. The version of `@dataform/core` that was used for compilation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      gitCommitish: v.pipe(
        v.string(),
        v.description(
          'Immutable. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description("Output only. The compilation result's name."),
        v.metadata({ readOnly: true }),
      ),
      releaseConfig: v.pipe(
        v.string(),
        v.description(
          "Immutable. The name of the release config to compile. The release config's 'current_compilation_result' field will be updated to this compilation result. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.",
        ),
      ),
      resolvedGitCommitSha: v.pipe(
        v.string(),
        v.description(
          'Output only. The fully resolved Git commit SHA of the code that was compiled. Not set for compilation results whose source is a workspace.',
        ),
        v.metadata({ readOnly: true }),
      ),
      workspace: v.pipe(
        v.string(),
        v.description(
          'Immutable. The name of the workspace to compile. Must be in the format `projects/*/locations/*/repositories/*/workspaces/*`.',
        ),
      ),
    }),
  ),
  v.description('Represents the result of compiling a Dataform project.'),
)

export type CompilationResult = v.InferOutput<typeof CompilationResultSchema>

export const DeclarationSchema = v.pipe(
  v.partial(
    v.object({
      relationDescriptor: v.pipe(
        RelationDescriptorSchema,
        v.description(
          "Descriptor for the relation and its columns. Used as documentation only, i.e. values here will result in no changes to the relation's metadata.",
        ),
      ),
    }),
  ),
  v.description(
    'Represents a relation which is not managed by Dataform but which may be referenced by Dataform actions.',
  ),
)

export type Declaration = v.InferOutput<typeof DeclarationSchema>

export const OperationsSchema = v.pipe(
  v.partial(
    v.object({
      dependencyTargets: v.pipe(
        v.array(TargetSchema),
        v.description('A list of actions that this action depends on.'),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description('Whether this action is disabled (i.e. should not be run).'),
      ),
      hasOutput: v.pipe(
        v.boolean(),
        v.description('Whether these operations produce an output relation.'),
      ),
      queries: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of arbitrary SQL statements that will be executed without alteration.',
        ),
      ),
      relationDescriptor: v.pipe(
        RelationDescriptorSchema,
        v.description(
          'Descriptor for any output relation and its columns. Only set if `has_output` is true.',
        ),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description('Arbitrary, user-defined tags on this action.'),
      ),
    }),
  ),
  v.description('Represents a list of arbitrary database operations.'),
)

export type Operations = v.InferOutput<typeof OperationsSchema>

export const IncrementalTableConfigSchema = v.pipe(
  v.partial(
    v.object({
      incrementalPostOperations: v.pipe(
        v.array(v.string()),
        v.description('SQL statements to be executed after inserting new rows into the relation.'),
      ),
      incrementalPreOperations: v.pipe(
        v.array(v.string()),
        v.description('SQL statements to be executed before inserting new rows into the relation.'),
      ),
      incrementalSelectQuery: v.pipe(
        v.string(),
        v.description(
          'The SELECT query which returns rows which should be inserted into the relation if it already exists and is not being refreshed.',
        ),
      ),
      refreshDisabled: v.pipe(
        v.boolean(),
        v.description('Whether this table should be protected from being refreshed.'),
      ),
      uniqueKeyParts: v.pipe(
        v.array(v.string()),
        v.description(
          'A set of columns or SQL expressions used to define row uniqueness. If any duplicates are discovered (as defined by `unique_key_parts`), only the newly selected rows (as defined by `incremental_select_query`) will be included in the relation.',
        ),
      ),
      updatePartitionFilter: v.pipe(
        v.string(),
        v.description(
          'A SQL expression conditional used to limit the set of existing rows considered for a merge operation (see `unique_key_parts` for more information).',
        ),
      ),
    }),
  ),
  v.description('Contains settings for relations of type `INCREMENTAL_TABLE`.'),
)

export type IncrementalTableConfig = v.InferOutput<typeof IncrementalTableConfigSchema>

export const RelationSchema = v.pipe(
  v.partial(
    v.object({
      additionalOptions: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional options that will be provided as key/value pairs into the options clause of a create table/view statement. See https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language for more information on which options are supported.',
        ),
      ),
      clusterExpressions: v.pipe(
        v.array(v.string()),
        v.description('A list of columns or SQL expressions used to cluster the table.'),
      ),
      dependencyTargets: v.pipe(
        v.array(TargetSchema),
        v.description('A list of actions that this action depends on.'),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description('Whether this action is disabled (i.e. should not be run).'),
      ),
      incrementalTableConfig: v.pipe(
        IncrementalTableConfigSchema,
        v.description(
          'Configures `INCREMENTAL_TABLE` settings for this relation. Only set if `relation_type` is `INCREMENTAL_TABLE`.',
        ),
      ),
      partitionExpirationDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Sets the partition expiration in days.'),
      ),
      partitionExpression: v.pipe(
        v.string(),
        v.description('The SQL expression used to partition the relation.'),
      ),
      postOperations: v.pipe(
        v.array(v.string()),
        v.description('SQL statements to be executed after creating the relation.'),
      ),
      preOperations: v.pipe(
        v.array(v.string()),
        v.description('SQL statements to be executed before creating the relation.'),
      ),
      relationDescriptor: v.pipe(
        RelationDescriptorSchema,
        v.description('Descriptor for the relation and its columns.'),
      ),
      relationType: v.pipe(
        v.picklist([
          'RELATION_TYPE_UNSPECIFIED',
          'TABLE',
          'VIEW',
          'INCREMENTAL_TABLE',
          'MATERIALIZED_VIEW',
        ]),
        v.description('The type of this relation.'),
      ),
      requirePartitionFilter: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether queries on this table must include a predicate filter that filters on the partitioning column.',
        ),
      ),
      selectQuery: v.pipe(
        v.string(),
        v.description('The SELECT query which returns rows which this relation should contain.'),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description('Arbitrary, user-defined tags on this action.'),
      ),
    }),
  ),
  v.description('Represents a database relation.'),
)

export type Relation = v.InferOutput<typeof RelationSchema>

export const CompilationResultActionSchema = v.pipe(
  v.partial(
    v.object({
      assertion: v.pipe(AssertionSchema, v.description('The assertion executed by this action.')),
      canonicalTarget: v.pipe(
        TargetSchema,
        v.description(
          "The action's identifier if the project had been compiled without any overrides configured. Unique within the compilation result.",
        ),
      ),
      declaration: v.pipe(
        DeclarationSchema,
        v.description('The declaration declared by this action.'),
      ),
      filePath: v.pipe(
        v.string(),
        v.description(
          'The full path including filename in which this action is located, relative to the workspace root.',
        ),
      ),
      operations: v.pipe(
        OperationsSchema,
        v.description('The database operations executed by this action.'),
      ),
      relation: v.pipe(
        RelationSchema,
        v.description('The database relation created/updated by this action.'),
      ),
      target: v.pipe(
        TargetSchema,
        v.description("This action's identifier. Unique within the compilation result."),
      ),
    }),
  ),
  v.description('Represents a single Dataform action in a compilation result.'),
)

export type CompilationResultAction = v.InferOutput<typeof CompilationResultActionSchema>

export const DirectoryEntrySchema = v.pipe(
  v.partial(
    v.object({
      directory: v.pipe(v.string(), v.description('A child directory in the directory.')),
      file: v.pipe(v.string(), v.description('A file in the directory.')),
    }),
  ),
  v.description('Represents a single entry in a directory.'),
)

export type DirectoryEntry = v.InferOutput<typeof DirectoryEntrySchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FetchFileDiffResponseSchema = v.pipe(
  v.partial(
    v.object({
      formattedDiff: v.pipe(v.string(), v.description('The raw formatted Git diff for the file.')),
    }),
  ),
  v.description('`FetchFileDiff` response message.'),
)

export type FetchFileDiffResponse = v.InferOutput<typeof FetchFileDiffResponseSchema>

export const UncommittedFileChangeSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(
        v.string(),
        v.description("The file's full path including filename, relative to the workspace root."),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ADDED', 'DELETED', 'MODIFIED', 'HAS_CONFLICTS']),
        v.description('Indicates the status of the file.'),
      ),
    }),
  ),
  v.description('Represents the Git state of a file with uncommitted changes.'),
)

export type UncommittedFileChange = v.InferOutput<typeof UncommittedFileChangeSchema>

export const FetchFileGitStatusesResponseSchema = v.pipe(
  v.partial(
    v.object({
      uncommittedFileChanges: v.pipe(
        v.array(UncommittedFileChangeSchema),
        v.description(
          'A list of all files which have uncommitted Git changes. There will only be a single entry for any given file.',
        ),
      ),
    }),
  ),
  v.description('`FetchFileGitStatuses` response message.'),
)

export type FetchFileGitStatusesResponse = v.InferOutput<typeof FetchFileGitStatusesResponseSchema>

export const FetchGitAheadBehindResponseSchema = v.pipe(
  v.partial(
    v.object({
      commitsAhead: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of commits in the remote branch that are not in the workspace.'),
      ),
      commitsBehind: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of commits in the workspace that are not in the remote branch.'),
      ),
    }),
  ),
  v.description('`FetchGitAheadBehind` response message.'),
)

export type FetchGitAheadBehindResponse = v.InferOutput<typeof FetchGitAheadBehindResponseSchema>

export const FetchRemoteBranchesResponseSchema = v.pipe(
  v.partial(
    v.object({
      branches: v.pipe(v.array(v.string()), v.description("The remote repository's branch names.")),
    }),
  ),
  v.description('`FetchRemoteBranches` response message.'),
)

export type FetchRemoteBranchesResponse = v.InferOutput<typeof FetchRemoteBranchesResponseSchema>

export const GitRemoteSettingsSchema = v.pipe(
  v.partial(
    v.object({
      authenticationTokenSecretVersion: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the Secret Manager secret version to use as an authentication token for Git operations. Must be in the format `projects/*/secrets/*/versions/*`.',
        ),
      ),
      defaultBranch: v.pipe(
        v.string(),
        v.description("Required. The Git remote's default branch name."),
      ),
      tokenStatus: v.pipe(
        v.picklist(['TOKEN_STATUS_UNSPECIFIED', 'NOT_FOUND', 'INVALID', 'VALID']),
        v.description('Output only. Indicates the status of the Git access token.'),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.string(), v.description("Required. The Git remote's URL.")),
    }),
  ),
  v.description('Controls Git remote configuration for a repository.'),
)

export type GitRemoteSettings = v.InferOutput<typeof GitRemoteSettingsSchema>

export const InstallNpmPackagesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('`InstallNpmPackages` request message.'),
)

export type InstallNpmPackagesRequest = v.InferOutput<typeof InstallNpmPackagesRequestSchema>

export const InstallNpmPackagesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('`InstallNpmPackages` response message.'),
)

export type InstallNpmPackagesResponse = v.InferOutput<typeof InstallNpmPackagesResponseSchema>

export const IntervalSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  ),
)

export type Interval = v.InferOutput<typeof IntervalSchema>

export const InvocationConfigSchema = v.pipe(
  v.partial(
    v.object({
      fullyRefreshIncrementalTablesEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Optional. When set to true, any incremental tables will be fully refreshed.',
        ),
      ),
      includedTags: v.pipe(
        v.array(v.string()),
        v.description('Optional. The set of tags to include.'),
      ),
      includedTargets: v.pipe(
        v.array(TargetSchema),
        v.description('Optional. The set of action identifiers to include.'),
      ),
      transitiveDependenciesIncluded: v.pipe(
        v.boolean(),
        v.description(
          'Optional. When set to true, transitive dependencies of included actions will be executed.',
        ),
      ),
      transitiveDependentsIncluded: v.pipe(
        v.boolean(),
        v.description(
          'Optional. When set to true, transitive dependents of included actions will be executed.',
        ),
      ),
    }),
  ),
  v.description(
    'Includes various configuration options for a workflow invocation. If both `included_targets` and `included_tags` are unset, all actions will be included.',
  ),
)

export type InvocationConfig = v.InferOutput<typeof InvocationConfigSchema>

export const ListCompilationResultsResponseSchema = v.pipe(
  v.partial(
    v.object({
      compilationResults: v.pipe(
        v.array(CompilationResultSchema),
        v.description('List of compilation results.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations which could not be reached.'),
      ),
    }),
  ),
  v.description('`ListCompilationResults` response message.'),
)

export type ListCompilationResultsResponse = v.InferOutput<
  typeof ListCompilationResultsResponseSchema
>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const ScheduledReleaseRecordSchema = v.pipe(
  v.partial(
    v.object({
      compilationResult: v.pipe(
        v.string(),
        v.description(
          'The name of the created compilation result, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
        ),
      ),
      errorStatus: v.pipe(
        StatusSchema,
        v.description(
          'The error status encountered upon this attempt to create the compilation result, if the attempt was unsuccessful.',
        ),
      ),
      releaseTime: v.pipe(v.string(), v.description('The timestamp of this release attempt.')),
    }),
  ),
  v.description('A record of an attempt to create a compilation result for this release config.'),
)

export type ScheduledReleaseRecord = v.InferOutput<typeof ScheduledReleaseRecordSchema>

export const ReleaseConfigSchema = v.pipe(
  v.partial(
    v.object({
      codeCompilationConfig: v.pipe(
        CodeCompilationConfigSchema,
        v.description(
          'Optional. If set, fields of `code_compilation_config` override the default compilation settings that are specified in dataform.json.',
        ),
      ),
      cronSchedule: v.pipe(
        v.string(),
        v.description(
          'Optional. Optional schedule (in cron format) for automatic creation of compilation results.',
        ),
      ),
      gitCommitish: v.pipe(
        v.string(),
        v.description(
          'Required. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description("Output only. The release config's name."),
        v.metadata({ readOnly: true }),
      ),
      recentScheduledReleaseRecords: v.pipe(
        v.array(ScheduledReleaseRecordSchema),
        v.description(
          'Output only. Records of the 10 most recent scheduled release attempts, ordered in in descending order of `release_time`. Updated whenever automatic creation of a compilation result is triggered by cron_schedule.',
        ),
        v.metadata({ readOnly: true }),
      ),
      releaseCompilationResult: v.pipe(
        v.string(),
        v.description(
          'Optional. The name of the currently released compilation result for this release config. This value is updated when a compilation result is created from this release config, or when this resource is updated by API call (perhaps to roll back to an earlier release). The compilation result must have been created using this release config. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
        ),
      ),
    }),
  ),
  v.description('Represents a Dataform release configuration.'),
)

export type ReleaseConfig = v.InferOutput<typeof ReleaseConfigSchema>

export const ListReleaseConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      releaseConfigs: v.pipe(
        v.array(ReleaseConfigSchema),
        v.description('List of release configs.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations which could not be reached.'),
      ),
    }),
  ),
  v.description('`ListReleaseConfigs` response message.'),
)

export type ListReleaseConfigsResponse = v.InferOutput<typeof ListReleaseConfigsResponseSchema>

export const WorkspaceCompilationOverridesSchema = v.pipe(
  v.partial(
    v.object({
      defaultDatabase: v.pipe(
        v.string(),
        v.description('Optional. The default database (Google Cloud project ID).'),
      ),
      schemaSuffix: v.pipe(
        v.string(),
        v.description(
          'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
        ),
      ),
      tablePrefix: v.pipe(
        v.string(),
        v.description('Optional. The prefix that should be prepended to all table names.'),
      ),
    }),
  ),
  v.description(
    'Configures workspace compilation overrides for a repository. Primarily used by the UI (`console.cloud.google.com`). `schema_suffix` and `table_prefix` can have a special expression - `${workspaceName}`, which refers to the workspace name from which the compilation results will be created. API callers are expected to resolve the expression in these overrides and provide them explicitly in `code_compilation_config` (https://cloud.google.com/dataform/reference/rest/v1beta1/projects.locations.repositories.compilationResults#codecompilationconfig) when creating workspace-scoped compilation results.',
  ),
)

export type WorkspaceCompilationOverrides = v.InferOutput<
  typeof WorkspaceCompilationOverridesSchema
>

export const RepositorySchema = v.pipe(
  v.partial(
    v.object({
      gitRemoteSettings: v.pipe(
        GitRemoteSettingsSchema,
        v.description('Optional. If set, configures this repository to be linked to a Git remote.'),
      ),
      name: v.pipe(
        v.string(),
        v.description("Output only. The repository's name."),
        v.metadata({ readOnly: true }),
      ),
      npmrcEnvironmentVariablesSecretVersion: v.pipe(
        v.string(),
        v.description(
          'Optional. The name of the Secret Manager secret version to be used to interpolate variables into the .npmrc file for package installation operations. Must be in the format `projects/*/secrets/*/versions/*`. The file itself must be in a JSON format.',
        ),
      ),
      workspaceCompilationOverrides: v.pipe(
        WorkspaceCompilationOverridesSchema,
        v.description(
          'Optional. If set, fields of `workspace_compilation_overrides` override the default compilation settings that are specified in dataform.json when creating workspace-scoped compilation results. See documentation for `WorkspaceCompilationOverrides` for more information.',
        ),
      ),
    }),
  ),
  v.description('Represents a Dataform Git repository.'),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const ListRepositoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      repositories: v.pipe(v.array(RepositorySchema), v.description('List of repositories.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations which could not be reached.'),
      ),
    }),
  ),
  v.description('`ListRepositories` response message.'),
)

export type ListRepositoriesResponse = v.InferOutput<typeof ListRepositoriesResponseSchema>

export const ScheduledExecutionRecordSchema = v.pipe(
  v.partial(
    v.object({
      errorStatus: v.pipe(
        StatusSchema,
        v.description(
          'The error status encountered upon this attempt to create the workflow invocation, if the attempt was unsuccessful.',
        ),
      ),
      executionTime: v.pipe(v.string(), v.description('The timestamp of this execution attempt.')),
      workflowInvocation: v.pipe(
        v.string(),
        v.description(
          'The name of the created workflow invocation, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/workflowInvocations/*`.',
        ),
      ),
    }),
  ),
  v.description('A record of an attempt to create a workflow invocation for this workflow config.'),
)

export type ScheduledExecutionRecord = v.InferOutput<typeof ScheduledExecutionRecordSchema>

export const WorkflowConfigSchema = v.pipe(
  v.partial(
    v.object({
      cronSchedule: v.pipe(
        v.string(),
        v.description(
          'Optional. Optional schedule (in cron format) for automatic execution of this workflow config.',
        ),
      ),
      invocationConfig: v.pipe(
        InvocationConfigSchema,
        v.description('Optional. If left unset, a default InvocationConfig will be used.'),
      ),
      name: v.pipe(
        v.string(),
        v.description("Output only. The workflow config's name."),
        v.metadata({ readOnly: true }),
      ),
      recentScheduledExecutionRecords: v.pipe(
        v.array(ScheduledExecutionRecordSchema),
        v.description(
          'Output only. Records of the 10 most recent scheduled execution attempts, ordered in in descending order of `execution_time`. Updated whenever automatic creation of a workflow invocation is triggered by cron_schedule.',
        ),
        v.metadata({ readOnly: true }),
      ),
      releaseConfig: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the release config whose release_compilation_result should be executed. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
        ),
      ),
    }),
  ),
  v.description('Represents a Dataform workflow configuration.'),
)

export type WorkflowConfig = v.InferOutput<typeof WorkflowConfigSchema>

export const ListWorkflowConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations which could not be reached.'),
      ),
      workflowConfigs: v.pipe(
        v.array(WorkflowConfigSchema),
        v.description('List of workflow configs.'),
      ),
    }),
  ),
  v.description('`ListWorkflowConfigs` response message.'),
)

export type ListWorkflowConfigsResponse = v.InferOutput<typeof ListWorkflowConfigsResponseSchema>

export const WorkflowInvocationSchema = v.pipe(
  v.partial(
    v.object({
      compilationResult: v.pipe(
        v.string(),
        v.description(
          'Immutable. The name of the compilation result to compile. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
        ),
      ),
      invocationConfig: v.pipe(
        InvocationConfigSchema,
        v.description('Immutable. If left unset, a default InvocationConfig will be used.'),
      ),
      invocationTiming: v.pipe(
        IntervalSchema,
        v.description("Output only. This workflow invocation's timing details."),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description("Output only. The workflow invocation's name."),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'RUNNING',
          'SUCCEEDED',
          'CANCELLED',
          'FAILED',
          'CANCELING',
        ]),
        v.description("Output only. This workflow invocation's current state."),
        v.metadata({ readOnly: true }),
      ),
      workflowConfig: v.pipe(
        v.string(),
        v.description(
          'Immutable. The name of the workflow config to invoke. Must be in the format `projects/*/locations/*/repositories/*/workflowConfigs/*`.',
        ),
      ),
    }),
  ),
  v.description('Represents a single invocation of a compilation result.'),
)

export type WorkflowInvocation = v.InferOutput<typeof WorkflowInvocationSchema>

export const ListWorkflowInvocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations which could not be reached.'),
      ),
      workflowInvocations: v.pipe(
        v.array(WorkflowInvocationSchema),
        v.description('List of workflow invocations.'),
      ),
    }),
  ),
  v.description('`ListWorkflowInvocations` response message.'),
)

export type ListWorkflowInvocationsResponse = v.InferOutput<
  typeof ListWorkflowInvocationsResponseSchema
>

export const WorkspaceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description("Output only. The workspace's name."),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents a Dataform Git workspace.'),
)

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations which could not be reached.'),
      ),
      workspaces: v.pipe(v.array(WorkspaceSchema), v.description('List of workspaces.')),
    }),
  ),
  v.description('`ListWorkspaces` response message.'),
)

export type ListWorkspacesResponse = v.InferOutput<typeof ListWorkspacesResponseSchema>

export const MakeDirectoryRequestSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(
        v.string(),
        v.description(
          "Required. The directory's full path including directory name, relative to the workspace root.",
        ),
      ),
    }),
  ),
  v.description('`MakeDirectory` request message.'),
)

export type MakeDirectoryRequest = v.InferOutput<typeof MakeDirectoryRequestSchema>

export const MakeDirectoryResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('`MakeDirectory` response message.'),
)

export type MakeDirectoryResponse = v.InferOutput<typeof MakeDirectoryResponseSchema>

export const MoveDirectoryRequestSchema = v.pipe(
  v.partial(
    v.object({
      newPath: v.pipe(
        v.string(),
        v.description(
          'Required. The new path for the directory including directory name, rooted at workspace root.',
        ),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          "Required. The directory's full path including directory name, relative to the workspace root.",
        ),
      ),
    }),
  ),
  v.description('`MoveDirectory` request message.'),
)

export type MoveDirectoryRequest = v.InferOutput<typeof MoveDirectoryRequestSchema>

export const MoveDirectoryResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('`MoveDirectory` response message.'),
)

export type MoveDirectoryResponse = v.InferOutput<typeof MoveDirectoryResponseSchema>

export const MoveFileRequestSchema = v.pipe(
  v.partial(
    v.object({
      newPath: v.pipe(
        v.string(),
        v.description(
          "Required. The file's new path including filename, relative to the workspace root.",
        ),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          "Required. The file's full path including filename, relative to the workspace root.",
        ),
      ),
    }),
  ),
  v.description('`MoveFile` request message.'),
)

export type MoveFileRequest = v.InferOutput<typeof MoveFileRequestSchema>

export const MoveFileResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('`MoveFile` response message.'),
)

export type MoveFileResponse = v.InferOutput<typeof MoveFileResponseSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      statusDetail: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      bindings: v.pipe(
        v.array(BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const PullGitCommitsRequestSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(
        CommitAuthorSchema,
        v.description(
          'Required. The author of any merge commit which may be created as a result of merging fetched Git commits into this workspace.',
        ),
      ),
      remoteBranch: v.pipe(
        v.string(),
        v.description(
          "Optional. The name of the branch in the Git remote from which to pull commits. If left unset, the repository's default branch name will be used.",
        ),
      ),
    }),
  ),
  v.description('`PullGitCommits` request message.'),
)

export type PullGitCommitsRequest = v.InferOutput<typeof PullGitCommitsRequestSchema>

export const PushGitCommitsRequestSchema = v.pipe(
  v.partial(
    v.object({
      remoteBranch: v.pipe(
        v.string(),
        v.description(
          "Optional. The name of the branch in the Git remote to which commits should be pushed. If left unset, the repository's default branch name will be used.",
        ),
      ),
    }),
  ),
  v.description('`PushGitCommits` request message.'),
)

export type PushGitCommitsRequest = v.InferOutput<typeof PushGitCommitsRequestSchema>

export const QueryCompilationResultActionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      compilationResultActions: v.pipe(
        v.array(CompilationResultActionSchema),
        v.description('List of compilation result actions.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('`QueryCompilationResultActions` response message.'),
)

export type QueryCompilationResultActionsResponse = v.InferOutput<
  typeof QueryCompilationResultActionsResponseSchema
>

export const QueryDirectoryContentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      directoryEntries: v.pipe(
        v.array(DirectoryEntrySchema),
        v.description('List of entries in the directory.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('`QueryDirectoryContents` response message.'),
)

export type QueryDirectoryContentsResponse = v.InferOutput<
  typeof QueryDirectoryContentsResponseSchema
>

export const WorkflowInvocationActionSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryAction: v.pipe(
        BigQueryActionSchema,
        v.description("Output only. The workflow action's bigquery action details."),
        v.metadata({ readOnly: true }),
      ),
      canonicalTarget: v.pipe(
        TargetSchema,
        v.description(
          "Output only. The action's identifier if the project had been compiled without any overrides configured. Unique within the compilation result.",
        ),
        v.metadata({ readOnly: true }),
      ),
      failureReason: v.pipe(
        v.string(),
        v.description(
          "Output only. If and only if action's state is FAILED a failure reason is set.",
        ),
        v.metadata({ readOnly: true }),
      ),
      invocationTiming: v.pipe(
        IntervalSchema,
        v.description(
          "Output only. This action's timing details. `start_time` will be set if the action is in [RUNNING, SUCCEEDED, CANCELLED, FAILED] state. `end_time` will be set if the action is in [SUCCEEDED, CANCELLED, FAILED] state.",
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'PENDING',
          'RUNNING',
          'SKIPPED',
          'DISABLED',
          'SUCCEEDED',
          'CANCELLED',
          'FAILED',
        ]),
        v.description("Output only. This action's current state."),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        TargetSchema,
        v.description(
          "Output only. This action's identifier. Unique within the workflow invocation.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents a single action in a workflow invocation.'),
)

export type WorkflowInvocationAction = v.InferOutput<typeof WorkflowInvocationActionSchema>

export const QueryWorkflowInvocationActionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      workflowInvocationActions: v.pipe(
        v.array(WorkflowInvocationActionSchema),
        v.description('List of workflow invocation actions.'),
      ),
    }),
  ),
  v.description('`QueryWorkflowInvocationActions` response message.'),
)

export type QueryWorkflowInvocationActionsResponse = v.InferOutput<
  typeof QueryWorkflowInvocationActionsResponseSchema
>

export const ReadFileResponseSchema = v.pipe(
  v.partial(v.object({ fileContents: v.pipe(v.string(), v.description("The file's contents.")) })),
  v.description('`ReadFile` response message.'),
)

export type ReadFileResponse = v.InferOutput<typeof ReadFileResponseSchema>

export const RemoveDirectoryRequestSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(
        v.string(),
        v.description(
          "Required. The directory's full path including directory name, relative to the workspace root.",
        ),
      ),
    }),
  ),
  v.description('`RemoveDirectory` request message.'),
)

export type RemoveDirectoryRequest = v.InferOutput<typeof RemoveDirectoryRequestSchema>

export const RemoveFileRequestSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(
        v.string(),
        v.description(
          "Required. The file's full path including filename, relative to the workspace root.",
        ),
      ),
    }),
  ),
  v.description('`RemoveFile` request message.'),
)

export type RemoveFileRequest = v.InferOutput<typeof RemoveFileRequestSchema>

export const ResetWorkspaceChangesRequestSchema = v.pipe(
  v.partial(
    v.object({
      clean: v.pipe(
        v.boolean(),
        v.description('Optional. If set to true, untracked files will be deleted.'),
      ),
      paths: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Full file paths to reset back to their committed state including filename, rooted at workspace root. If left empty, all files will be reset.',
        ),
      ),
    }),
  ),
  v.description('`ResetWorkspaceChanges` request message.'),
)

export type ResetWorkspaceChangesRequest = v.InferOutput<typeof ResetWorkspaceChangesRequestSchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

export const WriteFileRequestSchema = v.pipe(
  v.partial(
    v.object({
      contents: v.pipe(v.string(), v.description("Required. The file's contents.")),
      path: v.pipe(v.string(), v.description('Required. The file.')),
    }),
  ),
  v.description('`WriteFile` request message.'),
)

export type WriteFileRequest = v.InferOutput<typeof WriteFileRequestSchema>

export const WriteFileResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('`WriteFile` response message.'),
)

export type WriteFileResponse = v.InferOutput<typeof WriteFileResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: WorkspaceSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: WorkflowConfigSchema,
  response: WorkflowConfigSchema,
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelWorkflowInvocationRequestSchema,
  response: EmptySchema,
})

export const postV1beta1NameCommitHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CommitWorkspaceChangesRequestSchema,
  response: EmptySchema,
})

export const getV1beta1NameFetchFileGitStatusesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FetchFileGitStatusesResponseSchema,
})

export const getV1beta1NameFetchGitAheadBehindHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      remoteBranch: v.string(),
    }),
  ),
  response: FetchGitAheadBehindResponseSchema,
})

export const getV1beta1NameFetchRemoteBranchesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FetchRemoteBranchesResponseSchema,
})

export const postV1beta1NamePullHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PullGitCommitsRequestSchema,
  response: EmptySchema,
})

export const postV1beta1NamePushHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PushGitCommitsRequestSchema,
  response: EmptySchema,
})

export const getV1beta1NameQueryHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: QueryWorkflowInvocationActionsResponseSchema,
})

export const postV1beta1NameResetHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ResetWorkspaceChangesRequestSchema,
  response: EmptySchema,
})

export const getV1beta1ParentCompilationResultsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCompilationResultsResponseSchema,
})

export const postV1beta1ParentCompilationResultsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CompilationResultSchema,
  response: CompilationResultSchema,
})

export const getV1beta1ParentReleaseConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListReleaseConfigsResponseSchema,
})

export const postV1beta1ParentReleaseConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      releaseConfigId: v.string(),
    }),
  ),
  json: ReleaseConfigSchema,
  response: ReleaseConfigSchema,
})

export const getV1beta1ParentRepositoriesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListRepositoriesResponseSchema,
})

export const postV1beta1ParentRepositoriesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      repositoryId: v.string(),
    }),
  ),
  json: RepositorySchema,
  response: RepositorySchema,
})

export const getV1beta1ParentWorkflowConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListWorkflowConfigsResponseSchema,
})

export const postV1beta1ParentWorkflowConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      workflowConfigId: v.string(),
    }),
  ),
  json: WorkflowConfigSchema,
  response: WorkflowConfigSchema,
})

export const getV1beta1ParentWorkflowInvocationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListWorkflowInvocationsResponseSchema,
})

export const postV1beta1ParentWorkflowInvocationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: WorkflowInvocationSchema,
  response: WorkflowInvocationSchema,
})

export const getV1beta1ParentWorkspacesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListWorkspacesResponseSchema,
})

export const postV1beta1ParentWorkspacesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      workspaceId: v.string(),
    }),
  ),
  json: WorkspaceSchema,
  response: WorkspaceSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'options.requestedPolicyVersion': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PolicySchema,
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})

export const getV1beta1WorkspaceFetchFileDiffHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      path: v.string(),
    }),
  ),
  response: FetchFileDiffResponseSchema,
})

export const postV1beta1WorkspaceInstallNpmPackagesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstallNpmPackagesRequestSchema,
  response: InstallNpmPackagesResponseSchema,
})

export const postV1beta1WorkspaceMakeDirectoryHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: MakeDirectoryRequestSchema,
  response: MakeDirectoryResponseSchema,
})

export const postV1beta1WorkspaceMoveDirectoryHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: MoveDirectoryRequestSchema,
  response: MoveDirectoryResponseSchema,
})

export const postV1beta1WorkspaceMoveFileHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: MoveFileRequestSchema,
  response: MoveFileResponseSchema,
})

export const getV1beta1WorkspaceQueryDirectoryContentsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      path: v.string(),
    }),
  ),
  response: QueryDirectoryContentsResponseSchema,
})

export const getV1beta1WorkspaceReadFileHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      path: v.string(),
    }),
  ),
  response: ReadFileResponseSchema,
})

export const postV1beta1WorkspaceRemoveDirectoryHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RemoveDirectoryRequestSchema,
  response: EmptySchema,
})

export const postV1beta1WorkspaceRemoveFileHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RemoveFileRequestSchema,
  response: EmptySchema,
})

export const postV1beta1WorkspaceWriteFileHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: WriteFileRequestSchema,
  response: WriteFileResponseSchema,
})
