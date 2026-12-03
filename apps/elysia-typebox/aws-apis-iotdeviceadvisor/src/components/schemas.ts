import { t } from 'elysia'

export const UUIDSchema = t.String({ minLength: 12, maxLength: 36 })

export const AmazonResourceNameSchema = t.String({ minLength: 20, maxLength: 2048 })

export const SuiteDefinitionNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const TimestampSchema = t.Date()

export const CreateSuiteDefinitionResponseSchema = t.Object({
  suiteDefinitionId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  suiteDefinitionArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  suiteDefinitionName: t.Optional(t.Intersect([SuiteDefinitionNameSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DeviceUnderTestSchema = t.Object(
  {
    thingArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    certificateArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  },
  { description: 'Information of a test device. A thing ARN or a certificate ARN is required.' },
)

export const DeviceUnderTestListSchema = t.Array(DeviceUnderTestSchema, {
  minItems: 0,
  maxItems: 2,
})

export const IntendedForQualificationBooleanSchema = t.Boolean()

export const IsLongDurationTestBooleanSchema = t.Boolean()

export const RootGroupSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ProtocolSchema = t.UnionEnum(['MqttV3_1_1', 'MqttV5'], { default: undefined })

export const String256Schema = t.String({ minLength: 1, maxLength: 256 })

export const ValidationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const DeleteSuiteDefinitionResponseSchema = t.Object({})

export const EndpointSchema = t.String({ minLength: 45, maxLength: 75 })

export const GetEndpointResponseSchema = t.Object({
  endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const SuiteDefinitionVersionSchema = t.String({ minLength: 2, maxLength: 255 })

export const SuiteDefinitionConfigurationSchema = t.Object(
  {
    suiteDefinitionName: t.Intersect([SuiteDefinitionNameSchema, t.Unknown()]),
    devices: t.Optional(t.Intersect([DeviceUnderTestListSchema, t.Unknown()])),
    intendedForQualification: t.Optional(
      t.Intersect([IntendedForQualificationBooleanSchema, t.Unknown()]),
    ),
    isLongDurationTest: t.Optional(t.Intersect([IsLongDurationTestBooleanSchema, t.Unknown()])),
    rootGroup: t.Intersect([RootGroupSchema, t.Unknown()]),
    devicePermissionRoleArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
  },
  { description: 'Gets the suite definition configuration.' },
)

export const TagMapSchema = t.Record(t.String(), String256Schema, {
  minProperties: 0,
  maxProperties: 50,
})

export const GetSuiteDefinitionResponseSchema = t.Object({
  suiteDefinitionId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  suiteDefinitionArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  suiteDefinitionVersion: t.Optional(t.Intersect([SuiteDefinitionVersionSchema, t.Unknown()])),
  latestVersion: t.Optional(t.Intersect([SuiteDefinitionVersionSchema, t.Unknown()])),
  suiteDefinitionConfiguration: t.Optional(
    t.Intersect([SuiteDefinitionConfigurationSchema, t.Unknown()]),
  ),
  createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastModifiedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const SelectedTestListSchema = t.Array(UUIDSchema, { minItems: 0, maxItems: 100 })

export const ParallelRunSchema = t.Boolean()

export const SuiteRunConfigurationSchema = t.Object(
  {
    primaryDevice: t.Intersect([DeviceUnderTestSchema, t.Unknown()]),
    selectedTestList: t.Optional(t.Intersect([SelectedTestListSchema, t.Unknown()])),
    parallelRun: t.Optional(t.Intersect([ParallelRunSchema, t.Unknown()])),
  },
  { description: 'Gets suite run configuration.' },
)

export const GroupNameSchema = t.String()

export const TestCaseDefinitionNameSchema = t.String()

export const StatusSchema = t.UnionEnum(
  [
    'PASS',
    'FAIL',
    'CANCELED',
    'PENDING',
    'RUNNING',
    'STOPPING',
    'STOPPED',
    'PASS_WITH_WARNINGS',
    'ERROR',
  ],
  { default: undefined },
)

export const LogUrlSchema = t.String()

export const WarningsSchema = t.String()

export const FailureSchema = t.String()

export const TestCaseScenarioIdSchema = t.String()

export const TestCaseScenarioTypeSchema = t.UnionEnum(['Advanced', 'Basic'], { default: undefined })

export const TestCaseScenarioStatusSchema = t.UnionEnum(
  [
    'PASS',
    'FAIL',
    'CANCELED',
    'PENDING',
    'RUNNING',
    'STOPPING',
    'STOPPED',
    'PASS_WITH_WARNINGS',
    'ERROR',
  ],
  { default: undefined },
)

export const SystemMessageSchema = t.String()

export const TestCaseScenarioSchema = t.Object(
  {
    testCaseScenarioId: t.Optional(t.Intersect([TestCaseScenarioIdSchema, t.Unknown()])),
    testCaseScenarioType: t.Optional(t.Intersect([TestCaseScenarioTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TestCaseScenarioStatusSchema, t.Unknown()])),
    failure: t.Optional(t.Intersect([FailureSchema, t.Unknown()])),
    systemMessage: t.Optional(t.Intersect([SystemMessageSchema, t.Unknown()])),
  },
  { description: 'Provides test case scenario.' },
)

export const TestCaseScenariosListSchema = t.Array(TestCaseScenarioSchema)

export const TestCaseRunSchema = t.Object(
  {
    testCaseRunId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    testCaseDefinitionId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    testCaseDefinitionName: t.Optional(t.Intersect([TestCaseDefinitionNameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    logUrl: t.Optional(t.Intersect([LogUrlSchema, t.Unknown()])),
    warnings: t.Optional(t.Intersect([WarningsSchema, t.Unknown()])),
    failure: t.Optional(t.Intersect([FailureSchema, t.Unknown()])),
    testScenarios: t.Optional(t.Intersect([TestCaseScenariosListSchema, t.Unknown()])),
  },
  { description: 'Provides the test case run.' },
)

export const TestCaseRunsSchema = t.Array(TestCaseRunSchema, {
  description: 'Tests under each group result.',
})

export const GroupResultSchema = t.Object(
  {
    groupId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    groupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    tests: t.Optional(t.Intersect([TestCaseRunsSchema, t.Unknown()])),
  },
  { description: 'Show Group Result.' },
)

export const GroupResultListSchema = t.Array(GroupResultSchema, {
  description: 'Group Result list.',
})

export const TestResultSchema = t.Object(
  { groups: t.Optional(t.Intersect([GroupResultListSchema, t.Unknown()])) },
  { description: 'Show each group result.' },
)

export const SuiteRunStatusSchema = t.UnionEnum(
  [
    'PASS',
    'FAIL',
    'CANCELED',
    'PENDING',
    'RUNNING',
    'STOPPING',
    'STOPPED',
    'PASS_WITH_WARNINGS',
    'ERROR',
  ],
  { default: undefined },
)

export const ErrorReasonSchema = t.String()

export const GetSuiteRunResponseSchema = t.Object({
  suiteDefinitionId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  suiteDefinitionVersion: t.Optional(t.Intersect([SuiteDefinitionVersionSchema, t.Unknown()])),
  suiteRunId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  suiteRunArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  suiteRunConfiguration: t.Optional(t.Intersect([SuiteRunConfigurationSchema, t.Unknown()])),
  testResult: t.Optional(t.Intersect([TestResultSchema, t.Unknown()])),
  startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([SuiteRunStatusSchema, t.Unknown()])),
  errorReason: t.Optional(t.Intersect([ErrorReasonSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const QualificationReportDownloadUrlSchema = t.String()

export const GetSuiteRunReportResponseSchema = t.Object({
  qualificationReportDownloadUrl: t.Optional(
    t.Intersect([QualificationReportDownloadUrlSchema, t.Unknown()]),
  ),
})

export const SuiteDefinitionInformationSchema = t.Object(
  {
    suiteDefinitionId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    suiteDefinitionName: t.Optional(t.Intersect([SuiteDefinitionNameSchema, t.Unknown()])),
    defaultDevices: t.Optional(t.Intersect([DeviceUnderTestListSchema, t.Unknown()])),
    intendedForQualification: t.Optional(
      t.Intersect([IntendedForQualificationBooleanSchema, t.Unknown()]),
    ),
    isLongDurationTest: t.Optional(t.Intersect([IsLongDurationTestBooleanSchema, t.Unknown()])),
    protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about the suite definition.' },
)

export const SuiteDefinitionInformationListSchema = t.Array(SuiteDefinitionInformationSchema)

export const TokenSchema = t.String({ maxLength: 2000 })

export const ListSuiteDefinitionsResponseSchema = t.Object({
  suiteDefinitionInformationList: t.Optional(
    t.Intersect([SuiteDefinitionInformationListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const SuiteRunResultCountSchema = t.Integer({ minimum: 0, maximum: 500 })

export const SuiteRunInformationSchema = t.Object(
  {
    suiteDefinitionId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    suiteDefinitionVersion: t.Optional(t.Intersect([SuiteDefinitionVersionSchema, t.Unknown()])),
    suiteDefinitionName: t.Optional(t.Intersect([SuiteDefinitionNameSchema, t.Unknown()])),
    suiteRunId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    startedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([SuiteRunStatusSchema, t.Unknown()])),
    passed: t.Optional(t.Intersect([SuiteRunResultCountSchema, t.Unknown()])),
    failed: t.Optional(t.Intersect([SuiteRunResultCountSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about the suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SuiteRunInformation</a> action.</p>',
  },
)

export const SuiteRunsListSchema = t.Array(SuiteRunInformationSchema)

export const ListSuiteRunsResponseSchema = t.Object({
  suiteRunsList: t.Optional(t.Intersect([SuiteRunsListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const StartSuiteRunResponseSchema = t.Object({
  suiteRunId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  suiteRunArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
})

export const ConflictExceptionSchema = t.Unknown()

export const StopSuiteRunResponseSchema = t.Object({})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const String128Schema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateSuiteDefinitionResponseSchema = t.Object({
  suiteDefinitionId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  suiteDefinitionArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  suiteDefinitionName: t.Optional(t.Intersect([SuiteDefinitionNameSchema, t.Unknown()])),
  suiteDefinitionVersion: t.Optional(t.Intersect([SuiteDefinitionVersionSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const CreateSuiteDefinitionRequestSchema = t.Object(
  {
    suiteDefinitionConfiguration: t.Intersect([SuiteDefinitionConfigurationSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateSuiteDefinitionRequest' },
)

export const DeleteSuiteDefinitionRequestSchema = t.Object(
  {},
  { title: 'DeleteSuiteDefinitionRequest' },
)

export const GetEndpointRequestSchema = t.Object({}, { title: 'GetEndpointRequest' })

export const GetSuiteDefinitionRequestSchema = t.Object({}, { title: 'GetSuiteDefinitionRequest' })

export const GetSuiteRunReportRequestSchema = t.Object({}, { title: 'GetSuiteRunReportRequest' })

export const GetSuiteRunRequestSchema = t.Object({}, { title: 'GetSuiteRunRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListSuiteDefinitionsRequestSchema = t.Object(
  {},
  { title: 'ListSuiteDefinitionsRequest' },
)

export const ListSuiteRunsRequestSchema = t.Object({}, { title: 'ListSuiteRunsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const StartSuiteRunRequestSchema = t.Object(
  {
    suiteDefinitionVersion: t.Optional(t.Intersect([SuiteDefinitionVersionSchema, t.Unknown()])),
    suiteRunConfiguration: t.Intersect([SuiteRunConfigurationSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'StartSuiteRunRequest' },
)

export const StopSuiteRunRequestSchema = t.Object({}, { title: 'StopSuiteRunRequest' })

export const TagKeyListSchema = t.Array(String128Schema, { minItems: 0, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateSuiteDefinitionRequestSchema = t.Object(
  { suiteDefinitionConfiguration: t.Intersect([SuiteDefinitionConfigurationSchema, t.Unknown()]) },
  { title: 'UpdateSuiteDefinitionRequest' },
)
