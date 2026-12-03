import { Elysia } from 'elysia'
import {
  AndroidAppInfoSchema,
  AndroidInstrumentationTestSchema,
  AndroidRoboTestSchema,
  AndroidTestSchema,
  AndroidTestLoopSchema,
  AnySchema,
  AppStartTimeSchema,
  BasicPerfSampleSeriesSchema,
  BatchCreatePerfSamplesRequestSchema,
  BatchCreatePerfSamplesResponseSchema,
  CPUInfoSchema,
  DurationSchema,
  EnvironmentSchema,
  EnvironmentDimensionValueEntrySchema,
  ExecutionSchema,
  FailureDetailSchema,
  FileReferenceSchema,
  GraphicsStatsSchema,
  GraphicsStatsBucketSchema,
  HistorySchema,
  ImageSchema,
  InconclusiveDetailSchema,
  IndividualOutcomeSchema,
  IosAppInfoSchema,
  IosRoboTestSchema,
  IosTestSchema,
  IosTestLoopSchema,
  IosXcTestSchema,
  ListEnvironmentsResponseSchema,
  ListExecutionsResponseSchema,
  ListHistoriesResponseSchema,
  ListPerfSampleSeriesResponseSchema,
  ListPerfSamplesResponseSchema,
  ListScreenshotClustersResponseSchema,
  ListStepThumbnailsResponseSchema,
  ListStepsResponseSchema,
  ListTestCasesResponseSchema,
  MatrixDimensionDefinitionSchema,
  MemoryInfoSchema,
  MergedResultSchema,
  MultiStepSchema,
  OutcomeSchema,
  PerfEnvironmentSchema,
  PerfMetricsSummarySchema,
  PerfSampleSchema,
  PerfSampleSeriesSchema,
  PrimaryStepSchema,
  ProjectSettingsSchema,
  ResultsStorageSchema,
  ScreenSchema,
  ScreenshotClusterSchema,
  ShardSummarySchema,
  SkippedDetailSchema,
  SpecificationSchema,
  StackTraceSchema,
  StatusSchema,
  StepSchema,
  StepDimensionValueEntrySchema,
  StepLabelsEntrySchema,
  StepSummarySchema,
  SuccessDetailSchema,
  TestCaseSchema,
  TestCaseReferenceSchema,
  TestExecutionStepSchema,
  TestIssueSchema,
  TestSuiteOverviewSchema,
  TestTimingSchema,
  ThumbnailSchema,
  TimestampSchema,
  ToolExecutionSchema,
  ToolExecutionStepSchema,
  ToolExitCodeSchema,
  ToolOutputReferenceSchema,
} from '../../components/schemas'
import { ToolresultsModel } from './model'

export const toolresults = new Elysia()
  .model({
    AndroidAppInfo: AndroidAppInfoSchema,
    AndroidInstrumentationTest: AndroidInstrumentationTestSchema,
    AndroidRoboTest: AndroidRoboTestSchema,
    AndroidTest: AndroidTestSchema,
    AndroidTestLoop: AndroidTestLoopSchema,
    Any: AnySchema,
    AppStartTime: AppStartTimeSchema,
    BasicPerfSampleSeries: BasicPerfSampleSeriesSchema,
    BatchCreatePerfSamplesRequest: BatchCreatePerfSamplesRequestSchema,
    BatchCreatePerfSamplesResponse: BatchCreatePerfSamplesResponseSchema,
    CPUInfo: CPUInfoSchema,
    Duration: DurationSchema,
    Environment: EnvironmentSchema,
    EnvironmentDimensionValueEntry: EnvironmentDimensionValueEntrySchema,
    Execution: ExecutionSchema,
    FailureDetail: FailureDetailSchema,
    FileReference: FileReferenceSchema,
    GraphicsStats: GraphicsStatsSchema,
    GraphicsStatsBucket: GraphicsStatsBucketSchema,
    History: HistorySchema,
    Image: ImageSchema,
    InconclusiveDetail: InconclusiveDetailSchema,
    IndividualOutcome: IndividualOutcomeSchema,
    IosAppInfo: IosAppInfoSchema,
    IosRoboTest: IosRoboTestSchema,
    IosTest: IosTestSchema,
    IosTestLoop: IosTestLoopSchema,
    IosXcTest: IosXcTestSchema,
    ListEnvironmentsResponse: ListEnvironmentsResponseSchema,
    ListExecutionsResponse: ListExecutionsResponseSchema,
    ListHistoriesResponse: ListHistoriesResponseSchema,
    ListPerfSampleSeriesResponse: ListPerfSampleSeriesResponseSchema,
    ListPerfSamplesResponse: ListPerfSamplesResponseSchema,
    ListScreenshotClustersResponse: ListScreenshotClustersResponseSchema,
    ListStepThumbnailsResponse: ListStepThumbnailsResponseSchema,
    ListStepsResponse: ListStepsResponseSchema,
    ListTestCasesResponse: ListTestCasesResponseSchema,
    MatrixDimensionDefinition: MatrixDimensionDefinitionSchema,
    MemoryInfo: MemoryInfoSchema,
    MergedResult: MergedResultSchema,
    MultiStep: MultiStepSchema,
    Outcome: OutcomeSchema,
    PerfEnvironment: PerfEnvironmentSchema,
    PerfMetricsSummary: PerfMetricsSummarySchema,
    PerfSample: PerfSampleSchema,
    PerfSampleSeries: PerfSampleSeriesSchema,
    PrimaryStep: PrimaryStepSchema,
    ProjectSettings: ProjectSettingsSchema,
    ResultsStorage: ResultsStorageSchema,
    Screen: ScreenSchema,
    ScreenshotCluster: ScreenshotClusterSchema,
    ShardSummary: ShardSummarySchema,
    SkippedDetail: SkippedDetailSchema,
    Specification: SpecificationSchema,
    StackTrace: StackTraceSchema,
    Status: StatusSchema,
    Step: StepSchema,
    StepDimensionValueEntry: StepDimensionValueEntrySchema,
    StepLabelsEntry: StepLabelsEntrySchema,
    StepSummary: StepSummarySchema,
    SuccessDetail: SuccessDetailSchema,
    TestCase: TestCaseSchema,
    TestCaseReference: TestCaseReferenceSchema,
    TestExecutionStep: TestExecutionStepSchema,
    TestIssue: TestIssueSchema,
    TestSuiteOverview: TestSuiteOverviewSchema,
    TestTiming: TestTimingSchema,
    Thumbnail: ThumbnailSchema,
    Timestamp: TimestampSchema,
    ToolExecution: ToolExecutionSchema,
    ToolExecutionStep: ToolExecutionStepSchema,
    ToolExitCode: ToolExitCodeSchema,
    ToolOutputReference: ToolOutputReferenceSchema,
  })
  .get('/toolresults/v1beta3/projects/:projectId/histories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ToolresultsModel.toolresultsProjectsHistoriesListParams,
    query: ToolresultsModel.toolresultsProjectsHistoriesListQuery,
    response: { 200: 'ListHistoriesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists Histories for a given Project. The histories are sorted by modification time in descending order. The history_id key will be used to order the history with the same modification time. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the History does not exist',
      operationId: 'toolresults.projects.histories.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/toolresults/v1beta3/projects/:projectId/histories', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ToolresultsModel.toolresultsProjectsHistoriesCreateParams,
    query: ToolresultsModel.toolresultsProjectsHistoriesCreateQuery,
    body: 'History',
    response: { 200: 'History' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a History. The returned History will have the id set. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing project does not exist',
      operationId: 'toolresults.projects.histories.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/toolresults/v1beta3/projects/:projectId/histories/:historyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ToolresultsModel.toolresultsProjectsHistoriesGetParams,
    query: ToolresultsModel.toolresultsProjectsHistoriesGetQuery,
    response: { 200: 'History' },
    detail: {
      tags: ['projects'],
      description:
        'Gets a History. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the History does not exist',
      operationId: 'toolresults.projects.histories.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsListParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsListQuery,
      response: { 200: 'ListExecutionsResponse' },
      detail: {
        tags: ['projects'],
        description:
          'Lists Executions for a given History. The executions are sorted by creation_time in descending order. The execution_id key will be used to order the executions with the same creation_time. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing History does not exist',
        operationId: 'toolresults.projects.histories.executions.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsCreateParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsCreateQuery,
      body: 'Execution',
      response: { 200: 'Execution' },
      detail: {
        tags: ['projects'],
        description:
          'Creates an Execution. The returned Execution will have the id set. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing History does not exist',
        operationId: 'toolresults.projects.histories.executions.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsGetParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsGetQuery,
      response: { 200: 'Execution' },
      detail: {
        tags: ['projects'],
        description:
          'Gets an Execution. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the Execution does not exist',
        operationId: 'toolresults.projects.histories.executions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .patch(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsPatchParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsPatchQuery,
      body: 'Execution',
      response: { 200: 'Execution' },
      detail: {
        tags: ['projects'],
        description:
          'Updates an existing Execution with the supplied partial entity. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - FAILED_PRECONDITION - if the requested state transition is illegal - NOT_FOUND - if the containing History does not exist',
        operationId: 'toolresults.projects.histories.executions.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/clusters',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsClustersListParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsClustersListQuery,
      response: { 200: 'ListScreenshotClustersResponse' },
      detail: {
        tags: ['projects'],
        description:
          'Lists Screenshot Clusters Returns the list of screenshot clusters corresponding to an execution. Screenshot clusters are created after the execution is finished. Clusters are created from a set of screenshots. Between any two screenshots, a matching score is calculated based off their metadata that determines how similar they are. Screenshots are placed in the cluster that has screens which have the highest matching scores.',
        operationId: 'toolresults.projects.histories.executions.clusters.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/clusters/:clusterId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsClustersGetParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsClustersGetQuery,
      response: { 200: 'ScreenshotCluster' },
      detail: {
        tags: ['projects'],
        description: 'Retrieves a single screenshot cluster by its ID',
        operationId: 'toolresults.projects.histories.executions.clusters.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/environments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsEnvironmentsListParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsEnvironmentsListQuery,
      response: { 200: 'ListEnvironmentsResponse' },
      detail: {
        tags: ['projects'],
        description:
          'Lists Environments for a given Execution. The Environments are sorted by display name. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing Execution does not exist',
        operationId: 'toolresults.projects.histories.executions.environments.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/environments/:environmentId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsEnvironmentsGetParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsEnvironmentsGetQuery,
      response: { 200: 'Environment' },
      detail: {
        tags: ['projects'],
        description:
          'Gets an Environment. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the Environment does not exist',
        operationId: 'toolresults.projects.histories.executions.environments.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsListParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsListQuery,
      response: { 200: 'ListStepsResponse' },
      detail: {
        tags: ['projects'],
        description:
          'Lists Steps for a given Execution. The steps are sorted by creation_time in descending order. The step_id key will be used to order the steps with the same creation_time. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - FAILED_PRECONDITION - if an argument in the request happens to be invalid; e.g. if an attempt is made to list the children of a nonexistent Step - NOT_FOUND - if the containing Execution does not exist',
        operationId: 'toolresults.projects.histories.executions.steps.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsCreateParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsCreateQuery,
      body: 'Step',
      response: { 200: 'Step' },
      detail: {
        tags: ['projects'],
        description:
          'Creates a Step. The returned Step will have the id set. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - FAILED_PRECONDITION - if the step is too large (more than 10Mib) - NOT_FOUND - if the containing Execution does not exist',
        operationId: 'toolresults.projects.histories.executions.steps.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsGetParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsGetQuery,
      response: { 200: 'Step' },
      detail: {
        tags: ['projects'],
        description:
          'Gets a Step. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the Step does not exist',
        operationId: 'toolresults.projects.histories.executions.steps.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .patch(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPatchParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPatchQuery,
      body: 'Step',
      response: { 200: 'Step' },
      detail: {
        tags: ['projects'],
        description:
          'Updates an existing Step with the supplied partial entity. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write project - INVALID_ARGUMENT - if the request is malformed - FAILED_PRECONDITION - if the requested state transition is illegal (e.g try to upload a duplicate xml file), if the updated step is too large (more than 10Mib) - NOT_FOUND - if the containing Execution does not exist',
        operationId: 'toolresults.projects.histories.executions.steps.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId/perfMetricsSummary',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsGetPerfMetricsSummaryParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsGetPerfMetricsSummaryQuery,
      response: { 200: 'PerfMetricsSummary' },
      detail: {
        tags: ['projects'],
        description:
          'Retrieves a PerfMetricsSummary. May return any of the following error code(s): - NOT_FOUND - The specified PerfMetricsSummary does not exist',
        operationId: 'toolresults.projects.histories.executions.steps.getPerfMetricsSummary',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId/perfMetricsSummary',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfMetricsSummaryCreateParams,
      query:
        ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfMetricsSummaryCreateQuery,
      body: 'PerfMetricsSummary',
      response: { 200: 'PerfMetricsSummary' },
      detail: {
        tags: ['projects'],
        description:
          'Creates a PerfMetricsSummary resource. Returns the existing one if it has already been created. May return any of the following error code(s): - NOT_FOUND - The containing Step does not exist',
        operationId: 'toolresults.projects.histories.executions.steps.perfMetricsSummary.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId/perfSampleSeries',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfSampleSeriesListParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfSampleSeriesListQuery,
      response: { 200: 'ListPerfSampleSeriesResponse' },
      detail: {
        tags: ['projects'],
        description:
          'Lists PerfSampleSeries for a given Step. The request provides an optional filter which specifies one or more PerfMetricsType to include in the result; if none returns all. The resulting PerfSampleSeries are sorted by ids. May return any of the following canonical error codes: - NOT_FOUND - The containing Step does not exist',
        operationId: 'toolresults.projects.histories.executions.steps.perfSampleSeries.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId/perfSampleSeries',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfSampleSeriesCreateParams,
      query:
        ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfSampleSeriesCreateQuery,
      body: 'PerfSampleSeries',
      response: { 200: 'PerfSampleSeries' },
      detail: {
        tags: ['projects'],
        description:
          'Creates a PerfSampleSeries. May return any of the following error code(s): - ALREADY_EXISTS - PerfMetricSummary already exists for the given Step - NOT_FOUND - The containing Step does not exist',
        operationId: 'toolresults.projects.histories.executions.steps.perfSampleSeries.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId/perfSampleSeries/:sampleSeriesId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfSampleSeriesGetParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfSampleSeriesGetQuery,
      response: { 200: 'PerfSampleSeries' },
      detail: {
        tags: ['projects'],
        description:
          'Gets a PerfSampleSeries. May return any of the following error code(s): - NOT_FOUND - The specified PerfSampleSeries does not exist',
        operationId: 'toolresults.projects.histories.executions.steps.perfSampleSeries.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId/perfSampleSeries/:sampleSeriesId/samples',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfSampleSeriesSamplesListParams,
      query:
        ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfSampleSeriesSamplesListQuery,
      response: { 200: 'ListPerfSamplesResponse' },
      detail: {
        tags: ['projects'],
        description:
          'Lists the Performance Samples of a given Sample Series - The list results are sorted by timestamps ascending - The default page size is 500 samples; and maximum size allowed 5000 - The response token indicates the last returned PerfSample timestamp - When the results size exceeds the page size, submit a subsequent request including the page token to return the rest of the samples up to the page limit May return any of the following canonical error codes: - OUT_OF_RANGE - The specified request page_token is out of valid range - NOT_FOUND - The containing PerfSampleSeries does not exist',
        operationId:
          'toolresults.projects.histories.executions.steps.perfSampleSeries.samples.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId/perfSampleSeries/:sampleSeriesId/samples:batchCreate',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfSampleSeriesSamplesBatchCreateParams,
      query:
        ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsPerfSampleSeriesSamplesBatchCreateQuery,
      body: 'BatchCreatePerfSamplesRequest',
      response: { 200: 'BatchCreatePerfSamplesResponse' },
      detail: {
        tags: ['projects'],
        description:
          'Creates a batch of PerfSamples - a client can submit multiple batches of Perf Samples through repeated calls to this method in order to split up a large request payload - duplicates and existing timestamp entries will be ignored. - the batch operation may partially succeed - the set of elements successfully inserted is returned in the response (omits items which already existed in the database). May return any of the following canonical error codes: - NOT_FOUND - The containing PerfSampleSeries does not exist',
        operationId:
          'toolresults.projects.histories.executions.steps.perfSampleSeries.samples.batchCreate',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId/testCases',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsTestCasesListParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsTestCasesListQuery,
      response: { 200: 'ListTestCasesResponse' },
      detail: {
        tags: ['projects'],
        description:
          'Lists Test Cases attached to a Step. Experimental test cases API. Still in active development. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing Step does not exist',
        operationId: 'toolresults.projects.histories.executions.steps.testCases.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId/testCases/:testCaseId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsTestCasesGetParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsTestCasesGetQuery,
      response: { 200: 'TestCase' },
      detail: {
        tags: ['projects'],
        description:
          'Gets details of a Test Case for a Step. Experimental test cases API. Still in active development. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to write to project - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the containing Test Case does not exist',
        operationId: 'toolresults.projects.histories.executions.steps.testCases.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/toolresults/v1beta3/projects/:projectId/histories/:historyId/executions/:executionId/steps/:stepId/thumbnails',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsThumbnailsListParams,
      query: ToolresultsModel.toolresultsProjectsHistoriesExecutionsStepsThumbnailsListQuery,
      response: { 200: 'ListStepThumbnailsResponse' },
      detail: {
        tags: ['projects'],
        description:
          'Lists thumbnails of images attached to a step. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read from the project, or from any of the images - INVALID_ARGUMENT - if the request is malformed - NOT_FOUND - if the step does not exist, or if any of the images do not exist',
        operationId: 'toolresults.projects.histories.executions.steps.thumbnails.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get('/toolresults/v1beta3/projects/:projectId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ToolresultsModel.toolresultsProjectsGetSettingsParams,
    query: ToolresultsModel.toolresultsProjectsGetSettingsQuery,
    response: { 200: 'ProjectSettings' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the Tool Results settings for a project. May return any of the following canonical error codes: - PERMISSION_DENIED - if the user is not authorized to read from project',
      operationId: 'toolresults.projects.getSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
