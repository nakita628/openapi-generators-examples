import { initTRPC } from '@trpc/server'
import { XAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProviderRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-create-capacity-provider'
import { XAmzTargetAmazonEC2ContainerServiceV20141113CreateClusterRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-create-cluster'
import { XAmzTargetAmazonEC2ContainerServiceV20141113CreateServiceRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-create-service'
import { XAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSetRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-create-task-set'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DeleteAccountSettingRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-delete-account-setting'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributesRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-delete-attributes'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DeleteCapacityProviderRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-delete-capacity-provider'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DeleteClusterRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-delete-cluster'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DeleteServiceRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-delete-service'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskDefinitionsRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-delete-task-definitions'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskSetRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-delete-task-set'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DeregisterContainerInstanceRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-deregister-container-instance'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DeregisterTaskDefinitionRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-deregister-task-definition'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProvidersRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-describe-capacity-providers'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DescribeClustersRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-describe-clusters'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstancesRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-describe-container-instances'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DescribeServicesRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-describe-services'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinitionRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-describe-task-definition'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSetsRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-describe-task-sets'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasksRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-describe-tasks'
import { XAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpointRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-discover-poll-endpoint'
import { XAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommandRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-execute-command'
import { XAmzTargetAmazonEC2ContainerServiceV20141113GetTaskProtectionRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-get-task-protection'
import { XAmzTargetAmazonEC2ContainerServiceV20141113ListAccountSettingsRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-list-account-settings'
import { XAmzTargetAmazonEC2ContainerServiceV20141113ListAttributesRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-list-attributes'
import { XAmzTargetAmazonEC2ContainerServiceV20141113ListClustersRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-list-clusters'
import { XAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstancesRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-list-container-instances'
import { XAmzTargetAmazonEC2ContainerServiceV20141113ListServicesRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-list-services'
import { XAmzTargetAmazonEC2ContainerServiceV20141113ListServicesByNamespaceRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-list-services-by-namespace'
import { XAmzTargetAmazonEC2ContainerServiceV20141113ListTagsForResourceRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-list-tags-for-resource'
import { XAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamiliesRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-list-task-definition-families'
import { XAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionsRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-list-task-definitions'
import { XAmzTargetAmazonEC2ContainerServiceV20141113ListTasksRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-list-tasks'
import { XAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-put-account-setting'
import { XAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingDefaultRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-put-account-setting-default'
import { XAmzTargetAmazonEC2ContainerServiceV20141113PutAttributesRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-put-attributes'
import { XAmzTargetAmazonEC2ContainerServiceV20141113PutClusterCapacityProvidersRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-put-cluster-capacity-providers'
import { XAmzTargetAmazonEC2ContainerServiceV20141113RegisterContainerInstanceRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-register-container-instance'
import { XAmzTargetAmazonEC2ContainerServiceV20141113RegisterTaskDefinitionRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-register-task-definition'
import { XAmzTargetAmazonEC2ContainerServiceV20141113RunTaskRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-run-task'
import { XAmzTargetAmazonEC2ContainerServiceV20141113StartTaskRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-start-task'
import { XAmzTargetAmazonEC2ContainerServiceV20141113StopTaskRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-stop-task'
import { XAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChangesRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-submit-attachment-state-changes'
import { XAmzTargetAmazonEC2ContainerServiceV20141113SubmitContainerStateChangeRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-submit-container-state-change'
import { XAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChangeRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-submit-task-state-change'
import { XAmzTargetAmazonEC2ContainerServiceV20141113TagResourceRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-tag-resource'
import { XAmzTargetAmazonEC2ContainerServiceV20141113UntagResourceRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-untag-resource'
import { XAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProviderRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-update-capacity-provider'
import { XAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-update-cluster'
import { XAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterSettingsRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-update-cluster-settings'
import { XAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerAgentRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-update-container-agent'
import { XAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerInstancesStateRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-update-container-instances-state'
import { XAmzTargetAmazonEC2ContainerServiceV20141113UpdateServiceRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-update-service'
import { XAmzTargetAmazonEC2ContainerServiceV20141113UpdateServicePrimaryTaskSetRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-update-service-primary-task-set'
import { XAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskProtectionRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-update-task-protection'
import { XAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSetRouter } from './x-amz-target-amazon-ec2-container-service-v20141113-update-task-set'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProvider:
    XAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProviderRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113CreateCluster:
    XAmzTargetAmazonEC2ContainerServiceV20141113CreateClusterRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113CreateService:
    XAmzTargetAmazonEC2ContainerServiceV20141113CreateServiceRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSet:
    XAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSetRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DeleteAccountSetting:
    XAmzTargetAmazonEC2ContainerServiceV20141113DeleteAccountSettingRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributes:
    XAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributesRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DeleteCapacityProvider:
    XAmzTargetAmazonEC2ContainerServiceV20141113DeleteCapacityProviderRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DeleteCluster:
    XAmzTargetAmazonEC2ContainerServiceV20141113DeleteClusterRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DeleteService:
    XAmzTargetAmazonEC2ContainerServiceV20141113DeleteServiceRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskDefinitions:
    XAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskDefinitionsRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskSet:
    XAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskSetRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DeregisterContainerInstance:
    XAmzTargetAmazonEC2ContainerServiceV20141113DeregisterContainerInstanceRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DeregisterTaskDefinition:
    XAmzTargetAmazonEC2ContainerServiceV20141113DeregisterTaskDefinitionRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProviders:
    XAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProvidersRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DescribeClusters:
    XAmzTargetAmazonEC2ContainerServiceV20141113DescribeClustersRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstances:
    XAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstancesRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DescribeServices:
    XAmzTargetAmazonEC2ContainerServiceV20141113DescribeServicesRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinition:
    XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinitionRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSets:
    XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSetsRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasks:
    XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasksRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpoint:
    XAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpointRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommand:
    XAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommandRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113GetTaskProtection:
    XAmzTargetAmazonEC2ContainerServiceV20141113GetTaskProtectionRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113ListAccountSettings:
    XAmzTargetAmazonEC2ContainerServiceV20141113ListAccountSettingsRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113ListAttributes:
    XAmzTargetAmazonEC2ContainerServiceV20141113ListAttributesRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113ListClusters:
    XAmzTargetAmazonEC2ContainerServiceV20141113ListClustersRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstances:
    XAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstancesRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113ListServices:
    XAmzTargetAmazonEC2ContainerServiceV20141113ListServicesRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113ListServicesByNamespace:
    XAmzTargetAmazonEC2ContainerServiceV20141113ListServicesByNamespaceRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113ListTagsForResource:
    XAmzTargetAmazonEC2ContainerServiceV20141113ListTagsForResourceRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamilies:
    XAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamiliesRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitions:
    XAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionsRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113ListTasks:
    XAmzTargetAmazonEC2ContainerServiceV20141113ListTasksRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSetting:
    XAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingDefault:
    XAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingDefaultRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113PutAttributes:
    XAmzTargetAmazonEC2ContainerServiceV20141113PutAttributesRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113PutClusterCapacityProviders:
    XAmzTargetAmazonEC2ContainerServiceV20141113PutClusterCapacityProvidersRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113RegisterContainerInstance:
    XAmzTargetAmazonEC2ContainerServiceV20141113RegisterContainerInstanceRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113RegisterTaskDefinition:
    XAmzTargetAmazonEC2ContainerServiceV20141113RegisterTaskDefinitionRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113RunTask:
    XAmzTargetAmazonEC2ContainerServiceV20141113RunTaskRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113StartTask:
    XAmzTargetAmazonEC2ContainerServiceV20141113StartTaskRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113StopTask:
    XAmzTargetAmazonEC2ContainerServiceV20141113StopTaskRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChanges:
    XAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChangesRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113SubmitContainerStateChange:
    XAmzTargetAmazonEC2ContainerServiceV20141113SubmitContainerStateChangeRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChange:
    XAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChangeRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113TagResource:
    XAmzTargetAmazonEC2ContainerServiceV20141113TagResourceRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113UntagResource:
    XAmzTargetAmazonEC2ContainerServiceV20141113UntagResourceRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProvider:
    XAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProviderRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113UpdateCluster:
    XAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterSettings:
    XAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterSettingsRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerAgent:
    XAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerAgentRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerInstancesState:
    XAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerInstancesStateRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113UpdateService:
    XAmzTargetAmazonEC2ContainerServiceV20141113UpdateServiceRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113UpdateServicePrimaryTaskSet:
    XAmzTargetAmazonEC2ContainerServiceV20141113UpdateServicePrimaryTaskSetRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskProtection:
    XAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskProtectionRouter,
  XAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSet:
    XAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSetRouter,
})
