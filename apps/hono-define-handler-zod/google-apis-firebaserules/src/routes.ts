import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const ArgSchema = z
  .object({
    anyValue: EmptySchema.meta({
      description: 'Argument matches any value provided.',
    }).exactOptional(),
    exactValue: z
      .any()
      .meta({ description: 'Argument exactly matches value provided.' })
      .exactOptional(),
  })
  .meta({ description: 'Arg matchers for the mock function.' })

export type Arg = z.infer<typeof ArgSchema>

export const SourcePositionSchema = z
  .object({
    column: z
      .int32()
      .meta({ description: 'First column on the source line associated with the source fragment.' })
      .exactOptional(),
    currentOffset: z
      .int32()
      .meta({ description: 'Start position relative to the beginning of the file.' })
      .exactOptional(),
    endOffset: z
      .int32()
      .meta({ description: 'End position relative to the beginning of the file.' })
      .exactOptional(),
    fileName: z.string().meta({ description: 'Name of the `File`.' }).exactOptional(),
    line: z
      .int32()
      .meta({ description: 'Line number of the source fragment. 1-based.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Position in the `Source` content including its line, column number, and an index of the `File` in the `Source` message. Used for debug purposes.',
  })

export type SourcePosition = z.infer<typeof SourcePositionSchema>

export const ValueCountSchema = z
  .object({
    count: z
      .int32()
      .meta({ description: 'The amount of times that expression returned.' })
      .exactOptional(),
    value: z.any().meta({ description: 'The return value of the expression' }).exactOptional(),
  })
  .meta({
    description:
      'Tuple for how many times an Expression was evaluated to a particular ExpressionValue.',
  })

export type ValueCount = z.infer<typeof ValueCountSchema>

type ExpressionReportType = {
  children?: ExpressionReportType[]
  sourcePosition?: z.infer<typeof SourcePositionSchema>
  values?: z.infer<typeof ValueCountSchema>[]
}

export const ExpressionReportSchema: z.ZodType<ExpressionReportType> = z
  .object({
    children: z
      .array(z.lazy(() => ExpressionReportSchema))
      .meta({ description: 'Subexpressions' })
      .exactOptional(),
    sourcePosition: SourcePositionSchema.meta({
      description: 'Position of expression in original rules source.',
    }).exactOptional(),
    values: z
      .array(ValueCountSchema)
      .meta({ description: 'Values that this expression evaluated to when encountered.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes where in a file an expression is found and what it was evaluated to over the course of its use.',
  })

export type ExpressionReport = z.infer<typeof ExpressionReportSchema>

export const FileSchema = z
  .object({
    content: z.string().meta({ description: 'Required. Textual Content.' }).exactOptional(),
    fingerprint: z
      .string()
      .meta({ description: 'Fingerprint (e.g. github sha) associated with the `File`.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Required. File name.' }).exactOptional(),
  })
  .meta({ description: '`File` containing source content.' })

export type File = z.infer<typeof FileSchema>

export const FunctionCallSchema = z
  .object({
    args: z
      .array(z.any())
      .meta({ description: 'The arguments that were provided to the function.' })
      .exactOptional(),
    function: z.string().meta({ description: 'Name of the function invoked.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents a service-defined function call that was invoked during test execution.',
  })

export type FunctionCall = z.infer<typeof FunctionCallSchema>

export const ResultSchema = z
  .object({
    undefined: EmptySchema.meta({
      description: 'The result is undefined, meaning the result could not be computed.',
    }).exactOptional(),
    value: z
      .any()
      .meta({
        description:
          'The result is an actual value. The type of the value must match that of the type declared by the service.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Possible result values from the function mock invocation.' })

export type Result = z.infer<typeof ResultSchema>

export const FunctionMockSchema = z
  .object({
    args: z
      .array(ArgSchema)
      .meta({
        description:
          'The list of `Arg` values to match. The order in which the arguments are provided is the order in which they must appear in the function invocation.',
      })
      .exactOptional(),
    function: z
      .string()
      .meta({
        description:
          'The name of the function. The function name must match one provided by a service declaration.',
      })
      .exactOptional(),
    result: ResultSchema.meta({
      description: 'The mock result of the function call.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Mock function definition. Mocks must refer to a function declared by the target service. The type of the function args and result will be inferred at test time. If either the arg or result values are not compatible with function type declaration, the request will be considered invalid. More than one `FunctionMock` may be provided for a given function name so long as the `Arg` matchers are distinct. There may be only one function for a given overload where all `Arg` values are `Arg.any_value`.',
  })

export type FunctionMock = z.infer<typeof FunctionMockSchema>

export const GetReleaseExecutableResponseSchema = z
  .object({
    executable: z
      .string()
      .meta({ description: 'Executable view of the `Ruleset` referenced by the `Release`.' })
      .exactOptional(),
    executableVersion: z
      .enum([
        'RELEASE_EXECUTABLE_VERSION_UNSPECIFIED',
        'FIREBASE_RULES_EXECUTABLE_V1',
        'FIREBASE_RULES_EXECUTABLE_V2',
      ])
      .meta({ description: 'The Rules runtime version of the executable.' })
      .exactOptional(),
    language: z
      .enum(['LANGUAGE_UNSPECIFIED', 'FIREBASE_RULES', 'EVENT_FLOW_TRIGGERS'])
      .meta({ description: '`Language` used to generate the executable bytes.' })
      .exactOptional(),
    rulesetName: z
      .string()
      .meta({ description: '`Ruleset` name associated with the `Release` executable.' })
      .exactOptional(),
    syncTime: z
      .string()
      .meta({
        description:
          'Optional, indicates the freshness of the result. The response is guaranteed to be the latest within an interval up to the sync_time (inclusive).',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Timestamp for the most recent `Release.update_time`.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for FirebaseRulesService.GetReleaseExecutable' })

export type GetReleaseExecutableResponse = z.infer<typeof GetReleaseExecutableResponseSchema>

export const IssueSchema = z
  .object({
    description: z.string().meta({ description: 'Short error description.' }).exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'DEPRECATION', 'WARNING', 'ERROR'])
      .meta({ description: 'The severity of the issue.' })
      .exactOptional(),
    sourcePosition: SourcePositionSchema.meta({
      description: 'Position of the issue in the `Source`.',
    }).exactOptional(),
  })
  .meta({ description: 'Issues include warnings, errors, and deprecation notices.' })

export type Issue = z.infer<typeof IssueSchema>

export const ReleaseSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Time the release was created.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. Format: `projects/{project_id}/releases/{release_id}`' })
      .exactOptional(),
    rulesetName: z
      .string()
      .meta({
        description:
          'Required. Name of the `Ruleset` referred to by this `Release`. The `Ruleset` must exist for the `Release` to be created.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Time the release was updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      '`Release` is a named reference to a `Ruleset`. Once a `Release` refers to a `Ruleset`, rules-enabled services will be able to enforce the `Ruleset`.',
  })

export type Release = z.infer<typeof ReleaseSchema>

export const ListReleasesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
      })
      .exactOptional(),
    releases: z
      .array(ReleaseSchema)
      .meta({ description: 'List of `Release` instances.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for FirebaseRulesService.ListReleases.' })

export type ListReleasesResponse = z.infer<typeof ListReleasesResponseSchema>

export const MetadataSchema = z
  .object({
    services: z
      .array(z.string())
      .meta({
        description:
          'Services that this ruleset has declarations for (e.g., "cloud.firestore"). There may be 0+ of these.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a Ruleset.' })

export type Metadata = z.infer<typeof MetadataSchema>

export const SourceSchema = z
  .object({
    files: z
      .array(FileSchema)
      .meta({ description: 'Required. `File` set constituting the `Source` bundle.' })
      .exactOptional(),
  })
  .meta({
    description: '`Source` is one or more `File` messages comprising a logical set of rules.',
  })

export type Source = z.infer<typeof SourceSchema>

export const RulesetSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Time the `Ruleset` was created.', readOnly: true })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Output only. The metadata for this ruleset.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Name of the `Ruleset`. The ruleset_id is auto generated by the service. Format: `projects/{project_id}/rulesets/{ruleset_id}`',
        readOnly: true,
      })
      .exactOptional(),
    source: SourceSchema.meta({
      description: 'Required. `Source` for the `Ruleset`.',
    }).exactOptional(),
  })
  .meta({
    description:
      '`Ruleset` is an immutable copy of `Source` with a globally unique identifier and a creation time.',
  })

export type Ruleset = z.infer<typeof RulesetSchema>

export const ListRulesetsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The pagination token to retrieve the next page of results. If the value is empty, no further results remain.',
      })
      .exactOptional(),
    rulesets: z
      .array(RulesetSchema)
      .meta({ description: 'List of `Ruleset` instances.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for FirebaseRulesService.ListRulesets.' })

export type ListRulesetsResponse = z.infer<typeof ListRulesetsResponseSchema>

export const TestCaseSchema = z
  .object({
    expectation: z
      .enum(['EXPECTATION_UNSPECIFIED', 'ALLOW', 'DENY'])
      .meta({ description: 'Test expectation.' })
      .exactOptional(),
    expressionReportLevel: z
      .enum(['LEVEL_UNSPECIFIED', 'NONE', 'FULL', 'VISITED'])
      .meta({ description: 'Specifies what should be included in the response.' })
      .exactOptional(),
    functionMocks: z
      .array(FunctionMockSchema)
      .meta({
        description:
          'Optional function mocks for service-defined functions. If not set, any service defined function is expected to return an error, which may or may not influence the test outcome.',
      })
      .exactOptional(),
    pathEncoding: z
      .enum(['ENCODING_UNSPECIFIED', 'URL_ENCODED', 'PLAIN'])
      .meta({ description: 'Specifies whether paths (such as request.path) are encoded and how.' })
      .exactOptional(),
    request: z
      .any()
      .meta({
        description:
          'Request context. The exact format of the request context is service-dependent. See the appropriate service documentation for information about the supported fields and types on the request. Minimally, all services support the following fields and types: Request field | Type ---------------|----------------- auth.uid | `string` auth.token | `map` headers | `map` method | `string` params | `map` path | `string` time | `google.protobuf.Timestamp` If the request value is not well-formed for the service, the request will be rejected as an invalid argument.',
      })
      .exactOptional(),
    resource: z
      .any()
      .meta({
        description:
          'Optional resource value as it appears in persistent storage before the request is fulfilled. The resource type depends on the `request.path` value.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '`TestCase` messages provide the request context and an expectation as to whether the given context will be allowed or denied. Test cases may specify the `request`, `resource`, and `function_mocks` to mock a function call to a service-provided function. The `request` object represents context present at request-time. The `resource` is the value of the target resource as it appears in persistent storage before the request is executed.',
  })

export type TestCase = z.infer<typeof TestCaseSchema>

export const VisitedExpressionSchema = z
  .object({
    sourcePosition: SourcePositionSchema.meta({
      description: 'Position in the `Source` or `Ruleset` where an expression was visited.',
    }).exactOptional(),
    value: z
      .any()
      .meta({ description: 'The evaluated value for the visited expression, e.g. true/false' })
      .exactOptional(),
  })
  .meta({
    description: 'Store the position and access outcome for an expression visited in rules.',
  })

export type VisitedExpression = z.infer<typeof VisitedExpressionSchema>

export const TestResultSchema = z
  .object({
    debugMessages: z
      .array(z.string())
      .meta({
        description:
          'Debug messages related to test execution issues encountered during evaluation. Debug messages may be related to too many or too few invocations of function mocks or to runtime errors that occur during evaluation. For example: ```Unable to read variable [name: "resource"]```',
      })
      .exactOptional(),
    errorPosition: SourcePositionSchema.meta({
      description:
        'Position in the `Source` or `Ruleset` where the principle runtime error occurs. Evaluation of an expression may result in an error. Rules are deny by default, so a `DENY` expectation when an error is generated is valid. When there is a `DENY` with an error, the `SourcePosition` is returned. E.g. `error_position { line: 19 column: 37 }`',
    }).exactOptional(),
    expressionReports: z
      .array(ExpressionReportSchema)
      .meta({
        description:
          'The mapping from expression in the ruleset AST to the values they were evaluated to. Partially-nested to mirror AST structure. Note that this field is actually tracking expressions and not permission statements in contrast to the "visited_expressions" field above. Literal expressions are omitted.',
      })
      .exactOptional(),
    functionCalls: z
      .array(FunctionCallSchema)
      .meta({
        description:
          'The set of function calls made to service-defined methods. Function calls are included in the order in which they are encountered during evaluation, are provided for both mocked and unmocked functions, and included on the response regardless of the test `state`.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'SUCCESS', 'FAILURE'])
      .meta({ description: 'State of the test.' })
      .exactOptional(),
    visitedExpressions: z
      .array(VisitedExpressionSchema)
      .meta({
        description:
          'The set of visited permission expressions for a given test. This returns the positions and evaluation results of all visited permission expressions which were relevant to the test case, e.g. ``` match /path { allow read if: } ``` For a detailed report of the intermediate evaluation states, see the `expression_reports` field',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Test result message containing the state of the test as well as a description and source position for test failures.',
  })

export type TestResult = z.infer<typeof TestResultSchema>

export const TestSuiteSchema = z
  .object({
    testCases: z
      .array(TestCaseSchema)
      .meta({ description: 'Collection of test cases associated with the `TestSuite`.' })
      .exactOptional(),
  })
  .meta({
    description:
      '`TestSuite` is a collection of `TestCase` instances that validate the logical correctness of a `Ruleset`. The `TestSuite` may be referenced in-line within a `TestRuleset` invocation or as part of a `Release` object as a pre-release check.',
  })

export type TestSuite = z.infer<typeof TestSuiteSchema>

export const TestRulesetRequestSchema = z
  .object({
    source: SourceSchema.meta({
      description:
        'Optional `Source` to be checked for correctness. This field must not be set when the resource name refers to a `Ruleset`.',
    }).exactOptional(),
    testSuite: TestSuiteSchema.meta({
      description:
        'The tests to execute against the `Source`. When `Source` is provided inline, the test cases will only be run if the `Source` is syntactically and semantically valid. Inline `TestSuite` to run.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for FirebaseRulesService.TestRuleset.' })

export type TestRulesetRequest = z.infer<typeof TestRulesetRequestSchema>

export const TestRulesetResponseSchema = z
  .object({
    issues: z
      .array(IssueSchema)
      .meta({
        description:
          'Syntactic and semantic `Source` issues of varying severity. Issues of `ERROR` severity will prevent tests from executing.',
      })
      .exactOptional(),
    testResults: z
      .array(TestResultSchema)
      .meta({
        description:
          'The set of test results given the test cases in the `TestSuite`. The results will appear in the same order as the test cases appear in the `TestSuite`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for FirebaseRulesService.TestRuleset.' })

export type TestRulesetResponse = z.infer<typeof TestRulesetResponseSchema>

export const UpdateReleaseRequestSchema = z
  .object({
    release: ReleaseSchema.meta({ description: 'Required. `Release` to update.' }).exactOptional(),
    updateMask: z
      .string()
      .meta({ description: 'Specifies which fields to update.' })
      .exactOptional(),
  })
  .meta({ description: 'The request for FirebaseRulesService.UpdateRelease.' })

export type UpdateReleaseRequest = z.infer<typeof UpdateReleaseRequestSchema>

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
  response: RulesetSchema,
})

export const deleteV1NameHandler = defineHandler({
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
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
  json: UpdateReleaseRequestSchema,
  response: ReleaseSchema,
})

export const getV1NameReleasesHandler = defineHandler({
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
  response: ListReleasesResponseSchema,
})

export const postV1NameReleasesHandler = defineHandler({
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
  json: ReleaseSchema,
  response: ReleaseSchema,
})

export const getV1NameRulesetsHandler = defineHandler({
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
  response: ListRulesetsResponseSchema,
})

export const postV1NameRulesetsHandler = defineHandler({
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
  json: RulesetSchema,
  response: RulesetSchema,
})

export const getV1NameGetExecutableHandler = defineHandler({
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
    executableVersion: z
      .enum([
        'RELEASE_EXECUTABLE_VERSION_UNSPECIFIED',
        'FIREBASE_RULES_EXECUTABLE_V1',
        'FIREBASE_RULES_EXECUTABLE_V2',
      ])
      .exactOptional(),
  }),
  response: GetReleaseExecutableResponseSchema,
})

export const postV1NameTestHandler = defineHandler({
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
  json: TestRulesetRequestSchema,
  response: TestRulesetResponseSchema,
})
