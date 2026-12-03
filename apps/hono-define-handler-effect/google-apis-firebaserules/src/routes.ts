import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ArgSchema = Schema.Struct({
  anyValue: Schema.optionalKey(
    EmptySchema.annotate({ description: 'Argument matches any value provided.' }),
  ),
  exactValue: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Argument exactly matches value provided.' }),
  ),
}).annotate({ description: 'Arg matchers for the mock function.' })

export type Arg = Schema.Schema.Type<typeof ArgSchema>

export const SourcePositionSchema = Schema.Struct({
  column: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'First column on the source line associated with the source fragment.',
    }),
  ),
  currentOffset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Start position relative to the beginning of the file.',
    }),
  ),
  endOffset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'End position relative to the beginning of the file.',
    }),
  ),
  fileName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the `File`.' })),
  line: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Line number of the source fragment. 1-based.',
    }),
  ),
}).annotate({
  description:
    'Position in the `Source` content including its line, column number, and an index of the `File` in the `Source` message. Used for debug purposes.',
})

export type SourcePosition = Schema.Schema.Type<typeof SourcePositionSchema>

export const ValueCountSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The amount of times that expression returned.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The return value of the expression' }),
  ),
}).annotate({
  description:
    'Tuple for how many times an Expression was evaluated to a particular ExpressionValue.',
})

export type ValueCount = Schema.Schema.Type<typeof ValueCountSchema>

type ExpressionReportType = {
  children?: readonly ExpressionReportType[]
  sourcePosition?: Schema.Schema.Type<typeof SourcePositionSchema>
  values?: readonly Schema.Schema.Type<typeof ValueCountSchema>[]
}

export const ExpressionReportSchema: Schema.Codec<ExpressionReportType, unknown> = Schema.Struct({
  children: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ExpressionReportSchema)).annotate({
      description: 'Subexpressions',
    }),
  ),
  sourcePosition: Schema.optionalKey(
    SourcePositionSchema.annotate({
      description: 'Position of expression in original rules source.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(ValueCountSchema).annotate({
      description: 'Values that this expression evaluated to when encountered.',
    }),
  ),
}).annotate({
  description:
    'Describes where in a file an expression is found and what it was evaluated to over the course of its use.',
})

export type ExpressionReport = Schema.Schema.Type<typeof ExpressionReportSchema>

export const FileSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Textual Content.' }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fingerprint (e.g. github sha) associated with the `File`.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Required. File name.' })),
}).annotate({ description: '`File` containing source content.' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const FunctionCallSchema = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'The arguments that were provided to the function.',
    }),
  ),
  function: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the function invoked.' }),
  ),
}).annotate({
  description: 'Represents a service-defined function call that was invoked during test execution.',
})

export type FunctionCall = Schema.Schema.Type<typeof FunctionCallSchema>

export const ResultSchema = Schema.Struct({
  undefined: Schema.optionalKey(
    EmptySchema.annotate({
      description: 'The result is undefined, meaning the result could not be computed.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The result is an actual value. The type of the value must match that of the type declared by the service.',
    }),
  ),
}).annotate({ description: 'Possible result values from the function mock invocation.' })

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const FunctionMockSchema = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Array(ArgSchema).annotate({
      description:
        'The list of `Arg` values to match. The order in which the arguments are provided is the order in which they must appear in the function invocation.',
    }),
  ),
  function: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the function. The function name must match one provided by a service declaration.',
    }),
  ),
  result: Schema.optionalKey(
    ResultSchema.annotate({ description: 'The mock result of the function call.' }),
  ),
}).annotate({
  description:
    'Mock function definition. Mocks must refer to a function declared by the target service. The type of the function args and result will be inferred at test time. If either the arg or result values are not compatible with function type declaration, the request will be considered invalid. More than one `FunctionMock` may be provided for a given function name so long as the `Arg` matchers are distinct. There may be only one function for a given overload where all `Arg` values are `Arg.any_value`.',
})

export type FunctionMock = Schema.Schema.Type<typeof FunctionMockSchema>

export const GetReleaseExecutableResponseSchema = Schema.Struct({
  executable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Executable view of the `Ruleset` referenced by the `Release`.',
    }),
  ),
  executableVersion: Schema.optionalKey(
    Schema.Literals([
      'RELEASE_EXECUTABLE_VERSION_UNSPECIFIED',
      'FIREBASE_RULES_EXECUTABLE_V1',
      'FIREBASE_RULES_EXECUTABLE_V2',
    ]).annotate({ description: 'The Rules runtime version of the executable.' }),
  ),
  language: Schema.optionalKey(
    Schema.Literals(['LANGUAGE_UNSPECIFIED', 'FIREBASE_RULES', 'EVENT_FLOW_TRIGGERS']).annotate({
      description: '`Language` used to generate the executable bytes.',
    }),
  ),
  rulesetName: Schema.optionalKey(
    Schema.String.annotate({
      description: '`Ruleset` name associated with the `Release` executable.',
    }),
  ),
  syncTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional, indicates the freshness of the result. The response is guaranteed to be the latest within an interval up to the sync_time (inclusive).',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp for the most recent `Release.update_time`.' }),
  ),
}).annotate({ description: 'The response for FirebaseRulesService.GetReleaseExecutable' })

export type GetReleaseExecutableResponse = Schema.Schema.Type<
  typeof GetReleaseExecutableResponseSchema
>

export const IssueSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short error description.' }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'DEPRECATION', 'WARNING', 'ERROR']).annotate({
      description: 'The severity of the issue.',
    }),
  ),
  sourcePosition: Schema.optionalKey(
    SourcePositionSchema.annotate({ description: 'Position of the issue in the `Source`.' }),
  ),
}).annotate({ description: 'Issues include warnings, errors, and deprecation notices.' })

export type Issue = Schema.Schema.Type<typeof IssueSchema>

export const ReleaseSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the release was created.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Format: `projects/{project_id}/releases/{release_id}`',
    }),
  ),
  rulesetName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the `Ruleset` referred to by this `Release`. The `Ruleset` must exist for the `Release` to be created.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the release was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    '`Release` is a named reference to a `Ruleset`. Once a `Release` refers to a `Ruleset`, rules-enabled services will be able to enforce the `Ruleset`.',
})

export type Release = Schema.Schema.Type<typeof ReleaseSchema>

export const ListReleasesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
    }),
  ),
  releases: Schema.optionalKey(
    Schema.Array(ReleaseSchema).annotate({ description: 'List of `Release` instances.' }),
  ),
}).annotate({ description: 'The response for FirebaseRulesService.ListReleases.' })

export type ListReleasesResponse = Schema.Schema.Type<typeof ListReleasesResponseSchema>

export const MetadataSchema = Schema.Struct({
  services: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Services that this ruleset has declarations for (e.g., "cloud.firestore"). There may be 0+ of these.',
    }),
  ),
}).annotate({ description: 'Metadata for a Ruleset.' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const SourceSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(FileSchema).annotate({
      description: 'Required. `File` set constituting the `Source` bundle.',
    }),
  ),
}).annotate({
  description: '`Source` is one or more `File` messages comprising a logical set of rules.',
})

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const RulesetSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the `Ruleset` was created.',
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'Output only. The metadata for this ruleset.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Name of the `Ruleset`. The ruleset_id is auto generated by the service. Format: `projects/{project_id}/rulesets/{ruleset_id}`',
      readOnly: true,
    }),
  ),
  source: Schema.optionalKey(
    SourceSchema.annotate({ description: 'Required. `Source` for the `Ruleset`.' }),
  ),
}).annotate({
  description:
    '`Ruleset` is an immutable copy of `Source` with a globally unique identifier and a creation time.',
})

export type Ruleset = Schema.Schema.Type<typeof RulesetSchema>

export const ListRulesetsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
    }),
  ),
  rulesets: Schema.optionalKey(
    Schema.Array(RulesetSchema).annotate({ description: 'List of `Ruleset` instances.' }),
  ),
}).annotate({ description: 'The response for FirebaseRulesService.ListRulesets.' })

export type ListRulesetsResponse = Schema.Schema.Type<typeof ListRulesetsResponseSchema>

export const TestCaseSchema = Schema.Struct({
  expectation: Schema.optionalKey(
    Schema.Literals(['EXPECTATION_UNSPECIFIED', 'ALLOW', 'DENY']).annotate({
      description: 'Test expectation.',
    }),
  ),
  expressionReportLevel: Schema.optionalKey(
    Schema.Literals(['LEVEL_UNSPECIFIED', 'NONE', 'FULL', 'VISITED']).annotate({
      description: 'Specifies what should be included in the response.',
    }),
  ),
  functionMocks: Schema.optionalKey(
    Schema.Array(FunctionMockSchema).annotate({
      description:
        'Optional function mocks for service-defined functions. If not set, any service defined function is expected to return an error, which may or may not influence the test outcome.',
    }),
  ),
  pathEncoding: Schema.optionalKey(
    Schema.Literals(['ENCODING_UNSPECIFIED', 'URL_ENCODED', 'PLAIN']).annotate({
      description: 'Specifies whether paths (such as request.path) are encoded and how.',
    }),
  ),
  request: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Request context. The exact format of the request context is service-dependent. See the appropriate service documentation for information about the supported fields and types on the request. Minimally, all services support the following fields and types: Request field | Type ---------------|----------------- auth.uid | `string` auth.token | `map` headers | `map` method | `string` params | `map` path | `string` time | `google.protobuf.Timestamp` If the request value is not well-formed for the service, the request will be rejected as an invalid argument.',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Optional resource value as it appears in persistent storage before the request is fulfilled. The resource type depends on the `request.path` value.',
    }),
  ),
}).annotate({
  description:
    '`TestCase` messages provide the request context and an expectation as to whether the given context will be allowed or denied. Test cases may specify the `request`, `resource`, and `function_mocks` to mock a function call to a service-provided function. The `request` object represents context present at request-time. The `resource` is the value of the target resource as it appears in persistent storage before the request is executed.',
})

export type TestCase = Schema.Schema.Type<typeof TestCaseSchema>

export const VisitedExpressionSchema = Schema.Struct({
  sourcePosition: Schema.optionalKey(
    SourcePositionSchema.annotate({
      description: 'Position in the `Source` or `Ruleset` where an expression was visited.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The evaluated value for the visited expression, e.g. true/false',
    }),
  ),
}).annotate({
  description: 'Store the position and access outcome for an expression visited in rules.',
})

export type VisitedExpression = Schema.Schema.Type<typeof VisitedExpressionSchema>

export const TestResultSchema = Schema.Struct({
  debugMessages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Debug messages related to test execution issues encountered during evaluation. Debug messages may be related to too many or too few invocations of function mocks or to runtime errors that occur during evaluation. For example: ```Unable to read variable [name: "resource"]```',
    }),
  ),
  errorPosition: Schema.optionalKey(
    SourcePositionSchema.annotate({
      description:
        'Position in the `Source` or `Ruleset` where the principle runtime error occurs. Evaluation of an expression may result in an error. Rules are deny by default, so a `DENY` expectation when an error is generated is valid. When there is a `DENY` with an error, the `SourcePosition` is returned. E.g. `error_position { line: 19 column: 37 }`',
    }),
  ),
  expressionReports: Schema.optionalKey(
    Schema.Array(ExpressionReportSchema).annotate({
      description:
        'The mapping from expression in the ruleset AST to the values they were evaluated to. Partially-nested to mirror AST structure. Note that this field is actually tracking expressions and not permission statements in contrast to the "visited_expressions" field above. Literal expressions are omitted.',
    }),
  ),
  functionCalls: Schema.optionalKey(
    Schema.Array(FunctionCallSchema).annotate({
      description:
        'The set of function calls made to service-defined methods. Function calls are included in the order in which they are encountered during evaluation, are provided for both mocked and unmocked functions, and included on the response regardless of the test `state`.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'SUCCESS', 'FAILURE']).annotate({
      description: 'State of the test.',
    }),
  ),
  visitedExpressions: Schema.optionalKey(
    Schema.Array(VisitedExpressionSchema).annotate({
      description:
        'The set of visited permission expressions for a given test. This returns the positions and evaluation results of all visited permission expressions which were relevant to the test case, e.g. ``` match /path { allow read if: } ``` For a detailed report of the intermediate evaluation states, see the `expression_reports` field',
    }),
  ),
}).annotate({
  description:
    'Test result message containing the state of the test as well as a description and source position for test failures.',
})

export type TestResult = Schema.Schema.Type<typeof TestResultSchema>

export const TestSuiteSchema = Schema.Struct({
  testCases: Schema.optionalKey(
    Schema.Array(TestCaseSchema).annotate({
      description: 'Collection of test cases associated with the `TestSuite`.',
    }),
  ),
}).annotate({
  description:
    '`TestSuite` is a collection of `TestCase` instances that validate the logical correctness of a `Ruleset`. The `TestSuite` may be referenced in-line within a `TestRuleset` invocation or as part of a `Release` object as a pre-release check.',
})

export type TestSuite = Schema.Schema.Type<typeof TestSuiteSchema>

export const TestRulesetRequestSchema = Schema.Struct({
  source: Schema.optionalKey(
    SourceSchema.annotate({
      description:
        'Optional `Source` to be checked for correctness. This field must not be set when the resource name refers to a `Ruleset`.',
    }),
  ),
  testSuite: Schema.optionalKey(
    TestSuiteSchema.annotate({
      description:
        'The tests to execute against the `Source`. When `Source` is provided inline, the test cases will only be run if the `Source` is syntactically and semantically valid. Inline `TestSuite` to run.',
    }),
  ),
}).annotate({ description: 'The request for FirebaseRulesService.TestRuleset.' })

export type TestRulesetRequest = Schema.Schema.Type<typeof TestRulesetRequestSchema>

export const TestRulesetResponseSchema = Schema.Struct({
  issues: Schema.optionalKey(
    Schema.Array(IssueSchema).annotate({
      description:
        'Syntactic and semantic `Source` issues of varying severity. Issues of `ERROR` severity will prevent tests from executing.',
    }),
  ),
  testResults: Schema.optionalKey(
    Schema.Array(TestResultSchema).annotate({
      description:
        'The set of test results given the test cases in the `TestSuite`. The results will appear in the same order as the test cases appear in the `TestSuite`.',
    }),
  ),
}).annotate({ description: 'The response for FirebaseRulesService.TestRuleset.' })

export type TestRulesetResponse = Schema.Schema.Type<typeof TestRulesetResponseSchema>

export const UpdateReleaseRequestSchema = Schema.Struct({
  release: Schema.optionalKey(
    ReleaseSchema.annotate({ description: 'Required. `Release` to update.' }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies which fields to update.' }),
  ),
}).annotate({ description: 'The request for FirebaseRulesService.UpdateRelease.' })

export type UpdateReleaseRequest = Schema.Schema.Type<typeof UpdateReleaseRequestSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RulesetSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateReleaseRequestSchema),
  response: Schema.toStandardSchemaV1(ReleaseSchema),
})

export const getV1NameReleasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListReleasesResponseSchema),
})

export const postV1NameReleasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReleaseSchema),
  response: Schema.toStandardSchemaV1(ReleaseSchema),
})

export const getV1NameRulesetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRulesetsResponseSchema),
})

export const postV1NameRulesetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RulesetSchema),
  response: Schema.toStandardSchemaV1(RulesetSchema),
})

export const getV1NameGetExecutableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      executableVersion: Schema.optionalKey(
        Schema.Literals([
          'RELEASE_EXECUTABLE_VERSION_UNSPECIFIED',
          'FIREBASE_RULES_EXECUTABLE_V1',
          'FIREBASE_RULES_EXECUTABLE_V2',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetReleaseExecutableResponseSchema),
})

export const postV1NameTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TestRulesetRequestSchema),
  response: Schema.toStandardSchemaV1(TestRulesetResponseSchema),
})
