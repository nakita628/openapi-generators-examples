import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const ArgSchema = type({
  'anyValue?': EmptySchema.describe('Argument matches any value provided.'),
  'exactValue?': type('unknown').describe('Argument exactly matches value provided.'),
}).describe('Arg matchers for the mock function.')

export type Arg = typeof ArgSchema.infer

export const SourcePositionSchema = type({
  'column?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'First column on the source line associated with the source fragment.',
  ),
  'currentOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Start position relative to the beginning of the file.',
  ),
  'endOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'End position relative to the beginning of the file.',
  ),
  'fileName?': type('string').describe('Name of the `File`.'),
  'line?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Line number of the source fragment. 1-based.',
  ),
}).describe(
  'Position in the `Source` content including its line, column number, and an index of the `File` in the `Source` message. Used for debug purposes.',
)

export type SourcePosition = typeof SourcePositionSchema.infer

export const ValueCountSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The amount of times that expression returned.',
  ),
  'value?': type('unknown').describe('The return value of the expression'),
}).describe('Tuple for how many times an Expression was evaluated to a particular ExpressionValue.')

export type ValueCount = typeof ValueCountSchema.infer

export const ExpressionReportSchema = scope({
  SourcePositionSchema: SourcePositionSchema,
  ValueCountSchema: ValueCountSchema,
  ExpressionReportSchema: [
    {
      'children?': ['ExpressionReportSchema[]', '@', 'Subexpressions'],
      'sourcePosition?': [
        'SourcePositionSchema',
        '@',
        'Position of expression in original rules source.',
      ],
      'values?': [
        'ValueCountSchema[]',
        '@',
        'Values that this expression evaluated to when encountered.',
      ],
    },
    '@',
    'Describes where in a file an expression is found and what it was evaluated to over the course of its use.',
  ],
}).export().ExpressionReportSchema

export type ExpressionReport = typeof ExpressionReportSchema.infer

export const FileSchema = type({
  'content?': type('string').describe('Required. Textual Content.'),
  'fingerprint?': type('string').describe(
    'Fingerprint (e.g. github sha) associated with the `File`.',
  ),
  'name?': type('string').describe('Required. File name.'),
}).describe('`File` containing source content.')

export type File = typeof FileSchema.infer

export const FunctionCallSchema = type({
  'args?': type('unknown[]').describe('The arguments that were provided to the function.'),
  'function?': type('string').describe('Name of the function invoked.'),
}).describe('Represents a service-defined function call that was invoked during test execution.')

export type FunctionCall = typeof FunctionCallSchema.infer

export const ResultSchema = type({
  'undefined?': EmptySchema.describe(
    'The result is undefined, meaning the result could not be computed.',
  ),
  'value?': type('unknown').describe(
    'The result is an actual value. The type of the value must match that of the type declared by the service.',
  ),
}).describe('Possible result values from the function mock invocation.')

export type Result = typeof ResultSchema.infer

export const FunctionMockSchema = type({
  'args?': type(ArgSchema)
    .array()
    .describe(
      'The list of `Arg` values to match. The order in which the arguments are provided is the order in which they must appear in the function invocation.',
    ),
  'function?': type('string').describe(
    'The name of the function. The function name must match one provided by a service declaration.',
  ),
  'result?': ResultSchema.describe('The mock result of the function call.'),
}).describe(
  'Mock function definition. Mocks must refer to a function declared by the target service. The type of the function args and result will be inferred at test time. If either the arg or result values are not compatible with function type declaration, the request will be considered invalid. More than one `FunctionMock` may be provided for a given function name so long as the `Arg` matchers are distinct. There may be only one function for a given overload where all `Arg` values are `Arg.any_value`.',
)

export type FunctionMock = typeof FunctionMockSchema.infer

export const GetReleaseExecutableResponseSchema = type({
  'executable?': type('string').describe(
    'Executable view of the `Ruleset` referenced by the `Release`.',
  ),
  'executableVersion?': type(
    "'RELEASE_EXECUTABLE_VERSION_UNSPECIFIED' | 'FIREBASE_RULES_EXECUTABLE_V1' | 'FIREBASE_RULES_EXECUTABLE_V2'",
  ).describe('The Rules runtime version of the executable.'),
  'language?': type("'LANGUAGE_UNSPECIFIED' | 'FIREBASE_RULES' | 'EVENT_FLOW_TRIGGERS'").describe(
    '`Language` used to generate the executable bytes.',
  ),
  'rulesetName?': type('string').describe(
    '`Ruleset` name associated with the `Release` executable.',
  ),
  'syncTime?': type('string').describe(
    'Optional, indicates the freshness of the result. The response is guaranteed to be the latest within an interval up to the sync_time (inclusive).',
  ),
  'updateTime?': type('string').describe('Timestamp for the most recent `Release.update_time`.'),
}).describe('The response for FirebaseRulesService.GetReleaseExecutable')

export type GetReleaseExecutableResponse = typeof GetReleaseExecutableResponseSchema.infer

export const IssueSchema = type({
  'description?': type('string').describe('Short error description.'),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'DEPRECATION' | 'WARNING' | 'ERROR'").describe(
    'The severity of the issue.',
  ),
  'sourcePosition?': SourcePositionSchema.describe('Position of the issue in the `Source`.'),
}).describe('Issues include warnings, errors, and deprecation notices.')

export type Issue = typeof IssueSchema.infer

export const ReleaseSchema = type({
  'createTime?': type('string').describe('Output only. Time the release was created.'),
  'name?': type('string').describe(
    'Required. Format: `projects/{project_id}/releases/{release_id}`',
  ),
  'rulesetName?': type('string').describe(
    'Required. Name of the `Ruleset` referred to by this `Release`. The `Ruleset` must exist for the `Release` to be created.',
  ),
  'updateTime?': type('string').describe('Output only. Time the release was updated.'),
}).describe(
  '`Release` is a named reference to a `Ruleset`. Once a `Release` refers to a `Ruleset`, rules-enabled services will be able to enforce the `Ruleset`.',
)

export type Release = typeof ReleaseSchema.infer

export const ListReleasesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
  ),
  'releases?': type(ReleaseSchema).array().describe('List of `Release` instances.'),
}).describe('The response for FirebaseRulesService.ListReleases.')

export type ListReleasesResponse = typeof ListReleasesResponseSchema.infer

export const MetadataSchema = type({
  'services?': type('string[]').describe(
    'Services that this ruleset has declarations for (e.g., "cloud.firestore"). There may be 0+ of these.',
  ),
}).describe('Metadata for a Ruleset.')

export type Metadata = typeof MetadataSchema.infer

export const SourceSchema = type({
  'files?': type(FileSchema)
    .array()
    .describe('Required. `File` set constituting the `Source` bundle.'),
}).describe('`Source` is one or more `File` messages comprising a logical set of rules.')

export type Source = typeof SourceSchema.infer

export const RulesetSchema = type({
  'createTime?': type('string').describe('Output only. Time the `Ruleset` was created.'),
  'metadata?': MetadataSchema.describe('Output only. The metadata for this ruleset.'),
  'name?': type('string').describe(
    'Output only. Name of the `Ruleset`. The ruleset_id is auto generated by the service. Format: `projects/{project_id}/rulesets/{ruleset_id}`',
  ),
  'source?': SourceSchema.describe('Required. `Source` for the `Ruleset`.'),
}).describe(
  '`Ruleset` is an immutable copy of `Source` with a globally unique identifier and a creation time.',
)

export type Ruleset = typeof RulesetSchema.infer

export const ListRulesetsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
  ),
  'rulesets?': type(RulesetSchema).array().describe('List of `Ruleset` instances.'),
}).describe('The response for FirebaseRulesService.ListRulesets.')

export type ListRulesetsResponse = typeof ListRulesetsResponseSchema.infer

export const TestCaseSchema = type({
  'expectation?': type("'EXPECTATION_UNSPECIFIED' | 'ALLOW' | 'DENY'").describe(
    'Test expectation.',
  ),
  'expressionReportLevel?': type("'LEVEL_UNSPECIFIED' | 'NONE' | 'FULL' | 'VISITED'").describe(
    'Specifies what should be included in the response.',
  ),
  'functionMocks?': type(FunctionMockSchema)
    .array()
    .describe(
      'Optional function mocks for service-defined functions. If not set, any service defined function is expected to return an error, which may or may not influence the test outcome.',
    ),
  'pathEncoding?': type("'ENCODING_UNSPECIFIED' | 'URL_ENCODED' | 'PLAIN'").describe(
    'Specifies whether paths (such as request.path) are encoded and how.',
  ),
  'request?': type('unknown').describe(
    'Request context. The exact format of the request context is service-dependent. See the appropriate service documentation for information about the supported fields and types on the request. Minimally, all services support the following fields and types: Request field | Type ---------------|----------------- auth.uid | `string` auth.token | `map` headers | `map` method | `string` params | `map` path | `string` time | `google.protobuf.Timestamp` If the request value is not well-formed for the service, the request will be rejected as an invalid argument.',
  ),
  'resource?': type('unknown').describe(
    'Optional resource value as it appears in persistent storage before the request is fulfilled. The resource type depends on the `request.path` value.',
  ),
}).describe(
  '`TestCase` messages provide the request context and an expectation as to whether the given context will be allowed or denied. Test cases may specify the `request`, `resource`, and `function_mocks` to mock a function call to a service-provided function. The `request` object represents context present at request-time. The `resource` is the value of the target resource as it appears in persistent storage before the request is executed.',
)

export type TestCase = typeof TestCaseSchema.infer

export const VisitedExpressionSchema = type({
  'sourcePosition?': SourcePositionSchema.describe(
    'Position in the `Source` or `Ruleset` where an expression was visited.',
  ),
  'value?': type('unknown').describe(
    'The evaluated value for the visited expression, e.g. true/false',
  ),
}).describe('Store the position and access outcome for an expression visited in rules.')

export type VisitedExpression = typeof VisitedExpressionSchema.infer

export const TestResultSchema = type({
  'debugMessages?': type('string[]').describe(
    'Debug messages related to test execution issues encountered during evaluation. Debug messages may be related to too many or too few invocations of function mocks or to runtime errors that occur during evaluation. For example: ```Unable to read variable [name: "resource"]```',
  ),
  'errorPosition?': SourcePositionSchema.describe(
    'Position in the `Source` or `Ruleset` where the principle runtime error occurs. Evaluation of an expression may result in an error. Rules are deny by default, so a `DENY` expectation when an error is generated is valid. When there is a `DENY` with an error, the `SourcePosition` is returned. E.g. `error_position { line: 19 column: 37 }`',
  ),
  'expressionReports?': type(ExpressionReportSchema)
    .array()
    .describe(
      'The mapping from expression in the ruleset AST to the values they were evaluated to. Partially-nested to mirror AST structure. Note that this field is actually tracking expressions and not permission statements in contrast to the "visited_expressions" field above. Literal expressions are omitted.',
    ),
  'functionCalls?': type(FunctionCallSchema)
    .array()
    .describe(
      'The set of function calls made to service-defined methods. Function calls are included in the order in which they are encountered during evaluation, are provided for both mocked and unmocked functions, and included on the response regardless of the test `state`.',
    ),
  'state?': type("'STATE_UNSPECIFIED' | 'SUCCESS' | 'FAILURE'").describe('State of the test.'),
  'visitedExpressions?': type(VisitedExpressionSchema)
    .array()
    .describe(
      'The set of visited permission expressions for a given test. This returns the positions and evaluation results of all visited permission expressions which were relevant to the test case, e.g. ``` match /path { allow read if: } ``` For a detailed report of the intermediate evaluation states, see the `expression_reports` field',
    ),
}).describe(
  'Test result message containing the state of the test as well as a description and source position for test failures.',
)

export type TestResult = typeof TestResultSchema.infer

export const TestSuiteSchema = type({
  'testCases?': type(TestCaseSchema)
    .array()
    .describe('Collection of test cases associated with the `TestSuite`.'),
}).describe(
  '`TestSuite` is a collection of `TestCase` instances that validate the logical correctness of a `Ruleset`. The `TestSuite` may be referenced in-line within a `TestRuleset` invocation or as part of a `Release` object as a pre-release check.',
)

export type TestSuite = typeof TestSuiteSchema.infer

export const TestRulesetRequestSchema = type({
  'source?': SourceSchema.describe(
    'Optional `Source` to be checked for correctness. This field must not be set when the resource name refers to a `Ruleset`.',
  ),
  'testSuite?': TestSuiteSchema.describe(
    'The tests to execute against the `Source`. When `Source` is provided inline, the test cases will only be run if the `Source` is syntactically and semantically valid. Inline `TestSuite` to run.',
  ),
}).describe('The request for FirebaseRulesService.TestRuleset.')

export type TestRulesetRequest = typeof TestRulesetRequestSchema.infer

export const TestRulesetResponseSchema = type({
  'issues?': type(IssueSchema)
    .array()
    .describe(
      'Syntactic and semantic `Source` issues of varying severity. Issues of `ERROR` severity will prevent tests from executing.',
    ),
  'testResults?': type(TestResultSchema)
    .array()
    .describe(
      'The set of test results given the test cases in the `TestSuite`. The results will appear in the same order as the test cases appear in the `TestSuite`.',
    ),
}).describe('The response for FirebaseRulesService.TestRuleset.')

export type TestRulesetResponse = typeof TestRulesetResponseSchema.infer

export const UpdateReleaseRequestSchema = type({
  'release?': ReleaseSchema.describe('Required. `Release` to update.'),
  'updateMask?': type('string').describe('Specifies which fields to update.'),
}).describe('The request for FirebaseRulesService.UpdateRelease.')

export type UpdateReleaseRequest = typeof UpdateReleaseRequestSchema.infer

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
  response: { '~standard': RulesetSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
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
  json: { '~standard': UpdateReleaseRequestSchema['~standard'] },
  response: { '~standard': ReleaseSchema['~standard'] },
})

export const getV1NameReleasesHandler = defineHandler({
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
  response: { '~standard': ListReleasesResponseSchema['~standard'] },
})

export const postV1NameReleasesHandler = defineHandler({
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
  json: { '~standard': ReleaseSchema['~standard'] },
  response: { '~standard': ReleaseSchema['~standard'] },
})

export const getV1NameRulesetsHandler = defineHandler({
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
  response: { '~standard': ListRulesetsResponseSchema['~standard'] },
})

export const postV1NameRulesetsHandler = defineHandler({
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
  json: { '~standard': RulesetSchema['~standard'] },
  response: { '~standard': RulesetSchema['~standard'] },
})

export const getV1NameGetExecutableHandler = defineHandler({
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
      'executableVersion?':
        "'RELEASE_EXECUTABLE_VERSION_UNSPECIFIED' | 'FIREBASE_RULES_EXECUTABLE_V1' | 'FIREBASE_RULES_EXECUTABLE_V2'",
    })['~standard'],
  },
  response: { '~standard': GetReleaseExecutableResponseSchema['~standard'] },
})

export const postV1NameTestHandler = defineHandler({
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
  json: { '~standard': TestRulesetRequestSchema['~standard'] },
  response: { '~standard': TestRulesetResponseSchema['~standard'] },
})
