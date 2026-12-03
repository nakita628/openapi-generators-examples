import { initTRPC } from '@trpc/server'
import { XAmzTargetElasticMapReduceAddInstanceFleetRouter } from './x-amz-target-elastic-map-reduce-add-instance-fleet'
import { XAmzTargetElasticMapReduceAddInstanceGroupsRouter } from './x-amz-target-elastic-map-reduce-add-instance-groups'
import { XAmzTargetElasticMapReduceAddJobFlowStepsRouter } from './x-amz-target-elastic-map-reduce-add-job-flow-steps'
import { XAmzTargetElasticMapReduceAddTagsRouter } from './x-amz-target-elastic-map-reduce-add-tags'
import { XAmzTargetElasticMapReduceCancelStepsRouter } from './x-amz-target-elastic-map-reduce-cancel-steps'
import { XAmzTargetElasticMapReduceCreateSecurityConfigurationRouter } from './x-amz-target-elastic-map-reduce-create-security-configuration'
import { XAmzTargetElasticMapReduceCreateStudioRouter } from './x-amz-target-elastic-map-reduce-create-studio'
import { XAmzTargetElasticMapReduceCreateStudioSessionMappingRouter } from './x-amz-target-elastic-map-reduce-create-studio-session-mapping'
import { XAmzTargetElasticMapReduceDeleteSecurityConfigurationRouter } from './x-amz-target-elastic-map-reduce-delete-security-configuration'
import { XAmzTargetElasticMapReduceDeleteStudioRouter } from './x-amz-target-elastic-map-reduce-delete-studio'
import { XAmzTargetElasticMapReduceDeleteStudioSessionMappingRouter } from './x-amz-target-elastic-map-reduce-delete-studio-session-mapping'
import { XAmzTargetElasticMapReduceDescribeClusterRouter } from './x-amz-target-elastic-map-reduce-describe-cluster'
import { XAmzTargetElasticMapReduceDescribeJobFlowsRouter } from './x-amz-target-elastic-map-reduce-describe-job-flows'
import { XAmzTargetElasticMapReduceDescribeNotebookExecutionRouter } from './x-amz-target-elastic-map-reduce-describe-notebook-execution'
import { XAmzTargetElasticMapReduceDescribeReleaseLabelRouter } from './x-amz-target-elastic-map-reduce-describe-release-label'
import { XAmzTargetElasticMapReduceDescribeSecurityConfigurationRouter } from './x-amz-target-elastic-map-reduce-describe-security-configuration'
import { XAmzTargetElasticMapReduceDescribeStepRouter } from './x-amz-target-elastic-map-reduce-describe-step'
import { XAmzTargetElasticMapReduceDescribeStudioRouter } from './x-amz-target-elastic-map-reduce-describe-studio'
import { XAmzTargetElasticMapReduceGetAutoTerminationPolicyRouter } from './x-amz-target-elastic-map-reduce-get-auto-termination-policy'
import { XAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationRouter } from './x-amz-target-elastic-map-reduce-get-block-public-access-configuration'
import { XAmzTargetElasticMapReduceGetClusterSessionCredentialsRouter } from './x-amz-target-elastic-map-reduce-get-cluster-session-credentials'
import { XAmzTargetElasticMapReduceGetManagedScalingPolicyRouter } from './x-amz-target-elastic-map-reduce-get-managed-scaling-policy'
import { XAmzTargetElasticMapReduceGetStudioSessionMappingRouter } from './x-amz-target-elastic-map-reduce-get-studio-session-mapping'
import { XAmzTargetElasticMapReduceListBootstrapActionsRouter } from './x-amz-target-elastic-map-reduce-list-bootstrap-actions'
import { XAmzTargetElasticMapReduceListClustersRouter } from './x-amz-target-elastic-map-reduce-list-clusters'
import { XAmzTargetElasticMapReduceListInstanceFleetsRouter } from './x-amz-target-elastic-map-reduce-list-instance-fleets'
import { XAmzTargetElasticMapReduceListInstanceGroupsRouter } from './x-amz-target-elastic-map-reduce-list-instance-groups'
import { XAmzTargetElasticMapReduceListInstancesRouter } from './x-amz-target-elastic-map-reduce-list-instances'
import { XAmzTargetElasticMapReduceListNotebookExecutionsRouter } from './x-amz-target-elastic-map-reduce-list-notebook-executions'
import { XAmzTargetElasticMapReduceListReleaseLabelsRouter } from './x-amz-target-elastic-map-reduce-list-release-labels'
import { XAmzTargetElasticMapReduceListSecurityConfigurationsRouter } from './x-amz-target-elastic-map-reduce-list-security-configurations'
import { XAmzTargetElasticMapReduceListStepsRouter } from './x-amz-target-elastic-map-reduce-list-steps'
import { XAmzTargetElasticMapReduceListStudioSessionMappingsRouter } from './x-amz-target-elastic-map-reduce-list-studio-session-mappings'
import { XAmzTargetElasticMapReduceListStudiosRouter } from './x-amz-target-elastic-map-reduce-list-studios'
import { XAmzTargetElasticMapReduceModifyClusterRouter } from './x-amz-target-elastic-map-reduce-modify-cluster'
import { XAmzTargetElasticMapReduceModifyInstanceFleetRouter } from './x-amz-target-elastic-map-reduce-modify-instance-fleet'
import { XAmzTargetElasticMapReduceModifyInstanceGroupsRouter } from './x-amz-target-elastic-map-reduce-modify-instance-groups'
import { XAmzTargetElasticMapReducePutAutoScalingPolicyRouter } from './x-amz-target-elastic-map-reduce-put-auto-scaling-policy'
import { XAmzTargetElasticMapReducePutAutoTerminationPolicyRouter } from './x-amz-target-elastic-map-reduce-put-auto-termination-policy'
import { XAmzTargetElasticMapReducePutBlockPublicAccessConfigurationRouter } from './x-amz-target-elastic-map-reduce-put-block-public-access-configuration'
import { XAmzTargetElasticMapReducePutManagedScalingPolicyRouter } from './x-amz-target-elastic-map-reduce-put-managed-scaling-policy'
import { XAmzTargetElasticMapReduceRemoveAutoScalingPolicyRouter } from './x-amz-target-elastic-map-reduce-remove-auto-scaling-policy'
import { XAmzTargetElasticMapReduceRemoveAutoTerminationPolicyRouter } from './x-amz-target-elastic-map-reduce-remove-auto-termination-policy'
import { XAmzTargetElasticMapReduceRemoveManagedScalingPolicyRouter } from './x-amz-target-elastic-map-reduce-remove-managed-scaling-policy'
import { XAmzTargetElasticMapReduceRemoveTagsRouter } from './x-amz-target-elastic-map-reduce-remove-tags'
import { XAmzTargetElasticMapReduceRunJobFlowRouter } from './x-amz-target-elastic-map-reduce-run-job-flow'
import { XAmzTargetElasticMapReduceSetTerminationProtectionRouter } from './x-amz-target-elastic-map-reduce-set-termination-protection'
import { XAmzTargetElasticMapReduceSetVisibleToAllUsersRouter } from './x-amz-target-elastic-map-reduce-set-visible-to-all-users'
import { XAmzTargetElasticMapReduceStartNotebookExecutionRouter } from './x-amz-target-elastic-map-reduce-start-notebook-execution'
import { XAmzTargetElasticMapReduceStopNotebookExecutionRouter } from './x-amz-target-elastic-map-reduce-stop-notebook-execution'
import { XAmzTargetElasticMapReduceTerminateJobFlowsRouter } from './x-amz-target-elastic-map-reduce-terminate-job-flows'
import { XAmzTargetElasticMapReduceUpdateStudioRouter } from './x-amz-target-elastic-map-reduce-update-studio'
import { XAmzTargetElasticMapReduceUpdateStudioSessionMappingRouter } from './x-amz-target-elastic-map-reduce-update-studio-session-mapping'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetElasticMapReduceAddInstanceFleet: XAmzTargetElasticMapReduceAddInstanceFleetRouter,
  XAmzTargetElasticMapReduceAddInstanceGroups: XAmzTargetElasticMapReduceAddInstanceGroupsRouter,
  XAmzTargetElasticMapReduceAddJobFlowSteps: XAmzTargetElasticMapReduceAddJobFlowStepsRouter,
  XAmzTargetElasticMapReduceAddTags: XAmzTargetElasticMapReduceAddTagsRouter,
  XAmzTargetElasticMapReduceCancelSteps: XAmzTargetElasticMapReduceCancelStepsRouter,
  XAmzTargetElasticMapReduceCreateSecurityConfiguration:
    XAmzTargetElasticMapReduceCreateSecurityConfigurationRouter,
  XAmzTargetElasticMapReduceCreateStudio: XAmzTargetElasticMapReduceCreateStudioRouter,
  XAmzTargetElasticMapReduceCreateStudioSessionMapping:
    XAmzTargetElasticMapReduceCreateStudioSessionMappingRouter,
  XAmzTargetElasticMapReduceDeleteSecurityConfiguration:
    XAmzTargetElasticMapReduceDeleteSecurityConfigurationRouter,
  XAmzTargetElasticMapReduceDeleteStudio: XAmzTargetElasticMapReduceDeleteStudioRouter,
  XAmzTargetElasticMapReduceDeleteStudioSessionMapping:
    XAmzTargetElasticMapReduceDeleteStudioSessionMappingRouter,
  XAmzTargetElasticMapReduceDescribeCluster: XAmzTargetElasticMapReduceDescribeClusterRouter,
  XAmzTargetElasticMapReduceDescribeJobFlows: XAmzTargetElasticMapReduceDescribeJobFlowsRouter,
  XAmzTargetElasticMapReduceDescribeNotebookExecution:
    XAmzTargetElasticMapReduceDescribeNotebookExecutionRouter,
  XAmzTargetElasticMapReduceDescribeReleaseLabel:
    XAmzTargetElasticMapReduceDescribeReleaseLabelRouter,
  XAmzTargetElasticMapReduceDescribeSecurityConfiguration:
    XAmzTargetElasticMapReduceDescribeSecurityConfigurationRouter,
  XAmzTargetElasticMapReduceDescribeStep: XAmzTargetElasticMapReduceDescribeStepRouter,
  XAmzTargetElasticMapReduceDescribeStudio: XAmzTargetElasticMapReduceDescribeStudioRouter,
  XAmzTargetElasticMapReduceGetAutoTerminationPolicy:
    XAmzTargetElasticMapReduceGetAutoTerminationPolicyRouter,
  XAmzTargetElasticMapReduceGetBlockPublicAccessConfiguration:
    XAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationRouter,
  XAmzTargetElasticMapReduceGetClusterSessionCredentials:
    XAmzTargetElasticMapReduceGetClusterSessionCredentialsRouter,
  XAmzTargetElasticMapReduceGetManagedScalingPolicy:
    XAmzTargetElasticMapReduceGetManagedScalingPolicyRouter,
  XAmzTargetElasticMapReduceGetStudioSessionMapping:
    XAmzTargetElasticMapReduceGetStudioSessionMappingRouter,
  XAmzTargetElasticMapReduceListBootstrapActions:
    XAmzTargetElasticMapReduceListBootstrapActionsRouter,
  XAmzTargetElasticMapReduceListClusters: XAmzTargetElasticMapReduceListClustersRouter,
  XAmzTargetElasticMapReduceListInstanceFleets: XAmzTargetElasticMapReduceListInstanceFleetsRouter,
  XAmzTargetElasticMapReduceListInstanceGroups: XAmzTargetElasticMapReduceListInstanceGroupsRouter,
  XAmzTargetElasticMapReduceListInstances: XAmzTargetElasticMapReduceListInstancesRouter,
  XAmzTargetElasticMapReduceListNotebookExecutions:
    XAmzTargetElasticMapReduceListNotebookExecutionsRouter,
  XAmzTargetElasticMapReduceListReleaseLabels: XAmzTargetElasticMapReduceListReleaseLabelsRouter,
  XAmzTargetElasticMapReduceListSecurityConfigurations:
    XAmzTargetElasticMapReduceListSecurityConfigurationsRouter,
  XAmzTargetElasticMapReduceListSteps: XAmzTargetElasticMapReduceListStepsRouter,
  XAmzTargetElasticMapReduceListStudioSessionMappings:
    XAmzTargetElasticMapReduceListStudioSessionMappingsRouter,
  XAmzTargetElasticMapReduceListStudios: XAmzTargetElasticMapReduceListStudiosRouter,
  XAmzTargetElasticMapReduceModifyCluster: XAmzTargetElasticMapReduceModifyClusterRouter,
  XAmzTargetElasticMapReduceModifyInstanceFleet:
    XAmzTargetElasticMapReduceModifyInstanceFleetRouter,
  XAmzTargetElasticMapReduceModifyInstanceGroups:
    XAmzTargetElasticMapReduceModifyInstanceGroupsRouter,
  XAmzTargetElasticMapReducePutAutoScalingPolicy:
    XAmzTargetElasticMapReducePutAutoScalingPolicyRouter,
  XAmzTargetElasticMapReducePutAutoTerminationPolicy:
    XAmzTargetElasticMapReducePutAutoTerminationPolicyRouter,
  XAmzTargetElasticMapReducePutBlockPublicAccessConfiguration:
    XAmzTargetElasticMapReducePutBlockPublicAccessConfigurationRouter,
  XAmzTargetElasticMapReducePutManagedScalingPolicy:
    XAmzTargetElasticMapReducePutManagedScalingPolicyRouter,
  XAmzTargetElasticMapReduceRemoveAutoScalingPolicy:
    XAmzTargetElasticMapReduceRemoveAutoScalingPolicyRouter,
  XAmzTargetElasticMapReduceRemoveAutoTerminationPolicy:
    XAmzTargetElasticMapReduceRemoveAutoTerminationPolicyRouter,
  XAmzTargetElasticMapReduceRemoveManagedScalingPolicy:
    XAmzTargetElasticMapReduceRemoveManagedScalingPolicyRouter,
  XAmzTargetElasticMapReduceRemoveTags: XAmzTargetElasticMapReduceRemoveTagsRouter,
  XAmzTargetElasticMapReduceRunJobFlow: XAmzTargetElasticMapReduceRunJobFlowRouter,
  XAmzTargetElasticMapReduceSetTerminationProtection:
    XAmzTargetElasticMapReduceSetTerminationProtectionRouter,
  XAmzTargetElasticMapReduceSetVisibleToAllUsers:
    XAmzTargetElasticMapReduceSetVisibleToAllUsersRouter,
  XAmzTargetElasticMapReduceStartNotebookExecution:
    XAmzTargetElasticMapReduceStartNotebookExecutionRouter,
  XAmzTargetElasticMapReduceStopNotebookExecution:
    XAmzTargetElasticMapReduceStopNotebookExecutionRouter,
  XAmzTargetElasticMapReduceTerminateJobFlows: XAmzTargetElasticMapReduceTerminateJobFlowsRouter,
  XAmzTargetElasticMapReduceUpdateStudio: XAmzTargetElasticMapReduceUpdateStudioRouter,
  XAmzTargetElasticMapReduceUpdateStudioSessionMapping:
    XAmzTargetElasticMapReduceUpdateStudioSessionMappingRouter,
})
