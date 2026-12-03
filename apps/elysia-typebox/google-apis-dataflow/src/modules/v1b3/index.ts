import { Elysia } from 'elysia'
import {
  ApproximateProgressSchema,
  ApproximateReportedProgressSchema,
  ApproximateSplitRequestSchema,
  AutoscalingEventSchema,
  AutoscalingSettingsSchema,
  BigQueryIODetailsSchema,
  BigTableIODetailsSchema,
  CPUTimeSchema,
  ComponentSourceSchema,
  ComponentTransformSchema,
  ComputationTopologySchema,
  ConcatPositionSchema,
  ContainerSpecSchema,
  CounterMetadataSchema,
  CounterStructuredNameSchema,
  CounterStructuredNameAndMetadataSchema,
  CounterUpdateSchema,
  CreateJobFromTemplateRequestSchema,
  CustomSourceLocationSchema,
  DataDiskAssignmentSchema,
  DatastoreIODetailsSchema,
  DebugOptionsSchema,
  DeleteSnapshotResponseSchema,
  DerivedSourceSchema,
  DiskSchema,
  DisplayDataSchema,
  DistributionUpdateSchema,
  DynamicSourceSplitSchema,
  EnvironmentSchema,
  ExecutionStageStateSchema,
  ExecutionStageSummarySchema,
  FailedLocationSchema,
  FileIODetailsSchema,
  FlattenInstructionSchema,
  FlexTemplateRuntimeEnvironmentSchema,
  FloatingPointListSchema,
  FloatingPointMeanSchema,
  GetDebugConfigRequestSchema,
  GetDebugConfigResponseSchema,
  GetTemplateResponseSchema,
  HistogramSchema,
  HotKeyDebuggingInfoSchema,
  HotKeyDetectionSchema,
  HotKeyInfoSchema,
  InstructionInputSchema,
  InstructionOutputSchema,
  IntegerGaugeSchema,
  IntegerListSchema,
  IntegerMeanSchema,
  JobSchema,
  JobExecutionDetailsSchema,
  JobExecutionInfoSchema,
  JobExecutionStageInfoSchema,
  JobMessageSchema,
  JobMetadataSchema,
  JobMetricsSchema,
  KeyRangeDataDiskAssignmentSchema,
  KeyRangeLocationSchema,
  LaunchFlexTemplateParameterSchema,
  LaunchFlexTemplateRequestSchema,
  LaunchFlexTemplateResponseSchema,
  LaunchTemplateParametersSchema,
  LaunchTemplateResponseSchema,
  LeaseWorkItemRequestSchema,
  LeaseWorkItemResponseSchema,
  ListJobMessagesResponseSchema,
  ListJobsResponseSchema,
  ListSnapshotsResponseSchema,
  MapTaskSchema,
  MemInfoSchema,
  MetricShortIdSchema,
  MetricStructuredNameSchema,
  MetricUpdateSchema,
  MountedDataDiskSchema,
  MultiOutputInfoSchema,
  NameAndKindSchema,
  PackageSchema,
  ParDoInstructionSchema,
  ParallelInstructionSchema,
  ParameterSchema,
  ParameterMetadataSchema,
  PartialGroupByKeyInstructionSchema,
  PipelineDescriptionSchema,
  PointSchema,
  PositionSchema,
  ProgressTimeseriesSchema,
  PubSubIODetailsSchema,
  PubsubLocationSchema,
  PubsubSnapshotMetadataSchema,
  ReadInstructionSchema,
  ReportWorkItemStatusRequestSchema,
  ReportWorkItemStatusResponseSchema,
  ReportedParallelismSchema,
  ResourceUtilizationReportSchema,
  ResourceUtilizationReportResponseSchema,
  RuntimeEnvironmentSchema,
  RuntimeMetadataSchema,
  SDKInfoSchema,
  SdkHarnessContainerImageSchema,
  SdkVersionSchema,
  SendDebugCaptureRequestSchema,
  SendDebugCaptureResponseSchema,
  SendWorkerMessagesRequestSchema,
  SendWorkerMessagesResponseSchema,
  SeqMapTaskSchema,
  SeqMapTaskOutputInfoSchema,
  ShellTaskSchema,
  SideInputInfoSchema,
  SinkSchema,
  SnapshotSchema,
  SourceSchema,
  SourceForkSchema,
  SourceGetMetadataRequestSchema,
  SourceGetMetadataResponseSchema,
  SourceMetadataSchema,
  SourceOperationRequestSchema,
  SourceOperationResponseSchema,
  SourceSplitOptionsSchema,
  SourceSplitRequestSchema,
  SourceSplitResponseSchema,
  SourceSplitShardSchema,
  SpannerIODetailsSchema,
  SplitInt64Schema,
  StageExecutionDetailsSchema,
  StageSourceSchema,
  StageSummarySchema,
  StateFamilyConfigSchema,
  StatusSchema,
  StepSchema,
  StragglerSchema,
  StragglerDebuggingInfoSchema,
  StragglerInfoSchema,
  StragglerSummarySchema,
  StreamLocationSchema,
  StreamingApplianceSnapshotConfigSchema,
  StreamingComputationConfigSchema,
  StreamingComputationRangesSchema,
  StreamingComputationTaskSchema,
  StreamingConfigTaskSchema,
  StreamingSetupTaskSchema,
  StreamingSideInputLocationSchema,
  StreamingStageLocationSchema,
  StreamingStragglerInfoSchema,
  StringListSchema,
  StructuredMessageSchema,
  TaskRunnerSettingsSchema,
  TemplateMetadataSchema,
  TopologyConfigSchema,
  TransformSummarySchema,
  WorkItemSchema,
  WorkItemDetailsSchema,
  WorkItemServiceStateSchema,
  WorkItemStatusSchema,
  WorkerDetailsSchema,
  WorkerHealthReportSchema,
  WorkerHealthReportResponseSchema,
  WorkerLifecycleEventSchema,
  WorkerMessageSchema,
  WorkerMessageCodeSchema,
  WorkerMessageResponseSchema,
  WorkerPoolSchema,
  WorkerSettingsSchema,
  WorkerShutdownNoticeSchema,
  WorkerShutdownNoticeResponseSchema,
  WorkerThreadScalingReportSchema,
  WorkerThreadScalingReportResponseSchema,
  WriteInstructionSchema,
} from '../../components/schemas'
import { V1b3Model } from './model'

export const v1b3 = new Elysia()
  .model({
    ApproximateProgress: ApproximateProgressSchema,
    ApproximateReportedProgress: ApproximateReportedProgressSchema,
    ApproximateSplitRequest: ApproximateSplitRequestSchema,
    AutoscalingEvent: AutoscalingEventSchema,
    AutoscalingSettings: AutoscalingSettingsSchema,
    BigQueryIODetails: BigQueryIODetailsSchema,
    BigTableIODetails: BigTableIODetailsSchema,
    CPUTime: CPUTimeSchema,
    ComponentSource: ComponentSourceSchema,
    ComponentTransform: ComponentTransformSchema,
    ComputationTopology: ComputationTopologySchema,
    ConcatPosition: ConcatPositionSchema,
    ContainerSpec: ContainerSpecSchema,
    CounterMetadata: CounterMetadataSchema,
    CounterStructuredName: CounterStructuredNameSchema,
    CounterStructuredNameAndMetadata: CounterStructuredNameAndMetadataSchema,
    CounterUpdate: CounterUpdateSchema,
    CreateJobFromTemplateRequest: CreateJobFromTemplateRequestSchema,
    CustomSourceLocation: CustomSourceLocationSchema,
    DataDiskAssignment: DataDiskAssignmentSchema,
    DatastoreIODetails: DatastoreIODetailsSchema,
    DebugOptions: DebugOptionsSchema,
    DeleteSnapshotResponse: DeleteSnapshotResponseSchema,
    DerivedSource: DerivedSourceSchema,
    Disk: DiskSchema,
    DisplayData: DisplayDataSchema,
    DistributionUpdate: DistributionUpdateSchema,
    DynamicSourceSplit: DynamicSourceSplitSchema,
    Environment: EnvironmentSchema,
    ExecutionStageState: ExecutionStageStateSchema,
    ExecutionStageSummary: ExecutionStageSummarySchema,
    FailedLocation: FailedLocationSchema,
    FileIODetails: FileIODetailsSchema,
    FlattenInstruction: FlattenInstructionSchema,
    FlexTemplateRuntimeEnvironment: FlexTemplateRuntimeEnvironmentSchema,
    FloatingPointList: FloatingPointListSchema,
    FloatingPointMean: FloatingPointMeanSchema,
    GetDebugConfigRequest: GetDebugConfigRequestSchema,
    GetDebugConfigResponse: GetDebugConfigResponseSchema,
    GetTemplateResponse: GetTemplateResponseSchema,
    Histogram: HistogramSchema,
    HotKeyDebuggingInfo: HotKeyDebuggingInfoSchema,
    HotKeyDetection: HotKeyDetectionSchema,
    HotKeyInfo: HotKeyInfoSchema,
    InstructionInput: InstructionInputSchema,
    InstructionOutput: InstructionOutputSchema,
    IntegerGauge: IntegerGaugeSchema,
    IntegerList: IntegerListSchema,
    IntegerMean: IntegerMeanSchema,
    Job: JobSchema,
    JobExecutionDetails: JobExecutionDetailsSchema,
    JobExecutionInfo: JobExecutionInfoSchema,
    JobExecutionStageInfo: JobExecutionStageInfoSchema,
    JobMessage: JobMessageSchema,
    JobMetadata: JobMetadataSchema,
    JobMetrics: JobMetricsSchema,
    KeyRangeDataDiskAssignment: KeyRangeDataDiskAssignmentSchema,
    KeyRangeLocation: KeyRangeLocationSchema,
    LaunchFlexTemplateParameter: LaunchFlexTemplateParameterSchema,
    LaunchFlexTemplateRequest: LaunchFlexTemplateRequestSchema,
    LaunchFlexTemplateResponse: LaunchFlexTemplateResponseSchema,
    LaunchTemplateParameters: LaunchTemplateParametersSchema,
    LaunchTemplateResponse: LaunchTemplateResponseSchema,
    LeaseWorkItemRequest: LeaseWorkItemRequestSchema,
    LeaseWorkItemResponse: LeaseWorkItemResponseSchema,
    ListJobMessagesResponse: ListJobMessagesResponseSchema,
    ListJobsResponse: ListJobsResponseSchema,
    ListSnapshotsResponse: ListSnapshotsResponseSchema,
    MapTask: MapTaskSchema,
    MemInfo: MemInfoSchema,
    MetricShortId: MetricShortIdSchema,
    MetricStructuredName: MetricStructuredNameSchema,
    MetricUpdate: MetricUpdateSchema,
    MountedDataDisk: MountedDataDiskSchema,
    MultiOutputInfo: MultiOutputInfoSchema,
    NameAndKind: NameAndKindSchema,
    Package: PackageSchema,
    ParDoInstruction: ParDoInstructionSchema,
    ParallelInstruction: ParallelInstructionSchema,
    Parameter: ParameterSchema,
    ParameterMetadata: ParameterMetadataSchema,
    PartialGroupByKeyInstruction: PartialGroupByKeyInstructionSchema,
    PipelineDescription: PipelineDescriptionSchema,
    Point: PointSchema,
    Position: PositionSchema,
    ProgressTimeseries: ProgressTimeseriesSchema,
    PubSubIODetails: PubSubIODetailsSchema,
    PubsubLocation: PubsubLocationSchema,
    PubsubSnapshotMetadata: PubsubSnapshotMetadataSchema,
    ReadInstruction: ReadInstructionSchema,
    ReportWorkItemStatusRequest: ReportWorkItemStatusRequestSchema,
    ReportWorkItemStatusResponse: ReportWorkItemStatusResponseSchema,
    ReportedParallelism: ReportedParallelismSchema,
    ResourceUtilizationReport: ResourceUtilizationReportSchema,
    ResourceUtilizationReportResponse: ResourceUtilizationReportResponseSchema,
    RuntimeEnvironment: RuntimeEnvironmentSchema,
    RuntimeMetadata: RuntimeMetadataSchema,
    SDKInfo: SDKInfoSchema,
    SdkHarnessContainerImage: SdkHarnessContainerImageSchema,
    SdkVersion: SdkVersionSchema,
    SendDebugCaptureRequest: SendDebugCaptureRequestSchema,
    SendDebugCaptureResponse: SendDebugCaptureResponseSchema,
    SendWorkerMessagesRequest: SendWorkerMessagesRequestSchema,
    SendWorkerMessagesResponse: SendWorkerMessagesResponseSchema,
    SeqMapTask: SeqMapTaskSchema,
    SeqMapTaskOutputInfo: SeqMapTaskOutputInfoSchema,
    ShellTask: ShellTaskSchema,
    SideInputInfo: SideInputInfoSchema,
    Sink: SinkSchema,
    Snapshot: SnapshotSchema,
    Source: SourceSchema,
    SourceFork: SourceForkSchema,
    SourceGetMetadataRequest: SourceGetMetadataRequestSchema,
    SourceGetMetadataResponse: SourceGetMetadataResponseSchema,
    SourceMetadata: SourceMetadataSchema,
    SourceOperationRequest: SourceOperationRequestSchema,
    SourceOperationResponse: SourceOperationResponseSchema,
    SourceSplitOptions: SourceSplitOptionsSchema,
    SourceSplitRequest: SourceSplitRequestSchema,
    SourceSplitResponse: SourceSplitResponseSchema,
    SourceSplitShard: SourceSplitShardSchema,
    SpannerIODetails: SpannerIODetailsSchema,
    SplitInt64: SplitInt64Schema,
    StageExecutionDetails: StageExecutionDetailsSchema,
    StageSource: StageSourceSchema,
    StageSummary: StageSummarySchema,
    StateFamilyConfig: StateFamilyConfigSchema,
    Status: StatusSchema,
    Step: StepSchema,
    Straggler: StragglerSchema,
    StragglerDebuggingInfo: StragglerDebuggingInfoSchema,
    StragglerInfo: StragglerInfoSchema,
    StragglerSummary: StragglerSummarySchema,
    StreamLocation: StreamLocationSchema,
    StreamingApplianceSnapshotConfig: StreamingApplianceSnapshotConfigSchema,
    StreamingComputationConfig: StreamingComputationConfigSchema,
    StreamingComputationRanges: StreamingComputationRangesSchema,
    StreamingComputationTask: StreamingComputationTaskSchema,
    StreamingConfigTask: StreamingConfigTaskSchema,
    StreamingSetupTask: StreamingSetupTaskSchema,
    StreamingSideInputLocation: StreamingSideInputLocationSchema,
    StreamingStageLocation: StreamingStageLocationSchema,
    StreamingStragglerInfo: StreamingStragglerInfoSchema,
    StringList: StringListSchema,
    StructuredMessage: StructuredMessageSchema,
    TaskRunnerSettings: TaskRunnerSettingsSchema,
    TemplateMetadata: TemplateMetadataSchema,
    TopologyConfig: TopologyConfigSchema,
    TransformSummary: TransformSummarySchema,
    WorkItem: WorkItemSchema,
    WorkItemDetails: WorkItemDetailsSchema,
    WorkItemServiceState: WorkItemServiceStateSchema,
    WorkItemStatus: WorkItemStatusSchema,
    WorkerDetails: WorkerDetailsSchema,
    WorkerHealthReport: WorkerHealthReportSchema,
    WorkerHealthReportResponse: WorkerHealthReportResponseSchema,
    WorkerLifecycleEvent: WorkerLifecycleEventSchema,
    WorkerMessage: WorkerMessageSchema,
    WorkerMessageCode: WorkerMessageCodeSchema,
    WorkerMessageResponse: WorkerMessageResponseSchema,
    WorkerPool: WorkerPoolSchema,
    WorkerSettings: WorkerSettingsSchema,
    WorkerShutdownNotice: WorkerShutdownNoticeSchema,
    WorkerShutdownNoticeResponse: WorkerShutdownNoticeResponseSchema,
    WorkerThreadScalingReport: WorkerThreadScalingReportSchema,
    WorkerThreadScalingReportResponse: WorkerThreadScalingReportResponseSchema,
    WriteInstruction: WriteInstructionSchema,
  })
  .post('/v1b3/projects/:projectId/WorkerMessages', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsWorkerMessagesParams,
    query: V1b3Model.dataflowProjectsWorkerMessagesQuery,
    body: 'SendWorkerMessagesRequest',
    response: { 200: 'SendWorkerMessagesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Send a worker_message to the service.',
      operationId: 'dataflow.projects.workerMessages',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .get('/v1b3/projects/:projectId/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsJobsListParams,
    query: V1b3Model.dataflowProjectsJobsListQuery,
    response: { 200: 'ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'List the jobs of a project. To list the jobs of a project in a region, we recommend using `projects.locations.jobs.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). To list the all jobs across all regions, use `projects.jobs.aggregated`. Using `projects.jobs.list` is not recommended, as you can only get the list of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post('/v1b3/projects/:projectId/jobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsJobsCreateParams,
    query: V1b3Model.dataflowProjectsJobsCreateQuery,
    body: 'Job',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a Cloud Dataflow job. To create a job, we recommend using `projects.locations.jobs.create` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.create` is not recommended, as your job will always start in `us-central1`. Do not enter confidential information when you supply string values using the API.',
      operationId: 'dataflow.projects.jobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .get('/v1b3/projects/:projectId/jobs/:jobId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsJobsGetParams,
    query: V1b3Model.dataflowProjectsJobsGetQuery,
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the state of the specified Cloud Dataflow job. To get the state of a job, we recommend using `projects.locations.jobs.get` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.get` is not recommended, as you can only get the state of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.jobs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .put('/v1b3/projects/:projectId/jobs/:jobId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsJobsUpdateParams,
    query: V1b3Model.dataflowProjectsJobsUpdateQuery,
    body: 'Job',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description:
        'Updates the state of an existing Cloud Dataflow job. To update the state of an existing job, we recommend using `projects.locations.jobs.update` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.update` is not recommended, as you can only update the state of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.jobs.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post('/v1b3/projects/:projectId/jobs/:jobId/debug/getConfig', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsJobsDebugGetConfigParams,
    query: V1b3Model.dataflowProjectsJobsDebugGetConfigQuery,
    body: 'GetDebugConfigRequest',
    response: { 200: 'GetDebugConfigResponse' },
    detail: {
      tags: ['projects'],
      description: 'Get encoded debug configuration for component. Not cacheable.',
      operationId: 'dataflow.projects.jobs.debug.getConfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId/debug/sendCapture',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsJobsDebugSendCaptureParams,
      query: V1b3Model.dataflowProjectsJobsDebugSendCaptureQuery,
      body: 'SendDebugCaptureRequest',
      response: { 200: 'SendDebugCaptureResponse' },
      detail: {
        tags: ['projects'],
        description: 'Send encoded debug capture data for component.',
        operationId: 'dataflow.projects.jobs.debug.sendCapture',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .get('/v1b3/projects/:projectId/jobs/:jobId/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsJobsMessagesListParams,
    query: V1b3Model.dataflowProjectsJobsMessagesListQuery,
    response: { 200: 'ListJobMessagesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.jobs.messages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .get('/v1b3/projects/:projectId/jobs/:jobId/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsJobsGetMetricsParams,
    query: V1b3Model.dataflowProjectsJobsGetMetricsQuery,
    response: { 200: 'JobMetrics' },
    detail: {
      tags: ['projects'],
      description:
        'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.getMetrics` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.getMetrics` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.jobs.getMetrics',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post('/v1b3/projects/:projectId/jobs/:jobId/workItems:lease', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsJobsWorkItemsLeaseParams,
    query: V1b3Model.dataflowProjectsJobsWorkItemsLeaseQuery,
    body: 'LeaseWorkItemRequest',
    response: { 200: 'LeaseWorkItemResponse' },
    detail: {
      tags: ['projects'],
      description: 'Leases a dataflow WorkItem to run.',
      operationId: 'dataflow.projects.jobs.workItems.lease',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId/workItems:reportStatus',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsJobsWorkItemsReportStatusParams,
      query: V1b3Model.dataflowProjectsJobsWorkItemsReportStatusQuery,
      body: 'ReportWorkItemStatusRequest',
      response: { 200: 'ReportWorkItemStatusResponse' },
      detail: {
        tags: ['projects'],
        description: 'Reports the status of dataflow WorkItems leased by a worker.',
        operationId: 'dataflow.projects.jobs.workItems.reportStatus',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .get('/v1b3/projects/:projectId/jobs:aggregated', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsJobsAggregatedParams,
    query: V1b3Model.dataflowProjectsJobsAggregatedQuery,
    response: { 200: 'ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List the jobs of a project across all regions.',
      operationId: 'dataflow.projects.jobs.aggregated',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post(
    '/v1b3/projects/:projectId/locations/:location/WorkerMessages',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsWorkerMessagesParams,
      query: V1b3Model.dataflowProjectsLocationsWorkerMessagesQuery,
      body: 'SendWorkerMessagesRequest',
      response: { 200: 'SendWorkerMessagesResponse' },
      detail: {
        tags: ['projects'],
        description: 'Send a worker_message to the service.',
        operationId: 'dataflow.projects.locations.workerMessages',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/flexTemplates:launch',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsFlexTemplatesLaunchParams,
      query: V1b3Model.dataflowProjectsLocationsFlexTemplatesLaunchQuery,
      body: 'LaunchFlexTemplateRequest',
      response: { 200: 'LaunchFlexTemplateResponse' },
      detail: {
        tags: ['projects'],
        description: 'Launch a job with a FlexTemplate.',
        operationId: 'dataflow.projects.locations.flexTemplates.launch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .get('/v1b3/projects/:projectId/locations/:location/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsLocationsJobsListParams,
    query: V1b3Model.dataflowProjectsLocationsJobsListQuery,
    response: { 200: 'ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'List the jobs of a project. To list the jobs of a project in a region, we recommend using `projects.locations.jobs.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). To list the all jobs across all regions, use `projects.jobs.aggregated`. Using `projects.jobs.list` is not recommended, as you can only get the list of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.locations.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post('/v1b3/projects/:projectId/locations/:location/jobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsLocationsJobsCreateParams,
    query: V1b3Model.dataflowProjectsLocationsJobsCreateQuery,
    body: 'Job',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a Cloud Dataflow job. To create a job, we recommend using `projects.locations.jobs.create` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.create` is not recommended, as your job will always start in `us-central1`. Do not enter confidential information when you supply string values using the API.',
      operationId: 'dataflow.projects.locations.jobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .get('/v1b3/projects/:projectId/locations/:location/jobs/:jobId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsLocationsJobsGetParams,
    query: V1b3Model.dataflowProjectsLocationsJobsGetQuery,
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the state of the specified Cloud Dataflow job. To get the state of a job, we recommend using `projects.locations.jobs.get` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.get` is not recommended, as you can only get the state of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.locations.jobs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .put(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsJobsUpdateParams,
      query: V1b3Model.dataflowProjectsLocationsJobsUpdateQuery,
      body: 'Job',
      response: { 200: 'Job' },
      detail: {
        tags: ['projects'],
        description:
          'Updates the state of an existing Cloud Dataflow job. To update the state of an existing job, we recommend using `projects.locations.jobs.update` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.update` is not recommended, as you can only update the state of jobs that are running in `us-central1`.',
        operationId: 'dataflow.projects.locations.jobs.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/debug/getConfig',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsJobsDebugGetConfigParams,
      query: V1b3Model.dataflowProjectsLocationsJobsDebugGetConfigQuery,
      body: 'GetDebugConfigRequest',
      response: { 200: 'GetDebugConfigResponse' },
      detail: {
        tags: ['projects'],
        description: 'Get encoded debug configuration for component. Not cacheable.',
        operationId: 'dataflow.projects.locations.jobs.debug.getConfig',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/debug/sendCapture',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsJobsDebugSendCaptureParams,
      query: V1b3Model.dataflowProjectsLocationsJobsDebugSendCaptureQuery,
      body: 'SendDebugCaptureRequest',
      response: { 200: 'SendDebugCaptureResponse' },
      detail: {
        tags: ['projects'],
        description: 'Send encoded debug capture data for component.',
        operationId: 'dataflow.projects.locations.jobs.debug.sendCapture',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/executionDetails',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsJobsGetExecutionDetailsParams,
      query: V1b3Model.dataflowProjectsLocationsJobsGetExecutionDetailsQuery,
      response: { 200: 'JobExecutionDetails' },
      detail: {
        tags: ['projects'],
        description:
          'Request detailed information about the execution status of the job. EXPERIMENTAL. This API is subject to change or removal without notice.',
        operationId: 'dataflow.projects.locations.jobs.getExecutionDetails',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/messages',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsJobsMessagesListParams,
      query: V1b3Model.dataflowProjectsLocationsJobsMessagesListQuery,
      response: { 200: 'ListJobMessagesResponse' },
      detail: {
        tags: ['projects'],
        description:
          'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
        operationId: 'dataflow.projects.locations.jobs.messages.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/metrics',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsJobsGetMetricsParams,
      query: V1b3Model.dataflowProjectsLocationsJobsGetMetricsQuery,
      response: { 200: 'JobMetrics' },
      detail: {
        tags: ['projects'],
        description:
          'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.getMetrics` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.getMetrics` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
        operationId: 'dataflow.projects.locations.jobs.getMetrics',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/snapshots',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsJobsSnapshotsListParams,
      query: V1b3Model.dataflowProjectsLocationsJobsSnapshotsListQuery,
      response: { 200: 'ListSnapshotsResponse' },
      detail: {
        tags: ['projects'],
        description: 'Lists snapshots.',
        operationId: 'dataflow.projects.locations.jobs.snapshots.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/stages/:stageId/executionDetails',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsJobsStagesGetExecutionDetailsParams,
      query: V1b3Model.dataflowProjectsLocationsJobsStagesGetExecutionDetailsQuery,
      response: { 200: 'StageExecutionDetails' },
      detail: {
        tags: ['projects'],
        description:
          'Request detailed information about the execution status of a stage of the job. EXPERIMENTAL. This API is subject to change or removal without notice.',
        operationId: 'dataflow.projects.locations.jobs.stages.getExecutionDetails',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/workItems:lease',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsJobsWorkItemsLeaseParams,
      query: V1b3Model.dataflowProjectsLocationsJobsWorkItemsLeaseQuery,
      body: 'LeaseWorkItemRequest',
      response: { 200: 'LeaseWorkItemResponse' },
      detail: {
        tags: ['projects'],
        description: 'Leases a dataflow WorkItem to run.',
        operationId: 'dataflow.projects.locations.jobs.workItems.lease',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/workItems:reportStatus',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsJobsWorkItemsReportStatusParams,
      query: V1b3Model.dataflowProjectsLocationsJobsWorkItemsReportStatusQuery,
      body: 'ReportWorkItemStatusRequest',
      response: { 200: 'ReportWorkItemStatusResponse' },
      detail: {
        tags: ['projects'],
        description: 'Reports the status of dataflow WorkItems leased by a worker.',
        operationId: 'dataflow.projects.locations.jobs.workItems.reportStatus',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .get('/v1b3/projects/:projectId/locations/:location/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsLocationsSnapshotsListParams,
    query: V1b3Model.dataflowProjectsLocationsSnapshotsListQuery,
    response: { 200: 'ListSnapshotsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists snapshots.',
      operationId: 'dataflow.projects.locations.snapshots.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .get(
    '/v1b3/projects/:projectId/locations/:location/snapshots/:snapshotId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsSnapshotsGetParams,
      query: V1b3Model.dataflowProjectsLocationsSnapshotsGetQuery,
      response: { 200: 'Snapshot' },
      detail: {
        tags: ['projects'],
        description: 'Gets information about a snapshot.',
        operationId: 'dataflow.projects.locations.snapshots.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .delete(
    '/v1b3/projects/:projectId/locations/:location/snapshots/:snapshotId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsSnapshotsDeleteParams,
      query: V1b3Model.dataflowProjectsLocationsSnapshotsDeleteQuery,
      response: { 200: 'DeleteSnapshotResponse' },
      detail: {
        tags: ['projects'],
        description: 'Deletes a snapshot.',
        operationId: 'dataflow.projects.locations.snapshots.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/templates',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsTemplatesCreateParams,
      query: V1b3Model.dataflowProjectsLocationsTemplatesCreateQuery,
      body: 'CreateJobFromTemplateRequest',
      response: { 200: 'Job' },
      detail: {
        tags: ['projects'],
        description:
          'Creates a Cloud Dataflow job from a template. Do not enter confidential information when you supply string values using the API.',
        operationId: 'dataflow.projects.locations.templates.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .get('/v1b3/projects/:projectId/locations/:location/templates:get', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsLocationsTemplatesGetParams,
    query: V1b3Model.dataflowProjectsLocationsTemplatesGetQuery,
    response: { 200: 'GetTemplateResponse' },
    detail: {
      tags: ['projects'],
      description: 'Get the template associated with a template.',
      operationId: 'dataflow.projects.locations.templates.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post(
    '/v1b3/projects/:projectId/locations/:location/templates:launch',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1b3Model.dataflowProjectsLocationsTemplatesLaunchParams,
      query: V1b3Model.dataflowProjectsLocationsTemplatesLaunchQuery,
      body: 'LaunchTemplateParameters',
      response: { 200: 'LaunchTemplateResponse' },
      detail: {
        tags: ['projects'],
        description: 'Launch a template.',
        operationId: 'dataflow.projects.locations.templates.launch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
            Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
          },
        ],
      },
    },
  )
  .get('/v1b3/projects/:projectId/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsSnapshotsListParams,
    query: V1b3Model.dataflowProjectsSnapshotsListQuery,
    response: { 200: 'ListSnapshotsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists snapshots.',
      operationId: 'dataflow.projects.snapshots.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .delete('/v1b3/projects/:projectId/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsDeleteSnapshotsParams,
    query: V1b3Model.dataflowProjectsDeleteSnapshotsQuery,
    response: { 200: 'DeleteSnapshotResponse' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a snapshot.',
      operationId: 'dataflow.projects.deleteSnapshots',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .get('/v1b3/projects/:projectId/snapshots/:snapshotId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsSnapshotsGetParams,
    query: V1b3Model.dataflowProjectsSnapshotsGetQuery,
    response: { 200: 'Snapshot' },
    detail: {
      tags: ['projects'],
      description: 'Gets information about a snapshot.',
      operationId: 'dataflow.projects.snapshots.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post('/v1b3/projects/:projectId/templates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsTemplatesCreateParams,
    query: V1b3Model.dataflowProjectsTemplatesCreateQuery,
    body: 'CreateJobFromTemplateRequest',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a Cloud Dataflow job from a template. Do not enter confidential information when you supply string values using the API.',
      operationId: 'dataflow.projects.templates.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .get('/v1b3/projects/:projectId/templates:get', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsTemplatesGetParams,
    query: V1b3Model.dataflowProjectsTemplatesGetQuery,
    response: { 200: 'GetTemplateResponse' },
    detail: {
      tags: ['projects'],
      description: 'Get the template associated with a template.',
      operationId: 'dataflow.projects.templates.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post('/v1b3/projects/:projectId/templates:launch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1b3Model.dataflowProjectsTemplatesLaunchParams,
    query: V1b3Model.dataflowProjectsTemplatesLaunchQuery,
    body: 'LaunchTemplateParameters',
    response: { 200: 'LaunchTemplateResponse' },
    detail: {
      tags: ['projects'],
      description: 'Launch a template.',
      operationId: 'dataflow.projects.templates.launch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
