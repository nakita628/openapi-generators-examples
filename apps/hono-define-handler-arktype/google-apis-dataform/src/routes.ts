import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TargetSchema = type({
  'database?': type('string').describe("The action's database (Google Cloud project ID) ."),
  'name?': type('string').describe("The action's name, within `database` and `schema`."),
  'schema?': type('string').describe(
    "The action's schema (BigQuery dataset ID), within `database`.",
  ),
}).describe(
  'Represents an action identifier. If the action writes output, the output will be written to the referenced database object.',
)

export type Target = typeof TargetSchema.infer

export const ColumnDescriptorSchema = type({
  'bigqueryPolicyTags?': type('string[]').describe(
    'A list of BigQuery policy tags that will be applied to the column.',
  ),
  'description?': type('string').describe('A textual description of the column.'),
  'path?': type('string[]').describe(
    'The identifier for the column. Each entry in `path` represents one level of nesting.',
  ),
}).describe('Describes a column.')

export type ColumnDescriptor = typeof ColumnDescriptorSchema.infer

export const RelationDescriptorSchema = type({
  'bigqueryLabels?': type({ '[string]': 'string' }).describe(
    'A set of BigQuery labels that should be applied to the relation.',
  ),
  'columns?': type(ColumnDescriptorSchema)
    .array()
    .describe('A list of descriptions of columns within the relation.'),
  'description?': type('string').describe('A text description of the relation.'),
}).describe('Describes a relation and its columns.')

export type RelationDescriptor = typeof RelationDescriptorSchema.infer

export const AssertionSchema = type({
  'dependencyTargets?': type(TargetSchema)
    .array()
    .describe('A list of actions that this action depends on.'),
  'disabled?': type('boolean').describe(
    'Whether this action is disabled (i.e. should not be run).',
  ),
  'parentAction?': TargetSchema.describe(
    'The parent action of this assertion. Only set if this assertion was automatically generated.',
  ),
  'relationDescriptor?': RelationDescriptorSchema.describe(
    "Descriptor for the assertion's automatically-generated view and its columns.",
  ),
  'selectQuery?': type('string').describe(
    'The SELECT query which must return zero rows in order for this assertion to succeed.',
  ),
  'tags?': type('string[]').describe('Arbitrary, user-defined tags on this action.'),
}).describe('Represents an assertion upon a SQL query which is required return zero rows.')

export type Assertion = typeof AssertionSchema.infer

export const BigQueryActionSchema = type({
  'sqlScript?': type('string').describe(
    'Output only. The generated BigQuery SQL script that will be executed.',
  ),
}).describe('Represents a workflow action that will run against BigQuery.')

export type BigQueryAction = typeof BigQueryActionSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const CancelWorkflowInvocationRequestSchema = type({}).describe(
  '`CancelWorkflowInvocation` request message.',
)

export type CancelWorkflowInvocationRequest = typeof CancelWorkflowInvocationRequestSchema.infer

export const CodeCompilationConfigSchema = type({
  'assertionSchema?': type('string').describe(
    'Optional. The default schema (BigQuery dataset ID) for assertions.',
  ),
  'databaseSuffix?': type('string').describe(
    'Optional. The suffix that should be appended to all database (Google Cloud project ID) names.',
  ),
  'defaultDatabase?': type('string').describe(
    'Optional. The default database (Google Cloud project ID).',
  ),
  'defaultLocation?': type('string').describe(
    'Optional. The default BigQuery location to use. Defaults to "US". See the BigQuery docs for a full list of locations: https://cloud.google.com/bigquery/docs/locations.',
  ),
  'defaultSchema?': type('string').describe('Optional. The default schema (BigQuery dataset ID).'),
  'schemaSuffix?': type('string').describe(
    'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
  ),
  'tablePrefix?': type('string').describe(
    'Optional. The prefix that should be prepended to all table names.',
  ),
  'vars?': type({ '[string]': 'string' }).describe(
    'Optional. User-defined variables that are made available to project code during compilation.',
  ),
}).describe('Configures various aspects of Dataform code compilation.')

export type CodeCompilationConfig = typeof CodeCompilationConfigSchema.infer

export const CommitAuthorSchema = type({
  'emailAddress?': type('string').describe("Required. The commit author's email address."),
  'name?': type('string').describe("Required. The commit author's name."),
}).describe('Represents the author of a Git commit.')

export type CommitAuthor = typeof CommitAuthorSchema.infer

export const CommitWorkspaceChangesRequestSchema = type({
  'author?': CommitAuthorSchema.describe("Required. The commit's author."),
  'commitMessage?': type('string').describe("Optional. The commit's message."),
  'paths?': type('string[]').describe(
    'Optional. Full file paths to commit including filename, rooted at workspace root. If left empty, all files will be committed.',
  ),
}).describe('`CommitWorkspaceChanges` request message.')

export type CommitWorkspaceChangesRequest = typeof CommitWorkspaceChangesRequestSchema.infer

export const CompilationErrorSchema = type({
  'actionTarget?': TargetSchema.describe(
    'Output only. The identifier of the action where this error occurred, if available.',
  ),
  'message?': type('string').describe("Output only. The error's top level message."),
  'path?': type('string').describe(
    'Output only. The path of the file where this error occurred, if available, relative to the project root.',
  ),
  'stack?': type('string').describe("Output only. The error's full stack trace."),
}).describe('An error encountered when attempting to compile a Dataform project.')

export type CompilationError = typeof CompilationErrorSchema.infer

export const CompilationResultSchema = type({
  'codeCompilationConfig?': CodeCompilationConfigSchema.describe(
    'Immutable. If set, fields of `code_compilation_config` override the default compilation settings that are specified in dataform.json.',
  ),
  'compilationErrors?': type(CompilationErrorSchema)
    .array()
    .describe('Output only. Errors encountered during project compilation.'),
  'dataformCoreVersion?': type('string').describe(
    'Output only. The version of `@dataform/core` that was used for compilation.',
  ),
  'gitCommitish?': type('string').describe(
    'Immutable. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
  ),
  'name?': type('string').describe("Output only. The compilation result's name."),
  'releaseConfig?': type('string').describe(
    "Immutable. The name of the release config to compile. The release config's 'current_compilation_result' field will be updated to this compilation result. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.",
  ),
  'resolvedGitCommitSha?': type('string').describe(
    'Output only. The fully resolved Git commit SHA of the code that was compiled. Not set for compilation results whose source is a workspace.',
  ),
  'workspace?': type('string').describe(
    'Immutable. The name of the workspace to compile. Must be in the format `projects/*/locations/*/repositories/*/workspaces/*`.',
  ),
}).describe('Represents the result of compiling a Dataform project.')

export type CompilationResult = typeof CompilationResultSchema.infer

export const DeclarationSchema = type({
  'relationDescriptor?': RelationDescriptorSchema.describe(
    "Descriptor for the relation and its columns. Used as documentation only, i.e. values here will result in no changes to the relation's metadata.",
  ),
}).describe(
  'Represents a relation which is not managed by Dataform but which may be referenced by Dataform actions.',
)

export type Declaration = typeof DeclarationSchema.infer

export const OperationsSchema = type({
  'dependencyTargets?': type(TargetSchema)
    .array()
    .describe('A list of actions that this action depends on.'),
  'disabled?': type('boolean').describe(
    'Whether this action is disabled (i.e. should not be run).',
  ),
  'hasOutput?': type('boolean').describe('Whether these operations produce an output relation.'),
  'queries?': type('string[]').describe(
    'A list of arbitrary SQL statements that will be executed without alteration.',
  ),
  'relationDescriptor?': RelationDescriptorSchema.describe(
    'Descriptor for any output relation and its columns. Only set if `has_output` is true.',
  ),
  'tags?': type('string[]').describe('Arbitrary, user-defined tags on this action.'),
}).describe('Represents a list of arbitrary database operations.')

export type Operations = typeof OperationsSchema.infer

export const IncrementalTableConfigSchema = type({
  'incrementalPostOperations?': type('string[]').describe(
    'SQL statements to be executed after inserting new rows into the relation.',
  ),
  'incrementalPreOperations?': type('string[]').describe(
    'SQL statements to be executed before inserting new rows into the relation.',
  ),
  'incrementalSelectQuery?': type('string').describe(
    'The SELECT query which returns rows which should be inserted into the relation if it already exists and is not being refreshed.',
  ),
  'refreshDisabled?': type('boolean').describe(
    'Whether this table should be protected from being refreshed.',
  ),
  'uniqueKeyParts?': type('string[]').describe(
    'A set of columns or SQL expressions used to define row uniqueness. If any duplicates are discovered (as defined by `unique_key_parts`), only the newly selected rows (as defined by `incremental_select_query`) will be included in the relation.',
  ),
  'updatePartitionFilter?': type('string').describe(
    'A SQL expression conditional used to limit the set of existing rows considered for a merge operation (see `unique_key_parts` for more information).',
  ),
}).describe('Contains settings for relations of type `INCREMENTAL_TABLE`.')

export type IncrementalTableConfig = typeof IncrementalTableConfigSchema.infer

export const RelationSchema = type({
  'additionalOptions?': type({ '[string]': 'string' }).describe(
    'Additional options that will be provided as key/value pairs into the options clause of a create table/view statement. See https://cloud.google.com/bigquery/docs/reference/standard-sql/data-definition-language for more information on which options are supported.',
  ),
  'clusterExpressions?': type('string[]').describe(
    'A list of columns or SQL expressions used to cluster the table.',
  ),
  'dependencyTargets?': type(TargetSchema)
    .array()
    .describe('A list of actions that this action depends on.'),
  'disabled?': type('boolean').describe(
    'Whether this action is disabled (i.e. should not be run).',
  ),
  'incrementalTableConfig?': IncrementalTableConfigSchema.describe(
    'Configures `INCREMENTAL_TABLE` settings for this relation. Only set if `relation_type` is `INCREMENTAL_TABLE`.',
  ),
  'partitionExpirationDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Sets the partition expiration in days.'),
  'partitionExpression?': type('string').describe(
    'The SQL expression used to partition the relation.',
  ),
  'postOperations?': type('string[]').describe(
    'SQL statements to be executed after creating the relation.',
  ),
  'preOperations?': type('string[]').describe(
    'SQL statements to be executed before creating the relation.',
  ),
  'relationDescriptor?': RelationDescriptorSchema.describe(
    'Descriptor for the relation and its columns.',
  ),
  'relationType?': type(
    "'RELATION_TYPE_UNSPECIFIED' | 'TABLE' | 'VIEW' | 'INCREMENTAL_TABLE' | 'MATERIALIZED_VIEW'",
  ).describe('The type of this relation.'),
  'requirePartitionFilter?': type('boolean').describe(
    'Specifies whether queries on this table must include a predicate filter that filters on the partitioning column.',
  ),
  'selectQuery?': type('string').describe(
    'The SELECT query which returns rows which this relation should contain.',
  ),
  'tags?': type('string[]').describe('Arbitrary, user-defined tags on this action.'),
}).describe('Represents a database relation.')

export type Relation = typeof RelationSchema.infer

export const CompilationResultActionSchema = type({
  'assertion?': AssertionSchema.describe('The assertion executed by this action.'),
  'canonicalTarget?': TargetSchema.describe(
    "The action's identifier if the project had been compiled without any overrides configured. Unique within the compilation result.",
  ),
  'declaration?': DeclarationSchema.describe('The declaration declared by this action.'),
  'filePath?': type('string').describe(
    'The full path including filename in which this action is located, relative to the workspace root.',
  ),
  'operations?': OperationsSchema.describe('The database operations executed by this action.'),
  'relation?': RelationSchema.describe('The database relation created/updated by this action.'),
  'target?': TargetSchema.describe(
    "This action's identifier. Unique within the compilation result.",
  ),
}).describe('Represents a single Dataform action in a compilation result.')

export type CompilationResultAction = typeof CompilationResultActionSchema.infer

export const DirectoryEntrySchema = type({
  'directory?': type('string').describe('A child directory in the directory.'),
  'file?': type('string').describe('A file in the directory.'),
}).describe('Represents a single entry in a directory.')

export type DirectoryEntry = typeof DirectoryEntrySchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const FetchFileDiffResponseSchema = type({
  'formattedDiff?': type('string').describe('The raw formatted Git diff for the file.'),
}).describe('`FetchFileDiff` response message.')

export type FetchFileDiffResponse = typeof FetchFileDiffResponseSchema.infer

export const UncommittedFileChangeSchema = type({
  'path?': type('string').describe(
    "The file's full path including filename, relative to the workspace root.",
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ADDED' | 'DELETED' | 'MODIFIED' | 'HAS_CONFLICTS'",
  ).describe('Indicates the status of the file.'),
}).describe('Represents the Git state of a file with uncommitted changes.')

export type UncommittedFileChange = typeof UncommittedFileChangeSchema.infer

export const FetchFileGitStatusesResponseSchema = type({
  'uncommittedFileChanges?': type(UncommittedFileChangeSchema)
    .array()
    .describe(
      'A list of all files which have uncommitted Git changes. There will only be a single entry for any given file.',
    ),
}).describe('`FetchFileGitStatuses` response message.')

export type FetchFileGitStatusesResponse = typeof FetchFileGitStatusesResponseSchema.infer

export const FetchGitAheadBehindResponseSchema = type({
  'commitsAhead?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of commits in the remote branch that are not in the workspace.',
  ),
  'commitsBehind?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of commits in the workspace that are not in the remote branch.',
  ),
}).describe('`FetchGitAheadBehind` response message.')

export type FetchGitAheadBehindResponse = typeof FetchGitAheadBehindResponseSchema.infer

export const FetchRemoteBranchesResponseSchema = type({
  'branches?': type('string[]').describe("The remote repository's branch names."),
}).describe('`FetchRemoteBranches` response message.')

export type FetchRemoteBranchesResponse = typeof FetchRemoteBranchesResponseSchema.infer

export const GitRemoteSettingsSchema = type({
  'authenticationTokenSecretVersion?': type('string').describe(
    'Required. The name of the Secret Manager secret version to use as an authentication token for Git operations. Must be in the format `projects/*/secrets/*/versions/*`.',
  ),
  'defaultBranch?': type('string').describe("Required. The Git remote's default branch name."),
  'tokenStatus?': type("'TOKEN_STATUS_UNSPECIFIED' | 'NOT_FOUND' | 'INVALID' | 'VALID'").describe(
    'Output only. Indicates the status of the Git access token.',
  ),
  'url?': type('string').describe("Required. The Git remote's URL."),
}).describe('Controls Git remote configuration for a repository.')

export type GitRemoteSettings = typeof GitRemoteSettingsSchema.infer

export const InstallNpmPackagesRequestSchema = type({}).describe(
  '`InstallNpmPackages` request message.',
)

export type InstallNpmPackagesRequest = typeof InstallNpmPackagesRequestSchema.infer

export const InstallNpmPackagesResponseSchema = type({}).describe(
  '`InstallNpmPackages` response message.',
)

export type InstallNpmPackagesResponse = typeof InstallNpmPackagesResponseSchema.infer

export const IntervalSchema = type({
  'endTime?': type('string').describe(
    'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
  ),
  'startTime?': type('string').describe(
    'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
  ),
}).describe(
  'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
)

export type Interval = typeof IntervalSchema.infer

export const InvocationConfigSchema = type({
  'fullyRefreshIncrementalTablesEnabled?': type('boolean').describe(
    'Optional. When set to true, any incremental tables will be fully refreshed.',
  ),
  'includedTags?': type('string[]').describe('Optional. The set of tags to include.'),
  'includedTargets?': type(TargetSchema)
    .array()
    .describe('Optional. The set of action identifiers to include.'),
  'transitiveDependenciesIncluded?': type('boolean').describe(
    'Optional. When set to true, transitive dependencies of included actions will be executed.',
  ),
  'transitiveDependentsIncluded?': type('boolean').describe(
    'Optional. When set to true, transitive dependents of included actions will be executed.',
  ),
}).describe(
  'Includes various configuration options for a workflow invocation. If both `included_targets` and `included_tags` are unset, all actions will be included.',
)

export type InvocationConfig = typeof InvocationConfigSchema.infer

export const ListCompilationResultsResponseSchema = type({
  'compilationResults?': type(CompilationResultSchema)
    .array()
    .describe('List of compilation results.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Locations which could not be reached.'),
}).describe('`ListCompilationResults` response message.')

export type ListCompilationResultsResponse = typeof ListCompilationResultsResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const ScheduledReleaseRecordSchema = type({
  'compilationResult?': type('string').describe(
    'The name of the created compilation result, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
  ),
  'errorStatus?': StatusSchema.describe(
    'The error status encountered upon this attempt to create the compilation result, if the attempt was unsuccessful.',
  ),
  'releaseTime?': type('string').describe('The timestamp of this release attempt.'),
}).describe('A record of an attempt to create a compilation result for this release config.')

export type ScheduledReleaseRecord = typeof ScheduledReleaseRecordSchema.infer

export const ReleaseConfigSchema = type({
  'codeCompilationConfig?': CodeCompilationConfigSchema.describe(
    'Optional. If set, fields of `code_compilation_config` override the default compilation settings that are specified in dataform.json.',
  ),
  'cronSchedule?': type('string').describe(
    'Optional. Optional schedule (in cron format) for automatic creation of compilation results.',
  ),
  'gitCommitish?': type('string').describe(
    'Required. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
  ),
  'name?': type('string').describe("Output only. The release config's name."),
  'recentScheduledReleaseRecords?': type(ScheduledReleaseRecordSchema)
    .array()
    .describe(
      'Output only. Records of the 10 most recent scheduled release attempts, ordered in in descending order of `release_time`. Updated whenever automatic creation of a compilation result is triggered by cron_schedule.',
    ),
  'releaseCompilationResult?': type('string').describe(
    'Optional. The name of the currently released compilation result for this release config. This value is updated when a compilation result is created from this release config, or when this resource is updated by API call (perhaps to roll back to an earlier release). The compilation result must have been created using this release config. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
  ),
  'timeZone?': type('string').describe(
    'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
  ),
}).describe('Represents a Dataform release configuration.')

export type ReleaseConfig = typeof ReleaseConfigSchema.infer

export const ListReleaseConfigsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'releaseConfigs?': type(ReleaseConfigSchema).array().describe('List of release configs.'),
  'unreachable?': type('string[]').describe('Locations which could not be reached.'),
}).describe('`ListReleaseConfigs` response message.')

export type ListReleaseConfigsResponse = typeof ListReleaseConfigsResponseSchema.infer

export const WorkspaceCompilationOverridesSchema = type({
  'defaultDatabase?': type('string').describe(
    'Optional. The default database (Google Cloud project ID).',
  ),
  'schemaSuffix?': type('string').describe(
    'Optional. The suffix that should be appended to all schema (BigQuery dataset ID) names.',
  ),
  'tablePrefix?': type('string').describe(
    'Optional. The prefix that should be prepended to all table names.',
  ),
}).describe(
  'Configures workspace compilation overrides for a repository. Primarily used by the UI (`console.cloud.google.com`). `schema_suffix` and `table_prefix` can have a special expression - `${workspaceName}`, which refers to the workspace name from which the compilation results will be created. API callers are expected to resolve the expression in these overrides and provide them explicitly in `code_compilation_config` (https://cloud.google.com/dataform/reference/rest/v1beta1/projects.locations.repositories.compilationResults#codecompilationconfig) when creating workspace-scoped compilation results.',
)

export type WorkspaceCompilationOverrides = typeof WorkspaceCompilationOverridesSchema.infer

export const RepositorySchema = type({
  'gitRemoteSettings?': GitRemoteSettingsSchema.describe(
    'Optional. If set, configures this repository to be linked to a Git remote.',
  ),
  'name?': type('string').describe("Output only. The repository's name."),
  'npmrcEnvironmentVariablesSecretVersion?': type('string').describe(
    'Optional. The name of the Secret Manager secret version to be used to interpolate variables into the .npmrc file for package installation operations. Must be in the format `projects/*/secrets/*/versions/*`. The file itself must be in a JSON format.',
  ),
  'workspaceCompilationOverrides?': WorkspaceCompilationOverridesSchema.describe(
    'Optional. If set, fields of `workspace_compilation_overrides` override the default compilation settings that are specified in dataform.json when creating workspace-scoped compilation results. See documentation for `WorkspaceCompilationOverrides` for more information.',
  ),
}).describe('Represents a Dataform Git repository.')

export type Repository = typeof RepositorySchema.infer

export const ListRepositoriesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'repositories?': type(RepositorySchema).array().describe('List of repositories.'),
  'unreachable?': type('string[]').describe('Locations which could not be reached.'),
}).describe('`ListRepositories` response message.')

export type ListRepositoriesResponse = typeof ListRepositoriesResponseSchema.infer

export const ScheduledExecutionRecordSchema = type({
  'errorStatus?': StatusSchema.describe(
    'The error status encountered upon this attempt to create the workflow invocation, if the attempt was unsuccessful.',
  ),
  'executionTime?': type('string').describe('The timestamp of this execution attempt.'),
  'workflowInvocation?': type('string').describe(
    'The name of the created workflow invocation, if one was successfully created. Must be in the format `projects/*/locations/*/repositories/*/workflowInvocations/*`.',
  ),
}).describe('A record of an attempt to create a workflow invocation for this workflow config.')

export type ScheduledExecutionRecord = typeof ScheduledExecutionRecordSchema.infer

export const WorkflowConfigSchema = type({
  'cronSchedule?': type('string').describe(
    'Optional. Optional schedule (in cron format) for automatic execution of this workflow config.',
  ),
  'invocationConfig?': InvocationConfigSchema.describe(
    'Optional. If left unset, a default InvocationConfig will be used.',
  ),
  'name?': type('string').describe("Output only. The workflow config's name."),
  'recentScheduledExecutionRecords?': type(ScheduledExecutionRecordSchema)
    .array()
    .describe(
      'Output only. Records of the 10 most recent scheduled execution attempts, ordered in in descending order of `execution_time`. Updated whenever automatic creation of a workflow invocation is triggered by cron_schedule.',
    ),
  'releaseConfig?': type('string').describe(
    'Required. The name of the release config whose release_compilation_result should be executed. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.',
  ),
  'timeZone?': type('string').describe(
    'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
  ),
}).describe('Represents a Dataform workflow configuration.')

export type WorkflowConfig = typeof WorkflowConfigSchema.infer

export const ListWorkflowConfigsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Locations which could not be reached.'),
  'workflowConfigs?': type(WorkflowConfigSchema).array().describe('List of workflow configs.'),
}).describe('`ListWorkflowConfigs` response message.')

export type ListWorkflowConfigsResponse = typeof ListWorkflowConfigsResponseSchema.infer

export const WorkflowInvocationSchema = type({
  'compilationResult?': type('string').describe(
    'Immutable. The name of the compilation result to compile. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
  ),
  'invocationConfig?': InvocationConfigSchema.describe(
    'Immutable. If left unset, a default InvocationConfig will be used.',
  ),
  'invocationTiming?': IntervalSchema.describe(
    "Output only. This workflow invocation's timing details.",
  ),
  'name?': type('string').describe("Output only. The workflow invocation's name."),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'RUNNING' | 'SUCCEEDED' | 'CANCELLED' | 'FAILED' | 'CANCELING'",
  ).describe("Output only. This workflow invocation's current state."),
  'workflowConfig?': type('string').describe(
    'Immutable. The name of the workflow config to invoke. Must be in the format `projects/*/locations/*/repositories/*/workflowConfigs/*`.',
  ),
}).describe('Represents a single invocation of a compilation result.')

export type WorkflowInvocation = typeof WorkflowInvocationSchema.infer

export const ListWorkflowInvocationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Locations which could not be reached.'),
  'workflowInvocations?': type(WorkflowInvocationSchema)
    .array()
    .describe('List of workflow invocations.'),
}).describe('`ListWorkflowInvocations` response message.')

export type ListWorkflowInvocationsResponse = typeof ListWorkflowInvocationsResponseSchema.infer

export const WorkspaceSchema = type({
  'name?': type('string').describe("Output only. The workspace's name."),
}).describe('Represents a Dataform Git workspace.')

export type Workspace = typeof WorkspaceSchema.infer

export const ListWorkspacesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Locations which could not be reached.'),
  'workspaces?': type(WorkspaceSchema).array().describe('List of workspaces.'),
}).describe('`ListWorkspaces` response message.')

export type ListWorkspacesResponse = typeof ListWorkspacesResponseSchema.infer

export const MakeDirectoryRequestSchema = type({
  'path?': type('string').describe(
    "Required. The directory's full path including directory name, relative to the workspace root.",
  ),
}).describe('`MakeDirectory` request message.')

export type MakeDirectoryRequest = typeof MakeDirectoryRequestSchema.infer

export const MakeDirectoryResponseSchema = type({}).describe('`MakeDirectory` response message.')

export type MakeDirectoryResponse = typeof MakeDirectoryResponseSchema.infer

export const MoveDirectoryRequestSchema = type({
  'newPath?': type('string').describe(
    'Required. The new path for the directory including directory name, rooted at workspace root.',
  ),
  'path?': type('string').describe(
    "Required. The directory's full path including directory name, relative to the workspace root.",
  ),
}).describe('`MoveDirectory` request message.')

export type MoveDirectoryRequest = typeof MoveDirectoryRequestSchema.infer

export const MoveDirectoryResponseSchema = type({}).describe('`MoveDirectory` response message.')

export type MoveDirectoryResponse = typeof MoveDirectoryResponseSchema.infer

export const MoveFileRequestSchema = type({
  'newPath?': type('string').describe(
    "Required. The file's new path including filename, relative to the workspace root.",
  ),
  'path?': type('string').describe(
    "Required. The file's full path including filename, relative to the workspace root.",
  ),
}).describe('`MoveFile` request message.')

export type MoveFileRequest = typeof MoveFileRequestSchema.infer

export const MoveFileResponseSchema = type({}).describe('`MoveFile` response message.')

export type MoveFileResponse = typeof MoveFileResponseSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'cancelRequested?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'statusDetail?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const PolicySchema = type({
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const PullGitCommitsRequestSchema = type({
  'author?': CommitAuthorSchema.describe(
    'Required. The author of any merge commit which may be created as a result of merging fetched Git commits into this workspace.',
  ),
  'remoteBranch?': type('string').describe(
    "Optional. The name of the branch in the Git remote from which to pull commits. If left unset, the repository's default branch name will be used.",
  ),
}).describe('`PullGitCommits` request message.')

export type PullGitCommitsRequest = typeof PullGitCommitsRequestSchema.infer

export const PushGitCommitsRequestSchema = type({
  'remoteBranch?': type('string').describe(
    "Optional. The name of the branch in the Git remote to which commits should be pushed. If left unset, the repository's default branch name will be used.",
  ),
}).describe('`PushGitCommits` request message.')

export type PushGitCommitsRequest = typeof PushGitCommitsRequestSchema.infer

export const QueryCompilationResultActionsResponseSchema = type({
  'compilationResultActions?': type(CompilationResultActionSchema)
    .array()
    .describe('List of compilation result actions.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('`QueryCompilationResultActions` response message.')

export type QueryCompilationResultActionsResponse =
  typeof QueryCompilationResultActionsResponseSchema.infer

export const QueryDirectoryContentsResponseSchema = type({
  'directoryEntries?': type(DirectoryEntrySchema)
    .array()
    .describe('List of entries in the directory.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('`QueryDirectoryContents` response message.')

export type QueryDirectoryContentsResponse = typeof QueryDirectoryContentsResponseSchema.infer

export const WorkflowInvocationActionSchema = type({
  'bigqueryAction?': BigQueryActionSchema.describe(
    "Output only. The workflow action's bigquery action details.",
  ),
  'canonicalTarget?': TargetSchema.describe(
    "Output only. The action's identifier if the project had been compiled without any overrides configured. Unique within the compilation result.",
  ),
  'failureReason?': type('string').describe(
    "Output only. If and only if action's state is FAILED a failure reason is set.",
  ),
  'invocationTiming?': IntervalSchema.describe(
    "Output only. This action's timing details. `start_time` will be set if the action is in [RUNNING, SUCCEEDED, CANCELLED, FAILED] state. `end_time` will be set if the action is in [SUCCEEDED, CANCELLED, FAILED] state.",
  ),
  'state?': type(
    "'PENDING' | 'RUNNING' | 'SKIPPED' | 'DISABLED' | 'SUCCEEDED' | 'CANCELLED' | 'FAILED'",
  ).describe("Output only. This action's current state."),
  'target?': TargetSchema.describe(
    "Output only. This action's identifier. Unique within the workflow invocation.",
  ),
}).describe('Represents a single action in a workflow invocation.')

export type WorkflowInvocationAction = typeof WorkflowInvocationActionSchema.infer

export const QueryWorkflowInvocationActionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'workflowInvocationActions?': type(WorkflowInvocationActionSchema)
    .array()
    .describe('List of workflow invocation actions.'),
}).describe('`QueryWorkflowInvocationActions` response message.')

export type QueryWorkflowInvocationActionsResponse =
  typeof QueryWorkflowInvocationActionsResponseSchema.infer

export const ReadFileResponseSchema = type({
  'fileContents?': type('string').describe("The file's contents."),
}).describe('`ReadFile` response message.')

export type ReadFileResponse = typeof ReadFileResponseSchema.infer

export const RemoveDirectoryRequestSchema = type({
  'path?': type('string').describe(
    "Required. The directory's full path including directory name, relative to the workspace root.",
  ),
}).describe('`RemoveDirectory` request message.')

export type RemoveDirectoryRequest = typeof RemoveDirectoryRequestSchema.infer

export const RemoveFileRequestSchema = type({
  'path?': type('string').describe(
    "Required. The file's full path including filename, relative to the workspace root.",
  ),
}).describe('`RemoveFile` request message.')

export type RemoveFileRequest = typeof RemoveFileRequestSchema.infer

export const ResetWorkspaceChangesRequestSchema = type({
  'clean?': type('boolean').describe('Optional. If set to true, untracked files will be deleted.'),
  'paths?': type('string[]').describe(
    'Optional. Full file paths to reset back to their committed state including filename, rooted at workspace root. If left empty, all files will be reset.',
  ),
}).describe('`ResetWorkspaceChanges` request message.')

export type ResetWorkspaceChangesRequest = typeof ResetWorkspaceChangesRequestSchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

export const WriteFileRequestSchema = type({
  'contents?': type('string').describe("Required. The file's contents."),
  'path?': type('string').describe('Required. The file.'),
}).describe('`WriteFile` request message.')

export type WriteFileRequest = typeof WriteFileRequestSchema.infer

export const WriteFileResponseSchema = type({}).describe('`WriteFile` response message.')

export type WriteFileResponse = typeof WriteFileResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': WorkspaceSchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': WorkflowConfigSchema['~standard'] },
  response: { '~standard': WorkflowConfigSchema['~standard'] },
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelWorkflowInvocationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1beta1NameCommitHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CommitWorkspaceChangesRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1beta1NameFetchFileGitStatusesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FetchFileGitStatusesResponseSchema['~standard'] },
})

export const getV1beta1NameFetchGitAheadBehindHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'remoteBranch?': 'string',
    })['~standard'],
  },
  response: { '~standard': FetchGitAheadBehindResponseSchema['~standard'] },
})

export const getV1beta1NameFetchRemoteBranchesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FetchRemoteBranchesResponseSchema['~standard'] },
})

export const postV1beta1NamePullHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PullGitCommitsRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1beta1NamePushHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PushGitCommitsRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1beta1NameQueryHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': QueryWorkflowInvocationActionsResponseSchema['~standard'] },
})

export const postV1beta1NameResetHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ResetWorkspaceChangesRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1beta1ParentCompilationResultsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCompilationResultsResponseSchema['~standard'] },
})

export const postV1beta1ParentCompilationResultsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CompilationResultSchema['~standard'] },
  response: { '~standard': CompilationResultSchema['~standard'] },
})

export const getV1beta1ParentReleaseConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReleaseConfigsResponseSchema['~standard'] },
})

export const postV1beta1ParentReleaseConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'releaseConfigId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReleaseConfigSchema['~standard'] },
  response: { '~standard': ReleaseConfigSchema['~standard'] },
})

export const getV1beta1ParentRepositoriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRepositoriesResponseSchema['~standard'] },
})

export const postV1beta1ParentRepositoriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'repositoryId?': 'string',
    })['~standard'],
  },
  json: { '~standard': RepositorySchema['~standard'] },
  response: { '~standard': RepositorySchema['~standard'] },
})

export const getV1beta1ParentWorkflowConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkflowConfigsResponseSchema['~standard'] },
})

export const postV1beta1ParentWorkflowConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'workflowConfigId?': 'string',
    })['~standard'],
  },
  json: { '~standard': WorkflowConfigSchema['~standard'] },
  response: { '~standard': WorkflowConfigSchema['~standard'] },
})

export const getV1beta1ParentWorkflowInvocationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkflowInvocationsResponseSchema['~standard'] },
})

export const postV1beta1ParentWorkflowInvocationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': WorkflowInvocationSchema['~standard'] },
  response: { '~standard': WorkflowInvocationSchema['~standard'] },
})

export const getV1beta1ParentWorkspacesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkspacesResponseSchema['~standard'] },
})

export const postV1beta1ParentWorkspacesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'workspaceId?': 'string',
    })['~standard'],
  },
  json: { '~standard': WorkspaceSchema['~standard'] },
  response: { '~standard': WorkspaceSchema['~standard'] },
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})

export const getV1beta1WorkspaceFetchFileDiffHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'path?': 'string',
    })['~standard'],
  },
  response: { '~standard': FetchFileDiffResponseSchema['~standard'] },
})

export const postV1beta1WorkspaceInstallNpmPackagesHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstallNpmPackagesRequestSchema['~standard'] },
  response: { '~standard': InstallNpmPackagesResponseSchema['~standard'] },
})

export const postV1beta1WorkspaceMakeDirectoryHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': MakeDirectoryRequestSchema['~standard'] },
  response: { '~standard': MakeDirectoryResponseSchema['~standard'] },
})

export const postV1beta1WorkspaceMoveDirectoryHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': MoveDirectoryRequestSchema['~standard'] },
  response: { '~standard': MoveDirectoryResponseSchema['~standard'] },
})

export const postV1beta1WorkspaceMoveFileHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': MoveFileRequestSchema['~standard'] },
  response: { '~standard': MoveFileResponseSchema['~standard'] },
})

export const getV1beta1WorkspaceQueryDirectoryContentsHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'path?': 'string',
    })['~standard'],
  },
  response: { '~standard': QueryDirectoryContentsResponseSchema['~standard'] },
})

export const getV1beta1WorkspaceReadFileHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'path?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReadFileResponseSchema['~standard'] },
})

export const postV1beta1WorkspaceRemoveDirectoryHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RemoveDirectoryRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1beta1WorkspaceRemoveFileHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RemoveFileRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1beta1WorkspaceWriteFileHandler = defineHandler({
  param: { '~standard': type({ workspace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': WriteFileRequestSchema['~standard'] },
  response: { '~standard': WriteFileResponseSchema['~standard'] },
})
