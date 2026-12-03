import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ConflictExceptionSchema,
  CreateSuiteDefinitionResponseSchema,
  DeleteSuiteDefinitionResponseSchema,
  DeviceUnderTestSchema,
  DeviceUnderTestListSchema,
  EndpointSchema,
  ErrorReasonSchema,
  FailureSchema,
  GetSuiteDefinitionResponseSchema,
  GetSuiteRunReportResponseSchema,
  GetSuiteRunResponseSchema,
  GroupNameSchema,
  GroupResultSchema,
  GroupResultListSchema,
  IntendedForQualificationBooleanSchema,
  InternalServerExceptionSchema,
  IsLongDurationTestBooleanSchema,
  ListSuiteDefinitionsResponseSchema,
  LogUrlSchema,
  ParallelRunSchema,
  ProtocolSchema,
  QualificationReportDownloadUrlSchema,
  ResourceNotFoundExceptionSchema,
  RootGroupSchema,
  SelectedTestListSchema,
  StartSuiteRunResponseSchema,
  StatusSchema,
  StopSuiteRunResponseSchema,
  String256Schema,
  SuiteDefinitionConfigurationSchema,
  SuiteDefinitionInformationSchema,
  SuiteDefinitionInformationListSchema,
  SuiteDefinitionNameSchema,
  SuiteDefinitionVersionSchema,
  SuiteRunConfigurationSchema,
  SuiteRunStatusSchema,
  SystemMessageSchema,
  TagMapSchema,
  TestCaseDefinitionNameSchema,
  TestCaseRunSchema,
  TestCaseRunsSchema,
  TestCaseScenarioSchema,
  TestCaseScenarioIdSchema,
  TestCaseScenarioStatusSchema,
  TestCaseScenarioTypeSchema,
  TestCaseScenariosListSchema,
  TestResultSchema,
  TimestampSchema,
  TokenSchema,
  UUIDSchema,
  UpdateSuiteDefinitionResponseSchema,
  ValidationExceptionSchema,
  WarningsSchema,
} from '../../components/schemas'
import { SuitedefinitionsModel } from './model'

export const suitedefinitions = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ConflictException: ConflictExceptionSchema,
    CreateSuiteDefinitionResponse: CreateSuiteDefinitionResponseSchema,
    DeleteSuiteDefinitionResponse: DeleteSuiteDefinitionResponseSchema,
    DeviceUnderTest: DeviceUnderTestSchema,
    DeviceUnderTestList: DeviceUnderTestListSchema,
    Endpoint: EndpointSchema,
    ErrorReason: ErrorReasonSchema,
    Failure: FailureSchema,
    GetSuiteDefinitionResponse: GetSuiteDefinitionResponseSchema,
    GetSuiteRunReportResponse: GetSuiteRunReportResponseSchema,
    GetSuiteRunResponse: GetSuiteRunResponseSchema,
    GroupName: GroupNameSchema,
    GroupResult: GroupResultSchema,
    GroupResultList: GroupResultListSchema,
    IntendedForQualificationBoolean: IntendedForQualificationBooleanSchema,
    InternalServerException: InternalServerExceptionSchema,
    IsLongDurationTestBoolean: IsLongDurationTestBooleanSchema,
    ListSuiteDefinitionsResponse: ListSuiteDefinitionsResponseSchema,
    LogUrl: LogUrlSchema,
    ParallelRun: ParallelRunSchema,
    Protocol: ProtocolSchema,
    QualificationReportDownloadUrl: QualificationReportDownloadUrlSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RootGroup: RootGroupSchema,
    SelectedTestList: SelectedTestListSchema,
    StartSuiteRunResponse: StartSuiteRunResponseSchema,
    Status: StatusSchema,
    StopSuiteRunResponse: StopSuiteRunResponseSchema,
    String256: String256Schema,
    SuiteDefinitionConfiguration: SuiteDefinitionConfigurationSchema,
    SuiteDefinitionInformation: SuiteDefinitionInformationSchema,
    SuiteDefinitionInformationList: SuiteDefinitionInformationListSchema,
    SuiteDefinitionName: SuiteDefinitionNameSchema,
    SuiteDefinitionVersion: SuiteDefinitionVersionSchema,
    SuiteRunConfiguration: SuiteRunConfigurationSchema,
    SuiteRunStatus: SuiteRunStatusSchema,
    SystemMessage: SystemMessageSchema,
    TagMap: TagMapSchema,
    TestCaseDefinitionName: TestCaseDefinitionNameSchema,
    TestCaseRun: TestCaseRunSchema,
    TestCaseRuns: TestCaseRunsSchema,
    TestCaseScenario: TestCaseScenarioSchema,
    TestCaseScenarioId: TestCaseScenarioIdSchema,
    TestCaseScenarioStatus: TestCaseScenarioStatusSchema,
    TestCaseScenarioType: TestCaseScenarioTypeSchema,
    TestCaseScenariosList: TestCaseScenariosListSchema,
    TestResult: TestResultSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    UUID: UUIDSchema,
    UpdateSuiteDefinitionResponse: UpdateSuiteDefinitionResponseSchema,
    ValidationException: ValidationExceptionSchema,
    Warnings: WarningsSchema,
  })
  .get('/suiteDefinitions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuitedefinitionsModel.ListSuiteDefinitionsQuery,
    headers: SuitedefinitionsModel.ListSuiteDefinitionsHeaders,
    response: {
      200: 'ListSuiteDefinitionsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the Device Advisor test suites you have created.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSuiteDefinitions</a> action.</p>',
      operationId: 'ListSuiteDefinitions',
    },
  })
  .post('/suiteDefinitions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SuitedefinitionsModel.CreateSuiteDefinitionHeaders,
    body: SuitedefinitionsModel.CreateSuiteDefinitionBody,
    response: {
      200: 'CreateSuiteDefinitionResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateSuiteDefinition</a> action.</p>',
      operationId: 'CreateSuiteDefinition',
    },
  })
  .get('/suiteDefinitions/:suiteDefinitionId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SuitedefinitionsModel.GetSuiteDefinitionParams,
    query: SuitedefinitionsModel.GetSuiteDefinitionQuery,
    headers: SuitedefinitionsModel.GetSuiteDefinitionHeaders,
    response: {
      200: 'GetSuiteDefinitionResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets information about a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetSuiteDefinition</a> action.</p>',
      operationId: 'GetSuiteDefinition',
    },
  })
  .delete('/suiteDefinitions/:suiteDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SuitedefinitionsModel.DeleteSuiteDefinitionParams,
    headers: SuitedefinitionsModel.DeleteSuiteDefinitionHeaders,
    response: {
      200: 'DeleteSuiteDefinitionResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteSuiteDefinition</a> action.</p>',
      operationId: 'DeleteSuiteDefinition',
    },
  })
  .patch('/suiteDefinitions/:suiteDefinitionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SuitedefinitionsModel.UpdateSuiteDefinitionParams,
    headers: SuitedefinitionsModel.UpdateSuiteDefinitionHeaders,
    body: SuitedefinitionsModel.UpdateSuiteDefinitionBody,
    response: {
      200: 'UpdateSuiteDefinitionResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates a Device Advisor test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateSuiteDefinition</a> action.</p>',
      operationId: 'UpdateSuiteDefinition',
    },
  })
  .get('/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SuitedefinitionsModel.GetSuiteRunParams,
    headers: SuitedefinitionsModel.GetSuiteRunHeaders,
    response: {
      200: 'GetSuiteRunResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets information about a Device Advisor test suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetSuiteRun</a> action.</p>',
      operationId: 'GetSuiteRun',
    },
  })
  .get(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/report',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: SuitedefinitionsModel.GetSuiteRunReportParams,
      headers: SuitedefinitionsModel.GetSuiteRunReportHeaders,
      response: {
        200: 'GetSuiteRunReportResponse',
        480: 'ValidationException',
        481: 'InternalServerException',
        482: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gets a report download link for a successful Device Advisor qualifying test suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetSuiteRunReport</a> action.</p>',
        operationId: 'GetSuiteRunReport',
      },
    },
  )
  .post('/suiteDefinitions/:suiteDefinitionId/suiteRuns', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SuitedefinitionsModel.StartSuiteRunParams,
    headers: SuitedefinitionsModel.StartSuiteRunHeaders,
    body: SuitedefinitionsModel.StartSuiteRunBody,
    response: {
      200: 'StartSuiteRunResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts a Device Advisor test suite run.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartSuiteRun</a> action.</p>',
      operationId: 'StartSuiteRun',
    },
  })
  .post(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/stop',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: SuitedefinitionsModel.StopSuiteRunParams,
      headers: SuitedefinitionsModel.StopSuiteRunHeaders,
      response: {
        200: 'StopSuiteRunResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Stops a Device Advisor test suite run that is currently running.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StopSuiteRun</a> action.</p>',
        operationId: 'StopSuiteRun',
      },
    },
  )
