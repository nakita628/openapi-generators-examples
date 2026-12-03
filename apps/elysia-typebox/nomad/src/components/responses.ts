import { t } from 'elysia'
import {
  ACLPolicyListStubSchema,
  ACLPolicySchema,
  ACLTokenListStubSchema,
  ACLTokenSchema,
  AllocStopResponseSchema,
  AllocationListStubSchema,
  AllocationSchema,
  AutopilotConfigurationSchema,
  CSIPluginListStubSchema,
  CSIPluginSchema,
  CSISnapshotCreateResponseSchema,
  CSISnapshotListResponseSchema,
  CSIVolumeListExternalResponseSchema,
  CSIVolumeListStubSchema,
  CSIVolumeSchema,
  DeploymentSchema,
  DeploymentUpdateResponseSchema,
  EvaluationSchema,
  FuzzySearchResponseSchema,
  JobDeregisterResponseSchema,
  JobDispatchResponseSchema,
  JobListStubSchema,
  JobPlanResponseSchema,
  JobRegisterResponseSchema,
  JobScaleStatusResponseSchema,
  JobSchema,
  JobStabilityResponseSchema,
  JobSummarySchema,
  JobValidateResponseSchema,
  JobVersionsResponseSchema,
  MetricsSummarySchema,
  NamespaceSchema,
  NodeDrainUpdateResponseSchema,
  NodeEligibilityUpdateResponseSchema,
  NodeListStubSchema,
  NodePurgeResponseSchema,
  NodeSchema,
  OneTimeTokenSchema,
  OperatorHealthReplySchema,
  PeriodicForceResponseSchema,
  QuotaSpecSchema,
  RaftConfigurationSchema,
  ScalingPolicyListStubSchema,
  ScalingPolicySchema,
  SchedulerConfigurationResponseSchema,
  SchedulerSetConfigurationResponseSchema,
  SearchResponseSchema,
  ServiceRegistrationSchema,
  VariableMetadataSchema,
  VariableSchema,
} from './schemas'

export const BadRequestResponseResponseSchema = t.Void()

export const CreateNamespaceResponseResponseSchema = t.Void()

export const CreateQuotaSpecResponseResponseSchema = t.Void()

export const DeleteACLPolicyResponseResponseSchema = t.Void()

export const DeleteACLTokenResponseResponseSchema = t.Void()

export const DeleteJobResponseResponseSchema = JobDeregisterResponseSchema

export const DeleteNamespaceResponseResponseSchema = t.Void()

export const DeleteOperatorRaftPeerResponseResponseSchema = t.Void()

export const DeleteSnapshotResponseResponseSchema = t.Void()

export const DeleteVariableResponseResponseSchema = t.Void()

export const DeleteVolumeRegistrationResponseResponseSchema = t.Void()

export const DetachOrDeleteVolumeResponseResponseSchema = t.Void()

export const ForbiddenResponseResponseSchema = t.Void()

export const GetACLPoliciesResponseResponseSchema = t.Array(ACLPolicyListStubSchema)

export const GetACLPolicyResponseResponseSchema = ACLPolicySchema

export const GetACLTokenResponseResponseSchema = ACLTokenSchema

export const GetACLTokenSelfResponseResponseSchema = ACLTokenSchema

export const GetACLTokensResponseResponseSchema = t.Array(ACLTokenListStubSchema)

export const GetAllocationResponseResponseSchema = AllocationSchema

export const GetAllocationServicesResponseResponseSchema = t.Array(ServiceRegistrationSchema)

export const GetAllocationsResponseResponseSchema = t.Array(AllocationListStubSchema)

export const GetDeploymentAllocationsResponseResponseSchema = t.Array(AllocationListStubSchema)

export const GetDeploymentResponseResponseSchema = DeploymentSchema

export const GetDeploymentsResponseResponseSchema = t.Array(DeploymentSchema)

export const GetEvaluationAllocationsResponseResponseSchema = t.Array(AllocationListStubSchema)

export const GetEvaluationResponseResponseSchema = EvaluationSchema

export const GetEvaluationsResponseResponseSchema = t.Array(EvaluationSchema)

export const GetExternalVolumesResponseResponseSchema = CSIVolumeListExternalResponseSchema

export const GetFuzzySearchResponseResponseSchema = FuzzySearchResponseSchema

export const GetJobAllocationsResponseResponseSchema = t.Array(AllocationListStubSchema)

export const GetJobDeploymentResponseResponseSchema = DeploymentSchema

export const GetJobDeploymentsResponseResponseSchema = t.Array(DeploymentSchema)

export const GetJobEvaluationsResponseResponseSchema = t.Array(EvaluationSchema)

export const GetJobResponseResponseSchema = JobSchema

export const GetJobScaleStatusResponseResponseSchema = JobScaleStatusResponseSchema

export const GetJobSummaryResponseResponseSchema = JobSummarySchema

export const GetJobVersionsResponseResponseSchema = JobVersionsResponseSchema

export const GetJobsResponseResponseSchema = t.Array(JobListStubSchema)

export const GetMetricsSummaryResponseResponseSchema = MetricsSummarySchema

export const GetNamespaceResponseResponseSchema = NamespaceSchema

export const GetNamespacesResponseResponseSchema = t.Array(NamespaceSchema)

export const GetNodeAllocationsResponseResponseSchema = t.Array(AllocationListStubSchema)

export const GetNodeResponseResponseSchema = NodeSchema

export const GetNodesResponseResponseSchema = t.Array(NodeListStubSchema)

export const GetOperatorAutopilotConfigurationResponseResponseSchema = AutopilotConfigurationSchema

export const GetOperatorAutopilotHealthResponseResponseSchema = OperatorHealthReplySchema

export const GetOperatorRaftConfigurationResponseResponseSchema = RaftConfigurationSchema

export const GetOperatorSchedulerConfigurationResponseResponseSchema =
  SchedulerConfigurationResponseSchema

export const GetPluginCSIResponseResponseSchema = t.Array(CSIPluginSchema)

export const GetPluginsResponseResponseSchema = t.Array(CSIPluginListStubSchema)

export const GetQuotaSpecResponseResponseSchema = QuotaSpecSchema

export const GetQuotasResponseResponseSchema = t.Array(t.Unknown())

export const GetRegionsResponseResponseSchema = t.Array(t.String())

export const GetScalingPoliciesResponseResponseSchema = t.Array(ScalingPolicyListStubSchema)

export const GetScalingPolicyResponseResponseSchema = ScalingPolicySchema

export const GetSearchResponseResponseSchema = SearchResponseSchema

export const GetSnapshotsResponseResponseSchema = CSISnapshotListResponseSchema

export const GetStatusLeaderResponseResponseSchema = t.String()

export const GetStatusPeersResponseResponseSchema = t.Array(t.String())

export const GetVariableResponseResponseSchema = VariableSchema

export const GetVariablesListResponseResponseSchema = t.Array(VariableMetadataSchema)

export const GetVolumeResponseResponseSchema = CSIVolumeSchema

export const GetVolumesResponseResponseSchema = t.Array(CSIVolumeListStubSchema)

export const InternalServerErrorResponseResponseSchema = t.Void()

export const MethodNotAllowedResponseResponseSchema = t.Void()

export const NodeDrainUpdateResponseResponseSchema = NodeDrainUpdateResponseSchema

export const NodeEligibilityUpdateResponseResponseSchema = NodeEligibilityUpdateResponseSchema

export const NodePurgeResponseResponseSchema = NodePurgeResponseSchema

export const PostACLBootstrapResponseResponseSchema = ACLTokenSchema

export const PostACLPolicyResponseResponseSchema = t.Void()

export const PostACLTokenOnetimeExchangeResponseResponseSchema = ACLTokenSchema

export const PostACLTokenOnetimeResponseResponseSchema = OneTimeTokenSchema

export const PostACLTokenResponseResponseSchema = ACLTokenSchema

export const PostAllocationStopResponseResponseSchema = AllocStopResponseSchema

export const PostDeploymentAllocationHealthResponseResponseSchema = DeploymentUpdateResponseSchema

export const PostDeploymentFailResponseResponseSchema = DeploymentUpdateResponseSchema

export const PostDeploymentPauseResponseResponseSchema = DeploymentUpdateResponseSchema

export const PostDeploymentPromoteResponseResponseSchema = DeploymentUpdateResponseSchema

export const PostDeploymentUnblockResponseResponseSchema = DeploymentUpdateResponseSchema

export const PostJobDispatchResponseResponseSchema = JobDispatchResponseSchema

export const PostJobEvaluateResponseResponseSchema = JobRegisterResponseSchema

export const PostJobParseResponseResponseSchema = JobSchema

export const PostJobPeriodicForceResponseResponseSchema = PeriodicForceResponseSchema

export const PostJobPlanResponseResponseSchema = JobPlanResponseSchema

export const PostJobResponseResponseSchema = JobRegisterResponseSchema

export const PostJobRevertResponseResponseSchema = JobRegisterResponseSchema

export const PostJobScalingResponseResponseSchema = JobRegisterResponseSchema

export const PostJobStabilityResponseResponseSchema = JobStabilityResponseSchema

export const PostJobValidateResponseResponseSchema = JobValidateResponseSchema

export const PostNamespaceResponseResponseSchema = t.Void()

export const PostOperatorSchedulerConfigurationResponseResponseSchema =
  SchedulerSetConfigurationResponseSchema

export const PostQuotaSpecResponseResponseSchema = t.Void()

export const PostSnapshotResponseResponseSchema = CSISnapshotCreateResponseSchema

export const PostVariableResponseResponseSchema = VariableSchema

export const PostVolumeRegistrationResponseResponseSchema = t.Void()

export const PostVolumeResponseResponseSchema = t.Void()

export const PutOperatorAutopilotConfigurationResponseResponseSchema = t.Boolean()

export const PutSystemGCResponseResponseSchema = t.Void()

export const PutSystemReconcileSummariesResponseResponseSchema = t.Void()

export const PutVariableResponseResponseSchema = VariableSchema

export const RegisterJobResponseResponseSchema = JobRegisterResponseSchema

export const DefaultResponseSchema = t.Void()
