import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ArgSchema = v.pipe(
  v.partial(
    v.object({
      anyValue: v.pipe(EmptySchema, v.description('Argument matches any value provided.')),
      exactValue: v.pipe(v.any(), v.description('Argument exactly matches value provided.')),
    }),
  ),
  v.description('Arg matchers for the mock function.'),
)

export type Arg = v.InferOutput<typeof ArgSchema>

export const SourcePositionSchema = v.pipe(
  v.partial(
    v.object({
      column: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('First column on the source line associated with the source fragment.'),
      ),
      currentOffset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Start position relative to the beginning of the file.'),
      ),
      endOffset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('End position relative to the beginning of the file.'),
      ),
      fileName: v.pipe(v.string(), v.description('Name of the `File`.')),
      line: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Line number of the source fragment. 1-based.'),
      ),
    }),
  ),
  v.description(
    'Position in the `Source` content including its line, column number, and an index of the `File` in the `Source` message. Used for debug purposes.',
  ),
)

export type SourcePosition = v.InferOutput<typeof SourcePositionSchema>

export const ValueCountSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The amount of times that expression returned.'),
      ),
      value: v.pipe(v.any(), v.description('The return value of the expression')),
    }),
  ),
  v.description(
    'Tuple for how many times an Expression was evaluated to a particular ExpressionValue.',
  ),
)

export type ValueCount = v.InferOutput<typeof ValueCountSchema>

type ExpressionReportType = {
  children?: ExpressionReportType[] | undefined
  sourcePosition?: v.InferOutput<typeof SourcePositionSchema> | undefined
  values?: v.InferOutput<typeof ValueCountSchema>[] | undefined
}

export const ExpressionReportSchema: v.GenericSchema<ExpressionReportType> = v.pipe(
  v.partial(
    v.object({
      children: v.pipe(
        v.array(v.lazy(() => ExpressionReportSchema)),
        v.description('Subexpressions'),
      ),
      sourcePosition: v.pipe(
        SourcePositionSchema,
        v.description('Position of expression in original rules source.'),
      ),
      values: v.pipe(
        v.array(ValueCountSchema),
        v.description('Values that this expression evaluated to when encountered.'),
      ),
    }),
  ),
  v.description(
    'Describes where in a file an expression is found and what it was evaluated to over the course of its use.',
  ),
)

export type ExpressionReport = v.InferOutput<typeof ExpressionReportSchema>

export const FileSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description('Required. Textual Content.')),
      fingerprint: v.pipe(
        v.string(),
        v.description('Fingerprint (e.g. github sha) associated with the `File`.'),
      ),
      name: v.pipe(v.string(), v.description('Required. File name.')),
    }),
  ),
  v.description('`File` containing source content.'),
)

export type File = v.InferOutput<typeof FileSchema>

export const FunctionCallSchema = v.pipe(
  v.partial(
    v.object({
      args: v.pipe(
        v.array(v.any()),
        v.description('The arguments that were provided to the function.'),
      ),
      function: v.pipe(v.string(), v.description('Name of the function invoked.')),
    }),
  ),
  v.description(
    'Represents a service-defined function call that was invoked during test execution.',
  ),
)

export type FunctionCall = v.InferOutput<typeof FunctionCallSchema>

export const ResultSchema = v.pipe(
  v.partial(
    v.object({
      undefined: v.pipe(
        EmptySchema,
        v.description('The result is undefined, meaning the result could not be computed.'),
      ),
      value: v.pipe(
        v.any(),
        v.description(
          'The result is an actual value. The type of the value must match that of the type declared by the service.',
        ),
      ),
    }),
  ),
  v.description('Possible result values from the function mock invocation.'),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const FunctionMockSchema = v.pipe(
  v.partial(
    v.object({
      args: v.pipe(
        v.array(ArgSchema),
        v.description(
          'The list of `Arg` values to match. The order in which the arguments are provided is the order in which they must appear in the function invocation.',
        ),
      ),
      function: v.pipe(
        v.string(),
        v.description(
          'The name of the function. The function name must match one provided by a service declaration.',
        ),
      ),
      result: v.pipe(ResultSchema, v.description('The mock result of the function call.')),
    }),
  ),
  v.description(
    'Mock function definition. Mocks must refer to a function declared by the target service. The type of the function args and result will be inferred at test time. If either the arg or result values are not compatible with function type declaration, the request will be considered invalid. More than one `FunctionMock` may be provided for a given function name so long as the `Arg` matchers are distinct. There may be only one function for a given overload where all `Arg` values are `Arg.any_value`.',
  ),
)

export type FunctionMock = v.InferOutput<typeof FunctionMockSchema>

export const GetReleaseExecutableResponseSchema = v.pipe(
  v.partial(
    v.object({
      executable: v.pipe(
        v.string(),
        v.description('Executable view of the `Ruleset` referenced by the `Release`.'),
      ),
      executableVersion: v.pipe(
        v.picklist([
          'RELEASE_EXECUTABLE_VERSION_UNSPECIFIED',
          'FIREBASE_RULES_EXECUTABLE_V1',
          'FIREBASE_RULES_EXECUTABLE_V2',
        ]),
        v.description('The Rules runtime version of the executable.'),
      ),
      language: v.pipe(
        v.picklist(['LANGUAGE_UNSPECIFIED', 'FIREBASE_RULES', 'EVENT_FLOW_TRIGGERS']),
        v.description('`Language` used to generate the executable bytes.'),
      ),
      rulesetName: v.pipe(
        v.string(),
        v.description('`Ruleset` name associated with the `Release` executable.'),
      ),
      syncTime: v.pipe(
        v.string(),
        v.description(
          'Optional, indicates the freshness of the result. The response is guaranteed to be the latest within an interval up to the sync_time (inclusive).',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Timestamp for the most recent `Release.update_time`.'),
      ),
    }),
  ),
  v.description('The response for FirebaseRulesService.GetReleaseExecutable'),
)

export type GetReleaseExecutableResponse = v.InferOutput<typeof GetReleaseExecutableResponseSchema>

export const IssueSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Short error description.')),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'DEPRECATION', 'WARNING', 'ERROR']),
        v.description('The severity of the issue.'),
      ),
      sourcePosition: v.pipe(
        SourcePositionSchema,
        v.description('Position of the issue in the `Source`.'),
      ),
    }),
  ),
  v.description('Issues include warnings, errors, and deprecation notices.'),
)

export type Issue = v.InferOutput<typeof IssueSchema>

export const ReleaseSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time the release was created.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Required. Format: `projects/{project_id}/releases/{release_id}`'),
      ),
      rulesetName: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the `Ruleset` referred to by this `Release`. The `Ruleset` must exist for the `Release` to be created.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time the release was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    '`Release` is a named reference to a `Ruleset`. Once a `Release` refers to a `Ruleset`, rules-enabled services will be able to enforce the `Ruleset`.',
  ),
)

export type Release = v.InferOutput<typeof ReleaseSchema>

export const ListReleasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
        ),
      ),
      releases: v.pipe(v.array(ReleaseSchema), v.description('List of `Release` instances.')),
    }),
  ),
  v.description('The response for FirebaseRulesService.ListReleases.'),
)

export type ListReleasesResponse = v.InferOutput<typeof ListReleasesResponseSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      services: v.pipe(
        v.array(v.string()),
        v.description(
          'Services that this ruleset has declarations for (e.g., "cloud.firestore"). There may be 0+ of these.',
        ),
      ),
    }),
  ),
  v.description('Metadata for a Ruleset.'),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      files: v.pipe(
        v.array(FileSchema),
        v.description('Required. `File` set constituting the `Source` bundle.'),
      ),
    }),
  ),
  v.description('`Source` is one or more `File` messages comprising a logical set of rules.'),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const RulesetSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time the `Ruleset` was created.'),
        v.metadata({ readOnly: true }),
      ),
      metadata: v.pipe(
        MetadataSchema,
        v.description('Output only. The metadata for this ruleset.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the `Ruleset`. The ruleset_id is auto generated by the service. Format: `projects/{project_id}/rulesets/{ruleset_id}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      source: v.pipe(SourceSchema, v.description('Required. `Source` for the `Ruleset`.')),
    }),
  ),
  v.description(
    '`Ruleset` is an immutable copy of `Source` with a globally unique identifier and a creation time.',
  ),
)

export type Ruleset = v.InferOutput<typeof RulesetSchema>

export const ListRulesetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
        ),
      ),
      rulesets: v.pipe(v.array(RulesetSchema), v.description('List of `Ruleset` instances.')),
    }),
  ),
  v.description('The response for FirebaseRulesService.ListRulesets.'),
)

export type ListRulesetsResponse = v.InferOutput<typeof ListRulesetsResponseSchema>

export const TestCaseSchema = v.pipe(
  v.partial(
    v.object({
      expectation: v.pipe(
        v.picklist(['EXPECTATION_UNSPECIFIED', 'ALLOW', 'DENY']),
        v.description('Test expectation.'),
      ),
      expressionReportLevel: v.pipe(
        v.picklist(['LEVEL_UNSPECIFIED', 'NONE', 'FULL', 'VISITED']),
        v.description('Specifies what should be included in the response.'),
      ),
      functionMocks: v.pipe(
        v.array(FunctionMockSchema),
        v.description(
          'Optional function mocks for service-defined functions. If not set, any service defined function is expected to return an error, which may or may not influence the test outcome.',
        ),
      ),
      pathEncoding: v.pipe(
        v.picklist(['ENCODING_UNSPECIFIED', 'URL_ENCODED', 'PLAIN']),
        v.description('Specifies whether paths (such as request.path) are encoded and how.'),
      ),
      request: v.pipe(
        v.any(),
        v.description(
          'Request context. The exact format of the request context is service-dependent. See the appropriate service documentation for information about the supported fields and types on the request. Minimally, all services support the following fields and types: Request field | Type ---------------|----------------- auth.uid | `string` auth.token | `map` headers | `map` method | `string` params | `map` path | `string` time | `google.protobuf.Timestamp` If the request value is not well-formed for the service, the request will be rejected as an invalid argument.',
        ),
      ),
      resource: v.pipe(
        v.any(),
        v.description(
          'Optional resource value as it appears in persistent storage before the request is fulfilled. The resource type depends on the `request.path` value.',
        ),
      ),
    }),
  ),
  v.description(
    '`TestCase` messages provide the request context and an expectation as to whether the given context will be allowed or denied. Test cases may specify the `request`, `resource`, and `function_mocks` to mock a function call to a service-provided function. The `request` object represents context present at request-time. The `resource` is the value of the target resource as it appears in persistent storage before the request is executed.',
  ),
)

export type TestCase = v.InferOutput<typeof TestCaseSchema>

export const VisitedExpressionSchema = v.pipe(
  v.partial(
    v.object({
      sourcePosition: v.pipe(
        SourcePositionSchema,
        v.description('Position in the `Source` or `Ruleset` where an expression was visited.'),
      ),
      value: v.pipe(
        v.any(),
        v.description('The evaluated value for the visited expression, e.g. true/false'),
      ),
    }),
  ),
  v.description('Store the position and access outcome for an expression visited in rules.'),
)

export type VisitedExpression = v.InferOutput<typeof VisitedExpressionSchema>

export const TestResultSchema = v.pipe(
  v.partial(
    v.object({
      debugMessages: v.pipe(
        v.array(v.string()),
        v.description(
          'Debug messages related to test execution issues encountered during evaluation. Debug messages may be related to too many or too few invocations of function mocks or to runtime errors that occur during evaluation. For example: ```Unable to read variable [name: "resource"]```',
        ),
      ),
      errorPosition: v.pipe(
        SourcePositionSchema,
        v.description(
          'Position in the `Source` or `Ruleset` where the principle runtime error occurs. Evaluation of an expression may result in an error. Rules are deny by default, so a `DENY` expectation when an error is generated is valid. When there is a `DENY` with an error, the `SourcePosition` is returned. E.g. `error_position { line: 19 column: 37 }`',
        ),
      ),
      expressionReports: v.pipe(
        v.array(ExpressionReportSchema),
        v.description(
          'The mapping from expression in the ruleset AST to the values they were evaluated to. Partially-nested to mirror AST structure. Note that this field is actually tracking expressions and not permission statements in contrast to the "visited_expressions" field above. Literal expressions are omitted.',
        ),
      ),
      functionCalls: v.pipe(
        v.array(FunctionCallSchema),
        v.description(
          'The set of function calls made to service-defined methods. Function calls are included in the order in which they are encountered during evaluation, are provided for both mocked and unmocked functions, and included on the response regardless of the test `state`.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'SUCCESS', 'FAILURE']),
        v.description('State of the test.'),
      ),
      visitedExpressions: v.pipe(
        v.array(VisitedExpressionSchema),
        v.description(
          'The set of visited permission expressions for a given test. This returns the positions and evaluation results of all visited permission expressions which were relevant to the test case, e.g. ``` match /path { allow read if: } ``` For a detailed report of the intermediate evaluation states, see the `expression_reports` field',
        ),
      ),
    }),
  ),
  v.description(
    'Test result message containing the state of the test as well as a description and source position for test failures.',
  ),
)

export type TestResult = v.InferOutput<typeof TestResultSchema>

export const TestSuiteSchema = v.pipe(
  v.partial(
    v.object({
      testCases: v.pipe(
        v.array(TestCaseSchema),
        v.description('Collection of test cases associated with the `TestSuite`.'),
      ),
    }),
  ),
  v.description(
    '`TestSuite` is a collection of `TestCase` instances that validate the logical correctness of a `Ruleset`. The `TestSuite` may be referenced in-line within a `TestRuleset` invocation or as part of a `Release` object as a pre-release check.',
  ),
)

export type TestSuite = v.InferOutput<typeof TestSuiteSchema>

export const TestRulesetRequestSchema = v.pipe(
  v.partial(
    v.object({
      source: v.pipe(
        SourceSchema,
        v.description(
          'Optional `Source` to be checked for correctness. This field must not be set when the resource name refers to a `Ruleset`.',
        ),
      ),
      testSuite: v.pipe(
        TestSuiteSchema,
        v.description(
          'The tests to execute against the `Source`. When `Source` is provided inline, the test cases will only be run if the `Source` is syntactically and semantically valid. Inline `TestSuite` to run.',
        ),
      ),
    }),
  ),
  v.description('The request for FirebaseRulesService.TestRuleset.'),
)

export type TestRulesetRequest = v.InferOutput<typeof TestRulesetRequestSchema>

export const TestRulesetResponseSchema = v.pipe(
  v.partial(
    v.object({
      issues: v.pipe(
        v.array(IssueSchema),
        v.description(
          'Syntactic and semantic `Source` issues of varying severity. Issues of `ERROR` severity will prevent tests from executing.',
        ),
      ),
      testResults: v.pipe(
        v.array(TestResultSchema),
        v.description(
          'The set of test results given the test cases in the `TestSuite`. The results will appear in the same order as the test cases appear in the `TestSuite`.',
        ),
      ),
    }),
  ),
  v.description('The response for FirebaseRulesService.TestRuleset.'),
)

export type TestRulesetResponse = v.InferOutput<typeof TestRulesetResponseSchema>

export const UpdateReleaseRequestSchema = v.pipe(
  v.partial(
    v.object({
      release: v.pipe(ReleaseSchema, v.description('Required. `Release` to update.')),
      updateMask: v.pipe(v.string(), v.description('Specifies which fields to update.')),
    }),
  ),
  v.description('The request for FirebaseRulesService.UpdateRelease.'),
)

export type UpdateReleaseRequest = v.InferOutput<typeof UpdateReleaseRequestSchema>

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

export const getV1NameHandler = defineHandler({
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
  response: RulesetSchema,
})

export const deleteV1NameHandler = defineHandler({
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
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
  json: UpdateReleaseRequestSchema,
  response: ReleaseSchema,
})

export const getV1NameReleasesHandler = defineHandler({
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
  response: ListReleasesResponseSchema,
})

export const postV1NameReleasesHandler = defineHandler({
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
  json: ReleaseSchema,
  response: ReleaseSchema,
})

export const getV1NameRulesetsHandler = defineHandler({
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
  response: ListRulesetsResponseSchema,
})

export const postV1NameRulesetsHandler = defineHandler({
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
  json: RulesetSchema,
  response: RulesetSchema,
})

export const getV1NameGetExecutableHandler = defineHandler({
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
      executableVersion: v.picklist([
        'RELEASE_EXECUTABLE_VERSION_UNSPECIFIED',
        'FIREBASE_RULES_EXECUTABLE_V1',
        'FIREBASE_RULES_EXECUTABLE_V2',
      ]),
    }),
  ),
  response: GetReleaseExecutableResponseSchema,
})

export const postV1NameTestHandler = defineHandler({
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
  json: TestRulesetRequestSchema,
  response: TestRulesetResponseSchema,
})
