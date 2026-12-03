import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UUIDSchema = v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36))

export type UUID = v.InferOutput<typeof UUIDSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const SuiteDefinitionNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type SuiteDefinitionName = v.InferOutput<typeof SuiteDefinitionNameSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const CreateSuiteDefinitionResponseSchema = v.partial(
  v.object({
    suiteDefinitionId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('The UUID of the test suite created.')),
    ]),
    suiteDefinitionArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the test suite.')),
    ]),
    suiteDefinitionName: v.intersect([
      SuiteDefinitionNameSchema,
      v.pipe(
        v.any(),
        v.description('The suite definition name of the test suite. This is a required parameter.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp of when the test suite was created.')),
    ]),
  }),
)

export type CreateSuiteDefinitionResponse = v.InferOutput<
  typeof CreateSuiteDefinitionResponseSchema
>

export const DeviceUnderTestSchema = v.pipe(
  v.partial(
    v.object({
      thingArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('Lists devices thing ARN.')),
      ]),
      certificateArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('Lists devices certificate ARN.')),
      ]),
    }),
  ),
  v.description('Information of a test device. A thing ARN or a certificate ARN is required.'),
)

export type DeviceUnderTest = v.InferOutput<typeof DeviceUnderTestSchema>

export const DeviceUnderTestListSchema = v.pipe(
  v.array(DeviceUnderTestSchema),
  v.minLength(0),
  v.maxLength(2),
)

export type DeviceUnderTestList = v.InferOutput<typeof DeviceUnderTestListSchema>

export const IntendedForQualificationBooleanSchema = v.boolean()

export type IntendedForQualificationBoolean = v.InferOutput<
  typeof IntendedForQualificationBooleanSchema
>

export const IsLongDurationTestBooleanSchema = v.boolean()

export type IsLongDurationTestBoolean = v.InferOutput<typeof IsLongDurationTestBooleanSchema>

export const RootGroupSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type RootGroup = v.InferOutput<typeof RootGroupSchema>

export const ProtocolSchema = v.picklist(['MqttV3_1_1', 'MqttV5'])

export type Protocol = v.InferOutput<typeof ProtocolSchema>

export const String256Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type String256 = v.InferOutput<typeof String256Schema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const DeleteSuiteDefinitionResponseSchema = v.partial(v.object({}))

export type DeleteSuiteDefinitionResponse = v.InferOutput<
  typeof DeleteSuiteDefinitionResponseSchema
>

export const EndpointSchema = v.pipe(v.string(), v.minCodePoints(45), v.maxCodePoints(75))

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const GetEndpointResponseSchema = v.partial(
  v.object({
    endpoint: v.intersect([
      EndpointSchema,
      v.pipe(v.any(), v.description('The response of an Device Advisor endpoint.')),
    ]),
  }),
)

export type GetEndpointResponse = v.InferOutput<typeof GetEndpointResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const SuiteDefinitionVersionSchema = v.pipe(
  v.string(),
  v.minCodePoints(2),
  v.maxCodePoints(255),
)

export type SuiteDefinitionVersion = v.InferOutput<typeof SuiteDefinitionVersionSchema>

export const SuiteDefinitionConfigurationSchema = v.pipe(
  v.object({
    suiteDefinitionName: v.intersect([
      SuiteDefinitionNameSchema,
      v.pipe(
        v.any(),
        v.description('Gets the suite definition name. This is a required parameter.'),
      ),
    ]),
    devices: v.optional(
      v.intersect([
        DeviceUnderTestListSchema,
        v.pipe(v.any(), v.description('Gets the devices configured.')),
      ]),
    ),
    intendedForQualification: v.optional(
      v.intersect([
        IntendedForQualificationBooleanSchema,
        v.pipe(v.any(), v.description('Gets the tests intended for qualification in a suite.')),
      ]),
    ),
    isLongDurationTest: v.optional(
      v.intersect([
        IsLongDurationTestBooleanSchema,
        v.pipe(v.any(), v.description('Verifies if the test suite is a long duration test.')),
      ]),
    ),
    rootGroup: v.intersect([
      RootGroupSchema,
      v.pipe(
        v.any(),
        v.description('Gets the test suite root group. This is a required parameter.'),
      ),
    ]),
    devicePermissionRoleArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('Gets the device permission ARN. This is a required parameter.'),
      ),
    ]),
    protocol: v.optional(
      v.intersect([
        ProtocolSchema,
        v.pipe(
          v.any(),
          v.description('Sets the MQTT protocol that is configured in the suite definition.'),
        ),
      ]),
    ),
  }),
  v.description('Gets the suite definition configuration.'),
)

export type SuiteDefinitionConfiguration = v.InferOutput<typeof SuiteDefinitionConfigurationSchema>

export const TagMapSchema = v.record(v.string(), String256Schema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const GetSuiteDefinitionResponseSchema = v.partial(
  v.object({
    suiteDefinitionId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('Suite definition ID of the suite definition.')),
    ]),
    suiteDefinitionArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the suite definition.')),
    ]),
    suiteDefinitionVersion: v.intersect([
      SuiteDefinitionVersionSchema,
      v.pipe(v.any(), v.description('Suite definition version of the suite definition.')),
    ]),
    latestVersion: v.intersect([
      SuiteDefinitionVersionSchema,
      v.pipe(v.any(), v.description('Latest suite definition version of the suite definition.')),
    ]),
    suiteDefinitionConfiguration: v.intersect([
      SuiteDefinitionConfigurationSchema,
      v.pipe(v.any(), v.description('Suite configuration of the suite definition.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Date (in Unix epoch time) when the suite definition was created.'),
      ),
    ]),
    lastModifiedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Date (in Unix epoch time) when the suite definition was last modified.'),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Tags attached to the suite definition.')),
    ]),
  }),
)

export type GetSuiteDefinitionResponse = v.InferOutput<typeof GetSuiteDefinitionResponseSchema>

export const SelectedTestListSchema = v.pipe(v.array(UUIDSchema), v.minLength(0), v.maxLength(100))

export type SelectedTestList = v.InferOutput<typeof SelectedTestListSchema>

export const ParallelRunSchema = v.boolean()

export type ParallelRun = v.InferOutput<typeof ParallelRunSchema>

export const SuiteRunConfigurationSchema = v.pipe(
  v.object({
    primaryDevice: v.intersect([
      DeviceUnderTestSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
        ),
      ),
    ]),
    selectedTestList: v.optional(
      v.intersect([SelectedTestListSchema, v.pipe(v.any(), v.description('Sets test case list.'))]),
    ),
    parallelRun: v.optional(
      v.intersect([
        ParallelRunSchema,
        v.pipe(v.any(), v.description('TRUE if multiple test suites run in parallel.')),
      ]),
    ),
  }),
  v.description('Gets suite run configuration.'),
)

export type SuiteRunConfiguration = v.InferOutput<typeof SuiteRunConfigurationSchema>

export const GroupNameSchema = v.string()

export type GroupName = v.InferOutput<typeof GroupNameSchema>

export const TestCaseDefinitionNameSchema = v.string()

export type TestCaseDefinitionName = v.InferOutput<typeof TestCaseDefinitionNameSchema>

export const StatusSchema = v.picklist([
  'PASS',
  'FAIL',
  'CANCELED',
  'PENDING',
  'RUNNING',
  'STOPPING',
  'STOPPED',
  'PASS_WITH_WARNINGS',
  'ERROR',
])

export type Status = v.InferOutput<typeof StatusSchema>

export const LogUrlSchema = v.string()

export type LogUrl = v.InferOutput<typeof LogUrlSchema>

export const WarningsSchema = v.string()

export type Warnings = v.InferOutput<typeof WarningsSchema>

export const FailureSchema = v.string()

export type Failure = v.InferOutput<typeof FailureSchema>

export const TestCaseScenarioIdSchema = v.string()

export type TestCaseScenarioId = v.InferOutput<typeof TestCaseScenarioIdSchema>

export const TestCaseScenarioTypeSchema = v.picklist(['Advanced', 'Basic'])

export type TestCaseScenarioType = v.InferOutput<typeof TestCaseScenarioTypeSchema>

export const TestCaseScenarioStatusSchema = v.picklist([
  'PASS',
  'FAIL',
  'CANCELED',
  'PENDING',
  'RUNNING',
  'STOPPING',
  'STOPPED',
  'PASS_WITH_WARNINGS',
  'ERROR',
])

export type TestCaseScenarioStatus = v.InferOutput<typeof TestCaseScenarioStatusSchema>

export const SystemMessageSchema = v.string()

export type SystemMessage = v.InferOutput<typeof SystemMessageSchema>

export const TestCaseScenarioSchema = v.pipe(
  v.partial(
    v.object({
      testCaseScenarioId: v.intersect([
        TestCaseScenarioIdSchema,
        v.pipe(v.any(), v.description('Provides test case scenario ID.')),
      ]),
      testCaseScenarioType: v.intersect([
        TestCaseScenarioTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Provides test case scenario type. Type is one of the following:</p> <ul> <li> <p>Advanced</p> </li> <li> <p>Basic</p> </li> </ul>',
          ),
        ),
      ]),
      status: v.intersect([
        TestCaseScenarioStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Provides the test case scenario status. Status is one of the following:</p> <ul> <li> <p> <code>PASS</code>: Test passed.</p> </li> <li> <p> <code>FAIL</code>: Test failed.</p> </li> <li> <p> <code>PENDING</code>: Test has not started running but is scheduled.</p> </li> <li> <p> <code>RUNNING</code>: Test is running.</p> </li> <li> <p> <code>STOPPING</code>: Test is performing cleanup steps. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>STOPPED</code> Test is stopped. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>PASS_WITH_WARNINGS</code>: Test passed with warnings.</p> </li> <li> <p> <code>ERORR</code>: Test faced an error when running due to an internal issue.</p> </li> </ul>',
          ),
        ),
      ]),
      failure: v.intersect([
        FailureSchema,
        v.pipe(v.any(), v.description('Provides test case scenario failure result.')),
      ]),
      systemMessage: v.intersect([SystemMessageSchema, v.pipe(v.any(), v.description(' '))]),
    }),
  ),
  v.description('Provides test case scenario.'),
)

export type TestCaseScenario = v.InferOutput<typeof TestCaseScenarioSchema>

export const TestCaseScenariosListSchema = v.array(TestCaseScenarioSchema)

export type TestCaseScenariosList = v.InferOutput<typeof TestCaseScenariosListSchema>

export const TestCaseRunSchema = v.pipe(
  v.partial(
    v.object({
      testCaseRunId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('Provides the test case run ID.')),
      ]),
      testCaseDefinitionId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('Provides the test case run definition ID.')),
      ]),
      testCaseDefinitionName: v.intersect([
        TestCaseDefinitionNameSchema,
        v.pipe(v.any(), v.description('Provides the test case run definition name.')),
      ]),
      status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Provides the test case run status. Status is one of the following:</p> <ul> <li> <p> <code>PASS</code>: Test passed.</p> </li> <li> <p> <code>FAIL</code>: Test failed.</p> </li> <li> <p> <code>PENDING</code>: Test has not started running but is scheduled.</p> </li> <li> <p> <code>RUNNING</code>: Test is running.</p> </li> <li> <p> <code>STOPPING</code>: Test is performing cleanup steps. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>STOPPED</code> Test is stopped. You will see this status only if you stop a suite run.</p> </li> <li> <p> <code>PASS_WITH_WARNINGS</code>: Test passed with warnings.</p> </li> <li> <p> <code>ERORR</code>: Test faced an error when running due to an internal issue.</p> </li> </ul>',
          ),
        ),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Provides test case run start time.')),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Provides test case run end time.')),
      ]),
      logUrl: v.intersect([
        LogUrlSchema,
        v.pipe(v.any(), v.description('Provides test case run log URL.')),
      ]),
      warnings: v.intersect([
        WarningsSchema,
        v.pipe(v.any(), v.description('Provides test case run warnings.')),
      ]),
      failure: v.intersect([
        FailureSchema,
        v.pipe(v.any(), v.description('Provides test case run failure result.')),
      ]),
      testScenarios: v.intersect([
        TestCaseScenariosListSchema,
        v.pipe(v.any(), v.description(' Provides the test scenarios for the test case run. ')),
      ]),
    }),
  ),
  v.description('Provides the test case run.'),
)

export type TestCaseRun = v.InferOutput<typeof TestCaseRunSchema>

export const TestCaseRunsSchema = v.pipe(
  v.array(TestCaseRunSchema),
  v.description('Tests under each group result.'),
)

export type TestCaseRuns = v.InferOutput<typeof TestCaseRunsSchema>

export const GroupResultSchema = v.pipe(
  v.partial(
    v.object({
      groupId: v.intersect([UUIDSchema, v.pipe(v.any(), v.description('Group result ID.'))]),
      groupName: v.intersect([
        GroupNameSchema,
        v.pipe(v.any(), v.description('Group Result Name.')),
      ]),
      tests: v.intersect([
        TestCaseRunsSchema,
        v.pipe(v.any(), v.description('Tests under Group Result.')),
      ]),
    }),
  ),
  v.description('Show Group Result.'),
)

export type GroupResult = v.InferOutput<typeof GroupResultSchema>

export const GroupResultListSchema = v.pipe(
  v.array(GroupResultSchema),
  v.description('Group Result list.'),
)

export type GroupResultList = v.InferOutput<typeof GroupResultListSchema>

export const TestResultSchema = v.pipe(
  v.partial(
    v.object({
      groups: v.intersect([
        GroupResultListSchema,
        v.pipe(v.any(), v.description('Show each group of test results.')),
      ]),
    }),
  ),
  v.description('Show each group result.'),
)

export type TestResult = v.InferOutput<typeof TestResultSchema>

export const SuiteRunStatusSchema = v.picklist([
  'PASS',
  'FAIL',
  'CANCELED',
  'PENDING',
  'RUNNING',
  'STOPPING',
  'STOPPED',
  'PASS_WITH_WARNINGS',
  'ERROR',
])

export type SuiteRunStatus = v.InferOutput<typeof SuiteRunStatusSchema>

export const ErrorReasonSchema = v.string()

export type ErrorReason = v.InferOutput<typeof ErrorReasonSchema>

export const GetSuiteRunResponseSchema = v.partial(
  v.object({
    suiteDefinitionId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('Suite definition ID for the test suite run.')),
    ]),
    suiteDefinitionVersion: v.intersect([
      SuiteDefinitionVersionSchema,
      v.pipe(v.any(), v.description('Suite definition version for the test suite run.')),
    ]),
    suiteRunId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('Suite run ID for the test suite run.')),
    ]),
    suiteRunArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the suite run.')),
    ]),
    suiteRunConfiguration: v.intersect([
      SuiteRunConfigurationSchema,
      v.pipe(v.any(), v.description('Suite run configuration for the test suite run.')),
    ]),
    testResult: v.intersect([
      TestResultSchema,
      v.pipe(v.any(), v.description('Test results for the test suite run.')),
    ]),
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Date (in Unix epoch time) when the test suite run started.')),
    ]),
    endTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Date (in Unix epoch time) when the test suite run ended.')),
    ]),
    status: v.intersect([
      SuiteRunStatusSchema,
      v.pipe(v.any(), v.description('Status for the test suite run.')),
    ]),
    errorReason: v.intersect([
      ErrorReasonSchema,
      v.pipe(v.any(), v.description('Error reason for any test suite run failure.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags attached to the suite run.')),
    ]),
  }),
)

export type GetSuiteRunResponse = v.InferOutput<typeof GetSuiteRunResponseSchema>

export const QualificationReportDownloadUrlSchema = v.string()

export type QualificationReportDownloadUrl = v.InferOutput<
  typeof QualificationReportDownloadUrlSchema
>

export const GetSuiteRunReportResponseSchema = v.partial(
  v.object({
    qualificationReportDownloadUrl: v.intersect([
      QualificationReportDownloadUrlSchema,
      v.pipe(v.any(), v.description('Download URL of the qualification report.')),
    ]),
  }),
)

export type GetSuiteRunReportResponse = v.InferOutput<typeof GetSuiteRunReportResponseSchema>

export const SuiteDefinitionInformationSchema = v.pipe(
  v.partial(
    v.object({
      suiteDefinitionId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('Suite definition ID of the test suite.')),
      ]),
      suiteDefinitionName: v.intersect([
        SuiteDefinitionNameSchema,
        v.pipe(v.any(), v.description('Suite name of the test suite.')),
      ]),
      defaultDevices: v.intersect([
        DeviceUnderTestListSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the devices that are under test for the test suite.'),
        ),
      ]),
      intendedForQualification: v.intersect([
        IntendedForQualificationBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies if the test suite is intended for qualification.'),
        ),
      ]),
      isLongDurationTest: v.intersect([
        IsLongDurationTestBooleanSchema,
        v.pipe(v.any(), v.description('Verifies if the test suite is a long duration test.')),
      ]),
      protocol: v.intersect([
        ProtocolSchema,
        v.pipe(
          v.any(),
          v.description('Gets the MQTT protocol that is configured in the suite definition.'),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('Date (in Unix epoch time) when the test suite was created.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the suite definition.'),
)

export type SuiteDefinitionInformation = v.InferOutput<typeof SuiteDefinitionInformationSchema>

export const SuiteDefinitionInformationListSchema = v.array(SuiteDefinitionInformationSchema)

export type SuiteDefinitionInformationList = v.InferOutput<
  typeof SuiteDefinitionInformationListSchema
>

export const TokenSchema = v.pipe(v.string(), v.maxCodePoints(2000))

export type Token = v.InferOutput<typeof TokenSchema>

export const ListSuiteDefinitionsResponseSchema = v.partial(
  v.object({
    suiteDefinitionInformationList: v.intersect([
      SuiteDefinitionInformationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that provide summaries of information about the suite definitions in the list.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('A token used to get the next set of results.')),
    ]),
  }),
)

export type ListSuiteDefinitionsResponse = v.InferOutput<typeof ListSuiteDefinitionsResponseSchema>

export const SuiteRunResultCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(500),
)

export type SuiteRunResultCount = v.InferOutput<typeof SuiteRunResultCountSchema>

export const SuiteRunInformationSchema = v.pipe(
  v.partial(
    v.object({
      suiteDefinitionId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('Suite definition ID of the suite run.')),
      ]),
      suiteDefinitionVersion: v.intersect([
        SuiteDefinitionVersionSchema,
        v.pipe(v.any(), v.description('Suite definition version of the suite run.')),
      ]),
      suiteDefinitionName: v.intersect([
        SuiteDefinitionNameSchema,
        v.pipe(v.any(), v.description('Suite definition name of the suite run.')),
      ]),
      suiteRunId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('Suite run ID of the suite run.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Date (in Unix epoch time) when the suite run was created.')),
      ]),
      startedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Date (in Unix epoch time) when the suite run was started.')),
      ]),
      endAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Date (in Unix epoch time) when the suite run ended.')),
      ]),
      status: v.intersect([
        SuiteRunStatusSchema,
        v.pipe(v.any(), v.description('Status of the suite run.')),
      ]),
      passed: v.intersect([
        SuiteRunResultCountSchema,
        v.pipe(v.any(), v.description('Number of test cases that passed in the suite run.')),
      ]),
      failed: v.intersect([
        SuiteRunResultCountSchema,
        v.pipe(v.any(), v.description('Number of test cases that failed in the suite run.')),
      ]),
    }),
  ),
  v.description(
    '<p>Information about the suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SuiteRunInformation</a> action.</p>',
  ),
)

export type SuiteRunInformation = v.InferOutput<typeof SuiteRunInformationSchema>

export const SuiteRunsListSchema = v.array(SuiteRunInformationSchema)

export type SuiteRunsList = v.InferOutput<typeof SuiteRunsListSchema>

export const ListSuiteRunsResponseSchema = v.partial(
  v.object({
    suiteRunsList: v.intersect([
      SuiteRunsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that provide summaries of information about the suite runs in the list.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('A token to retrieve the next set of results.')),
    ]),
  }),
)

export type ListSuiteRunsResponse = v.InferOutput<typeof ListSuiteRunsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags attached to the IoT Device Advisor resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const StartSuiteRunResponseSchema = v.partial(
  v.object({
    suiteRunId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('Suite Run ID of the started suite run.')),
    ]),
    suiteRunArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the started suite run.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Starts a Device Advisor test suite run based on suite create time.'),
      ),
    ]),
    endpoint: v.intersect([
      EndpointSchema,
      v.pipe(v.any(), v.description('The response of an Device Advisor test endpoint.')),
    ]),
  }),
)

export type StartSuiteRunResponse = v.InferOutput<typeof StartSuiteRunResponseSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const StopSuiteRunResponseSchema = v.partial(v.object({}))

export type StopSuiteRunResponse = v.InferOutput<typeof StopSuiteRunResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const String128Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type String128 = v.InferOutput<typeof String128Schema>

export const UpdateSuiteDefinitionResponseSchema = v.partial(
  v.object({
    suiteDefinitionId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('Suite definition ID of the updated test suite.')),
    ]),
    suiteDefinitionArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the updated test suite.')),
    ]),
    suiteDefinitionName: v.intersect([
      SuiteDefinitionNameSchema,
      v.pipe(
        v.any(),
        v.description('Updates the suite definition name. This is a required parameter.'),
      ),
    ]),
    suiteDefinitionVersion: v.intersect([
      SuiteDefinitionVersionSchema,
      v.pipe(v.any(), v.description('Suite definition version of the updated test suite.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Timestamp of when the test suite was created.')),
    ]),
    lastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Timestamp of when the test suite was updated.')),
    ]),
  }),
)

export type UpdateSuiteDefinitionResponse = v.InferOutput<
  typeof UpdateSuiteDefinitionResponseSchema
>

export const CreateSuiteDefinitionRequestSchema = v.object({
  suiteDefinitionConfiguration: v.intersect([
    SuiteDefinitionConfigurationSchema,
    v.pipe(
      v.any(),
      v.description('Creates a Device Advisor test suite with suite definition configuration.'),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags to be attached to the suite definition.')),
    ]),
  ),
})

export type CreateSuiteDefinitionRequest = v.InferOutput<typeof CreateSuiteDefinitionRequestSchema>

export const DeleteSuiteDefinitionRequestSchema = v.partial(v.object({}))

export type DeleteSuiteDefinitionRequest = v.InferOutput<typeof DeleteSuiteDefinitionRequestSchema>

export const GetEndpointRequestSchema = v.partial(v.object({}))

export type GetEndpointRequest = v.InferOutput<typeof GetEndpointRequestSchema>

export const GetSuiteDefinitionRequestSchema = v.partial(v.object({}))

export type GetSuiteDefinitionRequest = v.InferOutput<typeof GetSuiteDefinitionRequestSchema>

export const GetSuiteRunReportRequestSchema = v.partial(v.object({}))

export type GetSuiteRunReportRequest = v.InferOutput<typeof GetSuiteRunReportRequestSchema>

export const GetSuiteRunRequestSchema = v.partial(v.object({}))

export type GetSuiteRunRequest = v.InferOutput<typeof GetSuiteRunRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListSuiteDefinitionsRequestSchema = v.partial(v.object({}))

export type ListSuiteDefinitionsRequest = v.InferOutput<typeof ListSuiteDefinitionsRequestSchema>

export const ListSuiteRunsRequestSchema = v.partial(v.object({}))

export type ListSuiteRunsRequest = v.InferOutput<typeof ListSuiteRunsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const StartSuiteRunRequestSchema = v.object({
  suiteDefinitionVersion: v.optional(
    v.intersect([
      SuiteDefinitionVersionSchema,
      v.pipe(v.any(), v.description('Suite definition version of the test suite.')),
    ]),
  ),
  suiteRunConfiguration: v.intersect([
    SuiteRunConfigurationSchema,
    v.pipe(v.any(), v.description('Suite run configuration.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags to be attached to the suite run.')),
    ]),
  ),
})

export type StartSuiteRunRequest = v.InferOutput<typeof StartSuiteRunRequestSchema>

export const StopSuiteRunRequestSchema = v.partial(v.object({}))

export type StopSuiteRunRequest = v.InferOutput<typeof StopSuiteRunRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(String128Schema), v.minLength(0), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description('The tags to be attached to the IoT Device Advisor resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateSuiteDefinitionRequestSchema = v.object({
  suiteDefinitionConfiguration: v.intersect([
    SuiteDefinitionConfigurationSchema,
    v.pipe(
      v.any(),
      v.description('Updates a Device Advisor test suite with suite definition configuration.'),
    ),
  ]),
})

export type UpdateSuiteDefinitionRequest = v.InferOutput<typeof UpdateSuiteDefinitionRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getSuiteDefinitionsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      nextToken: v.pipe(v.string(), v.maxCodePoints(2000)),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListSuiteDefinitionsResponseSchema,
})

export const postSuiteDefinitionsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    suiteDefinitionConfiguration: v.pipe(
      v.partial(
        v.object({
          suiteDefinitionName: v.intersect([
            SuiteDefinitionNameSchema,
            v.pipe(
              v.any(),
              v.description('Gets the suite definition name. This is a required parameter.'),
            ),
          ]),
          devices: v.intersect([
            DeviceUnderTestListSchema,
            v.pipe(v.any(), v.description('Gets the devices configured.')),
          ]),
          intendedForQualification: v.intersect([
            IntendedForQualificationBooleanSchema,
            v.pipe(v.any(), v.description('Gets the tests intended for qualification in a suite.')),
          ]),
          isLongDurationTest: v.intersect([
            IsLongDurationTestBooleanSchema,
            v.pipe(v.any(), v.description('Verifies if the test suite is a long duration test.')),
          ]),
          rootGroup: v.intersect([
            RootGroupSchema,
            v.pipe(
              v.any(),
              v.description('Gets the test suite root group. This is a required parameter.'),
            ),
          ]),
          devicePermissionRoleArn: v.intersect([
            AmazonResourceNameSchema,
            v.pipe(
              v.any(),
              v.description('Gets the device permission ARN. This is a required parameter.'),
            ),
          ]),
          protocol: v.intersect([
            ProtocolSchema,
            v.pipe(
              v.any(),
              v.description('Sets the MQTT protocol that is configured in the suite definition.'),
            ),
          ]),
        }),
      ),
      v.description('Gets the suite definition configuration.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), String256Schema),
        v.description('The tags to be attached to the suite definition.'),
      ),
    ),
  }),
  response: CreateSuiteDefinitionResponseSchema,
})

export const getSuiteDefinitionsSuiteDefinitionIdHandler = defineHandler({
  param: v.object({
    suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
  }),
  query: v.partial(
    v.object({
      suiteDefinitionVersion: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSuiteDefinitionResponseSchema,
})

export const deleteSuiteDefinitionsSuiteDefinitionIdHandler = defineHandler({
  param: v.object({
    suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteSuiteDefinitionResponseSchema,
})

export const patchSuiteDefinitionsSuiteDefinitionIdHandler = defineHandler({
  param: v.object({
    suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    suiteDefinitionConfiguration: v.pipe(
      v.partial(
        v.object({
          suiteDefinitionName: v.intersect([
            SuiteDefinitionNameSchema,
            v.pipe(
              v.any(),
              v.description('Gets the suite definition name. This is a required parameter.'),
            ),
          ]),
          devices: v.intersect([
            DeviceUnderTestListSchema,
            v.pipe(v.any(), v.description('Gets the devices configured.')),
          ]),
          intendedForQualification: v.intersect([
            IntendedForQualificationBooleanSchema,
            v.pipe(v.any(), v.description('Gets the tests intended for qualification in a suite.')),
          ]),
          isLongDurationTest: v.intersect([
            IsLongDurationTestBooleanSchema,
            v.pipe(v.any(), v.description('Verifies if the test suite is a long duration test.')),
          ]),
          rootGroup: v.intersect([
            RootGroupSchema,
            v.pipe(
              v.any(),
              v.description('Gets the test suite root group. This is a required parameter.'),
            ),
          ]),
          devicePermissionRoleArn: v.intersect([
            AmazonResourceNameSchema,
            v.pipe(
              v.any(),
              v.description('Gets the device permission ARN. This is a required parameter.'),
            ),
          ]),
          protocol: v.intersect([
            ProtocolSchema,
            v.pipe(
              v.any(),
              v.description('Sets the MQTT protocol that is configured in the suite definition.'),
            ),
          ]),
        }),
      ),
      v.description('Gets the suite definition configuration.'),
    ),
  }),
  response: UpdateSuiteDefinitionResponseSchema,
})

export const getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdHandler = defineHandler({
  param: v.object({
    suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
    suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSuiteRunResponseSchema,
})

export const getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportHandler = defineHandler({
  param: v.object({
    suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
    suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSuiteRunReportResponseSchema,
})

export const postSuiteDefinitionsSuiteDefinitionIdSuiteRunsHandler = defineHandler({
  param: v.object({
    suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    suiteDefinitionVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
        v.description('Suite definition version of the test suite.'),
      ),
    ),
    suiteRunConfiguration: v.pipe(
      v.partial(
        v.object({
          primaryDevice: v.intersect([
            DeviceUnderTestSchema,
            v.pipe(
              v.any(),
              v.description(
                'Sets the primary device for the test suite run. This requires a thing ARN or a certificate ARN.',
              ),
            ),
          ]),
          selectedTestList: v.intersect([
            SelectedTestListSchema,
            v.pipe(v.any(), v.description('Sets test case list.')),
          ]),
          parallelRun: v.intersect([
            ParallelRunSchema,
            v.pipe(v.any(), v.description('TRUE if multiple test suites run in parallel.')),
          ]),
        }),
      ),
      v.description('Gets suite run configuration.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), String256Schema),
        v.description('The tags to be attached to the suite run.'),
      ),
    ),
  }),
  response: StartSuiteRunResponseSchema,
})

export const postSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopHandler = defineHandler({
  param: v.object({
    suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
    suiteRunId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: StopSuiteRunResponseSchema,
})

export const getEndpointHandler = defineHandler({
  query: v.partial(
    v.object({
      thingArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      certificateArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetEndpointResponseSchema,
})

export const getSuiteRunsHandler = defineHandler({
  query: v.partial(
    v.object({
      suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
      suiteDefinitionVersion: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      nextToken: v.pipe(v.string(), v.maxCodePoints(2000)),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListSuiteRunsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), String256Schema),
      v.description('The tags to be attached to the IoT Device Advisor resource.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(String128Schema),
      v.minLength(0),
      v.maxLength(50),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})
