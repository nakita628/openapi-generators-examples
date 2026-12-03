import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const UUIDSchema = Type.String({ ref: 'UUID', minLength: 12, maxLength: 36 })

export type UUID = Static<typeof UUIDSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 20,
  maxLength: 2048,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const SuiteDefinitionNameSchema = Type.String({
  ref: 'SuiteDefinitionName',
  minLength: 1,
  maxLength: 256,
})

export type SuiteDefinitionName = Static<typeof SuiteDefinitionNameSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const CreateSuiteDefinitionResponseSchema = Type.Object(
  {
    suiteDefinitionId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'The UUID of the test suite created.' }),
      ]),
    ),
    suiteDefinitionArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the test suite.' }),
      ]),
    ),
    suiteDefinitionName: Type.Optional(
      Type.Intersect([
        SuiteDefinitionNameSchema,
        Type.Any({
          description: 'The suite definition name of the test suite. This is a required parameter.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the test suite was created.' }),
      ]),
    ),
  },
  { ref: 'CreateSuiteDefinitionResponse' },
)

export type CreateSuiteDefinitionResponse = Static<typeof CreateSuiteDefinitionResponseSchema>

export const DeviceUnderTestSchema = Type.Object(
  {
    thingArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'Lists devices thing ARN.' }),
      ]),
    ),
    certificateArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'Lists devices certificate ARN.' }),
      ]),
    ),
  },
  {
    ref: 'DeviceUnderTest',
    description: 'Information of a test device. A thing ARN or a certificate ARN is required.',
  },
)

export type DeviceUnderTest = Static<typeof DeviceUnderTestSchema>

export const DeviceUnderTestListSchema = Type.Array(DeviceUnderTestSchema, {
  ref: 'DeviceUnderTestList',
  minItems: 0,
  maxItems: 2,
})

export type DeviceUnderTestList = Static<typeof DeviceUnderTestListSchema>

export const IntendedForQualificationBooleanSchema = Type.Boolean({
  ref: 'IntendedForQualificationBoolean',
})

export type IntendedForQualificationBoolean = Static<typeof IntendedForQualificationBooleanSchema>

export const IsLongDurationTestBooleanSchema = Type.Boolean({ ref: 'IsLongDurationTestBoolean' })

export type IsLongDurationTestBoolean = Static<typeof IsLongDurationTestBooleanSchema>

export const RootGroupSchema = Type.String({ ref: 'RootGroup', minLength: 1, maxLength: 2048 })

export type RootGroup = Static<typeof RootGroupSchema>

export const ProtocolSchema = Type.Union([Type.Literal('MqttV3_1_1'), Type.Literal('MqttV5')], {
  ref: 'Protocol',
})

export type Protocol = Static<typeof ProtocolSchema>

export const String256Schema = Type.String({ ref: 'String256', minLength: 1, maxLength: 256 })

export type String256 = Static<typeof String256Schema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const DeleteSuiteDefinitionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSuiteDefinitionResponse' },
)

export type DeleteSuiteDefinitionResponse = Static<typeof DeleteSuiteDefinitionResponseSchema>

export const EndpointSchema = Type.String({ ref: 'Endpoint', minLength: 45, maxLength: 75 })

export type Endpoint = Static<typeof EndpointSchema>

export const GetEndpointResponseSchema = Type.Object(
  {
    endpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({ description: 'The response of an Device Advisor endpoint.' }),
      ]),
    ),
  },
  { ref: 'GetEndpointResponse' },
)

export type GetEndpointResponse = Static<typeof GetEndpointResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const SuiteDefinitionVersionSchema = Type.String({
  ref: 'SuiteDefinitionVersion',
  minLength: 2,
  maxLength: 255,
})

export type SuiteDefinitionVersion = Static<typeof SuiteDefinitionVersionSchema>

export const SuiteDefinitionConfigurationSchema = Type.Object(
  {
    suiteDefinitionName: Type.Intersect([
      SuiteDefinitionNameSchema,
      Type.Any({ description: 'Gets the suite definition name. This is a required parameter.' }),
    ]),
    devices: Type.Optional(
      Type.Intersect([
        DeviceUnderTestListSchema,
        Type.Any({ description: 'Gets the devices configured.' }),
      ]),
    ),
    intendedForQualification: Type.Optional(
      Type.Intersect([
        IntendedForQualificationBooleanSchema,
        Type.Any({ description: 'Gets the tests intended for qualification in a suite.' }),
      ]),
    ),
    isLongDurationTest: Type.Optional(
      Type.Intersect([
        IsLongDurationTestBooleanSchema,
        Type.Any({ description: 'Verifies if the test suite is a long duration test.' }),
      ]),
    ),
    rootGroup: Type.Intersect([
      RootGroupSchema,
      Type.Any({ description: 'Gets the test suite root group. This is a required parameter.' }),
    ]),
    devicePermissionRoleArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'Gets the device permission ARN. This is a required parameter.' }),
    ]),
    protocol: Type.Optional(
      Type.Intersect([
        ProtocolSchema,
        Type.Any({
          description: 'Sets the MQTT protocol that is configured in the suite definition.',
        }),
      ]),
    ),
  },
  { ref: 'SuiteDefinitionConfiguration', description: 'Gets the suite definition configuration.' },
)

export type SuiteDefinitionConfiguration = Static<typeof SuiteDefinitionConfigurationSchema>

export const TagMapSchema = Type.Record(Type.String(), String256Schema, {
  ref: 'TagMap',
  minProperties: 0,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const GetSuiteDefinitionResponseSchema = Type.Object(
  {
    suiteDefinitionId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'Suite definition ID of the suite definition.' }),
      ]),
    ),
    suiteDefinitionArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the suite definition.' }),
      ]),
    ),
    suiteDefinitionVersion: Type.Optional(
      Type.Intersect([
        SuiteDefinitionVersionSchema,
        Type.Any({ description: 'Suite definition version of the suite definition.' }),
      ]),
    ),
    latestVersion: Type.Optional(
      Type.Intersect([
        SuiteDefinitionVersionSchema,
        Type.Any({ description: 'Latest suite definition version of the suite definition.' }),
      ]),
    ),
    suiteDefinitionConfiguration: Type.Optional(
      Type.Intersect([
        SuiteDefinitionConfigurationSchema,
        Type.Any({ description: 'Suite configuration of the suite definition.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Date (in Unix epoch time) when the suite definition was created.',
        }),
      ]),
    ),
    lastModifiedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Date (in Unix epoch time) when the suite definition was last modified.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Tags attached to the suite definition.' }),
      ]),
    ),
  },
  { ref: 'GetSuiteDefinitionResponse' },
)

export type GetSuiteDefinitionResponse = Static<typeof GetSuiteDefinitionResponseSchema>

export const SelectedTestListSchema = Type.Array(UUIDSchema, {
  ref: 'SelectedTestList',
  minItems: 0,
  maxItems: 100,
})

export type SelectedTestList = Static<typeof SelectedTestListSchema>

export const ParallelRunSchema = Type.Boolean({ ref: 'ParallelRun' })

export type ParallelRun = Static<typeof ParallelRunSchema>

export const SuiteRunConfigurationSchema = Type.Object(
  {
    primaryDevice: Type.Intersect([
      DeviceUnderTestSchema,
      Type.Any({
        description:
          'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
      }),
    ]),
    selectedTestList: Type.Optional(
      Type.Intersect([SelectedTestListSchema, Type.Any({ description: 'Sets test case list.' })]),
    ),
    parallelRun: Type.Optional(
      Type.Intersect([
        ParallelRunSchema,
        Type.Any({ description: 'TRUE if multiple test suites run in parallel.' }),
      ]),
    ),
  },
  { ref: 'SuiteRunConfiguration', description: 'Gets suite run configuration.' },
)

export type SuiteRunConfiguration = Static<typeof SuiteRunConfigurationSchema>

export const GroupNameSchema = Type.String({ ref: 'GroupName' })

export type GroupName = Static<typeof GroupNameSchema>

export const TestCaseDefinitionNameSchema = Type.String({ ref: 'TestCaseDefinitionName' })

export type TestCaseDefinitionName = Static<typeof TestCaseDefinitionNameSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('PASS'),
    Type.Literal('FAIL'),
    Type.Literal('CANCELED'),
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('PASS_WITH_WARNINGS'),
    Type.Literal('ERROR'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const LogUrlSchema = Type.String({ ref: 'LogUrl' })

export type LogUrl = Static<typeof LogUrlSchema>

export const WarningsSchema = Type.String({ ref: 'Warnings' })

export type Warnings = Static<typeof WarningsSchema>

export const FailureSchema = Type.String({ ref: 'Failure' })

export type Failure = Static<typeof FailureSchema>

export const TestCaseScenarioIdSchema = Type.String({ ref: 'TestCaseScenarioId' })

export type TestCaseScenarioId = Static<typeof TestCaseScenarioIdSchema>

export const TestCaseScenarioTypeSchema = Type.Union(
  [Type.Literal('Advanced'), Type.Literal('Basic')],
  { ref: 'TestCaseScenarioType' },
)

export type TestCaseScenarioType = Static<typeof TestCaseScenarioTypeSchema>

export const TestCaseScenarioStatusSchema = Type.Union(
  [
    Type.Literal('PASS'),
    Type.Literal('FAIL'),
    Type.Literal('CANCELED'),
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('PASS_WITH_WARNINGS'),
    Type.Literal('ERROR'),
  ],
  { ref: 'TestCaseScenarioStatus' },
)

export type TestCaseScenarioStatus = Static<typeof TestCaseScenarioStatusSchema>

export const SystemMessageSchema = Type.String({ ref: 'SystemMessage' })

export type SystemMessage = Static<typeof SystemMessageSchema>

export const TestCaseScenarioSchema = Type.Object(
  {
    testCaseScenarioId: Type.Optional(
      Type.Intersect([
        TestCaseScenarioIdSchema,
        Type.Any({ description: 'Provides test case scenario ID.' }),
      ]),
    ),
    testCaseScenarioType: Type.Optional(
      Type.Intersect([
        TestCaseScenarioTypeSchema,
        Type.Any({
          description:
            '<p>Provides test case scenario type. Type is one of the following:</p> <ul> <li> <p>Advanced</p> </li> <li> <p>Basic</p> </li> </ul>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TestCaseScenarioStatusSchema,
        Type.Any({
          description:
            '<p>Provides the test case scenario status. Status is one of the following:</p> <ul> <li> <p> <code>PASS</code>: Test passed.</p> </li> <li> <p> <code>FAIL</code>: Test failed.</p> </li> <li> <p> <code>PENDING</code>: Test has not started running but is scheduled.</p> </li> <li> <p> <code>RUNNING</code>: Test is running.</p> </li> <li> <p> <code>STOPPING</code>: Test is performing cleanup steps. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>STOPPED</code> Test is stopped. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>PASS_WITH_WARNINGS</code>: Test passed with warnings.</p> </li> <li> <p> <code>ERORR</code>: Test faced an error when running due to an internal issue.</p> </li> </ul>',
        }),
      ]),
    ),
    failure: Type.Optional(
      Type.Intersect([
        FailureSchema,
        Type.Any({ description: 'Provides test case scenario failure result.' }),
      ]),
    ),
    systemMessage: Type.Optional(
      Type.Intersect([SystemMessageSchema, Type.Any({ description: ' ' })]),
    ),
  },
  { ref: 'TestCaseScenario', description: 'Provides test case scenario.' },
)

export type TestCaseScenario = Static<typeof TestCaseScenarioSchema>

export const TestCaseScenariosListSchema = Type.Array(TestCaseScenarioSchema, {
  ref: 'TestCaseScenariosList',
})

export type TestCaseScenariosList = Static<typeof TestCaseScenariosListSchema>

export const TestCaseRunSchema = Type.Object(
  {
    testCaseRunId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'Provides the test case run ID.' })]),
    ),
    testCaseDefinitionId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'Provides the test case run definition ID.' }),
      ]),
    ),
    testCaseDefinitionName: Type.Optional(
      Type.Intersect([
        TestCaseDefinitionNameSchema,
        Type.Any({ description: 'Provides the test case run definition name.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>Provides the test case run status. Status is one of the following:</p> <ul> <li> <p> <code>PASS</code>: Test passed.</p> </li> <li> <p> <code>FAIL</code>: Test failed.</p> </li> <li> <p> <code>PENDING</code>: Test has not started running but is scheduled.</p> </li> <li> <p> <code>RUNNING</code>: Test is running.</p> </li> <li> <p> <code>STOPPING</code>: Test is performing cleanup steps. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>STOPPED</code> Test is stopped. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>PASS_WITH_WARNINGS</code>: Test passed with warnings.</p> </li> <li> <p> <code>ERORR</code>: Test faced an error when running due to an internal issue.</p> </li> </ul>',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Provides test case run start time.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Provides test case run end time.' }),
      ]),
    ),
    logUrl: Type.Optional(
      Type.Intersect([LogUrlSchema, Type.Any({ description: 'Provides test case run log URL.' })]),
    ),
    warnings: Type.Optional(
      Type.Intersect([
        WarningsSchema,
        Type.Any({ description: 'Provides test case run warnings.' }),
      ]),
    ),
    failure: Type.Optional(
      Type.Intersect([
        FailureSchema,
        Type.Any({ description: 'Provides test case run failure result.' }),
      ]),
    ),
    testScenarios: Type.Optional(
      Type.Intersect([
        TestCaseScenariosListSchema,
        Type.Any({ description: ' Provides the test scenarios for the test case run. ' }),
      ]),
    ),
  },
  { ref: 'TestCaseRun', description: 'Provides the test case run.' },
)

export type TestCaseRun = Static<typeof TestCaseRunSchema>

export const TestCaseRunsSchema = Type.Array(TestCaseRunSchema, {
  ref: 'TestCaseRuns',
  description: 'Tests under each group result.',
})

export type TestCaseRuns = Static<typeof TestCaseRunsSchema>

export const GroupResultSchema = Type.Object(
  {
    groupId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'Group result ID.' })]),
    ),
    groupName: Type.Optional(
      Type.Intersect([GroupNameSchema, Type.Any({ description: 'Group Result Name.' })]),
    ),
    tests: Type.Optional(
      Type.Intersect([TestCaseRunsSchema, Type.Any({ description: 'Tests under Group Result.' })]),
    ),
  },
  { ref: 'GroupResult', description: 'Show Group Result.' },
)

export type GroupResult = Static<typeof GroupResultSchema>

export const GroupResultListSchema = Type.Array(GroupResultSchema, {
  ref: 'GroupResultList',
  description: 'Group Result list.',
})

export type GroupResultList = Static<typeof GroupResultListSchema>

export const TestResultSchema = Type.Object(
  {
    groups: Type.Optional(
      Type.Intersect([
        GroupResultListSchema,
        Type.Any({ description: 'Show each group of test results.' }),
      ]),
    ),
  },
  { ref: 'TestResult', description: 'Show each group result.' },
)

export type TestResult = Static<typeof TestResultSchema>

export const SuiteRunStatusSchema = Type.Union(
  [
    Type.Literal('PASS'),
    Type.Literal('FAIL'),
    Type.Literal('CANCELED'),
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('PASS_WITH_WARNINGS'),
    Type.Literal('ERROR'),
  ],
  { ref: 'SuiteRunStatus' },
)

export type SuiteRunStatus = Static<typeof SuiteRunStatusSchema>

export const ErrorReasonSchema = Type.String({ ref: 'ErrorReason' })

export type ErrorReason = Static<typeof ErrorReasonSchema>

export const GetSuiteRunResponseSchema = Type.Object(
  {
    suiteDefinitionId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'Suite definition ID for the test suite run.' }),
      ]),
    ),
    suiteDefinitionVersion: Type.Optional(
      Type.Intersect([
        SuiteDefinitionVersionSchema,
        Type.Any({ description: 'Suite definition version for the test suite run.' }),
      ]),
    ),
    suiteRunId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'Suite run ID for the test suite run.' }),
      ]),
    ),
    suiteRunArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the suite run.' }),
      ]),
    ),
    suiteRunConfiguration: Type.Optional(
      Type.Intersect([
        SuiteRunConfigurationSchema,
        Type.Any({ description: 'Suite run configuration for the test suite run.' }),
      ]),
    ),
    testResult: Type.Optional(
      Type.Intersect([
        TestResultSchema,
        Type.Any({ description: 'Test results for the test suite run.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Date (in Unix epoch time) when the test suite run started.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Date (in Unix epoch time) when the test suite run ended.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SuiteRunStatusSchema,
        Type.Any({ description: 'Status for the test suite run.' }),
      ]),
    ),
    errorReason: Type.Optional(
      Type.Intersect([
        ErrorReasonSchema,
        Type.Any({ description: 'Error reason for any test suite run failure.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags attached to the suite run.' }),
      ]),
    ),
  },
  { ref: 'GetSuiteRunResponse' },
)

export type GetSuiteRunResponse = Static<typeof GetSuiteRunResponseSchema>

export const QualificationReportDownloadUrlSchema = Type.String({
  ref: 'QualificationReportDownloadUrl',
})

export type QualificationReportDownloadUrl = Static<typeof QualificationReportDownloadUrlSchema>

export const GetSuiteRunReportResponseSchema = Type.Object(
  {
    qualificationReportDownloadUrl: Type.Optional(
      Type.Intersect([
        QualificationReportDownloadUrlSchema,
        Type.Any({ description: 'Download URL of the qualification report.' }),
      ]),
    ),
  },
  { ref: 'GetSuiteRunReportResponse' },
)

export type GetSuiteRunReportResponse = Static<typeof GetSuiteRunReportResponseSchema>

export const SuiteDefinitionInformationSchema = Type.Object(
  {
    suiteDefinitionId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'Suite definition ID of the test suite.' }),
      ]),
    ),
    suiteDefinitionName: Type.Optional(
      Type.Intersect([
        SuiteDefinitionNameSchema,
        Type.Any({ description: 'Suite name of the test suite.' }),
      ]),
    ),
    defaultDevices: Type.Optional(
      Type.Intersect([
        DeviceUnderTestListSchema,
        Type.Any({ description: 'Specifies the devices that are under test for the test suite.' }),
      ]),
    ),
    intendedForQualification: Type.Optional(
      Type.Intersect([
        IntendedForQualificationBooleanSchema,
        Type.Any({ description: 'Specifies if the test suite is intended for qualification.' }),
      ]),
    ),
    isLongDurationTest: Type.Optional(
      Type.Intersect([
        IsLongDurationTestBooleanSchema,
        Type.Any({ description: 'Verifies if the test suite is a long duration test.' }),
      ]),
    ),
    protocol: Type.Optional(
      Type.Intersect([
        ProtocolSchema,
        Type.Any({
          description: 'Gets the MQTT protocol that is configured in the suite definition.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Date (in Unix epoch time) when the test suite was created.' }),
      ]),
    ),
  },
  { ref: 'SuiteDefinitionInformation', description: 'Information about the suite definition.' },
)

export type SuiteDefinitionInformation = Static<typeof SuiteDefinitionInformationSchema>

export const SuiteDefinitionInformationListSchema = Type.Array(SuiteDefinitionInformationSchema, {
  ref: 'SuiteDefinitionInformationList',
})

export type SuiteDefinitionInformationList = Static<typeof SuiteDefinitionInformationListSchema>

export const TokenSchema = Type.String({ ref: 'Token', maxLength: 2000 })

export type Token = Static<typeof TokenSchema>

export const ListSuiteDefinitionsResponseSchema = Type.Object(
  {
    suiteDefinitionInformationList: Type.Optional(
      Type.Intersect([
        SuiteDefinitionInformationListSchema,
        Type.Any({
          description:
            'An array of objects that provide summaries of information about the suite definitions in the list.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token used to get the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListSuiteDefinitionsResponse' },
)

export type ListSuiteDefinitionsResponse = Static<typeof ListSuiteDefinitionsResponseSchema>

export const SuiteRunResultCountSchema = Type.Integer({
  ref: 'SuiteRunResultCount',
  minimum: 0,
  maximum: 500,
})

export type SuiteRunResultCount = Static<typeof SuiteRunResultCountSchema>

export const SuiteRunInformationSchema = Type.Object(
  {
    suiteDefinitionId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'Suite definition ID of the suite run.' }),
      ]),
    ),
    suiteDefinitionVersion: Type.Optional(
      Type.Intersect([
        SuiteDefinitionVersionSchema,
        Type.Any({ description: 'Suite definition version of the suite run.' }),
      ]),
    ),
    suiteDefinitionName: Type.Optional(
      Type.Intersect([
        SuiteDefinitionNameSchema,
        Type.Any({ description: 'Suite definition name of the suite run.' }),
      ]),
    ),
    suiteRunId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'Suite run ID of the suite run.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Date (in Unix epoch time) when the suite run was created.' }),
      ]),
    ),
    startedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Date (in Unix epoch time) when the suite run was started.' }),
      ]),
    ),
    endAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Date (in Unix epoch time) when the suite run ended.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([SuiteRunStatusSchema, Type.Any({ description: 'Status of the suite run.' })]),
    ),
    passed: Type.Optional(
      Type.Intersect([
        SuiteRunResultCountSchema,
        Type.Any({ description: 'Number of test cases that passed in the suite run.' }),
      ]),
    ),
    failed: Type.Optional(
      Type.Intersect([
        SuiteRunResultCountSchema,
        Type.Any({ description: 'Number of test cases that failed in the suite run.' }),
      ]),
    ),
  },
  {
    ref: 'SuiteRunInformation',
    description:
      '<p>Information about the suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SuiteRunInformation</a> action.</p>',
  },
)

export type SuiteRunInformation = Static<typeof SuiteRunInformationSchema>

export const SuiteRunsListSchema = Type.Array(SuiteRunInformationSchema, { ref: 'SuiteRunsList' })

export type SuiteRunsList = Static<typeof SuiteRunsListSchema>

export const ListSuiteRunsResponseSchema = Type.Object(
  {
    suiteRunsList: Type.Optional(
      Type.Intersect([
        SuiteRunsListSchema,
        Type.Any({
          description:
            'An array of objects that provide summaries of information about the suite runs in the list.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A token to retrieve the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListSuiteRunsResponse' },
)

export type ListSuiteRunsResponse = Static<typeof ListSuiteRunsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags attached to the IoT Device Advisor resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const StartSuiteRunResponseSchema = Type.Object(
  {
    suiteRunId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'Suite Run ID of the started suite run.' }),
      ]),
    ),
    suiteRunArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the started suite run.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Starts a Device Advisor test suite run based on suite create time.',
        }),
      ]),
    ),
    endpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({ description: 'The response of an Device Advisor test endpoint.' }),
      ]),
    ),
  },
  { ref: 'StartSuiteRunResponse' },
)

export type StartSuiteRunResponse = Static<typeof StartSuiteRunResponseSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const StopSuiteRunResponseSchema = Type.Object({}, { ref: 'StopSuiteRunResponse' })

export type StopSuiteRunResponse = Static<typeof StopSuiteRunResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const String128Schema = Type.String({ ref: 'String128', minLength: 1, maxLength: 128 })

export type String128 = Static<typeof String128Schema>

export const UpdateSuiteDefinitionResponseSchema = Type.Object(
  {
    suiteDefinitionId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'Suite definition ID of the updated test suite.' }),
      ]),
    ),
    suiteDefinitionArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the updated test suite.' }),
      ]),
    ),
    suiteDefinitionName: Type.Optional(
      Type.Intersect([
        SuiteDefinitionNameSchema,
        Type.Any({
          description: 'Updates the suite definition name. This is a required parameter.',
        }),
      ]),
    ),
    suiteDefinitionVersion: Type.Optional(
      Type.Intersect([
        SuiteDefinitionVersionSchema,
        Type.Any({ description: 'Suite definition version of the updated test suite.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Timestamp of when the test suite was created.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Timestamp of when the test suite was updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateSuiteDefinitionResponse' },
)

export type UpdateSuiteDefinitionResponse = Static<typeof UpdateSuiteDefinitionResponseSchema>

export const CreateSuiteDefinitionRequestSchema = Type.Object(
  {
    suiteDefinitionConfiguration: Type.Intersect([
      SuiteDefinitionConfigurationSchema,
      Type.Any({
        description: 'Creates a Device Advisor test suite with suite definition configuration.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to be attached to the suite definition.' }),
      ]),
    ),
  },
  { ref: 'CreateSuiteDefinitionRequest' },
)

export type CreateSuiteDefinitionRequest = Static<typeof CreateSuiteDefinitionRequestSchema>

export const DeleteSuiteDefinitionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteSuiteDefinitionRequest' },
)

export type DeleteSuiteDefinitionRequest = Static<typeof DeleteSuiteDefinitionRequestSchema>

export const GetEndpointRequestSchema = Type.Object({}, { ref: 'GetEndpointRequest' })

export type GetEndpointRequest = Static<typeof GetEndpointRequestSchema>

export const GetSuiteDefinitionRequestSchema = Type.Object({}, { ref: 'GetSuiteDefinitionRequest' })

export type GetSuiteDefinitionRequest = Static<typeof GetSuiteDefinitionRequestSchema>

export const GetSuiteRunReportRequestSchema = Type.Object({}, { ref: 'GetSuiteRunReportRequest' })

export type GetSuiteRunReportRequest = Static<typeof GetSuiteRunReportRequestSchema>

export const GetSuiteRunRequestSchema = Type.Object({}, { ref: 'GetSuiteRunRequest' })

export type GetSuiteRunRequest = Static<typeof GetSuiteRunRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 50 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListSuiteDefinitionsRequestSchema = Type.Object(
  {},
  { ref: 'ListSuiteDefinitionsRequest' },
)

export type ListSuiteDefinitionsRequest = Static<typeof ListSuiteDefinitionsRequestSchema>

export const ListSuiteRunsRequestSchema = Type.Object({}, { ref: 'ListSuiteRunsRequest' })

export type ListSuiteRunsRequest = Static<typeof ListSuiteRunsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const StartSuiteRunRequestSchema = Type.Object(
  {
    suiteDefinitionVersion: Type.Optional(
      Type.Intersect([
        SuiteDefinitionVersionSchema,
        Type.Any({ description: 'Suite definition version of the test suite.' }),
      ]),
    ),
    suiteRunConfiguration: Type.Intersect([
      SuiteRunConfigurationSchema,
      Type.Any({ description: 'Suite run configuration.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to be attached to the suite run.' }),
      ]),
    ),
  },
  { ref: 'StartSuiteRunRequest' },
)

export type StartSuiteRunRequest = Static<typeof StartSuiteRunRequestSchema>

export const StopSuiteRunRequestSchema = Type.Object({}, { ref: 'StopSuiteRunRequest' })

export type StopSuiteRunRequest = Static<typeof StopSuiteRunRequestSchema>

export const TagKeyListSchema = Type.Array(String128Schema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'The tags to be attached to the IoT Device Advisor resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateSuiteDefinitionRequestSchema = Type.Object(
  {
    suiteDefinitionConfiguration: Type.Intersect([
      SuiteDefinitionConfigurationSchema,
      Type.Any({
        description: 'Updates a Device Advisor test suite with suite definition configuration.',
      }),
    ]),
  },
  { ref: 'UpdateSuiteDefinitionRequest' },
)

export type UpdateSuiteDefinitionRequest = Static<typeof UpdateSuiteDefinitionRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
