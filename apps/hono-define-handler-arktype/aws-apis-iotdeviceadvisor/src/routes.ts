import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UUIDSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type UUID = typeof UUIDSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const SuiteDefinitionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SuiteDefinitionName = typeof SuiteDefinitionNameSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const CreateSuiteDefinitionResponseSchema = type({
  'suiteDefinitionId?': type(UUIDSchema).and(
    type('unknown').describe('The UUID of the test suite created.'),
  ),
  'suiteDefinitionArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the test suite.'),
  ),
  'suiteDefinitionName?': type(SuiteDefinitionNameSchema).and(
    type('unknown').describe(
      'The suite definition name of the test suite. This is a required parameter.',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the test suite was created.'),
  ),
})

export type CreateSuiteDefinitionResponse = typeof CreateSuiteDefinitionResponseSchema.infer

export const DeviceUnderTestSchema = type({
  'thingArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('Lists devices thing ARN.'),
  ),
  'certificateArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('Lists devices certificate ARN.'),
  ),
}).describe('Information of a test device. A thing ARN or a certificate ARN is required.')

export type DeviceUnderTest = typeof DeviceUnderTestSchema.infer

export const DeviceUnderTestListSchema = type(type(DeviceUnderTestSchema).array()).and(
  type('0 <= unknown[] <= 2'),
)

export type DeviceUnderTestList = typeof DeviceUnderTestListSchema.infer

export const IntendedForQualificationBooleanSchema = type('boolean')

export type IntendedForQualificationBoolean = typeof IntendedForQualificationBooleanSchema.infer

export const IsLongDurationTestBooleanSchema = type('boolean')

export type IsLongDurationTestBoolean = typeof IsLongDurationTestBooleanSchema.infer

export const RootGroupSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RootGroup = typeof RootGroupSchema.infer

export const ProtocolSchema = type("'MqttV3_1_1' | 'MqttV5'")

export type Protocol = typeof ProtocolSchema.infer

export const String256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type String256 = typeof String256Schema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const DeleteSuiteDefinitionResponseSchema = type({})

export type DeleteSuiteDefinitionResponse = typeof DeleteSuiteDefinitionResponseSchema.infer

export const EndpointSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 45 || ctx.mustBe('at least 45 characters'))
  .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))

export type Endpoint = typeof EndpointSchema.infer

export const GetEndpointResponseSchema = type({
  'endpoint?': type(EndpointSchema).and(
    type('unknown').describe('The response of an Device Advisor endpoint.'),
  ),
})

export type GetEndpointResponse = typeof GetEndpointResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const SuiteDefinitionVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SuiteDefinitionVersion = typeof SuiteDefinitionVersionSchema.infer

export const SuiteDefinitionConfigurationSchema = type({
  suiteDefinitionName: type(SuiteDefinitionNameSchema).and(
    type('unknown').describe('Gets the suite definition name. This is a required parameter.'),
  ),
  'devices?': type(DeviceUnderTestListSchema).and(
    type('unknown').describe('Gets the devices configured.'),
  ),
  'intendedForQualification?': type(IntendedForQualificationBooleanSchema).and(
    type('unknown').describe('Gets the tests intended for qualification in a suite.'),
  ),
  'isLongDurationTest?': type(IsLongDurationTestBooleanSchema).and(
    type('unknown').describe('Verifies if the test suite is a long duration test.'),
  ),
  rootGroup: type(RootGroupSchema).and(
    type('unknown').describe('Gets the test suite root group. This is a required parameter.'),
  ),
  devicePermissionRoleArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('Gets the device permission ARN. This is a required parameter.'),
  ),
  'protocol?': type(ProtocolSchema).and(
    type('unknown').describe('Sets the MQTT protocol that is configured in the suite definition.'),
  ),
}).describe('Gets the suite definition configuration.')

export type SuiteDefinitionConfiguration = typeof SuiteDefinitionConfigurationSchema.infer

export const TagMapSchema = type({ '[string]': String256Schema })

export type TagMap = typeof TagMapSchema.infer

export const GetSuiteDefinitionResponseSchema = type({
  'suiteDefinitionId?': type(UUIDSchema).and(
    type('unknown').describe('Suite definition ID of the suite definition.'),
  ),
  'suiteDefinitionArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the suite definition.'),
  ),
  'suiteDefinitionVersion?': type(SuiteDefinitionVersionSchema).and(
    type('unknown').describe('Suite definition version of the suite definition.'),
  ),
  'latestVersion?': type(SuiteDefinitionVersionSchema).and(
    type('unknown').describe('Latest suite definition version of the suite definition.'),
  ),
  'suiteDefinitionConfiguration?': type(SuiteDefinitionConfigurationSchema).and(
    type('unknown').describe('Suite configuration of the suite definition.'),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('Date (in Unix epoch time) when the suite definition was created.'),
  ),
  'lastModifiedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'Date (in Unix epoch time) when the suite definition was last modified.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('Tags attached to the suite definition.'),
  ),
})

export type GetSuiteDefinitionResponse = typeof GetSuiteDefinitionResponseSchema.infer

export const SelectedTestListSchema = type(type(UUIDSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type SelectedTestList = typeof SelectedTestListSchema.infer

export const ParallelRunSchema = type('boolean')

export type ParallelRun = typeof ParallelRunSchema.infer

export const SuiteRunConfigurationSchema = type({
  primaryDevice: type(DeviceUnderTestSchema).and(
    type('unknown').describe(
      'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
    ),
  ),
  'selectedTestList?': type(SelectedTestListSchema).and(
    type('unknown').describe('Sets test case list.'),
  ),
  'parallelRun?': type(ParallelRunSchema).and(
    type('unknown').describe('TRUE if multiple test suites run in parallel.'),
  ),
}).describe('Gets suite run configuration.')

export type SuiteRunConfiguration = typeof SuiteRunConfigurationSchema.infer

export const GroupNameSchema = type('string')

export type GroupName = typeof GroupNameSchema.infer

export const TestCaseDefinitionNameSchema = type('string')

export type TestCaseDefinitionName = typeof TestCaseDefinitionNameSchema.infer

export const StatusSchema = type(
  "'PASS' | 'FAIL' | 'CANCELED' | 'PENDING' | 'RUNNING' | 'STOPPING' | 'STOPPED' | 'PASS_WITH_WARNINGS' | 'ERROR'",
)

export type Status = typeof StatusSchema.infer

export const LogUrlSchema = type('string')

export type LogUrl = typeof LogUrlSchema.infer

export const WarningsSchema = type('string')

export type Warnings = typeof WarningsSchema.infer

export const FailureSchema = type('string')

export type Failure = typeof FailureSchema.infer

export const TestCaseScenarioIdSchema = type('string')

export type TestCaseScenarioId = typeof TestCaseScenarioIdSchema.infer

export const TestCaseScenarioTypeSchema = type("'Advanced' | 'Basic'")

export type TestCaseScenarioType = typeof TestCaseScenarioTypeSchema.infer

export const TestCaseScenarioStatusSchema = type(
  "'PASS' | 'FAIL' | 'CANCELED' | 'PENDING' | 'RUNNING' | 'STOPPING' | 'STOPPED' | 'PASS_WITH_WARNINGS' | 'ERROR'",
)

export type TestCaseScenarioStatus = typeof TestCaseScenarioStatusSchema.infer

export const SystemMessageSchema = type('string')

export type SystemMessage = typeof SystemMessageSchema.infer

export const TestCaseScenarioSchema = type({
  'testCaseScenarioId?': type(TestCaseScenarioIdSchema).and(
    type('unknown').describe('Provides test case scenario ID.'),
  ),
  'testCaseScenarioType?': type(TestCaseScenarioTypeSchema).and(
    type('unknown').describe(
      '<p>Provides test case scenario type. Type is one of the following:</p> <ul> <li> <p>Advanced</p> </li> <li> <p>Basic</p> </li> </ul>',
    ),
  ),
  'status?': type(TestCaseScenarioStatusSchema).and(
    type('unknown').describe(
      '<p>Provides the test case scenario status. Status is one of the following:</p> <ul> <li> <p> <code>PASS</code>: Test passed.</p> </li> <li> <p> <code>FAIL</code>: Test failed.</p> </li> <li> <p> <code>PENDING</code>: Test has not started running but is scheduled.</p> </li> <li> <p> <code>RUNNING</code>: Test is running.</p> </li> <li> <p> <code>STOPPING</code>: Test is performing cleanup steps. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>STOPPED</code> Test is stopped. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>PASS_WITH_WARNINGS</code>: Test passed with warnings.</p> </li> <li> <p> <code>ERORR</code>: Test faced an error when running due to an internal issue.</p> </li> </ul>',
    ),
  ),
  'failure?': type(FailureSchema).and(
    type('unknown').describe('Provides test case scenario failure result.'),
  ),
  'systemMessage?': type(SystemMessageSchema).and(type('unknown').describe(' ')),
}).describe('Provides test case scenario.')

export type TestCaseScenario = typeof TestCaseScenarioSchema.infer

export const TestCaseScenariosListSchema = type(TestCaseScenarioSchema).array()

export type TestCaseScenariosList = typeof TestCaseScenariosListSchema.infer

export const TestCaseRunSchema = type({
  'testCaseRunId?': type(UUIDSchema).and(
    type('unknown').describe('Provides the test case run ID.'),
  ),
  'testCaseDefinitionId?': type(UUIDSchema).and(
    type('unknown').describe('Provides the test case run definition ID.'),
  ),
  'testCaseDefinitionName?': type(TestCaseDefinitionNameSchema).and(
    type('unknown').describe('Provides the test case run definition name.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>Provides the test case run status. Status is one of the following:</p> <ul> <li> <p> <code>PASS</code>: Test passed.</p> </li> <li> <p> <code>FAIL</code>: Test failed.</p> </li> <li> <p> <code>PENDING</code>: Test has not started running but is scheduled.</p> </li> <li> <p> <code>RUNNING</code>: Test is running.</p> </li> <li> <p> <code>STOPPING</code>: Test is performing cleanup steps. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>STOPPED</code> Test is stopped. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>PASS_WITH_WARNINGS</code>: Test passed with warnings.</p> </li> <li> <p> <code>ERORR</code>: Test faced an error when running due to an internal issue.</p> </li> </ul>',
    ),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('Provides test case run start time.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe('Provides test case run end time.'),
  ),
  'logUrl?': type(LogUrlSchema).and(type('unknown').describe('Provides test case run log URL.')),
  'warnings?': type(WarningsSchema).and(
    type('unknown').describe('Provides test case run warnings.'),
  ),
  'failure?': type(FailureSchema).and(
    type('unknown').describe('Provides test case run failure result.'),
  ),
  'testScenarios?': type(TestCaseScenariosListSchema).and(
    type('unknown').describe(' Provides the test scenarios for the test case run. '),
  ),
}).describe('Provides the test case run.')

export type TestCaseRun = typeof TestCaseRunSchema.infer

export const TestCaseRunsSchema = type(TestCaseRunSchema)
  .array()
  .describe('Tests under each group result.')

export type TestCaseRuns = typeof TestCaseRunsSchema.infer

export const GroupResultSchema = type({
  'groupId?': type(UUIDSchema).and(type('unknown').describe('Group result ID.')),
  'groupName?': type(GroupNameSchema).and(type('unknown').describe('Group Result Name.')),
  'tests?': type(TestCaseRunsSchema).and(type('unknown').describe('Tests under Group Result.')),
}).describe('Show Group Result.')

export type GroupResult = typeof GroupResultSchema.infer

export const GroupResultListSchema = type(GroupResultSchema).array().describe('Group Result list.')

export type GroupResultList = typeof GroupResultListSchema.infer

export const TestResultSchema = type({
  'groups?': type(GroupResultListSchema).and(
    type('unknown').describe('Show each group of test results.'),
  ),
}).describe('Show each group result.')

export type TestResult = typeof TestResultSchema.infer

export const SuiteRunStatusSchema = type(
  "'PASS' | 'FAIL' | 'CANCELED' | 'PENDING' | 'RUNNING' | 'STOPPING' | 'STOPPED' | 'PASS_WITH_WARNINGS' | 'ERROR'",
)

export type SuiteRunStatus = typeof SuiteRunStatusSchema.infer

export const ErrorReasonSchema = type('string')

export type ErrorReason = typeof ErrorReasonSchema.infer

export const GetSuiteRunResponseSchema = type({
  'suiteDefinitionId?': type(UUIDSchema).and(
    type('unknown').describe('Suite definition ID for the test suite run.'),
  ),
  'suiteDefinitionVersion?': type(SuiteDefinitionVersionSchema).and(
    type('unknown').describe('Suite definition version for the test suite run.'),
  ),
  'suiteRunId?': type(UUIDSchema).and(
    type('unknown').describe('Suite run ID for the test suite run.'),
  ),
  'suiteRunArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the suite run.'),
  ),
  'suiteRunConfiguration?': type(SuiteRunConfigurationSchema).and(
    type('unknown').describe('Suite run configuration for the test suite run.'),
  ),
  'testResult?': type(TestResultSchema).and(
    type('unknown').describe('Test results for the test suite run.'),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('Date (in Unix epoch time) when the test suite run started.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe('Date (in Unix epoch time) when the test suite run ended.'),
  ),
  'status?': type(SuiteRunStatusSchema).and(
    type('unknown').describe('Status for the test suite run.'),
  ),
  'errorReason?': type(ErrorReasonSchema).and(
    type('unknown').describe('Error reason for any test suite run failure.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags attached to the suite run.')),
})

export type GetSuiteRunResponse = typeof GetSuiteRunResponseSchema.infer

export const QualificationReportDownloadUrlSchema = type('string')

export type QualificationReportDownloadUrl = typeof QualificationReportDownloadUrlSchema.infer

export const GetSuiteRunReportResponseSchema = type({
  'qualificationReportDownloadUrl?': type(QualificationReportDownloadUrlSchema).and(
    type('unknown').describe('Download URL of the qualification report.'),
  ),
})

export type GetSuiteRunReportResponse = typeof GetSuiteRunReportResponseSchema.infer

export const SuiteDefinitionInformationSchema = type({
  'suiteDefinitionId?': type(UUIDSchema).and(
    type('unknown').describe('Suite definition ID of the test suite.'),
  ),
  'suiteDefinitionName?': type(SuiteDefinitionNameSchema).and(
    type('unknown').describe('Suite name of the test suite.'),
  ),
  'defaultDevices?': type(DeviceUnderTestListSchema).and(
    type('unknown').describe('Specifies the devices that are under test for the test suite.'),
  ),
  'intendedForQualification?': type(IntendedForQualificationBooleanSchema).and(
    type('unknown').describe('Specifies if the test suite is intended for qualification.'),
  ),
  'isLongDurationTest?': type(IsLongDurationTestBooleanSchema).and(
    type('unknown').describe('Verifies if the test suite is a long duration test.'),
  ),
  'protocol?': type(ProtocolSchema).and(
    type('unknown').describe('Gets the MQTT protocol that is configured in the suite definition.'),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('Date (in Unix epoch time) when the test suite was created.'),
  ),
}).describe('Information about the suite definition.')

export type SuiteDefinitionInformation = typeof SuiteDefinitionInformationSchema.infer

export const SuiteDefinitionInformationListSchema = type(SuiteDefinitionInformationSchema).array()

export type SuiteDefinitionInformationList = typeof SuiteDefinitionInformationListSchema.infer

export const TokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
)

export type Token = typeof TokenSchema.infer

export const ListSuiteDefinitionsResponseSchema = type({
  'suiteDefinitionInformationList?': type(SuiteDefinitionInformationListSchema).and(
    type('unknown').describe(
      'An array of objects that provide summaries of information about the suite definitions in the list.',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token used to get the next set of results.'),
  ),
})

export type ListSuiteDefinitionsResponse = typeof ListSuiteDefinitionsResponseSchema.infer

export const SuiteRunResultCountSchema = type('number.integer >= 0 & number.integer <= 500')

export type SuiteRunResultCount = typeof SuiteRunResultCountSchema.infer

export const SuiteRunInformationSchema = type({
  'suiteDefinitionId?': type(UUIDSchema).and(
    type('unknown').describe('Suite definition ID of the suite run.'),
  ),
  'suiteDefinitionVersion?': type(SuiteDefinitionVersionSchema).and(
    type('unknown').describe('Suite definition version of the suite run.'),
  ),
  'suiteDefinitionName?': type(SuiteDefinitionNameSchema).and(
    type('unknown').describe('Suite definition name of the suite run.'),
  ),
  'suiteRunId?': type(UUIDSchema).and(type('unknown').describe('Suite run ID of the suite run.')),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('Date (in Unix epoch time) when the suite run was created.'),
  ),
  'startedAt?': type(TimestampSchema).and(
    type('unknown').describe('Date (in Unix epoch time) when the suite run was started.'),
  ),
  'endAt?': type(TimestampSchema).and(
    type('unknown').describe('Date (in Unix epoch time) when the suite run ended.'),
  ),
  'status?': type(SuiteRunStatusSchema).and(type('unknown').describe('Status of the suite run.')),
  'passed?': type(SuiteRunResultCountSchema).and(
    type('unknown').describe('Number of test cases that passed in the suite run.'),
  ),
  'failed?': type(SuiteRunResultCountSchema).and(
    type('unknown').describe('Number of test cases that failed in the suite run.'),
  ),
}).describe(
  '<p>Information about the suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SuiteRunInformation</a> action.</p>',
)

export type SuiteRunInformation = typeof SuiteRunInformationSchema.infer

export const SuiteRunsListSchema = type(SuiteRunInformationSchema).array()

export type SuiteRunsList = typeof SuiteRunsListSchema.infer

export const ListSuiteRunsResponseSchema = type({
  'suiteRunsList?': type(SuiteRunsListSchema).and(
    type('unknown').describe(
      'An array of objects that provide summaries of information about the suite runs in the list.',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe('A token to retrieve the next set of results.'),
  ),
})

export type ListSuiteRunsResponse = typeof ListSuiteRunsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags attached to the IoT Device Advisor resource.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const StartSuiteRunResponseSchema = type({
  'suiteRunId?': type(UUIDSchema).and(
    type('unknown').describe('Suite Run ID of the started suite run.'),
  ),
  'suiteRunArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the started suite run.'),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('Starts a Device Advisor test suite run based on suite create time.'),
  ),
  'endpoint?': type(EndpointSchema).and(
    type('unknown').describe('The response of an Device Advisor test endpoint.'),
  ),
})

export type StartSuiteRunResponse = typeof StartSuiteRunResponseSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const StopSuiteRunResponseSchema = type({})

export type StopSuiteRunResponse = typeof StopSuiteRunResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const String128Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type String128 = typeof String128Schema.infer

export const UpdateSuiteDefinitionResponseSchema = type({
  'suiteDefinitionId?': type(UUIDSchema).and(
    type('unknown').describe('Suite definition ID of the updated test suite.'),
  ),
  'suiteDefinitionArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the updated test suite.'),
  ),
  'suiteDefinitionName?': type(SuiteDefinitionNameSchema).and(
    type('unknown').describe('Updates the suite definition name. This is a required parameter.'),
  ),
  'suiteDefinitionVersion?': type(SuiteDefinitionVersionSchema).and(
    type('unknown').describe('Suite definition version of the updated test suite.'),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('Timestamp of when the test suite was created.'),
  ),
  'lastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('Timestamp of when the test suite was updated.'),
  ),
})

export type UpdateSuiteDefinitionResponse = typeof UpdateSuiteDefinitionResponseSchema.infer

export const CreateSuiteDefinitionRequestSchema = type({
  suiteDefinitionConfiguration: type(SuiteDefinitionConfigurationSchema).and(
    type('unknown').describe(
      'Creates a Device Advisor test suite with suite definition configuration.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to be attached to the suite definition.'),
  ),
})

export type CreateSuiteDefinitionRequest = typeof CreateSuiteDefinitionRequestSchema.infer

export const DeleteSuiteDefinitionRequestSchema = type({})

export type DeleteSuiteDefinitionRequest = typeof DeleteSuiteDefinitionRequestSchema.infer

export const GetEndpointRequestSchema = type({})

export type GetEndpointRequest = typeof GetEndpointRequestSchema.infer

export const GetSuiteDefinitionRequestSchema = type({})

export type GetSuiteDefinitionRequest = typeof GetSuiteDefinitionRequestSchema.infer

export const GetSuiteRunReportRequestSchema = type({})

export type GetSuiteRunReportRequest = typeof GetSuiteRunReportRequestSchema.infer

export const GetSuiteRunRequestSchema = type({})

export type GetSuiteRunRequest = typeof GetSuiteRunRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListSuiteDefinitionsRequestSchema = type({})

export type ListSuiteDefinitionsRequest = typeof ListSuiteDefinitionsRequestSchema.infer

export const ListSuiteRunsRequestSchema = type({})

export type ListSuiteRunsRequest = typeof ListSuiteRunsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const StartSuiteRunRequestSchema = type({
  'suiteDefinitionVersion?': type(SuiteDefinitionVersionSchema).and(
    type('unknown').describe('Suite definition version of the test suite.'),
  ),
  suiteRunConfiguration: type(SuiteRunConfigurationSchema).and(
    type('unknown').describe('Suite run configuration.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to be attached to the suite run.'),
  ),
})

export type StartSuiteRunRequest = typeof StartSuiteRunRequestSchema.infer

export const StopSuiteRunRequestSchema = type({})

export type StopSuiteRunRequest = typeof StopSuiteRunRequestSchema.infer

export const TagKeyListSchema = type(type(String128Schema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe('The tags to be attached to the IoT Device Advisor resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateSuiteDefinitionRequestSchema = type({
  suiteDefinitionConfiguration: type(SuiteDefinitionConfigurationSchema).and(
    type('unknown').describe(
      'Updates a Device Advisor test suite with suite definition configuration.',
    ),
  ),
})

export type UpdateSuiteDefinitionRequest = typeof UpdateSuiteDefinitionRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getSuiteDefinitionsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSuiteDefinitionsResponseSchema['~standard'] },
})

export const postSuiteDefinitionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      suiteDefinitionConfiguration: type({
        'suiteDefinitionName?': type(SuiteDefinitionNameSchema).and(
          type('unknown').describe('Gets the suite definition name. This is a required parameter.'),
        ),
        'devices?': type(DeviceUnderTestListSchema).and(
          type('unknown').describe('Gets the devices configured.'),
        ),
        'intendedForQualification?': type(IntendedForQualificationBooleanSchema).and(
          type('unknown').describe('Gets the tests intended for qualification in a suite.'),
        ),
        'isLongDurationTest?': type(IsLongDurationTestBooleanSchema).and(
          type('unknown').describe('Verifies if the test suite is a long duration test.'),
        ),
        'rootGroup?': type(RootGroupSchema).and(
          type('unknown').describe('Gets the test suite root group. This is a required parameter.'),
        ),
        'devicePermissionRoleArn?': type(AmazonResourceNameSchema).and(
          type('unknown').describe('Gets the device permission ARN. This is a required parameter.'),
        ),
        'protocol?': type(ProtocolSchema).and(
          type('unknown').describe(
            'Sets the MQTT protocol that is configured in the suite definition.',
          ),
        ),
      }).describe('Gets the suite definition configuration.'),
      'tags?': type({ '[string]': String256Schema }).describe(
        'The tags to be attached to the suite definition.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateSuiteDefinitionResponseSchema['~standard'] },
})

export const getSuiteDefinitionsSuiteDefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'suiteDefinitionVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSuiteDefinitionResponseSchema['~standard'] },
})

export const deleteSuiteDefinitionsSuiteDefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteSuiteDefinitionResponseSchema['~standard'] },
})

export const patchSuiteDefinitionsSuiteDefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      suiteDefinitionConfiguration: type({
        'suiteDefinitionName?': type(SuiteDefinitionNameSchema).and(
          type('unknown').describe('Gets the suite definition name. This is a required parameter.'),
        ),
        'devices?': type(DeviceUnderTestListSchema).and(
          type('unknown').describe('Gets the devices configured.'),
        ),
        'intendedForQualification?': type(IntendedForQualificationBooleanSchema).and(
          type('unknown').describe('Gets the tests intended for qualification in a suite.'),
        ),
        'isLongDurationTest?': type(IsLongDurationTestBooleanSchema).and(
          type('unknown').describe('Verifies if the test suite is a long duration test.'),
        ),
        'rootGroup?': type(RootGroupSchema).and(
          type('unknown').describe('Gets the test suite root group. This is a required parameter.'),
        ),
        'devicePermissionRoleArn?': type(AmazonResourceNameSchema).and(
          type('unknown').describe('Gets the device permission ARN. This is a required parameter.'),
        ),
        'protocol?': type(ProtocolSchema).and(
          type('unknown').describe(
            'Sets the MQTT protocol that is configured in the suite definition.',
          ),
        ),
      }).describe('Gets the suite definition configuration.'),
    })['~standard'],
  },
  response: { '~standard': UpdateSuiteDefinitionResponseSchema['~standard'] },
})

export const getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdHandler = defineHandler({
  param: {
    '~standard': type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      suiteRunId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSuiteRunResponseSchema['~standard'] },
})

export const getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportHandler = defineHandler({
  param: {
    '~standard': type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      suiteRunId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSuiteRunReportResponseSchema['~standard'] },
})

export const postSuiteDefinitionsSuiteDefinitionIdSuiteRunsHandler = defineHandler({
  param: {
    '~standard': type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'suiteDefinitionVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Suite definition version of the test suite.'),
      suiteRunConfiguration: type({
        'primaryDevice?': type(DeviceUnderTestSchema).and(
          type('unknown').describe(
            'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
          ),
        ),
        'selectedTestList?': type(SelectedTestListSchema).and(
          type('unknown').describe('Sets test case list.'),
        ),
        'parallelRun?': type(ParallelRunSchema).and(
          type('unknown').describe('TRUE if multiple test suites run in parallel.'),
        ),
      }).describe('Gets suite run configuration.'),
      'tags?': type({ '[string]': String256Schema }).describe(
        'The tags to be attached to the suite run.',
      ),
    })['~standard'],
  },
  response: { '~standard': StartSuiteRunResponseSchema['~standard'] },
})

export const postSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopHandler = defineHandler({
  param: {
    '~standard': type({
      suiteDefinitionId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      suiteRunId: type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StopSuiteRunResponseSchema['~standard'] },
})

export const getEndpointHandler = defineHandler({
  query: {
    '~standard': type({
      'thingArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'certificateArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEndpointResponseSchema['~standard'] },
})

export const getSuiteRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'suiteDefinitionId?': type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'suiteDefinitionVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSuiteRunsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': String256Schema }).describe(
        'The tags to be attached to the IoT Device Advisor resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(String128Schema).array()).and(type('0 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
