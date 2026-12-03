import { t } from 'elysia'

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ArgSchema = t.Object(
  { anyValue: t.Optional(EmptySchema), exactValue: t.Optional(t.Unknown()) },
  { description: 'Arg matchers for the mock function.' },
)

export const SourcePositionSchema = t.Object(
  {
    column: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'First column on the source line associated with the source fragment.',
      }),
    ),
    currentOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Start position relative to the beginning of the file.',
      }),
    ),
    endOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'End position relative to the beginning of the file.',
      }),
    ),
    fileName: t.Optional(t.String({ description: 'Name of the `File`.' })),
    line: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Line number of the source fragment. 1-based.',
      }),
    ),
  },
  {
    description:
      'Position in the `Source` content including its line, column number, and an index of the `File` in the `Source` message. Used for debug purposes.',
  },
)

export const ValueCountSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The amount of times that expression returned.',
      }),
    ),
    value: t.Optional(t.Unknown()),
  },
  {
    description:
      'Tuple for how many times an Expression was evaluated to a particular ExpressionValue.',
  },
)

export const ExpressionReportSchema = t.Recursive((Self) =>
  t.Object(
    {
      children: t.Optional(t.Array(Self, { description: 'Subexpressions' })),
      sourcePosition: t.Optional(SourcePositionSchema),
      values: t.Optional(
        t.Array(ValueCountSchema, {
          description: 'Values that this expression evaluated to when encountered.',
        }),
      ),
    },
    {
      description:
        'Describes where in a file an expression is found and what it was evaluated to over the course of its use.',
    },
  ),
)

export const FileSchema = t.Object(
  {
    content: t.Optional(t.String({ description: 'Required. Textual Content.' })),
    fingerprint: t.Optional(
      t.String({
        format: 'byte',
        description: 'Fingerprint (e.g. github sha) associated with the `File`.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Required. File name.' })),
  },
  { description: '`File` containing source content.' },
)

export const FunctionCallSchema = t.Object(
  {
    args: t.Optional(
      t.Array(t.Unknown(), { description: 'The arguments that were provided to the function.' }),
    ),
    function: t.Optional(t.String({ description: 'Name of the function invoked.' })),
  },
  {
    description:
      'Represents a service-defined function call that was invoked during test execution.',
  },
)

export const ResultSchema = t.Object(
  { undefined: t.Optional(EmptySchema), value: t.Optional(t.Unknown()) },
  { description: 'Possible result values from the function mock invocation.' },
)

export const FunctionMockSchema = t.Object(
  {
    args: t.Optional(
      t.Array(ArgSchema, {
        description:
          'The list of `Arg` values to match. The order in which the arguments are provided is the order in which they must appear in the function invocation.',
      }),
    ),
    function: t.Optional(
      t.String({
        description:
          'The name of the function. The function name must match one provided by a service declaration.',
      }),
    ),
    result: t.Optional(ResultSchema),
  },
  {
    description:
      'Mock function definition. Mocks must refer to a function declared by the target service. The type of the function args and result will be inferred at test time. If either the arg or result values are not compatible with function type declaration, the request will be considered invalid. More than one `FunctionMock` may be provided for a given function name so long as the `Arg` matchers are distinct. There may be only one function for a given overload where all `Arg` values are `Arg.any_value`.',
  },
)

export const GetReleaseExecutableResponseSchema = t.Object(
  {
    executable: t.Optional(
      t.String({
        format: 'byte',
        description: 'Executable view of the `Ruleset` referenced by the `Release`.',
      }),
    ),
    executableVersion: t.Optional(
      t.UnionEnum(
        [
          'RELEASE_EXECUTABLE_VERSION_UNSPECIFIED',
          'FIREBASE_RULES_EXECUTABLE_V1',
          'FIREBASE_RULES_EXECUTABLE_V2',
        ],
        { description: 'The Rules runtime version of the executable.', default: undefined },
      ),
    ),
    language: t.Optional(
      t.UnionEnum(['LANGUAGE_UNSPECIFIED', 'FIREBASE_RULES', 'EVENT_FLOW_TRIGGERS'], {
        description: '`Language` used to generate the executable bytes.',
        default: undefined,
      }),
    ),
    rulesetName: t.Optional(
      t.String({ description: '`Ruleset` name associated with the `Release` executable.' }),
    ),
    syncTime: t.Optional(
      t.String({
        description:
          'Optional, indicates the freshness of the result. The response is guaranteed to be the latest within an interval up to the sync_time (inclusive).',
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Timestamp for the most recent `Release.update_time`.' }),
    ),
  },
  { description: 'The response for FirebaseRulesService.GetReleaseExecutable' },
)

export const IssueSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Short error description.' })),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'DEPRECATION', 'WARNING', 'ERROR'], {
        description: 'The severity of the issue.',
        default: undefined,
      }),
    ),
    sourcePosition: t.Optional(SourcePositionSchema),
  },
  { description: 'Issues include warnings, errors, and deprecation notices.' },
)

export const ReleaseSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time the release was created.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({ description: 'Required. Format: `projects/{project_id}/releases/{release_id}`' }),
    ),
    rulesetName: t.Optional(
      t.String({
        description:
          'Required. Name of the `Ruleset` referred to by this `Release`. The `Ruleset` must exist for the `Release` to be created.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time the release was updated.', readOnly: true }),
    ),
  },
  {
    description:
      '`Release` is a named reference to a `Ruleset`. Once a `Release` refers to a `Ruleset`, rules-enabled services will be able to enforce the `Ruleset`.',
  },
)

export const ListReleasesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
      }),
    ),
    releases: t.Optional(t.Array(ReleaseSchema, { description: 'List of `Release` instances.' })),
  },
  { description: 'The response for FirebaseRulesService.ListReleases.' },
)

export const MetadataSchema = t.Object(
  {
    services: t.Optional(
      t.Array(t.String(), {
        description:
          'Services that this ruleset has declarations for (e.g., "cloud.firestore"). There may be 0+ of these.',
      }),
    ),
  },
  { description: 'Metadata for a Ruleset.' },
)

export const SourceSchema = t.Object(
  {
    files: t.Optional(
      t.Array(FileSchema, {
        description: 'Required. `File` set constituting the `Source` bundle.',
      }),
    ),
  },
  { description: '`Source` is one or more `File` messages comprising a logical set of rules.' },
)

export const RulesetSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time the `Ruleset` was created.', readOnly: true }),
    ),
    metadata: t.ReadonlyOptional(MetadataSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the `Ruleset`. The ruleset_id is auto generated by the service. Format: `projects/{project_id}/rulesets/{ruleset_id}`',
        readOnly: true,
      }),
    ),
    source: t.Optional(SourceSchema),
  },
  {
    description:
      '`Ruleset` is an immutable copy of `Source` with a globally unique identifier and a creation time.',
  },
)

export const ListRulesetsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
      }),
    ),
    rulesets: t.Optional(t.Array(RulesetSchema, { description: 'List of `Ruleset` instances.' })),
  },
  { description: 'The response for FirebaseRulesService.ListRulesets.' },
)

export const TestCaseSchema = t.Object(
  {
    expectation: t.Optional(
      t.UnionEnum(['EXPECTATION_UNSPECIFIED', 'ALLOW', 'DENY'], {
        description: 'Test expectation.',
        default: undefined,
      }),
    ),
    expressionReportLevel: t.Optional(
      t.UnionEnum(['LEVEL_UNSPECIFIED', 'NONE', 'FULL', 'VISITED'], {
        description: 'Specifies what should be included in the response.',
        default: undefined,
      }),
    ),
    functionMocks: t.Optional(
      t.Array(FunctionMockSchema, {
        description:
          'Optional function mocks for service-defined functions. If not set, any service defined function is expected to return an error, which may or may not influence the test outcome.',
      }),
    ),
    pathEncoding: t.Optional(
      t.UnionEnum(['ENCODING_UNSPECIFIED', 'URL_ENCODED', 'PLAIN'], {
        description: 'Specifies whether paths (such as request.path) are encoded and how.',
        default: undefined,
      }),
    ),
    request: t.Optional(t.Unknown()),
    resource: t.Optional(t.Unknown()),
  },
  {
    description:
      '`TestCase` messages provide the request context and an expectation as to whether the given context will be allowed or denied. Test cases may specify the `request`, `resource`, and `function_mocks` to mock a function call to a service-provided function. The `request` object represents context present at request-time. The `resource` is the value of the target resource as it appears in persistent storage before the request is executed.',
  },
)

export const VisitedExpressionSchema = t.Object(
  { sourcePosition: t.Optional(SourcePositionSchema), value: t.Optional(t.Unknown()) },
  { description: 'Store the position and access outcome for an expression visited in rules.' },
)

export const TestResultSchema = t.Object(
  {
    debugMessages: t.Optional(
      t.Array(t.String(), {
        description:
          'Debug messages related to test execution issues encountered during evaluation. Debug messages may be related to too many or too few invocations of function mocks or to runtime errors that occur during evaluation. For example: ```Unable to read variable [name: "resource"]```',
      }),
    ),
    errorPosition: t.Optional(SourcePositionSchema),
    expressionReports: t.Optional(
      t.Array(ExpressionReportSchema, {
        description:
          'The mapping from expression in the ruleset AST to the values they were evaluated to. Partially-nested to mirror AST structure. Note that this field is actually tracking expressions and not permission statements in contrast to the "visited_expressions" field above. Literal expressions are omitted.',
      }),
    ),
    functionCalls: t.Optional(
      t.Array(FunctionCallSchema, {
        description:
          'The set of function calls made to service-defined methods. Function calls are included in the order in which they are encountered during evaluation, are provided for both mocked and unmocked functions, and included on the response regardless of the test `state`.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'SUCCESS', 'FAILURE'], {
        description: 'State of the test.',
        default: undefined,
      }),
    ),
    visitedExpressions: t.Optional(
      t.Array(VisitedExpressionSchema, {
        description:
          'The set of visited permission expressions for a given test. This returns the positions and evaluation results of all visited permission expressions which were relevant to the test case, e.g. ``` match /path { allow read if: } ``` For a detailed report of the intermediate evaluation states, see the `expression_reports` field',
      }),
    ),
  },
  {
    description:
      'Test result message containing the state of the test as well as a description and source position for test failures.',
  },
)

export const TestSuiteSchema = t.Object(
  {
    testCases: t.Optional(
      t.Array(TestCaseSchema, {
        description: 'Collection of test cases associated with the `TestSuite`.',
      }),
    ),
  },
  {
    description:
      '`TestSuite` is a collection of `TestCase` instances that validate the logical correctness of a `Ruleset`. The `TestSuite` may be referenced in-line within a `TestRuleset` invocation or as part of a `Release` object as a pre-release check.',
  },
)

export const TestRulesetRequestSchema = t.Object(
  { source: t.Optional(SourceSchema), testSuite: t.Optional(TestSuiteSchema) },
  { description: 'The request for FirebaseRulesService.TestRuleset.' },
)

export const TestRulesetResponseSchema = t.Object(
  {
    issues: t.Optional(
      t.Array(IssueSchema, {
        description:
          'Syntactic and semantic `Source` issues of varying severity. Issues of `ERROR` severity will prevent tests from executing.',
      }),
    ),
    testResults: t.Optional(
      t.Array(TestResultSchema, {
        description:
          'The set of test results given the test cases in the `TestSuite`. The results will appear in the same order as the test cases appear in the `TestSuite`.',
      }),
    ),
  },
  { description: 'The response for FirebaseRulesService.TestRuleset.' },
)

export const UpdateReleaseRequestSchema = t.Object(
  {
    release: t.Optional(ReleaseSchema),
    updateMask: t.Optional(t.String({ description: 'Specifies which fields to update.' })),
  },
  { description: 'The request for FirebaseRulesService.UpdateRelease.' },
)
