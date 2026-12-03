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

export const TargetSchema = Type.Object(
  {
    database: Type.Optional(
      Type.String({ description: "The action's database (Google Cloud project ID) ." }),
    ),
    name: Type.Optional(
      Type.String({ description: "The action's name, within `database` and `schema`." }),
    ),
    schema: Type.Optional(
      Type.String({ description: "The action's schema (BigQuery dataset ID), within `database`." }),
    ),
  },
  {
    ref: 'Target',
    description:
      'Represents an action identifier. If the action writes output, the output will be written to the referenced database object.',
  },
)

export type Target = Static<typeof TargetSchema>

export const ColumnDescriptorSchema = Type.Object(
  {
    bigqueryPolicyTags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of BigQuery policy tags that will be applied to the column.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A textual description of the column.' }),
    ),
    path: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The identifier for the column. Each entry in `path` represents one level of nesting.',
      }),
    ),
  },
  { ref: 'ColumnDescriptor', description: 'Describes a column.' },
)

export type ColumnDescriptor = Static<typeof ColumnDescriptorSchema>

export const RelationDescriptorSchema = Type.Object(
  {
    bigqueryLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A set of BigQuery labels that should be applied to the relation.',
      }),
    ),
    columns: Type.Optional(
      Type.Array(ColumnDescriptorSchema, {
        description: 'A list of descriptions of columns within the relation.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A text description of the relation.' })),
  },
  { ref: 'RelationDescriptor', description: 'Describes a relation and its columns.' },
)

export type RelationDescriptor = Static<typeof RelationDescriptorSchema>

export const AssertionSchema = Type.Object(
  {
    dependencyTargets: Type.Optional(
      Type.Array(TargetSchema, { description: 'A list of actions that this action depends on.' }),
    ),
    disabled: Type.Optional(
      Type.Boolean({ description: 'Whether this action is disabled (i.e. should not be run).' }),
    ),
    parentAction: Type.Optional(TargetSchema),
    relationDescriptor: Type.Optional(RelationDescriptorSchema),
    selectQuery: Type.Optional(
      Type.String({
        description:
          'The SELECT query which must return zero rows in order for this assertion to succeed.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Arbitrary, user-defined tags on this action.' }),
    ),
  },
  {
    ref: 'Assertion',
    description: 'Represents an assertion upon a SQL query which is required return zero rows.',
  },
)

export type Assertion = Static<typeof AssertionSchema>

export const BigQueryActionSchema = Type.Object(
  {
    sqlScript: Type.Optional(
      Type.String({
        description: 'Output only. The generated BigQuery SQL script that will be executed.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'BigQueryAction',
    description: 'Represents a workflow action that will run against BigQuery.',
  },
)

export type BigQueryAction = Static<typeof BigQueryActionSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const CancelWorkflowInvocationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelWorkflowInvocationRequest',
    description: '`CancelWorkflowInvocation` request message.',
  },
)

export type CancelWorkflowInvocationRequest = Static<typeof CancelWorkflowInvocationRequestSchema>

export const CodeCompilationConfigSchema = Type.Object(
  {
    assertionSchema: Type.Optional(
      Type.String({
        description: 'Optional. The default schema (BigQuery dataset ID) for assertions.',
      }),
    ),
    databaseSuffix: Type.Optional(
      Type.String({
        description:
          'Optional. The suffix that should be appended to all database (Google Cloud project ID) names.',
      }),
    ),
    defaultDatabase: Type.Optional(
      Type.String({ description: 'Optional. The default database (Google Cloud project ID).' }),
    ),
    defaultLocation: Type.Optional(
      Type.String({
        description:
          'Optional. The default BigQuery location to use. Defaults to "US". See the BigQuery docs for a full list of locations: https://cloud.google.com/bigquery/docs/locations.',
      }),
    ),
    defaultSchema: Type.Optional(
      Type.String({ description: 'Optional. The default schema (BigQuery dataset ID).' }),
    ),
    schemaSuffix: Type.Optional(
      Type.String({
        description:
          'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
      }),
    ),
    tablePrefix: Type.Optional(
      Type.String({
        description: 'Optional. The prefix that should be prepended to all table names.',
      }),
    ),
    vars: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. User-defined variables that are made available to project code during compilation.',
      }),
    ),
  },
  {
    ref: 'CodeCompilationConfig',
    description: 'Configures various aspects of Dataform code compilation.',
  },
)

export type CodeCompilationConfig = Static<typeof CodeCompilationConfigSchema>

export const CommitAuthorSchema = Type.Object(
  {
    emailAddress: Type.Optional(
      Type.String({ description: "Required. The commit author's email address." }),
    ),
    name: Type.Optional(Type.String({ description: "Required. The commit author's name." })),
  },
  { ref: 'CommitAuthor', description: 'Represents the author of a Git commit.' },
)

export type CommitAuthor = Static<typeof CommitAuthorSchema>

export const CommitWorkspaceChangesRequestSchema = Type.Object(
  {
    author: Type.Optional(CommitAuthorSchema),
    commitMessage: Type.Optional(Type.String({ description: "Optional. The commit's message." })),
    paths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Full file paths to commit including filename, rooted at workspace root. If left empty, all files will be committed.',
      }),
    ),
  },
  {
    ref: 'CommitWorkspaceChangesRequest',
    description: '`CommitWorkspaceChanges` request message.',
  },
)

export type CommitWorkspaceChangesRequest = Static<typeof CommitWorkspaceChangesRequestSchema>

export const CompilationErrorSchema = Type.Object(
  {
    actionTarget: Type.Optional(TargetSchema),
    message: Type.Optional(
      Type.String({ description: "Output only. The error's top level message.", readOnly: true }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'Output only. The path of the file where this error occurred, if available, relative to the project root.',
        readOnly: true,
      }),
    ),
    stack: Type.Optional(
      Type.String({ description: "Output only. The error's full stack trace.", readOnly: true }),
    ),
  },
  {
    ref: 'CompilationError',
    description: 'An error encountered when attempting to compile a Dataform project.',
  },
)

export type CompilationError = Static<typeof CompilationErrorSchema>

export const CompilationResultSchema = Type.Object(
  {
    codeCompilationConfig: Type.Optional(CodeCompilationConfigSchema),
    compilationErrors: Type.Optional(
      Type.Array(CompilationErrorSchema, {
        description: 'Output only. Errors encountered during project compilation.',
        readOnly: true,
      }),
    ),
    dataformCoreVersion: Type.Optional(
      Type.String({
        description: 'Output only. The version of `@dataform/core` that was used for compilation.',
        readOnly: true,
      }),
    ),
    gitCommitish: Type.Optional(
      Type.String({
        description:
          'Immutable. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: "Output only. The compilation result's name.", readOnly: true }),
    ),
    releaseConfig: Type.Optional(
      Type.String({
        description:
          "Immutable. The name of the release config to compile. The release config's 'current_compilation_result' field will be updated to this compilation result. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.",
      }),
    ),
    resolvedGitCommitSha: Type.Optional(
      Type.String({
        description:
          'Output only. The fully resolved Git commit SHA of the code that was compiled. Not set for compilation results whose source is a workspace.',
        readOnly: true,
      }),
    ),
    workspace: Type.Optional(
      Type.String({
        description:
          'Immutable. The name of the workspace to compile. Must be in the format `projects/*/locations/*/repositories/*/workspaces/*`.',
      }),
    ),
  },
  {
    ref: 'CompilationResult',
    description: 'Represents the result of compiling a Dataform project.',
  },
)

export type CompilationResult = Static<typeof CompilationResultSchema>

export const DeclarationSchema = Type.Object(
  { relationDescriptor: Type.Optional(RelationDescriptorSchema) },
  {
    ref: 'Declaration',
    description:
      'Represents a relation which is not managed by Dataform but which may be referenced by Dataform actions.',
  },
)

export type Declaration = Static<typeof DeclarationSchema>

export const OperationsSchema = Type.Object(
  {
    dependencyTargets: Type.Optional(
      Type.Array(TargetSchema, { description: 'A list of actions that this action depends on.' }),
    ),
    disabled: Type.Optional(
      Type.Boolean({ description: 'Whether this action is disabled (i.e. should not be run).' }),
    ),
    hasOutput: Type.Optional(
      Type.Boolean({ description: 'Whether these operations produce an output relation.' }),
    ),
    queries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of arbitrary SQL statements that will be executed without alteration.',
      }),
    ),
    relationDescriptor: Type.Optional(RelationDescriptorSchema),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Arbitrary, user-defined tags on this action.' }),
    ),
  },
  { ref: 'Operations', description: 'Represents a list of arbitrary database operations.' },
)

export type Operations = Static<typeof OperationsSchema>

export const IncrementalTableConfigSchema = Type.Object(
  {
    incrementalPostOperations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'SQL statements to be executed after inserting new rows into the relation.',
      }),
    ),
    incrementalPreOperations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'SQL statements to be executed before inserting new rows into the relation.',
      }),
    ),
    incrementalSelectQuery: Type.Optional(
      Type.String({
        description:
          'The SELECT query which returns rows which should be inserted into the relation if it already exists and is not being refreshed.',
      }),
    ),
    refreshDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether this table should be protected from being refreshed.' }),
    ),
    uniqueKeyParts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of columns or SQL expressions used to define row uniqueness. If any duplicates are discovered (as defined by `unique_key_parts`), only the newly selected rows (as defined by `incremental_select_query`) will be included in the relation.',
      }),
    ),
    updatePartitionFilter: Type.Optional(
      Type.String({
        description:
          'A SQL expression conditional used to limit the set of existing rows considered for a merge operation (see `unique_key_parts` for more information).',
      }),
    ),
  },
  {
    ref: 'IncrementalTableConfig',
    description: 'Contains settings for relations of type `INCREMENTAL_TABLE`.',
  },
)

export type IncrementalTableConfig = Static<typeof IncrementalTableConfigSchema>

export const RelationSchema = Type.Object(
  {
    additionalOptions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional options that will be provided as key/value pairs into the options clause of a create table/view statement. See https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language for more information on which options are supported.',
      }),
    ),
    clusterExpressions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of columns or SQL expressions used to cluster the table.',
      }),
    ),
    dependencyTargets: Type.Optional(
      Type.Array(TargetSchema, { description: 'A list of actions that this action depends on.' }),
    ),
    disabled: Type.Optional(
      Type.Boolean({ description: 'Whether this action is disabled (i.e. should not be run).' }),
    ),
    incrementalTableConfig: Type.Optional(IncrementalTableConfigSchema),
    partitionExpirationDays: Type.Optional(
      Type.Integer({ description: 'Sets the partition expiration in days.' }),
    ),
    partitionExpression: Type.Optional(
      Type.String({ description: 'The SQL expression used to partition the relation.' }),
    ),
    postOperations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'SQL statements to be executed after creating the relation.',
      }),
    ),
    preOperations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'SQL statements to be executed before creating the relation.',
      }),
    ),
    relationDescriptor: Type.Optional(RelationDescriptorSchema),
    relationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATION_TYPE_UNSPECIFIED'),
          Type.Literal('TABLE'),
          Type.Literal('VIEW'),
          Type.Literal('INCREMENTAL_TABLE'),
          Type.Literal('MATERIALIZED_VIEW'),
        ],
        { description: 'The type of this relation.' },
      ),
    ),
    requirePartitionFilter: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether queries on this table must include a predicate filter that filters on the partitioning column.',
      }),
    ),
    selectQuery: Type.Optional(
      Type.String({
        description: 'The SELECT query which returns rows which this relation should contain.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Arbitrary, user-defined tags on this action.' }),
    ),
  },
  { ref: 'Relation', description: 'Represents a database relation.' },
)

export type Relation = Static<typeof RelationSchema>

export const CompilationResultActionSchema = Type.Object(
  {
    assertion: Type.Optional(AssertionSchema),
    canonicalTarget: Type.Optional(TargetSchema),
    declaration: Type.Optional(DeclarationSchema),
    filePath: Type.Optional(
      Type.String({
        description:
          'The full path including filename in which this action is located, relative to the workspace root.',
      }),
    ),
    operations: Type.Optional(OperationsSchema),
    relation: Type.Optional(RelationSchema),
    target: Type.Optional(TargetSchema),
  },
  {
    ref: 'CompilationResultAction',
    description: 'Represents a single Dataform action in a compilation result.',
  },
)

export type CompilationResultAction = Static<typeof CompilationResultActionSchema>

export const DirectoryEntrySchema = Type.Object(
  {
    directory: Type.Optional(Type.String({ description: 'A child directory in the directory.' })),
    file: Type.Optional(Type.String({ description: 'A file in the directory.' })),
  },
  { ref: 'DirectoryEntry', description: 'Represents a single entry in a directory.' },
)

export type DirectoryEntry = Static<typeof DirectoryEntrySchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FetchFileDiffResponseSchema = Type.Object(
  {
    formattedDiff: Type.Optional(
      Type.String({ description: 'The raw formatted Git diff for the file.' }),
    ),
  },
  { ref: 'FetchFileDiffResponse', description: '`FetchFileDiff` response message.' },
)

export type FetchFileDiffResponse = Static<typeof FetchFileDiffResponseSchema>

export const UncommittedFileChangeSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description: "The file's full path including filename, relative to the workspace root.",
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ADDED'),
          Type.Literal('DELETED'),
          Type.Literal('MODIFIED'),
          Type.Literal('HAS_CONFLICTS'),
        ],
        { description: 'Indicates the status of the file.' },
      ),
    ),
  },
  {
    ref: 'UncommittedFileChange',
    description: 'Represents the Git state of a file with uncommitted changes.',
  },
)

export type UncommittedFileChange = Static<typeof UncommittedFileChangeSchema>

export const FetchFileGitStatusesResponseSchema = Type.Object(
  {
    uncommittedFileChanges: Type.Optional(
      Type.Array(UncommittedFileChangeSchema, {
        description:
          'A list of all files which have uncommitted Git changes. There will only be a single entry for any given file.',
      }),
    ),
  },
  { ref: 'FetchFileGitStatusesResponse', description: '`FetchFileGitStatuses` response message.' },
)

export type FetchFileGitStatusesResponse = Static<typeof FetchFileGitStatusesResponseSchema>

export const FetchGitAheadBehindResponseSchema = Type.Object(
  {
    commitsAhead: Type.Optional(
      Type.Integer({
        description: 'The number of commits in the remote branch that are not in the workspace.',
      }),
    ),
    commitsBehind: Type.Optional(
      Type.Integer({
        description: 'The number of commits in the workspace that are not in the remote branch.',
      }),
    ),
  },
  { ref: 'FetchGitAheadBehindResponse', description: '`FetchGitAheadBehind` response message.' },
)

export type FetchGitAheadBehindResponse = Static<typeof FetchGitAheadBehindResponseSchema>

export const FetchRemoteBranchesResponseSchema = Type.Object(
  {
    branches: Type.Optional(
      Type.Array(Type.String(), { description: "The remote repository's branch names." }),
    ),
  },
  { ref: 'FetchRemoteBranchesResponse', description: '`FetchRemoteBranches` response message.' },
)

export type FetchRemoteBranchesResponse = Static<typeof FetchRemoteBranchesResponseSchema>

export const GitRemoteSettingsSchema = Type.Object(
  {
    authenticationTokenSecretVersion: Type.Optional(
      Type.String({
        description:
          'Required. The name of the Secret Manager secret version to use as an authentication token for Git operations. Must be in the format `projects/*/secrets/*/versions/*`.',
      }),
    ),
    defaultBranch: Type.Optional(
      Type.String({ description: "Required. The Git remote's default branch name." }),
    ),
    tokenStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('TOKEN_STATUS_UNSPECIFIED'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('INVALID'),
          Type.Literal('VALID'),
        ],
        {
          description: 'Output only. Indicates the status of the Git access token.',
          readOnly: true,
        },
      ),
    ),
    url: Type.Optional(Type.String({ description: "Required. The Git remote's URL." })),
  },
  { ref: 'GitRemoteSettings', description: 'Controls Git remote configuration for a repository.' },
)

export type GitRemoteSettings = Static<typeof GitRemoteSettingsSchema>

export const InstallNpmPackagesRequestSchema = Type.Object(
  {},
  { ref: 'InstallNpmPackagesRequest', description: '`InstallNpmPackages` request message.' },
)

export type InstallNpmPackagesRequest = Static<typeof InstallNpmPackagesRequestSchema>

export const InstallNpmPackagesResponseSchema = Type.Object(
  {},
  { ref: 'InstallNpmPackagesResponse', description: '`InstallNpmPackages` response message.' },
)

export type InstallNpmPackagesResponse = Static<typeof InstallNpmPackagesResponseSchema>

export const IntervalSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
      }),
    ),
  },
  {
    ref: 'Interval',
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  },
)

export type Interval = Static<typeof IntervalSchema>

export const InvocationConfigSchema = Type.Object(
  {
    fullyRefreshIncrementalTablesEnabled: Type.Optional(
      Type.Boolean({
        description: 'Optional. When set to true, any incremental tables will be fully refreshed.',
      }),
    ),
    includedTags: Type.Optional(
      Type.Array(Type.String(), { description: 'Optional. The set of tags to include.' }),
    ),
    includedTargets: Type.Optional(
      Type.Array(TargetSchema, {
        description: 'Optional. The set of action identifiers to include.',
      }),
    ),
    transitiveDependenciesIncluded: Type.Optional(
      Type.Boolean({
        description:
          'Optional. When set to true, transitive dependencies of included actions will be executed.',
      }),
    ),
    transitiveDependentsIncluded: Type.Optional(
      Type.Boolean({
        description:
          'Optional. When set to true, transitive dependents of included actions will be executed.',
      }),
    ),
  },
  {
    ref: 'InvocationConfig',
    description:
      'Includes various configuration options for a workflow invocation. If both `included_targets` and `included_tags` are unset, all actions will be included.',
  },
)

export type InvocationConfig = Static<typeof InvocationConfigSchema>

export const ListCompilationResultsResponseSchema = Type.Object(
  {
    compilationResults: Type.Optional(
      Type.Array(CompilationResultSchema, { description: 'List of compilation results.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations which could not be reached.' }),
    ),
  },
  {
    ref: 'ListCompilationResultsResponse',
    description: '`ListCompilationResults` response message.',
  },
)

export type ListCompilationResultsResponse = Static<typeof ListCompilationResultsResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const ScheduledReleaseRecordSchema = Type.Object(
  {
    compilationResult: Type.Optional(
      Type.String({
        description:
          'The name of the created compilation result, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
      }),
    ),
    errorStatus: Type.Optional(StatusSchema),
    releaseTime: Type.Optional(
      Type.String({ description: 'The timestamp of this release attempt.' }),
    ),
  },
  {
    ref: 'ScheduledReleaseRecord',
    description: 'A record of an attempt to create a compilation result for this release config.',
  },
)

export type ScheduledReleaseRecord = Static<typeof ScheduledReleaseRecordSchema>

export const ReleaseConfigSchema = Type.Object(
  {
    codeCompilationConfig: Type.Optional(CodeCompilationConfigSchema),
    cronSchedule: Type.Optional(
      Type.String({
        description:
          'Optional. Optional schedule (in cron format) for automatic creation of compilation results.',
      }),
    ),
    gitCommitish: Type.Optional(
      Type.String({
        description:
          'Required. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: "Output only. The release config's name.", readOnly: true }),
    ),
    recentScheduledReleaseRecords: Type.Optional(
      Type.Array(ScheduledReleaseRecordSchema, {
        description:
          'Output only. Records of the 10 most recent scheduled release attempts, ordered in in descending order of `release_time`. Updated whenever automatic creation of a compilation result is triggered by cron_schedule.',
        readOnly: true,
      }),
    ),
    releaseCompilationResult: Type.Optional(
      Type.String({
        description:
          'Optional. The name of the currently released compilation result for this release config. This value is updated when a compilation result is created from this release config, or when this resource is updated by API call (perhaps to roll back to an earlier release). The compilation result must have been created using this release config. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
      }),
    ),
  },
  { ref: 'ReleaseConfig', description: 'Represents a Dataform release configuration.' },
)

export type ReleaseConfig = Static<typeof ReleaseConfigSchema>

export const ListReleaseConfigsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    releaseConfigs: Type.Optional(
      Type.Array(ReleaseConfigSchema, { description: 'List of release configs.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations which could not be reached.' }),
    ),
  },
  { ref: 'ListReleaseConfigsResponse', description: '`ListReleaseConfigs` response message.' },
)

export type ListReleaseConfigsResponse = Static<typeof ListReleaseConfigsResponseSchema>

export const WorkspaceCompilationOverridesSchema = Type.Object(
  {
    defaultDatabase: Type.Optional(
      Type.String({ description: 'Optional. The default database (Google Cloud project ID).' }),
    ),
    schemaSuffix: Type.Optional(
      Type.String({
        description:
          'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
      }),
    ),
    tablePrefix: Type.Optional(
      Type.String({
        description: 'Optional. The prefix that should be prepended to all table names.',
      }),
    ),
  },
  {
    ref: 'WorkspaceCompilationOverrides',
    description:
      'Configures workspace compilation overrides for a repository. Primarily used by the UI (`console.cloud.google.com`). `schema_suffix` and `table_prefix` can have a special expression - `${workspaceName}`, which refers to the workspace name from which the compilation results will be created. API callers are expected to resolve the expression in these overrides and provide them explicitly in `code_compilation_config` (https://cloud.google.com/dataform/reference/rest/v1beta1/projects.locations.repositories.compilationResults#codecompilationconfig) when creating workspace-scoped compilation results.',
  },
)

export type WorkspaceCompilationOverrides = Static<typeof WorkspaceCompilationOverridesSchema>

export const RepositorySchema = Type.Object(
  {
    gitRemoteSettings: Type.Optional(GitRemoteSettingsSchema),
    name: Type.Optional(
      Type.String({ description: "Output only. The repository's name.", readOnly: true }),
    ),
    npmrcEnvironmentVariablesSecretVersion: Type.Optional(
      Type.String({
        description:
          'Optional. The name of the Secret Manager secret version to be used to interpolate variables into the .npmrc file for package installation operations. Must be in the format `projects/*/secrets/*/versions/*`. The file itself must be in a JSON format.',
      }),
    ),
    workspaceCompilationOverrides: Type.Optional(WorkspaceCompilationOverridesSchema),
  },
  { ref: 'Repository', description: 'Represents a Dataform Git repository.' },
)

export type Repository = Static<typeof RepositorySchema>

export const ListRepositoriesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    repositories: Type.Optional(
      Type.Array(RepositorySchema, { description: 'List of repositories.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations which could not be reached.' }),
    ),
  },
  { ref: 'ListRepositoriesResponse', description: '`ListRepositories` response message.' },
)

export type ListRepositoriesResponse = Static<typeof ListRepositoriesResponseSchema>

export const ScheduledExecutionRecordSchema = Type.Object(
  {
    errorStatus: Type.Optional(StatusSchema),
    executionTime: Type.Optional(
      Type.String({ description: 'The timestamp of this execution attempt.' }),
    ),
    workflowInvocation: Type.Optional(
      Type.String({
        description:
          'The name of the created workflow invocation, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/workflowInvocations/*`.',
      }),
    ),
  },
  {
    ref: 'ScheduledExecutionRecord',
    description: 'A record of an attempt to create a workflow invocation for this workflow config.',
  },
)

export type ScheduledExecutionRecord = Static<typeof ScheduledExecutionRecordSchema>

export const WorkflowConfigSchema = Type.Object(
  {
    cronSchedule: Type.Optional(
      Type.String({
        description:
          'Optional. Optional schedule (in cron format) for automatic execution of this workflow config.',
      }),
    ),
    invocationConfig: Type.Optional(InvocationConfigSchema),
    name: Type.Optional(
      Type.String({ description: "Output only. The workflow config's name.", readOnly: true }),
    ),
    recentScheduledExecutionRecords: Type.Optional(
      Type.Array(ScheduledExecutionRecordSchema, {
        description:
          'Output only. Records of the 10 most recent scheduled execution attempts, ordered in in descending order of `execution_time`. Updated whenever automatic creation of a workflow invocation is triggered by cron_schedule.',
        readOnly: true,
      }),
    ),
    releaseConfig: Type.Optional(
      Type.String({
        description:
          'Required. The name of the release config whose release_compilation_result should be executed. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
      }),
    ),
  },
  { ref: 'WorkflowConfig', description: 'Represents a Dataform workflow configuration.' },
)

export type WorkflowConfig = Static<typeof WorkflowConfigSchema>

export const ListWorkflowConfigsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations which could not be reached.' }),
    ),
    workflowConfigs: Type.Optional(
      Type.Array(WorkflowConfigSchema, { description: 'List of workflow configs.' }),
    ),
  },
  { ref: 'ListWorkflowConfigsResponse', description: '`ListWorkflowConfigs` response message.' },
)

export type ListWorkflowConfigsResponse = Static<typeof ListWorkflowConfigsResponseSchema>

export const WorkflowInvocationSchema = Type.Object(
  {
    compilationResult: Type.Optional(
      Type.String({
        description:
          'Immutable. The name of the compilation result to compile. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
      }),
    ),
    invocationConfig: Type.Optional(InvocationConfigSchema),
    invocationTiming: Type.Optional(IntervalSchema),
    name: Type.Optional(
      Type.String({ description: "Output only. The workflow invocation's name.", readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('CANCELLED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELING'),
        ],
        { description: "Output only. This workflow invocation's current state.", readOnly: true },
      ),
    ),
    workflowConfig: Type.Optional(
      Type.String({
        description:
          'Immutable. The name of the workflow config to invoke. Must be in the format `projects/*/locations/*/repositories/*/workflowConfigs/*`.',
      }),
    ),
  },
  {
    ref: 'WorkflowInvocation',
    description: 'Represents a single invocation of a compilation result.',
  },
)

export type WorkflowInvocation = Static<typeof WorkflowInvocationSchema>

export const ListWorkflowInvocationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations which could not be reached.' }),
    ),
    workflowInvocations: Type.Optional(
      Type.Array(WorkflowInvocationSchema, { description: 'List of workflow invocations.' }),
    ),
  },
  {
    ref: 'ListWorkflowInvocationsResponse',
    description: '`ListWorkflowInvocations` response message.',
  },
)

export type ListWorkflowInvocationsResponse = Static<typeof ListWorkflowInvocationsResponseSchema>

export const WorkspaceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: "Output only. The workspace's name.", readOnly: true }),
    ),
  },
  { ref: 'Workspace', description: 'Represents a Dataform Git workspace.' },
)

export type Workspace = Static<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations which could not be reached.' }),
    ),
    workspaces: Type.Optional(Type.Array(WorkspaceSchema, { description: 'List of workspaces.' })),
  },
  { ref: 'ListWorkspacesResponse', description: '`ListWorkspaces` response message.' },
)

export type ListWorkspacesResponse = Static<typeof ListWorkspacesResponseSchema>

export const MakeDirectoryRequestSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          "Required. The directory's full path including directory name, relative to the workspace root.",
      }),
    ),
  },
  { ref: 'MakeDirectoryRequest', description: '`MakeDirectory` request message.' },
)

export type MakeDirectoryRequest = Static<typeof MakeDirectoryRequestSchema>

export const MakeDirectoryResponseSchema = Type.Object(
  {},
  { ref: 'MakeDirectoryResponse', description: '`MakeDirectory` response message.' },
)

export type MakeDirectoryResponse = Static<typeof MakeDirectoryResponseSchema>

export const MoveDirectoryRequestSchema = Type.Object(
  {
    newPath: Type.Optional(
      Type.String({
        description:
          'Required. The new path for the directory including directory name, rooted at workspace root.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "Required. The directory's full path including directory name, relative to the workspace root.",
      }),
    ),
  },
  { ref: 'MoveDirectoryRequest', description: '`MoveDirectory` request message.' },
)

export type MoveDirectoryRequest = Static<typeof MoveDirectoryRequestSchema>

export const MoveDirectoryResponseSchema = Type.Object(
  {},
  { ref: 'MoveDirectoryResponse', description: '`MoveDirectory` response message.' },
)

export type MoveDirectoryResponse = Static<typeof MoveDirectoryResponseSchema>

export const MoveFileRequestSchema = Type.Object(
  {
    newPath: Type.Optional(
      Type.String({
        description:
          "Required. The file's new path including filename, relative to the workspace root.",
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "Required. The file's full path including filename, relative to the workspace root.",
      }),
    ),
  },
  { ref: 'MoveFileRequest', description: '`MoveFile` request message.' },
)

export type MoveFileRequest = Static<typeof MoveFileRequestSchema>

export const MoveFileResponseSchema = Type.Object(
  {},
  { ref: 'MoveFileResponse', description: '`MoveFile` response message.' },
)

export type MoveFileResponse = Static<typeof MoveFileResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    statusDetail: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const PolicySchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const PullGitCommitsRequestSchema = Type.Object(
  {
    author: Type.Optional(CommitAuthorSchema),
    remoteBranch: Type.Optional(
      Type.String({
        description:
          "Optional. The name of the branch in the Git remote from which to pull commits. If left unset, the repository's default branch name will be used.",
      }),
    ),
  },
  { ref: 'PullGitCommitsRequest', description: '`PullGitCommits` request message.' },
)

export type PullGitCommitsRequest = Static<typeof PullGitCommitsRequestSchema>

export const PushGitCommitsRequestSchema = Type.Object(
  {
    remoteBranch: Type.Optional(
      Type.String({
        description:
          "Optional. The name of the branch in the Git remote to which commits should be pushed. If left unset, the repository's default branch name will be used.",
      }),
    ),
  },
  { ref: 'PushGitCommitsRequest', description: '`PushGitCommits` request message.' },
)

export type PushGitCommitsRequest = Static<typeof PushGitCommitsRequestSchema>

export const QueryCompilationResultActionsResponseSchema = Type.Object(
  {
    compilationResultActions: Type.Optional(
      Type.Array(CompilationResultActionSchema, {
        description: 'List of compilation result actions.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'QueryCompilationResultActionsResponse',
    description: '`QueryCompilationResultActions` response message.',
  },
)

export type QueryCompilationResultActionsResponse = Static<
  typeof QueryCompilationResultActionsResponseSchema
>

export const QueryDirectoryContentsResponseSchema = Type.Object(
  {
    directoryEntries: Type.Optional(
      Type.Array(DirectoryEntrySchema, { description: 'List of entries in the directory.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'QueryDirectoryContentsResponse',
    description: '`QueryDirectoryContents` response message.',
  },
)

export type QueryDirectoryContentsResponse = Static<typeof QueryDirectoryContentsResponseSchema>

export const WorkflowInvocationActionSchema = Type.Object(
  {
    bigqueryAction: Type.Optional(BigQueryActionSchema),
    canonicalTarget: Type.Optional(TargetSchema),
    failureReason: Type.Optional(
      Type.String({
        description:
          "Output only. If and only if action's state is FAILED a failure reason is set.",
        readOnly: true,
      }),
    ),
    invocationTiming: Type.Optional(IntervalSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('SKIPPED'),
          Type.Literal('DISABLED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('CANCELLED'),
          Type.Literal('FAILED'),
        ],
        { description: "Output only. This action's current state.", readOnly: true },
      ),
    ),
    target: Type.Optional(TargetSchema),
  },
  {
    ref: 'WorkflowInvocationAction',
    description: 'Represents a single action in a workflow invocation.',
  },
)

export type WorkflowInvocationAction = Static<typeof WorkflowInvocationActionSchema>

export const QueryWorkflowInvocationActionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    workflowInvocationActions: Type.Optional(
      Type.Array(WorkflowInvocationActionSchema, {
        description: 'List of workflow invocation actions.',
      }),
    ),
  },
  {
    ref: 'QueryWorkflowInvocationActionsResponse',
    description: '`QueryWorkflowInvocationActions` response message.',
  },
)

export type QueryWorkflowInvocationActionsResponse = Static<
  typeof QueryWorkflowInvocationActionsResponseSchema
>

export const ReadFileResponseSchema = Type.Object(
  { fileContents: Type.Optional(Type.String({ description: "The file's contents." })) },
  { ref: 'ReadFileResponse', description: '`ReadFile` response message.' },
)

export type ReadFileResponse = Static<typeof ReadFileResponseSchema>

export const RemoveDirectoryRequestSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          "Required. The directory's full path including directory name, relative to the workspace root.",
      }),
    ),
  },
  { ref: 'RemoveDirectoryRequest', description: '`RemoveDirectory` request message.' },
)

export type RemoveDirectoryRequest = Static<typeof RemoveDirectoryRequestSchema>

export const RemoveFileRequestSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          "Required. The file's full path including filename, relative to the workspace root.",
      }),
    ),
  },
  { ref: 'RemoveFileRequest', description: '`RemoveFile` request message.' },
)

export type RemoveFileRequest = Static<typeof RemoveFileRequestSchema>

export const ResetWorkspaceChangesRequestSchema = Type.Object(
  {
    clean: Type.Optional(
      Type.Boolean({ description: 'Optional. If set to true, untracked files will be deleted.' }),
    ),
    paths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Full file paths to reset back to their committed state including filename, rooted at workspace root. If left empty, all files will be reset.',
      }),
    ),
  },
  { ref: 'ResetWorkspaceChangesRequest', description: '`ResetWorkspaceChanges` request message.' },
)

export type ResetWorkspaceChangesRequest = Static<typeof ResetWorkspaceChangesRequestSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  { policy: Type.Optional(PolicySchema) },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const WriteFileRequestSchema = Type.Object(
  {
    contents: Type.Optional(Type.String({ description: "Required. The file's contents." })),
    path: Type.Optional(Type.String({ description: 'Required. The file.' })),
  },
  { ref: 'WriteFileRequest', description: '`WriteFile` request message.' },
)

export type WriteFileRequest = Static<typeof WriteFileRequestSchema>

export const WriteFileResponseSchema = Type.Object(
  {},
  { ref: 'WriteFileResponse', description: '`WriteFile` response message.' },
)

export type WriteFileResponse = Static<typeof WriteFileResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
