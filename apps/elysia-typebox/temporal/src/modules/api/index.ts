import { Elysia } from 'elysia'
import {
  ActivityExecutionInfoSchema,
  ActivityExecutionListInfoSchema,
  ActivityExecutionOutcomeSchema,
  ActivityFailureInfoSchema,
  ActivityOptionsSchema,
  ActivityPropertiesModifiedExternallyEventAttributesSchema,
  ActivityTaskCancelRequestedEventAttributesSchema,
  ActivityTaskCanceledEventAttributesSchema,
  ActivityTaskCompletedEventAttributesSchema,
  ActivityTaskFailedEventAttributesSchema,
  ActivityTaskScheduledEventAttributesSchema,
  ActivityTaskStartedEventAttributesSchema,
  ActivityTaskTimedOutEventAttributesSchema,
  ActivityTypeSchema,
  AlertSchema,
  ApplicationFailureInfoSchema,
  BackfillRequestSchema,
  BadBinariesSchema,
  BadBinaryInfoSchema,
  BatchOperationCancellationSchema,
  BatchOperationDeletionSchema,
  BatchOperationInfoSchema,
  BatchOperationResetSchema,
  BatchOperationResetActivitiesSchema,
  BatchOperationSignalSchema,
  BatchOperationTerminationSchema,
  BatchOperationUnpauseActivitiesSchema,
  BatchOperationUpdateActivityOptionsSchema,
  BatchOperationUpdateWorkflowExecutionOptionsSchema,
  BuildIdAssignmentRuleSchema,
  BuildIdReachabilitySchema,
  CalendarSpecSchema,
  CallbackSchema,
  CallbackInfoSchema,
  CallbackInternalSchema,
  CallbackNexusSchema,
  CanceledFailureInfoSchema,
  ChildWorkflowExecutionCanceledEventAttributesSchema,
  ChildWorkflowExecutionCompletedEventAttributesSchema,
  ChildWorkflowExecutionFailedEventAttributesSchema,
  ChildWorkflowExecutionFailureInfoSchema,
  ChildWorkflowExecutionStartedEventAttributesSchema,
  ChildWorkflowExecutionTerminatedEventAttributesSchema,
  ChildWorkflowExecutionTimedOutEventAttributesSchema,
  ClusterReplicationConfigSchema,
  CompatibleBuildIdRedirectRuleSchema,
  CompatibleVersionSetSchema,
  ComputeConfigSchema,
  ComputeConfigScalingGroupSchema,
  ComputeConfigScalingGroupSummarySchema,
  ComputeConfigScalingGroupUpdateSchema,
  ComputeConfigSummarySchema,
  ComputeProviderSchema,
  ComputeScalerSchema,
  ConfigMetadataSchema,
  CountActivityExecutionsResponseSchema,
  CountActivityExecutionsResponseAggregationGroupSchema,
  CountNexusOperationExecutionsResponseSchema,
  CountNexusOperationExecutionsResponseAggregationGroupSchema,
  CountSchedulesResponseSchema,
  CountSchedulesResponseAggregationGroupSchema,
  CountWorkflowExecutionsResponseSchema,
  CountWorkflowExecutionsResponseAggregationGroupSchema,
  CreateNexusEndpointRequestSchema,
  CreateNexusEndpointResponseSchema,
  CreateScheduleRequestSchema,
  CreateScheduleResponseSchema,
  CreateWorkerDeploymentRequestSchema,
  CreateWorkerDeploymentResponseSchema,
  CreateWorkerDeploymentVersionRequestSchema,
  CreateWorkerDeploymentVersionResponseSchema,
  CreateWorkflowRuleRequestSchema,
  CreateWorkflowRuleResponseSchema,
  DataBlobSchema,
  DeclinedTargetVersionUpgradeSchema,
  DeleteNexusEndpointResponseSchema,
  DeleteScheduleResponseSchema,
  DeleteWorkerDeploymentResponseSchema,
  DeleteWorkerDeploymentVersionResponseSchema,
  DeleteWorkflowRuleResponseSchema,
  DeploymentSchema,
  DeploymentInfoSchema,
  DeploymentInfoTaskQueueInfoSchema,
  DeploymentListInfoSchema,
  DeploymentTransitionSchema,
  DeploymentVersionTransitionSchema,
  DescribeActivityExecutionResponseSchema,
  DescribeBatchOperationResponseSchema,
  DescribeDeploymentResponseSchema,
  DescribeNamespaceResponseSchema,
  DescribeNexusOperationExecutionResponseSchema,
  DescribeScheduleResponseSchema,
  DescribeTaskQueueResponseSchema,
  DescribeTaskQueueResponseEffectiveRateLimitSchema,
  DescribeWorkerDeploymentResponseSchema,
  DescribeWorkerDeploymentVersionResponseSchema,
  DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema,
  DescribeWorkerResponseSchema,
  DescribeWorkflowExecutionResponseSchema,
  DescribeWorkflowRuleResponseSchema,
  EndpointSchema,
  EndpointSpecSchema,
  EndpointTargetSchema,
  EndpointTargetExternalSchema,
  EndpointTargetWorkerSchema,
  ExternalWorkflowExecutionCancelRequestedEventAttributesSchema,
  ExternalWorkflowExecutionSignaledEventAttributesSchema,
  FailoverStatusSchema,
  FailureSchema,
  FetchWorkerConfigRequestSchema,
  FetchWorkerConfigResponseSchema,
  GetClusterInfoResponseSchema,
  GetCurrentDeploymentResponseSchema,
  GetDeploymentReachabilityResponseSchema,
  GetNexusEndpointResponseSchema,
  GetSystemInfoResponseSchema,
  GetSystemInfoResponseCapabilitiesSchema,
  GetWorkerBuildIdCompatibilityResponseSchema,
  GetWorkerTaskReachabilityResponseSchema,
  GetWorkerVersioningRulesResponseSchema,
  GetWorkflowExecutionHistoryResponseSchema,
  GetWorkflowExecutionHistoryReverseResponseSchema,
  GoogleProtobufAnySchema,
  HeaderSchema,
  HistorySchema,
  HistoryEventSchema,
  InheritedAutoUpgradeInfoSchema,
  InputSchema,
  IntervalSpecSchema,
  LinkSchema,
  LinkActivitySchema,
  LinkBatchJobSchema,
  LinkNexusOperationSchema,
  LinkWorkflowEventSchema,
  ListActivityExecutionsResponseSchema,
  ListArchivedWorkflowExecutionsResponseSchema,
  ListBatchOperationsResponseSchema,
  ListDeploymentsResponseSchema,
  ListNamespacesResponseSchema,
  ListNexusEndpointsResponseSchema,
  ListNexusOperationExecutionsResponseSchema,
  ListScheduleMatchingTimesResponseSchema,
  ListSchedulesResponseSchema,
  ListSearchAttributesResponseSchema,
  ListWorkerDeploymentsResponseSchema,
  ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema,
  ListWorkersResponseSchema,
  ListWorkflowExecutionsResponseSchema,
  ListWorkflowRulesResponseSchema,
  MarkerRecordedEventAttributesSchema,
  MemoSchema,
  MessageSchema,
  MetaSchema,
  MeteringMetadataSchema,
  NamespaceConfigSchema,
  NamespaceInfoSchema,
  NamespaceInfoCapabilitiesSchema,
  NamespaceInfoLimitsSchema,
  NamespaceReplicationConfigSchema,
  NewWorkflowExecutionInfoSchema,
  NexusHandlerFailureInfoSchema,
  NexusOperationCancelRequestCompletedEventAttributesSchema,
  NexusOperationCancelRequestFailedEventAttributesSchema,
  NexusOperationCancelRequestedEventAttributesSchema,
  NexusOperationCanceledEventAttributesSchema,
  NexusOperationCancellationInfoSchema,
  NexusOperationCompletedEventAttributesSchema,
  NexusOperationExecutionCancellationInfoSchema,
  NexusOperationExecutionInfoSchema,
  NexusOperationExecutionListInfoSchema,
  NexusOperationFailedEventAttributesSchema,
  NexusOperationFailureInfoSchema,
  NexusOperationScheduledEventAttributesSchema,
  NexusOperationStartedEventAttributesSchema,
  NexusOperationTimedOutEventAttributesSchema,
  OnConflictOptionsSchema,
  OutcomeSchema,
  PatchScheduleRequestSchema,
  PatchScheduleResponseSchema,
  PauseActivityExecutionRequestSchema,
  PauseActivityExecutionResponseSchema,
  PauseActivityRequestSchema,
  PauseActivityResponseSchema,
  PauseInfoManualSchema,
  PauseInfoRuleSchema,
  PauseWorkflowExecutionRequestSchema,
  PauseWorkflowExecutionResponseSchema,
  PayloadSchema,
  PayloadsSchema,
  PendingActivityInfoSchema,
  PendingActivityInfoPauseInfoSchema,
  PendingChildExecutionInfoSchema,
  PendingNexusOperationInfoSchema,
  PendingWorkflowTaskInfoSchema,
  PluginInfoSchema,
  PollActivityExecutionResponseSchema,
  PollNexusOperationExecutionResponseSchema,
  PollWorkflowTaskQueueResponseSchema,
  PollerGroupInfoSchema,
  PollerInfoSchema,
  PollerScalingDecisionSchema,
  PostResetOperationSchema,
  PostResetOperationSignalWorkflowSchema,
  PostResetOperationUpdateWorkflowOptionsSchema,
  PrincipalSchema,
  PrioritySchema,
  QueryRejectedSchema,
  QueryWorkflowRequestSchema,
  QueryWorkflowResponseSchema,
  RampByPercentageSchema,
  RangeSchema,
  RateLimitSchema,
  RateLimitConfigSchema,
  RecordActivityTaskHeartbeatByIdRequestSchema,
  RecordActivityTaskHeartbeatByIdResponseSchema,
  RecordActivityTaskHeartbeatRequestSchema,
  RecordActivityTaskHeartbeatResponseSchema,
  RecordWorkerHeartbeatRequestSchema,
  RecordWorkerHeartbeatResponseSchema,
  RegisterNamespaceRequestSchema,
  RegisterNamespaceResponseSchema,
  ReleaseInfoSchema,
  RequestSchema,
  RequestCancelActivityExecutionRequestSchema,
  RequestCancelActivityExecutionResponseSchema,
  RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema,
  RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
  RequestCancelNexusOperationExecutionRequestSchema,
  RequestCancelNexusOperationExecutionResponseSchema,
  RequestCancelWorkflowExecutionRequestSchema,
  RequestCancelWorkflowExecutionResponseSchema,
  RequestIdInfoSchema,
  ResetActivityExecutionRequestSchema,
  ResetActivityExecutionResponseSchema,
  ResetActivityRequestSchema,
  ResetActivityResponseSchema,
  ResetOptionsSchema,
  ResetPointInfoSchema,
  ResetPointsSchema,
  ResetWorkflowExecutionRequestSchema,
  ResetWorkflowExecutionResponseSchema,
  ResetWorkflowFailureInfoSchema,
  RespondActivityTaskCanceledByIdRequestSchema,
  RespondActivityTaskCanceledByIdResponseSchema,
  RespondActivityTaskCanceledRequestSchema,
  RespondActivityTaskCanceledResponseSchema,
  RespondActivityTaskCompletedByIdRequestSchema,
  RespondActivityTaskCompletedByIdResponseSchema,
  RespondActivityTaskCompletedRequestSchema,
  RespondActivityTaskCompletedResponseSchema,
  RespondActivityTaskFailedByIdRequestSchema,
  RespondActivityTaskFailedByIdResponseSchema,
  RespondActivityTaskFailedRequestSchema,
  RespondActivityTaskFailedResponseSchema,
  RetryPolicySchema,
  RoutingConfigSchema,
  ScheduleSchema,
  ScheduleActionSchema,
  ScheduleActionResultSchema,
  ScheduleInfoSchema,
  ScheduleListEntrySchema,
  ScheduleListInfoSchema,
  SchedulePatchSchema,
  SchedulePoliciesSchema,
  ScheduleSpecSchema,
  ScheduleStateSchema,
  SearchAttributesSchema,
  ServerFailureInfoSchema,
  SetCurrentDeploymentRequestSchema,
  SetCurrentDeploymentResponseSchema,
  SetWorkerDeploymentCurrentVersionRequestSchema,
  SetWorkerDeploymentCurrentVersionResponseSchema,
  SetWorkerDeploymentManagerRequestSchema,
  SetWorkerDeploymentManagerResponseSchema,
  SetWorkerDeploymentRampingVersionRequestSchema,
  SetWorkerDeploymentRampingVersionResponseSchema,
  SignalExternalWorkflowExecutionFailedEventAttributesSchema,
  SignalExternalWorkflowExecutionInitiatedEventAttributesSchema,
  SignalWithStartWorkflowExecutionRequestSchema,
  SignalWithStartWorkflowExecutionResponseSchema,
  SignalWorkflowExecutionRequestSchema,
  SignalWorkflowExecutionResponseSchema,
  StartActivityExecutionRequestSchema,
  StartActivityExecutionResponseSchema,
  StartBatchOperationRequestSchema,
  StartBatchOperationResponseSchema,
  StartChildWorkflowExecutionFailedEventAttributesSchema,
  StartChildWorkflowExecutionInitiatedEventAttributesSchema,
  StartNexusOperationExecutionRequestSchema,
  StartNexusOperationExecutionResponseSchema,
  StartWorkflowExecutionRequestSchema,
  StartWorkflowExecutionResponseSchema,
  StatusSchema,
  StopBatchOperationRequestSchema,
  StopBatchOperationResponseSchema,
  StorageDriverInfoSchema,
  StructuredCalendarSpecSchema,
  TaskIdBlockSchema,
  TaskQueueSchema,
  TaskQueueConfigSchema,
  TaskQueueReachabilitySchema,
  TaskQueueStatsSchema,
  TaskQueueStatusSchema,
  TaskQueueTypeInfoSchema,
  TaskQueueVersionInfoSchema,
  TaskQueueVersioningInfoSchema,
  TerminateActivityExecutionRequestSchema,
  TerminateActivityExecutionResponseSchema,
  TerminateNexusOperationExecutionRequestSchema,
  TerminateNexusOperationExecutionResponseSchema,
  TerminateWorkflowExecutionRequestSchema,
  TerminateWorkflowExecutionResponseSchema,
  TerminatedFailureInfoSchema,
  TimeSkippingConfigSchema,
  TimeoutFailureInfoSchema,
  TimerCanceledEventAttributesSchema,
  TimerFiredEventAttributesSchema,
  TimerStartedEventAttributesSchema,
  TimestampedBuildIdAssignmentRuleSchema,
  TimestampedCompatibleBuildIdRedirectRuleSchema,
  TriggerImmediatelyRequestSchema,
  TriggerWorkflowRuleRequestSchema,
  TriggerWorkflowRuleResponseSchema,
  UnpauseActivityExecutionRequestSchema,
  UnpauseActivityExecutionResponseSchema,
  UnpauseActivityRequestSchema,
  UnpauseActivityResponseSchema,
  UnpauseWorkflowExecutionRequestSchema,
  UnpauseWorkflowExecutionResponseSchema,
  UpdateActivityExecutionOptionsRequestSchema,
  UpdateActivityExecutionOptionsResponseSchema,
  UpdateActivityOptionsRequestSchema,
  UpdateActivityOptionsResponseSchema,
  UpdateDeploymentMetadataSchema,
  UpdateNamespaceInfoSchema,
  UpdateNamespaceRequestSchema,
  UpdateNamespaceResponseSchema,
  UpdateNexusEndpointRequestSchema,
  UpdateNexusEndpointResponseSchema,
  UpdateRefSchema,
  UpdateScheduleRequestSchema,
  UpdateScheduleResponseSchema,
  UpdateTaskQueueConfigRequestSchema,
  UpdateTaskQueueConfigRequestRateLimitUpdateSchema,
  UpdateTaskQueueConfigResponseSchema,
  UpdateWorkerConfigRequestSchema,
  UpdateWorkerConfigResponseSchema,
  UpdateWorkerDeploymentVersionComputeConfigRequestSchema,
  UpdateWorkerDeploymentVersionComputeConfigResponseSchema,
  UpdateWorkerDeploymentVersionMetadataRequestSchema,
  UpdateWorkerDeploymentVersionMetadataResponseSchema,
  UpdateWorkflowExecutionOptionsRequestSchema,
  UpdateWorkflowExecutionOptionsResponseSchema,
  UpdateWorkflowExecutionRequestSchema,
  UpdateWorkflowExecutionResponseSchema,
  UpsertWorkflowSearchAttributesEventAttributesSchema,
  UserMetadataSchema,
  ValidateWorkerDeploymentVersionComputeConfigRequestSchema,
  ValidateWorkerDeploymentVersionComputeConfigResponseSchema,
  VersionDrainageInfoSchema,
  VersionInfoSchema,
  VersionMetadataSchema,
  VersioningOverrideSchema,
  VersioningOverridePinnedOverrideSchema,
  WaitPolicySchema,
  WorkerConfigSchema,
  WorkerConfigAutoscalingPollerBehaviorSchema,
  WorkerConfigSimplePollerBehaviorSchema,
  WorkerDeploymentInfoSchema,
  WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema,
  WorkerDeploymentOptionsSchema,
  WorkerDeploymentVersionSchema,
  WorkerDeploymentVersionInfoSchema,
  WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema,
  WorkerHeartbeatSchema,
  WorkerHostInfoSchema,
  WorkerInfoSchema,
  WorkerListInfoSchema,
  WorkerPollerInfoSchema,
  WorkerSelectorSchema,
  WorkerSlotsInfoSchema,
  WorkerVersionCapabilitiesSchema,
  WorkerVersionStampSchema,
  WorkflowEventEventReferenceSchema,
  WorkflowEventRequestIdReferenceSchema,
  WorkflowExecutionSchema,
  WorkflowExecutionCancelRequestedEventAttributesSchema,
  WorkflowExecutionCanceledEventAttributesSchema,
  WorkflowExecutionCompletedEventAttributesSchema,
  WorkflowExecutionConfigSchema,
  WorkflowExecutionContinuedAsNewEventAttributesSchema,
  WorkflowExecutionExtendedInfoSchema,
  WorkflowExecutionFailedEventAttributesSchema,
  WorkflowExecutionInfoSchema,
  WorkflowExecutionOptionsSchema,
  WorkflowExecutionOptionsUpdatedEventAttributesSchema,
  WorkflowExecutionPauseInfoSchema,
  WorkflowExecutionPausedEventAttributesSchema,
  WorkflowExecutionSignaledEventAttributesSchema,
  WorkflowExecutionStartedEventAttributesSchema,
  WorkflowExecutionTerminatedEventAttributesSchema,
  WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema,
  WorkflowExecutionTimedOutEventAttributesSchema,
  WorkflowExecutionUnpausedEventAttributesSchema,
  WorkflowExecutionUpdateAcceptedEventAttributesSchema,
  WorkflowExecutionUpdateAdmittedEventAttributesSchema,
  WorkflowExecutionUpdateCompletedEventAttributesSchema,
  WorkflowExecutionUpdateRejectedEventAttributesSchema,
  WorkflowExecutionVersioningInfoSchema,
  WorkflowPropertiesModifiedEventAttributesSchema,
  WorkflowPropertiesModifiedExternallyEventAttributesSchema,
  WorkflowQuerySchema,
  WorkflowRuleSchema,
  WorkflowRuleActionSchema,
  WorkflowRuleActionActionActivityPauseSchema,
  WorkflowRuleSpecSchema,
  WorkflowRuleSpecActivityStartingTriggerSchema,
  WorkflowTaskCompletedEventAttributesSchema,
  WorkflowTaskCompletedMetadataSchema,
  WorkflowTaskFailedEventAttributesSchema,
  WorkflowTaskScheduledEventAttributesSchema,
  WorkflowTaskStartedEventAttributesSchema,
  WorkflowTaskTimedOutEventAttributesSchema,
  WorkflowTypeSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ActivityExecutionInfo: ActivityExecutionInfoSchema,
    ActivityExecutionListInfo: ActivityExecutionListInfoSchema,
    ActivityExecutionOutcome: ActivityExecutionOutcomeSchema,
    ActivityFailureInfo: ActivityFailureInfoSchema,
    ActivityOptions: ActivityOptionsSchema,
    ActivityPropertiesModifiedExternallyEventAttributes:
      ActivityPropertiesModifiedExternallyEventAttributesSchema,
    ActivityTaskCancelRequestedEventAttributes: ActivityTaskCancelRequestedEventAttributesSchema,
    ActivityTaskCanceledEventAttributes: ActivityTaskCanceledEventAttributesSchema,
    ActivityTaskCompletedEventAttributes: ActivityTaskCompletedEventAttributesSchema,
    ActivityTaskFailedEventAttributes: ActivityTaskFailedEventAttributesSchema,
    ActivityTaskScheduledEventAttributes: ActivityTaskScheduledEventAttributesSchema,
    ActivityTaskStartedEventAttributes: ActivityTaskStartedEventAttributesSchema,
    ActivityTaskTimedOutEventAttributes: ActivityTaskTimedOutEventAttributesSchema,
    ActivityType: ActivityTypeSchema,
    Alert: AlertSchema,
    ApplicationFailureInfo: ApplicationFailureInfoSchema,
    BackfillRequest: BackfillRequestSchema,
    BadBinaries: BadBinariesSchema,
    BadBinaryInfo: BadBinaryInfoSchema,
    BatchOperationCancellation: BatchOperationCancellationSchema,
    BatchOperationDeletion: BatchOperationDeletionSchema,
    BatchOperationInfo: BatchOperationInfoSchema,
    BatchOperationReset: BatchOperationResetSchema,
    BatchOperationResetActivities: BatchOperationResetActivitiesSchema,
    BatchOperationSignal: BatchOperationSignalSchema,
    BatchOperationTermination: BatchOperationTerminationSchema,
    BatchOperationUnpauseActivities: BatchOperationUnpauseActivitiesSchema,
    BatchOperationUpdateActivityOptions: BatchOperationUpdateActivityOptionsSchema,
    BatchOperationUpdateWorkflowExecutionOptions:
      BatchOperationUpdateWorkflowExecutionOptionsSchema,
    BuildIdAssignmentRule: BuildIdAssignmentRuleSchema,
    BuildIdReachability: BuildIdReachabilitySchema,
    CalendarSpec: CalendarSpecSchema,
    Callback: CallbackSchema,
    CallbackInfo: CallbackInfoSchema,
    CallbackInternal: CallbackInternalSchema,
    CallbackNexus: CallbackNexusSchema,
    CanceledFailureInfo: CanceledFailureInfoSchema,
    ChildWorkflowExecutionCanceledEventAttributes:
      ChildWorkflowExecutionCanceledEventAttributesSchema,
    ChildWorkflowExecutionCompletedEventAttributes:
      ChildWorkflowExecutionCompletedEventAttributesSchema,
    ChildWorkflowExecutionFailedEventAttributes: ChildWorkflowExecutionFailedEventAttributesSchema,
    ChildWorkflowExecutionFailureInfo: ChildWorkflowExecutionFailureInfoSchema,
    ChildWorkflowExecutionStartedEventAttributes:
      ChildWorkflowExecutionStartedEventAttributesSchema,
    ChildWorkflowExecutionTerminatedEventAttributes:
      ChildWorkflowExecutionTerminatedEventAttributesSchema,
    ChildWorkflowExecutionTimedOutEventAttributes:
      ChildWorkflowExecutionTimedOutEventAttributesSchema,
    ClusterReplicationConfig: ClusterReplicationConfigSchema,
    CompatibleBuildIdRedirectRule: CompatibleBuildIdRedirectRuleSchema,
    CompatibleVersionSet: CompatibleVersionSetSchema,
    ComputeConfig: ComputeConfigSchema,
    ComputeConfigScalingGroup: ComputeConfigScalingGroupSchema,
    ComputeConfigScalingGroupSummary: ComputeConfigScalingGroupSummarySchema,
    ComputeConfigScalingGroupUpdate: ComputeConfigScalingGroupUpdateSchema,
    ComputeConfigSummary: ComputeConfigSummarySchema,
    ComputeProvider: ComputeProviderSchema,
    ComputeScaler: ComputeScalerSchema,
    ConfigMetadata: ConfigMetadataSchema,
    CountActivityExecutionsResponse: CountActivityExecutionsResponseSchema,
    CountActivityExecutionsResponseAggregationGroup:
      CountActivityExecutionsResponseAggregationGroupSchema,
    CountNexusOperationExecutionsResponse: CountNexusOperationExecutionsResponseSchema,
    CountNexusOperationExecutionsResponseAggregationGroup:
      CountNexusOperationExecutionsResponseAggregationGroupSchema,
    CountSchedulesResponse: CountSchedulesResponseSchema,
    CountSchedulesResponseAggregationGroup: CountSchedulesResponseAggregationGroupSchema,
    CountWorkflowExecutionsResponse: CountWorkflowExecutionsResponseSchema,
    CountWorkflowExecutionsResponseAggregationGroup:
      CountWorkflowExecutionsResponseAggregationGroupSchema,
    CreateNexusEndpointRequest: CreateNexusEndpointRequestSchema,
    CreateNexusEndpointResponse: CreateNexusEndpointResponseSchema,
    CreateScheduleRequest: CreateScheduleRequestSchema,
    CreateScheduleResponse: CreateScheduleResponseSchema,
    CreateWorkerDeploymentRequest: CreateWorkerDeploymentRequestSchema,
    CreateWorkerDeploymentResponse: CreateWorkerDeploymentResponseSchema,
    CreateWorkerDeploymentVersionRequest: CreateWorkerDeploymentVersionRequestSchema,
    CreateWorkerDeploymentVersionResponse: CreateWorkerDeploymentVersionResponseSchema,
    CreateWorkflowRuleRequest: CreateWorkflowRuleRequestSchema,
    CreateWorkflowRuleResponse: CreateWorkflowRuleResponseSchema,
    DataBlob: DataBlobSchema,
    DeclinedTargetVersionUpgrade: DeclinedTargetVersionUpgradeSchema,
    DeleteNexusEndpointResponse: DeleteNexusEndpointResponseSchema,
    DeleteScheduleResponse: DeleteScheduleResponseSchema,
    DeleteWorkerDeploymentResponse: DeleteWorkerDeploymentResponseSchema,
    DeleteWorkerDeploymentVersionResponse: DeleteWorkerDeploymentVersionResponseSchema,
    DeleteWorkflowRuleResponse: DeleteWorkflowRuleResponseSchema,
    Deployment: DeploymentSchema,
    DeploymentInfo: DeploymentInfoSchema,
    DeploymentInfoTaskQueueInfo: DeploymentInfoTaskQueueInfoSchema,
    DeploymentListInfo: DeploymentListInfoSchema,
    DeploymentTransition: DeploymentTransitionSchema,
    DeploymentVersionTransition: DeploymentVersionTransitionSchema,
    DescribeActivityExecutionResponse: DescribeActivityExecutionResponseSchema,
    DescribeBatchOperationResponse: DescribeBatchOperationResponseSchema,
    DescribeDeploymentResponse: DescribeDeploymentResponseSchema,
    DescribeNamespaceResponse: DescribeNamespaceResponseSchema,
    DescribeNexusOperationExecutionResponse: DescribeNexusOperationExecutionResponseSchema,
    DescribeScheduleResponse: DescribeScheduleResponseSchema,
    DescribeTaskQueueResponse: DescribeTaskQueueResponseSchema,
    DescribeTaskQueueResponseEffectiveRateLimit: DescribeTaskQueueResponseEffectiveRateLimitSchema,
    DescribeWorkerDeploymentResponse: DescribeWorkerDeploymentResponseSchema,
    DescribeWorkerDeploymentVersionResponse: DescribeWorkerDeploymentVersionResponseSchema,
    DescribeWorkerDeploymentVersionResponseVersionTaskQueue:
      DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema,
    DescribeWorkerResponse: DescribeWorkerResponseSchema,
    DescribeWorkflowExecutionResponse: DescribeWorkflowExecutionResponseSchema,
    DescribeWorkflowRuleResponse: DescribeWorkflowRuleResponseSchema,
    Endpoint: EndpointSchema,
    EndpointSpec: EndpointSpecSchema,
    EndpointTarget: EndpointTargetSchema,
    EndpointTargetExternal: EndpointTargetExternalSchema,
    EndpointTargetWorker: EndpointTargetWorkerSchema,
    ExternalWorkflowExecutionCancelRequestedEventAttributes:
      ExternalWorkflowExecutionCancelRequestedEventAttributesSchema,
    ExternalWorkflowExecutionSignaledEventAttributes:
      ExternalWorkflowExecutionSignaledEventAttributesSchema,
    FailoverStatus: FailoverStatusSchema,
    Failure: FailureSchema,
    FetchWorkerConfigRequest: FetchWorkerConfigRequestSchema,
    FetchWorkerConfigResponse: FetchWorkerConfigResponseSchema,
    GetClusterInfoResponse: GetClusterInfoResponseSchema,
    GetCurrentDeploymentResponse: GetCurrentDeploymentResponseSchema,
    GetDeploymentReachabilityResponse: GetDeploymentReachabilityResponseSchema,
    GetNexusEndpointResponse: GetNexusEndpointResponseSchema,
    GetSystemInfoResponse: GetSystemInfoResponseSchema,
    GetSystemInfoResponseCapabilities: GetSystemInfoResponseCapabilitiesSchema,
    GetWorkerBuildIdCompatibilityResponse: GetWorkerBuildIdCompatibilityResponseSchema,
    GetWorkerTaskReachabilityResponse: GetWorkerTaskReachabilityResponseSchema,
    GetWorkerVersioningRulesResponse: GetWorkerVersioningRulesResponseSchema,
    GetWorkflowExecutionHistoryResponse: GetWorkflowExecutionHistoryResponseSchema,
    GetWorkflowExecutionHistoryReverseResponse: GetWorkflowExecutionHistoryReverseResponseSchema,
    GoogleProtobufAny: GoogleProtobufAnySchema,
    Header: HeaderSchema,
    History: HistorySchema,
    HistoryEvent: HistoryEventSchema,
    InheritedAutoUpgradeInfo: InheritedAutoUpgradeInfoSchema,
    Input: InputSchema,
    IntervalSpec: IntervalSpecSchema,
    Link: LinkSchema,
    LinkActivity: LinkActivitySchema,
    LinkBatchJob: LinkBatchJobSchema,
    LinkNexusOperation: LinkNexusOperationSchema,
    LinkWorkflowEvent: LinkWorkflowEventSchema,
    ListActivityExecutionsResponse: ListActivityExecutionsResponseSchema,
    ListArchivedWorkflowExecutionsResponse: ListArchivedWorkflowExecutionsResponseSchema,
    ListBatchOperationsResponse: ListBatchOperationsResponseSchema,
    ListDeploymentsResponse: ListDeploymentsResponseSchema,
    ListNamespacesResponse: ListNamespacesResponseSchema,
    ListNexusEndpointsResponse: ListNexusEndpointsResponseSchema,
    ListNexusOperationExecutionsResponse: ListNexusOperationExecutionsResponseSchema,
    ListScheduleMatchingTimesResponse: ListScheduleMatchingTimesResponseSchema,
    ListSchedulesResponse: ListSchedulesResponseSchema,
    ListSearchAttributesResponse: ListSearchAttributesResponseSchema,
    ListWorkerDeploymentsResponse: ListWorkerDeploymentsResponseSchema,
    ListWorkerDeploymentsResponseWorkerDeploymentSummary:
      ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema,
    ListWorkersResponse: ListWorkersResponseSchema,
    ListWorkflowExecutionsResponse: ListWorkflowExecutionsResponseSchema,
    ListWorkflowRulesResponse: ListWorkflowRulesResponseSchema,
    MarkerRecordedEventAttributes: MarkerRecordedEventAttributesSchema,
    Memo: MemoSchema,
    Message: MessageSchema,
    Meta: MetaSchema,
    MeteringMetadata: MeteringMetadataSchema,
    NamespaceConfig: NamespaceConfigSchema,
    NamespaceInfo: NamespaceInfoSchema,
    NamespaceInfoCapabilities: NamespaceInfoCapabilitiesSchema,
    NamespaceInfoLimits: NamespaceInfoLimitsSchema,
    NamespaceReplicationConfig: NamespaceReplicationConfigSchema,
    NewWorkflowExecutionInfo: NewWorkflowExecutionInfoSchema,
    NexusHandlerFailureInfo: NexusHandlerFailureInfoSchema,
    NexusOperationCancelRequestCompletedEventAttributes:
      NexusOperationCancelRequestCompletedEventAttributesSchema,
    NexusOperationCancelRequestFailedEventAttributes:
      NexusOperationCancelRequestFailedEventAttributesSchema,
    NexusOperationCancelRequestedEventAttributes:
      NexusOperationCancelRequestedEventAttributesSchema,
    NexusOperationCanceledEventAttributes: NexusOperationCanceledEventAttributesSchema,
    NexusOperationCancellationInfo: NexusOperationCancellationInfoSchema,
    NexusOperationCompletedEventAttributes: NexusOperationCompletedEventAttributesSchema,
    NexusOperationExecutionCancellationInfo: NexusOperationExecutionCancellationInfoSchema,
    NexusOperationExecutionInfo: NexusOperationExecutionInfoSchema,
    NexusOperationExecutionListInfo: NexusOperationExecutionListInfoSchema,
    NexusOperationFailedEventAttributes: NexusOperationFailedEventAttributesSchema,
    NexusOperationFailureInfo: NexusOperationFailureInfoSchema,
    NexusOperationScheduledEventAttributes: NexusOperationScheduledEventAttributesSchema,
    NexusOperationStartedEventAttributes: NexusOperationStartedEventAttributesSchema,
    NexusOperationTimedOutEventAttributes: NexusOperationTimedOutEventAttributesSchema,
    OnConflictOptions: OnConflictOptionsSchema,
    Outcome: OutcomeSchema,
    PatchScheduleRequest: PatchScheduleRequestSchema,
    PatchScheduleResponse: PatchScheduleResponseSchema,
    PauseActivityExecutionRequest: PauseActivityExecutionRequestSchema,
    PauseActivityExecutionResponse: PauseActivityExecutionResponseSchema,
    PauseActivityRequest: PauseActivityRequestSchema,
    PauseActivityResponse: PauseActivityResponseSchema,
    PauseInfoManual: PauseInfoManualSchema,
    PauseInfoRule: PauseInfoRuleSchema,
    PauseWorkflowExecutionRequest: PauseWorkflowExecutionRequestSchema,
    PauseWorkflowExecutionResponse: PauseWorkflowExecutionResponseSchema,
    Payload: PayloadSchema,
    Payloads: PayloadsSchema,
    PendingActivityInfo: PendingActivityInfoSchema,
    PendingActivityInfoPauseInfo: PendingActivityInfoPauseInfoSchema,
    PendingChildExecutionInfo: PendingChildExecutionInfoSchema,
    PendingNexusOperationInfo: PendingNexusOperationInfoSchema,
    PendingWorkflowTaskInfo: PendingWorkflowTaskInfoSchema,
    PluginInfo: PluginInfoSchema,
    PollActivityExecutionResponse: PollActivityExecutionResponseSchema,
    PollNexusOperationExecutionResponse: PollNexusOperationExecutionResponseSchema,
    PollWorkflowTaskQueueResponse: PollWorkflowTaskQueueResponseSchema,
    PollerGroupInfo: PollerGroupInfoSchema,
    PollerInfo: PollerInfoSchema,
    PollerScalingDecision: PollerScalingDecisionSchema,
    PostResetOperation: PostResetOperationSchema,
    PostResetOperationSignalWorkflow: PostResetOperationSignalWorkflowSchema,
    PostResetOperationUpdateWorkflowOptions: PostResetOperationUpdateWorkflowOptionsSchema,
    Principal: PrincipalSchema,
    Priority: PrioritySchema,
    QueryRejected: QueryRejectedSchema,
    QueryWorkflowRequest: QueryWorkflowRequestSchema,
    QueryWorkflowResponse: QueryWorkflowResponseSchema,
    RampByPercentage: RampByPercentageSchema,
    Range: RangeSchema,
    RateLimit: RateLimitSchema,
    RateLimitConfig: RateLimitConfigSchema,
    RecordActivityTaskHeartbeatByIdRequest: RecordActivityTaskHeartbeatByIdRequestSchema,
    RecordActivityTaskHeartbeatByIdResponse: RecordActivityTaskHeartbeatByIdResponseSchema,
    RecordActivityTaskHeartbeatRequest: RecordActivityTaskHeartbeatRequestSchema,
    RecordActivityTaskHeartbeatResponse: RecordActivityTaskHeartbeatResponseSchema,
    RecordWorkerHeartbeatRequest: RecordWorkerHeartbeatRequestSchema,
    RecordWorkerHeartbeatResponse: RecordWorkerHeartbeatResponseSchema,
    RegisterNamespaceRequest: RegisterNamespaceRequestSchema,
    RegisterNamespaceResponse: RegisterNamespaceResponseSchema,
    ReleaseInfo: ReleaseInfoSchema,
    Request: RequestSchema,
    RequestCancelActivityExecutionRequest: RequestCancelActivityExecutionRequestSchema,
    RequestCancelActivityExecutionResponse: RequestCancelActivityExecutionResponseSchema,
    RequestCancelExternalWorkflowExecutionFailedEventAttributes:
      RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema,
    RequestCancelExternalWorkflowExecutionInitiatedEventAttributes:
      RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
    RequestCancelNexusOperationExecutionRequest: RequestCancelNexusOperationExecutionRequestSchema,
    RequestCancelNexusOperationExecutionResponse:
      RequestCancelNexusOperationExecutionResponseSchema,
    RequestCancelWorkflowExecutionRequest: RequestCancelWorkflowExecutionRequestSchema,
    RequestCancelWorkflowExecutionResponse: RequestCancelWorkflowExecutionResponseSchema,
    RequestIdInfo: RequestIdInfoSchema,
    ResetActivityExecutionRequest: ResetActivityExecutionRequestSchema,
    ResetActivityExecutionResponse: ResetActivityExecutionResponseSchema,
    ResetActivityRequest: ResetActivityRequestSchema,
    ResetActivityResponse: ResetActivityResponseSchema,
    ResetOptions: ResetOptionsSchema,
    ResetPointInfo: ResetPointInfoSchema,
    ResetPoints: ResetPointsSchema,
    ResetWorkflowExecutionRequest: ResetWorkflowExecutionRequestSchema,
    ResetWorkflowExecutionResponse: ResetWorkflowExecutionResponseSchema,
    ResetWorkflowFailureInfo: ResetWorkflowFailureInfoSchema,
    RespondActivityTaskCanceledByIdRequest: RespondActivityTaskCanceledByIdRequestSchema,
    RespondActivityTaskCanceledByIdResponse: RespondActivityTaskCanceledByIdResponseSchema,
    RespondActivityTaskCanceledRequest: RespondActivityTaskCanceledRequestSchema,
    RespondActivityTaskCanceledResponse: RespondActivityTaskCanceledResponseSchema,
    RespondActivityTaskCompletedByIdRequest: RespondActivityTaskCompletedByIdRequestSchema,
    RespondActivityTaskCompletedByIdResponse: RespondActivityTaskCompletedByIdResponseSchema,
    RespondActivityTaskCompletedRequest: RespondActivityTaskCompletedRequestSchema,
    RespondActivityTaskCompletedResponse: RespondActivityTaskCompletedResponseSchema,
    RespondActivityTaskFailedByIdRequest: RespondActivityTaskFailedByIdRequestSchema,
    RespondActivityTaskFailedByIdResponse: RespondActivityTaskFailedByIdResponseSchema,
    RespondActivityTaskFailedRequest: RespondActivityTaskFailedRequestSchema,
    RespondActivityTaskFailedResponse: RespondActivityTaskFailedResponseSchema,
    RetryPolicy: RetryPolicySchema,
    RoutingConfig: RoutingConfigSchema,
    Schedule: ScheduleSchema,
    ScheduleAction: ScheduleActionSchema,
    ScheduleActionResult: ScheduleActionResultSchema,
    ScheduleInfo: ScheduleInfoSchema,
    ScheduleListEntry: ScheduleListEntrySchema,
    ScheduleListInfo: ScheduleListInfoSchema,
    SchedulePatch: SchedulePatchSchema,
    SchedulePolicies: SchedulePoliciesSchema,
    ScheduleSpec: ScheduleSpecSchema,
    ScheduleState: ScheduleStateSchema,
    SearchAttributes: SearchAttributesSchema,
    ServerFailureInfo: ServerFailureInfoSchema,
    SetCurrentDeploymentRequest: SetCurrentDeploymentRequestSchema,
    SetCurrentDeploymentResponse: SetCurrentDeploymentResponseSchema,
    SetWorkerDeploymentCurrentVersionRequest: SetWorkerDeploymentCurrentVersionRequestSchema,
    SetWorkerDeploymentCurrentVersionResponse: SetWorkerDeploymentCurrentVersionResponseSchema,
    SetWorkerDeploymentManagerRequest: SetWorkerDeploymentManagerRequestSchema,
    SetWorkerDeploymentManagerResponse: SetWorkerDeploymentManagerResponseSchema,
    SetWorkerDeploymentRampingVersionRequest: SetWorkerDeploymentRampingVersionRequestSchema,
    SetWorkerDeploymentRampingVersionResponse: SetWorkerDeploymentRampingVersionResponseSchema,
    SignalExternalWorkflowExecutionFailedEventAttributes:
      SignalExternalWorkflowExecutionFailedEventAttributesSchema,
    SignalExternalWorkflowExecutionInitiatedEventAttributes:
      SignalExternalWorkflowExecutionInitiatedEventAttributesSchema,
    SignalWithStartWorkflowExecutionRequest: SignalWithStartWorkflowExecutionRequestSchema,
    SignalWithStartWorkflowExecutionResponse: SignalWithStartWorkflowExecutionResponseSchema,
    SignalWorkflowExecutionRequest: SignalWorkflowExecutionRequestSchema,
    SignalWorkflowExecutionResponse: SignalWorkflowExecutionResponseSchema,
    StartActivityExecutionRequest: StartActivityExecutionRequestSchema,
    StartActivityExecutionResponse: StartActivityExecutionResponseSchema,
    StartBatchOperationRequest: StartBatchOperationRequestSchema,
    StartBatchOperationResponse: StartBatchOperationResponseSchema,
    StartChildWorkflowExecutionFailedEventAttributes:
      StartChildWorkflowExecutionFailedEventAttributesSchema,
    StartChildWorkflowExecutionInitiatedEventAttributes:
      StartChildWorkflowExecutionInitiatedEventAttributesSchema,
    StartNexusOperationExecutionRequest: StartNexusOperationExecutionRequestSchema,
    StartNexusOperationExecutionResponse: StartNexusOperationExecutionResponseSchema,
    StartWorkflowExecutionRequest: StartWorkflowExecutionRequestSchema,
    StartWorkflowExecutionResponse: StartWorkflowExecutionResponseSchema,
    Status: StatusSchema,
    StopBatchOperationRequest: StopBatchOperationRequestSchema,
    StopBatchOperationResponse: StopBatchOperationResponseSchema,
    StorageDriverInfo: StorageDriverInfoSchema,
    StructuredCalendarSpec: StructuredCalendarSpecSchema,
    TaskIdBlock: TaskIdBlockSchema,
    TaskQueue: TaskQueueSchema,
    TaskQueueConfig: TaskQueueConfigSchema,
    TaskQueueReachability: TaskQueueReachabilitySchema,
    TaskQueueStats: TaskQueueStatsSchema,
    TaskQueueStatus: TaskQueueStatusSchema,
    TaskQueueTypeInfo: TaskQueueTypeInfoSchema,
    TaskQueueVersionInfo: TaskQueueVersionInfoSchema,
    TaskQueueVersioningInfo: TaskQueueVersioningInfoSchema,
    TerminateActivityExecutionRequest: TerminateActivityExecutionRequestSchema,
    TerminateActivityExecutionResponse: TerminateActivityExecutionResponseSchema,
    TerminateNexusOperationExecutionRequest: TerminateNexusOperationExecutionRequestSchema,
    TerminateNexusOperationExecutionResponse: TerminateNexusOperationExecutionResponseSchema,
    TerminateWorkflowExecutionRequest: TerminateWorkflowExecutionRequestSchema,
    TerminateWorkflowExecutionResponse: TerminateWorkflowExecutionResponseSchema,
    TerminatedFailureInfo: TerminatedFailureInfoSchema,
    TimeSkippingConfig: TimeSkippingConfigSchema,
    TimeoutFailureInfo: TimeoutFailureInfoSchema,
    TimerCanceledEventAttributes: TimerCanceledEventAttributesSchema,
    TimerFiredEventAttributes: TimerFiredEventAttributesSchema,
    TimerStartedEventAttributes: TimerStartedEventAttributesSchema,
    TimestampedBuildIdAssignmentRule: TimestampedBuildIdAssignmentRuleSchema,
    TimestampedCompatibleBuildIdRedirectRule: TimestampedCompatibleBuildIdRedirectRuleSchema,
    TriggerImmediatelyRequest: TriggerImmediatelyRequestSchema,
    TriggerWorkflowRuleRequest: TriggerWorkflowRuleRequestSchema,
    TriggerWorkflowRuleResponse: TriggerWorkflowRuleResponseSchema,
    UnpauseActivityExecutionRequest: UnpauseActivityExecutionRequestSchema,
    UnpauseActivityExecutionResponse: UnpauseActivityExecutionResponseSchema,
    UnpauseActivityRequest: UnpauseActivityRequestSchema,
    UnpauseActivityResponse: UnpauseActivityResponseSchema,
    UnpauseWorkflowExecutionRequest: UnpauseWorkflowExecutionRequestSchema,
    UnpauseWorkflowExecutionResponse: UnpauseWorkflowExecutionResponseSchema,
    UpdateActivityExecutionOptionsRequest: UpdateActivityExecutionOptionsRequestSchema,
    UpdateActivityExecutionOptionsResponse: UpdateActivityExecutionOptionsResponseSchema,
    UpdateActivityOptionsRequest: UpdateActivityOptionsRequestSchema,
    UpdateActivityOptionsResponse: UpdateActivityOptionsResponseSchema,
    UpdateDeploymentMetadata: UpdateDeploymentMetadataSchema,
    UpdateNamespaceInfo: UpdateNamespaceInfoSchema,
    UpdateNamespaceRequest: UpdateNamespaceRequestSchema,
    UpdateNamespaceResponse: UpdateNamespaceResponseSchema,
    UpdateNexusEndpointRequest: UpdateNexusEndpointRequestSchema,
    UpdateNexusEndpointResponse: UpdateNexusEndpointResponseSchema,
    UpdateRef: UpdateRefSchema,
    UpdateScheduleRequest: UpdateScheduleRequestSchema,
    UpdateScheduleResponse: UpdateScheduleResponseSchema,
    UpdateTaskQueueConfigRequest: UpdateTaskQueueConfigRequestSchema,
    UpdateTaskQueueConfigRequestRateLimitUpdate: UpdateTaskQueueConfigRequestRateLimitUpdateSchema,
    UpdateTaskQueueConfigResponse: UpdateTaskQueueConfigResponseSchema,
    UpdateWorkerConfigRequest: UpdateWorkerConfigRequestSchema,
    UpdateWorkerConfigResponse: UpdateWorkerConfigResponseSchema,
    UpdateWorkerDeploymentVersionComputeConfigRequest:
      UpdateWorkerDeploymentVersionComputeConfigRequestSchema,
    UpdateWorkerDeploymentVersionComputeConfigResponse:
      UpdateWorkerDeploymentVersionComputeConfigResponseSchema,
    UpdateWorkerDeploymentVersionMetadataRequest:
      UpdateWorkerDeploymentVersionMetadataRequestSchema,
    UpdateWorkerDeploymentVersionMetadataResponse:
      UpdateWorkerDeploymentVersionMetadataResponseSchema,
    UpdateWorkflowExecutionOptionsRequest: UpdateWorkflowExecutionOptionsRequestSchema,
    UpdateWorkflowExecutionOptionsResponse: UpdateWorkflowExecutionOptionsResponseSchema,
    UpdateWorkflowExecutionRequest: UpdateWorkflowExecutionRequestSchema,
    UpdateWorkflowExecutionResponse: UpdateWorkflowExecutionResponseSchema,
    UpsertWorkflowSearchAttributesEventAttributes:
      UpsertWorkflowSearchAttributesEventAttributesSchema,
    UserMetadata: UserMetadataSchema,
    ValidateWorkerDeploymentVersionComputeConfigRequest:
      ValidateWorkerDeploymentVersionComputeConfigRequestSchema,
    ValidateWorkerDeploymentVersionComputeConfigResponse:
      ValidateWorkerDeploymentVersionComputeConfigResponseSchema,
    VersionDrainageInfo: VersionDrainageInfoSchema,
    VersionInfo: VersionInfoSchema,
    VersionMetadata: VersionMetadataSchema,
    VersioningOverride: VersioningOverrideSchema,
    VersioningOverridePinnedOverride: VersioningOverridePinnedOverrideSchema,
    WaitPolicy: WaitPolicySchema,
    WorkerConfig: WorkerConfigSchema,
    WorkerConfigAutoscalingPollerBehavior: WorkerConfigAutoscalingPollerBehaviorSchema,
    WorkerConfigSimplePollerBehavior: WorkerConfigSimplePollerBehaviorSchema,
    WorkerDeploymentInfo: WorkerDeploymentInfoSchema,
    WorkerDeploymentInfoWorkerDeploymentVersionSummary:
      WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema,
    WorkerDeploymentOptions: WorkerDeploymentOptionsSchema,
    WorkerDeploymentVersion: WorkerDeploymentVersionSchema,
    WorkerDeploymentVersionInfo: WorkerDeploymentVersionInfoSchema,
    WorkerDeploymentVersionInfoVersionTaskQueueInfo:
      WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema,
    WorkerHeartbeat: WorkerHeartbeatSchema,
    WorkerHostInfo: WorkerHostInfoSchema,
    WorkerInfo: WorkerInfoSchema,
    WorkerListInfo: WorkerListInfoSchema,
    WorkerPollerInfo: WorkerPollerInfoSchema,
    WorkerSelector: WorkerSelectorSchema,
    WorkerSlotsInfo: WorkerSlotsInfoSchema,
    WorkerVersionCapabilities: WorkerVersionCapabilitiesSchema,
    WorkerVersionStamp: WorkerVersionStampSchema,
    WorkflowEventEventReference: WorkflowEventEventReferenceSchema,
    WorkflowEventRequestIdReference: WorkflowEventRequestIdReferenceSchema,
    WorkflowExecution: WorkflowExecutionSchema,
    WorkflowExecutionCancelRequestedEventAttributes:
      WorkflowExecutionCancelRequestedEventAttributesSchema,
    WorkflowExecutionCanceledEventAttributes: WorkflowExecutionCanceledEventAttributesSchema,
    WorkflowExecutionCompletedEventAttributes: WorkflowExecutionCompletedEventAttributesSchema,
    WorkflowExecutionConfig: WorkflowExecutionConfigSchema,
    WorkflowExecutionContinuedAsNewEventAttributes:
      WorkflowExecutionContinuedAsNewEventAttributesSchema,
    WorkflowExecutionExtendedInfo: WorkflowExecutionExtendedInfoSchema,
    WorkflowExecutionFailedEventAttributes: WorkflowExecutionFailedEventAttributesSchema,
    WorkflowExecutionInfo: WorkflowExecutionInfoSchema,
    WorkflowExecutionOptions: WorkflowExecutionOptionsSchema,
    WorkflowExecutionOptionsUpdatedEventAttributes:
      WorkflowExecutionOptionsUpdatedEventAttributesSchema,
    WorkflowExecutionPauseInfo: WorkflowExecutionPauseInfoSchema,
    WorkflowExecutionPausedEventAttributes: WorkflowExecutionPausedEventAttributesSchema,
    WorkflowExecutionSignaledEventAttributes: WorkflowExecutionSignaledEventAttributesSchema,
    WorkflowExecutionStartedEventAttributes: WorkflowExecutionStartedEventAttributesSchema,
    WorkflowExecutionTerminatedEventAttributes: WorkflowExecutionTerminatedEventAttributesSchema,
    WorkflowExecutionTimeSkippingTransitionedEventAttributes:
      WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema,
    WorkflowExecutionTimedOutEventAttributes: WorkflowExecutionTimedOutEventAttributesSchema,
    WorkflowExecutionUnpausedEventAttributes: WorkflowExecutionUnpausedEventAttributesSchema,
    WorkflowExecutionUpdateAcceptedEventAttributes:
      WorkflowExecutionUpdateAcceptedEventAttributesSchema,
    WorkflowExecutionUpdateAdmittedEventAttributes:
      WorkflowExecutionUpdateAdmittedEventAttributesSchema,
    WorkflowExecutionUpdateCompletedEventAttributes:
      WorkflowExecutionUpdateCompletedEventAttributesSchema,
    WorkflowExecutionUpdateRejectedEventAttributes:
      WorkflowExecutionUpdateRejectedEventAttributesSchema,
    WorkflowExecutionVersioningInfo: WorkflowExecutionVersioningInfoSchema,
    WorkflowPropertiesModifiedEventAttributes: WorkflowPropertiesModifiedEventAttributesSchema,
    WorkflowPropertiesModifiedExternallyEventAttributes:
      WorkflowPropertiesModifiedExternallyEventAttributesSchema,
    WorkflowQuery: WorkflowQuerySchema,
    WorkflowRule: WorkflowRuleSchema,
    WorkflowRuleAction: WorkflowRuleActionSchema,
    WorkflowRuleActionActionActivityPause: WorkflowRuleActionActionActivityPauseSchema,
    WorkflowRuleSpec: WorkflowRuleSpecSchema,
    WorkflowRuleSpecActivityStartingTrigger: WorkflowRuleSpecActivityStartingTriggerSchema,
    WorkflowTaskCompletedEventAttributes: WorkflowTaskCompletedEventAttributesSchema,
    WorkflowTaskCompletedMetadata: WorkflowTaskCompletedMetadataSchema,
    WorkflowTaskFailedEventAttributes: WorkflowTaskFailedEventAttributesSchema,
    WorkflowTaskScheduledEventAttributes: WorkflowTaskScheduledEventAttributesSchema,
    WorkflowTaskStartedEventAttributes: WorkflowTaskStartedEventAttributesSchema,
    WorkflowTaskTimedOutEventAttributes: WorkflowTaskTimedOutEventAttributesSchema,
    WorkflowType: WorkflowTypeSchema,
  })
  .get('/api/v1/cluster-info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetClusterInfoResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'GetClusterInfo returns information about temporal cluster',
      operationId: 'GetClusterInfo',
    },
  })
  .get('/api/v1/namespaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListNamespacesQuery,
    response: { 200: 'ListNamespacesResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'ListNamespaces returns the information and configuration for all namespaces.',
      operationId: 'ListNamespaces',
    },
  })
  .post('/api/v1/namespaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegisterNamespaceRequest',
    response: { 200: 'RegisterNamespaceResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'RegisterNamespace creates a new namespace which can be used as a container for all resources.\n\n A Namespace is a top level entity within Temporal, and is used as a container for resources\n like workflow executions, task queues, etc. A Namespace acts as a sandbox and provides\n isolation for all resources within the namespace. All resources belongs to exactly one\n namespace.',
      operationId: 'RegisterNamespace',
    },
  })
  .get('/api/v1/namespaces/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DescribeNamespaceParams,
    query: ApiModel.DescribeNamespaceQuery,
    response: { 200: 'DescribeNamespaceResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'DescribeNamespace returns the information and configuration for a registered namespace.',
      operationId: 'DescribeNamespace',
    },
  })
  .get('/api/v1/namespaces/:namespace/activities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListActivityExecutionsParams,
    query: ApiModel.ListActivityExecutionsQuery,
    response: { 200: 'ListActivityExecutionsResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'ListActivityExecutions is a visibility API to list activity executions in a specific namespace.',
      operationId: 'ListActivityExecutions',
    },
  })
  .post('/api/v1/namespaces/:namespace/activities-deprecated/pause', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PauseActivityParams,
    body: 'PauseActivityRequest',
    response: { 200: 'PauseActivityResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        "PauseActivity pauses the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be paused\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n - The activity should respond to the cancellation accordingly.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type\n This API will be deprecated soon and replaced with a newer PauseActivityExecution that is better named and\n structured to work well for standalone activities.",
      operationId: 'PauseActivity',
    },
  })
  .post('/api/v1/namespaces/:namespace/activities-deprecated/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ResetActivityParams,
    body: 'ResetActivityRequest',
    response: { 200: 'ResetActivityResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        "ResetActivity resets the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be reset.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag),\n\n Flags:\n\n 'jitter': the activity will be scheduled at a random time within the jitter duration.\n If the activity currently paused it will be unpaused, unless 'keep_paused' flag is provided.\n 'reset_heartbeats': the activity heartbeat timer and heartbeats will be reset.\n 'keep_paused': if the activity is paused, it will remain paused.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.\n This API will be deprecated soon and replaced with a newer ResetActivityExecution that is better named and\n structured to work well for standalone activities.",
      operationId: 'ResetActivity',
    },
  })
  .post('/api/v1/namespaces/:namespace/activities-deprecated/unpause', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UnpauseActivityParams,
    body: 'UnpauseActivityRequest',
    response: { 200: 'UnpauseActivityResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        "UnpauseActivity unpauses the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be unpaused.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Flags:\n 'jitter': the activity will be scheduled at a random time within the jitter duration.\n 'reset_attempts': the number of attempts will be reset.\n 'reset_heartbeat': the activity heartbeat timer and heartbeats will be reset.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type\n This API will be deprecated soon and replaced with a newer UnpauseActivityExecution that is better named and\n structured to work well for standalone activities.",
      operationId: 'UnpauseActivity',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/update-options',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateActivityOptionsParams,
      body: 'UpdateActivityOptionsRequest',
      response: { 200: 'UpdateActivityOptionsResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'UpdateActivityOptions is called by the client to update the options of an activity by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be updated.\n This API will be deprecated soon and replaced with a newer UpdateActivityExecutionOptions that is better named and\n structured to work well for standalone activities.',
        operationId: 'UpdateActivityOptions',
      },
    },
  )
  .get('/api/v1/namespaces/:namespace/activities/:activityId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DescribeActivityExecutionParams,
    query: ApiModel.DescribeActivityExecutionQuery,
    response: { 200: 'DescribeActivityExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'DescribeActivityExecution returns information about an activity execution.\n It can be used to:\n - Get current activity info without waiting\n - Long-poll for next state change and return new activity info\n Response can optionally include activity input or outcome (if the activity has completed).',
      operationId: 'DescribeActivityExecution',
    },
  })
  .post('/api/v1/namespaces/:namespace/activities/:activityId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.StartActivityExecutionParams,
    body: 'StartActivityExecutionRequest',
    response: { 200: 'StartActivityExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'StartActivityExecution starts a new activity execution.\n\n Returns an `ActivityExecutionAlreadyStarted` error if an instance already exists with same activity ID in this namespace\n unless permitted by the specified ID conflict policy.',
      operationId: 'StartActivityExecution',
    },
  })
  .post('/api/v1/namespaces/:namespace/activities/:activityId/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RequestCancelActivityExecutionParams,
    body: 'RequestCancelActivityExecutionRequest',
    response: { 200: 'RequestCancelActivityExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'RequestCancelActivityExecution requests cancellation of an activity execution.\n\n Cancellation is cooperative: this call records the request, but the activity must detect and\n acknowledge it for the activity to reach CANCELED status. The cancellation signal is\n delivered via `cancel_requested` in the heartbeat response; SDKs surface this via\n language-idiomatic mechanisms (context cancellation, exceptions, abort signals).',
      operationId: 'RequestCancelActivityExecution',
    },
  })
  .post('/api/v1/namespaces/:namespace/activities/:activityId/complete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RespondActivityTaskCompletedByIdParams,
    body: 'RespondActivityTaskCompletedByIdRequest',
    response: { 200: 'RespondActivityTaskCompletedByIdResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCompleted`. This version allows clients to record completions by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
      operationId: 'RespondActivityTaskCompletedById',
    },
  })
  .post('/api/v1/namespaces/:namespace/activities/:activityId/fail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RespondActivityTaskFailedByIdParams,
    body: 'RespondActivityTaskFailedByIdRequest',
    response: { 200: 'RespondActivityTaskFailedByIdResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskFailed`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
      operationId: 'RespondActivityTaskFailedById',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/heartbeat',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RecordActivityTaskHeartbeatByIdParams,
      body: 'RecordActivityTaskHeartbeatByIdRequest',
      response: { 200: 'RecordActivityTaskHeartbeatByIdResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'See `RecordActivityTaskHeartbeat`. This version allows clients to record heartbeats by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
        operationId: 'RecordActivityTaskHeartbeatById',
      },
    },
  )
  .get('/api/v1/namespaces/:namespace/activities/:activityId/outcome', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PollActivityExecutionParams,
    query: ApiModel.PollActivityExecutionQuery,
    response: { 200: 'PollActivityExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'PollActivityExecution long-polls for an activity execution to complete and returns the\n outcome (result or failure).',
      operationId: 'PollActivityExecution',
    },
  })
  .post('/api/v1/namespaces/:namespace/activities/:activityId/pause', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PauseActivityExecutionParams,
    body: 'PauseActivityExecutionRequest',
    response: { 200: 'PauseActivityExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        "PauseActivityExecution pauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
      operationId: 'PauseActivityExecution',
    },
  })
  .post('/api/v1/namespaces/:namespace/activities/:activityId/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ResetActivityExecutionParams,
    body: 'ResetActivityExecutionRequest',
    response: { 200: 'ResetActivityExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        "ResetActivityExecution resets the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag)\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.",
      operationId: 'ResetActivityExecution',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/resolve-as-canceled',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RespondActivityTaskCanceledByIdParams,
      body: 'RespondActivityTaskCanceledByIdRequest',
      response: { 200: 'RespondActivityTaskCanceledByIdResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'See `RespondActivityTaskCanceled`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
        operationId: 'RespondActivityTaskCanceledById',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/terminate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.TerminateActivityExecutionParams,
      body: 'TerminateActivityExecutionRequest',
      response: { 200: 'TerminateActivityExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'TerminateActivityExecution terminates an existing activity execution immediately.\n\n Termination does not reach the worker and the activity code cannot react to it. A terminated activity may have a\n running attempt.',
        operationId: 'TerminateActivityExecution',
      },
    },
  )
  .post('/api/v1/namespaces/:namespace/activities/:activityId/unpause', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UnpauseActivityExecutionParams,
    body: 'UnpauseActivityExecutionRequest',
    response: { 200: 'UnpauseActivityExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        "UnpauseActivityExecution unpauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
      operationId: 'UnpauseActivityExecution',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/update-options',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateActivityExecutionOptionsParams,
      body: 'UpdateActivityExecutionOptionsRequest',
      response: { 200: 'UpdateActivityExecutionOptionsResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'UpdateActivityExecutionOptions is called by the client to update the options of an activity by its ID.\n This API can be used to target a workflow activity or a standalone activity.',
        operationId: 'UpdateActivityExecutionOptions',
      },
    },
  )
  .post('/api/v1/namespaces/:namespace/activity-complete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RespondActivityTaskCompletedParams,
    body: 'RespondActivityTaskCompletedRequest',
    response: { 200: 'RespondActivityTaskCompletedResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskCompleted is called by workers when they successfully complete an activity\n task.\n\n For workflow activities, this results in a new `ACTIVITY_TASK_COMPLETED` event being written to the workflow history\n and a new workflow task created for the workflow. Fails with `NotFound` if the task token is\n no longer valid due to activity timeout, already being completed, or never having existed.',
      operationId: 'RespondActivityTaskCompleted',
    },
  })
  .get('/api/v1/namespaces/:namespace/activity-count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountActivityExecutionsParams,
    query: ApiModel.CountActivityExecutionsQuery,
    response: { 200: 'CountActivityExecutionsResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'CountActivityExecutions is a visibility API to count activity executions in a specific namespace.',
      operationId: 'CountActivityExecutions',
    },
  })
  .post('/api/v1/namespaces/:namespace/activity-fail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RespondActivityTaskFailedParams,
    body: 'RespondActivityTaskFailedRequest',
    response: { 200: 'RespondActivityTaskFailedResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskFailed is called by workers when processing an activity task fails.\n\n This results in a new `ACTIVITY_TASK_FAILED` event being written to the workflow history and\n a new workflow task created for the workflow. Fails with `NotFound` if the task token is no\n longer valid due to activity timeout, already being completed, or never having existed.',
      operationId: 'RespondActivityTaskFailed',
    },
  })
  .post('/api/v1/namespaces/:namespace/activity-heartbeat', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RecordActivityTaskHeartbeatParams,
    body: 'RecordActivityTaskHeartbeatRequest',
    response: { 200: 'RecordActivityTaskHeartbeatResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'RecordActivityTaskHeartbeat is optionally called by workers while they execute activities.\n\n If a worker fails to heartbeat within the `heartbeat_timeout` interval for the activity task,\n then the current attempt times out. Depending on RetryPolicy, this may trigger a retry or\n time out the activity.\n\n For workflow activities, an `ACTIVITY_TASK_TIMED_OUT` event will be written to the workflow\n history. Calling `RecordActivityTaskHeartbeat` will fail with `NotFound` in such situations,\n in that event, the SDK should request cancellation of the activity.\n\n The request may contain response `details` which will be persisted by the server and may be\n used by the activity to checkpoint progress. The `cancel_requested` field in the response\n indicates whether cancellation has been requested for the activity.',
      operationId: 'RecordActivityTaskHeartbeat',
    },
  })
  .post('/api/v1/namespaces/:namespace/activity-resolve-as-canceled', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RespondActivityTaskCanceledParams,
    body: 'RespondActivityTaskCanceledRequest',
    response: { 200: 'RespondActivityTaskCanceledResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskFailed is called by workers when processing an activity task fails.\n\n For workflow activities, this results in a new `ACTIVITY_TASK_CANCELED` event being written to the workflow history\n and a new workflow task created for the workflow. Fails with `NotFound` if the task token is\n no longer valid due to activity timeout, already being completed, or never having existed.',
      operationId: 'RespondActivityTaskCanceled',
    },
  })
  .get('/api/v1/namespaces/:namespace/archived-workflows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListArchivedWorkflowExecutionsParams,
    query: ApiModel.ListArchivedWorkflowExecutionsQuery,
    response: { 200: 'ListArchivedWorkflowExecutionsResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'ListArchivedWorkflowExecutions is a visibility API to list archived workflow executions in a specific namespace.',
      operationId: 'ListArchivedWorkflowExecutions',
    },
  })
  .get('/api/v1/namespaces/:namespace/batch-operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListBatchOperationsParams,
    query: ApiModel.ListBatchOperationsQuery,
    response: { 200: 'ListBatchOperationsResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'ListBatchOperations returns a list of batch operations',
      operationId: 'ListBatchOperations',
    },
  })
  .get('/api/v1/namespaces/:namespace/batch-operations/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DescribeBatchOperationParams,
    response: { 200: 'DescribeBatchOperationResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'DescribeBatchOperation returns the information about a batch operation',
      operationId: 'DescribeBatchOperation',
    },
  })
  .post('/api/v1/namespaces/:namespace/batch-operations/:jobId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.StartBatchOperationParams,
    body: 'StartBatchOperationRequest',
    response: { 200: 'StartBatchOperationResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'StartBatchOperation starts a new batch operation',
      operationId: 'StartBatchOperation',
    },
  })
  .post('/api/v1/namespaces/:namespace/batch-operations/:jobId/stop', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.StopBatchOperationParams,
    body: 'StopBatchOperationRequest',
    response: { 200: 'StopBatchOperationResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'StopBatchOperation stops a batch operation',
      operationId: 'StopBatchOperation',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/current-deployment/:deployment.series_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SetCurrentDeploymentParams,
      body: 'SetCurrentDeploymentRequest',
      response: { 200: 'SetCurrentDeploymentResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Sets a deployment as the current deployment for its deployment series. Can optionally update\n the metadata of the deployment as well.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced by `SetWorkerDeploymentCurrentVersion`.',
        operationId: 'SetCurrentDeployment',
      },
    },
  )
  .get('/api/v1/namespaces/:namespace/current-deployment/:seriesName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetCurrentDeploymentParams,
    response: { 200: 'GetCurrentDeploymentResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'Returns the current deployment (and its info) for a given deployment series.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced by `current_version` returned by `DescribeWorkerDeployment`.',
      operationId: 'GetCurrentDeployment',
    },
  })
  .get('/api/v1/namespaces/:namespace/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListDeploymentsParams,
    query: ApiModel.ListDeploymentsQuery,
    response: { 200: 'ListDeploymentsResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'Lists worker deployments in the namespace. Optionally can filter based on deployment series\n name.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `ListWorkerDeployments`.',
      operationId: 'ListDeployments',
    },
  })
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DescribeDeploymentParams,
      query: ApiModel.DescribeDeploymentQuery,
      response: { 200: 'DescribeDeploymentResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Describes a worker deployment.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `DescribeWorkerDeploymentVersion`.',
        operationId: 'DescribeDeployment',
      },
    },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id/reachability',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetDeploymentReachabilityParams,
      query: ApiModel.GetDeploymentReachabilityQuery,
      response: { 200: 'GetDeploymentReachabilityResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          "Returns the reachability level of a worker deployment to help users decide when it is time\n to decommission a deployment. Reachability level is calculated based on the deployment's\n `status` and existing workflows that depend on the given deployment for their execution.\n Calculating reachability is relatively expensive. Therefore, server might return a recently\n cached value. In such a case, the `last_update_time` will inform you about the actual\n reachability calculation time.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `DrainageInfo` returned by `DescribeWorkerDeploymentVersion`.",
        operationId: 'GetDeploymentReachability',
      },
    },
  )
  .get('/api/v1/namespaces/:namespace/nexus-operation-count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountNexusOperationExecutionsParams,
    query: ApiModel.CountNexusOperationExecutionsQuery,
    response: { 200: 'CountNexusOperationExecutionsResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'CountNexusOperationExecutions is a visibility API to count Nexus operations in a specific namespace.',
      operationId: 'CountNexusOperationExecutions',
    },
  })
  .get('/api/v1/namespaces/:namespace/nexus-operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListNexusOperationExecutionsParams,
    query: ApiModel.ListNexusOperationExecutionsQuery,
    response: { 200: 'ListNexusOperationExecutionsResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'ListNexusOperationExecutions is a visibility API to list Nexus operations in a specific namespace.',
      operationId: 'ListNexusOperationExecutions',
    },
  })
  .get('/api/v1/namespaces/:namespace/nexus-operations/:operationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DescribeNexusOperationExecutionParams,
    query: ApiModel.DescribeNexusOperationExecutionQuery,
    response: { 200: 'DescribeNexusOperationExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'DescribeNexusOperationExecution returns information about a Nexus operation.\n Supported use cases include:\n - Get current operation info without waiting\n - Long-poll for next state change and return new operation info\n Response can optionally include operation input or outcome (if the operation has completed).',
      operationId: 'DescribeNexusOperationExecution',
    },
  })
  .post('/api/v1/namespaces/:namespace/nexus-operations/:operationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.StartNexusOperationExecutionParams,
    body: 'StartNexusOperationExecutionRequest',
    response: { 200: 'StartNexusOperationExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'StartNexusOperationExecution starts a new Nexus operation.\n\n Returns a `NexusOperationExecutionAlreadyStarted` error if an instance already exists with same operation ID in this\n namespace unless permitted by the specified ID conflict policy.',
      operationId: 'StartNexusOperationExecution',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/cancel',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RequestCancelNexusOperationExecutionParams,
      body: 'RequestCancelNexusOperationExecutionRequest',
      response: { 200: 'RequestCancelNexusOperationExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'RequestCancelNexusOperationExecution requests cancellation of a Nexus operation.\n\n Requesting to cancel an operation does not automatically transition the operation to canceled status.\n The operation will only transition to canceled status if it supports cancellation and the handler\n processes the cancellation request.',
        operationId: 'RequestCancelNexusOperationExecution',
      },
    },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/poll',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PollNexusOperationExecutionParams,
      query: ApiModel.PollNexusOperationExecutionQuery,
      response: { 200: 'PollNexusOperationExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'PollNexusOperationExecution long-polls for a Nexus operation for a given wait stage to complete and returns\n the outcome (result or failure).',
        operationId: 'PollNexusOperationExecution',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/terminate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.TerminateNexusOperationExecutionParams,
      body: 'TerminateNexusOperationExecutionRequest',
      response: { 200: 'TerminateNexusOperationExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'TerminateNexusOperationExecution terminates an existing Nexus operation immediately.\n\n Termination happens immediately and the operation handler cannot react to it. A terminated operation will have\n its outcome set to a failure with a termination reason.',
        operationId: 'TerminateNexusOperationExecution',
      },
    },
  )
  .get('/api/v1/namespaces/:namespace/schedule-count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountSchedulesParams,
    query: ApiModel.CountSchedulesQuery,
    response: { 200: 'CountSchedulesResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'CountSchedules is a visibility API to count schedules in a specific namespace.',
      operationId: 'CountSchedules',
    },
  })
  .get('/api/v1/namespaces/:namespace/schedules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListSchedulesParams,
    query: ApiModel.ListSchedulesQuery,
    response: { 200: 'ListSchedulesResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'List all schedules in a namespace.',
      operationId: 'ListSchedules',
    },
  })
  .get('/api/v1/namespaces/:namespace/schedules/:scheduleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DescribeScheduleParams,
    response: { 200: 'DescribeScheduleResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'Returns the schedule description and current state of an existing schedule.',
      operationId: 'DescribeSchedule',
    },
  })
  .post('/api/v1/namespaces/:namespace/schedules/:scheduleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateScheduleParams,
    body: 'CreateScheduleRequest',
    response: { 200: 'CreateScheduleResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'Creates a new schedule.',
      operationId: 'CreateSchedule',
    },
  })
  .delete('/api/v1/namespaces/:namespace/schedules/:scheduleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteScheduleParams,
    query: ApiModel.DeleteScheduleQuery,
    response: { 200: 'DeleteScheduleResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'Deletes a schedule, removing it from the system.',
      operationId: 'DeleteSchedule',
    },
  })
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/matching-times',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListScheduleMatchingTimesParams,
      query: ApiModel.ListScheduleMatchingTimesQuery,
      response: { 200: 'ListScheduleMatchingTimesResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description: 'Lists matching times within a range.',
        operationId: 'ListScheduleMatchingTimes',
      },
    },
  )
  .post('/api/v1/namespaces/:namespace/schedules/:scheduleId/patch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PatchScheduleParams,
    body: 'PatchScheduleRequest',
    response: { 200: 'PatchScheduleResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'Makes a specific change to a schedule or triggers an immediate action.',
      operationId: 'PatchSchedule',
    },
  })
  .post('/api/v1/namespaces/:namespace/schedules/:scheduleId/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateScheduleParams,
    body: 'UpdateScheduleRequest',
    response: { 200: 'UpdateScheduleResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'Changes the configuration or state of an existing schedule.',
      operationId: 'UpdateSchedule',
    },
  })
  .get('/api/v1/namespaces/:namespace/search-attributes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListSearchAttributesParams,
    response: { 200: 'ListSearchAttributesResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description:
        'ListSearchAttributes returns comprehensive information about search attributes.',
      operationId: 'ListSearchAttributes',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/update-config',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateTaskQueueConfigParams,
      body: 'UpdateTaskQueueConfigRequest',
      response: { 200: 'UpdateTaskQueueConfigResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Updates task queue configuration.\n For the overall queue rate limit: the rate limit set by this api overrides the worker-set rate limit,\n which uncouples the rate limit from the worker lifecycle.\n If the overall queue rate limit is unset, the worker-set rate limit takes effect.',
        operationId: 'UpdateTaskQueueConfig',
      },
    },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-build-id-compatibility',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetWorkerBuildIdCompatibilityParams,
      query: ApiModel.GetWorkerBuildIdCompatibilityQuery,
      response: { 200: 'GetWorkerBuildIdCompatibilityResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Deprecated. Use `GetWorkerVersioningRules`.\n Fetches the worker build id versioning sets for a task queue.',
        operationId: 'GetWorkerBuildIdCompatibility',
      },
    },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-versioning-rules',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetWorkerVersioningRulesParams,
      response: { 200: 'GetWorkerVersioningRulesResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Fetches the Build ID assignment and redirect rules for a Task Queue.\n WARNING: Worker Versioning is not yet stable and the API and behavior may change incompatibly.',
        operationId: 'GetWorkerVersioningRules',
      },
    },
  )
  .get('/api/v1/namespaces/:namespace/task-queues/:task_queue.name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DescribeTaskQueueParams,
    query: ApiModel.DescribeTaskQueueQuery,
    response: { 200: 'DescribeTaskQueueResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'DescribeTaskQueue returns the following information about the target task queue, broken down by Build ID:\n   - List of pollers\n   - Workflow Reachability status\n   - Backlog info for Workflow and/or Activity tasks',
      operationId: 'DescribeTaskQueue',
    },
  })
  .post('/api/v1/namespaces/:namespace/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateNamespaceParams,
    body: 'UpdateNamespaceRequest',
    response: { 200: 'UpdateNamespaceResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'UpdateNamespace is used to update the information and configuration of a registered\n namespace.',
      operationId: 'UpdateNamespace',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateWorkerDeploymentVersionParams,
      body: 'CreateWorkerDeploymentVersionRequest',
      response: { 200: 'CreateWorkerDeploymentVersionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Creates a new Worker Deployment Version.\n\n Experimental. This API might significantly change or be removed in a\n future release.',
        operationId: 'CreateWorkerDeploymentVersion',
      },
    },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DescribeWorkerDeploymentVersionParams,
      query: ApiModel.DescribeWorkerDeploymentVersionQuery,
      response: { 200: 'DescribeWorkerDeploymentVersionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Describes a worker deployment version.\n Experimental. This API might significantly change or be removed in a future release.',
        operationId: 'DescribeWorkerDeploymentVersion',
      },
    },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteWorkerDeploymentVersionParams,
      query: ApiModel.DeleteWorkerDeploymentVersionQuery,
      response: { 200: 'DeleteWorkerDeploymentVersionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Used for manual deletion of Versions. User can delete a Version only when all the\n following conditions are met:\n  - It is not the Current or Ramping Version of its Deployment.\n  - It has no active pollers (none of the task queues in the Version have pollers)\n  - It is not draining (see WorkerDeploymentVersionInfo.drainage_info). This condition\n    can be skipped by passing `skip-drainage=true`.\n Experimental. This API might significantly change or be removed in a future release.',
        operationId: 'DeleteWorkerDeploymentVersion',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-compute-config',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateWorkerDeploymentVersionComputeConfigParams,
      body: 'UpdateWorkerDeploymentVersionComputeConfigRequest',
      response: { 200: 'UpdateWorkerDeploymentVersionComputeConfigResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Updates the compute config attached to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
        operationId: 'UpdateWorkerDeploymentVersionComputeConfig',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-metadata',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateWorkerDeploymentVersionMetadataParams,
      body: 'UpdateWorkerDeploymentVersionMetadataRequest',
      response: { 200: 'UpdateWorkerDeploymentVersionMetadataResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Updates the user-given metadata attached to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
        operationId: 'UpdateWorkerDeploymentVersionMetadata',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/validate-compute-config',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ValidateWorkerDeploymentVersionComputeConfigParams,
      body: 'ValidateWorkerDeploymentVersionComputeConfigRequest',
      response: { 200: 'ValidateWorkerDeploymentVersionComputeConfigResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Validates the compute config without attaching it to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
        operationId: 'ValidateWorkerDeploymentVersionComputeConfig',
      },
    },
  )
  .get('/api/v1/namespaces/:namespace/worker-deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListWorkerDeploymentsParams,
    query: ApiModel.ListWorkerDeploymentsQuery,
    response: { 200: 'ListWorkerDeploymentsResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'Lists all Worker Deployments that are tracked in the Namespace.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'ListWorkerDeployments',
    },
  })
  .get('/api/v1/namespaces/:namespace/worker-deployments/:deploymentName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DescribeWorkerDeploymentParams,
    response: { 200: 'DescribeWorkerDeploymentResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'Describes a Worker Deployment.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'DescribeWorkerDeployment',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateWorkerDeploymentParams,
      body: 'CreateWorkerDeploymentRequest',
      response: { 200: 'CreateWorkerDeploymentResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Creates a new Worker Deployment.\n\n Experimental. This API might significantly change or be removed in a\n future release.',
        operationId: 'CreateWorkerDeployment',
      },
    },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteWorkerDeploymentParams,
      query: ApiModel.DeleteWorkerDeploymentQuery,
      response: { 200: 'DeleteWorkerDeploymentResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Deletes records of (an old) Deployment. A deployment can only be deleted if\n it has no Version in it.\n Experimental. This API might significantly change or be removed in a future release.',
        operationId: 'DeleteWorkerDeployment',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-current-version',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SetWorkerDeploymentCurrentVersionParams,
      body: 'SetWorkerDeploymentCurrentVersionRequest',
      response: { 200: 'SetWorkerDeploymentCurrentVersionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Set/unset the Current Version of a Worker Deployment. Automatically unsets the Ramping\n Version if it is the Version being set as Current.\n Experimental. This API might significantly change or be removed in a future release.',
        operationId: 'SetWorkerDeploymentCurrentVersion',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-manager',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SetWorkerDeploymentManagerParams,
      body: 'SetWorkerDeploymentManagerRequest',
      response: { 200: 'SetWorkerDeploymentManagerResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Set/unset the ManagerIdentity of a Worker Deployment.\n Experimental. This API might significantly change or be removed in a future release.',
        operationId: 'SetWorkerDeploymentManager',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-ramping-version',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SetWorkerDeploymentRampingVersionParams,
      body: 'SetWorkerDeploymentRampingVersionRequest',
      response: { 200: 'SetWorkerDeploymentRampingVersionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'Set/unset the Ramping Version of a Worker Deployment and its ramp percentage. Can be used for\n gradual ramp to unversioned workers too.\n Experimental. This API might significantly change or be removed in a future release.',
        operationId: 'SetWorkerDeploymentRampingVersion',
      },
    },
  )
  .get('/api/v1/namespaces/:namespace/worker-task-reachability', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetWorkerTaskReachabilityParams,
    query: ApiModel.GetWorkerTaskReachabilityQuery,
    response: { 200: 'GetWorkerTaskReachabilityResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        "Deprecated. Use `DescribeTaskQueue`.\n\n Fetches task reachability to determine whether a worker may be retired.\n The request may specify task queues to query for or let the server fetch all task queues mapped to the given\n build IDs.\n\n When requesting a large number of task queues or all task queues associated with the given build ids in a\n namespace, all task queues will be listed in the response but some of them may not contain reachability\n information due to a server enforced limit. When reaching the limit, task queues that reachability information\n could not be retrieved for will be marked with a single TASK_REACHABILITY_UNSPECIFIED entry. The caller may issue\n another call to get the reachability for those task queues.\n\n Open source users can adjust this limit by setting the server's dynamic config value for\n `limit.reachabilityTaskQueueScan` with the caveat that this call can strain the visibility store.",
      operationId: 'GetWorkerTaskReachability',
    },
  })
  .get('/api/v1/namespaces/:namespace/workers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListWorkersParams,
    query: ApiModel.ListWorkersQuery,
    response: { 200: 'ListWorkersResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'ListWorkers is a visibility API to list worker status information in a specific namespace.',
      operationId: 'ListWorkers',
    },
  })
  .get('/api/v1/namespaces/:namespace/workers/describe/:workerInstanceKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DescribeWorkerParams,
    response: { 200: 'DescribeWorkerResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'DescribeWorker returns information about the specified worker.',
      operationId: 'DescribeWorker',
    },
  })
  .post('/api/v1/namespaces/:namespace/workers/fetch-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.FetchWorkerConfigParams,
    body: 'FetchWorkerConfigRequest',
    response: { 200: 'FetchWorkerConfigResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'FetchWorkerConfig returns the worker configuration for a specific worker.',
      operationId: 'FetchWorkerConfig',
    },
  })
  .post('/api/v1/namespaces/:namespace/workers/heartbeat', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RecordWorkerHeartbeatParams,
    body: 'RecordWorkerHeartbeatRequest',
    response: { 200: 'RecordWorkerHeartbeatResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'WorkerHeartbeat receive heartbeat request from the worker.',
      operationId: 'RecordWorkerHeartbeat',
    },
  })
  .post('/api/v1/namespaces/:namespace/workers/update-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateWorkerConfigParams,
    body: 'UpdateWorkerConfigRequest',
    response: { 200: 'UpdateWorkerConfigResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'UpdateWorkerConfig updates the worker configuration of one or more workers.\n Can be used to partially update the worker configuration.\n Can be used to update the configuration of multiple workers.',
      operationId: 'UpdateWorkerConfig',
    },
  })
  .get('/api/v1/namespaces/:namespace/workflow-count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountWorkflowExecutionsParams,
    query: ApiModel.CountWorkflowExecutionsQuery,
    response: { 200: 'CountWorkflowExecutionsResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'CountWorkflowExecutions is a visibility API to count of workflow executions in a specific namespace.',
      operationId: 'CountWorkflowExecutions',
    },
  })
  .get('/api/v1/namespaces/:namespace/workflow-rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListWorkflowRulesParams,
    query: ApiModel.ListWorkflowRulesQuery,
    response: { 200: 'ListWorkflowRulesResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'Return all namespace workflow rules',
      operationId: 'ListWorkflowRules',
    },
  })
  .post('/api/v1/namespaces/:namespace/workflow-rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateWorkflowRuleParams,
    body: 'CreateWorkflowRuleRequest',
    response: { 200: 'CreateWorkflowRuleResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'Create a new workflow rule. The rules are used to control the workflow execution.\n The rule will be applied to all running and new workflows in the namespace.\n If the rule with such ID already exist this call will fail\n Note: the rules are part of namespace configuration and will be stored in the namespace config.\n Namespace config is eventually consistent.',
      operationId: 'CreateWorkflowRule',
    },
  })
  .get('/api/v1/namespaces/:namespace/workflow-rules/:ruleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DescribeWorkflowRuleParams,
    response: { 200: 'DescribeWorkflowRuleResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'DescribeWorkflowRule return the rule specification for existing rule id.\n If there is no rule with such id - NOT FOUND error will be returned.',
      operationId: 'DescribeWorkflowRule',
    },
  })
  .delete('/api/v1/namespaces/:namespace/workflow-rules/:ruleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteWorkflowRuleParams,
    response: { 200: 'DeleteWorkflowRuleResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'Delete rule by rule id',
      operationId: 'DeleteWorkflowRule',
    },
  })
  .get('/api/v1/namespaces/:namespace/workflows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListWorkflowExecutionsParams,
    query: ApiModel.ListWorkflowExecutionsQuery,
    response: { 200: 'ListWorkflowExecutionsResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'ListWorkflowExecutions is a visibility API to list workflow executions in a specific namespace.',
      operationId: 'ListWorkflowExecutions',
    },
  })
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DescribeWorkflowExecutionParams,
      query: ApiModel.DescribeWorkflowExecutionQuery,
      response: { 200: 'DescribeWorkflowExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'DescribeWorkflowExecution returns information about the specified workflow execution.',
        operationId: 'DescribeWorkflowExecution',
      },
    },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetWorkflowExecutionHistoryParams,
      query: ApiModel.GetWorkflowExecutionHistoryQuery,
      response: { 200: 'GetWorkflowExecutionHistoryResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'GetWorkflowExecutionHistory returns the history of specified workflow execution. Fails with\n `NotFound` if the specified workflow execution is unknown to the service.',
        operationId: 'GetWorkflowExecutionHistory',
      },
    },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history-reverse',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetWorkflowExecutionHistoryReverseParams,
      query: ApiModel.GetWorkflowExecutionHistoryReverseQuery,
      response: { 200: 'GetWorkflowExecutionHistoryReverseResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'GetWorkflowExecutionHistoryReverse returns the history of specified workflow execution in reverse\n order (starting from last event). Fails with`NotFound` if the specified workflow execution is\n unknown to the service.',
        operationId: 'GetWorkflowExecutionHistoryReverse',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/query/:query.query_type',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.QueryWorkflowParams,
      body: 'QueryWorkflowRequest',
      response: { 200: 'QueryWorkflowResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'QueryWorkflow requests a query be executed for a specified workflow execution.',
        operationId: 'QueryWorkflow',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/trigger-rule',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.TriggerWorkflowRuleParams,
      body: 'TriggerWorkflowRuleRequest',
      response: { 200: 'TriggerWorkflowRuleResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'TriggerWorkflowRule allows to:\n  * trigger existing rule for a specific workflow execution;\n  * trigger rule for a specific workflow execution without creating a rule;\n This is useful for one-off operations.',
        operationId: 'TriggerWorkflowRule',
      },
    },
  )
  .post('/api/v1/namespaces/:namespace/workflows/:workflowId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.StartWorkflowExecutionParams,
    body: 'StartWorkflowExecutionRequest',
    response: { 200: 'StartWorkflowExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'StartWorkflowExecution starts a new workflow execution.\n\n It will create the execution with a `WORKFLOW_EXECUTION_STARTED` event in its history and\n also schedule the first workflow task. Returns `WorkflowExecutionAlreadyStarted`, if an\n instance already exists with same workflow id.',
      operationId: 'StartWorkflowExecution',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/complete',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RespondActivityTaskCompletedByIdParams,
      body: 'RespondActivityTaskCompletedByIdRequest',
      response: { 200: 'RespondActivityTaskCompletedByIdResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'See `RespondActivityTaskCompleted`. This version allows clients to record completions by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
        operationId: 'RespondActivityTaskCompletedById',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/fail',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RespondActivityTaskFailedByIdParams,
      body: 'RespondActivityTaskFailedByIdRequest',
      response: { 200: 'RespondActivityTaskFailedByIdResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'See `RecordActivityTaskFailed`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
        operationId: 'RespondActivityTaskFailedById',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/heartbeat',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RecordActivityTaskHeartbeatByIdParams,
      body: 'RecordActivityTaskHeartbeatByIdRequest',
      response: { 200: 'RecordActivityTaskHeartbeatByIdResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'See `RecordActivityTaskHeartbeat`. This version allows clients to record heartbeats by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
        operationId: 'RecordActivityTaskHeartbeatById',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/pause',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PauseActivityExecutionParams,
      body: 'PauseActivityExecutionRequest',
      response: { 200: 'PauseActivityExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          "PauseActivityExecution pauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
        operationId: 'PauseActivityExecution',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/reset',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ResetActivityExecutionParams,
      body: 'ResetActivityExecutionRequest',
      response: { 200: 'ResetActivityExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          "ResetActivityExecution resets the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag)\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.",
        operationId: 'ResetActivityExecution',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/resolve-as-canceled',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RespondActivityTaskCanceledByIdParams,
      body: 'RespondActivityTaskCanceledByIdRequest',
      response: { 200: 'RespondActivityTaskCanceledByIdResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'See `RespondActivityTaskCanceled`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
        operationId: 'RespondActivityTaskCanceledById',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/unpause',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UnpauseActivityExecutionParams,
      body: 'UnpauseActivityExecutionRequest',
      response: { 200: 'UnpauseActivityExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          "UnpauseActivityExecution unpauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
        operationId: 'UnpauseActivityExecution',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/update-options',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateActivityExecutionOptionsParams,
      body: 'UpdateActivityExecutionOptionsRequest',
      response: { 200: 'UpdateActivityExecutionOptionsResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'UpdateActivityExecutionOptions is called by the client to update the options of an activity by its ID.\n This API can be used to target a workflow activity or a standalone activity.',
        operationId: 'UpdateActivityExecutionOptions',
      },
    },
  )
  .post('/api/v1/namespaces/:namespace/workflows/:workflowId/pause', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PauseWorkflowExecutionParams,
    body: 'PauseWorkflowExecutionRequest',
    response: { 200: 'PauseWorkflowExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'Note: This is an experimental API and the behavior may change in a future release.\n PauseWorkflowExecution pauses the workflow execution specified in the request. Pausing a workflow execution results in\n - The workflow execution status changes to `PAUSED` and a new WORKFLOW_EXECUTION_PAUSED event is added to the history\n - No new workflow tasks or activity tasks are dispatched.\n   - Any workflow task currently executing on the worker will be allowed to complete.\n   - Any activity task currently executing will be paused.\n - All server-side events will continue to be processed by the server.\n - Queries & Updates on a paused workflow will be rejected.',
      operationId: 'PauseWorkflowExecution',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/signal-with-start/:signalName',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SignalWithStartWorkflowExecutionParams,
      body: 'SignalWithStartWorkflowExecutionRequest',
      response: { 200: 'SignalWithStartWorkflowExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'SignalWithStartWorkflowExecution is used to ensure a signal is sent to a workflow, even if\n it isn\'t yet started.\n\n If the workflow is running, a `WORKFLOW_EXECUTION_SIGNALED` event is recorded in the history\n and a workflow task is generated.\n\n If the workflow is not running or not found, then the workflow is created with\n `WORKFLOW_EXECUTION_STARTED` and `WORKFLOW_EXECUTION_SIGNALED` events in its history, and a\n workflow task is generated.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "With" is used to indicate combined operation. --)',
        operationId: 'SignalWithStartWorkflowExecution',
      },
    },
  )
  .post('/api/v1/namespaces/:namespace/workflows/:workflowId/unpause', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UnpauseWorkflowExecutionParams,
    body: 'UnpauseWorkflowExecutionRequest',
    response: { 200: 'UnpauseWorkflowExecutionResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'Note: This is an experimental API and the behavior may change in a future release.\n UnpauseWorkflowExecution unpauses a previously paused workflow execution specified in the request.\n Unpausing a workflow execution results in\n - The workflow execution status changes to `RUNNING` and a new WORKFLOW_EXECUTION_UNPAUSED event is added to the history\n - Workflow tasks and activity tasks are resumed.',
      operationId: 'UnpauseWorkflowExecution',
    },
  })
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/cancel',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RequestCancelWorkflowExecutionParams,
      body: 'RequestCancelWorkflowExecutionRequest',
      response: { 200: 'RequestCancelWorkflowExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          "RequestCancelWorkflowExecution is called by workers when they want to request cancellation of\n a workflow execution.\n\n This results in a new `WORKFLOW_EXECUTION_CANCEL_REQUESTED` event being written to the\n workflow history and a new workflow task created for the workflow. It returns success if the requested\n workflow is already closed. It fails with 'NotFound' if the requested workflow doesn't exist.",
        operationId: 'RequestCancelWorkflowExecution',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/reset',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ResetWorkflowExecutionParams,
      body: 'ResetWorkflowExecutionRequest',
      response: { 200: 'ResetWorkflowExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'ResetWorkflowExecution will reset an existing workflow execution to a specified\n `WORKFLOW_TASK_COMPLETED` event (exclusive). It will immediately terminate the current\n execution instance. "Exclusive" means the identified completed event itself is not replayed\n in the reset history; the preceding `WORKFLOW_TASK_STARTED` event remains and will be marked as failed\n immediately, and a new workflow task will be scheduled to retry it.',
        operationId: 'ResetWorkflowExecution',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/signal/:signalName',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SignalWorkflowExecutionParams,
      body: 'SignalWorkflowExecutionRequest',
      response: { 200: 'SignalWorkflowExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'SignalWorkflowExecution is used to send a signal to a running workflow execution.\n\n This results in a `WORKFLOW_EXECUTION_SIGNALED` event recorded in the history and a workflow\n task being created for the execution.',
        operationId: 'SignalWorkflowExecution',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/terminate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.TerminateWorkflowExecutionParams,
      body: 'TerminateWorkflowExecutionRequest',
      response: { 200: 'TerminateWorkflowExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'TerminateWorkflowExecution terminates an existing workflow execution by recording a\n `WORKFLOW_EXECUTION_TERMINATED` event in the history and immediately terminating the\n execution instance.',
        operationId: 'TerminateWorkflowExecution',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update-options',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateWorkflowExecutionOptionsParams,
      body: 'UpdateWorkflowExecutionOptionsRequest',
      response: { 200: 'UpdateWorkflowExecutionOptionsResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description:
          'UpdateWorkflowExecutionOptions partially updates the WorkflowExecutionOptions of an existing workflow execution.',
        operationId: 'UpdateWorkflowExecutionOptions',
      },
    },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update/:request.input.name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateWorkflowExecutionParams,
      body: 'UpdateWorkflowExecutionRequest',
      response: { 200: 'UpdateWorkflowExecutionResponse', default: 'Status' },
      detail: {
        tags: ['WorkflowService'],
        description: 'Invokes the specified Update function on user Workflow code.',
        operationId: 'UpdateWorkflowExecution',
      },
    },
  )
  .get('/api/v1/nexus/endpoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListNexusEndpointsQuery,
    response: { 200: 'ListNexusEndpointsResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description:
        "List all Nexus endpoints for the cluster, sorted by ID in ascending order. Set page_token in the request to the\n next_page_token field of the previous response to get the next page of results. An empty next_page_token\n indicates that there are no more results. During pagination, a newly added service with an ID lexicographically\n earlier than the previous page's last endpoint's ID may be missed.",
      operationId: 'ListNexusEndpoints',
    },
  })
  .post('/api/v1/nexus/endpoints', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateNexusEndpointRequest',
    response: { 200: 'CreateNexusEndpointResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description:
        'Create a Nexus endpoint. This will fail if an endpoint with the same name is already registered with a status of\n ALREADY_EXISTS.\n Returns the created endpoint with its initial version. You may use this version for subsequent updates.',
      operationId: 'CreateNexusEndpoint',
    },
  })
  .get('/api/v1/nexus/endpoints/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetNexusEndpointParams,
    response: { 200: 'GetNexusEndpointResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description:
        'Get a registered Nexus endpoint by ID. The returned version can be used for optimistic updates.',
      operationId: 'GetNexusEndpoint',
    },
  })
  .delete('/api/v1/nexus/endpoints/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteNexusEndpointParams,
    query: ApiModel.DeleteNexusEndpointQuery,
    response: { 200: 'DeleteNexusEndpointResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description: 'Delete an incoming Nexus service by ID.',
      operationId: 'DeleteNexusEndpoint',
    },
  })
  .post('/api/v1/nexus/endpoints/:id/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateNexusEndpointParams,
    body: 'UpdateNexusEndpointRequest',
    response: { 200: 'UpdateNexusEndpointResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description:
        "Optimistically update a Nexus endpoint based on provided version as obtained via the `GetNexusEndpoint` or\n `ListNexusEndpointResponse` APIs. This will fail with a status of FAILED_PRECONDITION if the version does not\n match.\n Returns the updated endpoint with its updated version. You may use this version for subsequent updates. You don't\n need to increment the version yourself. The server will increment the version for you after each update.",
      operationId: 'UpdateNexusEndpoint',
    },
  })
  .get('/api/v1/system-info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetSystemInfoResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'GetSystemInfo returns information about the system.',
      operationId: 'GetSystemInfo',
    },
  })
