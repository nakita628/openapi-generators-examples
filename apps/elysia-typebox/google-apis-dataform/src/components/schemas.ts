import { t } from 'elysia'

export const TargetSchema = t.Object(
  {
    database: t.Optional(
      t.String({ description: "The action's database (Google Cloud project ID) ." }),
    ),
    name: t.Optional(
      t.String({ description: "The action's name, within `database` and `schema`." }),
    ),
    schema: t.Optional(
      t.String({ description: "The action's schema (BigQuery dataset ID), within `database`." }),
    ),
  },
  {
    description:
      'Represents an action identifier. If the action writes output, the output will be written to the referenced database object.',
  },
)

export const ColumnDescriptorSchema = t.Object(
  {
    bigqueryPolicyTags: t.Optional(
      t.Array(t.String(), {
        description: 'A list of BigQuery policy tags that will be applied to the column.',
      }),
    ),
    description: t.Optional(t.String({ description: 'A textual description of the column.' })),
    path: t.Optional(
      t.Array(t.String(), {
        description:
          'The identifier for the column. Each entry in `path` represents one level of nesting.',
      }),
    ),
  },
  { description: 'Describes a column.' },
)

export const RelationDescriptorSchema = t.Object(
  {
    bigqueryLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A set of BigQuery labels that should be applied to the relation.',
      }),
    ),
    columns: t.Optional(
      t.Array(ColumnDescriptorSchema, {
        description: 'A list of descriptions of columns within the relation.',
      }),
    ),
    description: t.Optional(t.String({ description: 'A text description of the relation.' })),
  },
  { description: 'Describes a relation and its columns.' },
)

export const AssertionSchema = t.Object(
  {
    dependencyTargets: t.Optional(
      t.Array(TargetSchema, { description: 'A list of actions that this action depends on.' }),
    ),
    disabled: t.Optional(
      t.Boolean({ description: 'Whether this action is disabled (i.e. should not be run).' }),
    ),
    parentAction: t.Optional(TargetSchema),
    relationDescriptor: t.Optional(RelationDescriptorSchema),
    selectQuery: t.Optional(
      t.String({
        description:
          'The SELECT query which must return zero rows in order for this assertion to succeed.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), { description: 'Arbitrary, user-defined tags on this action.' }),
    ),
  },
  { description: 'Represents an assertion upon a SQL query which is required return zero rows.' },
)

export const BigQueryActionSchema = t.Object(
  {
    sqlScript: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The generated BigQuery SQL script that will be executed.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents a workflow action that will run against BigQuery.' },
)

export const ExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const BindingSchema = t.Object(
  {
    condition: t.Optional(ExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const CancelWorkflowInvocationRequestSchema = t.Object(
  {},
  { description: '`CancelWorkflowInvocation` request message.' },
)

export const CodeCompilationConfigSchema = t.Object(
  {
    assertionSchema: t.Optional(
      t.String({
        description: 'Optional. The default schema (BigQuery dataset ID) for assertions.',
      }),
    ),
    databaseSuffix: t.Optional(
      t.String({
        description:
          'Optional. The suffix that should be appended to all database (Google Cloud project ID) names.',
      }),
    ),
    defaultDatabase: t.Optional(
      t.String({ description: 'Optional. The default database (Google Cloud project ID).' }),
    ),
    defaultLocation: t.Optional(
      t.String({
        description:
          'Optional. The default BigQuery location to use. Defaults to "US". See the BigQuery docs for a full list of locations: https://cloud.google.com/bigquery/docs/locations.',
      }),
    ),
    defaultSchema: t.Optional(
      t.String({ description: 'Optional. The default schema (BigQuery dataset ID).' }),
    ),
    schemaSuffix: t.Optional(
      t.String({
        description:
          'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
      }),
    ),
    tablePrefix: t.Optional(
      t.String({
        description: 'Optional. The prefix that should be prepended to all table names.',
      }),
    ),
    vars: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. User-defined variables that are made available to project code during compilation.',
      }),
    ),
  },
  { description: 'Configures various aspects of Dataform code compilation.' },
)

export const CommitAuthorSchema = t.Object(
  {
    emailAddress: t.Optional(
      t.String({ description: "Required. The commit author's email address." }),
    ),
    name: t.Optional(t.String({ description: "Required. The commit author's name." })),
  },
  { description: 'Represents the author of a Git commit.' },
)

export const CommitWorkspaceChangesRequestSchema = t.Object(
  {
    author: t.Optional(CommitAuthorSchema),
    commitMessage: t.Optional(t.String({ description: "Optional. The commit's message." })),
    paths: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Full file paths to commit including filename, rooted at workspace root. If left empty, all files will be committed.',
      }),
    ),
  },
  { description: '`CommitWorkspaceChanges` request message.' },
)

export const CompilationErrorSchema = t.Object(
  {
    actionTarget: t.ReadonlyOptional(TargetSchema),
    message: t.ReadonlyOptional(
      t.String({ description: "Output only. The error's top level message.", readOnly: true }),
    ),
    path: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The path of the file where this error occurred, if available, relative to the project root.',
        readOnly: true,
      }),
    ),
    stack: t.ReadonlyOptional(
      t.String({ description: "Output only. The error's full stack trace.", readOnly: true }),
    ),
  },
  { description: 'An error encountered when attempting to compile a Dataform project.' },
)

export const CompilationResultSchema = t.Object(
  {
    codeCompilationConfig: t.Optional(CodeCompilationConfigSchema),
    compilationErrors: t.ReadonlyOptional(
      t.Array(CompilationErrorSchema, {
        description: 'Output only. Errors encountered during project compilation.',
        readOnly: true,
      }),
    ),
    dataformCoreVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The version of `@dataform/core` that was used for compilation.',
        readOnly: true,
      }),
    ),
    gitCommitish: t.Optional(
      t.String({
        description:
          'Immutable. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The compilation result's name.", readOnly: true }),
    ),
    releaseConfig: t.Optional(
      t.String({
        description:
          "Immutable. The name of the release config to compile. The release config's 'current_compilation_result' field will be updated to this compilation result. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.",
      }),
    ),
    resolvedGitCommitSha: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The fully resolved Git commit SHA of the code that was compiled. Not set for compilation results whose source is a workspace.',
        readOnly: true,
      }),
    ),
    workspace: t.Optional(
      t.String({
        description:
          'Immutable. The name of the workspace to compile. Must be in the format `projects/*/locations/*/repositories/*/workspaces/*`.',
      }),
    ),
  },
  { description: 'Represents the result of compiling a Dataform project.' },
)

export const DeclarationSchema = t.Object(
  { relationDescriptor: t.Optional(RelationDescriptorSchema) },
  {
    description:
      'Represents a relation which is not managed by Dataform but which may be referenced by Dataform actions.',
  },
)

export const OperationsSchema = t.Object(
  {
    dependencyTargets: t.Optional(
      t.Array(TargetSchema, { description: 'A list of actions that this action depends on.' }),
    ),
    disabled: t.Optional(
      t.Boolean({ description: 'Whether this action is disabled (i.e. should not be run).' }),
    ),
    hasOutput: t.Optional(
      t.Boolean({ description: 'Whether these operations produce an output relation.' }),
    ),
    queries: t.Optional(
      t.Array(t.String(), {
        description: 'A list of arbitrary SQL statements that will be executed without alteration.',
      }),
    ),
    relationDescriptor: t.Optional(RelationDescriptorSchema),
    tags: t.Optional(
      t.Array(t.String(), { description: 'Arbitrary, user-defined tags on this action.' }),
    ),
  },
  { description: 'Represents a list of arbitrary database operations.' },
)

export const IncrementalTableConfigSchema = t.Object(
  {
    incrementalPostOperations: t.Optional(
      t.Array(t.String(), {
        description: 'SQL statements to be executed after inserting new rows into the relation.',
      }),
    ),
    incrementalPreOperations: t.Optional(
      t.Array(t.String(), {
        description: 'SQL statements to be executed before inserting new rows into the relation.',
      }),
    ),
    incrementalSelectQuery: t.Optional(
      t.String({
        description:
          'The SELECT query which returns rows which should be inserted into the relation if it already exists and is not being refreshed.',
      }),
    ),
    refreshDisabled: t.Optional(
      t.Boolean({ description: 'Whether this table should be protected from being refreshed.' }),
    ),
    uniqueKeyParts: t.Optional(
      t.Array(t.String(), {
        description:
          'A set of columns or SQL expressions used to define row uniqueness. If any duplicates are discovered (as defined by `unique_key_parts`), only the newly selected rows (as defined by `incremental_select_query`) will be included in the relation.',
      }),
    ),
    updatePartitionFilter: t.Optional(
      t.String({
        description:
          'A SQL expression conditional used to limit the set of existing rows considered for a merge operation (see `unique_key_parts` for more information).',
      }),
    ),
  },
  { description: 'Contains settings for relations of type `INCREMENTAL_TABLE`.' },
)

export const RelationSchema = t.Object(
  {
    additionalOptions: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Additional options that will be provided as key/value pairs into the options clause of a create table/view statement. See https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language for more information on which options are supported.',
      }),
    ),
    clusterExpressions: t.Optional(
      t.Array(t.String(), {
        description: 'A list of columns or SQL expressions used to cluster the table.',
      }),
    ),
    dependencyTargets: t.Optional(
      t.Array(TargetSchema, { description: 'A list of actions that this action depends on.' }),
    ),
    disabled: t.Optional(
      t.Boolean({ description: 'Whether this action is disabled (i.e. should not be run).' }),
    ),
    incrementalTableConfig: t.Optional(IncrementalTableConfigSchema),
    partitionExpirationDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Sets the partition expiration in days.',
      }),
    ),
    partitionExpression: t.Optional(
      t.String({ description: 'The SQL expression used to partition the relation.' }),
    ),
    postOperations: t.Optional(
      t.Array(t.String(), {
        description: 'SQL statements to be executed after creating the relation.',
      }),
    ),
    preOperations: t.Optional(
      t.Array(t.String(), {
        description: 'SQL statements to be executed before creating the relation.',
      }),
    ),
    relationDescriptor: t.Optional(RelationDescriptorSchema),
    relationType: t.Optional(
      t.UnionEnum(
        ['RELATION_TYPE_UNSPECIFIED', 'TABLE', 'VIEW', 'INCREMENTAL_TABLE', 'MATERIALIZED_VIEW'],
        { description: 'The type of this relation.', default: undefined },
      ),
    ),
    requirePartitionFilter: t.Optional(
      t.Boolean({
        description:
          'Specifies whether queries on this table must include a predicate filter that filters on the partitioning column.',
      }),
    ),
    selectQuery: t.Optional(
      t.String({
        description: 'The SELECT query which returns rows which this relation should contain.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), { description: 'Arbitrary, user-defined tags on this action.' }),
    ),
  },
  { description: 'Represents a database relation.' },
)

export const CompilationResultActionSchema = t.Object(
  {
    assertion: t.Optional(AssertionSchema),
    canonicalTarget: t.Optional(TargetSchema),
    declaration: t.Optional(DeclarationSchema),
    filePath: t.Optional(
      t.String({
        description:
          'The full path including filename in which this action is located, relative to the workspace root.',
      }),
    ),
    operations: t.Optional(OperationsSchema),
    relation: t.Optional(RelationSchema),
    target: t.Optional(TargetSchema),
  },
  { description: 'Represents a single Dataform action in a compilation result.' },
)

export const DirectoryEntrySchema = t.Object(
  {
    directory: t.Optional(t.String({ description: 'A child directory in the directory.' })),
    file: t.Optional(t.String({ description: 'A file in the directory.' })),
  },
  { description: 'Represents a single entry in a directory.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const FetchFileDiffResponseSchema = t.Object(
  {
    formattedDiff: t.Optional(
      t.String({ description: 'The raw formatted Git diff for the file.' }),
    ),
  },
  { description: '`FetchFileDiff` response message.' },
)

export const UncommittedFileChangeSchema = t.Object(
  {
    path: t.Optional(
      t.String({
        description: "The file's full path including filename, relative to the workspace root.",
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ADDED', 'DELETED', 'MODIFIED', 'HAS_CONFLICTS'], {
        description: 'Indicates the status of the file.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents the Git state of a file with uncommitted changes.' },
)

export const FetchFileGitStatusesResponseSchema = t.Object(
  {
    uncommittedFileChanges: t.Optional(
      t.Array(UncommittedFileChangeSchema, {
        description:
          'A list of all files which have uncommitted Git changes. There will only be a single entry for any given file.',
      }),
    ),
  },
  { description: '`FetchFileGitStatuses` response message.' },
)

export const FetchGitAheadBehindResponseSchema = t.Object(
  {
    commitsAhead: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of commits in the remote branch that are not in the workspace.',
      }),
    ),
    commitsBehind: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of commits in the workspace that are not in the remote branch.',
      }),
    ),
  },
  { description: '`FetchGitAheadBehind` response message.' },
)

export const FetchRemoteBranchesResponseSchema = t.Object(
  {
    branches: t.Optional(
      t.Array(t.String(), { description: "The remote repository's branch names." }),
    ),
  },
  { description: '`FetchRemoteBranches` response message.' },
)

export const GitRemoteSettingsSchema = t.Object(
  {
    authenticationTokenSecretVersion: t.Optional(
      t.String({
        description:
          'Required. The name of the Secret Manager secret version to use as an authentication token for Git operations. Must be in the format `projects/*/secrets/*/versions/*`.',
      }),
    ),
    defaultBranch: t.Optional(
      t.String({ description: "Required. The Git remote's default branch name." }),
    ),
    tokenStatus: t.ReadonlyOptional(
      t.UnionEnum(['TOKEN_STATUS_UNSPECIFIED', 'NOT_FOUND', 'INVALID', 'VALID'], {
        description: 'Output only. Indicates the status of the Git access token.',
        readOnly: true,
        default: undefined,
      }),
    ),
    url: t.Optional(t.String({ description: "Required. The Git remote's URL." })),
  },
  { description: 'Controls Git remote configuration for a repository.' },
)

export const InstallNpmPackagesRequestSchema = t.Object(
  {},
  { description: '`InstallNpmPackages` request message.' },
)

export const InstallNpmPackagesResponseSchema = t.Object(
  {},
  { description: '`InstallNpmPackages` response message.' },
)

export const IntervalSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
      }),
    ),
  },
  {
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  },
)

export const InvocationConfigSchema = t.Object(
  {
    fullyRefreshIncrementalTablesEnabled: t.Optional(
      t.Boolean({
        description: 'Optional. When set to true, any incremental tables will be fully refreshed.',
      }),
    ),
    includedTags: t.Optional(
      t.Array(t.String(), { description: 'Optional. The set of tags to include.' }),
    ),
    includedTargets: t.Optional(
      t.Array(TargetSchema, { description: 'Optional. The set of action identifiers to include.' }),
    ),
    transitiveDependenciesIncluded: t.Optional(
      t.Boolean({
        description:
          'Optional. When set to true, transitive dependencies of included actions will be executed.',
      }),
    ),
    transitiveDependentsIncluded: t.Optional(
      t.Boolean({
        description:
          'Optional. When set to true, transitive dependents of included actions will be executed.',
      }),
    ),
  },
  {
    description:
      'Includes various configuration options for a workflow invocation. If both `included_targets` and `included_tags` are unset, all actions will be included.',
  },
)

export const ListCompilationResultsResponseSchema = t.Object(
  {
    compilationResults: t.Optional(
      t.Array(CompilationResultSchema, { description: 'List of compilation results.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations which could not be reached.' }),
    ),
  },
  { description: '`ListCompilationResults` response message.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const ScheduledReleaseRecordSchema = t.Object(
  {
    compilationResult: t.Optional(
      t.String({
        description:
          'The name of the created compilation result, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
      }),
    ),
    errorStatus: t.Optional(StatusSchema),
    releaseTime: t.Optional(t.String({ description: 'The timestamp of this release attempt.' })),
  },
  { description: 'A record of an attempt to create a compilation result for this release config.' },
)

export const ReleaseConfigSchema = t.Object(
  {
    codeCompilationConfig: t.Optional(CodeCompilationConfigSchema),
    cronSchedule: t.Optional(
      t.String({
        description:
          'Optional. Optional schedule (in cron format) for automatic creation of compilation results.',
      }),
    ),
    gitCommitish: t.Optional(
      t.String({
        description:
          'Required. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The release config's name.", readOnly: true }),
    ),
    recentScheduledReleaseRecords: t.ReadonlyOptional(
      t.Array(ScheduledReleaseRecordSchema, {
        description:
          'Output only. Records of the 10 most recent scheduled release attempts, ordered in in descending order of `release_time`. Updated whenever automatic creation of a compilation result is triggered by cron_schedule.',
        readOnly: true,
      }),
    ),
    releaseCompilationResult: t.Optional(
      t.String({
        description:
          'Optional. The name of the currently released compilation result for this release config. This value is updated when a compilation result is created from this release config, or when this resource is updated by API call (perhaps to roll back to an earlier release). The compilation result must have been created using this release config. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
      }),
    ),
  },
  { description: 'Represents a Dataform release configuration.' },
)

export const ListReleaseConfigsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    releaseConfigs: t.Optional(
      t.Array(ReleaseConfigSchema, { description: 'List of release configs.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations which could not be reached.' }),
    ),
  },
  { description: '`ListReleaseConfigs` response message.' },
)

export const WorkspaceCompilationOverridesSchema = t.Object(
  {
    defaultDatabase: t.Optional(
      t.String({ description: 'Optional. The default database (Google Cloud project ID).' }),
    ),
    schemaSuffix: t.Optional(
      t.String({
        description:
          'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
      }),
    ),
    tablePrefix: t.Optional(
      t.String({
        description: 'Optional. The prefix that should be prepended to all table names.',
      }),
    ),
  },
  {
    description:
      'Configures workspace compilation overrides for a repository. Primarily used by the UI (`console.cloud.google.com`). `schema_suffix` and `table_prefix` can have a special expression - `${workspaceName}`, which refers to the workspace name from which the compilation results will be created. API callers are expected to resolve the expression in these overrides and provide them explicitly in `code_compilation_config` (https://cloud.google.com/dataform/reference/rest/v1beta1/projects.locations.repositories.compilationResults#codecompilationconfig) when creating workspace-scoped compilation results.',
  },
)

export const RepositorySchema = t.Object(
  {
    gitRemoteSettings: t.Optional(GitRemoteSettingsSchema),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The repository's name.", readOnly: true }),
    ),
    npmrcEnvironmentVariablesSecretVersion: t.Optional(
      t.String({
        description:
          'Optional. The name of the Secret Manager secret version to be used to interpolate variables into the .npmrc file for package installation operations. Must be in the format `projects/*/secrets/*/versions/*`. The file itself must be in a JSON format.',
      }),
    ),
    workspaceCompilationOverrides: t.Optional(WorkspaceCompilationOverridesSchema),
  },
  { description: 'Represents a Dataform Git repository.' },
)

export const ListRepositoriesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    repositories: t.Optional(t.Array(RepositorySchema, { description: 'List of repositories.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations which could not be reached.' }),
    ),
  },
  { description: '`ListRepositories` response message.' },
)

export const ScheduledExecutionRecordSchema = t.Object(
  {
    errorStatus: t.Optional(StatusSchema),
    executionTime: t.Optional(
      t.String({ description: 'The timestamp of this execution attempt.' }),
    ),
    workflowInvocation: t.Optional(
      t.String({
        description:
          'The name of the created workflow invocation, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/workflowInvocations/*`.',
      }),
    ),
  },
  {
    description: 'A record of an attempt to create a workflow invocation for this workflow config.',
  },
)

export const WorkflowConfigSchema = t.Object(
  {
    cronSchedule: t.Optional(
      t.String({
        description:
          'Optional. Optional schedule (in cron format) for automatic execution of this workflow config.',
      }),
    ),
    invocationConfig: t.Optional(InvocationConfigSchema),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The workflow config's name.", readOnly: true }),
    ),
    recentScheduledExecutionRecords: t.ReadonlyOptional(
      t.Array(ScheduledExecutionRecordSchema, {
        description:
          'Output only. Records of the 10 most recent scheduled execution attempts, ordered in in descending order of `execution_time`. Updated whenever automatic creation of a workflow invocation is triggered by cron_schedule.',
        readOnly: true,
      }),
    ),
    releaseConfig: t.Optional(
      t.String({
        description:
          'Required. The name of the release config whose release_compilation_result should be executed. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
      }),
    ),
  },
  { description: 'Represents a Dataform workflow configuration.' },
)

export const ListWorkflowConfigsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations which could not be reached.' }),
    ),
    workflowConfigs: t.Optional(
      t.Array(WorkflowConfigSchema, { description: 'List of workflow configs.' }),
    ),
  },
  { description: '`ListWorkflowConfigs` response message.' },
)

export const WorkflowInvocationSchema = t.Object(
  {
    compilationResult: t.Optional(
      t.String({
        description:
          'Immutable. The name of the compilation result to compile. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
      }),
    ),
    invocationConfig: t.Optional(InvocationConfigSchema),
    invocationTiming: t.ReadonlyOptional(IntervalSchema),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The workflow invocation's name.", readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'CANCELLED', 'FAILED', 'CANCELING'],
        {
          description: "Output only. This workflow invocation's current state.",
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    workflowConfig: t.Optional(
      t.String({
        description:
          'Immutable. The name of the workflow config to invoke. Must be in the format `projects/*/locations/*/repositories/*/workflowConfigs/*`.',
      }),
    ),
  },
  { description: 'Represents a single invocation of a compilation result.' },
)

export const ListWorkflowInvocationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations which could not be reached.' }),
    ),
    workflowInvocations: t.Optional(
      t.Array(WorkflowInvocationSchema, { description: 'List of workflow invocations.' }),
    ),
  },
  { description: '`ListWorkflowInvocations` response message.' },
)

export const WorkspaceSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The workspace's name.", readOnly: true }),
    ),
  },
  { description: 'Represents a Dataform Git workspace.' },
)

export const ListWorkspacesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations which could not be reached.' }),
    ),
    workspaces: t.Optional(t.Array(WorkspaceSchema, { description: 'List of workspaces.' })),
  },
  { description: '`ListWorkspaces` response message.' },
)

export const MakeDirectoryRequestSchema = t.Object(
  {
    path: t.Optional(
      t.String({
        description:
          "Required. The directory's full path including directory name, relative to the workspace root.",
      }),
    ),
  },
  { description: '`MakeDirectory` request message.' },
)

export const MakeDirectoryResponseSchema = t.Object(
  {},
  { description: '`MakeDirectory` response message.' },
)

export const MoveDirectoryRequestSchema = t.Object(
  {
    newPath: t.Optional(
      t.String({
        description:
          'Required. The new path for the directory including directory name, rooted at workspace root.',
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          "Required. The directory's full path including directory name, relative to the workspace root.",
      }),
    ),
  },
  { description: '`MoveDirectory` request message.' },
)

export const MoveDirectoryResponseSchema = t.Object(
  {},
  { description: '`MoveDirectory` response message.' },
)

export const MoveFileRequestSchema = t.Object(
  {
    newPath: t.Optional(
      t.String({
        description:
          "Required. The file's new path including filename, relative to the workspace root.",
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          "Required. The file's full path including filename, relative to the workspace root.",
      }),
    ),
  },
  { description: '`MoveFile` request message.' },
)

export const MoveFileResponseSchema = t.Object({}, { description: '`MoveFile` response message.' })

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    cancelRequested: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    statusDetail: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)

export const PolicySchema = t.Object(
  {
    bindings: t.Optional(
      t.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const PullGitCommitsRequestSchema = t.Object(
  {
    author: t.Optional(CommitAuthorSchema),
    remoteBranch: t.Optional(
      t.String({
        description:
          "Optional. The name of the branch in the Git remote from which to pull commits. If left unset, the repository's default branch name will be used.",
      }),
    ),
  },
  { description: '`PullGitCommits` request message.' },
)

export const PushGitCommitsRequestSchema = t.Object(
  {
    remoteBranch: t.Optional(
      t.String({
        description:
          "Optional. The name of the branch in the Git remote to which commits should be pushed. If left unset, the repository's default branch name will be used.",
      }),
    ),
  },
  { description: '`PushGitCommits` request message.' },
)

export const QueryCompilationResultActionsResponseSchema = t.Object(
  {
    compilationResultActions: t.Optional(
      t.Array(CompilationResultActionSchema, {
        description: 'List of compilation result actions.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: '`QueryCompilationResultActions` response message.' },
)

export const QueryDirectoryContentsResponseSchema = t.Object(
  {
    directoryEntries: t.Optional(
      t.Array(DirectoryEntrySchema, { description: 'List of entries in the directory.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: '`QueryDirectoryContents` response message.' },
)

export const WorkflowInvocationActionSchema = t.Object(
  {
    bigqueryAction: t.ReadonlyOptional(BigQueryActionSchema),
    canonicalTarget: t.ReadonlyOptional(TargetSchema),
    failureReason: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. If and only if action's state is FAILED a failure reason is set.",
        readOnly: true,
      }),
    ),
    invocationTiming: t.ReadonlyOptional(IntervalSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['PENDING', 'RUNNING', 'SKIPPED', 'DISABLED', 'SUCCEEDED', 'CANCELLED', 'FAILED'],
        {
          description: "Output only. This action's current state.",
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    target: t.ReadonlyOptional(TargetSchema),
  },
  { description: 'Represents a single action in a workflow invocation.' },
)

export const QueryWorkflowInvocationActionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    workflowInvocationActions: t.Optional(
      t.Array(WorkflowInvocationActionSchema, {
        description: 'List of workflow invocation actions.',
      }),
    ),
  },
  { description: '`QueryWorkflowInvocationActions` response message.' },
)

export const ReadFileResponseSchema = t.Object(
  { fileContents: t.Optional(t.String({ format: 'byte', description: "The file's contents." })) },
  { description: '`ReadFile` response message.' },
)

export const RemoveDirectoryRequestSchema = t.Object(
  {
    path: t.Optional(
      t.String({
        description:
          "Required. The directory's full path including directory name, relative to the workspace root.",
      }),
    ),
  },
  { description: '`RemoveDirectory` request message.' },
)

export const RemoveFileRequestSchema = t.Object(
  {
    path: t.Optional(
      t.String({
        description:
          "Required. The file's full path including filename, relative to the workspace root.",
      }),
    ),
  },
  { description: '`RemoveFile` request message.' },
)

export const ResetWorkspaceChangesRequestSchema = t.Object(
  {
    clean: t.Optional(
      t.Boolean({ description: 'Optional. If set to true, untracked files will be deleted.' }),
    ),
    paths: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Full file paths to reset back to their committed state including filename, rooted at workspace root. If left empty, all files will be reset.',
      }),
    ),
  },
  { description: '`ResetWorkspaceChanges` request message.' },
)

export const SetIamPolicyRequestSchema = t.Object(
  { policy: t.Optional(PolicySchema) },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const WriteFileRequestSchema = t.Object(
  {
    contents: t.Optional(
      t.String({ format: 'byte', description: "Required. The file's contents." }),
    ),
    path: t.Optional(t.String({ description: 'Required. The file.' })),
  },
  { description: '`WriteFile` request message.' },
)

export const WriteFileResponseSchema = t.Object(
  {},
  { description: '`WriteFile` response message.' },
)
