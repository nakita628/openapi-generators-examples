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

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ArgSchema = Type.Object(
  {
    anyValue: Type.Optional(EmptySchema),
    exactValue: Type.Optional(
      Type.Any({ description: 'Argument exactly matches value provided.' }),
    ),
  },
  { ref: 'Arg', description: 'Arg matchers for the mock function.' },
)

export type Arg = Static<typeof ArgSchema>

export const SourcePositionSchema = Type.Object(
  {
    column: Type.Optional(
      Type.Integer({
        description: 'First column on the source line associated with the source fragment.',
      }),
    ),
    currentOffset: Type.Optional(
      Type.Integer({ description: 'Start position relative to the beginning of the file.' }),
    ),
    endOffset: Type.Optional(
      Type.Integer({ description: 'End position relative to the beginning of the file.' }),
    ),
    fileName: Type.Optional(Type.String({ description: 'Name of the `File`.' })),
    line: Type.Optional(
      Type.Integer({ description: 'Line number of the source fragment. 1-based.' }),
    ),
  },
  {
    ref: 'SourcePosition',
    description:
      'Position in the `Source` content including its line, column number, and an index of the `File` in the `Source` message. Used for debug purposes.',
  },
)

export type SourcePosition = Static<typeof SourcePositionSchema>

export const ValueCountSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'The amount of times that expression returned.' }),
    ),
    value: Type.Optional(Type.Any({ description: 'The return value of the expression' })),
  },
  {
    ref: 'ValueCount',
    description:
      'Tuple for how many times an Expression was evaluated to a particular ExpressionValue.',
  },
)

export type ValueCount = Static<typeof ValueCountSchema>

export const ExpressionReportSchema = Type.Cyclic(
  {
    ExpressionReportSchema: Type.Object(
      {
        children: Type.Optional(
          Type.Array(Type.Ref('ExpressionReportSchema'), { description: 'Subexpressions' }),
        ),
        sourcePosition: Type.Optional(SourcePositionSchema),
        values: Type.Optional(
          Type.Array(ValueCountSchema, {
            description: 'Values that this expression evaluated to when encountered.',
          }),
        ),
      },
      {
        description:
          'Describes where in a file an expression is found and what it was evaluated to over the course of its use.',
      },
    ),
  },
  'ExpressionReportSchema',
  { ref: 'ExpressionReport' },
)

export type ExpressionReport = Static<typeof ExpressionReportSchema>

export const FileSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'Required. Textual Content.' })),
    fingerprint: Type.Optional(
      Type.String({ description: 'Fingerprint (e.g. github sha) associated with the `File`.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. File name.' })),
  },
  { ref: 'File', description: '`File` containing source content.' },
)

export type File = Static<typeof FileSchema>

export const FunctionCallSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Array(Type.Any(), { description: 'The arguments that were provided to the function.' }),
    ),
    function: Type.Optional(Type.String({ description: 'Name of the function invoked.' })),
  },
  {
    ref: 'FunctionCall',
    description:
      'Represents a service-defined function call that was invoked during test execution.',
  },
)

export type FunctionCall = Static<typeof FunctionCallSchema>

export const ResultSchema = Type.Object(
  {
    undefined: Type.Optional(EmptySchema),
    value: Type.Optional(
      Type.Any({
        description:
          'The result is an actual value. The type of the value must match that of the type declared by the service.',
      }),
    ),
  },
  { ref: 'Result', description: 'Possible result values from the function mock invocation.' },
)

export type Result = Static<typeof ResultSchema>

export const FunctionMockSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Array(ArgSchema, {
        description:
          'The list of `Arg` values to match. The order in which the arguments are provided is the order in which they must appear in the function invocation.',
      }),
    ),
    function: Type.Optional(
      Type.String({
        description:
          'The name of the function. The function name must match one provided by a service declaration.',
      }),
    ),
    result: Type.Optional(ResultSchema),
  },
  {
    ref: 'FunctionMock',
    description:
      'Mock function definition. Mocks must refer to a function declared by the target service. The type of the function args and result will be inferred at test time. If either the arg or result values are not compatible with function type declaration, the request will be considered invalid. More than one `FunctionMock` may be provided for a given function name so long as the `Arg` matchers are distinct. There may be only one function for a given overload where all `Arg` values are `Arg.any_value`.',
  },
)

export type FunctionMock = Static<typeof FunctionMockSchema>

export const GetReleaseExecutableResponseSchema = Type.Object(
  {
    executable: Type.Optional(
      Type.String({ description: 'Executable view of the `Ruleset` referenced by the `Release`.' }),
    ),
    executableVersion: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELEASE_EXECUTABLE_VERSION_UNSPECIFIED'),
          Type.Literal('FIREBASE_RULES_EXECUTABLE_V1'),
          Type.Literal('FIREBASE_RULES_EXECUTABLE_V2'),
        ],
        { description: 'The Rules runtime version of the executable.' },
      ),
    ),
    language: Type.Optional(
      Type.Union(
        [
          Type.Literal('LANGUAGE_UNSPECIFIED'),
          Type.Literal('FIREBASE_RULES'),
          Type.Literal('EVENT_FLOW_TRIGGERS'),
        ],
        { description: '`Language` used to generate the executable bytes.' },
      ),
    ),
    rulesetName: Type.Optional(
      Type.String({ description: '`Ruleset` name associated with the `Release` executable.' }),
    ),
    syncTime: Type.Optional(
      Type.String({
        description:
          'Optional, indicates the freshness of the result. The response is guaranteed to be the latest within an interval up to the sync_time (inclusive).',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Timestamp for the most recent `Release.update_time`.' }),
    ),
  },
  {
    ref: 'GetReleaseExecutableResponse',
    description: 'The response for FirebaseRulesService.GetReleaseExecutable',
  },
)

export type GetReleaseExecutableResponse = Static<typeof GetReleaseExecutableResponseSchema>

export const IssueSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Short error description.' })),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('DEPRECATION'),
          Type.Literal('WARNING'),
          Type.Literal('ERROR'),
        ],
        { description: 'The severity of the issue.' },
      ),
    ),
    sourcePosition: Type.Optional(SourcePositionSchema),
  },
  { ref: 'Issue', description: 'Issues include warnings, errors, and deprecation notices.' },
)

export type Issue = Static<typeof IssueSchema>

export const ReleaseSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Time the release was created.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Required. Format: `projects/{project_id}/releases/{release_id}`',
      }),
    ),
    rulesetName: Type.Optional(
      Type.String({
        description:
          'Required. Name of the `Ruleset` referred to by this `Release`. The `Ruleset` must exist for the `Release` to be created.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Time the release was updated.', readOnly: true }),
    ),
  },
  {
    ref: 'Release',
    description:
      '`Release` is a named reference to a `Ruleset`. Once a `Release` refers to a `Ruleset`, rules-enabled services will be able to enforce the `Ruleset`.',
  },
)

export type Release = Static<typeof ReleaseSchema>

export const ListReleasesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
      }),
    ),
    releases: Type.Optional(
      Type.Array(ReleaseSchema, { description: 'List of `Release` instances.' }),
    ),
  },
  {
    ref: 'ListReleasesResponse',
    description: 'The response for FirebaseRulesService.ListReleases.',
  },
)

export type ListReleasesResponse = Static<typeof ListReleasesResponseSchema>

export const MetadataSchema = Type.Object(
  {
    services: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Services that this ruleset has declarations for (e.g., "cloud.firestore"). There may be 0+ of these.',
      }),
    ),
  },
  { ref: 'Metadata', description: 'Metadata for a Ruleset.' },
)

export type Metadata = Static<typeof MetadataSchema>

export const SourceSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(FileSchema, {
        description: 'Required. `File` set constituting the `Source` bundle.',
      }),
    ),
  },
  {
    ref: 'Source',
    description: '`Source` is one or more `File` messages comprising a logical set of rules.',
  },
)

export type Source = Static<typeof SourceSchema>

export const RulesetSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Time the `Ruleset` was created.', readOnly: true }),
    ),
    metadata: Type.Optional(MetadataSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the `Ruleset`. The ruleset_id is auto generated by the service. Format: `projects/{project_id}/rulesets/{ruleset_id}`',
        readOnly: true,
      }),
    ),
    source: Type.Optional(SourceSchema),
  },
  {
    ref: 'Ruleset',
    description:
      '`Ruleset` is an immutable copy of `Source` with a globally unique identifier and a creation time.',
  },
)

export type Ruleset = Static<typeof RulesetSchema>

export const ListRulesetsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
      }),
    ),
    rulesets: Type.Optional(
      Type.Array(RulesetSchema, { description: 'List of `Ruleset` instances.' }),
    ),
  },
  {
    ref: 'ListRulesetsResponse',
    description: 'The response for FirebaseRulesService.ListRulesets.',
  },
)

export type ListRulesetsResponse = Static<typeof ListRulesetsResponseSchema>

export const TestCaseSchema = Type.Object(
  {
    expectation: Type.Optional(
      Type.Union(
        [Type.Literal('EXPECTATION_UNSPECIFIED'), Type.Literal('ALLOW'), Type.Literal('DENY')],
        { description: 'Test expectation.' },
      ),
    ),
    expressionReportLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('LEVEL_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('FULL'),
          Type.Literal('VISITED'),
        ],
        { description: 'Specifies what should be included in the response.' },
      ),
    ),
    functionMocks: Type.Optional(
      Type.Array(FunctionMockSchema, {
        description:
          'Optional function mocks for service-defined functions. If not set, any service defined function is expected to return an error, which may or may not influence the test outcome.',
      }),
    ),
    pathEncoding: Type.Optional(
      Type.Union(
        [Type.Literal('ENCODING_UNSPECIFIED'), Type.Literal('URL_ENCODED'), Type.Literal('PLAIN')],
        { description: 'Specifies whether paths (such as request.path) are encoded and how.' },
      ),
    ),
    request: Type.Optional(
      Type.Any({
        description:
          'Request context. The exact format of the request context is service-dependent. See the appropriate service documentation for information about the supported fields and types on the request. Minimally, all services support the following fields and types: Request field | Type ---------------|----------------- auth.uid | `string` auth.token | `map` headers | `map` method | `string` params | `map` path | `string` time | `google.protobuf.Timestamp` If the request value is not well-formed for the service, the request will be rejected as an invalid argument.',
      }),
    ),
    resource: Type.Optional(
      Type.Any({
        description:
          'Optional resource value as it appears in persistent storage before the request is fulfilled. The resource type depends on the `request.path` value.',
      }),
    ),
  },
  {
    ref: 'TestCase',
    description:
      '`TestCase` messages provide the request context and an expectation as to whether the given context will be allowed or denied. Test cases may specify the `request`, `resource`, and `function_mocks` to mock a function call to a service-provided function. The `request` object represents context present at request-time. The `resource` is the value of the target resource as it appears in persistent storage before the request is executed.',
  },
)

export type TestCase = Static<typeof TestCaseSchema>

export const VisitedExpressionSchema = Type.Object(
  {
    sourcePosition: Type.Optional(SourcePositionSchema),
    value: Type.Optional(
      Type.Any({ description: 'The evaluated value for the visited expression, e.g. true/false' }),
    ),
  },
  {
    ref: 'VisitedExpression',
    description: 'Store the position and access outcome for an expression visited in rules.',
  },
)

export type VisitedExpression = Static<typeof VisitedExpressionSchema>

export const TestResultSchema = Type.Object(
  {
    debugMessages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Debug messages related to test execution issues encountered during evaluation. Debug messages may be related to too many or too few invocations of function mocks or to runtime errors that occur during evaluation. For example: ```Unable to read variable [name: "resource"]```',
      }),
    ),
    errorPosition: Type.Optional(SourcePositionSchema),
    expressionReports: Type.Optional(
      Type.Array(ExpressionReportSchema, {
        description:
          'The mapping from expression in the ruleset AST to the values they were evaluated to. Partially-nested to mirror AST structure. Note that this field is actually tracking expressions and not permission statements in contrast to the "visited_expressions" field above. Literal expressions are omitted.',
      }),
    ),
    functionCalls: Type.Optional(
      Type.Array(FunctionCallSchema, {
        description:
          'The set of function calls made to service-defined methods. Function calls are included in the order in which they are encountered during evaluation, are provided for both mocked and unmocked functions, and included on the response regardless of the test `state`.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('SUCCESS'), Type.Literal('FAILURE')],
        { description: 'State of the test.' },
      ),
    ),
    visitedExpressions: Type.Optional(
      Type.Array(VisitedExpressionSchema, {
        description:
          'The set of visited permission expressions for a given test. This returns the positions and evaluation results of all visited permission expressions which were relevant to the test case, e.g. ``` match /path { allow read if: } ``` For a detailed report of the intermediate evaluation states, see the `expression_reports` field',
      }),
    ),
  },
  {
    ref: 'TestResult',
    description:
      'Test result message containing the state of the test as well as a description and source position for test failures.',
  },
)

export type TestResult = Static<typeof TestResultSchema>

export const TestSuiteSchema = Type.Object(
  {
    testCases: Type.Optional(
      Type.Array(TestCaseSchema, {
        description: 'Collection of test cases associated with the `TestSuite`.',
      }),
    ),
  },
  {
    ref: 'TestSuite',
    description:
      '`TestSuite` is a collection of `TestCase` instances that validate the logical correctness of a `Ruleset`. The `TestSuite` may be referenced in-line within a `TestRuleset` invocation or as part of a `Release` object as a pre-release check.',
  },
)

export type TestSuite = Static<typeof TestSuiteSchema>

export const TestRulesetRequestSchema = Type.Object(
  { source: Type.Optional(SourceSchema), testSuite: Type.Optional(TestSuiteSchema) },
  { ref: 'TestRulesetRequest', description: 'The request for FirebaseRulesService.TestRuleset.' },
)

export type TestRulesetRequest = Static<typeof TestRulesetRequestSchema>

export const TestRulesetResponseSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Array(IssueSchema, {
        description:
          'Syntactic and semantic `Source` issues of varying severity. Issues of `ERROR` severity will prevent tests from executing.',
      }),
    ),
    testResults: Type.Optional(
      Type.Array(TestResultSchema, {
        description:
          'The set of test results given the test cases in the `TestSuite`. The results will appear in the same order as the test cases appear in the `TestSuite`.',
      }),
    ),
  },
  { ref: 'TestRulesetResponse', description: 'The response for FirebaseRulesService.TestRuleset.' },
)

export type TestRulesetResponse = Static<typeof TestRulesetResponseSchema>

export const UpdateReleaseRequestSchema = Type.Object(
  {
    release: Type.Optional(ReleaseSchema),
    updateMask: Type.Optional(Type.String({ description: 'Specifies which fields to update.' })),
  },
  {
    ref: 'UpdateReleaseRequest',
    description: 'The request for FirebaseRulesService.UpdateRelease.',
  },
)

export type UpdateReleaseRequest = Static<typeof UpdateReleaseRequestSchema>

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
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
        'https://www.googleapis.com/auth/firebase.readonly':
          'View all your Firebase data and settings',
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
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
        'https://www.googleapis.com/auth/firebase.readonly':
          'View all your Firebase data and settings',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
